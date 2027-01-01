// Conduz o jogo dentro do app (WebView de teste) e confere login, avisos e liga em segundo plano.
const wait=t=>new Promise(r=>setTimeout(r,t)),pg=(await (await fetch('http://localhost:9222/json')).json()).find(p=>p.type==='page');
const ws=new WebSocket(pg.webSocketDebuggerUrl);await new Promise((a,b)=>{ws.onopen=a;ws.onerror=b});let n=0;const P={};ws.onmessage=e=>{const m=JSON.parse(e.data);P[m.id]?.(m)};
const ev=x=>new Promise(r=>{const i=++n;P[i]=m=>r(m.result?.exceptionDetails?.exception?.description||m.result?.result?.value);ws.send(JSON.stringify({id:i,method:'Runtime.evaluate',params:{expression:`(async()=>{${x}})()`,awaitPromise:true,returnByValue:true}}))});
const click=async s=>{for(let i=0;i<30;i++){if(await ev(`const e=document.querySelector(${JSON.stringify(s)});e?.click();return !!e`)){await wait(700);return console.log('ok',s)}await wait(500)}console.log('FALTOU',s)};
await click('[data-k=pt]');await wait(4000);await click('[data-a=nogoogle]');await click('[data-k=BR]');
await ev(`for(const [i,v] of [['nm','Teste'],['ct','Cidade']]){const e=document.getElementById(i);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}`);
await click('[data-a=create]');await click('[data-a=bellon]');await click('dialog .pri');await wait(25000);
const L=`const C=window.Capacitor.Plugins;`;
console.log('avisos',await ev(L+`const p=await C.LocalNotifications.getPending();return JSON.stringify([p.notifications.length,p.notifications.slice(0,3).map(x=>x.title+' | '+x.body)])`));
console.log('amigos',await Promise.race([ev(L+`return JSON.stringify(await C.CapacitorBackgroundRunner.dispatchEvent({label:'com.capfutebol.app.amigos',event:'guardar',details:{u:'x',k:'y',l:'ABC234',t:'{}'}}))`),wait(20000).then(()=>'sem resposta')]));
console.log('rede',await Promise.race([ev(L+`return JSON.stringify(await C.CapacitorBackgroundRunner.dispatchEvent({label:'com.capfutebol.app.amigos',event:'teste',details:{}}))`),wait(20000).then(()=>'sem resposta')]));
console.log('limpar',await Promise.race([ev(L+`return JSON.stringify(await C.CapacitorBackgroundRunner.dispatchEvent({label:'com.capfutebol.app.amigos',event:'guardar',details:{u:''}}))`),wait(20000).then(()=>'sem resposta')]));
ws.close();
