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
  const allowed = (env.ALLOWED_ORIGIN || "https://rf983creativestudio.github.io").split(",").map(v => v.trim()).filter(Boolean);
  return allowed.includes(origin) ? origin : (allowed[0] || "null");
}

function authorized(request, env) {
  const expected = env.ADMIN_API_TOKEN;
  return Boolean(expected) && request.headers.get("Authorization") === `Bearer ${expected}`;
}

const BRAND_SEED = [
  { id:"rf983-productions", name:"RF983 PRODUCTIONS", tagline:"Where Music Meets Emotions.", description:"Music and creative production identity.", priority:"Normal", assets:["Music","audio recordings","videos","artwork","logos"], links:[["youtube","https://www.youtube.com/@RF983Productions"]] },
  { id:"railfan983", name:"RAILFAN983", tagline:"𝙁𝙪𝙚𝙡𝙞𝙣𝙜 𝙔𝙤𝙪𝙧 𝙋𝙖𝙨𝙨𝙞𝙤𝙣 𝙛𝙤𝙧 𝙏𝙧𝙖𝙞𝙣𝙨", description:"Railway-focused media and community identity.", priority:"Normal", assets:["videos","photographs","thumbnails","graphics","written content","logos"], links:[["website","https://sites.google.com/view/railfan983"],["youtube","https://www.youtube.com/@Railfan983"],["instagram","https://www.instagram.com/railfan983"],["whatsapp","https://whatsapp.com/channel/0029VaiM9skIHphEgtMD4q0I"]] },
  { id:"railfan983-2", name:"RAILFAN983 2.0", tagline:"Not yet established", description:"Separate second-generation Railfan983 identity.", priority:"Normal", assets:["videos","photographs","graphics","logos","written content"], links:[["youtube","https://www.youtube.com/@Railfan9832.0"]] },
  { id:"mazhaframe", name:"MAZHAFRAME STUDIOS", tagline:"Not yet established", description:"Creative studio identity.", priority:"Normal", assets:["photography","videos","artwork","graphics","logos"], links:[["youtube","https://www.youtube.com/@MazhaFrame_Studios"],["instagram","https://www.instagram.com/mazhaframe_studios?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw=="]] },
  { id:"cocora", name:"COCORA", tagline:"Nature, Shaped for You.", description:"A natural products brand from Kerala, India.", priority:"Normal", assets:["brand name","logo","product photographs","product descriptions","website content","packaging designs"], links:[["website","https://cocora-store.cocora1975.workers.dev/"]] },
  { id:"rf983-creative-studio", name:"RF983 CREATIVE STUDIO", tagline:"Creativity. Technology. Impact.", description:"Digital creative studio and agency identity.", priority:"Normal", assets:["website","logos","portfolio projects","graphics","written content","software","videos"], links:[["website","https://rf983creativestudio.github.io/rf983creativestudio/index.html"],["github","https://github.com/rf983creativestudio/rf983creativestudio/tree/main"]] },
  { id:"apostoria", name:"APOSTORIA", tagline:"What Is the World Worth Without the Soul?", description:"Christianity-focused knowledge and educational platform.", priority:"Normal", assets:["website","articles","biographies","research","Bible resources","graphics","software"], links:[["website","https://rf983creativestudio.github.io/APOSTORIA/index.html#explore"],["github","https://github.com/rf983creativestudio/APOSTORIA"]] },
  { id:"rf983-sentinel", name:"RF983 SENTINEL", tagline:"Not yet established", description:"Private-use workspace for cataloguing creative assets, evidence and possible misuse.", priority:"High", assets:["source code","interface design","documentation","brand identity","data schemas"], links:[["website","https://rf983creativestudio.github.io/rf983-sentinel/"],["github","https://github.com/rf983creativestudio/rf983-sentinel"]] },
  { id:"rf983-string-art-studio", name:"RF983 STRING ART STUDIO", tagline:"Not yet established", description:"String-art creation software project.", priority:"Normal", assets:["source code","algorithms","generated artwork","UI design","logos","documentation"], links:[["website","https://rf983creativestudio.github.io/rf983-string-art-studio/"],["github","https://github.com/rf983creativestudio/rf983-string-art-studio"]] },
  { id:"rf983-motion", name:"RF983 MOTION", tagline:"Not yet established", description:"RF983 video-generation platform and supporting services.", priority:"Normal", assets:["source code","video outputs","model configurations","interface design","documentation","logos"], links:[["website","https://rf983creativestudio.github.io/rf983-motion/"],["github","https://github.com/rf983creativestudio/rf983-motion"]] },
  { id:"rf983-orbit", name:"RF983 ORBIT", tagline:"Your Gateway to a World of Possibilities", description:"A digital universe bringing together discovery, technology, exploration, learning, play and tools.", priority:"Normal", assets:["website","source code","interface design","graphics","written content","tools","software"], links:[["website","https://rf983creativestudio.github.io/rf983-orbit/"],["github","https://github.com/rf983creativestudio/rf983-orbit"]] }
];

async function bootstrap(db) {
  const statements = [];
  for (const b of BRAND_SEED) {
    statements.push(db.prepare(
      "INSERT OR IGNORE INTO brands (id,name,tagline,description,priority,official_assets_json,official_links_json,active) VALUES (?,?,?,?,?,?,?,1)"
    ).bind(b.id,b.name,b.tagline,b.description,b.priority,JSON.stringify(b.assets),JSON.stringify(b.links.map(([platform,url])=>({platform,url})))));
    for (const [platform, sourceUrl] of b.links) {
      statements.push(db.prepare(
        "INSERT OR IGNORE INTO monitored_sources (id,brand_id,platform,source_url,source_type,enabled) VALUES (?,?,?,?,?,1)"
      ).bind(makeId(),b.id,platform,sourceUrl,"official_reference"));
    }
  }
  await db.batch(statements);
  const brands = await db.prepare("SELECT COUNT(*) AS count FROM brands WHERE active = 1").first();
  const sources = await db.prepare("SELECT COUNT(*) AS count FROM monitored_sources WHERE enabled = 1").first();
  await db.prepare("INSERT INTO audit_events (id,event_type,entity_type,details_json) VALUES (?,?,?,?)")
    .bind(makeId(),"registry_bootstrap","brand_registry",JSON.stringify({seeded_brands:BRAND_SEED.length})).run();
  return { active_brands: brands.count, enabled_sources: sources.count };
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
    return new Response(null, { status:204, headers:{
      "access-control-allow-origin":origin,
      "access-control-allow-methods":"GET,POST,OPTIONS",
      "access-control-allow-headers":"Content-Type, Authorization",
      "access-control-max-age":"86400"
    }});
  }

  const url = new URL(request.url);
  if (url.pathname === "/api/health" && request.method === "GET") {
    return json({service:"RF983 SENTINEL API",status:"online",environment:env.APP_ENV||"unknown",database_bound:Boolean(env.DB),monitoring_enabled:false,message:"Backend foundation is online. External monitoring connectors still require configuration."},200,origin);
  }

  if (!url.pathname.startsWith("/api/v1/")) return json({error:"Not found"},404,origin);
  if (!env.DB) return json({error:"Database binding DB is missing."},503,origin);

  if (url.pathname === "/api/v1/status" && request.method === "GET") {
    const [brands,sources,findings,scans] = await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS count FROM brands WHERE active=1").first(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM monitored_sources WHERE enabled=1").first(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM findings WHERE review_status='needs_review'").first(),
      env.DB.prepare("SELECT id,trigger_type,status,started_at,finished_at,sources_checked,matches_found,summary FROM scan_runs ORDER BY started_at DESC LIMIT 5").all()
    ]);
    return json({service:"RF983 SENTINEL",backend:"ready",monitoring:"not_configured",counts:{active_brands:brands.count,enabled_sources:sources.count,findings_to_review:findings.count},recent_runs:scans.results},200,origin);
  }

  if (url.pathname === "/api/v1/scans" && request.method === "GET") {
    const result = await env.DB.prepare("SELECT * FROM scan_runs ORDER BY started_at DESC LIMIT 25").all();
    return json({scans:result.results},200,origin);
  }

  if (url.pathname === "/api/v1/bootstrap" && request.method === "POST") {
    if (!authorized(request,env)) return json({error:"Owner authorization required."},401,origin);
    const counts = await bootstrap(env.DB);
    return json({success:true,message:"Official brand registry imported. No external scans were performed.",counts},200,origin);
  }

  if (url.pathname === "/api/v1/scan" && request.method === "POST") {
    if (!authorized(request,env)) return json({error:"Owner authorization required."},401,origin);
    const id = await recordRun(env.DB,"manual");
    return json({accepted:true,scan_id:id,status:"queued",note:"This foundation release records the request only. Platform connectors will be activated in later phases."},202,origin);
  }

  return json({error:"Route not found"},404,origin);
}

export default {
  async fetch(request,env) {
    try { return await handleRequest(request,env); }
    catch (error) {
      return json({error:"Internal service error",detail:env.APP_ENV==="development"?String(error):undefined},500,allowedOrigin(request,env));
    }
  },
  async scheduled(controller,env,ctx) {
    if (!env.DB) return;
    const id = makeId();
    const started = now();
    ctx.waitUntil(env.DB.prepare(
      "INSERT INTO scan_runs (id,trigger_type,status,started_at,summary) VALUES (?,'scheduled','skipped',?,?)"
    ).bind(id,started,"Scheduled heartbeat recorded. No external connectors are active yet.").run());
  }
};
