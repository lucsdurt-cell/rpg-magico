import {validRoundEvidence} from './combat.js';
import {combatSpell} from '../data/combat.js';
import {getSpell} from '../data/magic.js';
const kinds=['guard','dodge','advance','retreat','retrieve','wait'];
const int=x=>Number.isSafeInteger(x)&&x>=0;
function validCounter(k,v){return v&&int(v.attempts)&&v.attempts>0&&int(v.executed)&&v.executed<=v.attempts&&int(v.miss)&&int(v.blocked)&&int(v.interrupted)&&v.executed+v.miss+v.blocked+v.interrupted===v.attempts&&Number.isFinite(v.cost)&&v.cost>=0&&(k.includes('|')?(()=>{const [id,mode,...extra]=k.split('|');return !extra.length&&combatSpell(id)&&getSpell(id)?.modes.includes(mode)})():kinds.includes(k)&&v.cost===0&&v.miss===0&&v.blocked===0)}
export function validExperience(s){try{const x=s.duelExperience;if(x===undefined)return true;return x.version===1&&int(x.rounds)&&Object.keys(x.records).length<=26&&Object.entries(x.records).every(([k,v])=>validCounter(k,v))&&Object.values(x.records).reduce((n,r)=>n+r.attempts,0)===x.rounds}catch{return false}}
export function recordDuelExperience(s,h,cost){
 if(!validRoundEvidence(h)||h.action.type==='surrender'||!Number.isFinite(cost)||cost<0)throw Error('Evidência de treino inválida');
 const x=s.duelExperience??={version:1,rounds:0,records:{}},k=h.action.type==='cast'?h.action.spell+'|'+h.action.mode:h.action.type,v=x.records[k]??={attempts:0,executed:0,miss:0,blocked:0,interrupted:0,cost:0};
 x.rounds++;v.attempts++;v[h.outcome]++;v.cost+=cost;if(!validExperience(s))throw Error('Limite de experiência de treino')
}
