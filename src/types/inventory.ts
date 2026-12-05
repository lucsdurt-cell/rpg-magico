export type WandStatus='equipped'|'carried'|'stored';
export interface InitialWand {id:'initial-wand';definition:Record<'wood'|'core'|'length'|'flexibility'|'history',string>;owner:string;holder:string|null;location:string|null;status:WandStatus;condition:'unknown';allegiance:'unknown';uses:number;minutes:number;lastUse:number|null;history:{at:number;action:'registered'|'equip'|'unequip'|'store'|'retrieve'}[]}
export interface InventoryState {version:1;campaignId:string;characterId:string;created:number;wand:InitialWand|null}
