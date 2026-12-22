// SIGN Mutah HQ - storage API for Vercel. Saves the shared plan in Upstash Redis
// (connect it from the project's Storage tab; Vercel adds KV_REST_API_URL and KV_REST_API_TOKEN).
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = "sign:data", BK = "sign:backups";

const DEF_ROLES = ["President","Co-President","Vice President","Academic","Events & Outreach","Research","Secretary","Treasurer","Media","Advisor"];
const ALL = "All team";
const roleKeys = d => (d.team && Array.isArray(d.team.roles) && d.team.roles.length) ? d.team.roles.map(r => r.key) : DEF_ROLES;
const PHASES = ["p1","p2","p3","p4","pn","p7","p8","p9","p10","p11"];
const STATUS = ["todo","doing","done"];
const KPI = ["members","events","attendance","reached","outputs","chapters"];

async function redis(cmds) {
  const r = await fetch(URL_ + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(cmds)
  });
  if (!r.ok) throw new Error("redis " + r.status);
  return r.json();
}
const blank = () => ({ v: 0, tasks: {}, custom: {}, kpi: {} });
async function load() {
  const [g] = await redis([["GET", KEY]]);
  if (!g || !g.result) return blank();
  try { const d = JSON.parse(g.result); for (const k of ["tasks","custom","kpi"]) if (!d[k] || typeof d[k] !== "object" || Array.isArray(d[k])) d[k] = {}; return d; }
  catch { return blank(); }
}
const okId = id => typeof id === "string" && /^[a-z0-9_-]{1,40}$/i.test(id);

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (!URL_ || !TOKEN) return res.status(500).json({ error: "Storage is not connected. Add Upstash Redis in the project's Storage tab, then redeploy." });
  try {
    if (req.method === "GET") return res.status(200).json(await load());
    if (req.method !== "POST") return res.status(405).json({ error: "method" });
    let b = req.body;
    if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = null; } }
    if (!b || typeof b !== "object" || typeof b.op !== "string") return res.status(400).json({ error: "bad request" });
    if (JSON.stringify(b).length > 20000) return res.status(413).json({ error: "too large" });

    const d = await load();
    const status = STATUS.includes(b.status) ? b.status : "todo";
    const keys = roleKeys(d).concat(ALL);
    const owner = keys.includes(b.owner) ? b.owner : (keys.includes("President") ? "President" : keys[0]);
    const str = (v, n) => typeof v === "string" ? v.trim().slice(0, n) : "";
    switch (b.op) {
      case "setTask":
        if (!okId(b.id)) return res.status(400).json({ error: "id" });
        d.tasks[b.id] = Object.assign({}, d.tasks[b.id], { status, owner });
        break;
      case "setTitle": {
        const title = str(b.title, 200);
        if (!okId(b.id) || !title) return res.status(400).json({ error: "title" });
        d.tasks[b.id] = Object.assign({}, d.tasks[b.id], { title });
        break;
      }
      case "hideTask":
        if (!okId(b.id)) return res.status(400).json({ error: "id" });
        d.tasks[b.id] = Object.assign({}, d.tasks[b.id], { hidden: b.hidden === true });
        break;
      case "setTeam": {
        const t = b.team && typeof b.team === "object" ? b.team : null;
        if (!t || !Array.isArray(t.roles) || !Array.isArray(t.members)) return res.status(400).json({ error: "team" });
        const roles = [], seen = new Set(), names = new Set();
        for (const r of t.roles.slice(0, 40)) {
          const key = str(r && r.key, 40), name = str(r && r.name, 40);
          if (!key || !name || key === ALL || seen.has(key) || names.has(name.toLowerCase())) continue;
          seen.add(key); names.add(name.toLowerCase()); roles.push({ key, name });
        }
        if (!roles.length) return res.status(400).json({ error: "roles" });
        const members = [];
        for (const m of t.members.slice(0, 100)) {
          const name = str(m && m.name, 80);
          if (!name) continue;
          const id = okId(m.id) ? m.id : "m_" + Math.random().toString(36).slice(2, 10);
          const rl = Array.isArray(m.roles) ? m.roles.filter(k => seen.has(k)).slice(0, 3) : [];
          members.push({ id, name, roles: [...new Set(rl)], grad: str(m.grad, 10), next: str(m.next, 80) });
        }
        d.team = { roles, members };
        break;
      }
      case "setCustom": {
        const phase = PHASES.includes(b.phase) ? b.phase : null;
        const title = typeof b.title === "string" ? b.title.trim().slice(0, 200) : "";
        if (!okId(b.id) || !phase || !title) return res.status(400).json({ error: "task" });
        const existing = d.custom[b.id];
        if (!existing && Object.keys(d.custom).length >= 300) return res.status(400).json({ error: "too many tasks" });
        d.custom[b.id] = { phase, title, note: "", owner, status, at: existing && existing.at ? existing.at : Date.now() };
        break;
      }
      case "delCustom":
        if (!okId(b.id)) return res.status(400).json({ error: "id" });
        delete d.custom[b.id];
        break;
      case "setKpi": {
        const k = {}, src = b.kpi && typeof b.kpi === "object" ? b.kpi : {};
        for (const n of KPI) { const v = src[n]; k[n] = (v === null || v === undefined || v === "") ? null : Math.max(0, Math.min(1000000, Math.round(+v) || 0)); }
        d.kpi = k;
        break;
      }
      default:
        return res.status(400).json({ error: "op" });
    }
    d.v = (d.v || 0) + 1;
    d.updated = new Date().toISOString();
    const json = JSON.stringify(d);
    await redis([["SET", KEY, json], ["LPUSH", BK, json], ["LTRIM", BK, "0", "299"]]);
    return res.status(200).json(d);
  } catch (e) {
    return res.status(502).json({ error: "storage unavailable" });
  }
};
