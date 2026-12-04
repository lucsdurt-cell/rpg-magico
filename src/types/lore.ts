export type LoreKind='character'|'family'|'location'|'institution'|'event'|'house'|'spell'|'potion'|'ingredient'|'plant'|'creature'|'artifact'|'wand'|'broom'|'discipline'|'book'|'knowledge'|'profession'|'sport'|'culture'|'law'|'currency';
export type LoreId=`${LoreKind}.${string}`;
export type CanonSource='literary'|'expanded'|'film'|'game'|'original';
export type Visibility='public'|'restricted'|'secret';
export interface LoreSource {type:CanonSource;status:'reference-pending'|'identity-checked';book?:number;url?:string;note?:string}
export interface LoreDefinition {readonly id:LoreId;readonly kind:LoreKind;readonly name:string;readonly aliases:readonly string[];readonly summary:string;readonly visibility:Visibility;readonly source:Readonly<LoreSource>}
export interface CharacterDefinition extends LoreDefinition {kind:'character';birth:{year:number;precision:'year'}|null;death:{year:number;precision:'year'}|null;schoolStart:number|null;house:string|null;traits:readonly string[];dialogue:readonly string[]|null;detail:'essential'|'advanced';interpretive:true;manifestation:'physical'|'ghost'|'poltergeist'}
export interface HistoricalEventDefinition extends LoreDefinition {kind:'event';from:string;to:string;precision:'day'|'month'|'year'|'range'|'approximate';location:LoreId|null;state:'reference-only'}
export interface CampaignLoreContext {campaignId:string;date:string;mode:'literary'|'expanded'|'alternative'|'sandbox';knownIds:LoreId[];location:LoreId|null}
export interface ConfirmedLoreOverride {entityId:LoreId;confirmed:true;status:'present'|'absent'|'destroyed'|'alive'|'dead';effectiveFrom:string;revision:number}
export interface CharacterKnowledgeState {ownerId:string;entityId:LoreId;acquiredAt:string;confirmed:true}
export interface CampaignCharacterInstance {campaignId:string;definitionId:LoreId;instanceId:string}
export interface HistoricalCausalityContract {referenceId:LoreId;campaignId:string;status:'reference'|'preserved'|'altered'|'prevented'|'delayed'|'original';dependencies:readonly LoreId[];resolvedOperationId?:string}
