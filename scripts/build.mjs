import {cp,mkdir,rm,writeFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist');
for(const file of ['index.html','creation.html','creation-108.html','creation-109.html','creation-110.html','development.html','time.html','saves.html','story.html','lore.html','legacy.html','engine.js','src','public'])await cp(file,'dist/'+file,{recursive:true,filter:p=>!p.endsWith('.ts')});
await writeFile('dist/.nojekyll','');console.log('Build estático em dist/');