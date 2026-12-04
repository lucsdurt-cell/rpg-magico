// Currículos originais para o RPG. Nomes de disciplinas e casas remetem à referência literária.
const rows=[
 ['transfiguration','Transfiguração','mcgonagall','Forma e materiais','Transformações e reversibilidade','focus'],
 ['charms','Encantamentos','flitwick','Intenção e precisão','Estabilidade e aplicações','focus'],
 ['potions','Poções','snape','Ingredientes e segurança','Medidas e procedimentos','reading'],
 ['defence','Defesa Contra as Artes das Trevas','quirrell','Reconhecimento de riscos','Proteção e contramedidas','focus'],
 ['herbology','Herbologia','sprout','Identificação e cultivo','Conservação e propriedades','reading'],
 ['history','História da Magia','binns','Fontes e instituições','Análise histórica','reading'],
 ['astronomy','Astronomia','sinistra','Observação e instrumentos','Ciclos e interpretação','reading'],
 ['flight','Voo','hooch','Postura e segurança','Equilíbrio e coordenação','coordination'],
 ['arithmancy','Aritmancia','vector','Padrões e relações','Modelos e interpretação','reading'],
 ['runes','Runas Antigas','babbling','Símbolos e contexto','Tradução e inscrições','reading'],
 ['divination','Adivinhação','trelawney','Simbolismo e incerteza','Interpretação crítica','reading'],
 ['creatures','Trato das Criaturas Mágicas','hagrid','Habitat e segurança','Comportamento e conservação','reading'],
 ['muggles','Estudo dos Trouxas','burbage','Sociedade e cultura','Tecnologia e instituições','reading']
];
const depth=['Fundamentos','Precisão','Aplicações','Integração','Consolidação','Estudos avançados','Pesquisa orientada'];
export const subjects=Object.freeze(rows.map(([id,name,teacher,first,theme,practice],i)=>Object.freeze({id,name,teacher:'character.'+teacher,firstYear:i>=8?3:1,lastYear:id==='flight'?1:7,category:i>=8?'Eletiva':id==='flight'?'Introdutória':'Fundamental',practice,source:'Currículo original v1; referência literária de disciplina, não programa oficial',units:Object.freeze(Array.from({length:id==='flight'?1:7},(_,n)=>Object.freeze({id:id+'-'+(n+1),level:n+1,title:depth[n]+' — '+(n===0?first:theme),prerequisite:n===0?null:id+'-'+n,restricted:n>=5})))})));
export const houses=Object.freeze([
 {id:'gryffindor',name:'Grifinória',founder:'character.godric',values:['coragem','determinação','ousadia','justiça'],colors:'Vermelho e dourado',head:'character.mcgonagall'},
 {id:'ravenclaw',name:'Corvinal',founder:'character.rowena',values:['curiosidade','sabedoria','criatividade','conhecimento','aprendizado'],colors:'Azul e bronze',head:'character.flitwick'},
 {id:'hufflepuff',name:'Lufa-Lufa',founder:'character.helga',values:['dedicação','paciência','lealdade','trabalho','cooperação'],colors:'Amarelo e preto',head:'character.sprout'},
 {id:'slytherin',name:'Sonserina',founder:'character.salazar',values:['ambição','estratégia','astúcia','independência'],colors:'Verde e prata',head:'character.snape'}
].map(x=>Object.freeze({...x,values:Object.freeze(x.values)})));
export const schoolDefinition=Object.freeze({id:'institution.hogwarts',name:'Hogwarts',version:1,source:'Referência literária; horários, atividades, critérios e janelas são estimativas de jogo',subjects:subjects.map(x=>x.id),houses:houses.map(x=>x.id),roles:Object.freeze(['Direção','Vice-direção','Direção de casa','Docência','Biblioteca','Enfermaria','Zeladoria','Guarda-caça','Monitoria'])});
export const books=Object.freeze(subjects.flatMap(s=>s.units.map(u=>Object.freeze({id:'manual-'+u.id,title:'Caderno de '+s.name+' — '+u.title,unit:u.id,restricted:u.restricted,source:'Material didático original; não é reprodução de livro publicado'}))));
export const gradeBands=Object.freeze([['O',85,'Ótimo'],['E',70,'Excede expectativas'],['A',55,'Aceitável'],['P',40,'Pobre'],['D',25,'Deplorável'],['T',0,'Trasgo']]);
export const clubs=Object.freeze([{id:'study-circle',name:'Círculo de estudos',description:'Revisão teórica em pequenos grupos.'},{id:'chess',name:'Xadrez bruxo',description:'Atividade social catalogada; partidas ainda não simuladas.'},{id:'duel',name:'Clube de duelos',description:'Catalogado; depende da etapa 12.'}]);
