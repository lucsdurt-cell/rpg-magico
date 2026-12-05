# Benchmarks — etapa 11
Execução final em Node 22 no GitHub Actions ubuntu-latest, [47457455293](https://github.com/lucsdurt-cell/rpg-magico/actions/runs/47457455293), script scripts/benchmark-magic.mjs. Cenário sintético: concentração semanal de 30 min e sono semanal de 480 min, motor temporal, cronologia e NPCs. Não representa simulação integral de uma vida, não inclui DOM/IndexedDB/rede. 
| Anos | ms | Sessões do protagonista | NPCs com registro mágico | Bytes (magic + magicNpcs) | Blocos | Delta heapUsed (bytes) |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 164,82 | 52 | 0 | 916 | 1 | 3592536 |
| 7 | 1234,33 | 365 | 12 | 10230 | 6 | 14573440 |
| 20 | 2282,50 | 1043 | 12 | 10468 | 17 | 7976424 |
| 50 | 4777,25 | 2609 | 12 | 10469 | 42 | 19854528 |
| 100 | 8906,19 | 5217 | 12 | 10470 | 84 | -21216536 |
Delta heapUsed sujeito a coleta de lixo, não pico de RAM nem consumo total; negativo é possível. Bytes referem-se apenas aos registros mágicos, não ao save total. NPCs estudam no recorte acadêmico de 1991–98; não foram simuladas vidas adultas completas. Não medidos bundle, carregamento inicial, memória de pico, dispositivos físicos fracos nem escalas de 1000/10000 personagens. Sem nova dependência de runtime; TypeScript/Playwright somente na CI.
