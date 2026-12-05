import {validVisual,palettes,options,npcVisual} from '../../engine/portraits.js';
import {spriteFor,spritePreset} from '../../engine/sprite-models-109.js';
import {luma,remapPixel} from '../../engine/sprite-colors-110.js';
export const ART_REVISION='110';
const SIZE=64,cache=new Map();
const atlasPaths=[0,1,2].map(i=>new URL('../../../public/portraits-109/row-'+i+'.webp',import.meta.url).href);
// Preload three compact local raster atlases. Failure is visible, never silently
// replaced by the previous vector renderer. No external image requests.
const load=url=>new Promise(resolve=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>resolve(null);im.src=url});
const atlases=typeof Image==='undefined'?[]:await Promise.all(atlasPaths.map(load));
export const artReady=atlases.length===3&&atlases.every(im=>im?.naturalWidth===192&&im.naturalHeight===64);
// Explicit per-sprite face outlines, neck boundary, and iris centers (64px space).
// These local masks deliberately leave the original line art and eye whites intact.
const landmarks=[
 {face:[[20,26],[24,19],[35,17],[43,22],[46,30],[44,38],[36,43],[27,39],[21,32]],neck:[28,42,43,48],eyes:[[26,25],[38,23]],hairEnd:41},
 {face:[[19,29],[23,19],[35,17],[44,23],[45,33],[40,42],[32,44],[24,39]],neck:[27,42,41,50],eyes:[[26,28],[38,26]],hairEnd:49},
 {face:[[21,26],[27,15],[38,17],[45,24],[45,34],[39,41],[31,43],[24,36]],neck:[28,42,43,49],eyes:[[27,24],[40,23]],hairEnd:43},
 {face:[[20,22],[25,16],[38,14],[45,20],[47,31],[40,40],[32,44],[25,38]],neck:[27,42,42,49],eyes:[[27,25],[40,24]],hairEnd:37},
 {face:[[21,29],[27,18],[38,17],[44,23],[46,32],[42,40],[34,43],[25,36]],neck:[29,42,44,52],eyes:[[27,27],[38,25]],hairEnd:53},
 {face:[[24,23],[30,14],[43,15],[48,22],[48,34],[41,41],[33,40],[27,34]],neck:[30,40,46,49],eyes:[[32,24],[44,24]],hairEnd:38},
 {face:[[24,20],[29,13],[44,14],[48,23],[47,31],[39,34],[29,33]],neck:[33,37,47,44],eyes:[[29,26],[42,27]],hairEnd:58},
 {face:[[20,29],[25,20],[36,19],[44,25],[46,33],[41,42],[31,43],[23,37]],neck:[28,43,42,51],eyes:[[26,28],[39,27]],hairEnd:39},
 {face:[[22,28],[29,18],[40,18],[46,23],[48,32],[43,41],[35,44],[26,38]],neck:[30,43,45,51],eyes:[[29,27],[42,26]],hairEnd:57}
];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const skinRef=rgb('#f3b58f');
const robes={Neutra:'#6b536d',Grifinória:'#a33840',Corvinal:'#446ca0','Lufa-Lufa':'#bb913a',Sonserina:'#46735d'};
const backdrops={Castelo:'#253047',Biblioteca:'#46303d',Floresta:'#283c38',Neutro:'#251c48'};
function inside(x,y,points){let ok=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [a,b]=points[i],[c,d]=points[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)ok=!ok}return ok}
function selectColor(k,v){return rgb(palettes[k][options[k].indexOf(v)]??palettes[k][0])}
function decorate(c,v,m,l){
 if(v.glasses==='Sem óculos'||m.index===6)return;
 c.strokeStyle='#28202b';c.lineWidth=.75;
 for(const [x,y] of l.eyes){c.beginPath();if(v.glasses==='Redondos')c.ellipse(x,y,5,4,0,0,Math.PI*2);else c.rect(x-5,y-3.5,10,7);c.stroke()}
 c.beginPath();c.moveTo(l.eyes[0][0]+5,l.eyes[0][1]);c.lineTo(l.eyes[1][0]-5,l.eyes[1][1]);c.stroke()
}
export function drawPortrait(canvas,recipe){
 const v=validVisual(recipe)?recipe:spritePreset('m01'),m=spriteFor(v),l=landmarks[m.index],key=JSON.stringify([m.id,v.hairColor,v.skin,v.eyes,v.house,v.background,v.glasses]);
 canvas.width=SIZE;canvas.height=SIZE;canvas.dataset.artRevision=ART_REVISION;canvas.dataset.sprite=m.id;canvas.dataset.spriteLoaded=String(artReady);
 const c=canvas.getContext('2d');if(!c)return canvas;c.imageSmoothingEnabled=false;
 if(cache.has(key)){c.drawImage(cache.get(key),0,0);return canvas}
 if(!artReady){c.fillStyle='#211e32';c.fillRect(0,0,SIZE,SIZE);c.fillStyle='#e2c69a';c.font='10px sans-serif';c.textAlign='center';c.fillText('Arte indisponível',32,32,62);return canvas}
 c.drawImage(atlases[Math.floor(m.index/3)],m.index%3*SIZE,0,SIZE,SIZE,0,0,SIZE,SIZE);
 const image=c.getImageData(0,0,SIZE,SIZE),data=image.data,original=spritePreset(m.id),hairSource=selectColor('hairColor',original.hairColor),hairTarget=selectColor('hairColor',v.hairColor),skinTarget=selectColor('skin',v.skin),eyeTarget=selectColor('eyes',v.eyes);
 const [nx,ny,ex,ey]=l.neck,robeTarget=rgb(robes[v.house]),robeSource=rgb(robes[m.house]),bgTarget=rgb(backdrops[v.background]),bgSource=rgb(backdrops.Neutro);
 for(let y=0;y<SIZE;y++)for(let x=0;x<SIZE;x++){
  const i=4*(y*SIZE+x),r=data[i],g=data[i+1],b=data[i+2],px=[r,g,b],lum=luma(px);let changed=null;
  // Broad landmark masks are intentionally conservative. Regions are exclusive,
  // and a protected face pixel cannot fall through into the hair or robe mask.
  const face=inside(x+.5,y+.5,l.face)||x>=nx&&x<=ex&&y>=ny&&y<=ey;
  const warm=r>g+9&&r>b+16&&g>b-3;
  const iris=l.eyes.some(([a,b])=>(a-x)**2+(b-y)**2<=2.5);
  const nearEye=l.eyes.some(([a,b])=>(a-x)**2+(b-y)**2<=16);
  const bg=!face&&(x<13||x>51||y<8)&&b>r+18&&b>g+17&&r<85&&g<75;
  if(iris){if(v.eyes!=='Castanhos'&&warm&&lum>35&&lum<150)changed=remapPixel(px,rgb('#744127'),eyeTarget,'iris')}
  else if(nearEye){/* preserve eyelids, whites and surrounding skin */}
  else if(face){if(warm&&lum>65&&v.skin!=='Clara')changed=remapPixel(px,skinRef,skinTarget,'skin')}
  else if(bg){if(v.background!=='Neutro')changed=remapPixel(px,bgSource,bgTarget,'background')}
  else if(y<l.hairEnd&&v.hairColor!==original.hairColor&&(warm||m.index===6&&lum>85&&Math.abs(r-g)<55)&&lum>35){
    changed=remapPixel(px,hairSource,hairTarget,'hair')
  }else if(y>=Math.max(44,l.hairEnd)&&v.house!==m.house&&lum>45&&lum<185){
    const chroma=px.map(n=>n-lum),ref=robeSource.map(n=>n-luma(robeSource));
    const similarity=chroma.reduce((s,n,j)=>s+n*ref[j],0);
    const magnitude=Math.hypot(...chroma)*Math.hypot(...ref);
    if(magnitude>100&&similarity/magnitude>.78)changed=remapPixel(px,robeSource,robeTarget,'robe')
  }
  if(changed){data[i]=changed[0];data[i+1]=changed[1];data[i+2]=changed[2]}
 }
 c.putImageData(image,0,0);decorate(c,v,m,l);
 if(cache.size>=96)cache.delete(cache.keys().next().value);const saved=document.createElement('canvas');saved.width=SIZE;saved.height=SIZE;saved.getContext('2d').drawImage(canvas,0,0);cache.set(key,saved);return canvas
}
export function pixelPortrait(recipe,name='',className='portrait pixel-portrait'){const cv=document.createElement('canvas');cv.className=className+' pixel-portrait';cv.setAttribute('role','img');cv.setAttribute('aria-label',name?'Retrato de '+name:'Retrato personalizado');return drawPortrait(cv,recipe)}
export function npcPortrait(name){return pixelPortrait(npcVisual(name),name)}
