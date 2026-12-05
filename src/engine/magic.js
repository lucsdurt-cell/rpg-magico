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
export function initMagic(cid,ch,now,wand=false){return {version:MAGIC_VERSION,campaignId:cid,characterId:ch,created:now,wand:!!wand,priority:null,interests:[],skills:{},techniques:{},spells:{},notes:[],favorites:[],queue:[],history:[],sessions:0}}
const validRecord=(r,now)=>r&&['theory','practice','precision','consistency','efficiency','consolidated'].every(k=>pct(r[k]))&&int(r.attempts)&&int(r.successes,0,r.attempts)&&int(r.minutes)&&(!r.attempts?r.practice===0&&r.successes===0:true)&&(r.last===null||isTime(r.last)&&r.last<=now)&&Array.isArray(r.contexts)&&r.contexts.length<=2&&new Set(r.contexts).size===r.contexts.length&&r.contexts.every(x=>['guided','rehearsal'].includes(x));
export function validMagic(m,cid,ch,now){try{return m.version===1&&m.campaignId===cid&&m.characterId===ch&&isTime(m.created)&&m.created<=now&&typeof m.wand==='boolean'&&(m.priority===null||!!getArea(m.priority))&&Array.isArray(m.interests)&&new Set(m.interests).size===m.interests.length&&m.interests.every(getArea)&&Object.entries(m.skills).every(([id,r])=>getSkill(id)&&validRecord(r,now))&&Object.entries(m.techniques).every(([id,r])=>getTechnique(id)&&validRecord(r,now))&&Object.entries(m.spells).every(([id,r])=>getSpell(id)?.coverage==='study-and-rehearsal'&&isTime(r.discovered)&&r.discovered>=m.created&&r.discovered<=now&&r.source===getSpell(id).unit&&pct(r.theory)&&Object.entries(r.modes).every(([k,v])=>modes.includes(k)&&validRecord(v,now)))&&['queue','favorites'].every(k=>Array.isArray(m[k])&&new Set(m[k]).size===m[k].length&&m[k].every(id=>owns(m.spells,id)))&&Array.isArray(m.notes)&&m.notes.length<=200&&m.notes.every(n=>text(n.id,120)&&text(n.text,2000)&&['note','hypothesis'].includes(n.kind)&&isTime(n.at)&&n.at<=now)&&new Set(m.notes.map(n=>n.id)).size===m.notes.length&&int(m.sessions)&&Array.isArray(m.history)&&m.history.length<=100&&m.history.every(h=>text(h.id,120)&&text(h.label,240)&&isTime(h.at)&&h.at<=now&&['discovery','milestone','practice'].includes(h.kind))}catch{return false}}
const academyTheory=(s,id)=>s.academy?.player?.knowledge[id]?.theory??0;
function event(m,id,at,kind,label){m.history.push({id,at,kind,label});if(m.history.length>100)m.history.shift()}
export function accessibleSpells(s){return spells.filter(p=>p.coverage==='study-and-rehearsal'&&(s.magic?.spells[p.id]||fromMinute(s.now).year>=1991&&academyTheory(s,p.unit)>0))}
export function magicLabel(r){if(!r)return 'Sem prática';if(r.practice>=85&&r.precision>=85&&r.consistency>=85&&r.efficiency>=75&&r.consolidated>=80&&r.contexts.length>=2&&r.successes>=30)return 'Mestre no exercício';if(r.practice>=70&&r.successes>=10&&r.precision>=65)return 'Proficiente no exercício';if(r.successes>=3&&r.consistency>=50)return 'Execução consistente em treino';if(r.successes)return 'Execução inicial em treino';return r.attempts?'Em prática':'Em estudo'}
export function areaView(s,learner=s.academy?.player,magic=s.magic){return areas.map(a=>{
 const records=Object.entries(learner?.knowledge??{}).filter(([id])=>a.subjects.some(sub=>id.startsWith(sub+'-'))).map(([,r])=>r);
 const specific=Object.entries(magic?.spells??{}).filter(([id])=>a.subjects.includes(getSpell(id)?.area)).map(([,r])=>r);
 const training=skills.filter(k=>k.area===a.id).map(k=>magic?.skills[k.id]).filter(Boolean);
 const theory=records.length?Math.round(records.reduce((n,r)=>n+r.theory,0)/records.length):0,practice=training.reduce((n,r)=>Math.max(n,r.practice),0);
 const evidence=records.filter(r=>r.theory>=70).length,proficient=specific.filter(r=>r.theory>=80&&Object.values(r.modes).some(m=>m.practice>=70&&m.successes>=10)).length;
 // Related academic foundations are not equivalent to specialization in a new domain.
 const direct=a.category==='Acadêmica';
 const status=direct&&evidence>=3&&proficient>=2?'Especialização em desenvolvimento':direct&&evidence>=1||practice>0?'Em exploração':magic?.interests.includes(a.id)?'Interesse':'Sem evidência';
 return {...a,theory,practice,evidence,proficient,status,priority:magic?.priority===a.id}
})}
export function magicControl(s,cmd){const m=s.magic;if(!m)throw Error('Desenvolvimento mágico indisponível');const id=cmd.entity;
 if(cmd.type==='magicInterest'){if(!getArea(id))throw Error('Área desconhecida');if(cmd.enabled===false){m.interests=m.interests.filter(x=>x!==id);if(m.priority===id)m.priority=null}else if(!m.interests.includes(id))m.interests.push(id);return}
 if(cmd.type==='magicPriority'){if(id!==null&&!getArea(id))throw Error('Área desconhecida');m.priority=id;if(id&&!m.interests.includes(id))m.interests.push(id);return}
 if(cmd.type==='magicDiscover'){const p=getSpell(id);if(!p||!accessibleSpells(s).includes(p)||m.spells[id])throw Error('Fonte ainda indisponível ou feitiço registrado');if(p.requires&&!m.spells[p.requires])throw Error('Registre o fundamento anterior');m.spells[id]={discovered:s.now,source:p.unit,theory:0,modes:{}};event(m,cmd.id,s.now,'discovery','Identificado: '+p.name+' (caderno curricular original).');return}
 if(cmd.type==='magicNote'){if(!text(cmd.text,2000)||!['note','hypothesis'].includes(cmd.kind)||m.notes.length>=200||m.notes.some(n=>n.id===cmd.id))throw Error('Anotação inválida ou limite atingido');m.notes.push({id:cmd.id,text:cmd.text.trim(),kind:cmd.kind,at:s.now});return}
 if(cmd.type==='magicFavorite'||cmd.type==='magicQueue'){if(!owns(m.spells,id))throw Error('Feitiço ainda não identificado');const k=cmd.type==='magicFavorite'?'favorites':'queue';m[k]=m[k].includes(id)?m[k].filter(x=>x!==id):[...m[k],id];return}
 throw Error('Comando mágico indisponível')
}
export function validMagicExercise(x){return x&&['skill','technique','spell'].includes(x.kind)&&typeof x.entity==='string'&& (x.kind==='skill'?!!getSkill(x.entity)&&x.mode==='practice':x.kind==='technique'?!!getTechnique(x.entity)&&x.mode==='practice':getSpell(x.entity)?.coverage==='study-and-rehearsal'&&['theory','practice'].includes(x.mode)&&modes.includes(x.modality??'verbal-wand'))}
export function magicReason(s,d,x,minutes=30){if(!s.magic||!validMagicExercise(x))return 'Exercício inválido';if(!int(minutes,5,120))return 'Sessão deve ter entre 5 e 120 minutos';
 if(x.kind==='skill'){if(['precision','flow','intensity'].includes(x.entity)&&(!s.magic.wand||ageAtTime(s.birth,s.now)<17&&!currentSchoolYear(s.academy,s.now)))return 'Exercício mágico exige varinha registrada e local permitido';return null}
 if(x.kind==='technique'){const t=getTechnique(x.entity);if((s.magic.skills[t.skill]?.practice??0)<20)return 'Desenvolva a habilidade relacionada até 20';if(t.unit&&academyTheory(s,t.unit)<70)return 'Fundamento acadêmico ainda incompleto';return null}
 const p=getSpell(x.entity),r=s.magic.spells[x.entity];if(!r)return 'Identifique primeiro a magia';if(academyTheory(s,p.unit)<70)return 'Compreenda a unidade curricular até 70%';
 if(p.requires&&(s.magic.spells[p.requires]?.theory??0)<70)return 'Estude o feitiço anterior';
 if(x.mode==='theory')return null; // revisão de conteúdo efetivamente compreendido, sem novo acesso restrito.
 if(r.theory<70)return 'Estude a teoria específica até 70%';
 if((x.modality??'verbal-wand')!=='verbal-wand')return 'Modalidade catalogada; execução depende das etapas 12 e 13';
 if(!s.magic.wand)return 'É necessária uma varinha adquirida ou personalizada na criação; aquisição dinâmica ainda não implementada';
 if(ageAtTime(s.birth,s.now)<17&&(!s.academy||!currentSchoolYear(s.academy,s.now)||!teacherFor(p.area,s.now,s.chronicle)||s.chronicle?.facts?.['school.active']===false))return 'Menores precisam de contexto escolar e orientação disponíveis';
 if(resources(d).available<=0)return 'Reserva esgotada';
 return null
}
export function magicSession(s,d,cmd,operationId,at=s.now){
 const x=cmd.exercise,minutes=cmd.minutes,reason=magicReason(s,d,x,minutes);if(reason)return {ok:false,reason};
 const m=s.magic,activity=x.kind==='skill'?getSkill(x.entity).activity:x.kind==='technique'?'focus':x.mode==='theory'?'reading':'precision';
 const result=applyOperation(d,{id:operationId,campaignId:d.campaignId,revision:d.revision,type:'training',activity,method:cmd.method??'basic',intensity:'Leve',minutes,challenge:x.kind==='spell'?getSpell(x.entity).complexity/2:1});if(!result.ok)return result;
 const after=result.state,effort=minutes/10*(1-Math.max(...Object.values(after.fatigue))/125),end=at+minutes;
 if(x.kind==='spell'&&x.mode==='theory'){
  const r=m.spells[x.entity];r.theory=round(r.theory+effort*(1-r.theory/120)*(1+effective(d,'Inteligência')/(effective(d,'Inteligência')+30)));
 }else{
  const r=x.kind==='skill'?(m.skills[x.entity]??=blank()):x.kind==='technique'?(m.techniques[x.entity]??=blank()):(m.spells[x.entity].modes[x.modality??'verbal-wand']??=blank());
  const old=magicLabel(r),context=x.kind==='spell'&&currentSchoolYear(s.academy,s.now)?'guided':'rehearsal',attribute=x.kind==='skill'&&['endurance','coordination'].includes(x.entity)?'Agilidade':x.kind==='skill'&&['reading','analysis','memory'].includes(x.entity)?'Inteligência':'Controle';
  const strength=effective(d,attribute),chance=Math.min(.95,Math.max(.12,.30+.32*r.practice/100+.25*strength/(strength+20)-Math.max(...Object.values(d.fatigue))/300-(x.kind==='spell'?.035*getSpell(x.entity).complexity:0)));
  const success=hash(m.campaignId+':'+x.entity+':'+at+':'+r.attempts)<chance;
  r.attempts++;r.minutes+=minutes;r.last=end;if(success){r.successes++;if(!r.contexts.includes(context))r.contexts.push(context);r.practice=round(r.practice+effort*(1-r.practice/105)/(1+r.attempts/120));r.precision=round(r.precision+effort*.65*(1-r.precision/105));r.efficiency=round(r.efficiency+effort*.4*(1-r.efficiency/105))}
  else r.practice=round(r.practice+Math.min(.4,effort*.08)/(1+r.attempts/30));
  r.consistency=round(100*r.successes/r.attempts);r.theory=round(r.theory+effort*.22*(1-r.theory/110)); // reflection on actual exercise, not spell theory.
  const label=magicLabel(r);if(label!==old)event(m,operationId,end,'milestone',(getSpell(x.entity)?.name??getSkill(x.entity)?.name??getTechnique(x.entity)?.name)+': '+label);
 }
 m.sessions++;return result
}
export function consolidateMagic(m,minutes){if(!m)return;const records=[...Object.values(m.skills),...Object.values(m.techniques),...Object.values(m.spells).flatMap(r=>Object.values(r.modes))];for(const r of records)r.consolidated=round(r.consolidated+Math.max(0,r.practice-r.consolidated)*Math.min(.6,minutes/480))}
