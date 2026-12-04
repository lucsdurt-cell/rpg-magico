# Benchmarks — sistema acadêmico v1
Execução Node 22 no GitHub Actions ubuntu-latest, run 47447492525, commit d997c471a01b91b942bdaf0675f10bf2d4c4287e. Script scripts/benchmark-academy.mjs. Campanha de referência Nico, matrícula em 02/09/1991, seed do rascunho bench-academy. Sem rotinas de sono/descanso autorizadas. Inclui motor temporal, sociedade e escola, não DOM/IndexedDB/rede. ms é tempo total da simulação, heapDelta diferença de heapUsed sujeita a GC (não pico/RSS/RAM total), bytes UTF-8 do estado acadêmico.
| Cenário | ms | Alunos NPC | Sessões NPC | Presenças jogador | Ausências jogador | Exames/janelas | Taças | Bytes | HeapDelta bytes | Blocos |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 ano sem frequência do protagonista | 241,55 | 10 | 340 | 0 | 279 | 1 | 1 | 21030 | 3562288 | 1 |
| 1 ano com aulas autorizadas | 267,74 | 10 | 340 | 31 | 248 | 1 | 1 | 21627 | 1018192 | 6 |
| 7 anos sem presença automática | 1134,63 | 12 | 2442 | 0 | 1106 | 7 | 7 | 81275 | 1844600 | 1 |
A baixa presença no segundo cenário decorre do esforço e falta de repouso autorizado; faltas incluem condições insuficientes, não se deve interpretar como desempenho normal de aluno com rotina de sono. Cancelamentos não estão na coluna ausências. No terceiro cenário os exames de nível avançado podem não ter disciplinas elegíveis; nenhuma aprovação automática. 7 anos são recorte escolar, não vida completa ou 1000 alunos.
CI: 240/240, legado, lint e build OK. Browser Chrome real: cinco capítulos até ingresso, IndexedDB, branch, restore e sete abas, recarga e largura 390px, sem pageerror. Sem benchmark browser, bundle total, heap de pico, teste em celular físico, escala 100/1000/10000 alunos, acessibilidade integral ou typecheck. 
Logs: https://github.com/lucsdurt-cell/rpg-magico/actions/runs/47447492525
