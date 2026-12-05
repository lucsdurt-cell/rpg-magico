import {injuryReason} from './injuries.js';
import {wandEquipped,recordWandUse} from './inventory.js';
import {validExperience,recordDuelExperience} from './duel-experience.js';
import {startSparring,validSparring,resolveRound} from './combat.js';
import {resources,applyDuelExertion,effective} from './development.js';
import {isTime} from './calendar.js';
import {magicReason} from './magic.js';
const id=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(x);
const close=(a,b)=>Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(a),Math.abs(b));
export const activeDuel=s=>s.duel?.arena.status==='active';
export function validPersistentDuel(s,d){try{
 if(!validExperience(s))return false;const x=s.duel;if(x===undefined)return true;
 if(x.version!==1||!id(x.id)||x.campaignId!==s.campaignId||x.characterId!==s.characterId||!isTime(x.started)||!isTime(x.last)||x.started<s.start||x.last<x.started||x.last>s.now||!validSparring(x.arena)||x.last-x.started!==x.arena.turn-(x.arena.result==='surrender'?1:0)||activeDuel(s)&&x.arena.player.ownedWand!==wandEquipped(s))return false;
 if(!activeDuel(s))return true;
 const r=resources(d),p=x.arena.player;
 return x.last===s.now&&close(p.mana,r.available)&&close(p.maxMana,r.max)&&close(p.fatigue,Math.max(...Object.values(d.fatigue)))&&!(s.plan&&['running','paused','interrupted'].includes(s.plan.status))&&!s.story?.pending;
 }catch{return false}}
export function beginPersistentDuel(s,d,cmd){
 if(activeDuel(s))throw Error('Já existe um treino em andamento');
 if(Math.max(...Object.values(d.fatigue))>=90||resources(d).health<=0||(d.injuries??[]).length)throw Error('Recupere-se antes de iniciar o treino');
 const arena=startSparring(s,d,cmd.profile);
 s.duel={version:1,id:cmd.id,campaignId:s.campaignId,characterId:s.characterId,started:s.now,last:s.now,arena};
}
export function persistentRound(s,d,cmd){
 if(!activeDuel(s)||cmd.duelId!==s.duel.id)throw Error('Treino inexistente ou encerrado');
 const a=cmd.action;
 if(a?.type==='cast'){const injury=injuryReason(d,'magical');if(injury)throw Error(injury);const reason=magicReason(s,d,{kind:'spell',entity:a.spell,mode:'practice',modality:a.mode??'verbal-wand'},5);if(reason)throw Error(reason)}
 const before=s.duel.arena;
 const r=resolveRound(before,a,cmd.turn);if(!r.ok)throw Error(r.reason);
 const after=r.state;
 if(a.type==='surrender'){s.duel.arena=after;return d}
 const spent=Math.max(0,before.player.mana-after.player.mana),effort=Math.max(0,after.player.fatigue-before.player.fatigue);
 const dev=applyDuelExertion(d,'duel-'+cmd.id,spent,effort,spent>0?'magical':['guard','dodge','advance','retreat','retrieve'].includes(a.type)?'physical':'mental');
 if(!dev.ok)throw Error(dev.reason);
 if((dev.state.injuries??[]).length>(d.injuries??[]).length&&after.status==='active'){after.status='ended';after.result='interrupted';after.history.at(-1).events.push('Treino interrompido por sobrecarga real. Recupere-se antes de retornar.');}
 const actual=resources(dev.state);
 after.player.mana=actual.available;after.player.maxMana=actual.max;after.player.fatigue=Math.max(...Object.values(dev.state.fatigue));
 for(const k of Object.keys(after.player.stats))after.player.stats[k]=effective(dev.state,k);
 s.duel.arena=after;s.now++;s.duel.last=s.now;recordDuelExperience(s,after.history.at(-1),spent);if(spent>0&&a.type==='cast'&&!(a.mode??'verbal-wand').endsWith('wandless'))recordWandUse(s,1,s.now);
 return dev.state
}
