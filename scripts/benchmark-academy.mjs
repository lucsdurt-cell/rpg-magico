import {fresh,createCampaign} from '../src/engine/creation.js';
import {initDevelopment} from '../src/engine/development.js';
import {initTime,applyTime} from '../src/engine/time.js';
import {toMinute} from '../src/engine/calendar.js';
for(const [label,date,auto] of [['1 ano sem protagonista','1992-07-02',false],['1 ano com aulas autorizadas','1992-07-02',true],['7 anos sem presença automática','1998-09-02',false]]){
 const draft=fresh();draft.id='bench-academy';draft.identity.first='Nico';draft.identity.last='Fieldcamp';draft.campaign.date='1991-09-02';draft.campaign.time='07:00';draft.campaign.location='Hogwarts';draft.campaign.mode='Sandbox';draft.context.scenario='Durante o ano letivo';draft.context.school='Hogwarts';draft.context.houseMode='Definida';draft.context.house='Corvinal';
 const created=createCampaign(draft);if(!created.ok)throw Error(JSON.stringify(created.errors));const c=created.value;let d=initDevelopment(c),s=initTime(c,d);
 const begin=performance.now(),heapBefore=process.memoryUsage().heapUsed;let count=0;
 function command(type,extra={}){const r=applyTime(s,d,{type,id:'bench-'+s.revision,campaignId:c.id,revision:s.revision,...extra});if(!r.ok)throw Error(r.reason);s=r.state;d=r.development}
 command('academyEnroll');if(auto)command('academyAuto',{enabled:true});command('start',{target:toMinute(date)});while(s.plan.status==='running'&&++count<2000)command('block',{limit:100});if(s.plan.status!=='done')throw Error('Benchmark interrompido: '+s.plan.reason);
 const a=s.academy,npcs=Object.values(a.students),attendance=Object.values(a.player.attendance);
 console.log('ACADEMY_BENCH '+JSON.stringify({label,ms:+(performance.now()-begin).toFixed(2),heapDelta:process.memoryUsage().heapUsed-heapBefore,bytes:Buffer.byteLength(JSON.stringify(a),'utf8'),npcStudents:npcs.length,npcSessions:npcs.reduce((n,l)=>n+l.sessions,0),playerSessions:a.player.sessions,present:attendance.reduce((n,l)=>n+l.present,0),missed:attendance.reduce((n,l)=>n+l.missed,0),exams:a.player.exams.length,cups:Object.values(a.years).filter(y=>y.cup).length,blocks:count}));
}
