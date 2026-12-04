import type {CampaignId,CharacterId,EntityId} from './contracts';
export type CampaignMode='Canônico'|'História alternativa'|'Sandbox'|'Hardcore'|'Personalizado';
export type PotentialKind='Limitado'|'Comum'|'Elevado'|'Excepcional'|'Ilimitado'|'Personalizado';
export type AttributeName='Poder'|'Reserva'|'Controle'|'Inteligência'|'Sabedoria'|'Percepção'|'Agilidade'|'Constituição'|'Vontade'|'Carisma'|'Afinidade'|'Sorte';
export type AttributeSet=Record<AttributeName,number>;
export interface CampaignConfiguration {name:string;description:string;mode:CampaignMode;era:string;date:string;time:string;location:string;seed:string;difficulty:string;progression:string;canon:string;rules:CampaignRules}
export interface CampaignRules {version:1;exponentialGrowth:false;length:string;style:string;choices:number;dialogues:string;reports:string;pace:string;[rule:string]:string|number|boolean}
export interface CharacterIdentity {first:string;last:string;nickname:string;gender:string;pronouns:string;birth:string;nationality:string;city:string;country:string;residence:string;language:string;languages:string}
export interface Appearance {eyes:string;hair:string;hairLength:string;skin:string;body:string;height:number|null;weight:number|null;portrait:string|null;[key:string]:string|number|null}
export interface AppearanceState {original:Appearance;current:Appearance;temporary:unknown[];permanent:unknown[]}
export interface FamilyMember {id:EntityId<'family'>;role:string;values:Record<string,string>;protagonistId:CharacterId}
export interface PotentialProfile {kind:PotentialKind;limit:number|null;description:string;exponentialGrowth:false}
export interface CharacterTalent {id:string;name:string;manifestation:'latente';known:false;implementation:'planejado'|'descritivo';description:string}
export interface CharacterDefinition {id:CharacterId;identity:CharacterIdentity;appearance:AppearanceState;family:FamilyMember[];attributes:AttributeSet;potential:PotentialProfile;talents:CharacterTalent[];affinities:string[]}
export interface InitialCampaign {id:CampaignId;version:1;rulesVersion:1;updatedAt:string;configuration:CampaignConfiguration;character:CharacterDefinition;startingContext:{scenario:string;description:string;date:string;location:string;narrativeStatus:'aguardando etapa 6'}}
