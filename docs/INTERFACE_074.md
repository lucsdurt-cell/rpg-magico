# Interface 074 — abas individuais
29 novas telas em src/components/ui/campaign-modules.js; Histórico e Configurações com cabeçalhos próprios em story.js. História permanece leitor narrativo e Menu principal retorna à entrada. Total: 33 destinos de navegação, incluindo 31 abas não narrativas, História e Menu principal. Layout compartilhado da revisão 073 mantido.
- Ficha: identidade, aparência, personalidade, origem, objetivos. Atributos: valores permanentes, efetivos, iniciais, pendentes e limites, rank.
- Inventário, Equipamentos, Talentos, Habilidades, Conhecimentos, Grimório separados.
- Localização, Exploração, Mapa de conhecimento (não geográfico/navegável), Calendário mensal, Enciclopédia, Instituições.
- Relações, Amigos, Família, NPCs conhecidos, Grupos. Nenhuma amizade ou filiação fictícia criada.
- Treinamentos, Rotinas, Projetos, Disciplinas, Especializações, Pesquisas. Pausa/retomada e validação de projeto usam commitPersistentTime; criação/edição avançada encaminha para aba adequada do editor temporal. Laboratório isolado permanece separado.
- Diário com anotação persistida, Memórias com busca, Conquistas com registros confirmados/indicadores, Histórico paginado, Salvamentos com criação manual/rápida e consulta resumida; restauração/importação/exportação permanecem no editor de persistência.
- Consultas de lore, memórias e saves sob demanda; nenhuma alteração de schema. Preferências de tema compartilhadas e responsividade CSS.
Validação: 29/29 módulos com fixture real de criação/relógio/desenvolvimento sem registros adicionais; 29/29 com fixture sintética preenchida. 58 verificações estruturais JS com adaptador de DOM, não teste real de navegador, CSS, IndexedDB ou cliques. Sem nova etapa narrativa. Sem mudança de fórmulas ou dados existentes. Algumas interfaces apresentam estado vazio legítimo porque mecânicas futuras não existem.
