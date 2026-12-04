import {history} from './lore/history.js';
import {toMinute} from '../engine/calendar.js';
// Operational dates are simulation windows, not verified exact canonical dates.
// A missing fact is unknown, not false. Only routine institutional events resolve automatically.
const rows=[
 ['entry1991','1991-07-01','1991-08-31','academic',['school.active'],[],[],[],true],
 ['train1991','1991-09-01','1991-09-01','academic',['school.active'],[],[],[],true],
 ['sorting1991','1991-09-01','1991-09-02','academic',['school.active'],[],[],[],true],
 ['troll','1991-10-31','1991-10-31','investigation',['troll.present'],[],['troll.contained'],['troll.resolved'],false],
 ['norbert','1992-04-01','1992-06-30','investigation',['dragon.egg'],[],['dragon.transferred'],['dragon.resolved'],false],
 ['stone','1992-06-01','1992-06-30','conflict',['stone.at_school','quirrell.plan'],[],['stone.destroyed','quirrell.stopped'],['stone.resolved'],false],
 ['chamber','1992-10-01','1993-06-30','conflict',['diary.in_school','basilisk.active'],[],['diary.destroyed','basilisk.contained'],['chamber.open'],false],
 ['diary','1993-05-01','1993-06-30','investigation',['diary.identified'],['chamber'],['diary.destroyed'],['diary.destroyed'],false],
 ['escape','1993-07-01','1993-08-31','legal',['sirius.imprisoned','sirius.escape_plan'],[],['sirius.cleared'],['sirius.escaped'],false],
 ['patronus','1993-09-01','1994-06-30','academic',['dementors.authorized'],['escape'],['sirius.cleared'],[],false],
 ['shrieking','1994-06-01','1994-06-30','investigation',['pettigrew.identified','sirius.present'],[],['pettigrew.captured'],['pettigrew.exposed'],false],
 ['worldcup','1994-08-01','1994-08-31','sport',['cup.authorized'],[],['cup.cancelled'],[],true],
 ['tri','1994-09-01','1995-06-30','sport',['tournament.authorized'],[],['tournament.cancelled'],['tournament.held'],true],
 ['ball','1994-12-25','1994-12-25','culture',['tournament.held'],['tri'],['ball.cancelled'],[],true],
 ['return','1995-06-01','1995-06-30','conflict',['riddle.ritual_ready'],[],['pettigrew.captured','ritual.blocked','riddle.returned'],['riddle.returned'],false],
 ['umbridge','1995-09-01','1996-06-30','political',['ministry.intervention'],[],['ministry.reform'],['umbridge.appointed'],false],
 ['da','1995-10-01','1996-06-30','social',['students.organized'],[],['defense.accessible'],['students.training_group'],false],
 ['ministrybattle','1996-06-01','1996-06-30','conflict',['prophecy.plan','riddle.returned'],[],['prophecy.plan_exposed'],['ministry.conflict'],false],
 ['secondwar','1995-07-01','1998-05-02','political',['riddle.returned','war.escalation'],[],['peace.negotiated'],['war.active'],false],
 ['tower','1997-06-01','1997-06-30','conflict',['tower.plan','war.active'],[],['tower.plan_stopped'],[],false],
 ['ministrytakeover','1997-08-01','1997-08-31','political',['war.active','ministry.vulnerable'],[],['ministry.protected'],['ministry.captured'],false],
 ['gringotts1998','1998-05-01','1998-05-31','investigation',['bank.target_present','bank.plan'],[],['bank.target_removed'],[],false],
 ['battle','1998-05-02','1998-05-31','conflict',['war.active','battle.conditions'],[],['peace.negotiated','battle.prevented'],['battle.resolved'],false],
 ['reconstruction','1998-05-03','2017-12-31','institutional',['war.ended','war.damage'],[],[],[],false],
];
// Alternate paths are distinct proposals, not automatic replacements.
const original=[
 {id:'h.sirius-review',name:'Revisão jurídica independente',summary:'Uma revisão institucional é autorizada.',from:'1993-01-01',to:'1998-12-31',category:'legal',requires:['sirius.evidence','ministry.review_authorized'],dependencies:[],blocks:['sirius.cleared'],effects:[],automatic:true,visibility:'public',location:'location.ministry',reference:null},
 {id:'h.education-review',name:'Revisão de procedimentos educacionais',summary:'Uma revisão dos procedimentos escolares foi realizada.',from:'1995-09-01',to:'2017-12-31',category:'institutional',requires:['school.active','school.review_authorized'],dependencies:[],blocks:[],effects:['school.review_completed'],automatic:true,visibility:'public',location:'location.hogwarts',reference:null},
 {id:'h.education-followup',name:'Acompanhamento da revisão escolar',summary:'A instituição registra uma etapa de acompanhamento da revisão.',from:'1995-09-01',to:'2018-12-31',category:'institutional',requires:['school.active','school.review_completed'],dependencies:['h.education-review'],blocks:[],effects:[],automatic:true,delay:43200,visibility:'public',location:'location.hogwarts',reference:null},
 {id:'h.other-return',name:'Plano alternativo de retorno',summary:'Um plano independente de retorno é avaliado.',from:'1995-01-01',to:'2017-12-31',category:'conflict',requires:['riddle.other_plan'],dependencies:[],blocks:['riddle.returned'],effects:['riddle.returned'],alternatives:[['riddle.other_ally','riddle.other_resources'],['riddle.independent_resources']],automatic:false,visibility:'secret',location:null,reference:null}
];
export const historicalDefinitions=Object.freeze([...rows.map(([key,from,to,category,requires,dependencies,blocks,effects,automatic])=>{const ref=history.find(x=>x.id==='event.'+key);if(!ref)throw Error('Referência ausente '+key);return {id:'h.'+key,reference:ref.id,name:ref.name,summary:ref.summary,from,to,category,requires,dependencies:dependencies.map(x=>'h.'+x),blocks,effects,automatic,visibility:ref.visibility,location:ref.location}}),...original].map(x=>Object.freeze({...x,earliest:toMinute(x.from,'12:00'),latest:toMinute(x.to,'23:59'),requires:Object.freeze(x.requires),dependencies:Object.freeze(x.dependencies),blocks:Object.freeze(x.blocks),effects:Object.freeze(x.effects),delay:x.delay??0,alternatives:Object.freeze((x.alternatives??[]).map(g=>Object.freeze(g))),version:1})));
export const initialHistoryFacts=Object.freeze({'school.active':true});
