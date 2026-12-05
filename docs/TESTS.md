# Atualização 0.2.1
29/29 casos lógicos passaram no runtime JS com adaptadores (18 da criação + 11 de geração). A nova suíte tests/generation.test.mjs cobre 9 perfis x 25 sementes (225 campanhas), imutabilidade, determinismo, bloqueios recuperáveis, sorteio parcial, potencial ilimitado, adulto, personagem comum, 8 culturas, conflitos e diversidade. Sintaxe dos módulos alterados verificada. Não foi executado teste real de navegador/IndexedDB ou build nesta sessão.

# Atualização etapa 2 — 0.2.0
18/18 casos de tests/creation.test.mjs executados no runtime JS da integração com adaptadores de assert/test: personagem comum, cenário principal brasileiro, potencial sem teto 100, calendário/idade, épocas, adulto, linhagem, família/IDs, idade familiar, orçamento, talento original, números inválidos, distribuição com semente, bloqueio de nome, rascunho, isolamento lógico, conhecimento e recuperação. Zero falhas nessa bateria; não é execução nativa do Node nem teste de IndexedDB real. Sintaxe dos novos módulos verificada. tests/creation-browser.html preparado, não executado, testa recuperação no navegador, múltipla seleção, quatro larguras, confirmação duplicada e IndexedDB real; executar em origem isolada (cria campanhas de teste). npm run test/build/lint/typecheck pendentes de checkout local; DNS do container não resolve GitHub. Não há benchmark, auditoria WCAG ou tamanho de bundle medido. Não declarar conclusão da etapa.

---
# Testes — atualização 0.1.1
12 casos de tests/foundation.test.mjs passaram com adaptadores no runtime JS da integração: preferências inválidas, persistência, cinco temas, fundos distintos, CSS, armazenamento bloqueado, IndexedDB indisponível, fonte/contraste. Quatro verificações estáticas adicionais passaram (seletor principal, protótipo, cache-busting e diagnóstico). Nenhuma falha nesses casos. Chromium local excedeu timeout; não houve teste visual confirmado. Teste real preparado em tests/browser.html, execute via servidor local isolado (npm run dev; /tests/browser.html, botão Executar testes). O teste restaura preferências, não altera saves; cobre fundos computados, aria-pressed, reload, protótipo, quatro resoluções e IndexedDB. npm run test executa Node test e regressão do protótipo; npm run build gera dist, npm run lint verifica sintaxe, npm run typecheck requer tsc. Esses comandos ainda não executados de ponta a ponta nesta sessão. Pages não confirmado. Não há números de desempenho validados.

---
# Testes
Sessão atual: 14 verificações passaram, zero falhas observadas: normalização de tema, limites de fonte, valor padrão, tipos, persistência, restauração, recuperação de JSON corrompido, falha de armazenamento, sintaxe dos 3 módulos de UI/dados, entrada e referência legada. Executadas no ambiente JavaScript da integração após leitura do GitHub; não são testes de navegador. A contagem não cobre todo o requisito. Pendente: Chromium 360/768/1024/1440, teclado, contraste composto, Safari/Firefox, desempenho, memória, build Vite, React Testing Library, Vitest, typecheck completo. Node e tsc locais disponíveis; npm e clone bloqueados por DNS. Nenhum benchmark declarado.

## Etapa 3
19/19 casos de tests/development.test.mjs passaram em runtime JS com adaptadores. Simulações de 10 e 50 anos de semanas de referência, sem rejeições nos cenários. Não foi executado build, teste browser/IndexedDB real ou Node nativo. Ver docs/ETAPA_03.md e docs/PROGRESSION_BALANCING.md.

## Etapa 4
24/24 testes lógicos de tests/time.test.mjs passaram com adaptadores JS. Simulações de 1, 7, 20, 50 e 100 anos com rotina semanal; igualdade exata entre blocos 1 e 250 por 30 dias. Não equivale a Node nativo/browser/IndexedDB real. Ver TIME_BENCHMARKS.md e ETAPA_04.md.

Dois testes adicionais: sete modelos editáveis e rejeição atômica de lote inválido.

## Etapa 5
21/21 testes lógicos de tests/persistence.test.mjs passaram no runtime JS com adaptadores, após corrigir ausência de TextEncoder. Benchmark sintético 100 anos/10.000 memórias: 3.226.196 bytes, 18 ms busca, 218 ms exportação, 399 ms importação. tests/persistence-browser.html preparado, não executado; DNS bloqueou clone e build. Ver ETAPA_05.md.

## Etapa 6
24/24 casos lógicos de tests/narrative.test.mjs passaram em runtime JS com adaptadores. Primeira bateria 18/19 (opção absurda truncada), corrigida. Abertura 458 palavras e 12 escolhas; 1000 interpretações 16 ms, 1000 aberturas 17 ms. tests/story-browser.html preparado, não executado. DNS bloqueou clone/build; IndexedDB v3, browser real, RAM, bundle, acessibilidade e tipagem integral pendentes. Ver ETAPA_06.md e NARRATIVE_BENCHMARKS.md.

## Etapa 7
25/25 testes de tests/lore.test.mjs e regressões 24/24 narrativa, 21/21 persistência passaram em runtime JS com adaptadores. Primeira bateria 24/25 por referência complementar indireta; corrigida. 347 registros, 123.929 bytes JSON; 1000 buscas 267 ms, 1000 contextos 129 ms. Não reexecutada suíte temporal inteira; navegador, IndexedDB, build, bundle e RAM pendentes. DNS github.com bloqueou checkout. Ver ETAPA_07.md.

## Etapa 8
27/27 history.test.mjs, 24/24 time.test.mjs, 24/24 narrative.test.mjs passaram em JS com adaptadores de módulos/assert. Persistência 19/21 inicialmente; duas expectativas de total foram ajustadas para separar 2 notas e 3 notícias; reexecução 21/21 aprovada. 1000 avanços puros de 100 anos 364 ms; 10933 bytes serializados. DNS bloqueou checkout; browser, build, RAM e escala maior pendentes. Ver ETAPA_08.md.

## Etapa 9
29/29 novos tests/society.test.mjs e 24/24 regressões temporais via adaptador JS. CI Node 22 inicial 206/210 (duas fixtures de relógio e duas contagens de memórias antigas); corrigidas e reexecutadas: 210/210 totais, zero falhas/ignorados, legado OK, npm run lint e npm run build OK (run 47444828010, release 47445090465). Benchmark reproduzível scripts/benchmark-npcs.mjs. Browser, IndexedDB concorrente, tipagem integral e escalas maiores pendentes. Ver ETAPA_09.md.

## Etapa 10
30 novos tests/academy.test.mjs. Primeiras falhas: contexto ausente em fixtures, inventário +4 referências, modo de casa definida e plano encerrado limitando atividade posterior; corrigidas. CI final Node 22 run 47447492525: 240/240, legado/lint/build/benchmarks OK. Chrome real via scripts/check-academy-browser.mjs: ingresso por cinco capítulos, IndexedDB, empréstimo/estudo, save/fork/restore, sete abas, recarga viewport 390px e nenhum pageerror. Não testados typecheck, WCAG integral, concorrência física, população em grande escala. Ver ETAPA_10.md e ACADEMY_BENCHMARKS.md.

Etapa 11: regressões nativas, teste real check-magic-browser.mjs, benchmarks 1–100 anos e verificação de contratos TS. Evidências finais em DEVELOPMENT_TESTING.md e DEVELOPMENT_BENCHMARKS.md; não equivalem a todos os cenários de aceitação.

Etapa 12 inicial: nove casos adicionados em tests/combat.test.mjs; resultados do novo CI ainda não confirmados. Cobrem requisitos, modalidades, custos, determinismo, limites, desistência, isolamento, varinha e estado inválido. Ver ETAPA_12.md.

Etapa 13 inicial: oito casos novos em tests/special-magic.test.mjs, CI pendente de confirmação. Cobertura de estado antigo, talentos, teoria, treino, efeito temporário, custo, reversão, fork e idempotência. Sem teste específico de navegador até confirmação.

Prioridade 1 etapa 12: seis testes em tests/inventory.test.mjs; CI novo pendente, validação anterior 47463593230 aprovada. Cobertura: migração, equipamento, guarda/localização, uso, fork, adulteração e bloqueio durante treino.

Prioridade 2 etapa 12: três testes adicionados aos conjuntos combat e persistent-duel, para modalidades sem varinha, evidência estruturada e contadores persistentes. CI pendente.

Prioridade 3: seis casos em tests/injuries.test.mjs, CI pendente; CI anterior 47464195966 aprovado. Testes de migração, limiar, penalidade, recuperação, custo, fork, relógio e rejeição de comandos de dano.
