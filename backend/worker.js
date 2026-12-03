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


// Channel IDs belonging to the owner's own portfolio. These are excluded from
// third-party infringement leads; add verified IDs here as more official channels are linked.
const OFFICIAL_YOUTUBE_CHANNELS = new Set([
  "UCd7fqRRwHl8mUtDfZHJj0WA", // RF983 PRODUCTIONS
  "UCkWiFE11V_QUM6yylayZgjQ", // RAILFAN983
  "UCydbo4PMmZPCTTCY5ouSXug", // RAILFAN983 2.0
  "UCilY5e6Abuu5QLNyHgy2GUA", // MAZHAFRAME STUDIOS
  "UC_ovdMjc59IFbnh-d7iDmRA"  // COCORA
]);

const GENERIC_TAGLINES = new Set([
  "where music meets emotions.",
  "your gateway to a world of possibilities"
]);

function normalizeMatchText(value) {
  return String(value || "").toLocaleLowerCase().normalize("NFKC")
    .replace(/[’']/g, "'").replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/\s+/g, " ");
}

function scoreYoutubeResult(brand, item) {
  const title = String(item.snippet?.title || "");
  const description = String(item.snippet?.description || "");
  const channel = String(item.snippet?.channelTitle || "");
  const titleNorm = normalizeMatchText(title);
  const channelNorm = normalizeMatchText(channel);
  const haystack = normalizeMatchText(title + " " + description);
  const brandNorm = normalizeMatchText(brand.name);
  const taglineNorm = normalizeMatchText(brand.tagline);
  const taglineIsGeneric = GENERIC_TAGLINES.has(String(brand.tagline || "").toLocaleLowerCase().trim());

  if (taglineNorm && taglineNorm !== "not yet established" && haystack.includes(taglineNorm)) {
    const brandContext = haystack.includes(brandNorm) || channelNorm.includes(brandNorm);
    return {
      confidence: taglineIsGeneric ? (brandContext ? 0.78 : 0.58) : (brandContext ? 0.99 : 0.91),
      matched: brand.tagline,
      matchType: taglineIsGeneric ? "generic_tagline_reference" : "exact_tagline"
    };
  }

  if (brandNorm && (titleNorm.includes(brandNorm) || channelNorm === brandNorm || haystack.includes(brandNorm))) {
    return { confidence:channelNorm === brandNorm ? 0.97 : 0.88, matched:brand.name, matchType:"brand_name" };
  }

  // Partial matches require complete word tokens, not arbitrary substrings.
  const tokens = brandNorm.split(" ").filter(t => t.length >= 5 && !["studio","studios","creative"].includes(t));
  const matchedTokens = tokens.filter(t => (" " + haystack + " ").includes(" " + t + " "));
  if (matchedTokens.length) {
    return { confidence:Math.min(0.72,0.48 + matchedTokens.length * 0.12), matched:matchedTokens.join(", "), matchType:"partial_brand_name" };
  }

  return { confidence:0.30, matched:"Search-query candidate only; no meaningful brand phrase found.", matchType:"query_candidate" };
}

async function runYoutubeScan(db, apiKey, triggerType) {
  const scanId = makeId();
  const startedAt = now();
  await db.prepare("INSERT INTO scan_runs (id,trigger_type,status,started_at,summary) VALUES (?,?, 'running', ?, ?)")
    .bind(scanId,triggerType,startedAt,"YouTube public search scan started. Results are leads and require human review.").run();
  let sourcesChecked = 0;
  let matchesFound = 0;
  const errors = [];
  try {
    const brandsResult = await db.prepare("SELECT id,name,tagline,official_links_json FROM brands WHERE active=1 ORDER BY priority='High' DESC,name").all();
    const brands = brandsResult.results || [];
    for (const brand of brands) {
      const queryParts = ['"' + brand.name.replace(/"/g,"") + '"'];
      if (brand.tagline && brand.tagline !== "Not yet established") queryParts.push('"' + brand.tagline.replace(/"/g,"") + '"');
      const params = new URLSearchParams({part:"snippet",q:queryParts.join("|"),type:"video,channel",maxResults:"10",regionCode:"IN",safeSearch:"none",key:apiKey});
      try {
        const response = await fetch("https://www.googleapis.com/youtube/v3/search?" + params.toString());
        const payload = await response.json();
        sourcesChecked++;
        if (!response.ok) {
          errors.push(brand.name + ": " + (payload.error?.message || "YouTube API request failed"));
          continue;
        }
        const youtubeSource = await db.prepare("SELECT id FROM monitored_sources WHERE brand_id=? AND platform='youtube' AND enabled=1 LIMIT 1").bind(brand.id).first();
        for (const item of (payload.items || [])) {
          if (!item.id || !item.snippet) continue;
          const kind = item.id.kind || "";
          if (kind.includes("playlist")) continue;
          const videoId = item.id.videoId;
          const channelId = item.id.channelId || item.snippet.channelId;
          const candidateUrl = videoId ? "https://www.youtube.com/watch?v=" + encodeURIComponent(videoId) : channelId ? "https://www.youtube.com/channel/" + encodeURIComponent(channelId) : "";
          if (!candidateUrl) continue;
          // Never flag the owner's own verified YouTube channels as third-party matches.
          if (channelId && OFFICIAL_YOUTUBE_CHANNELS.has(channelId)) continue;
          const score = scoreYoutubeResult(brand,item);
          // Search APIs return broad candidates; only persist results with a meaningful text signal.
          if (score.confidence < 0.45) continue;
          const existing = await db.prepare("SELECT id FROM findings WHERE brand_id=? AND platform='youtube' AND candidate_url=? LIMIT 1").bind(brand.id,candidateUrl).first();
          const evidence = JSON.stringify({query:queryParts.join(" OR "),resource_kind:kind,published_at:item.snippet.publishedAt || null,channel_id:channelId || null,thumbnail:item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url || null,description:item.snippet.description || "",api:"YouTube Data API v3"});
          if (existing) {
            await db.prepare("UPDATE findings SET scan_id=?,confidence=?,last_seen_at=?,matched_text=?,evidence_json=? WHERE id=?")
              .bind(scanId,score.confidence,now(),score.matched,evidence,existing.id).run();
          } else {
            await db.prepare("INSERT INTO findings (id,brand_id,source_id,scan_id,platform,match_type,confidence,review_status,title,candidate_url,creator_name,creator_url,matched_text,evidence_json,first_seen_at,last_seen_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
              .bind(makeId(),brand.id,youtubeSource?.id || null,scanId,"youtube",score.matchType,score.confidence,"needs_review",item.snippet.title || "Untitled YouTube result",candidateUrl,item.snippet.channelTitle || null,channelId ? "https://www.youtube.com/channel/" + encodeURIComponent(channelId) : null,score.matched,evidence,now(),now()).run();
          }
          matchesFound++;
        }
        await db.prepare("UPDATE monitored_sources SET last_checked_at=?,last_status='checked' WHERE brand_id=? AND platform='youtube' AND enabled=1").bind(now(),brand.id).run();
      } catch (error) {
        errors.push(brand.name + ": " + String(error));
      }
    }
    const status = errors.length ? (sourcesChecked ? "partial" : "failed") : "completed";
    const summary = "YouTube scan finished. " + sourcesChecked + " brand searches checked; " + matchesFound + " candidate results processed. " + errors.length + " errors. All candidates require owner review.";
    await db.prepare("UPDATE scan_runs SET status=?,finished_at=?,sources_checked=?,matches_found=?,summary=? WHERE id=?")
      .bind(status,now(),sourcesChecked,matchesFound,summary + (errors.length ? " Errors: " + errors.slice(0,5).join(" | ") : ""),scanId).run();
    return {scan_id:scanId,status,sources_checked:sourcesChecked,matches_found:matchesFound,errors};
  } catch (error) {
    await db.prepare("UPDATE scan_runs SET status='failed',finished_at=?,sources_checked=?,matches_found=?,summary=? WHERE id=?")
      .bind(now(),sourcesChecked,matchesFound,"YouTube scan failed: " + String(error),scanId).run();
    throw error;
  }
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
    return json({service:"RF983 SENTINEL API",status:"online",environment:env.APP_ENV||"unknown",database_bound:Boolean(env.DB),monitoring_enabled:Boolean(env.YOUTUBE_API_KEY),youtube_configured:Boolean(env.YOUTUBE_API_KEY),message:env.YOUTUBE_API_KEY?"YouTube connector is configured.":"Add the YOUTUBE_API_KEY secret to enable YouTube public search."},200,origin);
  }

  if (!url.pathname.startsWith("/api/v1/")) return json({error:"Not found"},404,origin);
  if (!env.DB) return json({error:"Database binding DB is missing."},503,origin);

  if (url.pathname === "/api/v1/status" && request.method === "GET") {
    const [brands,sources,findings,scans] = await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS count FROM brands WHERE active=1").first(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM monitored_sources WHERE enabled=1").first(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM findings WHERE review_status='needs_review' AND confidence>=0.45 AND (json_extract(evidence_json,'$.channel_id') IS NULL OR json_extract(evidence_json,'$.channel_id') NOT IN ('UCd7fqRRwHl8mUtDfZHJj0WA','UCkWiFE11V_QUM6yylayZgjQ','UCydbo4PMmZPCTTCY5ouSXug','UCilY5e6Abuu5QLNyHgy2GUA','UC_ovdMjc59IFbnh-d7iDmRA'))").first(),
      env.DB.prepare("SELECT id,trigger_type,status,started_at,finished_at,sources_checked,matches_found,summary FROM scan_runs ORDER BY started_at DESC LIMIT 5").all()
    ]);
    return json({service:"RF983 SENTINEL",backend:"ready",monitoring:env.YOUTUBE_API_KEY?"youtube_configured":"not_configured",counts:{active_brands:brands.count,enabled_sources:sources.count,findings_to_review:findings.count},recent_runs:scans.results},200,origin);
  }

  if (url.pathname === "/api/v1/findings" && request.method === "GET") {
    const result = await env.DB.prepare("SELECT f.id,f.brand_id,b.name AS brand_name,f.platform,f.match_type,f.confidence,f.review_status,f.title,f.candidate_url,f.creator_name,f.creator_url,f.matched_text,f.first_seen_at,f.last_seen_at,f.evidence_json FROM findings f JOIN brands b ON b.id=f.brand_id WHERE f.confidence>=0.45 AND (json_extract(f.evidence_json,'$.channel_id') IS NULL OR json_extract(f.evidence_json,'$.channel_id') NOT IN ('UCd7fqRRwHl8mUtDfZHJj0WA','UCkWiFE11V_QUM6yylayZgjQ','UCydbo4PMmZPCTTCY5ouSXug','UCilY5e6Abuu5QLNyHgy2GUA','UC_ovdMjc59IFbnh-d7iDmRA')) ORDER BY f.created_at DESC LIMIT 100").all();
    return json({findings:result.results},200,origin);
  }

  if (url.pathname === "/api/v1/findings/review" && request.method === "POST") {
    if (!authorized(request,env)) return json({error:"Owner authorization required."},401,origin);
    let body;
    try { body = await request.json(); } catch { return json({error:"Request body must be valid JSON."},400,origin); }
    const findingId = String(body.id || "").trim();
    const reviewStatus = String(body.status || "").trim();
    const allowedStatuses = new Set(["needs_review","relevant","false_positive","official","suspicious","confirmed"]);
    if (!findingId || findingId.length > 128) return json({error:"A valid finding ID is required."},400,origin);
    if (!allowedStatuses.has(reviewStatus) || reviewStatus === "needs_review") return json({error:"Unsupported review status."},400,origin);
    const finding = await env.DB.prepare("SELECT id,brand_id,review_status FROM findings WHERE id=?").bind(findingId).first();
    if (!finding) return json({error:"Finding not found."},404,origin);
    const note = String(body.note || "").trim().slice(0,1000);
    await env.DB.batch([
      env.DB.prepare("UPDATE findings SET review_status=? WHERE id=?").bind(reviewStatus,findingId),
      env.DB.prepare("INSERT INTO audit_events (id,event_type,entity_type,entity_id,details_json) VALUES (?,?,?,?,?)")
        .bind(makeId(),"finding_reviewed","finding",findingId,JSON.stringify({from:finding.review_status,to:reviewStatus,note}))
    ]);
    return json({success:true,id:findingId,review_status:reviewStatus},200,origin);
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
    if (!env.YOUTUBE_API_KEY) return json({error:"YouTube connector is not configured. Add YOUTUBE_API_KEY as a Worker secret first."},503,origin);
    const result = await runYoutubeScan(env.DB,env.YOUTUBE_API_KEY,"manual");
    return json({accepted:true,...result},200,origin);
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
    if (env.YOUTUBE_API_KEY) {
      ctx.waitUntil(runYoutubeScan(env.DB,env.YOUTUBE_API_KEY,"scheduled"));
      return;
    }
    const id = makeId();
    const started = now();
    ctx.waitUntil(env.DB.prepare(
      "INSERT INTO scan_runs (id,trigger_type,status,started_at,summary) VALUES (?,'scheduled','skipped',?,?)"
    ).bind(id,started,"Scheduled scan skipped because YOUTUBE_API_KEY is not configured.").run());
  }
};
