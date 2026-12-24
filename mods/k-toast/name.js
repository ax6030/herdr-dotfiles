// Which agent a notification is about, and what that agent is working on.
// Pure functions: the data comes in as arguments, so node can test them.

const strings = (v) => typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : [];

// The agent the action points at: by address, else pane, else a tab holding exactly one.
export function findAgent(action, agents) {
  const ids = new Set(strings(action?.args));
  const by = (key) => agents.filter((a) => ids.has(a[key]));
  const exact = by("address")[0] ?? by("pane")[0];
  if (exact) return exact;
  const tab = by("tab");
  return tab.length === 1 ? tab[0] : null;
}

// clean, leadPanes and title follow k-agents/main.js, so both show the same name.
const clean = (s) => (s ?? "").replace(/^[^\p{L}\p{N}\p{Ps}\p{Pi}]+/u, "").replace(/^\[ [!.] \] /, "").trim();

function leadPanes(all) {
  const leads = new Map();
  for (const p of all) {
    if (!p.terminal) continue;
    const current = leads.get(p.tab);
    if (!current || (!current.program?.agent && (p.program?.agent || (!current.focused && p.focused)))) leads.set(p.tab, p);
  }
  return leads;
}

function title(tab, l) {
  const prog = l?.program?.name;
  const live = clean(l?.title);
  const path = /^[~/]|^[A-Za-z]:\\/.test((l?.title ?? "").replace(/^[^\p{L}\p{N}~/]+/u, ""));
  const telling = live && live !== (l?.terminal ?? l?.address) && live !== prog && !path && !live.includes("@") && live.toLowerCase() !== l?.program?.key;
  return (tab.name === prog || !tab.named) && telling ? live : tab.name;
}

// A name given in shared "k-agents.rows", else the tab's name or terminal title, else the program.
// An automatic tab number is no name (k-agents hides it too).
export function workName(agent, { agents, panes, spaces, rows }) {
  const own = rows?.[agent.address]?.name;
  if (typeof own === "string" && own.trim()) return own.trim();
  const tab = spaces.flatMap((s) => s.tabs).find((t) => t.id === agent.tab);
  const many = agents.filter((a) => a.tab === agent.tab).length > 1;
  const label = tab
    ? title(many ? { ...tab, named: false } : tab, many ? agent : leadPanes(panes).get(agent.tab))
    : clean(agent.title);
  return label && !/^\d+$/.test(label) ? label : (agent.program?.name ?? "");
}
