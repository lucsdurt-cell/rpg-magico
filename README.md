# RPG Mágico
Simulador narrativo de vida bruxa, projeto de fã. Alpha 0.11.0, etapa 11/21 em andamento. Site estático sem dependências runtime: abra Nova campanha para o assistente de dez passos ou Carregar campanha para registros confirmados. Campanhas em IndexedDB, rascunho separado no localStorage, preferências compartilhadas. Narrador procedural local inicial; conteúdo e validação ainda parciais. Protótipo 0.3.0 em legacy.html conserva seus próprios saves. Desenvolvimento com Node 20+: npm run dev/build/preview/test/lint; npm run typecheck requer tsc. Testes browser em tests/browser.html e tests/creation-browser.html (origem isolada). React/Vite e tipagem integral pendentes, alternativa modular nativa mantida. Leia PROJECT_STATUS.md, docs/ETAPA_02.md e docs/TESTS.md. Pages não confirmado nesta sessão.

Criação refinada: geração completa ou por categoria com perfis, bloqueios, sugestões editáveis e revisão. Testes de geração em tests/generation.test.mjs.

Alpha 0.3.0: abra uma campanha confirmada e selecione Atributos, ranks e desenvolvimento. Laboratório de treino isolado, sem alterar campanha. Relatório em docs/ETAPA_03.md.

Alpha 0.4.0: abra uma campanha confirmada e selecione Calendário, rotinas e avanço temporal. Rotinas e projetos locais, prévia, avanço em blocos e retomada. Relatório em docs/ETAPA_04.md.

Alpha 0.5.0: Salvamentos e memória no menu; pontos protegidos, exportação .wwrpg.json, importação com prévia, ramificação e diário. Arquivos completos podem conter segredos. Faça backups externos; armazenamento local não é garantia contra limpeza do navegador. Ver docs/ETAPA_05.md.

Alpha 0.6.0: abra uma campanha e selecione Iniciar ou continuar história. Capítulos, escolhas, ações livres em PT-BR, avanços temporais, releitura e modo leitura. Sem API obrigatória. Ver docs/ETAPA_06.md.

Alpha 0.7.0: Enciclopédia local no menu e na história, 347 registros preliminares e seis cenas originais com personagens canônicos em janelas iniciais específicas. Modo referência externa exige confirmação de spoilers. Ver docs/ETAPA_07.md e CANON_SOURCES.md.

Alpha 0.8.0: aba Linha temporal com acontecimentos públicos confirmados e comparação externa consentida. Núcleo causal inicial, regras condicionais, recibos internos e consequências persistentes; confrontos, investigação e autonomia ainda incompletos. Ver docs/ETAPA_08.md.

Alpha 0.9.0: NPCs prioritários com autonomia semanal, progressão própria, relações direcionadas, convites de estudo, perfis e grupos observados. Romance e demais sistemas avançados pendentes. GitHub Actions valida npm test, lint e build. Ver docs/ETAPA_09.md.

Alpha 0.10.0: seção Hogwarts com ingresso, matrícula, 13 disciplinas, 85 cadernos, aulas autorizadas, conhecimento individual, biblioteca, avaliações, casas e clubes iniciais. Chrome real validou fluxo de ingresso, IndexedDB e abas; 240 testes nativos aprovados. Educação ainda parcial. Ver docs/ETAPA_10.md.

Alpha 0.11.0: desenvolvimento mágico parcial nas abas Especializações, Habilidades, Técnicas, Treinamentos e Grimório; fontes acadêmicas reais, quatro ensaios modais, Lumos/Nox limitados, rotinas e registros individuais. Ver docs/ETAPA_11.md.

Alpha 0.12.0: aba Duelos na campanha, laboratório de treino isolado com cinco efeitos mágicos simulados e perfis artificiais; não altera os saves. Combate narrativo, equipamentos dinâmicos e varinhas completas pendentes. Ver docs/ETAPA_12.md.

Alpha 0.13.0: aba Magias especiais, fundamentos de Patrono, Animagia, Metamorfomagia, Legilimência e Oclumência. Somente alteração capilar temporária possui efeito limitado; demais poderes funcionais pendentes. Ver docs/ETAPA_13.md.
