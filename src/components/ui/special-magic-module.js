import {el,button,panel,field,select,meter} from './elements-110.js';
import {specialView,specialReason,currentHair} from '../../engine/special-magic.js';
import {hairColors} from '../../data/special-magic.js';
import {fromMinute} from '../../engine/calendar.js';
const info=t=>el('p',{class:'muted'},t);
export function specialMagicModule(o){
 const {data,runTime,busy}=o,s=data.state,d=data.development;
 const blocked=busy||!!data.pending||['running','paused','interrupted'].includes(s.plan?.status);
 const minutes=select([['15','15 minutos'],['30','30 minutos'],['60','60 minutos'],['120','120 minutos']],'30',()=>{});
 const color=select(hairColors.map(c=>[c,c]),'Azul',()=>{});
 const action=(label,cmd)=>{const reason=specialReason(s,d,cmd);return el('div',{},reason?info(reason):null,button(label,()=>runTime({...cmd,...(cmd.type==='magicSpecialSession'?{minutes:Number(minutes.value)}:cmd.type==='magicSpecialHair'?{color:color.value}:{})}),{disabled:blocked||!!reason}))};
 const active=currentHair(s.magic,s.now);
 return el('section',{class:'module-screen','data-module':'Magias especiais'},el('header',{class:'module-heading'},el('p',{class:'eyebrow'},'Desenvolvimento mágico · 13'),el('h1',{},'Magias especiais'),info('Fundamentos independentes. Predisposição não equivale a maestria. Apenas a metamorfomagia capilar possui efeito temporário nesta versão.')),panel(field('Duração da sessão',minutes),info('As sessões usam o relógio central e respeitam compromissos e fadiga.')),el('div',{class:'module-grid'},specialView(s,d).map(p=>panel(el('h2',{},p.name),info(p.scope),p.natural?info('Predisposição natural registrada.'):null,meter('Teoria preparatória',p.record.theory,100),meter('Prática preparatória',p.record.practice,100),info(p.record.studySessions+' estudos · '+p.record.practiceSessions+' exercícios'),action('Estudar fundamentos',{type:'magicSpecialSession',entity:p.id,mode:'theory',minutes:30}),action('Praticar fundamentos',{type:'magicSpecialSession',entity:p.id,mode:'practice',minutes:30}),p.id==='metamorph'?el('div',{},info(active?'Cor temporária: '+active+' até '+fromMinute(s.magic.special.hair.until).time:'Aparência original ativa.'),field('Cor desejada',color),action('Alterar cor do cabelo',{type:'magicSpecialHair',entity:p.id,color:'Azul'}),button('Reverter aparência',()=>runTime({type:'magicSpecialRevert'}),{disabled:blocked||!active})):null))))
}
