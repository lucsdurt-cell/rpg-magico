import {el,button,portrait} from './elements.js';
import {sections} from '../../data/demo.js';
export function campaignShell(o){
 const {left,right,active,choose,closeLeft,closeRight,toggleLeft,toggleRight,toggleReading,openSettings,openMenu,reading,identity,meta,context,content}=o;
 const item=label=>button(label,()=>choose(label),{'aria-current':active===label?'page':null,disabled:!!o.busy&&label!=='História'});
 const nav=el('nav',{class:'sidebar',hidden:!left,'aria-label':'Navegação da campanha',id:'left-panel'},button('Fechar navegação',closeLeft,{class:'mobile-close'}),item('História'),sections.map(([heading,items])=>[el('h3',{},heading),items.map(item)]));
 const aside=el('aside',{class:'context',id:'right-panel',hidden:!right,'aria-label':'Contexto'},button('Fechar contexto',closeRight,{class:'mobile-close'}),el('h2',{},'Contexto'),context);
 return el('div',{class:'campaign-shell'},el('header',{class:'top'},button('☰',toggleLeft,{'aria-label':'Alternar navegação','aria-expanded':left,'aria-controls':'left-panel',disabled:reading}),o.avatar||portrait(identity.name),el('div',{class:'identity'},el('strong',{},identity.name),el('small',{},identity.subtitle)),el('span',{class:'badge'},o.badge),el('span',{class:'muted'},o.theme),el('div',{class:'top-meta'},meta.map(x=>el('span',{},x))),button(reading?'Sair da leitura':'Leitura',toggleReading),button('Contexto',toggleRight,{'aria-expanded':right,'aria-controls':'right-panel',disabled:reading}),button('⚙',openSettings,{'aria-label':'Configurações',disabled:!!o.busy}),button('⌂',openMenu,{'aria-label':'Menu principal',disabled:!!o.busy})),el('div',{class:'shell'+(!left?' hide-left':'')+(!right?' hide-right':'')},nav,el('main',{class:'central',id:'main-content',tabindex:'-1'},content),aside))
}
