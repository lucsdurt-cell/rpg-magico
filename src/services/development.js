import {openDatabase} from './database.js';
import {initDevelopment,validState,applyOperation} from '../engine/development.js';
const key=c=>'development-v1:'+c.id;
function transact(c,work){return openDatabase().then(db=>new Promise((resolve,reject)=>{let tx,request,out;try{tx=db.transaction('meta','readwrite');const store=tx.objectStore('meta');request=store.get(key(c));request.onsuccess=()=>{try{const old=request.result??initDevelopment(c);if(!validState(old)||old.campaignId!==c.id||old.characterId!==c.character.id||Object.entries(c.character.attributes).some(([k,v])=>old.attributes[k].initial!==v*10000))throw Error('Estado de desenvolvimento incompatível.');out=work(old);if(out.write)store.put(out.state,key(c))}catch(e){out={error:e};tx.abort()}};tx.oncomplete=()=>resolve(out);tx.onabort=()=>reject(out?.error||tx.error||Error('Transação cancelada'));tx.onerror=()=>reject(tx.error||Error('Falha na transação'))}catch(e){reject(e)}}).finally(()=>db.close()))}
export async function loadDevelopment(c){const r=await transact(c,s=>({state:s,write:true}));return r.state}
// Integration point for the future authorized internal-time engine. Not connected to the laboratory UI.
export async function commitDevelopment(c,command){return transact(c,s=>{const r=applyOperation(s,command);return r.ok?{...r,write:true}:{...r,write:false}})}
