# ARA 1369 · Popular Festival Atelier

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1369 logo">

**A costume table for your own original festival-inspired project.**
Give it a brief — name, your generic inspiration label, audience, budget,
days, participants, materials, palette, accessibility — and it plans five
phases with day/budget allocation, cost per participant, a material-reuse
index, palette tones, accessibility coverage, a readiness score, a
checklist and honest warnings. Local, private, zero dependencies.

> **Cultural respect.** Inspiration is not copying. Do not reproduce
> sacred or restricted symbols, costumes or rituals of any community;
> credit and consult the communities of origin. This atelier plans
> *your own original project* — it contains no facts about real
> festivals and invents none; "inspiration" is a generic label you write.

## What it does

- **Phases**: Listen & credit (15% of days / 10% of budget), Design &
  palette (20/15), Make costumes & props (35/45), Rehearse &
  accessibility check (15/10), Celebrate & wrap up (15/20). Days are
  split by largest remainder, so they always sum to your total.
- **Money**: materials cost, % of budget used, remaining after materials,
  budget and materials per participant.
- **Reuse**: share of materials marked `reused`, as a reuse index.
- **Palette**: each `#RRGGBB` swatch gets a luminance and light/dark tone.
- **Accessibility**: coverage score (5 items = 100) — an empty list is a
  high-severity warning, never silently fine.
- **Warnings**: over budget, tight budget, empty/thin accessibility,
  short deadline, crowded schedule, no materials, low reuse, empty or
  over-wide palette, missing inspiration label.
- **Checklist**: 10 steps, starting with crediting the inspiration and
  consulting its community of origin.

## Demo (fictional data, fixed date 2026-12-17)

```console
$ ./bin/ara1369 demo
ARA 1369 Popular Festival Atelier — demo (fictional project) (2026-12-17)
Neighbourhood Parade Atelier (fictional)
Inspiration (your label): generic street-festival colours (fictional label) · Audience: families and neighbours (fictional)
Budget: 4800 · 21 days · 60 participants · budget per participant: 80
Materials: 1375 (28.65% · remaining after materials: 3425) · 5/8 reused · reuse index: 62.5%
Accessibility: 80/100 (step-free route, seating along the route, quiet corner, large-print programme) · Readiness score: 85/100
Palette: #7C3AED #F472B6 #FACC15 #22D3EE #A3E635 #FFF7ED

Phases (days / budget share / amount):
  Listen & credit                          3d   10%  480
  Design & palette                         4d   15%  720
  Make costumes & props                    8d   45%  2160
  Rehearse & accessibility check           3d   10%  480
  Celebrate & wrap up                      3d   20%  960

Warnings: none
Checklist items: 10
```

![Costume-table page](assets/print.png)

![Budget by phase](assets/grafico.svg)

## Run it

Requires Node.js 22+ (native TypeScript type stripping). No install step,
no dependencies.

```sh
./bin/ara1369 demo                          # fictional demo
./bin/ara1369 demo --lang pt                # report in PT (en|pt|es)
./bin/ara1369 demo --json                   # demo as JSON
./bin/ara1369 design exemplo/projeto.json   # plan your brief
./bin/ara1369 design my.json --json         # full plan as JSON
./bin/ara1369 grafico                       # print assets/grafico.svg
./bin/ara1369 serve                         # http://127.0.0.1:13690/
make test                                   # node --test tests/*.test.ts
make check                                  # tests + chart diff + demo + example
```

Brief JSON: `{name, inspiration, audience, budget, days, participants,
materials:[{name, reused, cost}], palette:["#RRGGBB"], accessibility:[...]}`
(also accepted wrapped as `{"project": {...}}`). See `exemplo/projeto.json`.

## Web page & API

`serve` binds **127.0.0.1:13690 only**. The page is a carnival-purple
costume table: clickable fabric/colour swatches, phase ribbons, big
numbers, full brief form. Interface in **English (default), Portuguese
and Spanish** with a visible selector; the preference is saved in
`localStorage` and the document `lang` follows.

| Route | What |
|---|---|
| `GET /` | trilingual costume-table page |
| `GET /api/health` | `{"ok":true,"agente":"ara1369","porta":13690}` |
| `GET /api/demo` | fictional demo plan as JSON |
| `POST /api/design` | brief JSON → plan JSON (400 on invalid brief) |

## Tests

`make test` runs the Node test suite: core math (phase split, cost per
participant, reuse, luminance), warnings, validation, server routes, and
the trilingual contract (EN/PT/ES dictionaries share the exact same keys,
selector + `localStorage` + EN default in the served HTML, the three
READMEs exist and link to each other). `make check` also diffs
`assets/grafico.svg` against a fresh `grafico` run.

## Privacy & honest limits

- Everything runs on your machine: no network calls, no CDN, no
  telemetry, no account. Your brief never leaves `127.0.0.1`.
- The phase shares and readiness weights are planning heuristics, not
  professional event production, budgeting, safety or accessibility
  certification. Check permits, safety and accessibility with the people
  and authorities responsible where you are.
- Currency is unitless — numbers are whatever unit you put in.
- It knows nothing about real festivals. Any inspiration you name is
  yours to credit, consult about, and transform into something original.

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
