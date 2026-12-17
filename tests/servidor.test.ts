import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor, PORTA_PADRAO } from "../src/servidor.ts";
import { BRIEF_DEMO } from "../src/demo.ts";

let server: Server;
let base = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("health reports agente and porta 13690", async () => {
  assert.equal(PORTA_PADRAO, 13690);
  const r = await fetch(`${base}/api/health`);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1369", porta: 13690 });
});

test("GET / serves the costume-table page", async () => {
  const r = await fetch(`${base}/`);
  const html = await r.text();
  assert.match(html, /Popular Festival Atelier/);
  assert.match(html, /swatch/);
});

test("GET /api/demo returns the fictional plan", async () => {
  const p = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(p.referenceDate, "2026-12-17");
  assert.equal(p.phases.length, 5);
  assert.equal(p.costPerParticipant, 80);
});

test("POST /api/design plans a brief; bad brief is 400", async () => {
  const ok = await fetch(`${base}/api/design`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify(BRIEF_DEMO),
  });
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).reuseIndexPct, 62.5);

  const bad = await fetch(`${base}/api/design`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ budget: -5 }),
  });
  assert.equal(bad.status, 400);
  assert.equal((await bad.json()).ok, false);
});

test("unknown route is 404", async () => {
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});
