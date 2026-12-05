import {injuryEvidence} from './injuries.js';
import {wandEquipped,recordWandUse} from './inventory.js';
import {validSpecial} from './special-magic.js';
import {areas,skills,techniques,spells,modes,getSpell,getArea,getSkill,getTechnique,MAGIC_VERSION} from '../data/magic.js';
import {applyOperation,effective,resources} from './development.js';
import {isTime,fromMinute,ageAtTime} from './calendar.js';
import {currentSchoolYear,teacherFor} from './academy.js';
const int=(v,a=0,b=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&v>=a&&v<=b;
const pct=v=>Number.isFinite(v)&&v>=0&&v<=100;
const round=v=>Math.round(Math.max(0,Math.min(100,v))*100)/100;
const text=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
const owns=(o,k)=>Object.hasOwn(o,k);
const blank=()=>({theory:0,practice:0,precision:0,consistency:0,efficiency:0,attempts:0,successes:0,minutes:0,last:null,contexts:[],consolidated:0});
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967296};
export function initMagic(cid,ch,now,wand=false){return {version:MAGIC_VERSION,campaignId:cid,characterId:ch,created:now,wand:!!wand,priority:null,interests:[],skills:{},techniques:{},spells:{},notes:[],favorites:[],queue:[],history:[],sessions:0,light:null,executions:[]}}
const validRecord=(r,now)=>r&&['theory','practice','precision','consistency','efficiency','consolidated'].every(k=>pct(r[k]))&&int(r.attempts)&&int(r.successes,0,r.attempts)&&int(r.minutes)&&(!r.attempts?r.practice===0&&r.successes===0:true)&&(r.last===null||isTime(r.last)&&r.last<=now)&&Array.isArray(r.contexts)&&r.contexts.length<=2&&new Set(r.contexts).size===r.contexts.length&&r.contexts.every(x=>['guided','rehearsal'].includes(x));
export function validMagic(m,cid,ch,now){try{return m.version===1&&validSpecial(m.special,now,m.created)&&m.campaignId===cid&&m.characterId===ch&&isTime(m.created)&&m.created<=now&&typeof m.wand==='boolean'&&(m.priority===null||!!getArea(m.priority))&&Array.isArray(m.interests)&&new Set(m.interests).size===m.interests.length&&m.interests.every(getArea)&&Object.entries(m.skills).every(([id,r])=>getSkill(id)&&validRecord(r,now))&&Object.entries(m.techniques).every(([id,r])=>getTechnique(id)&&validRecord(r,now))&&Object.entries(m.spells).every(([id,r])=>getSpell(id)?.coverage==='study-and-rehearsal'&&isTime(r.discovered)&&r.discovered>=m.created&&r.discovered<=now&&r.source===getSpell(id).unit&&pct(r.theory)&&Object.entries(r.modes).every(([k,v])=>getSpell(id).modes.includes(k)&&validRecord(v,now)))&&['queue','favorites'].every(k=>Array.isArray(m[k])&&new Set(m[k]).size===m[k].length&&m[k].every(id=>owns(m.spells,id)))&&Array.isArray(m.notes)&&m.notes.length<=200&&m.notes.every(n=>text(n.id,120)&&text(n.text,2000)&&['note','hypothesis'].includes(n.kind)&&isTime(n.at)&&n.at>=m.created&&n.at<=now&&(n.editedAt===undefined||isTime(n.editedAt)&&n.editedAt>=n.at&&n.editedAt<=now))&&new Set(m.notes.map(n=>n.id)).size===m.notes.length&&int(m.sessions)&&(m.light==null||m.wand&&isTime(m.light.since)&&isTime(m.light.until)&&m.light.since<=now&&m.light.until===m.light.since+15&&!!m.spells['spell.lumos'])&&(m.executions===undefined||Array.isArray(m.executions)&&m.executions.length<=100&&m.executions.every(e=>text(e.id,120)&&['spell.lumos','spell.nox'].includes(e.spell)&&!!m.spells[e.spell]&&isTime(e.at)&&e.at<=now&&typeof e.success==='boolean'&&Number.isFinite(e.cost)&&e.cost>0))&&Array.isArray(m.history)&&m.history.length<=100&&m.history.every(h=>text(h.id,120)&&text(h.label,240)&&isTime(h.at)&&h.at<=now&&['discovery','milestone','practice'].includes(h.kind))}catch{return false}}
const schoolYear=s=>s.academy?currentSchoolYear(s.academy,s.now):null;
const academyTheory=(s,id)=>s.academy?.player?.knowledge[id]?.theory??0;
function event(m,id,at,kind,label){m.history.push({id,at,kind,label});if(m.history.length>100)m.history.shift()}
export function accessibleSpells(s){return spells.filter(p=>p.coverage==='study-and-rehearsal'&&(s.magic?.spells[p.id]||fromMinute(s.now).year>=1991&&academyTheory(s,p.unit)>0))}
export function magicLabel(r){if(!r)return 'Sem prática';if(r.practice>=85&&r.precision>=85&&r.consistency>=85&&r.efficiency>=75&&r.consolidated>=80&&r.contexts.length>=2&&r.successes>=30)return 'Mestre no ensaio';if(r.practice>=70&&r.successes>=10&&r.precision>=65)return 'Proficiente no ensaio';if(r.successes>=3&&r.consistency>=50)return 'Ensaio consistente';if(r.successes)return 'Ensaio inicial';return r.attempts?'Em prática':'Em estudo'}
export function areaView(s,learner=s.academy?.player,magic=s.magic){return areas.map(a=>{
 const records=Object.entries(learner?.knowledge??{}).filter(([id])=>a.subjects.some(sub=>id.startsWith(sub+'-'))).map(([,r])=>r);
 const specific=Object.entries(magic?.spells??{}).filter(([id])=>a.subjects.includes(getSpell(id)?.area)).map(([,r])=>r);
 const training=skills.filter(k=>k.area===a.id).map(k=>magic?.skills[k.id]).filter(Boolean);
 const theory=records.length?Math.round(records.reduce((n,r)=>n+r.theory,0)/records.length):0,practice=training.reduce((n,r)=>Math.max(n,r.practice),0);
 const evidence=records.filter(r=>r.theory>=70).length,proficient=specific.filter(r=>r.theory>=80&&Object.values(r.modes).some(m=>m.practice>=70&&m.successes>=10)).length;
 // Related academic foundations are not equivalent to specialization in a new domain.
 const direct=a.category==='Acadêmica',theoretical=['history','astronomy','arithmancy','runes','divination','muggles'].includes(a.id),applied=records.filter(r=>r.theory>=70&&r.practice>=60).length,assessed=(learner?.exams??[]).flatMap(e=>e.results??[]).filter(r=>r.subject===a.id&&r.passed).length;
 const status=direct&&evidence>=5&&(theoretical?assessed>=2:applied>=3||proficient>=3)?'Especialização acadêmica estabelecida':direct&&evidence>=3&&(theoretical?assessed>=1:applied>=1||proficient>=1)?'Especialização em desenvolvimento':direct&&evidence>=1||practice>0?'Em exploração':magic?.interests.includes(a.id)?'Interesse':'Sem evidência';
 return {...a,theory,practice,evidence,proficient,applied,assessed,status,priority:magic?.priority===a.id}
})}
export function magicControl(s,cmd){const m=s.magic;if(!m)throw Error('Desenvolvimento mágico indisponível');const id=cmd.entity;
 if(cmd.type==='magicInterest'){if(!getArea(id))throw Error('Área desconhecida');if(cmd.enabled===false){m.interests=m.interests.filter(x=>x!==id);if(m.priority===id)m.priority=null}else if(!m.interests.includes(id))m.interests.push(id);return}
 if(cmd.type==='magicPriority'){if(id!==null&&!getArea(id))throw Error('Área desconhecida');m.priority=id;if(id&&!m.interests.includes(id))m.interests.push(id);return}
 if(cmd.type==='magicDiscover'){const p=getSpell(id);if(!p||!accessibleSpells(s).includes(p)||m.spells[id])throw Error('Fonte ainda indisponível ou feitiço registrado');if(p.requires&&!m.spells[p.requires])throw Error('Registre o fundamento anterior');m.spells[id]={discovered:s.now,source:p.unit,theory:0,modes:{}};event(m,cmd.id,s.now,'discovery','Identificado: '+p.name+' (caderno curricular original).');return}
 if(cmd.type==='magicNote'){if(!text(cmd.text,2000)||!['note','hypothesis'].includes(cmd.kind)||m.notes.length>=200||m.notes.some(n=>n.id===cmd.id))throw Error('Anotação inválida ou limite atingido');m.notes.push({id:cmd.id,text:cmd.text.trim(),kind:cmd.kind,at:s.now});return}
 if(cmd.type==='magicNoteEdit'||cmd.type==='magicNoteDelete'){
  const note=m.notes.find(n=>n.id===id);if(!note)throw Error('Anotação inexistente');
  if(cmd.type==='magicNoteDelete'){if(cmd.confirmed!==true)throw Error('Confirme a exclusão');m.notes=m.notes.filter(n=>n.id!==id);return}
  if(!text(cmd.text,2000))throw Error('Anotação inválida');note.text=cmd.text.trim();note.editedAt=s.now;return
 }
 if(cmd.type==='magicFavorite'||cmd.type==='magicQueue'){if(!owns(m.spells,id))throw Error('Feitiço ainda não identificado');const k=cmd.type==='magicFavorite'?'favorites':'queue';m[k]=m[k].includes(id)?m[k].filter(x=>x!==id):[...m[k],id];return}
 throw Error('Comando mágico indisponível')
}
export function validMagicExercise(x){return x&&['skill','technique','spell'].includes(x.kind)&&typeof x.entity==='string'&& (x.kind==='skill'?!!getSkill(x.entity)&&x.mode==='practice':x.kind==='technique'?!!getTechnique(x.entity)&&x.mode==='practice':getSpell(x.entity)?.coverage==='study-and-rehearsal'&&['theory','practice'].includes(x.mode)&&getSpell(x.entity).modes.includes(x.modality??'verbal-wand'))}
export function magicReason(s,d,x,minutes=30){if(!s.magic||!validMagicExercise(x))return 'Exercício inválido';if(!int(minutes,5,120))return 'Sessão deve ter entre 5 e 120 minutos';
 if(x.kind==='skill'){if(['precision','flow','intensity'].includes(x.entity)&&(!wandEquipped(s)||ageAtTime(s.birth,s.now)<17&&!schoolYear(s)))return 'Exercício mágico exige varinha registrada e local permitido';return null}
 if(x.kind==='technique'){const t=getTechnique(x.entity);if((s.magic.skills[t.skill]?.practice??0)<20)return 'Desenvolva a habilidade relacionada até 20';if(t.unit&&academyTheory(s,t.unit)<70)return 'Fundamento acadêmico ainda incompleto';return null}
 const p=getSpell(x.entity),r=s.magic.spells[x.entity];if(!r)return 'Identifique primeiro a magia';if(academyTheory(s,p.unit)<70)return 'Compreenda a unidade curricular até 70%';
 if(p.requires&&(s.magic.spells[p.requires]?.theory??0)<70)return 'Estude o feitiço anterior';
 if(x.mode==='theory')return null; // revisão de conteúdo efetivamente compreendido, sem novo acesso restrito.
 if(r.theory<70)return 'Estude a teoria específica até 70%';
 const modality=x.modality??'verbal-wand',base=r.modes['verbal-wand'];
 const ready=(k,min=20)=>!!r.modes[k]&&r.modes[k].practice>=min&&r.modes[k].successes>=3;
 if(modality!=='verbal-wand'&&!ready('verbal-wand',20))return 'Desenvolva primeiro o ensaio verbal com varinha até 20 e três êxitos';
 if(modality.startsWith('silent')&&(s.magic.techniques['silent-form']?.practice??0)<20)return 'Fundamento de formulação mental exige 20 de prática';
 if(modality.endsWith('wandless')&&(s.magic.techniques.channel?.practice??0)<20)return 'Fundamento de canalização exige 20 de prática';
 if(modality==='silent-wandless'&&(!ready('silent-wand',25)||!ready('verbal-wandless',25)))return 'Desenvolva separadamente os ensaios não verbal e sem varinha até 25 e três êxitos';
 if(!modality.endsWith('wandless')&&!wandEquipped(s))return 'É necessária uma varinha equipada e acessível';
 if(ageAtTime(s.birth,s.now)<17&&(!s.academy||!schoolYear(s)||!teacherFor(p.area,s.now,s.chronicle)||s.chronicle?.facts?.['school.active']===false))return 'Menores precisam de contexto escolar e orientação disponíveis';
 if(resources(d).available<=0)return 'Reserva esgotada';
 return null
}
export function magicSession(s,d,cmd,operationId,at=s.now){
 const x=cmd.exercise,minutes=cmd.minutes,reason=magicReason(s,d,x,minutes);if(reason)return {ok:false,reason};
 const m=s.magic,modality=x.modality??'verbal-wand',modeDifficulty=modality==='silent-wandless'?2:modality==='verbal-wandless'?1.6:modality==='silent-wand'?1.35:1,activity=x.kind==='skill'?getSkill(x.entity).activity:x.kind==='technique'?'focus':x.mode==='theory'?'reading':'precision';
 const result=applyOperation(d,{id:operationId,campaignId:d.campaignId,revision:d.revision,type:'training',activity,method:cmd.method??'basic',intensity:'Leve',minutes,challenge:x.kind==='spell'?Math.min(4,getSpell(x.entity).complexity/2*(x.mode==='practice'?modeDifficulty:1)):1});if(!result.ok)return result;
 const after=result.state,effort=minutes/10*(1-Math.max(...Object.values(after.fatigue))/125),end=at+minutes;
 if(x.kind==='spell'&&x.mode==='theory'){
  const r=m.spells[x.entity];r.theory=round(r.theory+effort*(1-r.theory/120)*(1+effective(d,'Inteligência')/(effective(d,'Inteligência')+30)));
 }else{
  const r=x.kind==='skill'?(m.skills[x.entity]??=blank()):x.kind==='technique'?(m.techniques[x.entity]??=blank()):(m.spells[x.entity].modes[x.modality??'verbal-wand']??=blank());
  const old=magicLabel(r),context=x.kind==='spell'&&schoolYear(s)?'guided':'rehearsal',attribute=x.kind==='skill'&&['endurance','coordination'].includes(x.entity)?'Agilidade':x.kind==='skill'&&['reading','analysis','memory'].includes(x.entity)?'Inteligência':'Controle';
  const strength=effective(d,attribute),chance=Math.min(.95,Math.max(.12,.30+.32*r.practice/100+.25*strength/(strength+20)-Math.max(...Object.values(d.fatigue))/300-(x.kind==='spell'?.035*getSpell(x.entity).complexity+.12*(modeDifficulty-1):0)));
  const success=hash((s.academy?.seed??m.characterId)+':'+x.entity+':'+(modality==='verbal-wand'?'':modality+':')+at+':'+r.attempts)<chance;
  r.attempts++;r.minutes+=minutes;r.last=end;if(success){r.successes++;if(!r.contexts.includes(context))r.contexts.push(context);r.practice=round(r.practice+effort*(1-r.practice/105)/(1+r.attempts/120));r.precision=round(r.precision+effort*.65*(1-r.precision/105));r.efficiency=round(r.efficiency+effort*.4*(1-r.efficiency/105))}
  else r.practice=round(r.practice+Math.min(.4,effort*.08)/(1+r.attempts/30));
  r.consistency=round(100*r.successes/r.attempts);r.theory=round(r.theory+effort*.22*(1-r.theory/110)); // reflection on actual exercise, not spell theory.
  const label=magicLabel(r);if(label!==old)event(m,operationId,end,'milestone',(getSpell(x.entity)?.name??getSkill(x.entity)?.name??getTechnique(x.entity)?.name)+': '+label);
 }
 if(x.kind==='spell'&&x.mode==='practice'&&!modality.endsWith('wandless')||x.kind==='skill'&&['precision','flow','intensity'].includes(x.entity))recordWandUse(s,minutes,end);
 m.sessions++;return result
}
export function consolidateMagic(m,minutes){if(!m)return;const records=[...Object.values(m.skills),...Object.values(m.techniques),...Object.values(m.spells).flatMap(r=>Object.values(r.modes))];for(const r of records)r.consolidated=round(r.consolidated+Math.max(0,r.practice-r.consolidated)*Math.min(.6,minutes/480))}

export function activeLight(m,now){return !!m?.light&&m.light.since<=now&&m.light.until>now}
export function castReason(s,d,id){
 if(!['spell.lumos','spell.nox'].includes(id))return 'Efeito no mundo ainda não implementado';
 const reason=magicReason(s,d,{kind:'spell',entity:id,mode:'practice',modality:'verbal-wand'},5);if(reason)return reason;
 const r=s.magic.spells[id].modes['verbal-wand'];if(!r||r.successes<3||r.practice<10)return 'Exige três ensaios bem-sucedidos e proficiência de pelo menos 10';
 if(id==='spell.nox'&&!activeLight(s.magic,s.now))return 'Não há iluminação ativa para apagar';
 if(id==='spell.lumos'&&activeLight(s.magic,s.now))return 'A varinha já está iluminada';
 return null
}
export function castLight(s,d,cmd,operationId){
 const id=cmd.entity,reason=cmd.modality&&cmd.modality!=='verbal-wand'?'Somente a execução verbal com varinha produz efeito nesta versão':castReason(s,d,id);if(reason)return {ok:false,reason};
 const m=s.magic,r=m.spells[id].modes['verbal-wand'],before=r.successes;
 const result=magicSession(s,d,{exercise:{kind:'spell',entity:id,mode:'practice',modality:'verbal-wand'},minutes:5,method:'basic'},operationId);
 if(!result.ok)return result;
 const success=r.successes>before,at=s.now+5;
 if(success)m.light=id==='spell.lumos'?{since:at,until:at+15}:null;
 m.executions??=[];m.executions.push({id:operationId,spell:id,at,success,cost:result.report.cost});if(m.executions.length>100)m.executions.shift();
 event(m,operationId,at,'practice',getSpell(id).name+': '+(success?(id==='spell.lumos'?'luz temporária produzida na varinha.':'iluminação encerrada.'):'tentativa sem efeito.'));
 return result
}
// Private NPC theory records, one extra bounded study session per four weeks.
// No access to player records, no invented wand or practice.
export function advanceNpcMagic(s,society,at){
 if(!s.academy||!s.magicNpcs||fromMinute(at).year<1991||fromMinute(at).year>1998)return;
 for(const n of Object.values(society.npcs)){
  const learner=s.academy.students[n.id];if(!learner||n.level!=='weekly'||n.last!==at||Math.floor(at/10080)%4!==0)continue;
  const candidates=spells.filter(p=>p.coverage==='study-and-rehearsal'&&(learner.knowledge[p.unit]?.theory??0)>=70&&!p.requires);
  if(!candidates.length)continue;
  const existing=s.magicNpcs[n.id],p=candidates.filter(p=>(existing?.spells[p.id]?.theory??0)<90)[0];if(!p)continue;
  const m=existing??initMagic(s.campaignId,n.development.characterId,at,false);
  const proxy={...s,now:at,magic:m,academy:{...s.academy,player:learner}};
  if(!m.spells[p.id])magicControl(proxy,{type:'magicDiscover',entity:p.id,id:'npc-discover-'+at+'-'+p.id});
  const r=magicSession(proxy,n.development,{exercise:{kind:'spell',entity:p.id,mode:'theory'},minutes:30,method:'basic'},'npc-magic-'+at+'-'+n.development.revision);
  if(!r.ok)continue;
  n.development=r.state;n.development.operations=injuryEvidence(n.development);n.development.history=n.development.history.slice(-8);s.magicNpcs[n.id]=m
 }
}
export function validNpcMagic(s){try{return s.magicNpcs===undefined||Object.keys(s.magicNpcs).length<=150&&Object.entries(s.magicNpcs).every(([id,m])=>s.society?.npcs[id]&&validMagic(m,s.campaignId,s.society.npcs[id].development.characterId,s.now)&&!m.wand)}catch{return false}}
