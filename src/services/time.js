import {loadPersistentTime,commitPersistentTime} from './persistence.js';
export const loadTime=c=>loadPersistentTime(c.id);
export const commitTime=(c,cmd)=>commitPersistentTime(c.id,cmd);
