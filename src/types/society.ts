import type {Chronicle} from './history';
export type NPCAction='reading'|'research'|'precision'|'coordination'|'integrated'|'reflection'|'communication'|'rest';
export type NPCSimulationLevel='weekly'|'encounter'|'inactive';
export type RelationshipDimension='familiarity'|'trust'|'respect'|'affinity'|'affection'|'gratitude'|'loyalty'|'distrust'|'resentment'|'rivalry'|'comfort';
export type NPCInteraction='encounter'|'conversation'|'help'|'debate'|'joke'|'provocation'|'cooperation'|'competition'|'apology'|'refusal';
export interface NPCDefinition {readonly id:string;readonly reference:string|null;readonly name:string;readonly role:'student'|'staff'|'visitor';readonly birthYear:number|null;readonly start:number|null;readonly end:number|null;readonly activity:NPCAction;readonly method:string;readonly value:string;readonly traits:Readonly<Record<string,number>>;readonly source:string}
export interface NPCMemory {id:number;at:number;kind:NPCInteraction;other:string;text:string}
export interface NPCGoal {kind:NPCAction;progress:number;target:number;completed:number}
export interface NPCDynamicState {level:NPCSimulationLevel;needs:{social:number;rest:number;curiosity:number};mood:number;emotion:{kind:string;intensity:number;at:number};lastAction:NPCAction|'none'}
export interface RelationshipState {from:string;to:string;first:number;last:number;lastGain:number|null;count:number;shared:number;dimensions:Record<RelationshipDimension,number>;recent:{at:number;kind:NPCInteraction;result:'success'|'partial'|'failure'}[]}
export interface NPCInvitation {id:string;npc:string;scene:string;at:number;expires:number}
export interface NPCGroup {id:string;members:[string,string];created:number;kind:'study';sessions:number}
export interface NPCSimulationContext {campaignId:string;now:number;chronicle:Chronicle}
// Reserved contracts, no playable romance, promises, correspondence or school evaluation yet.
export interface NPCConsent {actorId:string;targetId:string;at:number;decision:'accepted'|'declined'|'withdrawn';context:string}
export interface NPCPromise {id:string;parties:string[];created:number;due:number|null;state:'proposed'|'accepted'|'fulfilled'|'broken'|'cancelled';visibility:'participants'}
export interface NPCBelief {id:string;owner:string;subject:string;at:number;source:string;validity:'rumor'|'hypothesis'|'confirmed'|'refuted';visibility:'private'|'shared'}
export interface NPCAcademicParticipation {npcId:string;institutionId:string;from:number;to:number|null;confirmed:boolean}
