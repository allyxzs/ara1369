import { test } from "node:test";
import assert from "node:assert/strict";
import { projetar, repartirDias, luminancia, ErroAtelie, FASES } from "../src/atelie.ts";
import { executarDemo, relatorio, BRIEF_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo is deterministic, fictional and dated 2026-12-17", () => {
  const a = executarDemo();
  assert.deepEqual(a, executarDemo());
  assert.equal(a.referenceDate, "2026-12-17");
  assert.match(a.name, /fictional/i);
  assert.match(a.inspiration, /fictional/i);
});

test("phase days sum to total and budget shares sum to 100", () => {
  const p = executarDemo();
  assert.equal(p.phases.reduce((s, f) => s + f.days, 0), p.days);
  assert.equal(p.phases.reduce((s, f) => s + f.budgetSharePct, 0), 100);
  assert.equal(Math.round(p.phases.reduce((s, f) => s + f.budgetAmount, 0)), p.budget);
  assert.deepEqual(repartirDias(10, FASES.map((f) => f.dayShare)).reduce((a, b) => a + b, 0), 10);
  assert.deepEqual(repartirDias(1, [15, 20, 35, 15, 15]), [0, 0, 1, 0, 0]);
});

test("cost per participant, reuse index and remaining are exact", () => {
  const p = executarDemo();
  assert.equal(p.costPerParticipant, 80); // 4800 / 60
  assert.equal(p.materialsCost, 1375);
  assert.equal(p.budgetRemaining, 3425);
  assert.equal(p.reusedCount, 5);
  assert.equal(p.reuseIndexPct, 62.5);
  assert.equal(p.accessibilityScore, 80);
  assert.deepEqual(p.warnings, []);
});

test("warnings fire for over budget, empty accessibility, short deadline", () => {
  const p = projetar({
    name: "Rushed (fictional)", budget: 100, days: 3, participants: 50,
    materials: [{ name: "new fabric", reused: false, cost: 400 }],
    palette: [], accessibility: [],
  });
  const codes = p.warnings.map((w) => w.code);
  for (const c of ["over_budget", "no_accessibility", "short_deadline", "low_reuse", "empty_palette", "no_inspiration_label"])
    assert.ok(codes.includes(c), c);
  assert.ok(p.readinessScore < executarDemo().readinessScore);
});

test("palette luminance classifies light and dark, rejects bad hex", () => {
  assert.ok(luminancia("#FFFFFF") > 0.9);
  assert.ok(luminancia("#000000") < 0.01);
  assert.throws(() => luminancia("purple"), ErroAtelie);
  const p = projetar({ ...BRIEF_DEMO, palette: ["#fff7ed", "#160b2e"] });
  assert.deepEqual(p.palette.map((c) => c.tone), ["light", "dark"]);
  assert.deepEqual(p.palette.map((c) => c.hex), ["#FFF7ED", "#160B2E"]);
});

test("validation rejects missing name, negative budget, zero participants", () => {
  assert.throws(() => projetar({ budget: 1, days: 1, participants: 1 }), ErroAtelie);
  assert.throws(() => projetar({ name: "x", budget: -1, days: 1, participants: 1 }), ErroAtelie);
  assert.throws(() => projetar({ name: "x", budget: 1, days: 1, participants: 0 }), ErroAtelie);
  assert.throws(() => projetar("nope"), ErroAtelie);
  assert.throws(() => projetar({ name: "x", budget: 1, days: 1, participants: 1, materials: [{ cost: 1 }] }), ErroAtelie);
});

test("wrapped brief {project:{...}} is accepted; checklist always credits origin", () => {
  const p = projetar({ project: BRIEF_DEMO });
  assert.equal(p.name, BRIEF_DEMO.name);
  assert.equal(p.checklist[0].id, "credit_and_consult");
  assert.equal(p.checklist.length, 10);
});

test("report speaks en/pt/es and carries the cultural-respect note", () => {
  assert.match(relatorio(executarDemo(), "en"), /Inspiration is not copying/);
  assert.match(relatorio(executarDemo(), "pt"), /Inspiração não é cópia/);
  assert.match(relatorio(executarDemo(), "es"), /La inspiración no es copia/);
});

test("grafico is deterministic SVG with phase shares", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.match(svg, /^<svg /);
  assert.match(svg, /45%/);
  assert.match(svg, /2026-12-17/);
});
