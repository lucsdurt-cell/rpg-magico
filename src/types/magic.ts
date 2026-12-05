export type MagicMode='verbal-wand'|'silent-wand'|'verbal-wandless'|'silent-wandless';
export interface ExerciseRecord {theory:number;practice:number;precision:number;consistency:number;efficiency:number;attempts:number;successes:number;minutes:number;last:number|null;contexts:('guided'|'rehearsal')[];consolidated:number}
export interface IndividualSpellKnowledge {discovered:number;source:string;theory:number;modes:Partial<Record<MagicMode,ExerciseRecord>>}
export interface MagicExercise {kind:'skill'|'technique'|'spell';entity:string;mode:'theory'|'practice';modality?:MagicMode}
export interface CombatReadinessContract {spellId:string;mode:MagicMode;knowledge:IndividualSpellKnowledge;rehearsal:ExerciseRecord|null;executionImplemented:false}
// Future combat must validate effect, target, wand, cost, conditions, historical context.
