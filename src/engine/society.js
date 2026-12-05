import {injuryEvidence} from './injuries.js';
import {npcDefinitions,originalProfiles,traitNames} from '../data/npc-profiles.js';
import {actors} from '../data/narrative.js';
import {definitions,activities} from '../data/development.js';
import {initDevelopment,validState,applyOperation,numericTotal,resources} from './development.js';
import {DAY,isTime,fromMinute,toMinute} from './calendar.js';
import {advanceChronicle,applyHistoricalReceipt,campaignEntityStatus} from './history.js';
const WEEK=7*DAY,PLAYER='player',MAX_NPCS=150,MAX_EDGES=2400;
const byId=new Map(npcDefinitions.map(x=>[x.id,x]));
const horizon=Math.max(...npcDefinitions.map(x=>x.end));
const copy=x=>JSON.parse(JSON.stringify(x)),clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const hash=s=>{let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const random=(s,k)=>hash(s.seed+':social:'+k)/4294967296;
const bounded=(x,a=0,b=100)=>Number.isFinite(x)&&x>=a&&x<=b;
const integer=(x,a=0,b=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=a&&x<=b;
const own=(o,k)=>Object.hasOwn(o,k);
const edgeKey=(a,b)=>a+'>'+b;
const actions=['reading','research','precision','coordination','integrated','reflection','communication','rest'];
const kinds=['encounter','conversation','help','debate','joke','provocation','cooperation','competition','apology','refusal'];
const dimensions=['familiarity','trust','respect','affinity','affection','gratitude','loyalty','distrust','resentment','rivalry','comfort'];
const dateEnd=toMinute('1995-09-01');
function definition(id){
 if(byId.has(id))return byId.get(id);
 const a=actors[id];if(!a)return null;const p=originalProfiles[id]??{activity:'reflection',method:'basic',value:'independence',traits:{}};
 return {id,reference:a.reference??null,name:a.name,role:a.role==='estudante'?'student':'visitor',birthYear:null,start:null,end:null,activity:p.activity,method:p.method,value:p.value,traits:{...Object.fromEntries(traitNames.map(k=>[k,50])),...p.traits},source:'perfil original ou referência de encontro; idade e trajetória não confirmadas'};
}
export function initSociety(campaignId,now,seed=campaignId,settings={}) {
 if(!isTime(now)||typeof campaignId!=='string')throw Error('Sociedade inicial inválida');
 return {version:1,campaignId,seed:String(seed).slice(0,200),start:now,cursor:now,next:nextWeek(now),settings:{speed:settings.speed??'Normal',difficulty:settings.difficulty??'Normal'},npcs:{},edges:{},observed:{},groups:{},invitation:null,invitationHistory:[],ticks:0,historicalActions:0}
}
function nextWeek(at){if(at>=horizon)return null;const earliest=Math.min(...npcDefinitions.map(d=>d.start));const next=Math.max(earliest+WEEK,at+WEEK);return next<=horizon?next:null}
function alive(d,h){return !d.reference||!h||!['dead','not-born'].includes(campaignEntityStatus(h,d.reference,h.cursor))}
function eligible(d,at,h){return d.start!==null&&at-WEEK>=d.start&&at<=d.end&&alive(d,h)}
function createNpc(s,d,at){
 if(Object.keys(s.npcs).length>=MAX_NPCS)throw Error('Limite de NPCs');
 const attributes=Object.fromEntries(definitions.map(({id})=>[id,1+Math.floor(random(s,d.id+':'+id)*3)+(d.role==='staff'?7:0)]));
 if(d.activity==='reading'||d.activity==='research')attributes.Inteligência+=2;
 const mechanical=initDevelopment({id:s.campaignId,character:{id:'npc-'+d.id,attributes,potential:{kind:'Comum',limit:null,exponentialGrowth:false},talents:[],affinities:[]},configuration:{progression:s.settings.speed,difficulty:s.settings.difficulty}});
 const n={id:d.id,created:at,last:at,level:d.start===null?'encounter':'weekly',traits:{...d.traits},development:mechanical,goal:{kind:d.activity,progress:0,target:360,completed:0},needs:{social:35,rest:15,curiosity:50},mood:0,emotion:{kind:'neutral',intensity:0,at},lastAction:'none',sessions:0,minutes:0,failures:0,memories:[],memoryCount:0,observed:null,knowledge:{},project:d.value==='invention'?{minutes:0,reviewed:0}:null};
 s.npcs[d.id]=n;return n
}
function ensure(s,id,at,h){const d=definition(id);if(!d||!alive(d,h))return null;return s.npcs[id]??createNpc(s,d,at)}
function remember(n,at,kind,other,text){n.memoryCount++;n.memories.push({id:n.memoryCount,at,kind,other,text});if(n.memories.length>48)n.memories.shift()}
function edge(s,a,b,at){
 const key=edgeKey(a,b);if(!own(s.edges,key)){if(Object.keys(s.edges).length>=MAX_EDGES)throw Error('Limite do grafo social');s.edges[key]={from:a,to:b,first:at,last:at,lastGain:null,count:0,shared:0,dimensions:Object.fromEntries(dimensions.map(k=>[k,0])),recent:[]}}return s.edges[key]
}
function experience(s,a,b,kind,at,result='success'){
 const e=edge(s,a,b,at),n=s.npcs[a],v=e.dimensions;
 // One meaningful relational gain per day; repeated small talk cannot farm trust.
 if(kind!=='cooperation'&&e.lastGain!==null&&at-e.lastGain<DAY)return false;
 if(kind==='cooperation'&&e.recent.some(r=>r.kind==='cooperation'&&at-r.at<DAY))return false;
 if(b===PLAYER&&kind!=='cooperation'&&e.recent.some(r=>r.kind===kind&&at-r.at<7*DAY))return false;
 if(kind==='apology'&&!e.recent.some(r=>r.kind==='provocation'))return false;
 e.last=at;e.lastGain=at;e.count++;if(kind==='cooperation')e.shared++;
 const inc=(k,x)=>v[k]=clamp(v[k]+x);
 inc('familiarity',kind==='encounter'?6:4);
 if(kind==='conversation'||kind==='joke'){inc('affinity',result==='success'?(n?.traits.sociability>=65?3:2):1);inc('comfort',result==='failure'?0:2)}
 if(kind==='help'&&result==='success'){inc('respect',2);inc('gratitude',3)}
 if(kind==='cooperation'){inc('trust',n?.traits.distrust>=70?3:5);inc('respect',4);inc('gratitude',1);inc('affinity',n?.traits.sociability>=65?4:3);inc('affection',n?.traits.empathy>=75?3:2);inc('comfort',3);if(e.shared>=5)inc('loyalty',1)}
 if(kind==='debate'||kind==='competition'){inc('rivalry',kind==='competition'?5:2);if(result==='success')inc('respect',3);else inc('resentment',1)}
 if(kind==='provocation'){inc('resentment',7);inc('distrust',4);inc('trust',-4);inc('comfort',-4)}
 if(kind==='apology'&&result==='success'){inc('resentment',-3);inc('distrust',-2)}
 e.recent.push({at,kind,result});if(e.recent.length>24)e.recent.shift();
 if(n){remember(n,at,kind,b,'Interação '+kind+' · '+result);n.emotion={kind:kind==='provocation'?'frustration':result==='success'?'satisfaction':'disappointment',intensity:kind==='provocation'?35:12,at};n.mood=clamp(n.mood+(kind==='provocation'?-8:2),-100,100)}
 return true
}
export function relationshipLabel(e){if(!e)return 'Desconhecido';const v=e.dimensions;if(v.resentment>=35)return 'Relação conflituosa';if(v.trust>=45&&v.affection>=18&&e.shared>=8&&e.last-e.first>=28*DAY)return 'Amizade próxima';if(v.trust>=25&&v.affinity>=15&&e.shared>=5&&e.last-e.first>=21*DAY)return 'Amizade';if(v.rivalry>=15)return 'Rivalidade';if(v.trust>=15)return 'Conhecido confiável';return e.count?'Conhecido':'Reconhecido'}
export function decisionCandidates(n,s,at){
 const t=n.traits,f=Math.max(...Object.values(n.development.fatigue)),goal=n.goal.kind;
 const scores=actions.filter(x=>x!=='rest').map(action=>({action,score:15+(action===goal?35:0)+(action==='reading'||action==='research'?t.curiosity*.35+t.discipline*.2+n.needs.curiosity*.12:action==='communication'?t.sociability*.45+n.needs.social*.25+n.mood*.1:action==='coordination'?t.courage*.3+t.competition*.2:t.persistence*.3)+random(s,n.id+':'+at+':'+action)*12-f*.4}));
 scores.push({action:'rest',score:20+f*.8+n.needs.rest*.5});
 if(f>=75||resources(n.development).available<.1&&goal==='precision')return [{action:'rest',score:100}];
 return scores.sort((a,b)=>b.score-a.score||a.action.localeCompare(b.action))
}
function execute(n,s,at,action,minutes=60){
 const rest=action==='rest',d=n.development,profile=definition(n.id);
 const cmd=rest?{type:'recovery',mode:'sleep',minutes:480}:{type:'training',activity:action,method:profile.method,intensity:'Moderada',minutes,challenge:1};
 const r=applyOperation(d,{...cmd,id:'npc-'+at+'-'+d.revision,campaignId:s.campaignId,revision:d.revision});
 if(!r.ok){n.failures++;return false}
 n.development=r.state;
 // The weekly cursor and monotonic revision supply idempotence; bound duplicate audit lists.
 n.development.operations=injuryEvidence(n.development);n.development.history=n.development.history.slice(-8);n.development.rankMilestones=n.development.rankMilestones.slice(-8);
 if(!rest){n.sessions++;n.minutes+=minutes;n.knowledge[action]=(n.knowledge[action]??0)+minutes;if(['reading','research'].includes(action))n.needs.curiosity=clamp(n.needs.curiosity-15);if(action===n.goal.kind){n.goal.progress+=minutes;if(n.goal.progress>=n.goal.target){n.goal.completed++;n.goal.progress-=n.goal.target;if(n.goal.completed%4===0){n.goal.kind=profile.activity==='reading'?'research':profile.activity;n.traits.persistence=clamp(n.traits.persistence+1)}}}if(n.project&&['research','integrated'].includes(action)){n.project.minutes+=minutes;n.project.reviewed=Math.floor(n.project.minutes/360)}}
 n.lastAction=action;n.last=at;return true
}
function term(at){const {month}=fromMinute(at);return month!==7&&month!==8}
function socialWeek(s,active,at){
 const candidates=active.filter(n=>definition(n.id).role==='student'&&n.needs.social>=35&&term(at)&&n.lastAction!=='rest');
 const used=new Set();for(const a of candidates){if(used.has(a.id))continue;const others=candidates.filter(b=>b.id!==a.id&&!used.has(b.id));if(!others.length)continue;
 const b=others[Math.floor(random(s,a.id+':partner:'+at)*others.length)];const v=a.traits.sociability+b.traits.sociability;const accept=random(s,a.id+':'+b.id+':'+at)<.35+v/400;if(!accept)continue;
 const kind=a.traits.competition>75&&b.traits.competition>75?'competition':'cooperation';
 const ac=copy(a),bc=copy(b);if(!execute(ac,s,at,'communication',30)||!execute(bc,s,at,'communication',30))continue;Object.assign(a,ac);Object.assign(b,bc);
 experience(s,a.id,b.id,kind,at);experience(s,b.id,a.id,kind,at);a.needs.social=clamp(a.needs.social-35);b.needs.social=clamp(b.needs.social-35);used.add(a.id);used.add(b.id);
 // A small study partnership requires repeated reciprocal cooperation.
 const e=s.edges[edgeKey(a.id,b.id)],reverse=s.edges[edgeKey(b.id,a.id)];if(e.shared>=5&&reverse.shared>=5){const ids=[a.id,b.id].sort(),key=ids.join('+');if(!s.groups[key])s.groups[key]={id:key,members:ids,created:at,kind:'study',sessions:0};s.groups[key].sessions++}
 }
}
function week(s,h,at){
 const active=[];
 for(const d of npcDefinitions){if(!eligible(d,at,h))continue;const n=ensure(s,d.id,at,h);if(!n)continue;active.push(n);n.level='weekly';n.needs.social=clamp(n.needs.social+10);n.needs.rest=clamp(n.needs.rest+10);n.needs.curiosity=clamp(n.needs.curiosity+8);n.emotion.intensity=Math.max(0,n.emotion.intensity-15);n.mood=Math.trunc(n.mood*.8);
 const action=decisionCandidates(n,s,at)[0].action;
 // One planned session within the preceding week; recovery consumes a separate 8h budget.
 const completed=execute(n,s,at,action);if(!completed||action!=='rest')execute(n,s,at,'rest');n.lastAction=completed?action:'rest';
 n.needs.rest=clamp(n.needs.rest-20);
 }
 socialWeek(s,active,at);
 for(const n of active)if(n.lastAction==='communication'){execute(n,s,at,'rest');n.lastAction='communication'}
 s.ticks++;
 // Legitimate low-stakes institutional decision, not a combat or political victory.
 const director=s.npcs.canon_dumbledore;
 if(at>=dateEnd&&active.includes(director)&&director.knowledge.research>=240&&!h.facts['school.review_authorized']&&h.facts['school.active']===true){
  h=applyHistoricalReceipt(h,{id:'npc-review-'+at,campaignId:s.campaignId,at,confirmed:true,origin:'npc-resolver',facts:{'school.review_authorized':true}});s.historicalActions++;
 }
 return h
}
export function advanceSociety(s,h,target,onWeek=null){
 if(!isTime(target)||target<s.cursor||h.cursor>s.cursor)throw Error('Relógio social incompatível');
 let count=0;while(s.next!==null&&s.next<=target){if(++count>600)throw Error('Limite de semanas sociais');const at=s.next;advanceChronicle(h,at);h=week(s,h,at);if(onWeek)onWeek(s,h,at);s.next=nextWeek(at)}
 advanceChronicle(h,target);s.cursor=target;if(s.invitation&&target>s.invitation.expires){closeInvitation(s,'expired',s.invitation.expires)}
 for(const n of Object.values(s.npcs)){const d=definition(n.id);if((d.end!==null&&target>d.end)||!alive(d,h))n.level='inactive'}
 return h
}
export function registerEncounters(s,h,ids,at,{migration=false}={}){
 if(at!==s.cursor)throw Error('Encontro fora do relógio');
 for(const id of new Set(ids)){const n=ensure(s,id,at,h);if(!n)continue;if(!s.observed[id]){s.observed[id]={first:at,last:at,interactions:0};edge(s,id,PLAYER,at);if(!migration)experience(s,id,PLAYER,'encounter',at);else remember(n,at,'encounter',PLAYER,'Contato recuperado do histórico narrativo, sem atribuir confiança.')}s.observed[id].last=at}
}
export function socialResponse(s,id,action,base){
 const n=s?.npcs[id];if(!n)return base;const e=s.edges[edgeKey(id,PLAYER)];
 if(action==='persuade'&&(n.mood<-30||(e?.dimensions.distrust??0)>20||n.traits.prudence>=75&&base!=='success'))return 'failure';
 if(action==='provocation'&&n.traits.pride>=75)return 'failure';
 if(action==='help'&&(e?.dimensions.resentment??0)>30)return 'failure';
 if(action==='apology'){if(!e?.recent.some(r=>r.kind==='provocation'))return 'partial';if(e.dimensions.resentment>40||e.dimensions.distrust>35)return 'failure';return e.dimensions.resentment>0?'success':'partial'}
 return base
}
export function recordInteraction(s,h,id,action,result,at){
 if(at!==s.cursor||!s.observed[id]||!definition(id)||!alive(definition(id),h))return false;
 const map={apology:'apology',talk:'conversation',question:'conversation',joke:'joke',help:'help',debate:'debate',provocation:'provocation',persuade:'conversation',pretend:'conversation'};
 const kind=map[action];if(!kind||!['success','partial','failure'].includes(result))return false;
 const accepted=experience(s,id,PLAYER,kind,at,result);
 if(accepted){s.observed[id].interactions++;s.observed[id].last=at;s.npcs[id].observed={at,kind,result};}
 return accepted
}
export function observedStudyPartners(s){if(!s)return [];return Object.entries(s.observed).map(([id])=>({id,name:definition(id)?.name,shared:s.edges[edgeKey(id,PLAYER)]?.shared??0})).filter(x=>x.shared>0)}
export function knownNpcProfiles(s){if(!s)return [];return Object.entries(s.observed).map(([id,o])=>{const d=definition(id),n=s.npcs[id],e=s.edges[edgeKey(id,PLAYER)];if(!d||!n)return null;return {id,name:d.name,role:d.role,first:o.first,last:o.last,interactions:o.interactions,relationship:relationshipLabel(e),lastInteraction:n.observed?{...n.observed}:null,experiences:(e?.recent??[]).map(x=>({...x})),source:'Impressão baseada em interações; sentimentos privados e atributos ocultos não são exibidos.'}}).filter(Boolean).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'))}
// A proposal is only made in a confirmed encounter, never by teleportation.
// The player decides explicitly; no romance or mind-reading is inferred.
export function offerStudy(s,h,ids,at,scene){
 if(at!==s.cursor||s.invitation||!isTime(at+120)||!Array.isArray(ids))return null;
 const candidates=ids.map(id=>s.npcs[id]).filter(n=>n&&s.observed[n.id]&&definition(n.id).role==='student'&&alive(definition(n.id),h)&&n.traits.curiosity>=65&&resources(n.development).health>0&&Math.max(...Object.values(n.development.fatigue))<65);
 const chosen=candidates.find(n=>!(s.invitationHistory??[]).some(x=>x.npc===n.id&&at-x.at<7*DAY)&&random(s,n.id+':invite:'+Math.floor(at/DAY))<.6);
 if(!chosen)return null;
 s.invitation={id:'study-'+chosen.id+'-'+at,npc:chosen.id,scene,at,expires:at+120};
 return {npc:chosen.id,name:definition(chosen.id).name,id:s.invitation.id}
}
function closeInvitation(s,status,at){
 const i=s.invitation;if(!i)return;
 s.invitationHistory??=[];s.invitationHistory.push({id:i.id,npc:i.npc,status,at});if(s.invitationHistory.length>64)s.invitationHistory.shift();s.invitation=null;
}
export function availableInvitation(s,scene,at){
 const i=s?.invitation;if(!i||i.scene!==scene||i.at>at||i.expires<at)return null;return {id:i.id,npc:i.npc,name:definition(i.npc).name}
}
export function declineInvitation(s,scene,at){
 if(!availableInvitation(s,scene,at))return false;closeInvitation(s,'declined',at);return true
}
export function prepareSharedStudy(s,h,scene,at,end){
 const i=availableInvitation(s,scene,at);
 if(!i||end!==at+60||!isTime(end)||end> s.invitation.expires||!alive(definition(i.npc),h)||s.cursor!==at)return null;
 const n=copy(s.npcs[i.npc]);if(!execute(n,s,end,'reading',60))return null;
 return {npc:i.npc,id:i.id,n}
}
export function finishSharedStudy(s,prepared,at){
 if(!s.invitation||s.invitation.id!==prepared.id||s.cursor!==at)return false;
 // A simultaneous weekly resolution must not overwrite a newer NPC revision.
 const current=s.npcs[prepared.npc];if(current.development.revision+1!==prepared.n.development.revision)return false;
 s.npcs[prepared.npc]=prepared.n;const n=s.npcs[prepared.npc];
 experience(s,n.id,PLAYER,'cooperation',at);
 s.observed[n.id].last=at;s.observed[n.id].interactions++;n.observed={at,kind:'cooperation',result:'success'};
 closeInvitation(s,'completed',at);return true
}
export function forkSociety(s,campaignId){s.campaignId=campaignId;for(const n of Object.values(s.npcs))n.development.campaignId=campaignId;return s}
export function validSociety(s,cid,at){
 try{
 if(s.version!==1||s.campaignId!==cid||!isTime(s.start)||s.start>at||s.cursor!==at||typeof s.seed!=='string'||s.seed.length>200||!(s.next===null||isTime(s.next)&&s.next>at&&s.next<=horizon)||!integer(s.ticks,0,600)||!integer(s.historicalActions,0,1)||!['Lenta','Normal','Rápida'].includes(s.settings.speed)||!['Fácil','Normal','Difícil','Hardcore'].includes(s.settings.difficulty))return false;
 const ids=Object.keys(s.npcs);if(ids.length>MAX_NPCS||Object.keys(s.edges).length>MAX_EDGES)return false;
 for(const id of ids){const n=s.npcs[id];if(!definition(id)||n.id!==id||!isTime(n.created)||n.created<s.start||n.created>at||!isTime(n.last)||n.last<n.created||n.last>at||!['weekly','encounter','inactive'].includes(n.level)||!traitNames.every(k=>bounded(n.traits[k]))||!validState(n.development)||n.development.campaignId!==cid||n.development.characterId!=='npc-'+id||!actions.includes(n.goal.kind)||!integer(n.goal.completed)||!bounded(n.goal.progress,0,360)||n.goal.target!==360||!['social','rest','curiosity'].every(k=>bounded(n.needs[k]))||!bounded(n.mood,-100,100)||!bounded(n.emotion.intensity)||!isTime(n.emotion.at)||n.emotion.at>at||!integer(n.sessions)||!integer(n.minutes)||!integer(n.failures)||!integer(n.memoryCount)||!Array.isArray(n.memories)||n.memories.length>48||n.memories.some(m=>!integer(m.id,1,n.memoryCount)||!isTime(m.at)||m.at>at||typeof m.text!=='string'||m.text.length>300)||Object.entries(n.knowledge).some(([k,v])=>!actions.includes(k)||!integer(v)))return false}
 for(const [key,e] of Object.entries(s.edges)){if(key!==edgeKey(e.from,e.to)||!ids.includes(e.from)||e.to!==PLAYER&&!ids.includes(e.to)||e.from===e.to||!isTime(e.first)||!isTime(e.last)||e.first<s.start||e.last<e.first||e.last>at||!(e.lastGain===null||isTime(e.lastGain)&&e.lastGain<=at)||!integer(e.count)||!integer(e.shared,0,e.count)||!dimensions.every(k=>bounded(e.dimensions[k]))||!Array.isArray(e.recent)||e.recent.length>24||e.recent.some(r=>!isTime(r.at)||r.at>at||!kinds.includes(r.kind)||!['success','partial','failure'].includes(r.result)))return false}
 for(const [id,o] of Object.entries(s.observed)){if(!ids.includes(id)||!s.edges[edgeKey(id,PLAYER)]||!isTime(o.first)||!isTime(o.last)||o.first<s.start||o.last<o.first||o.last>at||!integer(o.interactions))return false}
 if(s.invitation&&(!s.observed[s.invitation.npc]||typeof s.invitation.id!=='string'||typeof s.invitation.scene!=='string'||!isTime(s.invitation.at)||s.invitation.at>at||!isTime(s.invitation.expires)||s.invitation.expires<at||s.invitation.expires!==s.invitation.at+120))return false;
 if(s.invitationHistory!==undefined&&(!Array.isArray(s.invitationHistory)||s.invitationHistory.length>64||s.invitationHistory.some(i=>!ids.includes(i.npc)||typeof i.id!=='string'||!['expired','declined','completed'].includes(i.status)||!isTime(i.at)||i.at>at)))return false;
 for(const [key,g] of Object.entries(s.groups)){if(g.id!==key||g.kind!=='study'||!Array.isArray(g.members)||g.members.length!==2||new Set(g.members).size!==2||g.members.some(id=>!ids.includes(id))||key!==g.members.slice().sort().join('+')||!isTime(g.created)||g.created>at||!integer(g.sessions,1))return false}
 return true
 }catch{return false}
}
