## Revisão 135 — publicação e cache
CI e publicação do commit fc25388 confirmados. Corrigidos rótulo desatualizado da tela inicial (0.11.0), rotas internas e cache de módulos ES por mapa de importação versionado nas sete páginas ativas. Versão continua 0.13.0 Alpha, etapas 12/13 parciais. Sem alteração de banco ou saves. CI/publicação deste ajuste pendentes.

## Ajuste de saúde — NPCs
Compactação preserva apenas evidências de lesão ativa; sétimo teste adicionado. CI pendente.

## Prioridade 3 — saúde e recuperação (parcial)
CI de modalidades/evidências 47464195966 aprovado. Lesão leve física e sobrecarga mágica geradas somente por esforço efetivo que cruza 95 de fadiga, dano limitado e não letal, penalidades temporárias e recuperação por repouso/sono, bloqueio de esforço correspondente, encerramento de treino quando houver lesão nova. UI Treinamentos com saúde, lesões e repouso pelo relógio. Seis testes novos, CI pendente. Sem ferimentos causados por golpes virtuais, cura mágica, combate real, lesões graves ou mortalidade implementados. Próximo: combate individual contextual contra NPCs com evidência própria.

## Prioridade 2 — modalidades e evidências de treino
Expelliarmus, Protego e Finite passam a permitir ensaios sem varinha separados (inclusive não verbal) com pré-requisitos existentes, efeitos apenas em laboratório/treino. Custos e dificuldade próprios; desarme não bloqueia modo sem varinha aprendido. Evidências estruturadas de cada rodada e contadores persistentes de tentativas, execução, falha, bloqueio, interrupção e custo; não conferem maestria ou XP automática. Três testes novos; CI pendente. Combate real e demais pendências não concluídos.

## Prioridade 1 — inventário, varinha inicial e IA (etapa 12)
CI anterior 47463593230 aprovado. Instância individual da varinha inicial, posse/propriedade/equipamento, guarda e recuperação no local registrado, histórico, familiaridade informativa, integração com ensaios e duelos, IA de utilidade contextual. Seis testes novos; CI pendente. Sem compra, troca a terceiros, danos, lealdade dinâmica ou NPC real. Etapa 13 preservada. Próximo: ampliar modalidades e efeitos, condições reais e combate contextual.

## Retomada da etapa 12 — treino persistente (versão do projeto 0.13.0)
Prompt integral 500 requisitos recebido; escopo exclusivo etapa 12 nesta retomada, código etapa 13 preservado sem ampliação. Treino artificial registrado: rodadas no relógio, custo/fadiga reais, bloqueio de ações concorrentes, retomada, memória de encerramento e fork. Seis testes novos e extensão Chrome, CI pendente. Não equivale a combate narrativo nem NPC real. Próximo: inventário/varinhas, combate real contextual, ferimentos, IA e demais blocos do prompt.

# Estado — Alpha 0.13.0
Etapa 13 iniciada por autorização posterior; etapa 12 parcial com CI 47459984549 aprovado. Cinco fundamentos especiais, treino pelo relógio, talento natural, efeito capilar temporário limitado, reversão e ficha textual, estado opcional em magic.special, oito testes novos pendentes de CI. Patrono, animagia e magia mental funcional ainda pendentes. Prompt integral em docs/PROMPT_ETAPA_13.md, relatório em docs/ETAPA_13.md. Não iniciar 14.

# Estado — Alpha 0.12.0
Etapa 12 iniciada, parcial: laboratório isolado de duelos, cinco efeitos simulados, duas modalidades com varinha, distância, defesa/esquiva, desarme, escudo, incapacitação, IA de três perfis artificiais, reserva e fadiga simuladas, nove testes adicionados. Nenhuma alteração de campanha. CI do incremento pendente; etapa 11 anterior CI 47458415709 concluída com sucesso. Ver docs/ETAPA_12.md. Não iniciar 13.

## Incremento da etapa 11 — grimório
Exportação informativa local e edição/exclusão confirmada de anotações integradas. Três testes adicionados; validação do novo commit pendente. As métricas anteriores abaixo não comprovam este incremento. Não iniciar 12.

# Estado — Alpha 0.11.0
Etapa 11 parcial. 25 áreas, 85 unidades reaproveitadas, 10 habilidades, 5 técnicas, 25 feitiços de referência, 14 estudáveis e ensaiáveis, Lumos/Nox com iluminação limitada, 4 modos de ensaio independentes, grimório, hipóteses, favoritos, fila, rotinas, estudo privado de NPCs, comandos narrativos e snapshots. Interface 075 e sprites 110 preservados. CI final 278/278 no commit bf141912a52a174e9dc7d8b7897fd586d9044d4f (run 47457455293), três fluxos Chrome, contratos TS strict, lint/build e benchmark até 100 anos OK (8906,19 ms; 5217 sessões; 12 NPCs; 10470 bytes de registros mágicos). Ver docs/ETAPA_11.md. Pendências: mentoria, fontes independentes, especialização completa, execução avançada, grafos alternativos, população adulta, WCAG e runtime TS integral. Não iniciar 12.

# Estado — Alpha 0.10.10
Refinamento dos sprites 109: mistura de cores mais suave, proteção dos contornos, sombras e brilhos extremos, tamanhos compactos. Mesma arte-fonte e receitas. Interface 075 preservada. Validação CI pendente.

# Estado — Alpha 0.10.9
Ateliê de sprites artísticos: nove retratos ilustrados, 3 atlases locais, seleção de base, paletas, seed e variantes. Receita visual v1, Interface 075 e IndexedDB preservados. Camadas de geometria ainda não intercambiáveis. Validação de CI em andamento. Sem iniciar etapa 11.

# Estado — Alpha 0.10.8
Correção de cache do ateliê e nova revisão raster. Rota creation-108.html, arquivos ESM inéditos e marcador Arte 108. Testes de regressão no CI. Sem migração de dados.

# Estado — Alpha 0.10.7
Ateliê III: direção artística original JRPG, bustos frontais, anatomia diferenciada e raster 128px. Receitas visuais v1 preservadas. Interface 075. Validação em andamento.

# Estado — Alpha 0.10.6
Revisão artística dos retratos procedurais, mantendo a etapa 10.5 e a Interface 075. Base em três quartos, camadas detalhadas e resolução 192x192. Mesma receita e compatibilidade. Sem iniciar etapa 11.

# Estado — Alpha 0.10.5
Etapa intermediária 10.5: editor visual procedural no passo Aparência, 7 modelos, 6 variações, seed, paletas, retratos Canvas e receitas persistentes. Interface 075 preservada. Validação Chrome real aprovada (run 47450405268): edição, recarga, IndexedDB, ficha, cabeçalho e viewport 390px. Produção artística profissional, envelhecimento, expressões e edição durante a campanha ainda pendentes. Etapa 11 não iniciada. Ver docs/ETAPA_10_5.md.

# Estado — 0.10.0 Alpha
Etapa 10/21 parcial. Interface 075 preservada. Academia v1: 13 disciplinas, 85 unidades/cadernos originais, 4 casas, ingresso por carta e viagem assistida original, matrícula/seleção, grade semanal, aulas de fundo autorizadas, conhecimentos teoria/prática, empréstimos/autorizações, trabalhos, avaliações anuais/NOM/NIEM, pontuação/Taça, 12 estudantes NPC no recorte, sete abas escolares. Estado no relógio e snapshots, sem DB novo. 30 novos testes, CI nativa 240/240, legado/lint/build OK, Chrome real ingresso→IndexedDB→branch/restore→sete abas e viewport 390px OK. Benchmark 7 anos 1134,63ms (12 estudantes/2442 sessões NPC, 81275 bytes academy), ambiente CI. Sem prova de escala plena, administração, professores dinâmicos, clubes completos, disciplina, domínio de feitiços ou geografia detalhada. Tipagem integral/WCAG/concorrência pendentes. Ver docs/ETAPA_10.md e ACADEMY_BENCHMARKS.md. Não iniciar etapa 11.

Estado anterior:
# Estado — 0.9.0 Alpha
Etapa 9/21 parcial. Interface 075 preservada. society v1: 18 NPCs canônicos prioritários, 4 perfis originais de encontro, 24 traços, 11 dimensões relacionais, 8 ações fundamentais, objetivos, necessidades, emoção, estudo/progressão independente, grafo esparso, convites de estudo e recusa, cooperação e revisão educacional causal. Abas Relações, Amigos, NPCs conhecidos e Grupos atualizadas. Estado integrado ao relógio e snapshots; migração sob demanda. 29 testes novos; CI Node 22 210/210 testes totais, legado/lint/build aprovados. Ver docs/ETAPA_09.md e NPC_BENCHMARKS.md. Simulação escolar agregada e limitada a 1987–1998; romance, promessas, rumores, correspondência, agenda individual e demais resolvedores incompletos. Browser/IndexedDB real e tipagem integral pendentes. Não iniciar etapa 10.

Estado anterior:
# Estado — 0.8.0 Alpha
Etapa 8/21 parcial. Interface 075 preservada. Motor histórico chronicle v1 com 28 definições (24 de referência, 4 originais), 9 automáticas condicionadas, 4 dependências, 72 condições, 17 efeitos, propagação causal e integração com relógio, memória, capítulos, Linha temporal e snapshots. 27/27 testes da etapa, 24/24 temporais, 24/24 narrativa; persistência 21/21 após ajustar a contagem de memórias (19/21 inicialmente). 1000 avanços puros de cem anos em 364 ms, 10933 bytes serializados, não medição browser. Não há resolvedores jogáveis de captura, combate ou justiça; recibos internos testados por fixtures. Campanhas antigas inicializadas na próxima operação temporal sem inventar passado. DNS impede checkout/build; integração IndexedDB e navegador pendentes. Ver docs/ETAPA_08.md e HISTORICAL_BENCHMARKS.md. Próximo: completar cadeias e resolvedores, integração de oportunidades e visibilidade individual, modos, validação real e pós-cânone. Não iniciar etapa 9.

Estado anterior preservado no histórico Git:
# Estado — 0.7.0 Alpha
Etapa 7/21 em entrega parcial. Biblioteca local 1.0.0 com 347 registros, 104 personagens (13 perfis de diálogo aprofundados), 61 locais, 30 eventos, 17 famílias, 17 instituições, catálogos mágicos, 11 referências oficiais consultadas, seis cenas originais com NPCs canônicos, enciclopédia restrita/externa, filtros e contratos de autoridade. 25/25 testes da etapa e 45/45 regressões (24 narrativa +21 persistência) passaram via adaptadores JS. 123.929 bytes de JSON; 1000 buscas 267 ms, 1000 contextos 129 ms. Não medido bundle/browser; DNS impede checkout/build. Sem alteração de schema IndexedDB. Ver docs/ETAPA_07.md, CANON_SOURCES.md e LORE_BENCHMARKS.md. Próximo: conferir fontes e ampliar perfis, integração de conhecimento, navegação, cenas literárias, pinning e validação browser/build. Não iniciar etapa 8.

Ajuste visual posterior: resumo da campanha redesenhado em duas colunas no desktop e uma no celular, atalhos com links próprios e ficha inicial claramente identificada. Cache da página creation atualizado para v=071. Teste estrutural de cinco destinos e 19 campos aprovado; browser/Pages pendentes. Etapa 8 não iniciada.
