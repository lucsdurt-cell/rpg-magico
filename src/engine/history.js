import {getReference} from './lore.js';
import {historicalDefinitions,initialHistoryFacts} from '../data/historical-events.js';
import {isTime,fromMinute} from './calendar.js';
export const HISTORY_VERSION=1;
const defs=new Map(historicalDefinitions.map(d=>[d.id,d]));
const terminals=new Set(['completed','altered','prevented','expired','unverified-past']);
const successes=new Set(['completed','altered']);
const allowedStates=new Set(['scheduled','conditioned','awaiting-resolution',...terminals]);
const factKeys=new Set(historicalDefinitions.flatMap(d=>[...d.requires,...d.blocks,...d.effects,...d.alternatives.flat()]).concat(['pettigrew.captured','sirius.cleared','cedric.alive','dumbledore.alive','sirius.alive','fred.alive','lupin.alive','tonks.alive','dobby.alive','snape.alive','war.ended','war.damage','diary.destroyed']));
const reverse=new Map(),factIndex=new Map();
function index(m,k,id){if(!m.has(k))m.set(k,new Set());m.get(k).add(id)}
for(const d of historicalDefinitions){for(const k of d.dependencies)index(reverse,k,d.id);for(const k of [...d.requires,...d.blocks,...d.alternatives.flat()])index(factIndex,k,d.id)}
const copy=x=>JSON.parse(JSON.stringify(x));
const has=(o,k)=>Object.hasOwn(o,k);
const fail=m=>{throw Error(m)};
export function validateGraph(list=historicalDefinitions){
 const ids=new Map(),errors=[];
 for(const d of list){if(ids.has(d.id))errors.push('ID duplicado: '+d.id);ids.set(d.id,d);if(!isTime(d.earliest)||!isTime(d.latest)||d.earliest>d.latest)errors.push('Janela: '+d.id);if(new Set(d.dependencies).size!==d.dependencies.length||d.dependencies.includes(d.id))errors.push('Dependência duplicada/própria: '+d.id);if(d.requires.some(k=>d.blocks.includes(k)))errors.push('Condição contraditória: '+d.id)}
 const visiting=new Set(),done=new Set();function visit(id){if(visiting.has(id)){errors.push('Ciclo: '+id);return}if(done.has(id))return;visiting.add(id);for(const k of ids.get(id)?.dependencies||[]){if(!ids.has(k))errors.push('Referência inexistente: '+k);else{if(ids.get(k).earliest>ids.get(id).latest)errors.push('Datas incompatíveis: '+id);visit(k)}}visiting.delete(id);done.add(id)}for(const id of ids.keys())visit(id);return {ok:!errors.length,errors}
}
export function initChronicle(campaignId,start){
 if(typeof campaignId!=='string'||!isTime(start))fail('História inicial inválida');
 const facts=fromMinute(start).year>=1000?{...initialHistoryFacts}:{};
 return {version:HISTORY_VERSION,campaignId,start,cursor:start,facts,events:Object.fromEntries(historicalDefinitions.map(d=>[d.id,{status:d.latest<start?'unverified-past':'scheduled',next:d.latest<start?null:Math.max(start,d.earliest),at:null,reason:null}])),records:[],receipts:[],receiptLog:[],divergences:[]}
}
export function validChronicle(h,campaignId,now){
 try{if(!h||h.version!==HISTORY_VERSION||h.campaignId!==campaignId||!isTime(h.start)||!isTime(h.cursor)||h.start>h.cursor||h.cursor!==now||!h.facts||Object.keys(h.facts).some(k=>!factKeys.has(k)||typeof h.facts[k]!=='boolean')||!h.events||Object.keys(h.events).length!==defs.size||!Array.isArray(h.records)||h.records.length>defs.size*6||!Array.isArray(h.receipts)||h.receipts.length>2000||!Array.isArray(h.divergences)||h.divergences.length>defs.size||new Set(h.receipts).size!==h.receipts.length||h.receipts.some(x=>typeof x!=='string'||!x||x.length>128))return false;
 for(const d of historicalDefinitions){const e=h.events[d.id];if(!e||!allowedStates.has(e.status)||!(e.at===null||isTime(e.at)&&e.at>=h.start&&e.at<=now)||!(e.next===null||isTime(e.next)&&e.next>=now&&e.next<=d.latest+1)||terminals.has(e.status)&&e.next!==null||!terminals.has(e.status)&&e.next===null||!(e.reason===null||typeof e.reason==='string'&&e.reason.length<=160))return false}
 if(h.receiptLog!==undefined&&(!Array.isArray(h.receiptLog)||h.receiptLog.length!==h.receipts.length||h.receiptLog.some((r,i)=>!r||r.id!==h.receipts[i]||!isTime(r.at)||r.at<h.start||r.at>now||!['engine','institution','npc-resolver'].includes(r.origin)||!r.facts||Object.entries(r.facts).some(([k,v])=>!factKeys.has(k)||typeof v!=='boolean')||r.eventId!==null&&!defs.has(r.eventId))))return false;
 const ids=new Set();for(const r of h.records){if(!defs.has(r.eventId)||!allowedStates.has(r.status)||!isTime(r.at)||r.at<h.start||r.at>now||typeof r.id!=='string'||ids.has(r.id)||typeof r.reason!=='string'||r.reason.length>160)return false;ids.add(r.id)}
 for(const d of historicalDefinitions){const last=h.records.filter(r=>r.eventId===d.id).at(-1),e=h.events[d.id];if(last&&(last.status!==e.status||last.at!==e.at)||!last&&e.at!==null)return false}
 return h.divergences.every(x=>defs.has(x.eventId)&&['prevented','altered'].includes(x.status)&&isTime(x.at)&&x.at>=h.start&&x.at<=now&&h.records.some(r=>r.eventId===x.eventId&&r.at===x.at&&r.status===x.status))
 }catch{return false}
}
function transition(h,d,status,at,reason,next=null){
 const e=h.events[d.id];if(e.status===status&&e.next===next)return;
 e.status=status;e.at=at;e.reason=reason;e.next=next;
 const record={id:d.id+':'+h.records.length,eventId:d.id,status,at,reason};h.records.push(record);
 if(['prevented','altered'].includes(status))h.divergences.push({eventId:d.id,status,at,reason})
}
export function evaluateConditions(h,d){
 if(d.blocks.some(k=>h.facts[k]===true))return 'blocked';
 const deps=d.dependencies.map(k=>h.events[k].status);
 if(deps.some(x=>['prevented','expired'].includes(x)))return 'blocked';
 if(deps.some(x=>!successes.has(x)))return 'unknown';
 if(d.requires.some(k=>h.facts[k]===false)||d.alternatives.length&&d.alternatives.every(g=>g.some(k=>h.facts[k]===false)))return 'blocked';
 if(d.requires.some(k=>h.facts[k]!==true))return 'unknown';
 if(d.alternatives.length&&!d.alternatives.some(group=>group.every(k=>h.facts[k]===true)))return 'unknown';
 return 'ready'
}
export function nextHistoricalAt(h){if(!h)return Infinity;let at=Infinity;for(const e of Object.values(h.events))if(e.next!==null)at=Math.min(at,e.next);return at}
function setFacts(h,changes,affected){for(const [k,v] of Object.entries(changes)){if(!factKeys.has(k)||typeof v!=='boolean')fail('Fato histórico inválido: '+k);if(k.endsWith('.destroyed')&&h.facts[k]===true&&v===false)fail('Artefato destruído não pode ser recriado');if(k.endsWith('.alive')){const ref=getReference('character.'+k.slice(0,-6));if(!ref||ref.birth&&fromMinute(h.cursor).year<ref.birth.year)fail('Personagem ainda não nasceu');if(h.facts[k]===false&&v)fail('Falecimento confirmado não pode ser revertido');}if(h.facts[k]===v)continue;h.facts[k]=v;for(const id of factIndex.get(k)||[])affected.add(id)}}
function eligibleAt(h,d,at){return Math.max(at,d.earliest,...d.dependencies.map(k=>h.events[k].at===null?0:h.events[k].at+d.delay))}
function enqueueAffected(h,ids,at){for(const id of ids){const e=h.events[id],d=defs.get(id);if(terminals.has(e.status)||at>d.latest)continue;e.next=Math.min(d.latest+1,eligibleAt(h,d,at))}}
function complete(h,d,at,status='completed'){transition(h,d,status,at,status==='altered'?'Resultado alternativo confirmado':'Condições satisfeitas e resolução confirmada');const affected=new Set(reverse.get(d.id)||[]);setFacts(h,Object.fromEntries(d.effects.map(k=>[k,true])),affected);enqueueAffected(h,affected,at)}
// Mutates a private transaction copy only. Every scheduled item is evaluated in time order.
export function advanceChronicle(h,target){
 if(!isTime(target)||target<h.cursor)fail('Relógio histórico inválido');
 let work=0;
 while(nextHistoricalAt(h)<=target){
  if(++work>defs.size*20)fail('Limite de propagação; transação revertida');
  const at=nextHistoricalAt(h);
  const due=historicalDefinitions.filter(d=>h.events[d.id].next===at).sort((a,b)=>a.id.localeCompare(b.id));
  for(const d of due){const e=h.events[d.id];if(e.next!==at)continue;
   if(at>d.latest){transition(h,d,'expired',at,'Janela encerrada sem resolução comprovada');enqueueAffected(h,reverse.get(d.id)||[],at);continue}
   const readyAt=eligibleAt(h,d,at);if(readyAt>at){e.next=Math.min(d.latest+1,readyAt);continue}
   const cond=evaluateConditions(h,d);
   if(cond==='blocked'){transition(h,d,'prevented',at,'Uma condição impeditiva ou dependência inviável foi confirmada');enqueueAffected(h,reverse.get(d.id)||[],at)}
   else if(cond==='ready'&&d.automatic)complete(h,d,at);
   else transition(h,d,cond==='ready'?'awaiting-resolution':'conditioned',at,cond==='ready'?'Aguarda resolução por sistema autorizado':'Condições ainda não confirmadas',d.latest+1)
  }
 }
 h.cursor=target;return h
}
// Internal integration contract: only trusted mechanical resolvers may call this.
// No free-text action, user command or UI exposes this function as a resolution.
export function applyHistoricalReceipt(original,receipt){
 const h=copy(original),at=h.cursor;
 if(!validChronicle(h,h.campaignId,at)||!receipt||receipt.campaignId!==h.campaignId||typeof receipt.id!=='string'||!receipt.id||receipt.id.length>128||receipt.at!==at||receipt.confirmed!==true||!['engine','institution','npc-resolver'].includes(receipt.origin))fail('Recibo histórico inválido');
 if(h.receipts.includes(receipt.id))return h;
 if(h.receipts.length>=2000)fail('Limite de recibos históricos');
 const affected=new Set();setFacts(h,receipt.facts??{},affected);
 if(receipt.eventId){const d=defs.get(receipt.eventId);if(!d||terminals.has(h.events[d.id].status)||at<eligibleAt(h,d,at)||at>d.latest||evaluateConditions(h,d)!=='ready'||!['completed','altered'].includes(receipt.outcome))fail('Resolução incompatível');complete(h,d,at,receipt.outcome)}
 h.receipts.push(receipt.id);if(!h.receiptLog)h.receiptLog=[];h.receiptLog.push({id:receipt.id,at,origin:receipt.origin,facts:copy(receipt.facts??{}),eventId:receipt.eventId??null,outcome:receipt.eventId?receipt.outcome:null});enqueueAffected(h,affected,at);advanceChronicle(h,at);if(!validChronicle(h,h.campaignId,at))fail('Estado histórico inválido');return h
}
export function publicTimeline(h,{from=0,to=h?.cursor??0,category='',limit=100}={}){
 if(!h)return [];
 return h.records.filter(r=>successes.has(r.status)&&r.at>=from&&r.at<=to&&defs.get(r.eventId).visibility==='public'&&(!category||defs.get(r.eventId).category===category)).sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id)).slice(-Math.max(1,Math.min(200,limit))).map(r=>{const d=defs.get(r.eventId);return {id:r.id,at:r.at,title:d.name,category:d.category,summary:d.automatic?d.summary:'Acontecimento confirmado por resolução da campanha.',status:r.status}})
}
export function compareHistory(h){return historicalDefinitions.map(d=>({name:d.name,reference:d.reference,from:d.from,to:d.to,status:h?.events[d.id]?.status??'not-initialized',reason:h?.events[d.id]?.reason??null,dependencies:d.dependencies.map(k=>defs.get(k).name)}))}
export function historyInventory(){return {definitions:defs.size,reference:historicalDefinitions.filter(d=>d.reference).length,automatic:historicalDefinitions.filter(d=>d.automatic).length,dependencies:historicalDefinitions.reduce((n,d)=>n+d.dependencies.length,0),conditions:historicalDefinitions.reduce((n,d)=>n+d.requires.length+d.blocks.length+d.alternatives.flat().length,0),effects:historicalDefinitions.reduce((n,d)=>n+d.effects.length,0),original:historicalDefinitions.filter(d=>!d.reference).length}}

// Canonical death dates never transition campaign life state.
export function campaignEntityStatus(h,id,at=h.cursor){
 const e=getReference(id);if(!e||!isTime(at)||at!==h.cursor)return 'unknown';
 const key=id.split('.')[1];
 if(e.kind==='character'){
  if(e.birth&&fromMinute(at).year<e.birth.year)return 'not-born';
  const fact=h.facts[key+'.alive'];return fact===true?'alive':fact===false?'dead':'unknown'
 }
 if(e.kind==='artifact'){const fact=h.facts[key+'.destroyed'];return fact===true?'destroyed':fact===false?'exists':'unknown'}
 return 'unknown'
}
