import type {AttributeName,PotentialProfile} from './creation';
import type {CampaignId,CharacterId} from './contracts';
export interface AttributeProgress {initial:number;base:number;permanent:number;pending:number;carry:number;max:number;limit:number|null}
export interface DevelopmentModifier {id:string;source:string;attribute:AttributeName;type:'add'|'percent';value:number;priority:number;remaining:number;active:boolean}
export interface DevelopmentMethod {id:string;name:string;steps:string[]}
export interface ExertionInjury {kind:'physical'|'magical';remaining:number;operation:string;revision:number}
export interface DevelopmentState {version:1;rulesVersion:1;campaignId:CampaignId;characterId:CharacterId;revision:number;attributes:Record<AttributeName,AttributeProgress>;potential:PotentialProfile;energy:{current:number;committed:number};health:number;injuries?:ExertionInjury[];fatigue:{physical:number;mental:number;magical:number};methods:DevelopmentMethod[];modifiers:DevelopmentModifier[];operations:string[]}
export type DevelopmentCommand={id:string;campaignId:CampaignId;revision:number}&({type:'training';activity:string;method:string;intensity:string;minutes:number;challenge:number}|{type:'recovery';mode:'rest'|'sleep'|'review';minutes:number}|{type:'method';method:DevelopmentMethod}|{type:'modifier';modifier:DevelopmentModifier});
