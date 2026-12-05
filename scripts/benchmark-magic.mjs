import {fresh,createCampaign} from '../src/engine/creation.js';
import {initDevelopment} from '../src/engine/development.js';
import {initTime,applyTime} from '../src/engine/time.js';
import {addTime} from '../src/engine/calendar.js';
for(const years of [1,7,20,50,100]){
 const draft=fresh();draft.id='magic-bench';draft.identity.first='Nico';draft.identity.last='Fieldcamp';const c=createCampaign(draft).value;let d=initDevelopment(c),s=initTime(c,d),blocks=0;
 const start=performance.now(),heap=process.memoryUsage().heapUsed;
 const run=(type,extra={})=>{const r=applyTime(s,d,{type,id:'bench-'+s.revision,campaignId:c.id,revision:s.revision,...extra});if(!r.ok)throw Error(r.reason);s=r.state;d=r.development};
 run('routine',{routine:{id:'focus-week',name:'Concentração',minute:540,minutes:30,frequency:'weekly',weekdays:[1],magic:{kind:'skill',entity:'focus',mode:'practice'}}});
 run('routine',{routine:{id:'sleep-week',name:'Recuperação',kind:'sleep',minute:600,minutes:480,frequency:'weekly',weekdays:[1]}});
 run('start',{target:addTime(s.now,years,'years')});while(s.plan.status==='running'&&blocks++<5000)run('block',{limit:250});if(s.plan.status!=='done')throw Error(s.plan.reason);
 console.log('MAGIC_BENCH '+JSON.stringify({years,ms:+(performance.now()-start).toFixed(2),heapDelta:process.memoryUsage().heapUsed-heap,bytes:Buffer.byteLength(JSON.stringify([s.magic,s.magicNpcs])),sessions:s.magic.sessions,npcs:Object.keys(s.magicNpcs).length,blocks}));
}
