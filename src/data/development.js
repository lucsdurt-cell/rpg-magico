export const SCALE=10000;
export const RULE_VERSION=1;
export const definitions=[
['Poder','Intensidade dos efeitos mágicos. Não concede técnica nem energia.'],
['Reserva','Capacidade de armazenar energia mágica.'],
['Controle','Precisão, estabilidade e redução de desperdício.'],
['Inteligência','Raciocínio e compreensão; não equivale a conhecimento.'],
['Sabedoria','Julgamento, reflexão e aplicação contextual da experiência.'],
['Percepção','Observação de evidências acessíveis; não é onisciência.'],
['Agilidade','Coordenação, equilíbrio e reflexos.'],
['Constituição','Resistência física e recuperação.'],
['Vontade','Persistência e concentração, sem eliminar descanso.'],
['Carisma','Comunicação e influência contextual, sem controle mental.'],
['Afinidade','Adaptação geral a processos mágicos, distinta de afinidades específicas.'],
['Sorte','Influência probabilística limitada; não treinável por repetição.']
].map(([id,description])=>({id,name:id,description}));
export const ranks=[['E',12],['D',600],['C',1200],['B',2400],['A',4000],['S',6000],['SS',10000],['SSS',18000],['EX',35000]];
export const intensities=[['Muito leve',.4],['Leve',.7],['Moderada',1],['Elevada',1.25],['Intensa',1.5],['Extrema',1.8]];
const a=(id,name,category,area,weights,level,energy,fatigue,requirements=[])=>({id,name,category,area,weights,level,energy,fatigue,requirements,objective:name,consolidation:true});
export const activities=[
a('precision','Precisão mágica','magical','Encantamentos',{Controle:.6,Afinidade:.2,Percepção:.1,Vontade:.1},3,.15,[.1,.4,1]),
a('sustain','Sustentação de energia','magical','Encantamentos',{Reserva:.6,Controle:.25,Vontade:.15},4,.2,[.1,.3,1]),
a('intensity','Intensidade controlada','magical','Defesa',{Poder:.65,Controle:.2,Reserva:.15},8,.3,[.2,.3,1.3]),
a('reading','Leitura e compreensão','intellectual','Pesquisa',{Inteligência:.65,Sabedoria:.2,Percepção:.15},3,0,[0,.8,0]),
a('research','Análise e resolução de problemas','intellectual','Pesquisa',{Inteligência:.5,Percepção:.3,Sabedoria:.2},20,0,[0,1,0]),
a('endurance','Condicionamento físico','physical','Voo',{Constituição:.7,Vontade:.2,Agilidade:.1},3,0,[1,.1,0]),
a('coordination','Equilíbrio e reflexos','physical','Voo',{Agilidade:.65,Percepção:.25,Constituição:.1},5,0,[1,.2,0]),
a('focus','Concentração','mental','Magia mental',{Vontade:.65,Controle:.2,Percepção:.15},3,0,[0,.7,0]),
a('reflection','Reflexão orientada','mental','Pesquisa',{Sabedoria:.7,Vontade:.2,Inteligência:.1},3,0,[0,.5,0]),
a('communication','Comunicação e cooperação','social','Social',{Carisma:.65,Sabedoria:.25,Percepção:.1},3,0,[.1,.5,0]),
a('teaching','Prática pedagógica','social','Ensino',{Carisma:.4,Sabedoria:.35,Inteligência:.25},15,0,[.1,.8,0],['knowledge']),
a('integrated','Prática multidisciplinar','mixed','Pesquisa',{Inteligência:.25,Controle:.25,Sabedoria:.2,Vontade:.15,Percepção:.15},8,0,[.2,.8,.2])
];
export const methodSteps=['Observação','Teoria','Orientação','Execução','Análise','Correção','Otimização','Consolidação','Recuperação','Revisão','Aplicação'];
export const methods=[{id:'basic',name:'Prática simples',steps:['Execução']},{id:'deliberate',name:'Prática deliberada',steps:['Execução','Análise','Correção','Revisão']},{id:'fieldcamp',name:'Método Fieldcamp',steps:methodSteps.slice(0,9)}];
export const profiles={Limitado:.85,Comum:1,Elevado:1.08,Excepcional:1.18,Ilimitado:1,Personalizado:1};
export const speed={Lenta:.7,Normal:1,Rápida:1.35};
export const difficulty={Fácil:.9,Normal:1,Difícil:1.15,Hardcore:1.3};
