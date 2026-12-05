import {injuryEvidence} from './injuries.js';
import {subjects,houses,books,gradeBands} from '../data/academy.js';
import {characters} from '../data/lore/characters.js';
import {DAY,MAX_TIME,isTime,toMinute,fromMinute,schoolPeriod,ageAtTime} from './calendar.js';
import {applyOperation,effective} from './development.js';
import {campaignEntityStatus} from './history.js';
const bySubject=new Map(subjects.map(x=>[x.id,x])),units=new Map(subjects.flatMap(s=>s.units.map(u=>[u.id,{...u,subject:s.id}]))),ref=new Map(characters.map(c=>[c.id,c]));
const clone=x=>JSON.parse(JSON.stringify(x)),int=(x,a=0,b=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=a&&x<=b,clamp=x=>Math.max(0,Math.min(100,x));
const normal=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const date=(y,md,time='00:00')=>toMinute(String(y).padStart(4,'0')+'-'+md,time);
const yearAt=t=>{const d=fromMinute(t);return d.year-(d.month<9?1:0)};
const houseNames=houses.map(h=>h.name);
const profile=id=>bySubject.get(id);
const term=at=>schoolPeriod(at)==='Período letivo'&&fromMinute(at).month!==6;
const theoretical=id=>['history','astronomy','arithmancy','runes','divination','muggles'].includes(id);
const schoolOpen=h=>h?.facts?.['school.active']!==false;
const emptyPoints=()=>Object.fromEntries(houses.map(h=>[h.name,0]));
const freshLearner=()=>({knowledge:{},attendance:{},exams:[],assignments:{},sessions:0});
function schoolLocation(location){const n=normal(location);return !/expresso|estacao|trem|plataforma/.test(n)&&/hogwarts|sala comunal|dormitorio|sala de aula|salao principal|estufa/.test(n)}
export function chooseHouse(education,personality,seed){
 if(houseNames.includes(education.house)&&education.selection==='Definida')return education.house;
 const words=normal([personality?.values,personality?.interests,personality?.motives].join(' '));
 return houses.map(h=>({name:h.name,score:h.values.filter(v=>words.includes(normal(v))).length*3+(education.housePreference===h.name?5:0)+(hash(seed+':house:'+h.id)%100)/100})).sort((a,b)=>b.score-a.score)[0].name
}
export function initAcademy(c,now,{migration=false}={}){
 const edu=c.character.education??{},loc=c.startingContext?.location??c.configuration.location??'Local não registrado',scenario=c.startingContext?.scenario??'';
 const eligible=edu.school==='Hogwarts'&&ageAtTime(c.character.identity.birth,now)>=11&&ageAtTime(c.character.identity.birth,now)<18;
 const onCampus=eligible&&schoolLocation(loc)&&['Chegada a Hogwarts','Durante o ano letivo'].includes(scenario)&&!migration;
 return {version:1,campaignId:c.id,created:now,seed:String(c.configuration.seed??c.id).slice(0,200),profile:'hogwarts-v1',configured:edu.school==='Hogwarts',location:loc.slice(0,1000),birth:c.character.identity.birth,house:edu.house??null,preference:edu.housePreference??null,selection:edu.selection??'Não aplicável',personality:[c.character.personality?.values,c.character.personality?.interests,c.character.personality?.motives].join(' ').slice(0,2000),admission:onCampus?'eligible':eligible?'offered':'unavailable',enrollment:null,player:freshLearner(),students:{},years:{},points:{year:yearAt(now),totals:emptyPoints(),ledger:[],count:0},history:[],permissions:[],clubs:[],loan:null,lastLesson:null,auto:false,journey:null}
}
export function availableSubjects(year,electives=[]){return subjects.filter(s=>year>=s.firstYear&&year<=s.lastYear&&(s.category!=='Eletiva'||electives.includes(s.id)))}
export function timetable(year,electives=[]){
 if(!int(year,1,7))return [];
 return availableSubjects(year,electives).map(s=>{const i=subjects.indexOf(s),slot=(Math.floor(i/5)+year-1)%10;
 const day=s.id==='astronomy'?(year-1)%5:i%5,minute=s.id==='astronomy'?(year<=5?21:22)*60:[8,9,10,11,13,14,15,16,17,18][slot]*60;
 return {subject:s.id,teacher:s.teacher,weekday:day,minute,minutes:50,level:s.category==='Eletiva'?year-2:year,room:s.id==='astronomy'?'Torre de Astronomia':'Sala de '+s.name}
 }).sort((a,b)=>a.weekday-b.weekday||a.minute-b.minute)
}
export function timetableValid(){
 const all=Array.from({length:7},(_,i)=>timetable(i+1,subjects.filter(s=>s.category==='Eletiva').map(s=>s.id)).map(x=>({...x,year:i+1}))).flat();
 return all.every((a,i)=>all.slice(i+1).every(b=>a.weekday!==b.weekday||a.minute+a.minutes<=b.minute||b.minute+b.minutes<=a.minute||a.year!==b.year&&a.teacher!==b.teacher&&a.room!==b.room))
}
function yearRecord(a,y){return a.years[y]??(a.years[y]={year:y,lessons:0,cancelled:0,npcSessions:0,cup:null})}
function record(a,at,kind,text){a.history.push({at,kind,text});if(a.history.length>120)a.history.shift()}
export function finalizeCup(a,at){if(!a||!a.points.count||a.points.year<1||a.points.year>=9999)return;const p=a.points,end=date(p.year+1,'06-30','20:00');if(at<end||a.years[p.year]?.cup)return;const top=Math.max(...Object.values(p.totals)),winners=houseNames.filter(h=>p.totals[h]===top);yearRecord(a,p.year).cup={winners,totals:{...p.totals}};record(a,end,'cup','Resultado da Taça das Casas: '+winners.join(' e ')+'.')}
function rotate(a,y,at){if(y<=a.points.year)return;finalizeCup(a,at);a.points={year:y,totals:emptyPoints(),ledger:[],count:0}}
function award(a,at,house,student,teacher,reason,amount){
 if(!houseNames.includes(house)||!int(amount,1,10))return;
 rotate(a,yearAt(at),at);if(yearAt(at)!==a.points.year||a.years[a.points.year]?.cup)return;
 a.points.totals[house]+=amount;a.points.count++;a.points.ledger.push({at,house,student,teacher,reason,amount});if(a.points.ledger.length>100)a.points.ledger.shift()
}
// Conservative assignments: changing DADA staff is NOT automatically resolved by the canonical calendar.
export function teacherFor(subject,at,h){
 const d=profile(subject);if(!d||!schoolOpen(h))return null;const y=yearAt(at);
 if(y<1991||y>1997)return null;
 if(subject==='defence'&&y!==1991)return null;
 if(subject==='potions'&&y>=1996)return null;
 if(subject==='creatures'&&y<1993)return null;
 const c=ref.get(d.teacher);if(!c||h&&['dead','not-born'].includes(campaignEntityStatus(h,d.teacher,h.cursor)))return null;
 return {id:d.teacher,name:c.name,source:'Atribuição inicial aproximada; não constitui confirmação de contratação futura'}
}
export function knowledgeLabel(k){return !k?'Desconhecido':k.practice>=60&&k.theory>=80?'Consolidado':k.practice>0?'Praticado':k.theory>=70?'Compreendido':k.theory>=35?'Parcialmente compreendido':'Apresentado'}
function learn(l,u,d,mode,minutes,quality=1){
 const before=l.knowledge[u.id]??{theory:0,practice:0,minutes:0,sessions:0};
 const value=mode==='theory'?effective(d,'Inteligência'):effective(d,'Controle');
 const fatigue=Math.max(...Object.values(d.fatigue)),base=minutes/5*(1+.5*value/(value+20))*(1-fatigue/150)*quality/(1+.22*(u.level-1));
 const k={...before};k[mode]=Math.min(100,Math.round((k[mode]+Math.max(.1,base*(1-k[mode]/125)))*100)/100);k.minutes+=minutes;k.sessions++;l.knowledge[u.id]=k;l.sessions++;
 return k
}
export function canStudy(a,unit,mode='theory',learner=a.player){
 const u=units.get(unit);if(!u)return 'Unidade desconhecida.';
 if(!['theory','practice'].includes(mode))return 'Método inválido.';
 if(u.prerequisite&&(learner.knowledge[u.prerequisite]?.theory??0)<70)return 'Compreenda a unidade anterior antes de prosseguir.';
 if(learner===a.player&&u.restricted&&!a.permissions.includes(unit))return 'Material avançado exige autorização individual.';
 if(mode==='practice'&&theoretical(u.subject))return 'Esta unidade é teórica; utilize leitura ou revisão.';
 if(mode==='practice'&&(learner.knowledge[unit]?.theory??0)<70)return 'Compreenda a teoria antes de praticar.';
 return null
}
function progress(l,subject,level,d,mode,minutes,quality=1){
 const u=units.get(subject+'-'+level);if(!u)return null;return learn(l,u,d,mode,minutes,quality)
}
function currentUnit(l,subject,limit){
 const s=profile(subject);return s.units.find(u=>u.level<=limit&&(l.knowledge[u.id]?.theory??0)<70&&(!u.prerequisite||(l.knowledge[u.prerequisite]?.theory??0)>=70))??s.units[Math.min(limit,s.units.length)-1]
}
function attend(l,id,kind){const r=l.attendance[id]??{present:0,missed:0,cancelled:0};r[kind]++;l.attendance[id]=r}
export function grade(score){return gradeBands.find(([,min])=>score>=min)?.[0]??'T'}
export function evaluate(l,subject,level){
 const k=l.knowledge[subject+'-'+level]??{theory:0,practice:0};const s=profile(subject),theoryOnly=['history','astronomy','arithmancy','runes','divination','muggles'].includes(subject);
 const score=Math.round(theoryOnly?k.theory:k.theory*.65+k.practice*.35);
 return {subject,level,theory:k.theory,practice:k.practice,score,grade:grade(score),passed:score>=55}
}
function evaluateYear(a,l,year,level,electives,at,student){
 const key=year+'-'+level;if(l.exams.some(e=>e.key===key))return;
 const nom=l.exams.find(e=>e.kind==='NOM');const results=availableSubjects(level,electives).filter(s=>level<6||nom?.results.some(r=>r.subject===s.id&&r.passed)).map(s=>evaluate(l,s.id,s.category==='Eletiva'?level-2:level));
 l.exams.push({key,year,level,at,kind:level===5?'NOM':level===7?'NIEM':'Anual',results});
 if(l.exams.length>14)l.exams.shift();
 if(student==='player')record(a,at,'exam',(level===5?'NOMs':level===7?'NIEMs':'Avaliações anuais')+': '+results.filter(x=>x.passed).length+' de '+results.length+' disciplinas aprovadas.')
}
function eligiblePlayer(a,now){const e=a.enrollment;return e&&e.status==='active'&&now>=e.at&&yearAt(now)>=e.startYear&&yearAt(now)<e.startYear+7}
export function currentSchoolYear(a,now){return eligiblePlayer(a,now)?yearAt(now)-a.enrollment.startYear+1:null}
function subjectsFor(a,now){const y=currentSchoolYear(a,now);if(!y)return [];const nom=a.player.exams.find(e=>e.kind==='NOM');return timetable(y,a.enrollment.electives).filter(x=>y<6||nom?.results.some(r=>r.subject===x.subject&&r.passed))}
export function nextLesson(a,now,{any=false}={}){
 if(!a||!eligiblePlayer(a,now)||!any&&!a.auto)return null;
 // Find first valid occurrence using shared calendar. No separate school clock.
 const end=Math.min(MAX_TIME,now+400*DAY);let day=Math.floor(now/DAY)*DAY;
 while(day<=end){const y=currentSchoolYear(a,Math.max(day,now));if(y===null&&yearAt(day)>=a.enrollment.startYear+7)return null;
 if(y!==null&&term(day)){const weekday=fromMinute(day).weekday;for(const x of subjectsFor(a,Math.max(day,now))){if(x.weekday!==weekday)continue;const at=day+x.minute;if(at>=now&&at>a.lastLesson&&isTime(at+x.minutes))return {...x,at,end:at+x.minutes,year:y}}}
 day+=DAY;
 }return null
}
export function nextAcademyBoundary(a,now){
 if(!a?.enrollment||a.enrollment.status!=='active')return Infinity;
 const y=yearAt(now);if(y<1||y>9998)return Infinity;
 return [date(y+1,'06-15','08:00'),date(y+1,'09-01')].filter(t=>t>now).sort((a,b)=>a-b)[0]??Infinity
}
export function advancePlayerAcademy(a,h,from,to){
 if(!a?.enrollment||a.enrollment.status!=='active'||to<=from)return;
 let cursor=Math.max(from,a.enrollment.at);
 // Account for unattended occurrences, including those crossed by manual activities.
 for(let i=0;i<7000;i++){const next=nextLesson(a,cursor,{any:true});if(!next||next.at>=to)break;
 attend(a.player,next.subject,teacherFor(next.subject,next.at,h)?'missed':'cancelled');a.lastLesson=next.at;cursor=next.at+1}
 const start=a.enrollment.startYear;
 for(let y=1;y<=7&&start+y<=9999;y++){const exam=date(start+y,'06-15','08:00');if(exam>from&&exam<=to&&schoolOpen(h))evaluateYear(a,a.player,start+y-1,y,a.enrollment.electives,exam,'player')}
 if(start+7<=9999&&to>=date(start+7,'09-01')){a.enrollment.status='ended';a.auto=false;record(a,date(start+7,'09-01'),'school','Período de matrícula encerrado; qualificações dependem dos resultados registrados. A campanha continua.')}
}
export function resolveLesson(a,h,d,lesson){
 if(!a||lesson.at<=a.lastLesson||!eligiblePlayer(a,lesson.at))throw Error('Aula indisponível ou duplicada.');
 a.lastLesson=lesson.at;
 const teacher=teacherFor(lesson.subject,lesson.at,h);
 if(!teacher){attend(a.player,lesson.subject,'cancelled');return {development:d,status:'cancelled'}}
 const u=currentUnit(a.player,lesson.subject,lesson.level);
 if(u.prerequisite&&(a.player.knowledge[u.prerequisite]?.theory??0)<70){attend(a.player,lesson.subject,'missed');return {development:d,status:'missed'}}
 const mode=!theoretical(lesson.subject)&&(a.player.knowledge[u.id]?.theory??0)>=70?'practice':'theory';
 const act=mode==='theory'?'reading':profile(lesson.subject).practice==='reading'?'focus':profile(lesson.subject).practice;
 const r=applyOperation(d,{id:'lesson-'+lesson.at+'-'+d.revision,campaignId:d.campaignId,revision:d.revision,type:'training',activity:act,method:'basic',intensity:'Leve',minutes:lesson.minutes,challenge:1});
 if(!r.ok){attend(a.player,lesson.subject,'missed');return {development:d,status:'missed'}}
 r.state.operations=r.state.operations.filter(x=>!x.startsWith('lesson-'));
 const k=progress(a.player,lesson.subject,u.level,r.state,mode,lesson.minutes);attend(a.player,lesson.subject,'present');yearRecord(a,yearAt(lesson.at)).lessons++;
 if(k.sessions%6===0&&k.theory>=70)award(a,lesson.at,a.house,'player',teacher.id,'Progresso acadêmico observado',2);
 return {development:r.state,status:'present'}
}
// Original school-assisted arrival arrangement. It reserves a real interval and grants no inventory.
export function schoolJourney(a,now,h){
 if(!a||a.admission!=='accepted'||a.enrollment||!a.configured||!schoolOpen(h)||schoolLocation(a.location)||a.journey||ageAtTime(a.birth,now)<11||ageAtTime(a.birth,now)>=18)return null;
 const d=fromMinute(now);if(d.year>=9999)return null;
 let y=d.year,departure=date(y,'08-31','08:00'),arrival=date(y,'09-01','20:00');
 if(now>departure){y++;if(y>=9999)return null;departure=date(y,'08-31','08:00');arrival=date(y,'09-01','20:00')}
 if(ageAtTime(a.birth,arrival)>=18)return null;
 return {departure,arrival,from:a.location,to:'Hogwarts',source:'Arranjo assistido original da escola; deslocamento abstrato, sem aquisição de bens.'}
}
export function finishSchoolJourney(a,h,plan,at){
 if(!plan||plan.arrival!==at||a.admission!=='accepted'||!schoolOpen(h)||a.journey)throw Error('Chegada não confirmada.');
 a.journey={...plan};a.location=plan.to;a.admission='eligible';
 record(a,at,'admission','Chegada a Hogwarts após deslocamento assistido autorizado; materiais e pertences permanecem inalterados.');
}
export function academyControl(a,h,cmd,now){
 if(!a)throw Error('Painel acadêmico ainda não inicializado.');
 if(cmd.type==='academyAccept'){if(a.admission!=='offered')throw Error('Não há oferta de ingresso.');a.admission='accepted';record(a,now,'admission','Oferta aceita. A matrícula depende da chegada à escola.');return}
 if(cmd.type==='academyDecline'){if(!['offered','accepted','eligible'].includes(a.admission))throw Error('Não há oferta de ingresso.');a.admission='declined';record(a,now,'admission','Oferta recusada.');return}
 if(cmd.type==='academyEnroll'){
  const age=ageAtTime(a.birth,now);if(!a.configured||!['offered','accepted','eligible'].includes(a.admission)||!schoolLocation(a.location)||age<11||age>=18||!schoolOpen(h)||a.enrollment)throw Error('Matrícula exige elegibilidade e presença confirmada em Hogwarts.');
  const y=yearAt(now);if(y<1||y>9992)throw Error('Período acadêmico inválido.');
  a.house=chooseHouse({house:a.house,selection:a.selection,housePreference:a.preference},{values:a.personality},a.seed);a.admission='enrolled';a.enrollment={at:now,startYear:y,status:'active',electives:[]};a.auto=false;record(a,now,'admission','Matrícula confirmada; casa '+a.house+'.');return
 }
 if(!eligiblePlayer(a,now))throw Error('Não há matrícula ativa.');if(!schoolOpen(h)&&!['academyAuto','academyReturn'].includes(cmd.type))throw Error('A instituição está fechada.');
 if(cmd.type==='academyAuto'){if(typeof cmd.enabled!=='boolean')throw Error('Autorização inválida.');a.auto=cmd.enabled;return}
 if(cmd.type==='academyElectives'){
  const year=currentSchoolYear(a,now);if(year<3||!Array.isArray(cmd.subjects)||new Set(cmd.subjects).size!==cmd.subjects.length||cmd.subjects.some(id=>profile(id)?.category!=='Eletiva'))throw Error('Eletivas disponíveis a partir do terceiro ano.');
  a.enrollment.electives=[...cmd.subjects];return
 }
 if(cmd.type==='academyPermission'){
  const u=units.get(cmd.unit);if(!u?.restricted||a.permissions.includes(u.id)||!teacherFor(u.subject,now,h)||(a.player.knowledge[u.prerequisite]?.theory??0)<85)throw Error('Autorização exige professor disponível e compreensão comprovada da unidade anterior.');
  a.permissions.push(u.id);record(a,now,'permission','Autorização de estudo: '+u.title+'.');return
 }
 if(cmd.type==='academyLoan'){
  const b=books.find(x=>x.id===cmd.book);if(!b||a.loan||!schoolOpen(h)||canStudy(a,b.unit,'theory'))throw Error('Empréstimo indisponível ou requisitos não atendidos.');
  a.loan={book:b.id,at:now,due:Math.min(MAX_TIME,now+14*DAY)};return
 }
 if(cmd.type==='academyReturn'){if(!a.loan)throw Error('Não há empréstimo ativo.');a.loan=null;return}
 if(cmd.type==='academyClub'){
  if(cmd.club!=='study-circle'||a.clubs.includes(cmd.club)||!schoolOpen(h))throw Error('Clube indisponível.');a.clubs.push(cmd.club);return
 }
 if(cmd.type==='academySubmit'){
  const u=units.get(cmd.unit);if(!u||!teacherFor(u.subject,now,h)||(a.player.knowledge[u.id]?.theory??0)<70||a.player.assignments[u.id])throw Error('Trabalho exige compreensão demonstrada e não pode ser duplicado.');
  a.player.assignments[u.id]={at:now,grade:grade(Math.round(a.player.knowledge[u.id].theory))};record(a,now,'assignment','Trabalho registrado: '+u.title+'.');return
 }
 throw Error('Operação acadêmica não suportada.')
}
export function academicStudy(a,h,d,cmd,now){
 if(!eligiblePlayer(a,now)||!schoolOpen(h))throw Error('Estudo acadêmico exige matrícula ativa e acesso à escola.');
 const u=units.get(cmd.unit),mode=cmd.mode??'theory';const reason=canStudy(a,cmd.unit,mode);if(reason)throw Error(reason);
 if(!int(cmd.minutes,15,120))throw Error('Sessão acadêmica inválida.');
 if(mode==='theory'&&(!a.loan||a.loan.book!=='manual-'+u.id||a.loan.due<now+cmd.minutes))throw Error('Retire o caderno correspondente na biblioteca antes de estudar.');
 if(mode==='practice'&&!teacherFor(u.subject,now,h))throw Error('Exercício requer orientação disponível.');
 const activity=mode==='theory'?'reading':profile(u.subject).practice==='reading'?'focus':profile(u.subject).practice;
 const r=applyOperation(d,{id:'academic-'+cmd.id,campaignId:d.campaignId,revision:d.revision,type:'training',activity,method:cmd.method??'basic',intensity:'Leve',minutes:cmd.minutes,challenge:1});
 if(!r.ok)throw Error(r.reason);learn(a.player,u,r.state,mode,cmd.minutes,mode==='theory'?1.05:1);return r.state
}
// NPC weekly aggregate: one subject per eligible student, separate training and recovery budget.
export function academyWeek(a,society,h,at){
 if(!a||at<a.created)return;const y=yearAt(at);if(y<1991||y>1997)return;
 rotate(a,y,at);
 const week=yearRecord(a,y);
 for(const n of Object.values(society.npcs)){
  const c=ref.get('character.'+n.id.replace(/^canon_/,''));if(!c?.schoolStart||n.level!=='weekly'||n.last!==at||!schoolOpen(h)||['dead','not-born'].includes(campaignEntityStatus(h,c.id,h.cursor)))continue;
  const level=y-c.schoolStart+1;if(level<1||level>7)continue;
  const l=a.students[n.id]??(a.students[n.id]=freshLearner()),electives=level>=3?['arithmancy','runes','creatures','divination','muggles'].filter(id=>hash(a.seed+n.id+id)%3===0):[];
  if(fromMinute(at).month===6){evaluateYear(a,l,y,level,electives,at,n.id);continue}
  if(!term(at))continue;
  const candidates=availableSubjects(level,electives).filter(s=>teacherFor(s.id,at,h));
  if(!candidates.length){week.cancelled++;continue}
  const subject=candidates[hash(a.seed+n.id+at)%candidates.length],limit=subject.category==='Eletiva'?level-2:level,u=currentUnit(l,subject.id,limit),mode=!theoretical(subject.id)&&(l.knowledge[u.id]?.theory??0)>=70?'practice':'theory';
  const r=applyOperation(n.development,{id:'academy-'+at+'-'+n.development.revision,campaignId:a.campaignId,revision:n.development.revision,type:'training',activity:mode==='theory'?'reading':subject.practice==='reading'?'focus':subject.practice,method:'basic',intensity:'Leve',minutes:50,challenge:1});
  if(!r.ok){attend(l,subject.id,'missed');continue}
  n.development=r.state;n.development.operations=injuryEvidence(n.development);n.development.history=n.development.history.slice(-8);n.development.rankMilestones=n.development.rankMilestones.slice(-8);
  const k=learn(l,u,n.development,mode,50);attend(l,subject.id,'present');week.npcSessions++;week.lessons++;
  const recovery=applyOperation(n.development,{id:'academy-rest-'+at+'-'+n.development.revision,campaignId:a.campaignId,revision:n.development.revision,type:'recovery',mode:'rest',minutes:60});if(recovery.ok){n.development=recovery.state;n.development.operations=injuryEvidence(n.development);n.development.history=n.development.history.slice(-8)}
  if(k.sessions%4===0&&k.theory>=70)award(a,at,c.house,n.id,subject.teacher,'Progresso acadêmico observado',2)
 }
}
export function academyView(a,now,h){
 if(!a)return null;const year=currentSchoolYear(a,now),enrolled=year!==null;return {admission:a.admission,house:a.house,year,auto:a.auto,configured:a.configured,location:a.location,open:schoolOpen(h),enrolled,canEnroll:a.configured&&schoolLocation(a.location)&&['offered','accepted','eligible'].includes(a.admission)&&ageAtTime(a.birth,now)>=11&&ageAtTime(a.birth,now)<18&&!a.enrollment,schedule:enrolled?subjectsFor(a,now):[],next:nextLesson(a,now,{any:true}),electives:a.enrollment?.electives??[],player:a.player,permissions:a.permissions,loan:a.loan,journey:schoolJourney(a,now,h),clubs:a.clubs,points:a.points,years:Object.values(a.years).map(({year,cup,lessons,npcSessions})=>({year,cup,lessons,npcSessions})),history:a.history.filter(x=>x.kind!=='cup').slice(-12)}
}
export function validAcademy(a,cid,now){
 try{
 if(a.version!==1||a.campaignId!==cid||!isTime(a.created)||a.created>now||typeof a.seed!=='string'||a.seed.length>200||a.profile!=='hogwarts-v1'||typeof a.configured!=='boolean'||typeof a.location!=='string'||a.location.length>1000||!isTime(toMinute(a.birth))||!['offered','accepted','eligible','unavailable','declined','enrolled'].includes(a.admission)||a.house!==null&&!houseNames.includes(a.house)||a.preference!==null&&!houseNames.includes(a.preference)||typeof a.auto!=='boolean'||typeof a.personality!=='string'||a.personality.length>2000)return false;
 if(a.enrollment&&(!isTime(a.enrollment.at)||a.enrollment.at<a.created||a.enrollment.at>now||!int(a.enrollment.startYear,1,9992)||a.enrollment.startYear!==yearAt(a.enrollment.at)||!['active','ended'].includes(a.enrollment.status)||!Array.isArray(a.enrollment.electives)||new Set(a.enrollment.electives).size!==a.enrollment.electives.length||a.enrollment.electives.some(id=>profile(id)?.category!=='Eletiva')||a.admission!=='enrolled'||!a.house))return false;
 if(a.auto&&(!a.enrollment||a.enrollment.status!=='active')||a.lastLesson!==null&&(!isTime(a.lastLesson)||a.lastLesson>now))return false;
 const learner=l=>l&&int(l.sessions)&&Object.entries(l.knowledge).every(([id,k])=>units.has(id)&&Number.isFinite(k.theory)&&k.theory>=0&&k.theory<=100&&Number.isFinite(k.practice)&&k.practice>=0&&k.practice<=100&&int(k.minutes)&&int(k.sessions))&&Object.entries(l.attendance).every(([id,r])=>bySubject.has(id)&&['present','missed','cancelled'].every(k=>int(r[k])))&&Array.isArray(l.exams)&&l.exams.length<=14&&l.exams.every(e=>int(e.year,1,9999)&&int(e.level,1,7)&&isTime(e.at)&&e.at<=now&&Array.isArray(e.results)&&e.results.length<=13&&e.results.every(r=>bySubject.has(r.subject)&&int(r.score,0,100)&&r.grade===grade(r.score)&&r.passed===(r.score>=55)))&&Object.entries(l.assignments).every(([id,r])=>units.has(id)&&isTime(r.at)&&r.at<=now&&gradeBands.some(([g])=>g===r.grade));
 if(!learner(a.player)||Object.keys(a.students).length>150||!Object.entries(a.students).every(([id,l])=>id.startsWith('canon_')&&ref.has('character.'+id.slice(6))&&learner(l)))return false;
 if(!int(a.points.year,0,9999)||!houseNames.every(h=>int(a.points.totals[h]))||!int(a.points.count)||!Array.isArray(a.points.ledger)||a.points.ledger.length>100||a.points.ledger.some(r=>!isTime(r.at)||r.at>now||!houseNames.includes(r.house)||!int(r.amount,1,10)||!ref.has(r.teacher)))return false;
 if(Object.keys(a.years).length>20||Object.entries(a.years).some(([y,r])=>String(r.year)!==y||!int(r.year,1,9999)||!int(r.lessons)||!int(r.cancelled)||!int(r.npcSessions)||r.cup&&(!r.cup.winners.every(h=>houseNames.includes(h))||!houseNames.every(h=>int(r.cup.totals[h])))))return false;
 if(!Array.isArray(a.history)||a.history.length>120||a.history.some(r=>!isTime(r.at)||r.at>now||typeof r.text!=='string'||r.text.length>1000))return false;
 if(a.journey&&(!isTime(a.journey.departure)||!isTime(a.journey.arrival)||a.journey.departure>=a.journey.arrival||a.journey.arrival>now||a.journey.to!=='Hogwarts'||typeof a.journey.from!=='string'||a.journey.from.length>1000||a.location!=='Hogwarts'))return false;
 if(!Array.isArray(a.permissions)||new Set(a.permissions).size!==a.permissions.length||a.permissions.some(id=>!units.get(id)?.restricted)||!Array.isArray(a.clubs)||a.clubs.some(id=>id!=='study-circle')||a.loan&&(!books.some(b=>b.id===a.loan.book)||!isTime(a.loan.at)||a.loan.at>now||!isTime(a.loan.due)||a.loan.due<a.loan.at))return false;
 return true
 }catch{return false}
}
