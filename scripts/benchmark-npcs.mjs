import {initSociety,advanceSociety,validSociety} from '../src/engine/society.js';
import {initChronicle} from '../src/engine/history.js';
import {toMinute} from '../src/engine/calendar.js';
const start=toMinute('1991-09-01');
for(const [label,date] of [['1 mês','1991-10-01'],['1 ano','1992-09-01'],['7 anos','1998-09-01'],['100 anos','2091-09-01']]){
 const s=initSociety('bench',start,'seed'),h=initChronicle('bench',start),begin=performance.now(),before=process.memoryUsage().heapUsed;
 const world=advanceSociety(s,h,toMinute(date)),ms=performance.now()-begin,heapDelta=process.memoryUsage().heapUsed-before;
 if(!validSociety(s,'bench',s.cursor)||world.cursor!==s.cursor)throw Error('Benchmark inválido');
 const npcs=Object.values(s.npcs);
 console.log('NPC_BENCH '+JSON.stringify({label,ms:Number(ms.toFixed(2)),heapDelta,bytes:Buffer.byteLength(JSON.stringify(s),'utf8'),npcs:npcs.length,edges:Object.keys(s.edges).length,groups:Object.keys(s.groups).length,ticks:s.ticks,sessions:npcs.reduce((sum,n)=>sum+n.sessions,0),historicalActions:s.historicalActions,hermioneMinutes:s.npcs.canon_hermione?.minutes??0,harryCoordination:s.npcs.canon_harry?.knowledge.coordination??0}));
}
