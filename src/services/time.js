import {openDatabase} from './database.js';
import {initDevelopment,validState} from '../engine/development.js';
import {initTime,validTime,applyTime} from '../engine/time.js';
const timeKey=c=>'time-v1:'+c.id,devKey=c=>'development-v1:'+c.id;
async function transaction(c,work){const db=await openDatabase();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('meta','readwrite'),store=tx.objectStore('meta');let t,d,out,error;const a=store.get(timeKey(c)),b=store.get(devKey(c));let ready=0;function done(){if(++ready!==2)return;try{d=b.result??initDevelopment(c);t=a.result??initTime(c,d);if(!validState(d)||!validTime(t,d)||t.campaignId!==c.id||t.characterId!==c.character.id||Object.entries(c.character.attributes).some(([k,v])=>d.attributes[k]?.initial!==v*10000))throw Error('Dados incompatíveis; nenhuma alteração gravada.');out=work(t,d);if(out.ok){store.put(out.state,timeKey(c));store.put(out.development,devKey(c))}}catch(e){error=e;tx.abort()}}a.onsuccess=done;b.onsuccess=done;tx.oncomplete=()=>resolve(out);tx.onabort=()=>reject(error||tx.error||Error('Transação abortada'));tx.onerror=()=>reject(tx.error||Error('Falha na transação'))})}finally{db.close()}}
export async function loadTime(c){return transaction(c,(state,development)=>({ok:true,state,development}))}
export async function commitTime(c,cmd){return transaction(c,(s,d)=>applyTime(s,d,cmd))}
