// Original game rules. No diagnosis of real-world illness.
const specs=Object.freeze({
 physical:Object.freeze({name:'Lesão leve por esforço físico',recovery:180,attributes:['Agilidade','Constituição'],penalty:.15}),
 magical:Object.freeze({name:'Sobrecarga mágica',recovery:240,attributes:['Controle','Poder'],penalty:.15})
});
export function validInjuries(s){try{
 const list=s.injuries;if(list===undefined)return true;
 return Array.isArray(list)&&list.length<=2&&new Set(list.map(x=>x.kind)).size===list.length&&list.every(x=>Object.hasOwn(specs,x.kind)&&Number.isSafeInteger(x.remaining)&&x.remaining>0&&x.remaining<=specs[x.kind].recovery&&typeof x.operation==='string'&&x.operation.length>0&&x.operation.length<=160&&Number.isSafeInteger(x.revision)&&x.revision>=1&&x.revision<=s.revision&&s.operations.includes(x.operation));
 }catch{return false}}
export function injuryFactor(s,k){return (s.injuries??[]).reduce((n,x)=>n*(specs[x.kind]?.attributes.includes(k)?1-specs[x.kind].penalty*x.remaining/specs[x.kind].recovery:1),1)}
export function injuryReason(s,category){if(s.health<=0)return 'Personagem incapacitado; recuperação necessária';if((s.injuries??[]).some(x=>x.kind===category))return 'Recupere a lesão antes de repetir este tipo de esforço';return null}
export function registerOverload(s,before,operation,healthMax){
 const created=[];
 for(const [kind,p] of Object.entries(specs)){
  if(before[kind]>=95||s.fatigue[kind]<95||(s.injuries??[]).some(x=>x.kind===kind))continue;
  (s.injuries??=[]).push({kind,remaining:p.recovery,operation,revision:s.revision+1});
  const damage=Math.min(Math.max(0,s.health-1),healthMax*.02);
  s.health-=damage;created.push({kind,damage});
 }return created
}
export function recoverInjuries(s,minutes,mode){
 if(!s.injuries||mode==='review')return [];
 const healed=[];for(const x of s.injuries){x.remaining=Math.max(0,x.remaining-Math.floor(minutes*(mode==='sleep'?1.5:1)));if(!x.remaining)healed.push(x.kind)}
 s.injuries=s.injuries.filter(x=>x.remaining>0);return healed
}
export function injuryView(s){return (s.injuries??[]).map(x=>({kind:x.kind,name:specs[x.kind].name,remaining:x.remaining,total:specs[x.kind].recovery}))}

// NPC simulation retains only active injury evidence when compacting operations.
export function injuryEvidence(s){return [...new Set((s.injuries??[]).map(x=>x.operation))]}
