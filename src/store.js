// Salva no aparelho (IndexedDB). A nuvem usa a mesma interface: get/set/del de um texto.
const open=()=>new Promise((ok,no)=>{const r=indexedDB.open('cap',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(mode,f)=>{const db=await open();return new Promise((ok,no)=>{const t=db.transaction('kv',mode),q=f(t.objectStore('kv'));t.oncomplete=()=>{db.close();ok(q.result)};t.onerror=t.onabort=()=>{db.close();no(t.error)}})};
export const store={get:k=>tx('readonly',s=>s.get(k)),set:(k,v)=>tx('readwrite',s=>s.put(v,k)),del:k=>tx('readwrite',s=>s.delete(k))};
