# Benchmarks — autonomia NPC v1
Execução nativa Node 22 em runner ubuntu-latest do GitHub Actions, run 47445115970, commit 90a5984b0b50c64e24d2b01780e52a3035ce0dba. Script: node scripts/benchmark-npcs.mjs. Semente "seed", início 1991-09-01. Cada linha é uma execução independente de advanceSociety com chronicle; sem DOM, IndexedDB, treino do jogador, rede ou renderização. Tempo de processamento medido por performance.now. HeapDelta é diferença de heapUsed antes/depois, sujeita à coleta de lixo; não pico, RSS nem RAM total. Bytes UTF-8 do estado social serializado, não bundle.
| Período | Tempo ms | NPCs | Arestas dirigidas | Grupos | Semanas | Sessões | Bytes | HeapDelta bytes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 mês | 36,67 | 16 | 18 | 0 | 4 | 82 | 86359 | 734808 |
| 1 ano | 157,76 | 16 | 72 | 1 | 52 | 962 | 123422 | 2946200 |
| 7 anos | 807,10 | 18 | 128 | 53 | 365 | 6735 | 260500 | 4294080 |
| 100 anos | 777,85 | 18 | 128 | 53 | 408 | 6849 | 261654 | 6072128 |
O cenário de 100 anos processa as semanas do recorte escolar e fica inativo após a janela, não simula vidas completas durante um século. A duração ligeiramente menor que sete anos é variação de runtime/GC/JIT, não aceleração garantida. Hermione: 270 min de atividades em um mês, 3510 em um ano, 24300 no recorte total. Harry: 240, 3120, 21360 min de coordenação respectivamente. Uma ação histórica institucional nos cenários longos. Nenhum resultado é comparação oficial canônica.
CI final: 210/210 testes, 0 falhas/ignorados; script legado OK; lint e build OK. Não medidos bundle total, pico RAM, browser, celulares, escalas 100/1000/10000 personagens; limite atual 150 instâncias e 2400 arestas, apenas 18 perfis prioritários autônomos. Não declarar requisitos de escala satisfeitos.
Logs: https://github.com/lucsdurt-cell/rpg-magico/actions/runs/47445115970
