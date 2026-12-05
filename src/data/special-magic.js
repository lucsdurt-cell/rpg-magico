// Original mechanics, not canonical quantified requirements.
export const specialPaths=Object.freeze([
 {id:'patronus',name:'Patrono',unit:'defence-2',skill:'focus',talent:null,scope:'Fundamentos de proteção e concentração; sem manifestação funcional'},
 {id:'animagus',name:'Animagia',unit:'transfiguration-2',skill:'focus',talent:null,scope:'Preparação teórica e concentração; sem transformação animal'},
 {id:'metamorph',name:'Metamorfomagia',unit:null,skill:null,talent:'metamorph',scope:'Controle inicial de cor do cabelo, temporário'},
 {id:'legilimency',name:'Legilimência',unit:null,skill:'focus',talent:null,scope:'Exercícios mentais individuais; sem leitura de mente'},
 {id:'occlumency',name:'Oclumência',unit:null,skill:'memory',talent:null,scope:'Organização e disciplina mental; sem resistência a invasões simuladas'}
].map(Object.freeze));
export const specialPath=id=>specialPaths.find(p=>p.id===id);
export const hairColors=Object.freeze(['Preto','Castanho','Loiro','Ruivo','Branco','Azul','Rosa','Verde','Roxo']);
