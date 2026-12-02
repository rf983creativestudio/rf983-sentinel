const json = (data, status = 200, origin = "*") => new Response(JSON.stringify(data, null, 2), {
  status,
  headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "access-control-allow-origin": origin,
    "access-control-allow-methods": "GET,POST,OPTIONS",
    "access-control-allow-headers": "Content-Type, Authorization"
  }
});

const makeId = () => crypto.randomUUID();
const now = () => new Date().toISOString();

function allowedOrigin(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGIN || "").split(",").map(v => v.trim()).filter(Boolean);
  return allowed.includes(origin) ? origin : (allowed[0] || "null");
}

function authorized(request, env) {
  const expected = env.ADMIN_API_TOKEN;
  if (!expected) return false;
  return request.headers.get("Authorization") === `Bearer ${expected}`;
}

async function recordRun(db, triggerType) {
  const id = makeId();
  const started = now();
  await db.prepare(
    "INSERT INTO scan_runs (id, trigger_type, status, started_at, summary) VALUES (?, ?, 'queued', ?, ?)"
  ).bind(id, triggerType, started, "Monitoring connectors are not configured yet; no external source was scanned.").run();
  return id;
}

async function handleRequest(request, env) {
  const origin = allowedOrigin(request, env);
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: {
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "GET,POST,OPTIONS",
      "access-control-allow-headers": "Content-Type, Authorization",
      "access-control-max-age": "86400"
    }});
  }

  const url = new URL(request.url);
  if (url.pathname === "/api/health" && request.method === "GET") {
    return json({ service: "RF983 SENTINEL API", status: "online", environment: env.APP_ENV || "unknown", database_bound: Boolean(env.DB), monitoring_enabled: false, message: "Backend foundation is online. External monitoring connectors still require configuration." }, 200, origin);
  }

  if (!url.pathname.startsWith("/api/v1/")) {
    return json({ error: "Not found" }, 404, origin);
  }
  if (!env.DB) return json({ error: "Database binding DB is missing." }, 503, origin);

  if (url.pathname === "/api/v1/status" && request.method === "GET") {
    const [brands, sources, findings, scans] = await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS count FROM brands WHERE active = 1").first(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM monitored_sources WHERE enabled = 1").first(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM findings WHERE review_status = 'needs_review'").first(),
      env.DB.prepare("SELECT id, trigger_type, status, started_at, finished_at, sources_checked, matches_found, summary FROM scan_runs ORDER BY started_at DESC LIMIT 5").all()
    ]);
    return json({ service: "RF983 SENTINEL", backend: "ready", monitoring: "not_configured", counts: { active_brands: brands.count, enabled_sources: sources.count, findings_to_review: findings.count }, recent_runs: scans.results }, 200, origin);
  }

  if (url.pathname === "/api/v1/scans" && request.method === "GET") {
    const result = await env.DB.prepare("SELECT * FROM scan_runs ORDER BY started_at DESC LIMIT 25").all();
    return json({ scans: result.results }, 200, origin);
  }

  if (url.pathname === "/api/v1/scan" && request.method === "POST") {
    if (!authorized(request, env)) return json({ error: "Owner authorization required." }, 401, origin);
    const id = await recordRun(env.DB, "manual");
    return json({ accepted: true, scan_id: id, status: "queued", note: "This foundation release records the request only. Platform connectors will be activated in later phases." }, 202, origin);
  }

  return json({ error: "Route not found" }, 404, origin);
}

export default {
  async fetch(request, env) {
    try {
      return await handleRequest(request, env);
    } catch (error) {
      return json({ error: "Internal service error", detail: env.APP_ENV === "development" ? String(error) : undefined }, 500, allowedOrigin(request, env));
    }
  },

  async scheduled(controller, env, ctx) {
    if (!env.DB) return;
    const id = makeId();
    const started = now();
    ctx.waitUntil(env.DB.prepare(
      "INSERT INTO scan_runs (id, trigger_type, status, started_at, summary) VALUES (?, 'scheduled', 'skipped', ?, ?)"
    ).bind(id, started, "Scheduled heartbeat recorded. No external connectors are active yet.").run());
  }
};
