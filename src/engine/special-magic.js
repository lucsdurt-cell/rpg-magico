import {specialPaths,specialPath,hairColors} from '../data/special-magic.js';
import {applyOperation,effective} from './development.js';
import {isTime} from './calendar.js';
const pct=x=>Number.isFinite(x)&&x>=0&&x<=100,integer=x=>Number.isSafeInteger(x)&&x>=0,round=x=>Math.round(Math.max(0,Math.min(100,x))*100)/100;
const blank=()=>({theory:0,practice:0,studySessions:0,practiceSessions:0,minutes:0,last:null});
export const hasNaturalTalent=(d,id)=>d.talents.some(t=>t.id===id&&t.implementation!=='descritivo');
export function validSpecial(m,now,created){try{return m===undefined||m.version===1&&m.records&&Object.keys(m.records).every(id=>{const r=m.records[id];return !!specialPath(id)&&pct(r.theory)&&pct(r.practice)&&integer(r.studySessions)&&integer(r.practiceSessions)&&integer(r.minutes)&&(r.studySessions>0||r.theory===0)&&(r.practiceSessions>0||r.practice===0)&&r.minutes>=(r.studySessions+r.practiceSessions)*5&&isTime(r.last)&&r.last>=created&&r.last<=now})&&(m.hair===null||hairColors.includes(m.hair.color)&&isTime(m.hair.since)&&isTime(m.hair.until)&&m.hair.since>=created&&m.hair.since<=now&&m.hair.until===m.hair.since+60&&(m.records.metamorph?.practice??0)>=20&&(m.records.metamorph?.practiceSessions??0)>=3)}catch{return false}}
export function specialReason(s,d,cmd){
 const p=specialPath(cmd.entity);if(!s.magic||!p)return 'Caminho desconhecido';
 if(p.talent&&!hasNaturalTalent(d,p.talent))return 'Requer predisposição natural de metamorfomago';
 const r=s.magic.special?.records[p.id]??blank();
 if(cmd.type==='magicSpecialHair'){if(p.id!=='metamorph'||!hairColors.includes(cmd.color))return 'Alteração de aparência inválida';if(r.practice<20||r.practiceSessions<3)return 'Desenvolva controle inicial até 20 e três sessões';if(s.magic.special.hair?.until>s.now)return 'Aguarde a reversão ou encerre a alteração atual';return null}
 if(cmd.type!=='magicSpecialSession'||!['theory','practice'].includes(cmd.mode)||!Number.isSafeInteger(cmd.minutes)||cmd.minutes<15||cmd.minutes>120)return 'Sessão inválida';
 if(p.unit&&(s.academy?.player?.knowledge[p.unit]?.theory??0)<70)return 'Compreenda o fundamento curricular correspondente até 70%';
 if(p.skill&&(s.magic.skills[p.skill]?.practice??0)<10&&!(p.id==='legilimency'&&hasNaturalTalent(d,'legilimency')))return 'Desenvolva a habilidade mental relacionada até 10';
 if(cmd.mode==='practice'&&r.theory<20)return 'Estude os fundamentos específicos até 20';
 return null
}
export function specialSession(s,d,cmd,operationId){
 const reason=specialReason(s,d,cmd);if(reason)return {ok:false,reason};
 const p=specialPath(cmd.entity),hair=cmd.type==='magicSpecialHair',minutes=hair?5:cmd.minutes,practice=hair||cmd.mode==='practice',activity=practice?(p.id==='metamorph'?'precision':'focus'):'reading';
 const result=applyOperation(d,{id:operationId,campaignId:d.campaignId,revision:d.revision,type:'training',activity,method:'basic',intensity:'Leve',minutes,challenge:p.id==='metamorph'?1:1.5});
 if(!result.ok)return result;
 const m=s.magic.special??={version:1,records:{},hair:null};
 if(hair){m.hair={color:cmd.color,since:s.now+5,until:s.now+65};return result}
 const r=m.records[p.id]??=blank(),effort=minutes/15*(1-Math.max(...Object.values(result.state.fatigue))/125),a=effective(d,practice?'Controle':'Inteligência');
 const key=practice?'practice':'theory',count=practice?'practiceSessions':'studySessions';
 r[key]=round(r[key]+effort*(1-r[key]/110)*(1+a/(a+30))/(1+r[count]/80));r[count]++;r.minutes+=minutes;r.last=s.now+minutes;return result
}
export function currentHair(m,now){const h=m?.special?.hair;return h&&h.since<=now&&now<h.until?h.color:null}
export function endSpecialHair(s,d){if(!hasNaturalTalent(d,'metamorph')||!currentHair(s.magic,s.now))throw Error('Nenhuma alteração ativa');s.magic.special.hair=null}
export function specialView(s,d){return specialPaths.map(p=>({...p,natural:!!p.talent&&hasNaturalTalent(d,p.talent)||p.id==='legilimency'&&hasNaturalTalent(d,'legilimency'),record:s.magic?.special?.records[p.id]??blank()}))}
