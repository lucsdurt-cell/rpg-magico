import {isTime} from './calendar.js';
const str=(v,n=1000)=>typeof v==='string'&&v.length<=n;
const keys=['wood','core','length','flexibility','history'];
const states=['equipped','carried','stored'];
const actions=['registered','equip','unequip','store','retrieve'];
const loc=s=>s.story?.location??s.academy?.location??null;
export function initInventory(c,at){
 const w=c.character.equipment?.wand;
 return {version:1,campaignId:c.id,characterId:c.character.id,created:at,wand:w?{id:'initial-wand',definition:Object.fromEntries(keys.map(k=>[k,w[k]??''])),owner:c.character.id,holder:c.character.id,location:null,status:'equipped',condition:'unknown',allegiance:'unknown',uses:0,minutes:0,lastUse:null,history:[{at,action:'registered'}]}:null}
}
export function validInventory(s){try{
 const i=s.inventory;if(i===undefined)return true;
 if(i.version!==1||i.campaignId!==s.campaignId||i.characterId!==s.characterId||!isTime(i.created)||i.created<s.start||i.created>s.now)return false;
 const w=i.wand;if(!w)return w===null&&!s.magic?.wand;
 return s.magic?.wand===true&&w.id==='initial-wand'&&keys.every(k=>str(w.definition[k],k==='history'?10000:1000))&&w.owner===s.characterId&&states.includes(w.status)&&(w.status==='stored'?w.holder===null&&typeof w.location==='string'&&w.location.length>0&&str(w.location):w.holder===s.characterId&&w.location===null)&&w.condition==='unknown'&&w.allegiance==='unknown'&&Number.isSafeInteger(w.uses)&&w.uses>=0&&Number.isSafeInteger(w.minutes)&&w.minutes>=w.uses&&(w.uses===0?w.lastUse===null:isTime(w.lastUse)&&w.lastUse>=i.created&&w.lastUse<=s.now)&&Array.isArray(w.history)&&w.history.length>=1&&w.history.length<=100&&w.history.every((h,j)=>isTime(h.at)&&h.at>=i.created&&h.at<=s.now&&actions.includes(h.action)&&(j===0||h.at>=w.history[j-1].at))&&!(w.status!=='equipped'&&s.magic?.light!=null)
 }catch{return false}}
export function inventoryMatchesCampaign(s,c){
 if(!s.inventory)return true;
 const w=c.character.equipment?.wand,record=s.inventory.wand;
 return !!w===!!record&&(!w||keys.every(k=>record.definition[k]===(w[k]??'')))
}
// magic.wand remains the original creation flag; live access is independent.
export function wandEquipped(s){if(s.inventory&&s.inventory.characterId===s.magic?.characterId)return s.inventory.wand?.status==='equipped';return !!s.magic?.wand}
export function inventoryReason(s,type){
 const w=s.inventory?.wand;if(!w)return 'Nenhuma varinha individual registrada';
 if(type==='inventoryEquip')return w.status==='carried'?null:'A varinha precisa estar carregada';
 if(type==='inventoryUnequip')return w.status==='equipped'?null:'A varinha não está equipada';
 if(type==='inventoryStore')return w.status==='carried'&&loc(s)?null:'Desequipe a varinha e esteja em um local registrado';
 if(type==='inventoryRetrieve')return w.status==='stored'&&w.location===loc(s)?null:'A varinha não está guardada neste local';
 return 'Comando de inventário não suportado'
}
export function inventoryControl(s,cmd){
 if(cmd.entity!=='initial-wand')throw Error('Item inexistente');
 const reason=inventoryReason(s,cmd.type);if(reason)throw Error(reason);
 const w=s.inventory.wand;
 const action={inventoryEquip:'equip',inventoryUnequip:'unequip',inventoryStore:'store',inventoryRetrieve:'retrieve'}[cmd.type];
 w.status={equip:'equipped',unequip:'carried',store:'stored',retrieve:'carried'}[action];w.holder=w.status==='stored'?null:s.characterId;w.location=w.status==='stored'?loc(s):null;
 w.history.push({at:s.now,action});if(w.history.length>100)w.history.shift();
 if(w.status!=='equipped'&&s.magic.light)s.magic.light=null;
}
export function recordWandUse(s,minutes,at){
 const w=s.inventory?.wand;if(!w||!wandEquipped(s)||!Number.isSafeInteger(minutes)||minutes<1||!isTime(at)||s.inventory.characterId!==s.magic?.characterId)return;
 if(!Number.isSafeInteger(w.minutes+minutes)||!Number.isSafeInteger(w.uses+1))throw Error('Limite de histórico de uso');
 w.uses++;w.minutes+=minutes;w.lastUse=at;
}
export function wandFamiliarity(w){return w?Math.round(100*w.minutes/(w.minutes+600)):0}
export function forkInventory(s,cid,ch){if(!s.inventory)return;s.inventory.campaignId=cid;s.inventory.characterId=ch;const w=s.inventory.wand;if(w){w.owner=ch;if(w.holder!==null)w.holder=ch}}
