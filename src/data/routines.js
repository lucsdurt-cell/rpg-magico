const study=(name,activity,minute,minutes=60)=>({name,kind:'train',activity,minute,minutes,method:'fieldcamp',priority:2,frequency:'daily'});
const sleep={name:'Sono diário',kind:'sleep',minute:0,minutes:480,priority:5,frequency:'daily',maxFatigue:100};
const rest={name:'Descanso e consolidação',kind:'rest',minute:1080,minutes:120,priority:4,frequency:'daily',maxFatigue:100};
export const routineTemplates=[
{id:'balanced',name:'Estudante equilibrado',routines:[sleep,study('Leitura','reading',540),study('Concentração','focus',660,30),rest]},
{id:'dedicated',name:'Estudante dedicado',routines:[sleep,study('Leitura','reading',540,120),study('Pesquisa','research',840,60),rest]},
{id:'duelist',name:'Preparação mágica e física',routines:[sleep,study('Precisão','precision',540),study('Coordenação','coordination',720),study('Intensidade','intensity',900,30),rest]},
{id:'researcher',name:'Pesquisador',routines:[sleep,study('Pesquisa','research',540,120),study('Reflexão','reflection',840,60),rest]},
{id:'athlete',name:'Atleta',routines:[sleep,study('Condicionamento','endurance',540,60),study('Coordenação','coordination',780,60),rest]},
{id:'multi',name:'Multidisciplinar',routines:[sleep,study('Leitura','reading',540),study('Precisão','precision',660,30),study('Condicionamento','endurance',840,45),study('Comunicação','communication',960,30),rest]},
{id:'quiet',name:'Vida tranquila',routines:[sleep,study('Reflexão','reflection',600,30),rest]}
];
