import type {InventoryState} from './inventory';
import type {DuelExperience,PersistentDuel} from './combat';
import type {CampaignId,CharacterId} from './contracts';
import type {MagicState,MagicExercise} from './magic';
import type {DevelopmentState} from './development';
export type GameTime=number; // whole minutes since 0001-01-01 00:00
export type TimeUnit='minutes'|'hours'|'days'|'weeks'|'months'|'years'|'decades'|'centuries';
export type RoutineStatus='active'|'paused'|'abandoned'|'completed';
export type RoutineFrequency='daily'|'weekly'|'interval'|'monthly'|'yearly';
export interface RoutineDefinition {id:string;name:string;kind:'train'|'sleep'|'rest'|'review'|'project';activity:string;method:string;intensity:string;projectId:string;start:GameTime;end:GameTime|null;minute:number;minutes:number;frequency:RoutineFrequency;interval:number;weekdays:number[];priority:number;period:'any'|'school'|'holiday';season:string|null;hemisphere:'north'|'south';maxFatigue:number;minHealth:number;status:RoutineStatus;pausedUntil:GameTime|null;executed:number;skipped:number;invested:number;lastReason?:string;magic?:MagicExercise}
export interface Commitment {id:string;name:string;start:GameTime;end:GameTime;priority:number;interrupt:boolean;status:'planned'|'confirmed'|'completed'|'missed'|'cancelled'}
export interface ProjectStage {name:string;required:number;invested:number;verified:boolean}
export interface TemporalProject {id:string;name:string;dependencies:string[];stages:ProjectStage[];status:RoutineStatus;invested:number}
export interface TemporalEvent {id:string;name:string;at:GameTime;priority:number;severity:'routine'|'important'|'critical';visible:boolean;status:'pending'|'resolved'|'cancelled'|'acknowledged'}
export type TimeObjective={kind:'total'|'fatigue';value:number}|{kind:'project';projectId:string};
export interface TimeAdvancePlan {id:string;origin:GameTime;target:GameTime;status:'running'|'paused'|'interrupted'|'done'|'cancelled';reason:string|null;executed:number;skipped:number;initialTotal:number;initialRank:string;objective?:TimeObjective|null}
export interface AutomationPolicy {autoRoutines:boolean;interruptImportant:boolean;autoRest:boolean}
export interface CampaignClock {version:1;rulesVersion:1;campaignId:CampaignId;characterId:CharacterId;birth:string;start:GameTime;now:GameTime;revision:number;developmentRevision:number;school:string;routines:RoutineDefinition[];commitments:Commitment[];projects:TemporalProject[];events:TemporalEvent[];history:Record<string,unknown>[];operations:string[];plan:TimeAdvancePlan|null;policies:AutomationPolicy;inventory?:InventoryState;duel?:PersistentDuel;duelExperience?:DuelExperience;magic?:MagicState;magicNpcs?:Record<string,MagicState>}
export interface TimeSnapshot {state:CampaignClock;development:DevelopmentState}
export interface NarrativeTimeContext {now:GameTime;knownEvents:readonly TemporalEvent[];pendingDecision:boolean;campaignId:CampaignId}
export interface NpcTimeContract {characterId:CharacterId;campaignId:CampaignId;resolution:'detailed'|'intermediate'|'aggregate';lastProcessed:GameTime}
