import type {CampaignId,CharacterId} from './contracts';
import type {CampaignClock,GameTime} from './time';
import type {DevelopmentState} from './development';
export type MemoryType='event'|'decision'|'consequence'|'knowledge'|'discovery'|'relationship'|'promise'|'secret'|'goal'|'project'|'achievement'|'failure'|'experience'|'identity'|'history'|'note';
export type MemoryVisibility='public'|'protagonist'|'private'|'secret'|'engine';
export type MemoryValidity='unverified'|'hypothesis'|'confirmed'|'contested'|'refuted'|'superseded';
export interface MemoryRecord {id:string;campaignId:CampaignId;type:MemoryType;title:string;text:string;at:GameTime;importance:1|2|3|4|5;visibility:MemoryVisibility;validity:MemoryValidity;origin:'player'|'engine'|'initial'|'migration';tags:string[];entities:string[];evidence:string[];supersedes:string|null;validUntil:GameTime|null}
export interface JournalRecord {id:string;campaignId:CampaignId;type:string;title:string;from:GameTime;at:GameTime;revision:number;visible:boolean;total:number;rank:string;sessions:number;skipped:number}
export interface PersistenceSnapshot {version:1;campaign:unknown;state:CampaignClock;development:DevelopmentState;memories:MemoryRecord[];journal:JournalRecord[]}
export interface SaveRecord {id:string;campaignId:CampaignId;name:string;kind:'manual'|'quick'|'checkpoint'|'backup'|'imported'|'branch';protected:boolean;createdAt:string;at:GameTime;revision:number;checksum:string;snapshot:PersistenceSnapshot}
export interface ExportEnvelope {format:'rpg-magico';version:1;kind:'campaign'|'save';checksum:string;payload:PersistenceSnapshot}
export interface MemoryQuery {query?:string;entities?:string[];type?:MemoryType;limit?:number;budget?:number;now?:GameTime}
export interface NarrativePersistenceContext {campaignId:CampaignId;identity:unknown;now:GameTime;age:number;rank:string;goals:unknown;routines:readonly unknown[];projects:readonly unknown[];memories:readonly MemoryRecord[];pendingDecision:boolean}
export interface FutureKnowledgeAccess {characterId:CharacterId;memoryId:string;acquiredAt:GameTime;validity:MemoryValidity}
