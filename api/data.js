// SIGN Mutah HQ - storage and accounts API for Vercel.
// Data lives in Upstash Redis (KV_REST_API_URL / KV_REST_API_TOKEN, added by the Vercel integration).
// The first admin account needs the SIGN_SETUP_CODE environment variable.
const crypto = require("crypto");
const PLAN = require("../lib/plan.js");

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const SETUP = process.env.SIGN_SETUP_CODE || "";
const KEY = "sign:data", BK = "sign:backups", UK = "sign:users", LOG = "sign:log";
const SESSION_DAYS = 30;

const ALL = "All team";
const STATUS = ["todo", "doing", "done"];
const STATUS_NAME = { todo: "To do", doing: "In progress", done: "Done" };
const KPI = ["members", "events", "attendance", "reached", "outputs", "chapters"];
const ROLES = ["admin", "editor", "viewer"];

async function redis(cmds) {
  const r = await fetch(URL_ + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(cmds)
  });
  if (!r.ok) throw new Error("redis " + r.status);
  return r.json();
}
const blank = () => ({ v: 0, tasks: {}, custom: {}, kpi: {}, sec: {} });
async function load() {
  const [g] = await redis([["GET", KEY]]);
  let d = blank();
  if (g && g.result) { try { d = JSON.parse(g.result); } catch { d = blank(); } }
  for (const k of ["tasks", "custom", "kpi", "sec"]) if (!d[k] || typeof d[k] !== "object" || Array.isArray(d[k])) d[k] = {};
  if (!d.team || !Array.isArray(d.team.roles) || !Array.isArray(d.team.members)) d.team = { roles: PLAN.DEF_ROLES, members: PLAN.DEF_MEMBERS };
  return d;
}
async function getUsers() {
  const [g] = await redis([["GET", UK]]);
  if (!g || !g.result) return {};
  try { const u = JSON.parse(g.result); return u && typeof u === "object" ? u : {}; } catch { return {}; }
}
const saveUsers = u => redis([["SET", UK, JSON.stringify(u)]]);
const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 32).toString("hex");
const safeEq = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const okId = id => typeof id === "string" && /^[a-z0-9_-]{1,40}$/i.test(id);
const okUser = u => typeof u === "string" && /^[a-z0-9._-]{3,30}$/.test(u);
const okPw = p => typeof p === "string" && p.length >= 8 && p.length <= 200;
const str = (v, n) => typeof v === "string" ? v.trim().slice(0, n) : "";
const pub = (username, u) => ({ username, name: u.name || username, role: u.role });

async function newSession(username) {
  const token = crypto.randomBytes(32).toString("hex");
  await redis([["SET", "sign:sess:" + token, username, "EX", String(SESSION_DAYS * 86400)]]);
  return token;
}
async function auth(req) {
  const m = String(req.headers.authorization || "").match(/^Bearer ([a-f0-9]{64})$/);
  if (!m) return null;
  const [g] = await redis([["GET", "sign:sess:" + m[1]]]);
  if (!g || !g.result) return null;
  const users = await getUsers();
  const u = users[g.result];
  if (!u) return null;
  return { username: g.result, user: u, token: m[1], users };
}
function taskTitle(d, id) {
  const t = d.tasks[id];
  if (t && t.title) return t.title;
  const m = /^(p\w+)-(\d+)$/.exec(id);
  if (!m) return id;
  const ph = PLAN.P.find(p => p.id === m[1]);
  return ph && ph.t[+m[2]] ? ph.t[+m[2]][0] : id;
}
async function readLog() {
  const [g] = await redis([["LRANGE", LOG, "0", "19"]]);
  return ((g && g.result) || []).map(s => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean);
}
async function respond(res, d, a, lite) {
  const out = Object.assign({}, d, { me: pub(a.username, a.user), log: await readLog() });
  if (!lite) {
    const { PRIV, GAMEPLAN, ...shared } = PLAN;
    out.plan = a.user && a.user.role === "admin" ? Object.assign({}, shared, { priv: PRIV, gameplan: GAMEPLAN }) : shared;
  }
  return res.status(200).json(out);
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (!URL_ || !TOKEN) return res.status(500).json({ error: "Storage is not connected. Add Upstash Redis in the project's Storage tab, then redeploy." });
  try {
    const lite = String(req.url || "").includes("lite=1");
    if (req.method === "GET") {
      const a = await auth(req);
      if (!a) {
        const users = await getUsers();
        const none = Object.keys(users).length === 0;
        return res.status(401).json({ error: "login", needsSetup: none, setupEnabled: none && !!SETUP });
      }
      return respond(res, await load(), a, lite);
    }
    if (req.method !== "POST") return res.status(405).json({ error: "method" });
    let b = req.body;
    if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = null; } }
    if (!b || typeof b !== "object" || typeof b.op !== "string") return res.status(400).json({ error: "bad request" });
    if (JSON.stringify(b).length > 40000) return res.status(413).json({ error: "too large" });

    // ---- no login needed ----
    if (b.op === "login") {
      const username = str(b.username, 30).toLowerCase();
      if (!okUser(username) || typeof b.password !== "string") return res.status(400).json({ error: "Wrong username or password." });
      const fk = "sign:fail:" + username;
      const [f] = await redis([["GET", fk]]);
      if (f && +f.result >= 10) return res.status(429).json({ error: "Too many attempts. Try again in 15 minutes." });
      const users = await getUsers();
      const u = users[username];
      if (!u || !safeEq(hashPw(b.password, u.salt), u.hash)) {
        await redis([["INCR", fk], ["EXPIRE", fk, "900"]]);
        return res.status(401).json({ error: "Wrong username or password." });
      }
      await redis([["DEL", fk]]);
      return res.status(200).json({ token: await newSession(username), me: pub(username, u) });
    }
    if (b.op === "setup") {
      const users = await getUsers();
      if (Object.keys(users).length) return res.status(403).json({ error: "Setup is already done. Log in instead." });
      if (!SETUP) return res.status(403).json({ error: "Setup code is not set in Vercel yet." });
      if (!safeEq(String(b.code || ""), SETUP)) return res.status(403).json({ error: "Wrong setup code." });
      const username = str(b.username, 30).toLowerCase(), name = str(b.name, 60);
      if (!okUser(username)) return res.status(400).json({ error: "Username: 3 to 30 lowercase letters, numbers, dots, dashes or underscores." });
      if (!okPw(b.password)) return res.status(400).json({ error: "Password: at least 8 characters." });
      const salt = crypto.randomBytes(16).toString("hex");
      users[username] = { name: name || username, role: "admin", salt, hash: hashPw(b.password, salt), created: Date.now() };
      await saveUsers(users);
      return res.status(200).json({ token: await newSession(username), me: pub(username, users[username]) });
    }

    // ---- login needed ----
    const a = await auth(req);
    if (!a) return res.status(401).json({ error: "login" });
    const role = a.user.role, isAdmin = role === "admin", canEdit = role === "admin" || role === "editor";
    const deny = () => res.status(403).json({ error: "Your account can't do that." });

    if (b.op === "logout") { await redis([["DEL", "sign:sess:" + a.token]]); return res.status(200).json({ ok: true }); }
    if (b.op === "changePassword") {
      if (!safeEq(hashPw(String(b.old || ""), a.user.salt), a.user.hash)) return res.status(400).json({ error: "Current password is wrong." });
      if (!okPw(b.password)) return res.status(400).json({ error: "New password: at least 8 characters." });
      const users = a.users; const salt = crypto.randomBytes(16).toString("hex");
      users[a.username] = Object.assign({}, users[a.username], { salt, hash: hashPw(b.password, salt) });
      await saveUsers(users);
      return res.status(200).json({ ok: true });
    }
    if (b.op === "listUsers") {
      if (!isAdmin) return deny();
      return res.status(200).json({ users: Object.entries(a.users).map(([k, u]) => pub(k, u)).sort((x, y) => x.name.localeCompare(y.name)) });
    }
    if (b.op === "saveUser" || b.op === "deleteUser") {
      if (!isAdmin) return deny();
      const users = a.users;
      const username = str(b.username, 30).toLowerCase();
      if (!okUser(username)) return res.status(400).json({ error: "Username: 3 to 30 lowercase letters, numbers, dots, dashes or underscores." });
      const admins = Object.entries(users).filter(([k, u]) => u.role === "admin").map(([k]) => k);
      if (b.op === "deleteUser") {
        if (!users[username]) return res.status(404).json({ error: "No such account." });
        if (username === a.username) return res.status(400).json({ error: "You can't delete your own account." });
        delete users[username];
      } else {
        const existing = users[username];
        const r = ROLES.includes(b.role) ? b.role : "editor";
        if (existing && existing.role === "admin" && r !== "admin" && admins.length <= 1) return res.status(400).json({ error: "Keep at least one admin." });
        if (!existing && !okPw(b.password)) return res.status(400).json({ error: "Password: at least 8 characters." });
        if (b.password && !okPw(b.password)) return res.status(400).json({ error: "Password: at least 8 characters." });
        const u = Object.assign({ created: Date.now() }, existing, { name: str(b.name, 60) || (existing && existing.name) || username, role: r });
        if (b.password) { u.salt = crypto.randomBytes(16).toString("hex"); u.hash = hashPw(b.password, u.salt); }
        users[username] = u;
      }
      await saveUsers(users);
      return res.status(200).json({ users: Object.entries(users).map(([k, u]) => pub(k, u)).sort((x, y) => x.name.localeCompare(y.name)) });
    }

    // ---- plan data ----
    if (!canEdit) return deny();
    const d = await load();
    const keys = d.team.roles.map(r => r.key).concat(ALL);
    const status = STATUS.includes(b.status) ? b.status : "todo";
    const owner = keys.includes(b.owner) ? b.owner : (keys.includes("President") ? "President" : keys[0]);
    const roleName = k => (d.team.roles.find(r => r.key === k) || {}).name || k;
    const by = { by: a.user.name || a.username, at: Date.now() };
    let note = "";
    switch (b.op) {
      case "setTask": {
        if (!okId(b.id)) return res.status(400).json({ error: "id" });
        const prev = d.tasks[b.id] || {};
        // Members can change status only; owner changes are admin-only.
        d.tasks[b.id] = Object.assign({}, prev, { status }, isAdmin ? { owner } : {}, by);
        note = prev.owner && prev.owner !== owner && prev.status === status
          ? `gave "${taskTitle(d, b.id)}" to ${roleName(owner)}`
          : `set "${taskTitle(d, b.id)}" to ${STATUS_NAME[status]}`;
        break;
      }
      case "setTitle": {
        if (!isAdmin) return deny();
        const title = str(b.title, 200);
        if (!okId(b.id) || !title) return res.status(400).json({ error: "title" });
        const upd = { title };
        if (typeof b.note === "string") upd.note = str(b.note, 600);
        d.tasks[b.id] = Object.assign({}, d.tasks[b.id], upd, by);
        note = `edited "${title}"`;
        break;
      }
      case "hideTask":
        if (!isAdmin) return deny();
        if (!okId(b.id)) return res.status(400).json({ error: "id" });
        d.tasks[b.id] = Object.assign({}, d.tasks[b.id], { hidden: b.hidden === true }, by);
        note = `${b.hidden === true ? "removed" : "restored"} "${taskTitle(d, b.id)}"`;
        break;
      case "setCustom": {
        const phase = (PLAN.P.some(p => p.id === b.phase) || (d.sec[b.phase] && d.sec[b.phase].custom)) ? b.phase : null;
        const title = str(b.title, 200);
        if (!okId(b.id) || !phase || !title) return res.status(400).json({ error: "task" });
        const existing = d.custom[b.id];
        if (!existing && !isAdmin) return deny();
        if (!isAdmin) {
          // Members can change the status of an existing task only.
          d.custom[b.id] = Object.assign({}, existing, { status, by: by.by, changed: by.at });
          note = `set "${existing.title}" to ${STATUS_NAME[status]}`;
          break;
        }
        if (!existing && Object.keys(d.custom).length >= 300) return res.status(400).json({ error: "too many tasks" });
        const tnote = typeof b.note === "string" ? str(b.note, 600) : (existing && typeof existing.note === "string" ? existing.note : "");
        d.custom[b.id] = Object.assign({ phase, title, note: tnote, owner, status, at: existing && existing.at ? existing.at : Date.now() }, { by: by.by, changed: by.at });
        note = existing ? (existing.title !== title || existing.note !== tnote ? `edited "${title}"` : existing.status !== status ? `set "${title}" to ${STATUS_NAME[status]}` : `gave "${title}" to ${roleName(owner)}`) : `added "${title}"`;
        break;
      }
      case "delCustom":
        if (!isAdmin) return deny();
        if (!okId(b.id)) return res.status(400).json({ error: "id" });
        note = d.custom[b.id] ? `removed "${d.custom[b.id].title}"` : "removed a task";
        delete d.custom[b.id];
        break;
      case "setSection": {
        if (!isAdmin) return deny();
        const name = str(b.name, 80), sub = str(b.sub, 200);
        if (!okId(b.id) || !name) return res.status(400).json({ error: "Give the section a name." });
        const base = PLAN.P.some(p => p.id === b.id);
        const ex = d.sec[b.id];
        if (!base && !(ex && ex.custom)) {
          if (!/^s_[a-z0-9]{4,30}$/i.test(b.id)) return res.status(400).json({ error: "id" });
          if (Object.values(d.sec).filter(s => s && s.custom).length >= 30) return res.status(400).json({ error: "too many sections" });
        }
        const allIds = PLAN.P.map(p => p.id).concat(Object.keys(d.sec).filter(k => d.sec[k] && d.sec[k].custom));
        const after = typeof b.after === "string" && allIds.includes(b.after) && b.after !== b.id ? b.after : (ex && ex.after) || "";
        d.sec[b.id] = Object.assign({}, ex, { name, sub }, base ? {} : { custom: true, after, at: ex && ex.at ? ex.at : Date.now() }, by);
        note = ex || base ? `edited the section "${name}"` : `added the section "${name}"`;
        break;
      }
      case "hideSection": {
        if (!isAdmin) return deny();
        if (!okId(b.id) || !(PLAN.P.some(p => p.id === b.id) || (d.sec[b.id] && d.sec[b.id].custom))) return res.status(400).json({ error: "id" });
        d.sec[b.id] = Object.assign({}, d.sec[b.id], { hidden: b.hidden === true }, by);
        const nm = d.sec[b.id].name || (PLAN.P.find(p => p.id === b.id) || {}).name || "a section";
        note = `${b.hidden === true ? "removed" : "restored"} the section "${nm}"`;
        break;
      }
      case "setKpi": {
        const k = {}, src = b.kpi && typeof b.kpi === "object" ? b.kpi : {};
        for (const n of KPI) { const v = src[n]; k[n] = (v === null || v === undefined || v === "") ? null : Math.max(0, Math.min(1000000, Math.round(+v) || 0)); }
        d.kpi = k;
        note = "updated the chapter numbers";
        break;
      }
      case "setTeam": {
        if (!isAdmin) return deny();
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
        note = "updated the team";
        break;
      }
      default:
        return res.status(400).json({ error: "op" });
    }
    d.v = (d.v || 0) + 1;
    d.updated = new Date().toISOString();
    const json = JSON.stringify(d);
    const entry = JSON.stringify({ at: by.at, who: by.by, what: note });
    await redis([["SET", KEY, json], ["LPUSH", BK, json], ["LTRIM", BK, "0", "299"], ["LPUSH", LOG, entry], ["LTRIM", LOG, "0", "199"]]);
    return respond(res, d, a, true);
  } catch (e) {
    return res.status(502).json({ error: "storage unavailable" });
  }
};
