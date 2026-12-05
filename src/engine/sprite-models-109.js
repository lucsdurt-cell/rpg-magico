import {presetVisual,validVisual,hashVisual,options} from './portraits.js';
// Nine immutable illustrated busts; compatible with the established visual v1 recipe.
// Hair and facial geometry belong to each illustration rather than a vector mesh.
const rows=[
 ['m01','Aprendiz · cabelos rebeldes','Menino','Desgrenhado','Castanho escuro','Oval','Sorriso com dentes','Sardas','Uniforme','Nenhuma','Grifinória'],
 ['m02','Aprendiz · coque','Menina','Coque','Ruivo','Oval','Sorriso','Sardas','Uniforme','Nenhuma','Corvinal'],
 ['m03','Jovem · ondulado','Andrógino','Ondulado','Castanho','Oval','Sorriso','Nenhuma','Uniforme','Nenhuma','Neutra'],
 ['m04','Jovem · repartido','Jovem bruxo','Repartido','Loiro','Angular','Séria','Nenhuma','Uniforme','Nenhuma','Sonserina'],
 ['m05','Jovem · cabelos longos','Jovem bruxa','Longo','Castanho escuro','Oval','Sorriso','Sardas','Uniforme','Nenhuma','Grifinória'],
 ['m06','Professor','Adulto','Repartido','Negro','Angular','Sorriso','Nenhuma','Vestes de professor','Curta','Neutra'],
 ['m07','Bruxo idoso','Idoso','Longo','Grisalho','Alongado','Neutra','Nenhuma','Vestes de professor','Longa','Neutra'],
 ['m08','Aprendiz · cacheado','Menino','Cacheado','Castanho','Redondo','Sorriso','Sardas','Uniforme','Nenhuma','Grifinória'],
 ['m09','Jovem · trança','Menina','Tranças','Castanho escuro','Oval','Neutra','Nenhuma','Uniforme','Nenhuma','Corvinal']
];
export const spriteModels=Object.freeze(rows.map((r,index)=>Object.freeze({id:r[0],label:r[1],index,model:r[2],hair:r[3],hairColor:r[4],face:r[5],mouth:r[6],marks:r[7],outfit:r[8],beard:r[9],house:r[10],glasses:index===6?'Redondos':'Sem óculos'})));
export function spriteFor(v){if(!validVisual(v))return spriteModels[0];if(v.model==='Menino'&&v.hair==='Cacheado')return spriteModels[7];if(v.model==='Menina'&&v.hair==='Tranças')return spriteModels[8];return spriteModels.find(m=>m.model===v.model)??spriteModels[0]}
export function spritePreset(id,seed='HP-08731'){const m=spriteModels.find(m=>m.id===id)??spriteModels[0];return {...presetVisual(m.model,seed),hair:m.hair,hairColor:m.hairColor,face:m.face,mouth:m.mouth,marks:m.marks,outfit:m.outfit,beard:m.beard,house:m.house,glasses:m.glasses,ribbon:'Nenhum',skin:'Clara',eyes:'Castanhos',background:'Neutro'}}
export function artRecipe(v){const m=spriteFor(v),p=spritePreset(m.id,v?.seed);if(!validVisual(v))return p;return {...p,hairColor:v.hairColor,skin:v.skin,eyes:v.eyes,house:v.house,background:v.background,glasses:m.index===6?'Redondos':v.glasses}}
export function randomSpriteVisual(seed,previous=null,keepModel=false,preserve=false){const str=String(seed||'HP-08731').slice(0,100),old=validVisual(previous)?artRecipe(previous):null,m=old&&(keepModel||preserve)?spriteFor(old):spriteModels[hashVisual(str+':sprite')%spriteModels.length],v=spritePreset(m.id,str);for(const k of ['hairColor','skin','eyes','house','background','glasses']){if(k==='glasses'&&m.index===6)continue;v[k]=old&&preserve&&['skin','eyes','glasses'].includes(k)?old[k]:options[k][hashVisual(str+':'+k)%options[k].length]}return v}
