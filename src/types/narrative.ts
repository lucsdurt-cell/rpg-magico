import type {CampaignId,CharacterId} from './contracts';
import type {GameTime} from './time';
export type SceneKind='introduction'|'reflection'|'conversation'|'investigation'|'opportunity'|'encounter'|'mystery';
export type TurnResult='opening'|'success'|'partial'|'failure'|'interrupted'|'transition';
export interface StorySettings {length:'brief'|'normal'|'immersive'|'literary';choices:number;perspective:'second'|'third';pace:'adaptive'|'detailed'|'balanced'|'fast';humor:'discreet'|'natural'|'frequent'}
export interface Chapter {version:1;id:string;number:number;title:string;saga:string;arc:string;scene:string;from:GameTime;at:GameTime;location:string;input:string;result:TurnResult;paragraphs:string[];participants:string[];memoryRefs:string[]}
export interface PendingTurn {id:string;input:string;resolvedInput?:string;action:string;origin:GameTime;target:GameTime;scene:string;initialTotal:number}
export interface StoryState {version:1;scene:string;number:number;last:string|null;recent:string[];pending:PendingTurn|null;settings:StorySettings;met:string[];saga:string;location:string}
export interface NarrativeChoice {id:string;label:string}
export interface NarrativeContext {campaignId:CampaignId;characterId:CharacterId;now:GameTime;location:string;participants:readonly string[];knownMemoryIds:readonly string[]}
export interface NarrativeProvider {interpret(input:string,context:Readonly<NarrativeContext>):Promise<unknown>;present(result:Readonly<Chapter>,context:Readonly<NarrativeContext>):Promise<unknown>}
export interface CanonReference {id:string;kind:'character'|'place'|'event'|'institution'|'knowledge';source:string;validFrom?:GameTime;validUntil?:GameTime}
