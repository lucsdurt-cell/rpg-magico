import type {SpecialMagicState} from './special-magic';
export type MagicMode='verbal-wand'|'silent-wand'|'verbal-wandless'|'silent-wandless';
export interface ExerciseRecord {theory:number;practice:number;precision:number;consistency:number;efficiency:number;attempts:number;successes:number;minutes:number;last:number|null;contexts:('guided'|'rehearsal')[];consolidated:number}
export interface IndividualSpellKnowledge {discovered:number;source:string;theory:number;modes:Partial<Record<MagicMode,ExerciseRecord>>}
export interface MagicExercise {kind:'skill'|'technique'|'spell';entity:string;mode:'theory'|'practice';modality?:MagicMode}
export interface CombatReadinessContract {spellId:string;mode:MagicMode;knowledge:IndividualSpellKnowledge;rehearsal:ExerciseRecord|null;executionImplemented:false}
// Future combat must validate effect, target, wand, cost, conditions, historical context.

export interface LimitedSpellExecution {id:string;spell:'spell.lumos'|'spell.nox';at:number;success:boolean;cost:number}
export interface MagicState {version:1;special?:SpecialMagicState;campaignId:string;characterId:string;created:number;wand:boolean;priority:string|null;interests:string[];skills:Record<string,ExerciseRecord>;techniques:Record<string,ExerciseRecord>;spells:Record<string,IndividualSpellKnowledge>;notes:{id:string;text:string;kind:'note'|'hypothesis';at:number;editedAt?:number}[];favorites:string[];queue:string[];history:{id:string;at:number;kind:'discovery'|'milestone'|'practice';label:string}[];sessions:number;light?:{since:number;until:number}|null;executions?:LimitedSpellExecution[]}
