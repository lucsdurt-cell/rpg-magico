import {subjects} from './academy.js';
import {catalog} from './lore/catalog.js';
// Original rules, not canonical curriculum or official numerical ratings.
export const MAGIC_VERSION=1;
export const modes=Object.freeze(['verbal-wand','silent-wand','verbal-wandless','silent-wandless']);
const extra=[
 ['offence','Magia ofensiva',['defence','charms']],['protection','Magia defensiva',['defence','charms']],['duelling','Duelos',['defence','charms']],['mind','Magia mental',['charms']],['wandless','Magia sem varinha',['charms']],['silent','Magia não verbal',['charms']],['healing','Magia de cura',['charms','potions']],['alchemy','Alquimia',['potions','transfiguration']],['artifacts','Artefatos mágicos',['charms','runes']],['research','Pesquisa mágica',['arithmancy','runes']],['teaching','Ensino mágico',['history','charms']],['integrated','Magia integrada',['charms','transfiguration','runes','arithmancy']]
];
export const areas=Object.freeze([...subjects.map(s=>({id:s.id,name:s.name,subjects:[s.id],category:'Acadêmica'})),...extra.map(([id,name,subjects])=>({id,name,subjects,category:'Interdisciplinar'}))].map(a=>Object.freeze({...a,subjects:Object.freeze(a.subjects),source:'Classificação original do RPG',coverage:'fundamentos'})));
export const skills=Object.freeze([
 ['precision','Precisão mágica','precision','charms'],['flow','Controle de fluxo','sustain','charms'],['intensity','Controle de intensidade','intensity','defence'],['focus','Concentração','focus','mind'],['analysis','Análise','research','research'],['memory','Organização mental','reflection','mind'],['coordination','Coordenação','coordination','flight'],['reading','Compreensão e revisão','reading','research'],['communication','Comunicação','communication','teaching'],['endurance','Resistência','endurance','flight']
].map(([id,name,activity,area])=>Object.freeze({id,name,activity,area,source:'Exercício original',coverage:'exercício fundamental'})));
export const techniques=Object.freeze([
 {id:'stabilize',name:'Estabilização de intenção',skill:'focus',unit:'charms-1',area:'charms'},
 {id:'aim',name:'Direcionamento controlado',skill:'precision',unit:'charms-1',area:'charms'},
 {id:'palace',name:'Organização mental associativa',skill:'memory',unit:null,area:'mind'},
 {id:'silent-form',name:'Formulação mental',skill:'focus',unit:'charms-2',area:'silent'},
 {id:'channel',name:'Canalização deliberada',skill:'flow',unit:'charms-2',area:'wandless'}
].map(t=>Object.freeze({...t,source:'Técnica de treino original; não concede efeitos externos'})));
const spellRules={
 lumos:['charms',1,1],nox:['charms',1,1,'lumos'],wingardium:['charms',1,2],alohomora:['charms',2,2],reparo:['charms',2,2],accio:['charms',4,3],diffindo:['charms',3,3],aguamenti:['charms',4,3],incendio:['charms',3,3],
 protego:['defence',3,3],finite:['defence',2,2],expelliarmus:['defence',2,2],stupefy:['defence',4,3],petrificus:['defence',2,2]
};
export const spells=Object.freeze(catalog.filter(x=>x.kind==='spell').map(ref=>{
 const id=ref.id.slice(6),rule=spellRules[id];
 return Object.freeze({id:ref.id,name:ref.name,aliases:ref.aliases,summary:ref.summary,source:ref.source,visibility:ref.visibility,
 area:rule?.[0]??null,unit:rule?rule[0]+'-'+rule[1]:null,complexity:rule?.[2]??null,requires:rule?.[3]?'spell.'+rule[3]:null,
 coverage:rule&&ref.visibility==='public'?'study-and-rehearsal':'reference-only',modes:rule?Object.freeze(['lumos','nox','expelliarmus','protego','finite'].includes(id)?[...modes]:['verbal-wand','silent-wand']):Object.freeze([]),execution:['lumos','nox'].includes(id)?'limited-light':'future',chronology:rule?'perfil 1991 em diante; disponibilidade anterior não verificada':'reference-only'});
}));
export const units=Object.freeze(subjects.flatMap(s=>s.units.map(u=>Object.freeze({...u,subject:s.id,source:s.source}))));
export const getSpell=id=>spells.find(x=>x.id===id);
export const getArea=id=>areas.find(x=>x.id===id);
export const getSkill=id=>skills.find(x=>x.id===id);
export const getTechnique=id=>techniques.find(x=>x.id===id);
export function validateMagicCatalog(){
 const all=[...units,...spells],ids=new Set(all.map(x=>x.id));if(ids.size!==all.length)return false;
 const edges=new Map(all.map(x=>[x.id,[x.prerequisite,x.unit,x.requires].filter(Boolean)]));
 const active=new Set(),done=new Set();function visit(id){if(!ids.has(id)||active.has(id))return false;if(done.has(id))return true;active.add(id);if(!edges.get(id).every(visit))return false;active.delete(id);done.add(id);return true}
 return [...ids].every(visit)&&new Set(areas.map(x=>x.id)).size===areas.length&&areas.every(x=>x.subjects.every(id=>subjects.some(s=>s.id===id)))&&techniques.every(t=>getSkill(t.skill)&&(!t.unit||ids.has(t.unit)));
}
