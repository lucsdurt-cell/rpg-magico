# Relatório de desenvolvimento — 0.2.0 Alpha

## Sessão 002 — Motor narrativo inicial
- Motor e conteúdo separados da interface em engine.js.
- Oito cenas originais, de julho de 1991 à chegada a King's Cross, com textos ampliados.
- Ações livres reconhecidas por regras e contexto da cena; ambiguidade, negações e intenções desconhecidas retornam aviso sem aplicar a ação.
- Memória estruturada por data, tipo e descrição; registro de decisões, objetivos e intenções reconhecidas.
- Quatro categorias de objetivos permanentes, pausáveis. Evolução de atributos na passagem das férias, sem repetir treino a cada turno.
- Inventário, saldo inicial de 30 galeões, compras com custo e controle de duplicidade, requisitos para viajar.
- Migração de campanhas v1 para v2: preserva ficha, atributos e memória, reabre Beco Diagonal caso a campanha antiga estivesse no fim. Inventário e saldo iniciam do padrão novo.
- Interface mostra consequências, data, inventário, objetivos e atributos recolhíveis.

## Testes da sessão
Nove verificações executadas sobre a lógica JavaScript: novo save válido; reconhecimento de ação familiar; rejeição de negação; objetivos permanentes; bloqueio de partida sem materiais; compras e saldo; evolução por rotina; migração v1; rejeição de cena inválida. Todas passaram. Referências estáticas de IDs HTML também verificadas.
Ainda sem teste de ponta a ponta em navegador ou confirmação do GitHub Pages.

## Limites e decisões
Motor por regras e capítulos escritos, não IA generativa; não interpreta livremente qualquer ação, não tem planejamento autônomo de capítulos, NPCs persistentes ou sistema completo de consequências. Varinha e economia iniciais simplificadas. A campanha para em King's Cross. Datas avançam por marcos, não por relógio de ações. O jogo permanece sem dependências externas.

## Próxima entrega
Melhorar interpretação de intenções, adicionar testes reproduzíveis e NPCs com relações persistentes, expandir a viagem no Expresso de Hogwarts, seleção de casas e criação de personagem. Desenvolver consequências condicionais entre capítulos.

---

# Relatório de desenvolvimento — 0.1.0 Alpha

## Entrega inicial
- README com arquitetura e roadmap.
- index.html autocontido: interface responsiva, criação de personagem, 12 atributos, cinco cenas com ramificações, memória, salvamento local, exportação/importação JSON e reinício confirmado.
- Ação livre apenas registra intenção pendente; não há resolução semântica ou IA nesta versão.

## Verificação
Arquivo recuperado do GitHub após commit. Verificações estáticas: {"uniqueIds":true,"allDomRefsExist":true,"hasSave":true,"hasImport":true,"hasFiveScenes":true} . Não foi executado teste em navegador real; publicação GitHub Pages ainda não confirmada.

## Próxima fase
Separar motor, estado, conteúdo e interface; criar testes automatizados de transições e migração de saves; implementar resolução de intenções, planejamento de cenas, rotina e memória estruturada. Expandir Beco Diagonal e escolha da varinha antes de Hogwarts.

