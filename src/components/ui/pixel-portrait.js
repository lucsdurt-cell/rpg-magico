import {validVisual,palettes,options,npcVisual,presetVisual} from '../../engine/portraits.js';
// Portrait art v2: 3/4 bust, hand-authored silhouettes and individual cel-shaded locks.
// Coordinates are art-space pixels; raster output is intentionally sampled at 192 px.
const houses={Neutra:['#676371','#b7b4a6'],Grifinória:['#a72b32','#edb34a'],Corvinal:['#36578c','#c7a77c'],'Lufa-Lufa':['#aa852e','#403640'],Sonserina:['#32694e','#b9c4be']};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>'#'+rgb(a).map((x,i)=>Math.round(x*(1-t)+rgb(b)[i]*t).toString(16).padStart(2,'0')).join('');
const cache=new Map(),SIZE=192;
export function drawPortrait(canvas,recipe){
 const v=validVisual(recipe)?recipe:presetVisual();canvas.width=SIZE;canvas.height=SIZE;const c=canvas.getContext('2d');if(!c)return canvas;c.imageSmoothingEnabled=false;
 const key=JSON.stringify(v);if(cache.has(key)){c.drawImage(cache.get(key),0,0);return canvas}
 const p=(d,f,s=null,w=1.6)=>{const x=new Path2D(d);if(f){c.fillStyle=f;c.fill(x)}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke(x)}};
 const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 const ell=(x,y,rx,ry,f,s=null,w=1.4)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}};
 const ink='#211922',hair=palettes.hairColor[options.hairColor.indexOf(v.hairColor)],skin=palettes.skin[options.skin.indexOf(v.skin)],eye=palettes.eyes[options.eyes.indexOf(v.eyes)],[accent,trim]=houses[v.house];
 const hs=mix(hair,'#19131f',.50),hm=mix(hair,'#8a5254',.24),hl=mix(hair,'#e6ab85',.40),hd=mix(hair,'#322334',.25),sh=mix(skin,'#a74e49',.32),ss=mix(skin,'#643542',.47),hi=mix(skin,'#fff0d1',.43);
 const child=['Menino','Menina','Andrógino'].includes(v.model),elder=v.model==='Idoso',soft=['Menina','Jovem bruxa','Andrógino'].includes(v.model);
 // Castle window panels, softened contrast behind the silhouette.
 rect(0,0,SIZE,SIZE,'#3c3040');
 if(v.background==='Castelo'){
  for(const x of [-12,47,106,165]){
   p('M'+x+' 146V42Q'+(x+23)+' -14 '+(x+46)+' 42V146Z','#604753','#292532',4);
   p('M'+(x+6)+' 139V43Q'+(x+23)+' 0 '+(x+40)+' 43V139Z','#567698','#2e3042',2);
   c.save();c.clip(new Path2D('M'+(x+6)+' 139V43Q'+(x+23)+' 0 '+(x+40)+' 43V139Z'));
   for(let y=-20;y<150;y+=19){p('M'+(x+2)+' '+y+'L'+(x+47)+' '+(y+45),null,'#343446',2);p('M'+(x+47)+' '+y+'L'+(x+2)+' '+(y+45),null,'#343446',2)}
   rect(x+6,42,3,94,'#7695b0');c.restore();
   rect(x+48,0,8,192,'#76535b');rect(x+48,0,2,192,'#94706d');rect(x+55,0,3,192,'#312735');
  }
  rect(0,145,192,5,'#8a6463');rect(0,150,192,5,'#3c303d');rect(0,156,192,36,'#58434b');
  p('M180 63L176 55 178 44 184 49 185 33 191 50 190 63Z','#bb6c42');p('M180 59L181 49 185 54 187 43 189 58Z','#f6c06e');rect(177,64,15,4,'#33232e');
 }else if(v.background==='Biblioteca'){
  rect(0,0,192,192,'#493844');for(let y=8;y<180;y+=43){for(let x=2;x<192;x+=13){const col=['#765047','#5f6973','#977651','#46665e'][Math.floor((x+y)/13)%4];rect(x,y+(x%5),10,33-x%5,col);rect(x+1,y+12,8,2,mix(col,'#d7ad7b',.4))}rect(0,y+34,192,5,'#8a6151');rect(0,y+39,192,3,'#2c2530')}
 }else if(v.background==='Floresta'){rect(0,0,192,192,'#344d51');for(let x=-20;x<192;x+=34){p('M'+x+' 192L'+(x+8)+' 0 '+(x+18)+' 0 '+(x+27)+' 192Z','#293c42');ell(x+8,24,26,44,'#405c56')}rect(0,154,192,38,'#314744')}else{rect(0,0,192,192,'#3c3a49');ell(96,94,76,85,'#494758')}
 // Hair at rear is behind the neck and costume.
 const long=['Longo','Tranças','Cacheado','Ondulado'].includes(v.hair);
 if(long){
  p('M56 26Q91 3 127 17Q158 22 159 64L165 149Q151 158 139 151L119 158 86 142 47 150Q29 139 33 115L34 63Z',hs,ink,2.7);
  p('M143 44Q158 76 151 125L156 143 144 147 130 124 136 77Z',hair);
  p('M44 49Q29 84 42 125L53 139 58 129 49 98Z',hm);
  p('M144 67Q150 105 143 132M39 86Q38 110 46 120',null,hl,1.6);
 }
 // Pose and collar: tilted torso, large flowing shoulder shapes.
 const robe=v.outfit==='Casual'?'#62504f':v.outfit==='Vestes de professor'?'#39313f':'#33303b',rs=mix(robe,'#15131e',.55),rh=mix(robe,'#b3a0a4',.22);
 p('M0 192Q6 159 32 143Q44 137 68 130L95 126 139 134Q168 143 183 166L192 192Z',robe,ink,3);
 p('M0 192Q15 160 43 150L32 173 28 192Z',rs);p('M35 192L42 165 57 149 49 176 48 192Z',rh);p('M153 148Q179 163 187 192H166L159 174Z',rs);
 p('M85 113L84 137 102 151 127 134 123 105Z',skin,ink,2.5);p('M86 116L121 108 119 126 100 140 85 132Z',sh);p('M115 119L125 114 124 134 111 143Z',ss);
 if(['Uniforme','Capa'].includes(v.outfit)){
  p('M5 176Q17 146 43 135Q61 124 83 129L102 153 83 163 61 146Q28 149 12 179Z',accent,ink,2.8);
  p('M12 170Q26 142 60 134L73 142Q43 141 22 162Z',mix(accent,'#f5b588',.35));
  p('M26 154Q49 136 72 145L85 157 77 162 60 150Q43 148 26 154Z',mix(accent,'#301e29',.50));
  p('M121 128Q155 130 177 151L188 174 170 161 151 151 138 160 105 151Z',accent,ink,2.8);
  p('M130 133Q160 141 175 159L153 148 139 146Z',mix(accent,'#301e29',.45));
  p('M72 132L100 154 126 132 143 147 120 192H86L62 147Z','#706773',ink,2);
  p('M70 147L102 176 134 145',null,trim,4);p('M73 153L102 181 131 151',null,accent,4);
  p('M78 129L102 148 120 129 134 142 118 160 102 151 88 163 68 142Z','#eee3d3',ink,2);
  p('M78 133L100 150 88 155 80 146Z','#beb4bb');p('M121 133L129 141 118 151 107 148Z','#beb4bb');
  p('M96 148L108 147 114 155 106 164 115 189 102 192 92 181 100 164 91 155Z',accent,ink,1.7);
  p('M95 152L106 149 112 155 99 160Z',trim);p('M99 169L109 173 112 181 95 175Z',trim);p('M94 182L114 188 103 192Z',trim);
  p('M146 160L165 158 168 174Q161 185 152 180L144 172Z',accent,trim,1.8);p('M155 162L158 167 163 167 159 171 160 176 155 173 151 176 152 170 149 167 153 167Z',trim);
 }else{
  p('M73 131L101 151 125 130 137 141 109 167 95 167 64 141Z',mix(robe,'#ba9b94',.32),ink,2);p('M101 151L100 192',null,rs,3);for(let y=167;y<192;y+=12)ell(106,y,2,2,'#ad9270');
 }
 // Three-quarter facial contour, nose on the left and visible ear on the right.
 const jaw=v.face==='Redondo'?'Q39 101 51 115Q67 132 88 129Q114 126 130 103':v.face==='Angular'?'L43 104 60 118 83 130 111 119 130 101':v.face==='Alongado'?'Q39 108 57 124Q77 138 95 129Q119 116 130 101':'Q38 103 54 118Q70 133 91 128Q117 121 130 102';
 const face='M48 39Q70 23 104 28Q137 36 139 68L135 94 '+jaw+'L132 74Q134 46 110 34Q76 20 48 39Z';
 // Main continuous shape, traced from temple, through cheek, chin and jaw.
 const silhouette='M46 44Q62 26 97 30Q131 32 139 63L136 85Q139 96 130 103 '+(v.face==='Angular'?'L108 119 85 130 62 119 43 104':'Q110 127 88 '+(v.face==='Alongado'?135:129)+'Q64 '+(v.face==='Alongado'?133:130)+' 48 116Q35 104 37 92')+'L39 75Q37 57 46 44Z';
 p(silhouette,skin,ink,2.8);c.save();c.clip(new Path2D(silhouette));
 p('M131 52Q146 85 130 107Q107 134 85 134Q56 131 46 115Q73 126 94 119Q117 111 126 91L123 62Z',sh);
 p('M137 73Q143 101 117 119L98 129 113 114 127 94Z',ss);
 p('M46 52Q59 34 82 36L68 48Q51 61 49 79L41 82Q38 66 46 52Z',hi);
 p('M42 96Q43 108 55 116L65 120 52 120 39 110Z',hi);
 // Warm cheek planes, not circles floating on the face.
 p('M47 87Q57 81 69 87L76 95Q57 100 45 94Z',mix(skin,'#c45f53',.21));p('M91 83Q106 77 119 84L117 93 99 96Z',mix(skin,'#c45f53',.25));
 c.restore();
 ell(137,84,12,15,skin,ink,2.6);p('M135 75Q146 71 146 82Q145 90 137 94L134 88Q140 87 141 82Q139 78 135 81Z',sh);p('M135 79Q142 74 143 81Q142 85 137 87',null,ss,2);
 // Eyes follow a single tilted axis; smaller far eye, visible lower lid and shared gaze.
 const open=v.eyeShape==='Estreitos'?5:v.eyeShape==='Amendoados'?8:child?11:9;
 const eyeShape=(x,y,w,h)=>'M'+x+' '+y+'Q'+(x+w*.38)+' '+(y-h)+' '+(x+w*.78)+' '+(y-h*.40)+'L'+(x+w)+' '+(y+1)+'Q'+(x+w*.55)+' '+(y+h*.63)+' '+x+' '+y+'Z';
 function drawEye(x,y,w,h){
  const shape=eyeShape(x,y,w,h);p(shape,'#f8e9db');c.save();c.clip(new Path2D(shape));
  ell(x+w*.40,y-1,w*.23,h*.80,eye);ell(x+w*.39,y-1,w*.13,h*.60,'#241a24');p('M'+(x+w*.23)+' '+(y+2)+'Q'+(x+w*.42)+' '+(y+7)+' '+(x+w*.59)+' '+(y+1),null,mix(eye,'#f0bd7a',.5),1.3);rect(x+w*.29,y-4,2.5,3.3,'#fff7e5');rect(x+w*.49,y+1,1.3,1.5,'#fff0d3');c.restore();
  p('M'+x+' '+y+'Q'+(x+w*.38)+' '+(y-h)+' '+(x+w*.78)+' '+(y-h*.40)+'L'+(x+w)+' '+(y+1),null,ink,soft?2.6:2.1);
  p('M'+(x+1)+' '+(y+1)+'Q'+(x+w*.55)+' '+(y+h*.63)+' '+(x+w-1)+' '+(y+1),null,ss,1.15);
  if(soft)p('M'+(x+w-2)+' '+(y-1)+'L'+(x+w+2)+' '+(y-4),null,ink,1.8);
 }
 drawEye(45,71,24,open*.84);drawEye(84,65,32,open);
 const thick=v.brow==='Grossas'?3.6:2.0,arch=v.brow==='Arqueadas'?6:2;
 p('M45 60Q55 '+(53-arch)+' 68 59 M84 54Q99 '+(44-arch)+' 115 52',null,hs,thick);
 // Nose bridge, nostril and expressive smile.
 const nx=v.nose==='Largo'?9:v.nose==='Reto'?4:6;
 p('M74 65Q71 75 '+(70-nx)+' 81 Q'+(65-nx)+' 85 72 88Q79 90 83 85',sh);
 p('M74 72Q70 78 '+(70-nx)+' 81Q'+(66-nx)+' 85 72 87',null,ss,1.6);p('M69 81Q74 77 79 81',null,hi,2);p('M74 86Q77 85 79 87',null,ss,1.7);
 if(v.mouth==='Sorriso com dentes'){
  p('M57 99Q72 104 91 96Q96 94 99 92Q93 105 80 109Q67 110 60 104Z','#41252c');
  p('M61 101Q76 104 91 98L86 104Q72 108 65 105Z','#f7e6d2');p('M75 103L76 107',null,'#9e807a',.8);
  p('M57 99L54 97 M99 92L101 90',null,ss,1.6);
 }else if(v.mouth==='Sorriso')p('M57 99Q74 107 97 94',null,'#633738',2);
 else p(v.mouth==='Séria'?'M60 104Q76 98 95 101':'M60 102Q77 104 94 99',null,'#684042',1.8);
 p('M71 114Q80 116 88 112',null,sh,1.5);
 if(v.marks.includes('Sardas'))for(const [x,y] of [[47,82],[51,85],[55,81],[58,87],[62,83],[66,86],[70,81],[84,80],[89,82],[93,78],[96,84],[100,80],[105,82],[109,78],[112,85],[115,82],[98,89],[57,90]])rect(x,y,1+(x%3===0?.5:0),1.3,mix(sh,ss,.3));
 if(v.marks.includes('Cicatriz'))p('M90 38L85 44 91 45 86 51',null,ss,1.6);
 if(elder){p('M43 76L49 79 M112 73L120 70 M52 94L49 98 M96 94L103 97 M71 46L80 44',null,sh,1.4)}
 // Hair fronts: custom silhouette and overlapping locks with interior highlight ribbons.
 if(v.hair!=='Calvo'){
 const volume=(v.volume-50)/18;c.save();c.translate(0,-volume);
 const shape={
 Desgrenhado:'M38 77Q24 66 31 49Q18 48 18 36Q28 45 40 29Q30 26 33 16Q43 23 55 15Q69 7 83 12Q74 3 87 5Q106 4 113 19Q125 9 134 20Q151 22 153 36L163 35Q163 48 151 53Q164 62 152 72Q162 79 149 86L139 79 134 63Q118 57 113 42Q110 52 102 56L97 41Q92 55 81 59L81 46Q70 57 63 57L66 44Q57 58 46 62L43 82Z',
 Curto:'M38 77Q24 62 32 37Q43 15 78 13Q112 8 139 29Q155 45 147 68L138 78 133 61Q119 52 113 38Q93 42 81 34Q63 48 48 56L42 79Z',
 Repartido:'M37 78Q23 62 32 35Q44 13 79 13Q104 3 128 20Q155 36 149 65L138 78 132 57Q104 49 96 27Q79 48 52 55L43 79Z',
 Longo:'M38 93Q21 69 29 36Q43 11 80 13Q119 5 143 28Q160 52 152 89L139 101 133 64Q109 50 97 27Q76 51 53 57L45 91Z',
 Ondulado:'M37 92Q21 80 26 63Q15 51 28 39Q25 21 46 18Q64 5 83 15Q103 5 124 17Q144 15 149 35Q164 44 155 61Q166 77 147 94L137 100 133 65Q107 52 97 30Q76 52 52 57L44 90Z',
 Cacheado:'M38 89Q20 87 24 70Q10 59 24 44Q16 29 36 25Q35 9 56 13Q67 0 85 12Q106 1 118 15Q139 8 149 28Q166 34 157 52Q170 67 151 83L139 99 131 65Q111 56 97 33Q77 56 53 56L45 89Z',
 Coque:'M37 77Q24 63 32 39Q41 16 75 15Q71 1 92 1Q117 1 119 18Q150 26 150 59L139 76 132 61Q110 53 96 27Q78 49 50 56L43 80Z',
 Tranças:'M36 79Q23 63 31 37Q43 12 80 13Q114 7 139 28Q155 43 147 68L136 82 132 62Q111 53 97 27Q77 50 51 57L43 82Z'
 }[v.hair];
 p(shape,hair,ink,3);c.save();c.clip(new Path2D(shape));
 // Large masses of shadow, followed by tapered strands and reflected light.
 p('M20 63Q40 56 53 36Q47 59 37 82L25 86Z',hs);p('M110 20Q146 31 156 56L161 86 140 91Q146 63 125 49Z',hs);
 p('M40 32Q54 14 81 17Q62 22 52 43Q46 48 36 52Q42 42 40 32Z',hm);
 p('M58 40Q72 15 90 17Q85 30 72 43L62 54Q68 41 58 40Z',hd);
 p('M83 18Q99 8 110 25Q112 34 105 43Q107 26 92 24Z',hm);
 p('M112 25Q133 20 145 42Q134 35 120 34L127 49Q113 40 112 25Z',hm);
 p('M43 32Q59 17 73 21Q55 26 47 40L37 45Z',hl);
 p('M81 16Q95 11 102 21L90 18 82 23Z',hl);
 p('M117 23Q134 24 143 35L135 32 122 29Z',mix(hl,hm,.35));
 p('M53 38Q67 26 73 21M69 46Q80 32 82 25M99 27Q104 35 100 43M120 39Q132 46 137 58',null,hs,1.7);
 if(v.hair==='Desgrenhado'){p('M27 39Q42 39 48 27Q45 41 33 47Z',hm);p('M52 19Q69 10 82 15Q66 15 57 22Z',hl);p('M139 53Q155 57 151 67L143 63Z',hm)}
 if(v.hair==='Cacheado'||v.hair==='Ondulado'){
  for(const [x,y,r] of [[35,38,10],[49,23,10],[72,17,10],[118,23,10],[140,41,10],[143,63,8]]){p('M'+(x-r)+' '+y+'Q'+x+' '+(y-r*1.5)+' '+(x+r)+' '+y+'Q'+(x+3)+' '+(y+r)+' '+(x-r)+' '+y,hm,hs,1.4);p('M'+(x-r+3)+' '+(y-2)+'Q'+x+' '+(y-r)+' '+(x+r-3)+' '+(y-2),null,hl,1.5)}
 }
 if(v.hair==='Coque')p('M76 15Q91 -1 111 11L106 16Q93 9 83 19Z',hl);
 c.restore();
 if(v.hair==='Tranças')for(const x of [41,143]){for(let y=76;y<143;y+=10){p('M'+(x-5)+' '+(y-4)+'Q'+(x+7)+' '+(y-8)+' '+(x+7)+' '+(y+3)+'L'+x+' '+(y+8)+'Q'+(x-9)+' '+(y+3)+' '+(x-5)+' '+(y-4)+'Z',hair,hs,1.7);p('M'+(x-3)+' '+y+'L'+(x+3)+' '+(y-3),null,hl,1.5)}rect(x-4,139,10,3,trim)}
 if(v.ribbon!=='Nenhum'){const color={Dourado:'#d7a447',Azul:'#5a7ea9',Vermelho:'#b83f47'}[v.ribbon];p('M125 28L137 17 139 28 151 22 149 37 139 32 142 45 134 41 135 32 122 39Z',color,ink,1.6);p('M135 28L141 29 140 34 135 33Z',mix(color,'#f7d7a3',.5),ink,1)}
 c.restore();
 }
 if(v.beard!=='Nenhuma'){
  p(v.beard==='Longa'?'M43 98Q56 114 79 111Q102 109 130 94L128 121Q120 154 101 187Q70 178 58 150Z':'M44 100Q57 116 79 112Q105 109 129 95L121 116Q102 137 83 139Q59 129 48 117Z',hair,ink,2.4);
  p('M51 112Q65 136 79 146L72 130 59 115Z',hm);p('M105 118Q111 134 98 161L92 149 97 124Z',hm);p('M64 113Q82 119 99 107',null,hs,2.3);
 }
 if(v.glasses==='Redondos'){ell(57,70,15,12,'#ffffff00',ink,2.1);ell(99,64,19,15,'#ffffff00',ink,2.3);p('M72 68Q76 62 80 65 M118 62L136 75',null,ink,2);p('M45 65L51 60 M85 57L92 51',null,'#b7bdc5',1.2)}
 if(v.glasses==='Retangulares'){p('M42 59L73 57 72 80 43 82Z M81 53L118 49 117 75 83 78Z M73 66L81 64 M118 57L137 73',null,ink,2.2);p('M45 63L52 60 M85 57L94 55',null,'#b7bdc5',1.2)}
 // Pixel sampling: reduce subtle antialiasing at artwork boundaries; no blur on display.
 if(cache.size>=64)cache.delete(cache.keys().next().value);const saved=document.createElement('canvas');saved.width=SIZE;saved.height=SIZE;saved.getContext('2d').drawImage(canvas,0,0);cache.set(key,saved);return canvas
}
export function pixelPortrait(recipe,name='',className='portrait pixel-portrait'){const cv=document.createElement('canvas');cv.className=className+' pixel-portrait';cv.setAttribute('role','img');cv.setAttribute('aria-label',name?'Retrato de '+name:'Retrato personalizado');return drawPortrait(cv,recipe)}
export function npcPortrait(name){return pixelPortrait(npcVisual(name),name)}
