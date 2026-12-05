import 'fake-indexeddb/auto';
import {it,expect} from 'vitest';
import {save,load,valid} from '../../src/persistence/save';
it('persists and tracks offline time',async()=>{await save({elapsedMs:42,offlineMs:0},100);expect(await load(200)).toEqual({elapsedMs:42,offlineMs:100});});
it('rejects invalid save versions',()=>expect(valid({version:2})).toBe(false));
it('recovers previous valid save',async()=>{await save({elapsedMs:10,offlineMs:0},100);await save({elapsedMs:20,offlineMs:0},200);await new Promise<void>((resolve,reject)=>{const req=indexedDB.open('gatto-incremental',1);req.onsuccess=()=>{const db=req.result;const tx=db.transaction('saves','readwrite');tx.objectStore('saves').put({version:99},'current');tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>reject(tx.error);};req.onerror=()=>reject(req.error);});expect(await load(300)).toEqual({elapsedMs:10,offlineMs:200});});