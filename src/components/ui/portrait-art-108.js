import {validVisual,palettes,options,npcVisual,presetVisual,hashVisual} from '../../engine/portraits.js';
// Atelier III — original, front-facing fantasy JRPG miniatures.
// Every contour is authored in a 128x128 art space. Palette ramps and clipping
// are shared by all presets, while anatomy and hairstyles have separate masks.
export const ART_REVISION='108';
const SIZE=128,OUTPUT=96,cache=new Map();
const houseColors={Neutra:['#535466','#d7c8aa'],Grifinória:['#a33148','#edc264'],Corvinal:['#36588b','#d0b58b'],'Lufa-Lufa':['#b28b39','#413b49'],Sonserina:['#347257','#c4d8cf']};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const blend=(a,b,t)=>'#'+rgb(a).map((x,i)=>Math.round(x*(1-t)+rgb(b)[i]*t).toString(16).padStart(2,'0')).join('');
export function drawPortrait(canvas,recipe){
 const v=validVisual(recipe)?recipe:presetVisual(),key=JSON.stringify(v);
 canvas.width=OUTPUT;canvas.height=OUTPUT;canvas.dataset.artRevision=ART_REVISION;const out=canvas.getContext('2d');if(!out)return canvas;out.imageSmoothingEnabled=false;
 if(cache.has(key)){out.drawImage(cache.get(key),0,0);return canvas}
 const source=document.createElement('canvas');source.width=SIZE;source.height=SIZE;const c=source.getContext('2d');c.imageSmoothingEnabled=false;
 const P=(d,fill,stroke=null,w=1.25)=>{const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke(p)}};
 const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const E=(x,y,rx,ry,f,s=null,w=1)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*Math.PI);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}};
 const clipped=(d,fn)=>{c.save();c.clip(new Path2D(d));fn();c.restore()};
 const skin=palettes.skin[options.skin.indexOf(v.skin)],hair=palettes.hairColor[options.hairColor.indexOf(v.hairColor)],iris=palettes.eyes[options.eyes.indexOf(v.eyes)],[accent,gold]=houseColors[v.house];
 const ink='#211c2d',hs=blend(hair,'#19172a',.58),hm=blend(hair,'#a87480',.24),hh=blend(hair,'#f4c4a1',.39),hhi=blend(hair,'#ffdfbb',.58);
 const shade=blend(skin,'#9d495f',.31),deep=blend(skin,'#54304b',.45),light=blend(skin,'#fff4d4',.48),blush=blend(skin,'#c85a6a',.28);
 const kid=['Menino','Menina','Andrógino'].includes(v.model),fem=['Menina','Jovem bruxa'].includes(v.model),elder=v.model==='Idoso',adult=v.model==='Adulto'||elder;
 // Illustrated miniature background: a dim circular medallion, framed in warm brass.
 const bg=v.background==='Floresta'?'#243a3a':v.background==='Biblioteca'?'#3d303e':v.background==='Neutro'?'#303047':'#242e47';
 R(0,0,128,128,bg);
 // New silhouette backdrop: warm rim-lit diamond instead of a circular medallion.
 P('M64 4L123 64 64 124 5 64Z',blend(bg,accent,.32),'#b69a78',1.4);P('M64 11L116 64 64 117 12 64Z',blend(bg,'#889ca9',.23),'#6f7589',.8);
 if(v.background==='Castelo'){
  for(const x of [5,102]){P('M'+x+' 87V33L'+(x+10)+' 19 '+(x+20)+' 33V87Z','#35415a','#191e31',1.5);P('M'+(x+10)+' 26V86M'+x+' 49H'+(x+20)+'M'+x+' 65H'+(x+20),null,'#596078',1)}
 }else if(v.background==='Biblioteca'){
  for(const x of [3,106])for(let y=25;y<89;y+=23){for(let i=0;i<4;i++)R(x+i*5,y+(i%2)*3,4,16-(i%2)*3,['#755057','#ad8461','#57677a','#4a7269'][i]);R(x-1,y+17,22,3,'#806151')}
 }else if(v.background==='Floresta'){
  for(const x of [3,17,112,124]){P('M'+(x-5)+' 101L'+(x-2)+' 10H'+(x+3)+'L'+(x+7)+' 101Z','#1c3032');P('M'+x+' 48L'+(x-12)+' 28M'+x+' 60L'+(x+12)+' 42',null,'#465d51',2)}
 }
 for(const [x,y] of [[12,13],[116,14],[21,85],[106,83],[34,10],[95,9]]){R(x,y,1,1,'#c9b093');if((x+y)%3===0){R(x-1,y,3,1,'#b49b80');R(x,y-1,1,3,'#b49b80')}}
 // Anatomical presets are independent of hairstyle and costume. Model affects stature,
 // eye placement, forehead and cheek proportions; face choice changes the jaw.
 const cy=kid?53:adult?51:52,top=kid?25:adult?20:22,chin=kid?87:adult?91:89;
 const wide=v.face==='Redondo'?32:v.face==='Angular'?28:v.face==='Alongado'?26:29;
 const width=wide+(fem?-1:0)+(kid?1:0),L=64-width,Q=64+width;
 const jaw=v.face==='Angular'?('L'+(L+6)+' '+(chin-12)+'L52 '+(chin-2)+'L64 '+chin+'L76 '+(chin-2)+'L'+(Q-6)+' '+(chin-12)):v.face==='Redondo'?('Q'+(L+1)+' '+(chin-7)+' 49 '+(chin-2)+'Q64 '+(chin+5)+' 79 '+(chin-2)+'Q'+(Q-1)+' '+(chin-7)+' '+Q+' 65'):('Q'+(L+3)+' '+(chin-13)+' 49 '+(chin-5)+'Q64 '+(chin+2)+' 79 '+(chin-5)+'Q'+(Q-3)+' '+(chin-13)+' '+Q+' 65');
 const face='M64 '+top+'Q'+(Q+2)+' '+top+' '+Q+' 61L'+Q+' 65 '+(v.face==='Angular'?'L'+(Q-6)+' '+(chin-12)+'L76 '+(chin-2)+'L64 '+chin+'L52 '+(chin-2)+'L'+(L+6)+' '+(chin-12)+'L'+L+' 65':'Q'+(Q-1)+' '+(chin-8)+' 79 '+(chin-2)+'Q64 '+(chin+(v.face==='Redondo'?4:1))+' 49 '+(chin-2)+'Q'+(L+1)+' '+(chin-8)+' '+L+' 65')+'L'+L+' 61Q'+(L-2)+' '+top+' 64 '+top+'Z';
 // Back hair silhouettes. Long styles drape around the shoulders rather than
 // being painted on top of the face.
 const long=['Longo','Ondulado','Cacheado','Tranças'].includes(v.hair);
 if(long){
  const back=v.hair==='Cacheado'?'M21 43Q12 24 31 19Q35 6 52 12Q65 0 80 12Q96 6 103 22Q120 26 111 44Q124 56 110 69Q122 88 109 100L116 121 91 118 64 106 37 119 12 121 19 100Q6 86 18 70Q7 55 21 43Z':v.hair==='Ondulado'?'M23 40Q17 20 34 15Q50 3 65 11Q86 4 101 21Q116 32 107 52Q120 69 108 83Q116 99 110 117L91 122 64 109 35 122 17 117Q10 97 20 82Q7 62 23 40Z':'M22 46Q16 16 43 12Q64 1 85 12Q112 16 108 46L112 84 121 123 94 116 64 104 34 116 9 123 17 84Z';
  P(back,hs,ink,1.8);clipped(back,()=>{P('M27 29Q18 70 33 117L45 112Q30 79 38 37Z',hair);P('M96 28Q112 67 96 116L83 110Q98 73 86 36Z',hair);P('M26 45Q23 87 35 103M101 50Q106 87 94 106',null,hm,2.5);P('M31 43Q29 65 33 78M97 39Q103 66 98 77',null,hh,1)});
 }
 // Tailored bust: darker silhouette with rim light and folds; cropped at the bottom.
 const shoulder=kid?15:adult?5:10;
 const robe=v.outfit==='Casual'?'#62566b':v.outfit==='Vestes de professor'?'#3e3d55':'#313247',rs=blend(robe,'#171827',.65),rl=blend(robe,'#a8a3b7',.27);
 P('M'+shoulder+' 128Q'+(shoulder+3)+' 103 43 93L55 88H73L85 93Q'+(125-shoulder)+' 103 '+(128-shoulder)+' 128Z',robe,ink,2);
 P('M'+(shoulder+1)+' 128Q'+(shoulder+9)+' 107 39 100L31 128Z',rs);P('M'+(127-shoulder)+' 128Q'+(119-shoulder)+' 107 89 100L97 128Z',rs);
 P('M34 108L29 128H38L42 104Z',rl);P('M94 108L99 128H90L86 104Z',rl);
 P('M54 '+(chin-9)+'L53 94Q64 108 75 94L74 '+(chin-9)+'Z',skin,ink,1.4);P('M54 '+(chin-8)+'L74 '+(chin-8)+'L74 94 65 99 54 93Z',shade);
 if(v.outfit==='Uniforme'){
  P('M43 94L64 110 85 94 94 105 79 128H49L34 105Z','#747184',ink,1.4);
  P('M39 106L64 125 89 106',null,gold,2);P('M42 111L64 128 86 111',null,accent,2);
  P('M53 90L64 104 75 90 86 96 75 112 64 106 53 112 42 96Z','#f3e7d6',ink,1.4);
  P('M44 96L53 107 60 105 54 97Z','#c1b9c9');P('M84 96L75 107 68 105 74 97Z','#c1b9c9');
  P('M60 105H68L71 111 67 115 71 128H57L61 115 57 111Z',accent,ink,1);P('M58 110L67 106 70 109 61 114Z',gold);P('M60 121L69 117 70 122 58 127Z',gold);
  P('M15 112Q24 99 43 91L55 112 43 117 32 107 20 116Z',accent,ink,1.7);P('M21 109L42 96 47 104 34 102Z',blend(accent,'#f2b19e',.33));
  P('M113 112Q104 99 85 91L73 112 85 117 96 107 108 116Z',accent,ink,1.7);P('M107 109L86 96 81 104 94 102Z',blend(accent,'#f2b19e',.27));
  P('M88 114H100V121L94 126 88 121Z',accent,gold,1);P('M94 116L95 119 98 119 96 121 94 123 92 121 90 119 93 119Z',gold);
 }else if(v.outfit==='Capa'){
  P('M19 108Q27 93 50 91L64 111 78 91Q101 93 109 108L96 128H32Z',accent,ink,1.8);P('M28 105Q39 98 48 97L58 112 43 110 32 120Z',blend(accent,'#f0bfa6',.3));P('M100 105Q89 98 80 97L70 112 85 110 96 120Z',blend(accent,'#1b1930',.45));E(64,112,5,5,gold,ink,1.4);E(64,112,2,2,accent);
 }else if(v.outfit==='Vestes de professor'){
  P('M48 92L64 107 80 92 91 100 76 128H52L37 100Z','#56516f',ink,1.5);P('M49 97L64 113 79 97M48 105L64 121 80 105',null,gold,1.2);for(let y=113;y<128;y+=7)E(64,y,1.8,1.8,gold);
 }else{P('M49 93L64 107 79 93 88 100 74 115H54L40 100Z','#b29d97',ink,1.3);P('M64 108V128',null,rs,2);for(let y=114;y<128;y+=8)R(63,y,2,2,gold)}
 // Ears, face and carefully clipped cel-shading.
 for(const x of [L-1,Q+1]){E(x,cy+10,5,8,skin,ink,1.25);P('M'+(x-2)+' '+(cy+7)+'Q'+(x+3)+' '+(cy+5)+' '+(x+2)+' '+(cy+12),null,deep,1.1)}
 P(face,skin,ink,1.8);
 clipped(face,()=>{
  P('M'+L+' 35Q41 24 56 29L46 41 40 56 40 72 49 '+(chin-5)+'L'+L+' '+chin+'Z',light);
  P('M'+Q+' 30L'+Q+' 61Q'+(Q+4)+' 81 80 '+chin+'Q64 '+(chin+7)+' 45 '+(chin-5)+'Q64 '+chin+' 79 '+(chin-9)+'L87 65 87 42Z',shade);
  P('M'+Q+' 40L'+Q+' 72Q91 '+(chin-4)+' 75 '+chin+'L84 '+(chin-9)+' 90 62Z',deep);
  P('M42 69Q48 65 54 70L55 74Q46 78 41 73Z',blush);P('M76 69Q84 65 90 71L88 76Q80 78 75 73Z',blush);
  P('M47 '+(chin-5)+'Q56 '+(chin-1)+' 65 '+(chin-1)+'L55 '+(chin-5)+'Z',light);
 });
 // Symmetric expressive eyes, with iris gradients rendered as explicit pixel clusters.
 const eyeY=cy+(kid?4:2),eyeH=v.eyeShape==='Estreitos'?4:v.eyeShape==='Amendoados'?6:kid?10:8,ew=kid?22:19,dx=kid?15:13;
 function eye(x,y,flip){
  const d='M'+(x-ew/2)+' '+y+'Q'+x+' '+(y-eyeH)+' '+(x+ew/2)+' '+(y-1)+'Q'+x+' '+(y+eyeH*.85)+' '+(x-ew/2)+' '+y+'Z';
  P(d,'#f8e8db');clipped(d,()=>{
   E(x+1,y,5,eyeH*.87,blend(iris,'#282235',.48));E(x+1,y+1,4,eyeH*.7,iris);E(x+1,y+2,3.7,eyeH*.38,blend(iris,'#f6ce8b',.48));E(x+1,y-.5,2.4,eyeH*.58,'#211b2b');R(x-1,y-3,2,2,'#fff8e5');R(x+3,y+2,1,1,'#ffdfb9');
  });
  P('M'+(x-ew/2)+' '+y+'Q'+x+' '+(y-eyeH)+' '+(x+ew/2)+' '+(y-1),null,ink,fem?2.1:1.7);
  P('M'+(x-ew/2+1)+' '+(y+1)+'Q'+x+' '+(y+eyeH*.85)+' '+(x+ew/2-1)+' '+y,null,deep,.9);
  if(fem){const e=x+flip*(ew/2-1);P('M'+e+' '+(y-1)+'l'+(flip*3)+' -3',null,ink,1.35)}
 }
 eye(64-dx,eyeY,-1);eye(64+dx,eyeY,1);
 const browY=eyeY-eyeH-3,bw=v.brow==='Grossas'?2.4:1.3,arch=v.brow==='Arqueadas'?5:2;
 P('M'+(64-dx-9)+' '+browY+'Q'+(64-dx)+' '+(browY-arch)+' '+(64-dx+8)+' '+(browY+1)+'M'+(64+dx-8)+' '+(browY+1)+'Q'+(64+dx)+' '+(browY-arch)+' '+(64+dx+9)+' '+browY,null,hs,bw);
 const ny=eyeY+12,nw=v.nose==='Largo'?5:v.nose==='Reto'?2:3;
 P('M63 '+(ny-6)+'L'+(64-nw)+' '+ny+'Q64 '+(ny+3)+' '+(64+nw)+' '+ny,null,shade,1.2);R(63,ny-1,2,1,light);
 const my=chin-10;
 if(v.mouth==='Sorriso com dentes'){P('M55 '+my+'Q64 '+(my+3)+' 73 '+my+'Q69 '+(my+7)+' 64 '+(my+7)+'Q59 '+(my+7)+' 55 '+my+'Z','#633645');P('M58 '+(my+1)+'Q64 '+(my+3)+' 70 '+(my+1)+'L68 '+(my+4)+'H60Z','#fff0d7')}
 else P(v.mouth==='Sorriso'?'M56 '+my+'Q64 '+(my+6)+' 72 '+my:v.mouth==='Séria'?'M56 '+(my+3)+'Q64 '+(my-1)+' 72 '+(my+3):'M57 '+(my+2)+'Q64 '+(my+3)+' 71 '+(my+1),null,deep,1.4);
 if(v.marks.includes('Sardas'))for(const [x,y] of [[40,70],[44,72],[48,69],[52,72],[55,70],[73,70],[77,72],[81,69],[85,72],[89,70]])R(x,y,1,1,deep);
 if(v.marks.includes('Cicatriz'))P('M78 32L75 37 80 38 76 43',null,deep,1.3);
 if(adult){P('M42 '+(eyeY+7)+'L48 '+(eyeY+9)+'M80 '+(eyeY+9)+'L86 '+(eyeY+7),null,shade,1)}
 if(elder){P('M44 '+(browY-5)+'H57 M70 '+(browY-5)+'H83 M39 66L44 68 M84 68L89 66 M48 '+(my+1)+'L46 '+(my+5)+'M80 '+(my+1)+'L82 '+(my+5),null,shade,1.2)}
 // Distinct, hand-authored hairstyle silhouettes with locks anchored around the
 // forehead. Volume affects crown only, so fringes remain attached to the face.
 if(v.hair!=='Calvo'){
 const crown=14-Math.round((v.volume-50)/15);
 const styles={
 Desgrenhado:'M27 65L23 48 16 43 24 35 19 27 31 27 29 17 43 20 49 '+(crown-5)+' 59 '+(crown+2)+' 72 '+(crown-8)+' 77 '+(crown+1)+' 91 14 94 24 108 25 104 36 114 42 104 50 101 66 94 58 90 42 81 34 74 47 66 34 57 46 49 38 39 50 34 65Z',
 Curto:'M29 65Q20 48 28 32Q34 '+crown+' 64 '+crown+'Q94 '+crown+' 100 32Q108 48 99 65L92 57 88 39Q71 39 64 30Q51 40 40 43L36 62Z',
 Repartido:'M28 64Q18 37 34 23Q45 '+crown+' 65 '+crown+'Q86 '+(crown-3)+' 101 27Q112 46 100 65L92 55 90 38Q72 38 65 23Q53 43 39 42L35 62Z',
 Longo:'M28 79Q15 52 25 31Q32 '+crown+' 64 '+crown+'Q97 '+crown+' 104 31Q114 52 100 79L91 78 90 45Q75 38 64 26Q53 38 38 45L37 78Z',
 Ondulado:'M27 79Q17 70 21 56Q10 43 25 32Q21 19 38 18Q49 '+(crown-4)+' 64 '+(crown+2)+'Q80 '+(crown-4)+' 91 18Q108 19 103 32Q118 43 107 56Q111 70 101 79L91 77 89 44Q75 37 64 27Q53 37 39 44L37 77Z',
 Cacheado:'M28 78Q13 75 18 62Q6 51 19 40Q11 26 28 23Q27 9 43 13Q54 '+(crown-8)+' 64 '+crown+'Q74 '+(crown-8)+' 85 13Q101 9 100 23Q117 26 109 40Q122 51 110 62Q115 75 100 78L90 75 88 43Q77 43 64 32Q51 43 40 43L38 75Z',
 Coque:'M28 65Q20 40 31 27Q40 15 54 16Q50 2 64 3Q78 2 74 16Q88 15 97 27Q108 40 100 65L93 58 88 40Q74 36 64 24Q54 36 40 40L35 62Z',
 Tranças:'M29 64Q20 40 32 27Q45 '+crown+' 64 '+crown+'Q83 '+crown+' 96 27Q108 40 99 64L91 55 87 39Q73 37 64 24Q55 37 41 39L37 55Z'
 };
 const h=styles[v.hair];P(h,hair,ink,1.9);
 clipped(h,()=>{
  P('M17 48Q32 48 47 23L39 53 27 79Z',hs);P('M111 48Q96 48 81 23L89 53 101 79Z',hs);
  P('M29 31Q43 12 60 18Q49 19 42 31L32 43Z',hm);P('M55 15Q64 6 73 17L68 27 63 18 55 30Z',hm);P('M72 16Q90 12 101 34L89 30 80 21Z',hm);
  P('M31 29Q43 16 54 20L42 26 34 36Z',hh);P('M60 15L67 13 71 18 64 17 59 22Z',hh);P('M79 18Q91 18 97 28L86 24Z',hh);
  P('M37 25L43 21 47 21M82 20L87 21',null,hhi,1);
  P('M46 27Q49 35 40 44M61 22Q56 38 47 43M67 23Q74 37 81 41M84 26Q92 34 93 45',null,hs,1.3);
  if(['Cacheado','Ondulado'].includes(v.hair)){for(const [x,y] of [[27,32],[39,20],[54,15],[74,15],[89,20],[101,32],[24,48],[104,48]]){P('M'+(x-6)+' '+y+'Q'+x+' '+(y-11)+' '+(x+6)+' '+y+'Q'+x+' '+(y+7)+' '+(x-6)+' '+y,hm,hs,1);P('M'+(x-4)+' '+(y-2)+'Q'+x+' '+(y-6)+' '+(x+4)+' '+(y-2),null,hh,1.2)}}
  if(v.hair==='Coque')P('M54 11Q64 1 74 11Q64 7 55 13Z',hh);
 });
 if(v.hair==='Tranças')for(const x of [29,99]){for(let y=55;y<107;y+=7){P('M'+(x-5)+' '+(y-3)+'Q'+(x+7)+' '+(y-6)+' '+(x+5)+' '+(y+2)+'L'+x+' '+(y+6)+'Q'+(x-7)+' '+(y+2)+' '+(x-5)+' '+(y-3)+'Z',hair,hs,1.1);P('M'+(x-3)+' '+y+'L'+(x+3)+' '+(y-2),null,hh,1)}R(x-4,107,8,3,gold)}
 if(v.ribbon!=='Nenhum'){const r={Dourado:'#d4ab5b',Azul:'#678ec8',Vermelho:'#b94163'}[v.ribbon];P('M88 23L99 16 101 24 111 19 110 30 101 28 104 38 96 35 98 27 88 31Z',r,ink,1.25);R(98,24,4,4,blend(r,'#fff0cb',.5))}
 }
 if(v.beard!=='Nenhuma'){
 const b=v.beard==='Longa'?'M33 73Q48 88 58 82L64 85 70 82Q80 88 95 73L90 95 78 116 64 127 50 116 38 95Z':'M34 74Q48 89 58 82L64 85 70 82Q80 89 94 74L86 90 64 102 42 90Z';P(b,hair,ink,1.6);clipped(b,()=>{P('M38 83L52 98 60 114 54 92Z',hm);P('M88 83L76 98 68 114 74 92Z',hm);P('M50 88L60 102M78 88L68 102',null,hh,1.3)});P('M55 '+my+'Q64 '+(my+4)+' 73 '+my,null,hs,1.5);
 }
 if(v.glasses!=='Sem óculos'){if(v.glasses==='Redondos'){E(50,eyeY,12,10,'#ffffff00',ink,1.5);E(78,eyeY,12,10,'#ffffff00',ink,1.5)}else P('M38 '+(eyeY-9)+'H62V'+(eyeY+9)+'H38ZM66 '+(eyeY-9)+'H90V'+(eyeY+9)+'H66Z',null,ink,1.5);P('M62 '+(eyeY-1)+'Q64 '+(eyeY-4)+' 66 '+(eyeY-1)+'M38 '+eyeY+'L'+L+' '+(eyeY-2)+'M90 '+eyeY+'L'+Q+' '+(eyeY-2),null,ink,1.3);P('M41 '+(eyeY-5)+'L45 '+(eyeY-8)+'M69 '+(eyeY-5)+'L73 '+(eyeY-8),null,'#d5d4df',1)}
 // Quantize intermediate antialias colours to a modest palette grid so the
 // raster has clean, intentionally visible pixels at 2x/3x display sizes.
 
 // Inner frame, avoids clipping hair; no baked text or interface badges.
 R(0,0,128,1,'#837287');R(0,127,128,1,'#837287');R(0,0,1,128,'#837287');R(127,0,1,128,'#837287');
 out.drawImage(source,0,0,OUTPUT,OUTPUT);const im=out.getImageData(0,0,OUTPUT,OUTPUT);for(let i=0;i<im.data.length;i+=4){for(let j=0;j<3;j++)im.data[i+j]=Math.min(255,Math.round(im.data[i+j]/12)*12)}out.putImageData(im,0,0);
 // Distinct 96-pixel frame with brass corners, visible even at small scale.
 out.fillStyle='#1e1d2e';out.fillRect(0,0,96,1);out.fillRect(0,95,96,1);out.fillRect(0,0,1,96);out.fillRect(95,0,1,96);out.fillStyle='#d4b482';for(const [x,y] of [[2,2],[89,2],[2,89],[89,89]]){out.fillRect(x,y,5,1);out.fillRect(x,y,1,5);out.fillRect(x+4,y+4,1,1)}
 if(cache.size>=96)cache.delete(cache.keys().next().value);const saved=document.createElement('canvas');saved.width=OUTPUT;saved.height=OUTPUT;saved.getContext('2d').drawImage(canvas,0,0);cache.set(key,saved);return canvas;
}
export function pixelPortrait(recipe,name='',className='portrait pixel-portrait'){const cv=document.createElement('canvas');cv.className=className+' pixel-portrait';cv.setAttribute('role','img');cv.setAttribute('aria-label',name?'Retrato de '+name:'Retrato personalizado');return drawPortrait(cv,recipe)}
export function npcPortrait(name){return pixelPortrait(npcVisual(name),name)}
