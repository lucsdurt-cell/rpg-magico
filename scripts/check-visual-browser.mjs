import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const base='http://127.0.0.1:8032',server=spawn(process.execPath,['scripts/serve.mjs'],{env:{...process.env,PORT:'8032'},stdio:'ignore'});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch(base+'/index.html')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/index.html');
 await page.evaluate(async()=>{const {fresh}=await import('/src/engine/creation.js');const {writeDraft}=await import('/src/services/campaigns.js');const d=fresh();d.id='browser-visual';d.identity.first='Nico';d.identity.last='Fieldcamp';d.step=2;writeDraft(localStorage,d)});
 await page.goto(base+'/creation-110.html');await page.locator('.visual-preview').waitFor();
 assert.equal(await page.locator('.visual-preview').getAttribute('data-art-revision'),'110');assert.equal(await page.locator('.visual-preview').evaluate(n=>n.width),64);assert.equal(await page.locator('.visual-preview').getAttribute('data-sprite-loaded'),'true');assert.ok(await page.evaluate(()=>[0,1,2].every(i=>performance.getEntriesByType('resource').some(r=>r.name.includes('portraits-109/row-'+i+'.webp')))));assert.equal(await page.locator('[data-art-revision="110"]').count()>0,true);
 assert.ok(await page.evaluate(()=>performance.getEntriesByType('resource').some(r=>r.name.includes('portrait-art-110.js'))));
 const art=await page.evaluate(async()=>{const {drawPortrait}=await import('/src/components/ui/portrait-art-110.js');const {presetVisual,options}=await import('/src/engine/portraits.js');const sheet=document.createElement('canvas');sheet.width=128;sheet.height=128;const c=sheet.getContext('2d');for(const [i,model] of ['Menino','Menina','Jovem bruxo','Jovem bruxa'].entries()){const cv=document.createElement('canvas');drawPortrait(cv,presetVisual(model));c.drawImage(cv,(i%2)*64,Math.floor(i/2)*64)}return sheet.toDataURL('image/jpeg',.76).split(',')[1]});console.log('PORTRAIT_ART '+art);
 assert.equal(Math.round((await page.locator('.visual-preview').boundingBox()).width),96);assert.equal(Math.round((await page.locator('.visual-models .visual-thumb').first().boundingBox()).width),48);assert.equal(await page.locator('.visual-models button').count(),9);assert.equal(await page.locator('.visual-variations button').count(),6);
 const before=await page.locator('.visual-preview').evaluate(n=>n.toDataURL());
 await page.locator('[data-sprite-id="m05"]').click();assert.equal(await page.locator('.visual-preview').getAttribute('data-sprite'),'m05');const original=await page.locator('.visual-preview').evaluate(n=>n.toDataURL());await page.locator('#visual-hairColor').selectOption('Negro');assert.notEqual(await page.locator('.visual-preview').evaluate(n=>n.toDataURL()),original);await page.locator('#visual-eyes').selectOption('Vermelhos');const after=await page.locator('.visual-preview').evaluate(n=>n.toDataURL());assert.notEqual(before,after);
 await page.getByRole('button',{name:'Aplicar ao personagem',exact:true}).click();await page.locator('.visual-preview').waitFor();
 await page.reload();await page.locator('.visual-preview').waitFor();assert.equal(await page.locator('.visual-preview').getAttribute('data-sprite'),'m05');assert.equal(await page.locator('#visual-eyes').inputValue(),'Vermelhos');
 const id=await page.evaluate(async()=>{const {readDraft}=await import('/src/services/campaigns.js');const {createPersistentCampaign}=await import('/src/services/persistence.js');const d=readDraft(localStorage);if(d.appearance.visual.hair!=='Longo')throw Error('receita não persistida');const r=await createPersistentCampaign(d);if(!r.ok)throw Error(JSON.stringify(r.errors));return r.value.id});
 await page.setViewportSize({width:390,height:844});await page.reload();await page.locator('.visual-preview').waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+4),'overflow visual no celular');
 await page.setViewportSize({width:1440,height:900});await page.goto(base+'/story.html#'+id);await page.locator('.campaign-photo.pixel-portrait').waitFor();assert.equal(Math.round((await page.locator('.campaign-photo.pixel-portrait').boundingBox()).width),44);assert.equal(await page.locator('.campaign-photo.pixel-portrait').getAttribute('data-art-revision'),'110');await page.getByRole('button',{name:'Ficha',exact:true}).first().click();await page.locator('.module-portrait.pixel-portrait').waitFor();assert.equal(Math.round((await page.locator('.module-portrait.pixel-portrait').boundingBox()).width),56);assert.equal(await page.locator('.module-portrait.pixel-portrait').getAttribute('data-art-revision'),'110');
 assert.deepEqual(errors,[]);console.log('VISUAL_BROWSER OK: arte 110 carregada por nome inédito e canvas 64px; 9 sprites, 6 variantes, paletas e sprites, rascunho recarregado, campanha IndexedDB, ficha, cabeçalho e 390px');
}finally{await browser?.close();server.kill()}
