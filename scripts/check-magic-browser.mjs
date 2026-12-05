import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const base='http://127.0.0.1:8033',server=spawn(process.execPath,['scripts/serve.mjs'],{env:{...process.env,PORT:'8033'},stdio:'ignore'});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch(base+'/index.html')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/index.html');
 const result=await page.evaluate(async()=>{
  const {fresh}=await import('/src/engine/creation.js');const {createPersistentCampaign,loadStory,commitPersistentTime,getSnapshot,makeSave,branchSave,playStory}=await import('/src/services/persistence.js');
  const draft=fresh();draft.id='browser-magic-1';draft.identity.first='Nico';draft.identity.last='Fieldcamp';draft.campaign.date='1991-09-02';draft.campaign.time='07:00';draft.campaign.location='Hogwarts';draft.context.scenario='Durante o ano letivo';draft.context.wand='Adquirida';draft.context.wood='Azevinho';draft.context.core='Pena de fênix';
  const c=await createPersistentCampaign(draft);if(!c.ok)throw Error(JSON.stringify(c));const id=c.value.id;let v=await loadStory(id),n=0;
  const command=async(type,extra={})=>{const r=await commitPersistentTime(id,{type,id:'magic-browser-'+(++n),revision:v.state.revision,campaignId:id,...extra});if(!r.ok)throw Error(r.reason);v=await loadStory(id)};
  await command('academyEnroll');await command('academyLoan',{book:'manual-charms-1'});
  for(let i=0;i<20&&(v.state.academy.player.knowledge['charms-1']?.theory??0)<70;i++){await command('academyStudy',{unit:'charms-1',mode:'theory',minutes:120,method:'fieldcamp'});await command('perform',{activity:'rest',minutes:120})}
  if(v.state.academy.player.knowledge['charms-1'].theory<70)throw Error('fundamentos insuficientes');
  await command('magicDiscover',{entity:'spell.lumos'});let opening=await playStory(id,v.state.revision,'magic-opening','');if(!opening.ok)throw Error(opening.reason);v=await loadStory(id);let learned=await playStory(id,v.state.revision,'magic-study','Estudar Lumos');if(!learned.ok||!learned.chapter?.paragraphs.some(t=>t.includes('teoria específica')))throw Error(learned.reason||'narrativa não integrou estudo');v=await loadStory(id);await command('magicNote',{kind:'hypothesis',text:'Ideia ainda não confirmada'});await command('magicFavorite',{entity:'spell.lumos'});await command('magicInterest',{entity:'charms'});await command('magicInterest',{entity:'potions'});
  const snap=await getSnapshot(id);if(snap.state.magic.spells['spell.lumos'].theory<=0||Object.keys(snap.state.magic.spells['spell.lumos'].modes).length)throw Error('separação teoria/prática');await makeSave(id,v.state.revision,'magic-point','Grimório inicial');await branchSave(id,'magic-point','magic-browser-branch','Alternativa');
  return {id,theory:snap.state.magic.spells['spell.lumos'].theory,units:snap.state.academy.player.knowledge['charms-1'].theory};
 });
 await page.goto(base+'/story.html#'+result.id);
 for(const name of ['Especializações','Habilidades','Técnicas','Treinamentos','Grimório']){await page.getByRole('button',{name,exact:true}).first().click({timeout:10000});await page.locator('[data-module="'+name+'"]').waitFor({timeout:10000})}
 assert.ok((await page.locator('[data-module="Grimório"]').innerText()).includes('Lumos'));assert.ok((await page.locator('[data-module="Grimório"]').innerText()).includes('Ideia ainda não confirmada'));
 await page.getByRole('searchbox',{name:'Buscar feitiços'}).fill('inexistente');assert.ok((await page.locator('[data-module="Grimório"]').innerText()).includes('Nenhum registro corresponde'));
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+4));assert.deepEqual(errors,[]);console.log('MAGIC_BROWSER OK '+JSON.stringify(result));
 await page.setViewportSize({width:1440,height:900});await page.getByRole('button',{name:'Duelos',exact:true}).first().click();await page.locator('[data-module="Duelos"]').waitFor();await page.getByRole('button',{name:'Iniciar treino registrado',exact:true}).click();await page.getByRole('button',{name:'Defender',exact:true}).waitFor();await page.getByRole('button',{name:'Defender',exact:true}).click();await page.getByRole('heading',{name:'Rodada 2',exact:true}).waitFor();await page.reload();await page.getByRole('button',{name:'Duelos',exact:true}).first().click();await page.getByRole('heading',{name:'Rodada 2',exact:true}).waitFor();await page.getByRole('button',{name:'Encerrar treino',exact:true}).click();await page.getByRole('heading',{name:'Treino encerrado',exact:true}).waitFor();assert.deepEqual(errors,[]);console.log('PERSISTENT_DUEL_BROWSER OK');
}finally{await browser?.close();server.kill()}
