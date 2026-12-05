export type CombatMode='verbal-wand'|'silent-wand'|'verbal-wandless'|'silent-wandless';
export type CombatSpellId='spell.expelliarmus'|'spell.protego'|'spell.stupefy'|'spell.petrificus'|'spell.finite';
export type CombatAction={type:'guard'|'dodge'|'advance'|'retreat'|'retrieve'|'wait'|'surrender'}|{type:'cast';spell:CombatSpellId;mode?:CombatMode};
export interface CombatRehearsal {spell:CombatSpellId;mode:CombatMode;practice:number;precision:number;consistency:number;efficiency:number}
export interface SparringFighter {name:string;stats:Record<'Poder'|'Controle'|'Agilidade'|'Percepção'|'Vontade',number>;mana:number;maxMana:number;wand:boolean;ownedWand:boolean;known:Record<string,CombatRehearsal>;fatigue:number;stamina:number;shield:number;disabled:number}
export interface SparringState {version:1;kind:'isolated-sparring';seed:string;profile:'beginner'|'intermediate'|'advanced';turn:number;distance:number;status:'active'|'ended';result:'win'|'loss'|'draw'|'surrender'|'interrupted'|null;player:SparringFighter;opponent:SparringFighter;history:{turn:number;events:string[];action?:CombatAction;outcome?:'executed'|'miss'|'blocked'|'interrupted'}[]}

export interface PersistentDuel {version:1;id:string;campaignId:string;characterId:string;started:number;last:number;arena:SparringState}

export interface DuelExperience {version:1;rounds:number;records:Record<string,{attempts:number;executed:number;miss:number;blocked:number;interrupted:number;cost:number}>}
