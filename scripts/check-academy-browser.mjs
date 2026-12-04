import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const base='http://127.0.0.1:8031',server=spawn(process.execPath,['scripts/serve.mjs'],{env:{...process.env,PORT:'8031'},stdio:'ignore'});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch(base+'/index.html')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
 const context=await browser.newContext({viewport:{width:1440,height:900}}),page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/index.html');
 const result=await page.evaluate(async()=>{
   const {fresh}=await import('/src/engine/creation.js');
   const {createPersistentCampaign,loadStory,playStory,processStory,commitPersistentTime,makeSave,getSnapshot,branchSave,restoreSave}=await import('/src/services/persistence.js');
   const draft=fresh();draft.id='browser-academy-test';draft.identity.first='Nico';draft.identity.last='Fieldcamp';draft.campaign.date='1991-07-31';draft.campaign.time='08:00';draft.context.houseMode='Preferência';draft.context.house='Corvinal';draft.campaign.location='Residência familiar';draft.context.scenario='Recebimento da carta';
   const c=await createPersistentCampaign(draft);if(!c.ok)throw Error(JSON.stringify(c));const id=c.value.id;
   let view=await loadStory(id),n=0;
   async function turn(choice){const tid='browser-turn-'+(++n);let r=await playStory(id,view.state.revision,tid,'',choice);if(!r.ok)throw Error(r.reason||'turn failed');while(r.pending){view=await loadStory(id);r=await processStory(id,view.state.revision,tid);if(!r.ok)throw Error(r.reason||'pending failed')}view=await loadStory(id)}
   await turn(null);await turn('schoolAccept');await turn('schoolWait');await turn('schoolTravel');await turn('schoolEnroll');if(view.state.academy.location!=='Hogwarts'||!view.state.academy.enrollment||view.story.location!=='Hogwarts')throw Error('ingresso não persistido');
   async function command(type,extra={}){const r=await commitPersistentTime(id,{id:'browser-cmd-'+(++n),campaignId:id,revision:view.state.revision,type,...extra});if(!r.ok)throw Error(r.reason);view=await loadStory(id)}
   await command('academyLoan',{book:'manual-charms-1'});await makeSave(id,view.state.revision,'before-study','Antes do estudo');await command('academyStudy',{unit:'charms-1',mode:'theory',minutes:60,method:'fieldcamp'});
   const state=await getSnapshot(id);if(!(state.state.academy.player.knowledge['charms-1'].theory>0))throw Error('aprendizado não persistido');
   const branch=await branchSave(id,'before-study','browser-academy-branch','Alternativa');
   await restoreSave(id,'before-study',view.state.revision,'browser-restore-1');view=await loadStory(id);if(view.state.academy.player.knowledge['charms-1'])throw Error('restauração inconsistente');
   return {id,house:view.state.academy.house,branch:!!branch,location:view.story.location,chapters:view.story.number};
 });
 assert.ok(result.branch);assert.equal(result.location,'Hogwarts');assert.ok(result.chapters>=5);console.log('ACADEMY_BROWSER_STORAGE '+JSON.stringify(result));
 await page.goto(base+'/story.html#'+result.id);
 await page.locator('button').filter({hasText:/^Hogwarts$/}).first().click({timeout:10000});
 await page.locator('[data-module="Hogwarts"]').waitFor({timeout:10000});
 assert.ok((await page.locator('[data-module="Hogwarts"]').innerText()).includes('Matriculado'));
 for(const name of ['Disciplinas','Aulas','Biblioteca','Avaliações','Casas','Clubes']){await page.locator('button').filter({hasText:new RegExp('^'+name+'$')}).first().click({timeout:10000});await page.locator('[data-module="'+name+'"]').waitFor({timeout:10000})}
 await page.setViewportSize({width:390,height:844});await page.reload();await page.locator('#story-app').waitFor();await page.waitForTimeout(200);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+4),'overflow horizontal no celular');
 assert.deepEqual(errors,[]);console.log('ACADEMY_BROWSER_UI OK: sete abas, recarga, viewport 390px, nenhum pageerror');
}finally{await browser?.close();server.kill()}
