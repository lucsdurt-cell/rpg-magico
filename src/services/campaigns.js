import {openDatabase} from './database.js';
import {recover,createCampaign} from '../engine/creation.js';
export const DRAFT_KEY='rpg-magico-creation-draft-v1';
export function readDraft(s){try{return recover(JSON.parse(s.getItem(DRAFT_KEY)||'null'))}catch{return null}}
export function writeDraft(s,d){try{s.setItem(DRAFT_KEY,JSON.stringify(d));return true}catch{return false}}
export function clearDraft(s){try{s.removeItem(DRAFT_KEY);return true}catch{return false}}
async function tx(mode,work){const db=await openDatabase();try{return await new Promise((resolve,reject)=>{let t,r;try{t=db.transaction('campaigns',mode);r=work(t.objectStore('campaigns'))}catch(e){reject(e);return}t.oncomplete=()=>resolve(r.result);t.onerror=()=>reject(t.error||r.error||Error('Falha na transação'));t.onabort=()=>reject(t.error||r.error||Error('Transação abortada'))})}finally{db.close()}}
export function validCampaign(c){try{const r=createCampaign(c.draft,c.updatedAt);return c.version===1&&r.ok&&JSON.stringify(r.value)===JSON.stringify(c)}catch{return false}}
export async function confirmCampaign(d){const r=createCampaign(d);if(!r.ok)return r;try{await tx('readwrite',s=>s.add(r.value));return r}catch(e){if(e?.name==='ConstraintError'){const old=await getCampaign(r.value.id);if(old)return {ok:true,value:old,existing:true}}return {ok:false,errors:[{step:9,message:'Falha ao salvar: '+(e?.message||'IndexedDB indisponível')}]}}}
export async function listCampaigns(){return (await tx('readonly',s=>s.getAll())).filter(validCampaign).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt))}
export async function getCampaign(id){const c=await tx('readonly',s=>s.get(id));return validCampaign(c)?c:null}
