# Simulação sintética da etapa 4
[
  {
    "year": 1,
    "date": "1992-07-31",
    "age": 12,
    "total": 56.0513,
    "sessions": 52,
    "sleep": 52,
    "skipped": 0,
    "jsonChars": 29547
  },
  {
    "year": 7,
    "date": "1998-07-31",
    "age": 18,
    "total": 118.49110000000002,
    "sessions": 365,
    "sleep": 365,
    "skipped": 0,
    "jsonChars": 130322
  },
  {
    "year": 20,
    "date": "2011-07-31",
    "age": 31,
    "total": 179.6865,
    "sessions": 1043,
    "sleep": 1043,
    "skipped": 0,
    "jsonChars": 132464
  },
  {
    "year": 50,
    "date": "2041-07-31",
    "age": 61,
    "total": 265.6683,
    "sessions": 2609,
    "sleep": 2609,
    "skipped": 0,
    "jsonChars": 132312
  },
  {
    "year": 100,
    "date": "2091-07-31",
    "age": 111,
    "total": 360.2832,
    "sessions": 5218,
    "sleep": 5218,
    "skipped": 0,
    "jsonChars": 134153
  }
]
Tempo de execução observado no runtime JS da integração: 9912 ms (inclui chamada de publicação da suíte; não benchmark puro). Cenário: uma sessão semanal de leitura de 60 min e uma sessão semanal de sono de 240 min, segunda-feira. Não é vida cotidiana realista; não implica sobrevivência biológica. Caracteres JSON não são bytes de IndexedDB. Testes com blocos 1 e 250 deram igualdade exata de estado de desenvolvimento num cenário de 30 dias; não há agregação aproximada de treinos. Browser e build não medidos.
