import {npcPortrait} from './portrait-art-109.js';
export function el(tag,attrs={},...children){const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(v===null||v===undefined)continue;if(k.startsWith('aria-')){n.setAttribute(k,String(v));continue}if(v===false)continue;if(k.startsWith('on')&&typeof v==='function')n.addEventListener(k.slice(2),v);else if(k==='class')n.className=v;else if(k==='text')n.textContent=v;else if(v===true)n.setAttribute(k,'');else n.setAttribute(k,String(v))}for(const c of children.flat(Infinity))if(c!==null&&c!==undefined)n.append(c instanceof Node?c:document.createTextNode(String(c)));return n}
export function button(label,fn,opts={}){return el('button',{type:'button',onclick:fn,...opts},label)}
export const panel=(...c)=>el('section',{class:'panel'},...c);
export const empty=(title,description)=>panel(el('h2',{},title),el('p',{class:'muted'},description));
export function portrait(name){return npcPortrait(name)}
export function meter(label,value,max){if(!Number.isFinite(value)||!Number.isFinite(max)||max<=0)return el('p',{class:'muted'},label+': não implementado');const p=Math.min(100,Math.max(0,value/max*100));const fill=el('span',{});fill.style.width=p+'%';return el('div',{},el('small',{},label+' · '+value+'/'+max),el('div',{class:'meter',role:'progressbar','aria-label':label,'aria-valuenow':Math.max(0,Math.min(max,value)),'aria-valuemin':0,'aria-valuemax':max},fill))}
export function field(label,control){const id=control.id||('field-'+label.toLowerCase().replace(/[^a-z0-9]/g,'-'));control.id=id;return el('div',{},el('label',{for:id},label),control)}
export function select(options,value,fn){const n=el('select',{onchange:e=>fn(e.target.value)},options.map(([v,l])=>el('option',{value:v},l)));n.value=value;return n}
export function toggle(label,checked,fn){const n=el('input',{type:'checkbox',onchange:e=>fn(e.target.checked)});n.checked=checked;return el('label',{},n,' '+label)}
