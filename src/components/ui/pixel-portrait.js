import {validVisual,palettes,options,npcVisual,presetVisual} from '../../engine/portraits.js';
const colors={'Neutra':['#535466','#bcbaa9'],'Grifinória':['#9c2529','#e3a331'],'Corvinal':['#2e5185','#c5a779'],'Lufa-Lufa':['#aa8129','#282326'],'Sonserina':['#2c674c','#b9c9ba']};
function shade(hex,amount){const n=parseInt(hex.slice(1),16);return '#'+[n>>16,(n>>8)&255,n&255].map(x=>Math.round(Math.max(0,Math.min(255,x+amount))).toString(16).padStart(2,'0')).join('')}
const cache=new Map();
export function drawPortrait(canvas,recipe){
 const v=validVisual(recipe)?recipe:presetVisual();canvas.width=160;canvas.height=160;
 const c=canvas.getContext('2d');if(!c)return canvas;c.imageSmoothingEnabled=false;
 const key=JSON.stringify(v);if(cache.has(key)){c.drawImage(cache.get(key),0,0);return canvas}
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const path=(d,fill,stroke=null,width=2)=>{const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke(p)}};
 const oval=(x,y,rx,ry,fill,stroke=null,w=1)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}};
 const skin=palettes.skin[options.skin.indexOf(v.skin)],hair=palettes.hairColor[options.hairColor.indexOf(v.hairColor)],eye=palettes.eyes[options.eyes.indexOf(v.eyes)],ink='#1b1721',dark=shade(hair,-23),mid=shade(hair,18),light=shade(hair,45),shadow=shade(skin,-35),deep=shade(skin,-60),highlight=shade(skin,20),[house,gold]=colors[v.house];
 // Background: castle stone, blue diamond windows, warm torch; optional other scenery.
 rect(0,0,160,160,'#302631');
 if(v.background==='Castelo'){
  for(let x=-8;x<160;x+=38){path('M'+x+' 130V44 Q'+(x+19)+' -12 '+(x+38)+' 44 V130Z','#55404a','#251f2a',4);path('M'+(x+5)+' 122V44 Q'+(x+19)+' 0 '+(x+33)+' 44 V122Z','#54789e','#201f2d',3);for(let y=5;y<125;y+=16){path('M'+(x+5)+' '+y+' L'+(x+33)+' '+(y+26),null,'#292636',2);path('M'+(x+33)+' '+y+' L'+(x+5)+' '+(y+26),null,'#292636',2)}rect(x-2,0,5,160,'#6e4a4b')}
  rect(0,123,160,7,'#735052');rect(0,130,160,4,'#30252d');path('M145 40L142 22 148 29 151 14 154 31 157 23 158 43Z','#f0a439');path('M147 41L151 25 155 42Z','#ffe8a1');rect(144,44,14,4,'#251d26');
 }else if(v.background==='Biblioteca'){for(let y=10;y<150;y+=32){for(let x=4;x<160;x+=11)rect(x,y,8,23,['#8d5144','#5d656e','#b38b4e','#3c6557'][((x+y)%4)]);rect(0,y+24,160,5,'#684333')}}else if(v.background==='Floresta'){rect(0,0,160,160,'#324b4e');for(let x=2;x<160;x+=27){path('M'+x+' 140L'+(x+10)+' 0 '+(x+18)+' 140Z','#23383b');oval(x+8,25,23,32,'#385451')}}else{rect(0,0,160,160,'#353745');rect(6,6,148,148,'#454756')}
 const youth=['Menino','Menina','Andrógino'].includes(v.model),old=v.model==='Idoso',face=v.face==='Redondo'?'M48 48 Q42 61 44 82 Q44 109 68 119 Q89 128 111 108 Q126 94 124 68 Q123 42 98 38 Q63 30 48 48Z':v.face==='Angular'?'M48 45L43 81 51 108 76 121 107 111 123 85 121 49 96 35 66 36Z':v.face==='Alongado'?'M50 41 Q38 72 48 101 Q61 126 83 127 Q110 120 122 94 Q129 54 110 40 Q79 25 50 41Z':'M49 43 Q39 66 46 94 Q59 119 81 121 Q111 117 123 91 Q132 61 116 42 Q82 24 49 43Z';
 const long=['Longo','Tranças','Ondulado','Cacheado'].includes(v.hair);
 if(long){path('M42 26Q67 2 103 16 Q138 22 139 55 L141 131 119 142 30 134 Q23 100 27 59Z',dark,ink,3);path('M34 53Q32 98 40 129L51 129 48 45Z',mid);path('M124 41Q138 91 131 128L119 132 117 53Z',mid)}
 // Silhouette, cloak shoulders, collar and neck.
 path('M0 160Q4 131 29 122L59 112 101 113 134 127Q153 136 160 160Z','#292630',ink,3);
 path('M57 101L58 120 80 140 103 118 101 96Z',skin,ink,2);path('M59 109L97 102 98 119 77 129 59 119Z',shadow);
 const robe=v.outfit==='Casual'?'#655044':v.outfit==='Vestes de professor'?'#39303e':'#2d2933';
 path('M1 160Q7 134 31 125L55 118 78 145 106 118 135 129Q151 138 159 160Z',robe,ink,3);
 path('M12 160L29 134 43 129 33 160Z',shade(robe,19));path('M126 160L117 132 134 137 149 160Z',shade(robe,16));
 if(v.outfit==='Uniforme'||v.outfit==='Capa'){path('M14 143Q24 116 55 114L78 143 57 150 40 133 22 145Z',house,ink,2);path('M103 113Q139 118 148 146L129 137 119 148 82 142Z',house,ink,2);path('M22 132Q35 119 51 119L60 128 41 125Z',shade(house,35));path('M108 120L133 132 136 138 112 129Z',shade(house,-32));path('M54 116L78 139 103 115 112 127 86 160 68 160 48 129Z','#69606a',ink,2);path('M52 119L78 137 104 118 99 130 78 148 59 132Z','#eee1d0',ink,2);path('M72 133L82 132 87 139 81 144 89 160 72 160 76 144 69 139Z',house,ink,1);path('M75 135L82 134 86 138 73 143Z',gold);path('M77 148L84 151 85 156 73 152Z',gold);path('M55 137L78 156 102 136',null,gold,3);path('M119 139L135 139 135 150Q128 158 119 150Z',house,gold,1.5);path('M127 141L129 145 133 146 129 148 127 152 125 148 122 146 125 145Z',gold)}
 // Ear, skin and cel shading.
 oval(124,81,10,13,skin,ink,2);path('M126 73Q135 77 126 87L123 84 129 78Z',deep);oval(44,80,7,11,shadow,ink,2);
 path(face,skin,ink,3);path('M48 52Q44 75 50 92 Q60 111 79 114Q102 118 118 96 Q108 121 81 123Q52 117 45 91L44 70Z',shadow);path('M51 51Q64 38 82 43L64 50 55 64Z',highlight);path('M109 52Q119 66 116 79L121 80 124 62Z',shadow);
 // Eyes, eyebrows, nose, mouth. Slight three-quarter asymmetry.
 const ey=v.eyeShape==='Estreitos'?5:v.eyeShape==='Amendoados'?7:9;
 path('M51 68 Q63 '+(57-ey/2)+' 75 68 Q64 '+(70+ey)+' 52 71Z','#fff1dd',ink,2);
 path('M84 65 Q100 '+(54-ey/2)+' 114 65 Q101 '+(68+ey)+' 85 70Z','#fff1dd',ink,2);
 oval(64,67,4.5,ey*.66,eye);oval(99,64,5.5,ey*.71,eye);oval(64,67,2.5,ey*.51,ink);oval(99,64,3,ey*.5,ink);rect(62,63,2,3,'#fff7e6');rect(97,59,2,3,'#fff7e6');
 path(v.brow==='Arqueadas'?'M51 57Q64 48 75 57 M84 55Q101 44 113 54':v.brow==='Grossas'?'M51 57Q65 52 75 58 M84 55Q100 49 113 54':'M52 57Q65 53 75 58 M85 55Q100 51 113 55',null,dark,v.brow==='Grossas'?4:2.5);
 const nx=v.nose==='Largo'?11:v.nose==='Reto'?6:8;path('M78 69Q72 82 '+(77-nx/2)+' 84 Q81 91 '+(77+nx)+' 84',null,deep,1.8);path('M74 80Q79 77 82 81',null,highlight,2);
 if(v.mouth==='Sorriso com dentes'){path('M66 98Q81 103 97 94 Q90 112 73 105Z',ink);path('M70 99Q83 102 94 97L90 103 74 104Z','#fff1db');rect(82,100,1,4,'#866a62')}else if(v.mouth==='Sorriso')path('M67 98Q83 107 98 95',null,'#64372f',2.5);else path(v.mouth==='Séria'?'M68 103Q82 97 97 100':'M68 100Q82 102 97 99',null,'#64372f',2);
 path('M78 110L88 109',null,shadow,2);
 if(v.marks.includes('Sardas'))for(const [x,y] of [[54,80],[58,84],[62,81],[67,85],[70,80],[55,87],[91,79],[95,84],[100,78],[104,83],[109,80],[97,87],[106,88]])rect(x,y,1.5,1.5,deep);
 if(v.marks.includes('Cicatriz'))path('M87 44L83 49 89 50 85 56',null,deep,2);
 if(old){path('M55 75L61 78 M108 74L114 71 M66 105L63 109 M100 99L104 104 M73 49L84 48',null,shadow,1.4)}
 // Layered hairstyle. Each silhouette is drawn at the same anchors.
 if(v.hair!=='Calvo'){
 const vol=(v.volume-50)/12;c.save();c.translate(0,-vol);
 const styles={
 'Desgrenhado':'M30 62Q20 44 31 29L23 22 42 25Q44 8 60 12L57 2 76 11Q87 0 102 13L111 6 116 19Q137 15 140 36L151 35 140 48 148 62 133 62 135 76 122 67 115 46Q105 40 97 32L96 49 85 41 79 55 69 39 60 54 52 46 42 71 34 68Z',
 'Curto':'M33 60Q22 31 46 17Q78 3 111 17Q136 23 139 44L129 63 123 64 117 43Q94 37 82 29L58 44 49 41 40 63Z',
 'Repartido':'M33 62Q24 31 49 16Q77 4 94 14Q116 10 132 30Q140 44 130 65L122 65 116 38Q93 39 86 22Q75 42 51 45L41 68Z',
 'Longo':'M29 80Q18 41 40 19Q66 3 93 15Q127 9 141 45L139 99 124 98 119 49Q98 39 88 25Q80 44 55 49L45 92 31 97Z',
 'Ondulado':'M30 79Q13 56 29 38Q24 18 47 17Q53 3 80 12Q101 1 120 17Q146 23 139 46Q154 65 137 83L124 97 119 51Q99 44 90 27Q78 46 56 48L44 94Z',
 'Cacheado':'M28 74Q13 62 23 47Q13 29 33 25Q31 8 52 12Q63 -1 81 12Q100 0 114 15Q139 8 141 30Q156 37 145 53Q155 71 135 85L124 93 115 51 99 40 88 30Q75 50 56 45L44 80 39 98Z',
 'Coque':'M31 68Q18 41 37 22Q49 8 70 12Q66 -3 87 0Q108 1 109 15Q136 15 141 37L129 66 121 66 116 43Q102 38 91 25Q73 45 53 45L42 73Z',
 'Tranças':'M30 70Q18 42 36 23Q67 3 94 14Q126 11 140 35L130 66 119 71 117 44Q96 39 88 25Q78 43 54 48L43 78Z'};
 path(styles[v.hair],hair,ink,3);
 path('M35 38Q48 16 71 18Q57 21 47 37L40 47Z',mid);path('M55 19Q72 9 83 19Q67 18 58 32Z',light);
 path('M91 17Q119 17 130 39L118 32 102 28Z',mid);path('M100 25Q122 29 128 43',null,light,2);
 path('M47 31Q60 24 70 21 M55 37Q72 28 78 19 M104 37Q119 42 122 51',null,dark,2);
 if(v.hair==='Cacheado'||v.hair==='Ondulado'){for(const [x,y,r] of [[31,39,8],[42,23,9],[57,17,10],[111,22,10],[130,37,9],[135,57,8]]){oval(x,y,r,r-1,mid,dark,1.7);path('M'+(x-3)+' '+(y-3)+'Q'+(x+5)+' '+(y-6)+' '+(x+4)+' '+(y+2),null,light,1.4)}}
 if(v.hair==='Tranças'){for(const x of [34,126])for(let y=73;y<127;y+=8){oval(x+(y%2?1:-1),y,6,5,mid,ink,1.3);path('M'+(x-3)+' '+(y-2)+'L'+(x+2)+' '+(y+1),null,light,1)}}
 if(v.hair==='Coque'){oval(89,11,17,11,hair,ink,2);path('M76 12Q89 1 101 10',null,light,2)}
 if(v.ribbon!=='Nenhum'){const color={Dourado:'#d4a03c',Azul:'#5b83b9',Vermelho:'#bd343b'}[v.ribbon];path('M108 20L118 12 120 24 135 19 132 33 121 28 125 43 117 39 114 27Z',color,ink,1.6)}
 c.restore();
 }
 if(v.beard!=='Nenhuma'){path(v.beard==='Longa'?'M47 97Q65 107 78 106 Q103 104 119 96 L117 131 97 159 67 149 48 121Z':'M51 99Q75 114 101 104L116 96 110 118 86 132 61 120Z',hair,ink,2);path('M65 116L79 135 87 143 M100 114L96 137',null,mid,2);path('M68 98Q81 101 94 97',null,deep,2)}
 if(v.glasses!=='Sem óculos'){if(v.glasses==='Redondos'){oval(64,67,14,12,'#ffffff00',ink,2.5);oval(99,65,15,13,'#ffffff00',ink,2.5);path('M78 66Q82 62 84 65 M114 63L125 69',null,ink,2)}else{path('M50 57H77V77H50Z M84 55H114V75H84Z M77 65H84 M114 61L125 67',null,ink,2.5)}}
 // Keep native pixel canvas, cache only a bounded number of distinct portraits.
 if(cache.size>=96)cache.delete(cache.keys().next().value);const saved=document.createElement('canvas');saved.width=160;saved.height=160;saved.getContext('2d').drawImage(canvas,0,0);cache.set(key,saved);return canvas
}
export function pixelPortrait(recipe,name='',className='portrait pixel-portrait'){const cv=document.createElement('canvas');cv.className=className+' pixel-portrait';cv.setAttribute('role','img');cv.setAttribute('aria-label',name?'Retrato de '+name:'Retrato personalizado');return drawPortrait(cv,recipe)}
export function npcPortrait(name){return pixelPortrait(npcVisual(name),name)}
