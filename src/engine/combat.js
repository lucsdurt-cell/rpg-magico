import {getSpell} from '../data/magic.js';
import {wandEquipped} from './inventory.js';
import {combatSpells,combatSpell,trainingProfiles} from '../data/combat.js';
import {effective,resources,magicCost,validState} from './development.js';
const clone=x=>JSON.parse(JSON.stringify(x)),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),round=x=>Math.round(x*10000)/10000;
const sat=x=>x/(x+30);
const attrs=['Poder','Controle','Agilidade','Percepção','Vontade'];
const finite=(x,a,b)=>typeof x==='number'&&Number.isFinite(x)&&x>=a&&x<=b;
function rng(seed,turn,tag){let h=2166136261;for(const c of seed+'|'+turn+'|'+tag){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967296}
const modeKeys=['verbal-wand','silent-wand','verbal-wandless','silent-wandless'];
const modeFactors={'verbal-wand':1,'silent-wand':1.15,'verbal-wandless':1.5,'silent-wandless':1.8};
function repertoire(m){const out={};for(const p of combatSpells){const r=m?.spells?.[p.id];if(!r||r.theory<70)continue;for(const mode of modeKeys){const v=r.modes?.[mode];if(getSpell(p.id)?.modes.includes(mode)&&v&&v.practice>=10&&v.successes>=3)out[p.id+'|'+mode]={spell:p.id,mode,practice:v.practice,precision:v.precision,consistency:v.consistency,efficiency:v.efficiency}}}return out}
function fighter(name,stats,mana,max,wand,known,fatigue){return {name,stats,mana,maxMana:max,wand,ownedWand:wand,known,fatigue,stamina:100,shield:0,disabled:0}}
export function startSparring(clock,development,profile='beginner'){
 if(!validState(development)||clock?.campaignId!==development.campaignId||clock.characterId!==development.characterId||clock.developmentRevision!==development.revision||!Object.hasOwn(trainingProfiles,profile))throw Error('Contexto de treino inválido');
 const r=resources(development),p=trainingProfiles[profile],known={};
 for(const s of combatSpells)known[s.id+'|verbal-wand']={spell:s.id,mode:'verbal-wand',practice:p.practice,precision:p.practice,consistency:p.practice,efficiency:p.practice};
 const stats=Object.fromEntries(attrs.map(k=>[k,effective(development,k)]));
 return {version:1,kind:'isolated-sparring',seed:String(clock.campaignId)+'|'+clock.revision+'|'+profile,profile,turn:0,distance:5,status:'active',result:null,player:fighter('Seu personagem',stats,r.available,r.max,wandEquipped(clock),repertoire(clock.magic),Math.max(...Object.values(development.fatigue))),opponent:fighter(p.name,Object.fromEntries(attrs.map(k=>[k,p.stats])),p.mana,p.mana,true,known,0),history:[]}
}
function validFighter(f){return f&&typeof f.name==='string'&&attrs.every(k=>finite(f.stats[k],0,Number.MAX_SAFE_INTEGER))&&finite(f.maxMana,0,Number.MAX_SAFE_INTEGER)&&finite(f.mana,0,f.maxMana)&&typeof f.wand==='boolean'&&typeof f.ownedWand==='boolean'&&(!f.wand||f.ownedWand)&&finite(f.fatigue,0,100)&&finite(f.stamina,0,100)&&finite(f.shield,0,100)&&Number.isInteger(f.disabled)&&f.disabled>=0&&f.disabled<=2&&Object.entries(f.known).every(([k,v])=>combatSpell(v.spell)&&modeKeys.includes(v.mode)&&getSpell(v.spell)?.modes.includes(v.mode)&&k===v.spell+'|'+v.mode&&['practice','precision','consistency','efficiency'].every(x=>finite(v[x],0,100)))}
export function validSparring(s){try{return s.version===1&&s.kind==='isolated-sparring'&&typeof s.seed==='string'&&Object.hasOwn(trainingProfiles,s.profile)&&Number.isInteger(s.turn)&&s.turn>=0&&s.turn<=40&&Number.isInteger(s.distance)&&s.distance>=1&&s.distance<=12&&['active','ended'].includes(s.status)&&(s.status==='active'?s.result===null&&s.turn<40&&s.player.stamina>0&&s.opponent.stamina>0:['win','loss','draw','surrender','interrupted'].includes(s.result))&&validFighter(s.player)&&validFighter(s.opponent)&&Array.isArray(s.history)&&s.history.length===s.turn&&s.history.every((h,i)=>h.turn===i+1&&Array.isArray(h.events)&&h.events.every(e=>typeof e==='string')&&(h.action===undefined&&h.outcome===undefined||validRoundEvidence(h)))}catch{return false}}
export function spellCost(f,spell,mode='verbal-wand'){const k=f.known[spell.id+'|'+mode];return magicCost(spell.cost*modeFactors[mode],spell.waste*(1-(k?.efficiency??0)/200),f.stats.Controle)}
export function actionReason(s,side,a){
 const f=s[side];if(!f||!a||typeof a.type!=='string')return 'Ação inválida';
 if(s.status!=='active')return 'Duelo encerrado';
 if(a.type==='surrender'||a.type==='wait')return null;
 if(f.disabled>0)return 'Personagem temporariamente incapacitado';
 if(['guard','dodge','advance','retreat','retrieve'].includes(a.type)){
  if(a.type==='retrieve'&&(!f.ownedWand||f.wand))return 'Nenhuma varinha perdida para recuperar';
  if(a.type==='advance'&&s.distance===1||a.type==='retreat'&&s.distance===12)return 'Limite da arena';
  return null;
 }
 if(a.type!=='cast')return 'Ação não suportada';
 const p=combatSpell(a.spell),mode=a.mode??'verbal-wand',k=f.known[a.spell+'|'+mode];
 if(!p||!k)return 'Feitiço ou modalidade ainda não disponível para duelo';
 if(!f.wand&&!mode.endsWith('wandless'))return 'Recupere a varinha';
 if(f.fatigue>=90)return 'Fadiga excessiva';
 if(p.range&&s.distance>p.range)return 'Alvo fora de alcance';
 if(p.effect==='shield'&&f.shield>0)return 'Escudo já ativo';
 if(spellCost(f,p,mode)>f.mana)return 'Reserva insuficiente';
 return null
}
export function availableActions(s,side='player'){if(!['player','opponent'].includes(side)||s.status!=='active')return [];const f=s[side],out=['guard','dodge','advance','retreat','retrieve','wait','surrender'].map(type=>({type}));for(const k of Object.values(f.known))out.push({type:'cast',spell:k.spell,mode:k.mode});return out.filter(a=>!actionReason(s,side,a))}
function ai(s){const a=availableActions(s,'opponent').filter(x=>x.type!=='surrender'),f=s.opponent;
 if(f.disabled)return {type:'wait'};
 if(!f.wand)return a.find(x=>x.type==='retrieve')??{type:'wait'};
 // Only observable opponent posture, distance, shield and wand; own resources are private to agent.
 const low=f.mana/Math.max(.01,f.maxMana)<.25,pressure=f.stamina<35,experience={beginner:.3,intermediate:.7,advanced:1}[s.profile];
 const score=x=>{
  const jitter=(1.2-.65*experience)*rng(s.seed,s.turn+1,'utility-'+x.type+'-'+(x.spell??''));
  if(x.type==='guard')return 1.5+(pressure?2:0)+(low?1.4:0)+jitter;
  if(x.type==='dodge')return 1.4+(pressure?2:0)+(low?1:0)+jitter;
  if(x.type==='advance')return (s.distance>6?3.5:.2)+jitter;
  if(x.type==='retreat')return (pressure&&s.distance<8?3.5:.1)+jitter;
  if(x.type==='wait')return .1+jitter;
  if(x.type!=='cast')return -10;
  const p=combatSpell(x.spell),cost=spellCost(f,p,x.mode);
  const base=p.effect==='shield'?2+(pressure?2:0):p.effect==='dispel'?(s.player.shield>0?5:-3):p.effect==='disarm'?(s.player.wand?4:1):p.effect==='stun'||p.effect==='bind'?3.2:2.5;
  return base+(s.player.shield>0&&p.effect!=='dispel'&&p.effect!=='shield'?-1.5:0)-cost*(low?8:2)+jitter
 };
 return a.map(x=>({x,score:score(x)})).sort((a,b)=>b.score-a.score)[0]?.x??{type:'wait'}
}
function execute(s,side,a,stances,events){const f=s[side],other=side==='player'?'opponent':'player',t=s[other],say=x=>events.push(f.name+': '+x),tag=side+'-'+a.type;
 if(f.disabled>0){f.disabled--;say('não consegue agir nesta rodada.');return 'interrupted'}
 const reason=actionReason(s,side,a);if(reason){say(reason+'. A ação foi interrompida.');return 'interrupted'}
 if(a.type==='retrieve'){f.wand=true;say('recuperou a varinha na arena.');return 'executed'}
 if(a.type==='advance'||a.type==='retreat'){s.distance=clamp(s.distance+(a.type==='advance'?-2:2),1,12);f.fatigue=clamp(f.fatigue+1,0,100);say('mudou a distância para '+s.distance+' m.');return 'executed'}
 if(a.type==='guard'||a.type==='dodge'){stances[side]=a.type;f.fatigue=clamp(f.fatigue+.5,0,100);say(a.type==='guard'?'adotou postura defensiva.':'preparou uma esquiva.');return 'executed'}
 if(a.type==='wait'){say('aguardou.');return 'executed'}
 const p=combatSpell(a.spell),mode=a.mode??'verbal-wand',k=f.known[p.id+'|'+mode],cost=spellCost(f,p,mode);
 f.mana=Math.max(0,f.mana-cost);f.fatigue=clamp(f.fatigue+2+p.difficulty,0,100);
 const hit=clamp(.30+.28*k.practice/100+.14*k.precision/100+.10*k.consistency/100+.16*sat(f.stats.Controle)-.035*p.difficulty-.002*f.fatigue-(mode.startsWith('silent')?.04:0)-(mode.endsWith('wandless')?.08:0)-(p.range?.12*s.distance/p.range:0)-(p.range&&stances[other]==='dodge'?.20*sat(t.stats.Agilidade)+.10:0),.08,.94);
 if(rng(s.seed,s.turn,tag+'-hit')>=hit){say(p.name+' falhou ou não atingiu o alvo.');return 'miss'}
 if(p.effect==='shield'){f.shield=round(20+30*sat(f.stats.Controle)+.25*k.practice);say('ergueu um escudo temporário.');return 'executed'}
 if(p.effect==='dispel'){if(t.shield>0){t.shield=0;say('dissipou o escudo adversário.');return 'executed'}else {say('não encontrou um escudo para dissipar.');return 'miss'}}
 let impact=12+16*sat(f.stats.Poder)+.18*k.practice; if(stances[other]==='guard')impact*=.65;
 if(t.shield>0){const absorbed=Math.min(impact,t.shield);t.shield=round(t.shield-absorbed);impact-=absorbed;if(impact<.01){say(p.name+' foi absorvido pelo escudo.');return 'blocked'}}
 t.stamina=round(clamp(t.stamina-impact,0,100));
 if(p.effect==='disarm'){if(t.wand){t.wand=false;say('desarmou o adversário.')}else say('atingiu o adversário, que já estava sem varinha.');}
 if(p.effect==='stun'){t.disabled=Math.max(t.disabled,1);say('atordoou o adversário.')}
 if(p.effect==='bind'){t.disabled=Math.max(t.disabled,2);say('imobilizou temporariamente o adversário.')}
 return 'executed'
}
export function resolveRound(original,action,expectedTurn){
 if(!validSparring(original)||original.status!=='active'||expectedTurn!==original.turn)return {ok:false,reason:'Duelo ou rodada inválida'};
 const reason=actionReason(original,'player',action);if(reason)return {ok:false,reason};
 const s=clone(original),op=ai(s),events=[];let outcome='interrupted';s.turn++;
 if(action.type==='surrender'){s.status='ended';s.result='surrender';outcome='executed';events.push('Você encerrou voluntariamente o treino.')}
 else{
  const stances={},priority=a=>['guard','dodge','advance','retreat'].includes(a.type)?1:0;
  const speed=(side,a)=>priority(a)+sat(s[side].stats.Agilidade)+.35*sat(s[side].stats.Percepção)+rng(s.seed,s.turn,side+'-initiative')*.35;
  const order=speed('player',action)>=speed('opponent',op)?['player','opponent']:['opponent','player'];
  for(const side of order){if(s.player.stamina<=0||s.opponent.stamina<=0)break;const result=execute(s,side,side==='player'?action:op,stances,events);if(side==='player')outcome=result}
  for(const f of [s.player,s.opponent])if(f.shield>0)f.shield=round(Math.max(0,f.shield-8));
  if(s.player.stamina<=0||s.opponent.stamina<=0||s.turn>=40){s.status='ended';s.result=s.player.stamina===s.opponent.stamina?'draw':s.player.stamina>s.opponent.stamina?'win':'loss'}
 }
 const confirmed=action.type==='cast'?{type:'cast',spell:action.spell,mode:action.mode??'verbal-wand'}:{type:action.type};s.history.push({turn:s.turn,events,action:confirmed,outcome});if(!validSparring(s))return {ok:false,reason:'Resultado inválido'};return {ok:true,state:s}
}

export function validRoundEvidence(h){try{return ['executed','miss','blocked','interrupted'].includes(h.outcome)&&(h.action.type==='cast'?!!combatSpell(h.action.spell)&&getSpell(h.action.spell)?.modes.includes(h.action.mode):['guard','dodge','advance','retreat','retrieve','wait','surrender'].includes(h.action.type)&&['executed','interrupted'].includes(h.outcome))}catch{return false}}
