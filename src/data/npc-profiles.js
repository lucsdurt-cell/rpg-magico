import {characters} from './lore/characters.js';
import {toMinute} from '../engine/calendar.js';
// Interpretive gameplay weights, NOT canonical numeric attributes.
export const traitNames=Object.freeze(['curiosity','discipline','ambition','courage','prudence','impulsivity','empathy','generosity','competition','pride','humility','sociability','creativity','persistence','patience','loyalty','independence','flexibility','honesty','distrust','humor','sensitivity','selfControl','openness']);
const traitMap={'curiosidade':'curiosity','disciplina':'discipline','ambição':'ambition','coragem':'courage','prudência':'prudence','impulsividade':'impulsivity','empatia':'empathy','competitividade':'competition','orgulho':'pride','cooperação':'generosity','persistência':'persistence','paciência':'patience','lealdade':'loyalty','independência':'independence','humor':'humor','criatividade':'creativity','imaginação':'creativity','rigor':'discipline','reserva':'distrust','cordialidade':'sociability'};
const rows=[
 ['hermione','reading','deliberate','knowledge',{curiosity:90,discipline:90,persistence:85,competition:65}],
 ['harry','coordination','basic','belonging',{courage:85,loyalty:85,impulsivity:70}],
 ['ron','reflection','basic','recognition',{humor:85,sociability:75,loyalty:80,competition:70}],
 ['luna','reading','deliberate','discovery',{curiosity:88,creativity:90,independence:90,sociability:40}],
 ['draco','precision','deliberate','recognition',{ambition:85,pride:85,competition:85,distrust:70}],
 ['neville','reading','basic','confidence',{empathy:80,persistence:75,prudence:75,competition:30}],
 ['ginny','coordination','basic','independence',{independence:85,courage:75,humor:75}],
 ['fred','integrated','basic','invention',{creativity:88,humor:90,impulsivity:70}],
 ['george','research','deliberate','invention',{creativity:85,humor:85,generosity:75,prudence:65}],
 ['percy','reading','deliberate','responsibility',{discipline:88,ambition:80,prudence:75}],
 ['cedric','coordination','deliberate','fairness',{competition:80,empathy:70,honesty:85}],
 ['cho','coordination','basic','skill',{competition:75,persistence:70}],
 ['dumbledore','research','deliberate','institution',{curiosity:85,prudence:85,humor:70,discipline:80}],
 ['snape','precision','deliberate','skill',{discipline:90,distrust:80,sociability:25,pride:75}],
 ['mcgonagall','precision','deliberate','responsibility',{discipline:90,prudence:85,honesty:85}],
 ['flitwick','precision','deliberate','knowledge',{patience:85,discipline:85,empathy:75}],
 ['sprout','reading','deliberate','knowledge',{patience:85,generosity:80}],
 ['hagrid','reading','basic','care',{empathy:85,impulsivity:70,loyalty:85}]
];
const ref=new Map(characters.map(c=>[c.id,c]));
export const npcDefinitions=Object.freeze(rows.map(([key,activity,method,value,overrides])=>{
 const c=ref.get('character.'+key);if(!c)throw Error('NPC sem referência: '+key);
 const school=c.schoolStart!==null,year=school?c.schoolStart:1991;
 const end=school?year+7:1998;
 const traits=Object.fromEntries(traitNames.map(k=>[k,50]));
 for(const t of c.traits)if(traitMap[t])traits[traitMap[t]]=70;
 Object.assign(traits,overrides);
 return Object.freeze({id:'canon_'+key,reference:c.id,name:c.name,role:school?'student':'staff',birthYear:c.birth?.year??null,start:toMinute(year+'-09-01'),end:toMinute(end+'-07-01'),activity,method,value,traits:Object.freeze(traits),source:'estimativa interpretativa v1; janela escolar aproximada, não biografia efetiva'});
}));
export const originalProfiles=Object.freeze({
 iris:{activity:'communication',method:'basic',value:'discovery',traits:{curiosity:80,sociability:80,humor:75}},
 tomas:{activity:'reading',method:'deliberate',value:'knowledge',traits:{discipline:80,prudence:80,sociability:40}},
 clara:{activity:'communication',method:'basic',value:'responsibility',traits:{discipline:75,empathy:70}},
 elias:{activity:'reflection',method:'basic',value:'independence',traits:{prudence:75,independence:80}}
});
