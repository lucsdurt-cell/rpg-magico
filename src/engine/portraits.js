// Small, versioned visual recipes. No DOM, network, external AI or mechanics.
export const VISUAL_VERSION=1;
export const options=Object.freeze({
 model:['Menino','Menina','Andrógino','Jovem bruxo','Jovem bruxa','Adulto','Idoso'],
 face:['Redondo','Oval','Angular','Alongado'],
 hair:['Desgrenhado','Curto','Ondulado','Cacheado','Longo','Coque','Tranças','Repartido','Calvo'],
 hairColor:['Negro','Castanho escuro','Castanho','Ruivo','Loiro','Platinado','Grisalho','Vinho','Azul escuro'],
 skin:['Muito clara','Clara','Dourada','Morena clara','Morena','Escura','Retinta'],
 eyes:['Castanhos','Azuis','Verdes','Cinzentos','Vermelhos','Âmbar','Violetas'],
 eyeShape:['Arredondados','Amendoados','Estreitos'],
 brow:['Naturais','Grossas','Arqueadas'],
 nose:['Pequeno','Reto','Largo'],
 mouth:['Sorriso','Neutra','Sorriso com dentes','Séria'],
 glasses:['Sem óculos','Redondos','Retangulares'],
 marks:['Nenhuma','Sardas','Cicatriz','Sardas e cicatriz'],
 beard:['Nenhuma','Curta','Longa'],
 outfit:['Uniforme','Capa','Casual','Vestes de professor'],
 house:['Neutra','Grifinória','Corvinal','Lufa-Lufa','Sonserina'],
 background:['Castelo','Biblioteca','Floresta','Neutro'],
 ribbon:['Nenhum','Dourado','Azul','Vermelho']
});
export const palettes=Object.freeze({
 hairColor:['#211b22','#36252a','#674036','#a94927','#d5a44e','#e8dfc7','#9796a0','#782e46','#263751'],
 skin:['#f6d5bd','#f3b58f','#e2a26d','#c68759','#a86a44','#784735','#4b3028'],
 eyes:['#744127','#4878b8','#537e56','#808993','#a73237','#c08b33','#8256a9']
});
const defaults={version:1,seed:'HP-08731',model:'Menino',face:'Redondo',hair:'Desgrenhado',hairColor:'Castanho escuro',skin:'Clara',eyes:'Castanhos',eyeShape:'Arredondados',brow:'Grossas',nose:'Pequeno',mouth:'Sorriso com dentes',glasses:'Sem óculos',marks:'Sardas',beard:'Nenhuma',outfit:'Uniforme',house:'Grifinória',background:'Castelo',ribbon:'Nenhum',volume:70};
const modelOverrides={
 'Menino':{},'Menina':{hair:'Coque',hairColor:'Ruivo',mouth:'Sorriso',ribbon:'Dourado'},'Andrógino':{face:'Oval',hair:'Ondulado',mouth:'Neutra'},'Jovem bruxo':{face:'Angular',hair:'Repartido',hairColor:'Loiro',mouth:'Sorriso'},'Jovem bruxa':{face:'Oval',hair:'Longo',mouth:'Sorriso'},'Adulto':{face:'Alongado',hair:'Repartido',outfit:'Vestes de professor',mouth:'Neutra',marks:'Nenhuma'},'Idoso':{face:'Alongado',hair:'Longo',hairColor:'Grisalho',beard:'Longa',outfit:'Vestes de professor',mouth:'Neutra',marks:'Nenhuma'}
};
export function validVisual(v){return !!v&&v.version===1&&typeof v.seed==='string'&&v.seed.length>0&&v.seed.length<=100&&Number.isInteger(v.volume)&&v.volume>=0&&v.volume<=100&&Object.entries(options).every(([k,values])=>values.includes(v[k]))&&Object.keys(v).length===Object.keys(defaults).length}
export function presetVisual(model='Menino',seed='HP-08731'){const selected=options.model.includes(model)?model:'Menino';return {...defaults,...modelOverrides[selected],model:selected,seed:String(seed||'HP-08731').slice(0,100)}}
export function hashVisual(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
export function randomVisual(seed,model=null,previous=null,locked=[]){const str=String(seed||'HP-08731').slice(0,100),pick=(k,a)=>a[hashVisual(str+':'+k)%a.length],m=model&&options.model.includes(model)?model:pick('model',options.model),v=presetVisual(m,str);for(const [k,a] of Object.entries(options)){if(k==='model')continue;v[k]=locked.includes(k)&&validVisual(previous)?previous[k]:pick(k,a)}if(!['Adulto','Idoso'].includes(m))v.beard='Nenhuma';v.volume=locked.includes('volume')&&validVisual(previous)?previous.volume:40+hashVisual(str+':volume')%61;return v}
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const canon={
 'harry potter':{hair:'Desgrenhado',hairColor:'Negro',eyes:'Verdes',glasses:'Redondos',marks:'Cicatriz',face:'Oval'},
 'hermione granger':{model:'Menina',hair:'Cacheado',hairColor:'Castanho',eyes:'Castanhos',face:'Oval',ribbon:'Nenhum',marks:'Nenhuma'},
 'rony weasley':{hair:'Curto',hairColor:'Ruivo',eyes:'Azuis',face:'Alongado'},
 'ron weasley':{hair:'Curto',hairColor:'Ruivo',eyes:'Azuis',face:'Alongado'},
 'neville longbottom':{hair:'Repartido',hairColor:'Castanho',face:'Redondo',marks:'Nenhuma'},
 'draco malfoy':{hair:'Repartido',hairColor:'Platinado',skin:'Muito clara',eyes:'Cinzentos',face:'Angular',house:'Sonserina',marks:'Nenhuma'},
 'luna lovegood':{model:'Menina',hair:'Longo',hairColor:'Loiro',skin:'Muito clara',eyes:'Cinzentos',house:'Corvinal',marks:'Nenhuma',ribbon:'Azul'},
 'gina weasley':{model:'Menina',hair:'Longo',hairColor:'Ruivo',eyes:'Castanhos'},
 'fred weasley':{hair:'Desgrenhado',hairColor:'Ruivo',eyes:'Castanhos'},
 'jorge weasley':{hair:'Ondulado',hairColor:'Ruivo',eyes:'Castanhos'},
 'percy weasley':{hair:'Repartido',hairColor:'Ruivo',glasses:'Redondos'},
 'cedrico diggory':{model:'Jovem bruxo',hair:'Ondulado',hairColor:'Castanho',house:'Lufa-Lufa'},
 'cho chang':{model:'Jovem bruxa',hair:'Longo',hairColor:'Negro',house:'Corvinal',skin:'Clara',marks:'Nenhuma'},
 'alvo dumbledore':{model:'Idoso',hair:'Longo',hairColor:'Grisalho',eyes:'Azuis',beard:'Longa',glasses:'Retangulares',house:'Neutra'},
 'severo snape':{model:'Adulto',hair:'Longo',hairColor:'Negro',skin:'Muito clara',face:'Alongado',mouth:'Séria',house:'Neutra'},
 'minerva mcgonagall':{model:'Adulto',hair:'Coque',hairColor:'Negro',glasses:'Retangulares',mouth:'Séria',house:'Neutra'},
 'filio flitwick':{model:'Idoso',hair:'Curto',beard:'Curta',house:'Neutra'},
 'pomona sprout':{model:'Adulto',hair:'Ondulado',hairColor:'Grisalho',house:'Neutra'},
 'rubeo hagrid':{model:'Adulto',hair:'Longo',hairColor:'Castanho escuro',beard:'Longa',face:'Redondo',outfit:'Casual',house:'Neutra'},
 'hagrid':{model:'Adulto',hair:'Longo',hairColor:'Castanho escuro',beard:'Longa',face:'Redondo',outfit:'Casual',house:'Neutra'},
 'miguel':{hair:'Desgrenhado',hairColor:'Negro',face:'Redondo',mouth:'Sorriso com dentes'}
};
export function npcVisual(name){const n=norm(name),p=canon[n];if(p)return {...presetVisual(p.model??'Menino','npc:'+n),...p};return {...randomVisual('npc:'+n,'Jovem bruxo'),house:'Neutra',beard:'Nenhuma',marks:'Nenhuma',outfit:'Casual',background:'Neutro'}}
export function visualFromAppearance(a={},seed='HP-08731',age=11){if(validVisual(a.visual))return {...a.visual};const v=presetVisual(age>=65?'Idoso':age>=18?'Adulto':'Menino',seed);for(const [key,text] of [['hairColor',a.hair],['skin',a.skin],['eyes',a.eyes],['face',a.face],['hair',a.style]]){const n=norm(text);if(!n)continue;const found=options[key].find(x=>norm(x)===n);if(found)v[key]=found;else if(key==='hairColor'&&/pret|negr/.test(n))v[key]='Negro';else if(key==='eyes'&&/vermelh/.test(n))v[key]='Vermelhos';else if(key==='skin'&&/palid/.test(n))v[key]='Muito clara'}if(/long/.test(norm(a.hairLength)))v.hair='Longo';return v}
export function appearanceFields(v){if(!validVisual(v))throw Error('Modelo visual inválido');return {eyes:v.eyes,eyeShape:v.eyeShape,hair:v.hairColor,style:v.hair,hairLength:['Longo','Tranças'].includes(v.hair)?'Longo':v.hair==='Calvo'?'Sem cabelo':['Coque','Ondulado','Cacheado'].includes(v.hair)?'Médio':'Curto',texture:v.hair==='Cacheado'?'Cacheado':v.hair==='Ondulado'?'Ondulado':'Personalizado',skin:v.skin,face:v.face,freckles:v.marks.includes('Sardas')?'Presentes':'Ausentes'}}
// Visual house is wardrobe only; an actual selection may supply a display override.
export function campaignVisual(c,house=null){const a=c.character.appearance.current,age=Number(c.configuration.date.slice(0,4))-Number(c.character.identity.birth.slice(0,4));const v=visualFromAppearance(a,c.configuration.seed??c.id,age);if(options.house.includes(house))v.house=house;return v}
