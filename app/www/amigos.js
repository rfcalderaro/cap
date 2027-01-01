// Roda no celular com o app fechado: confere a liga dos amigos e avisa o que mudou. Sem servidor próprio.
const API='AIzaSyDbNwS6LlRV3g4aMynDLqHkYXajGOxGm-k',DB='https://firestore.googleapis.com/v1/projects/cap-9dc06/databases/(default)/documents/';
const DAY=864e5,TZ=3*36e5,weekOf=t=>Math.floor((Math.floor((t-TZ)/DAY)+3)/7);
const get=k=>{try{const v=CapacitorKV.get(k).value;return v?JSON.parse(v):null}catch(e){return null}},set=(k,v)=>CapacitorKV.set(k,JSON.stringify(v));
const num=v=>+(v?v.integerValue??v.doubleValue??0:0),str=v=>v?.stringValue||'';
function leader(doc,ms){
  const T={};for(const i in ms)T[i]={i,p:0,g:0,f:0};
  for(const r of Object.values(doc?.fields?.r?.mapValue?.fields||{}))for(const x of r.arrayValue?.values||[]){const g=x.mapValue.fields,a=num(g.x),b=num(g.y);
    for(const [i,f,c] of [[str(g.h),a,b],[str(g.a),b,a]])if(T[i]){T[i].n=1;T[i].f+=f;T[i].g+=f-c;T[i].p+=f>c?3:f===c?1:0}}
  const l=Object.values(T).filter(x=>x.n).sort((a,b)=>b.p-a.p||b.g-a.g||b.f-a.f||ms[b.i].s-ms[a.i].s||(a.i<b.i?-1:1));return l[0]?.i||'';
}
// quiet = só guarda como está agora, sem avisar.
async function check(quiet){
  const c=get('conta');if(!c?.u||!c.k)return 0;const now=Date.now(),h=new Date(now).getHours();if(!quiet&&(h<8||h>=23))return 0;
  const k=await fetch('https://securetoken.googleapis.com/v1/token?key='+API,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(c.k)});
  if(!k.ok)return -1;const H={headers:{Authorization:'Bearer '+(await k.json()).id_token}},t=JSON.parse(c.t),old=get('visto')||{},seen={},out=[];
  for(const code of c.l.split(',').filter(Boolean)){
    const r=await fetch(DB+'leagues/'+code+'/members?pageSize=50',H);if(!r.ok){if(old[code])seen[code]=old[code];continue}
    const ms={};for(const d of (await r.json()).documents||[])ms[d.name.split('/').pop()]={n:str(d.fields.n),s:num(d.fields.s)};
    const wk=weekOf(now),q=await fetch(DB+'leagues/'+code+'/weeks/'+wk,H),o=old[code],ld=q.ok?leader(await q.json(),ms):'';let nm=o?.nm;
    if(!nm){const l=await fetch(DB+'leagues/'+code,H);nm=l.ok?str((await l.json()).fields.name):'Cap!'}
    seen[code]={nm,ld,wk,m:Object.fromEntries(Object.entries(ms).map(([i,x])=>[i,x.n]))};if(!o||quiet)continue;
    const say=(k,n)=>out.push({title:nm,body:t[k].replace('{n}',n)});
    for(const i in ms)if(!(i in o.m)&&i!==c.u)say('in',ms[i].n);for(const i in o.m)if(!(i in ms)&&i!==c.u)say('out',o.m[i]);
    if(ld&&(ld!==o.ld||wk!==o.wk))say(ld===c.u?'me':'lead',ms[ld].n);
  }
  set('visto',seen);if(!quiet&&out.length)CapacitorNotifications.schedule(out.slice(0,5).map((x,i)=>({id:3000+Math.floor(now/6e4)%1e5*10+i,smallIcon:'ic_aviso',...x})));return out.length;
}
addEventListener('amigos',(ok,no)=>{check(false).then(n=>ok({n})).catch(e=>no(String(e)))});
// O app entrega a conta e as ligas; sem conta, apaga tudo.
addEventListener('guardar',(ok,no,a)=>{try{if(!a?.u){CapacitorKV.remove('conta');CapacitorKV.remove('visto');ok({n:0});return}set('conta',{u:a.u,k:a.k,l:a.l,t:a.t})}catch(e){no(String(e));return}check(true).then(n=>ok({n})).catch(e=>no(String(e)))});
