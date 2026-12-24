// Runs the server page's app.js against a small DOM in which HTML parsing is an
// error, so text from the server can only reach the page as text.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const dir = new URL("../src/itonami_organism_viz/frontend/", import.meta.url);
const html = readFileSync(new URL("index.html", dir), "utf8");
const css = readFileSync(new URL("style.css", dir), "utf8");
const source = readFileSync(new URL("app.js", dir), "utf8");

class El {
  tag: string;
  kids: any[] = [];
  attrs: Record<string, string> = {};
  on: Record<string, Array<(e: any) => void>> = {};
  className = "";
  hidden = false;
  value = "";
  classList = { add() {}, remove() {} };
  constructor(tag: string) { this.tag = tag; }
  setAttribute(k: string, v: unknown) {
    assert.ok(!/^on/i.test(k), `event attribute ${k}`);
    this.attrs[k] = String(v);
  }
  getAttribute(k: string) { return this.attrs[k] ?? null; }
  addEventListener(k: string, f: (e: any) => void) { (this.on[k] ??= []).push(f); }
  append(...k: any[]) { this.kids.push(...k); }
  appendChild(k: any) { this.kids.push(k); return k; }
  insertBefore(k: any) { this.kids.unshift(k); return k; }
  removeChild(k: any) { this.kids.splice(this.kids.indexOf(k), 1); return k; }
  replaceChildren(...k: any[]) { this.kids = k; }
  get firstChild() { return this.kids[0] ?? null; }
  get lastChild() { return this.kids.at(-1) ?? null; }
  get children() { return this.kids; }
  get textContent(): string { return this.kids.map((k) => (typeof k === "string" ? k : k.textContent)).join(""); }
  set textContent(v: unknown) { this.kids = [String(v)]; }
  set innerHTML(_: string) { throw new Error("innerHTML"); }
  set outerHTML(_: string) { throw new Error("outerHTML"); }
  insertAdjacentHTML() { throw new Error("insertAdjacentHTML"); }
  all(): El[] { return this.kids.flatMap((k) => (k instanceof El ? [k, ...k.all()] : [])); }
  querySelectorAll() { return this.all().filter((e) => "data-entity" in e.attrs); }
  click() { for (const f of this.on.click ?? []) f({ preventDefault() {}, stopPropagation() {} }); }
}

const ATTACKS = [
  "<script>globalThis.pwned=1</script>",
  '<img src=x onerror="globalThis.pwned=1">',
  '" onmouseover="globalThis.pwned=1" x="',
  "'><svg onload=globalThis.pwned=1>",
];
const stateWith = (text: string) => ({
  timestamp: 1_800_000_000,
  alive: { M_motion: 0, D_diversity: 0, C_coupling: 0, P_pruning: 0, G_generational: 0 },
  axis_scores: {},
  entities: { [text]: { id: text, kind: text, title: text, neighbors: [text, "b"], state: { note: text }, chat_invite: text } },
  pruning: [{ id: text, severity: 1, idle_days: text, reasons: [text, "old"] }],
  activity: [{ type: text, summary: text }],
});

async function open(state: any) {
  const byId = new Map<string, El>();
  for (const m of html.matchAll(/<([a-z]+)[^>]*\bid="([^"]+)"/g)) byId.set(m[2], new El(m[1]));
  byId.get("stale")!.hidden = true;
  const streams: any[] = [];
  const timers = new Map<number, () => void>();
  const world: any = {
    document: {
      querySelector: (s: string) => byId.get(s.slice(1)) ?? null,
      querySelectorAll: () => [],
      createElement: (t: string) => new El(t),
      createElementNS: (_: string, t: string) => new El(t),
      createTextNode: (t: unknown) => String(t),
    },
    CSS: { escape: (s: string) => s },
    EventSource: class { readyState = 1; constructor() { streams.push(this); } },
    fetch: async () => { if (!state) throw new Error("offline"); return { json: async () => state }; },
    setTimeout: (f: () => void) => { timers.set(timers.size + 1, f); return timers.size; },
    clearTimeout: (id: number) => { if (timers.has(id)) timers.set(id, () => {}); },
  };
  vm.runInNewContext(source, world);
  for (let i = 0; i < 20 && !streams.length; i++) await new Promise((r) => setImmediate(r));
  const get = (id: string) => byId.get(id)!;
  const send = (ev: object) => streams[0].onmessage({ data: JSON.stringify(ev) });
  return { world, get, send, stream: streams[0], quiet: () => [...timers.values()].forEach((f) => f()) };
}

describe("server page: text from the server stays text", () => {
  for (const text of ATTACKS) {
    it(`shows ${text} as it is`, async () => {
      const p = await open(stateWith(text));
      const row = p.get("pruning-list").kids[0];
      assert.equal(row.textContent, `🪒 ${text} · idle ${text}日 · ${text}; old`);
      assert.deepEqual(row.all().map((e: El) => e.tag), ["code"]);
      row.click();
      assert.equal(p.get("entity-sub").textContent, `${text} · ${text} · neighbors: ${text}, b`);
      assert.deepEqual(p.get("entity-sub").all().map((e) => e.tag), ["code", "a", "a"]);
      assert.deepEqual(p.get("entity-sub").all().flatMap((e) => Object.entries(e.attrs)), [["href", "#"], ["href", "#"]]);
      assert.ok(p.get("activity-list").textContent.includes(text));
      assert.ok(p.get("chat-log").textContent.includes(text));
      // The neighbour link still works.
      p.get("entity-sub").all()[2].click();
      assert.equal(p.get("entity-title").textContent, "b");
      assert.equal(p.world.pwned, undefined);
    });
  }

  it("shows empty lists", async () => {
    const s = stateWith("a");
    s.pruning = [];
    s.entities.a.neighbors = [];
    const p = await open(s);
    assert.match(p.get("pruning-list").textContent, /^候補なし/);
    p.world.selectEntity("a");
    assert.equal(p.get("entity-sub").textContent, "a · a · neighbors: —");
  });
});

describe("server page: what a person is told", () => {
  it("says before the chat form that everyone connected receives the messages", () => {
    const notice = html.match(/<p id="chat-notice">([^<]*)<\/p>\s*<form id="chat-form">/);
    assert.match(notice?.[1] ?? "", /全員に送られます/);
    assert.match(html, /<input id="chat-input"[^>]*aria-describedby="chat-notice"/);
    assert.doesNotMatch(css, /#chat-notice\s*{[^}]*(display:\s*none|visibility:\s*hidden)/);
  });

  it("has a stale banner that starts hidden and is announced", () => {
    assert.match(html, /<div id="stale" role="alert" hidden><\/div>/);
  });

  it("warns while the stream is down, until a new state arrives", async () => {
    const p = await open(stateWith("a"));
    assert.equal(p.get("stale").hidden, true);
    p.stream.onerror();
    assert.equal(p.get("stale").hidden, false);
    assert.match(p.get("stale").textContent, /接続が切れました.*最新ではありません.*時点の古い情報/);
    p.stream.onopen();
    p.send({ type: "heartbeat" });
    assert.equal(p.get("stale").hidden, false, "a reconnect alone does not make the picture new");
    p.send({ type: "hello", state: stateWith("a") });
    assert.equal(p.get("stale").hidden, true);
  });

  it("asks for a reload when the browser gave up", async () => {
    const p = await open(stateWith("a"));
    p.stream.readyState = 2;
    p.stream.onerror();
    assert.match(p.get("stale").textContent, /読み込み直してください/);
  });

  it("warns when the server goes quiet without closing", async () => {
    const p = await open(stateWith("a"));
    p.send({ type: "heartbeat" });
    assert.equal(p.get("stale").hidden, true);
    p.quiet();
    assert.match(p.get("stale").textContent, /更新が止まっています/);
    assert.equal(p.get("stale").hidden, false);
  });

  it("warns when the stream never says anything", async () => {
    const p = await open(stateWith("a"));
    p.quiet();
    assert.equal(p.get("stale").hidden, false);
  });

  it("warns when the first load fails", async () => {
    const p = await open(null);
    assert.match(p.get("stale").textContent, /取得できませんでした.*まだ何も受け取っていません/);
    assert.equal(p.get("stale").hidden, false);
  });
});
