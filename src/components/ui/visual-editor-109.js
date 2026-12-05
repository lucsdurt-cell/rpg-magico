import {spriteModels,spriteFor,spritePreset,artRecipe,randomSpriteVisual} from '../../engine/sprite-models-109.js';
import {el,button,field,select,toggle} from './elements-109.js';
import {options,palettes,presetVisual,randomVisual,validVisual,appearanceFields,visualFromAppearance} from '../../engine/portraits.js';
import {pixelPortrait,drawPortrait} from './portrait-art-109.js';
const labels={face:'Formato do rosto',hair:'Estilo de cabelo',hairColor:'Cor do cabelo',skin:'Tom de pele',eyes:'Cor dos olhos',eyeShape:'Formato dos olhos',brow:'Sobrancelhas',nose:'Nariz',mouth:'Boca',glasses:'Óculos',marks:'Marcas',beard:'Barba',outfit:'Vestimenta',house:'Cores da casa',background:'Cenário',ribbon:'Laço'};
const KEY='rpg-magico-visual-model-v1';
export function visualEditor(draft,{save,rerender,age}){
 let v=artRecipe(visualFromAppearance(draft.appearance,draft.campaign.seed||draft.id,age??11)),preserve=false,keepModel=true,counter=0;
 const root=el('section',{class:'visual-studio','aria-label':'Editor visual procedural'});
 const canvas=pixelPortrait(v,'Prévia do personagem','visual-preview');
 const feedback=el('p',{class:'muted visual-status',role:'status'},draft.appearance.portrait?'Imagem importada tem prioridade até aplicar o modelo.':draft.appearance.visual?'Modelo visual salvo no rascunho.':'Personalize e aplique o modelo ao personagem.');
 const seed=el('input',{id:'visual-seed',type:'text',maxlength:100,value:v.seed});
 const controls=new Map(),swatches=new Map(),modelButtons=new Map(),variations=el('div',{class:'visual-variations'});
 const summary=el('p',{class:'muted'});
 function refresh(){
  drawPortrait(canvas,v);seed.value=v.seed;
  for(const [key,input] of controls)input.value=String(v[key]);
  for(const [key,list] of swatches)for(const [value,b] of list)b.setAttribute('aria-pressed',String(v[key]===value));
  for(const [key,b] of modelButtons)b.setAttribute('aria-pressed',String(spriteFor(v).id===key));
  summary.textContent=spriteFor(v).label+' · '+v.hairColor+' · '+v.eyes;
 }
 const changed=(k,val)=>{if(k==='glasses'&&spriteFor(v).index===6){feedback.textContent='Os óculos do modelo idoso fazem parte do sprite.';refresh();return}v={...v,[k]:val};refresh();feedback.textContent='Prévia alterada. Aplique para salvar no personagem.'};
 function setting(k){
  const input=select(options[k].map(x=>[x,x]),v[k],x=>changed(k,x));input.id='visual-'+k;controls.set(k,input);
  return field(labels[k],input)
 }
 function palette(k){
  const list=new Map();swatches.set(k,list);
  const row=el('div',{class:'visual-swatches',role:'group','aria-label':labels[k]});
  options[k].forEach((x,i)=>{const b=button('',()=>changed(k,x),{class:'visual-swatch',title:x,'aria-label':x,'aria-pressed':v[k]===x,style:'--swatch:'+palettes[k][i]});list.set(x,b);row.append(b)});
  return el('div',{},el('label',{},labels[k]),row,setting(k))
 }
 function group(title,...items){return el('section',{class:'visual-panel'},el('h3',{},title),el('div',{class:'visual-fields'},items))}
 function generate(){
  v=randomSpriteVisual(seed.value.trim()||v.seed,v,keepModel,preserve);refresh();feedback.textContent='Aparência gerada pela seed. Aplique para confirmar.';
 }
 function alternatives(){
  const origin={...v};variations.replaceChildren();
  for(let i=1;i<=6;i++){
   const w=randomSpriteVisual(origin.seed.slice(0,85)+'-v'+(++counter)+'-'+i,origin,true,true);
   const b=button([pixelPortrait(w,'Variação '+i,'visual-thumb'),el('small',{},'Variação '+i)],()=>{v=w;refresh();feedback.textContent='Variação selecionada.'},{class:'visual-option','aria-label':'Escolher variação '+i});variations.append(b)
  }
 }
 function apply(){
  if(!validVisual(v))return;
  if(draft.locks.includes('group:appearance')){feedback.textContent='Desbloqueie o grupo Aparência antes de aplicar.';return}
  if(draft.appearance.portrait&&!confirm('Substituir a imagem importada pelo modelo procedural?'))return;
  const physical=appearanceFields(v);if(Object.entries(physical).some(([k,value])=>draft.locks.includes('appearance.'+k)&&draft.appearance[k]!==value)){feedback.textContent='Há campos físicos bloqueados incompatíveis com a prévia. Desbloqueie-os ou ajuste o modelo.';return}draft.appearance.visual={...v};draft.appearance.portrait=null;
  for(const [k,value] of Object.entries(appearanceFields(v)))if(!draft.locks.includes('appearance.'+k))draft.appearance[k]=value;
  save();rerender();
 }
 const models=el('div',{class:'visual-models'});
 for(const m of spriteModels){const p=spritePreset(m.id,v.seed),b=button([pixelPortrait(p,m.label,'visual-thumb'),el('small',{},m.label)],()=>{v=spritePreset(m.id,seed.value.trim()||v.seed);refresh();alternatives();feedback.textContent='Sprite artístico selecionado.'},{class:'visual-option','aria-pressed':spriteFor(v).id===m.id,'data-sprite-id':m.id});models.append(b);modelButtons.set(m.id,b)}
 root.append(el('header',{class:'visual-heading'},el('p',{class:'eyebrow'},'ATELIÊ VISUAL · SPRITES 109'),el('h2',{},'Criação visual'),el('p',{class:'muted'},'Coleção artística de nove bustos. Selecione uma silhueta e personalize as paletas, sem redesenhar o rosto.')),
 el('div',{class:'visual-layout'},
  el('aside',{class:'visual-panel visual-preview-panel'},el('h3',{},'Prévia do personagem'),canvas,el('small',{class:'muted','data-art-revision':'109'},'Sprites 109 · arte rasterizada'),summary,el('div',{class:'visual-actions'},button('Aleatório',()=>{seed.value='HP-'+Math.floor(Math.random()*1e9);generate()}),button('Gerar variações',alternatives),button('Salvar modelo',()=>{try{localStorage.setItem(KEY,JSON.stringify(v));feedback.textContent='Modelo reutilizável salvo neste navegador.'}catch{feedback.textContent='Não foi possível salvar o modelo.'}}),button('Carregar modelo',()=>{try{const x=JSON.parse(localStorage.getItem(KEY));if(!validVisual(x))throw Error();v=artRecipe(x);refresh();alternatives();feedback.textContent='Modelo carregado.'}catch{feedback.textContent='Nenhum modelo válido salvo.'}})),feedback,button('Aplicar ao personagem',apply,{class:'primary visual-apply'})),
  el('div',{class:'visual-controls'},el('section',{class:'visual-panel'},el('h3',{},'Modelo base'),models),
  group('Paletas do personagem',palette('hairColor'),palette('skin'),palette('eyes'),setting('glasses')),
  group('Paleta das vestes e do fundo',setting('house'),setting('background')),
  el('p',{class:'muted'},'Rosto, cabelo, expressão, roupa e marcas são parte do sprite. Escolha outra base para variar a silhueta. Óculos do modelo idoso fazem parte da arte. As cores são ajustes aproximados por máscara. Campos narrativos continuam disponíveis abaixo.'),
  el('section',{class:'visual-panel'},el('h3',{},'Personalização procedural'),field('Seed reproduzível',seed),toggle('Preservar identidade nas gerações',preserve,x=>preserve=x),toggle('Manter o modelo base',keepModel,x=>keepModel=x),button('Gerar com seed',generate),el('p',{class:'muted'},'A mesma seed, modelo e bloqueios geram a mesma aparência. As cores da casa são somente visuais.')))),
 el('section',{class:'visual-panel'},el('h3',{},'Variações do modelo'),variations,el('small',{},'Variações preservam a silhueta, o tom de pele e a cor dos olhos. Clique em uma para editar.')));
 refresh();alternatives();return root
}
