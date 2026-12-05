# Arquitetura
index.html → src/app/main.js (rotas e composição) → components/ui/elements.js (DOM sem HTML externo) e data/demo.js (dados fictícios); services/preferences.js valida e persiste preferências; styles/theme.css contém tokens. types/contracts.ts define contratos estritos iniciais. legacy.html → engine.js é protótipo independente, não motor definitivo. Demonstração não altera campanha. Estado de interface separado das preferências; histórico via hash. Futuro: componentes React, stores Zustand com seletores, motor puro, repositórios Dexie e validação Zod. Simulação orientada a eventos, resolução detalhada/intermediária/agregada, avanços agrupados e workers somente quando medidos. PWA, code splitting e cache versionado ainda pendentes. Fontes usam fallbacks locais. Sem dependências runtime ou serviço pago.

Etapa 2: creation.html carrega módulos somente ao abrir a criação. Catálogos e campos em data/creation.js; engine/creation.js gera, valida e constrói snapshots sem DOM; services/campaigns.js separa rascunho local e confirmação transacional IndexedDB; pages/creation.js compõe UI e navega entre passos; types/creation.ts contém contratos iniciais. IDs derivados de UUID de rascunho tornam a confirmação idempotente. A campanha salva é snapshot inicial imutável nesta etapa; não é o sistema de saves avançado da etapa 5. A raiz carrega lista de campanhas de forma assíncrona. Motor narrativo futuro consome startingContext, sem execução agora.

Geração 0.2.1: data/generation.js (culturas, sugestões e perfis) e engine/generation.js (funções puras de geração por semente, preservação de bloqueios e validação). A UI altera somente o rascunho; a confirmação continua no serviço IndexedDB. Não foi alterado o formato de snapshots confirmados.

Etapa 3: sidecar de desenvolvimento em meta IndexedDB separado do snapshot; motor puro com revisão e IDs de operação; interface development.html e laboratório em memória; simulação isolada em engine/simulation.js. Contratos TS iniciais. Ver docs/ETAPA_03.md.

Etapa 4: calendar.js converte minutos, scheduling.js resolve recorrência e conflito, time.js coordena operações; time-v1 e development-v1 persistem atomicamente em meta. UI time.html e módulos sem dependências externas. Ver ETAPA_04.md.

Etapa 5: IndexedDB v2 aditivo, campaigns/meta/saves/memories/journal. Snapshots completos só em pontos de recuperação, estado corrente em sidecars. services/persistence.js valida transação/revisão, grava journal/memórias junto do motor temporal. engine/persistence.js valida envelope, pesquisa e ramificação. saves.html é central local. Contratos em types/persistence.ts. Ver ETAPA_05.md.

Etapa 6: story.html → pages/story.js → services/persistence.js (playStory/processStory, transações) → engine/narrative.js/data/narrative.js + engine/time.js. Cursor/pending em state.story, capítulo integral em journal.chapter, DB v3 adiciona índice chapterOrder. Snapshot preserva capítulos; histórico por cursor, 15 por página. Ver ETAPA_06.md.

Etapa 7: data/lore/{characters,world,catalog,history}.js → engine/lore.js (imutabilidade, aliases, filtros, contexto) → data/canon-scenes.js e engine/narrative.js (cenas contextualizadas), services/persistence.js (consulta readonly), pages/lore.js e lore.html. DB v3 preservado; referências não modificam campanha. Ver ETAPA_07.md.

Etapa 8: data/historical-events.js → engine/history.js (chronicle v1, condições, índices reversos, recibos, divergências) → engine/time.js (relógio único) → engine/persistence.js (snapshots, memória, fork) / engine/narrative.js (projeção pública) / campaign-modules.js (Linha temporal). DB v3 preservado. Ver ETAPA_08.md.

Etapa 9: data/npc-profiles.js → engine/society.js (indivíduos, decisões, grafo social, convites) → engine/time.js (advanceWorld e relógio único), engine/persistence.js (fork), services/persistence.js (turno transacional), engine/narrative.js e campaign-modules.js (projeções observadas). society v1 dentro de time, DB v3 preservado. Ver ETAPA_09.md.

Etapa 10: data/academy.js → engine/academy.js (academy v1, matrícula, grade, teoria/prática, frequência, biblioteca, boletim, pontuação) → engine/time.js (aulas exclusivas, advanceWorld), engine/society.js (callback semanal de NPCs), engine/persistence.js e services/persistence.js (migração, fork e marcos), narrative.js (ações de ingresso), campaign-modules.js (sete módulos). DB v3 preservado. Ver ETAPA_10.md.

Etapa 11: data/magic.js → engine/magic.js → time.js, academy.js, society.js, persistence e narrative; magic/magicNpcs no clock, sem schema DB novo. UI em magic-module.js. Contratos em types/magic.ts e time.ts. Ver ETAPA_11.md.

Etapa 12 inicial: engine/combat.js puro, data/combat.js e UI combat-module.js na aba Duelos. Estado efêmero em memória, sem gravação IndexedDB, sem segundo relógio de campanha. Contratos types/combat.ts. Ver ETAPA_12.md.

Etapa 13: magic.special opcional, engine/special-magic.js, data/special-magic.js, types/special-magic.ts, UI especial. Comandos passam por applyTime e transações existentes; efeito derivado pelo relógio. Sem novo banco.

Inventário etapa 12: estado opcional inventory v1 no relógio, engine/inventory.js e UI inventory-module.js; migração usa somente varinha inicial, magic.wand permanece flag histórica. Fork remapeia proprietário/possuidor. IA por utilidade no motor de treino.
