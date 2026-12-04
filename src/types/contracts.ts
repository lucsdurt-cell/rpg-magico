export type EntityId<K extends string> = string & {readonly kind:K};
export type CampaignId=EntityId<'campaign'>; export type CharacterId=EntityId<'character'>; export type LocationId=EntityId<'location'>;
export type RecordId=EntityId<'record'>; export type ItemId=EntityId<'item'>; export type SpellId=EntityId<'spell'>; export type KnowledgeId=EntityId<'knowledge'>; export type ProjectId=EntityId<'project'>; export type RelationId=EntityId<'relation'>; export type EventId=EntityId<'event'>;
export type Theme='arcane'|'gryffindor'|'ravenclaw'|'hufflepuff'|'slytherin';
export interface Preferences {version:1; theme:Theme; font:number; contrast:boolean; motion:boolean; profile:'economy'|'balanced'|'full'; left:boolean; right:boolean; reading:boolean}
export interface CampaignHeader {id:CampaignId; characterId:CharacterId; date:string; locationId:LocationId; schemaVersion:number; rulesVersion:number; updatedAt:string}
export interface GameAction {readonly id:string; readonly actor:CharacterId; readonly type:string; readonly payload:Readonly<Record<string,unknown>>}
export type Result<T>={ok:true;value:T}|{ok:false;reason:string};
export interface GameEngine<S>{validate(state:Readonly<S>,action:GameAction):Result<GameAction>;apply(state:Readonly<S>,action:GameAction):Result<S>}
export interface Narrator<C>{describe(context:Readonly<C>):Promise<{text:string;choices:readonly {id:string;text:string}[]}>}
export interface CampaignRepository<S>{load(id:CampaignId):Promise<Result<S>>;save(state:Readonly<S>):Promise<Result<void>>}
export interface NarrativePreferences {length:'short'|'medium'|'long'; style:string; dialogueDensity:number; choiceCount:number; pace:string; perspective:string; mechanicalReports:boolean}
export interface SimulationEvent {id:EventId; date:string; resolution:'detailed'|'intermediate'|'aggregate'}
