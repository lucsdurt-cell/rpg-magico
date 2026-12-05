// Informational projection: never an importable campaign snapshot.
const copyRecord=r=>({theory:r.theory,practice:r.practice,precision:r.precision,consistency:r.consistency,efficiency:r.efficiency,attempts:r.attempts,successes:r.successes,minutes:r.minutes,consolidated:r.consolidated,contexts:[...r.contexts]});
const recordEntries=(records,definitions)=>definitions.filter(p=>Object.hasOwn(records,p.id)).map(p=>({name:p.name,...copyRecord(records[p.id])}));
export function buildGrimoireReport(m,{spells,skills,techniques,areas}){
 const visible=spells.filter(p=>p.visibility==='public'&&p.coverage==='study-and-rehearsal'&&Object.hasOwn(m.spells,p.id));
 return {
  format:'rpg-magico-grimoire-report',version:1,informationalOnly:true,
  notice:'Registro informativo pessoal; não é um salvamento e não concede habilidades.',
  specializations:areas.filter(a=>m.interests.includes(a.id)||m.priority===a.id).map(a=>({name:a.name,priority:m.priority===a.id})),
  spells:visible.map(p=>{const r=m.spells[p.id];return {name:p.name,discovered:r.discovered,theory:r.theory,favorite:m.favorites.includes(p.id),queued:m.queue.includes(p.id),modalities:Object.fromEntries(p.modes.filter(k=>Object.hasOwn(r.modes,k)).map(k=>[k,copyRecord(r.modes[k])]))}}),
  skills:recordEntries(m.skills,skills),techniques:recordEntries(m.techniques,techniques),
  annotations:m.notes.map(n=>({kind:n.kind,text:n.text,at:n.at,verified:false})),
  sessions:m.sessions
 };
}
