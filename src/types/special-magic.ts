export type SpecialPathId='patronus'|'animagus'|'metamorph'|'legilimency'|'occlumency';
export interface SpecialPracticeRecord {theory:number;practice:number;studySessions:number;practiceSessions:number;minutes:number;last:number|null}
export interface SpecialMagicState {version:1;records:Partial<Record<SpecialPathId,SpecialPracticeRecord>>;hair:{color:string;since:number;until:number}|null}
export type SpecialMagicCommand={type:'magicSpecialSession';entity:SpecialPathId;mode:'theory'|'practice';minutes:number}|{type:'magicSpecialHair';entity:'metamorph';color:string}|{type:'magicSpecialRevert'};
