# ARA 1369 · Ateliê de Festas Populares

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 1369">

**Uma mesa de fantasias para o seu projeto original inspirado em festas.**
Entregue um brief — nome, seu rótulo genérico de inspiração, público,
orçamento, dias, participantes, materiais, paleta, acessibilidade — e ele
planeja cinco fases com alocação de dias/orçamento, custo por
participante, índice de reuso de materiais, tons da paleta, cobertura de
acessibilidade, nota de prontidão, checklist e avisos honestos. Local,
privado, zero dependências.

> **Respeito cultural.** Inspiração não é cópia. Não reproduza símbolos,
> trajes ou rituais sagrados ou restritos de nenhuma comunidade; credite
> e consulte as comunidades de origem. Este ateliê planeja *o seu projeto
> original* — ele não contém fatos sobre festas reais nem inventa
> nenhum; "inspiração" é um rótulo genérico que você escreve.

## O que ele faz

- **Fases**: Escutar & creditar (15% dos dias / 10% do orçamento),
  Desenho & paleta (20/15), Confeccionar fantasias & adereços (35/45),
  Ensaiar & checar acessibilidade (15/10), Celebrar & encerrar (15/20).
  Os dias são repartidos por maior resto e sempre somam o seu total.
- **Dinheiro**: custo dos materiais, % do orçamento usado, restante após
  materiais, orçamento e materiais por participante.
- **Reuso**: parcela dos materiais marcados `reused`, como índice de reuso.
- **Paleta**: cada amostra `#RRGGBB` ganha luminância e tom claro/escuro.
- **Acessibilidade**: nota de cobertura (5 itens = 100) — lista vazia é
  aviso de severidade alta, nunca passa em silêncio.
- **Avisos**: orçamento estourado, orçamento apertado, acessibilidade
  vazia/fina, prazo curto, agenda lotada, sem materiais, reuso baixo,
  paleta vazia ou larga demais, rótulo de inspiração ausente.
- **Checklist**: 10 passos, começando por creditar a inspiração e
  consultar a comunidade de origem.

## Demo (dados fictícios, data fixa 2026-12-17)

```console
$ ./bin/ara1369 demo --lang pt
ARA 1369 Ateliê de Festas Populares — demo (projeto fictício) (2026-12-17)
Neighbourhood Parade Atelier (fictional)
Inspiração (seu rótulo): generic street-festival colours (fictional label) · Público: families and neighbours (fictional)
Orçamento: 4800 · 21 dias · 60 participantes · orçamento por participante: 80
Materiais: 1375 (28.65% · restante após materiais: 3425) · 5/8 reaproveitados · índice de reuso: 62.5%
Acessibilidade: 80/100 (step-free route, seating along the route, quiet corner, large-print programme) · Nota de prontidão: 85/100
Palette: #7C3AED #F472B6 #FACC15 #22D3EE #A3E635 #FFF7ED

Fases (dias / % do orçamento / valor):
  Escutar & creditar                       3d   10%  480
  Desenho & paleta                         4d   15%  720
  Confeccionar fantasias & adereços        8d   45%  2160
  Ensaiar & checar acessibilidade          3d   10%  480
  Celebrar & encerrar                      3d   20%  960

Avisos: nenhum
Itens do checklist: 10
```

![Página mesa de fantasias](assets/print.png)

![Orçamento por fase](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Sem etapa de
instalação, sem dependências.

```sh
./bin/ara1369 demo                          # demo fictícia
./bin/ara1369 demo --lang pt                # relatório em PT (en|pt|es)
./bin/ara1369 demo --json                   # demo em JSON
./bin/ara1369 design exemplo/projeto.json   # planeja o seu brief
./bin/ara1369 design meu.json --json        # plano completo em JSON
./bin/ara1369 grafico                       # imprime assets/grafico.svg
./bin/ara1369 serve                         # http://127.0.0.1:13690/
make test                                   # node --test tests/*.test.ts
make check                                  # testes + diff do gráfico + demo + exemplo
```

JSON do brief: `{name, inspiration, audience, budget, days, participants,
materials:[{name, reused, cost}], palette:["#RRGGBB"], accessibility:[...]}`
(também aceito como `{"project": {...}}`). Veja `exemplo/projeto.json`.

## Página web & API

O `serve` escuta **só em 127.0.0.1:13690**. A página é uma mesa de
fantasias roxo carnaval: amostras de tecido/cor clicáveis, faixas de
fases, números grandes, formulário completo do brief. Interface em
**inglês (padrão), português e espanhol** com seletor visível; a
preferência fica salva em `localStorage` e o `lang` do documento acompanha.

| Rota | O quê |
|---|---|
| `GET /` | página mesa de fantasias trilíngue |
| `GET /api/health` | `{"ok":true,"agente":"ara1369","porta":13690}` |
| `GET /api/demo` | plano da demo fictícia em JSON |
| `POST /api/design` | brief JSON → plano JSON (400 se inválido) |

## Testes

`make test` roda a suíte do Node: matemática do núcleo (repartição de
fases, custo por participante, reuso, luminância), avisos, validação,
rotas do servidor e o contrato trilíngue (dicionários EN/PT/ES com o
mesmo conjunto de chaves, seletor + `localStorage` + padrão EN no HTML
servido, os três READMEs existem e se linkam). `make check` também faz
diff de `assets/grafico.svg` contra uma execução nova de `grafico`.

## Privacidade & limites honestos

- Tudo roda na sua máquina: sem chamadas de rede, sem CDN, sem
  telemetria, sem conta. Seu brief nunca sai de `127.0.0.1`.
- As parcelas das fases e os pesos da prontidão são heurísticas de
  planejamento, não produção profissional de eventos, orçamento,
  segurança ou certificação de acessibilidade. Confira alvarás,
  segurança e acessibilidade com as pessoas e autoridades responsáveis.
- A moeda é sem unidade — os números são na unidade que você colocar.
- Ele não sabe nada sobre festas reais. Qualquer inspiração que você
  nomear é sua para creditar, consultar e transformar em algo original.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
