// Ponte com o app Android/iOS. No navegador, nada disto é carregado.
import {tr} from './lang.js';import {alerts,future} from './alerts.js';
export const isNative=()=>!!window.Capacitor?.isNativePlatform?.();
let M;const load=()=>M??=import('../vendor/native.js');
const KEY='capAlerts';export const alertsOn=()=>{try{return localStorage[KEY]==='1'}catch{return false}};export const alertsAsked=()=>{try{return KEY in localStorage}catch{return true}};
export async function setAlerts(on){const{LocalNotifications:N}=await load();if(on)on=(await N.requestPermissions()).display==='granted';try{localStorage[KEY]=on?'1':'0'}catch{}if(!on)await clear(N);return on}
const clear=async(N,f=()=>true)=>{const n=(await N.getPending()).notifications.filter(f);if(n.length)await N.cancel({notifications:n.map(n=>({id:n.id}))})};
// Até 02/01/2027 havia um aviso por jogo (1000 a 2999). Eles saem já, antes da simulação, que demora.
const old=n=>n.id>=1000&&n.id<3000;
// Tipos de aviso: r = resultados, o = propostas, f = amigos, g = copa, treino e prêmios.
export const wants=k=>{try{return localStorage[KEY+k]!=='0'}catch{return true}},want=(k,on)=>{try{localStorage[KEY+k]=on?'1':'0'}catch{}};
// A simulação roda fora da tela (worker), para o jogo não travar.
const ahead=j=>new Promise(ok=>{try{const k=new Worker(new URL('./future.js',import.meta.url),{type:'module'}),end=v=>{clearTimeout(m);k.terminate();ok(v)},m=setTimeout(()=>end([]),6e4);k.onmessage=e=>end(e.data);k.onerror=e=>{console.error('avisos',e.message);end([])};k.postMessage(j)}catch(e){console.error(e);ok([])}});
let t,turn=0;export function schedule(w,me,j){if(!isNative()||!alertsOn())return;clearTimeout(t);const my=++turn;t=setTimeout(async()=>{try{
  await clear((await load()).LocalNotifications,old);
  const a=alerts(w,me,Date.now(),wants);if(j&&(wants('r')||wants('o')))a.push(...future(w,me,await ahead(j),Date.now(),wants));if(my!==turn)return;
  const{LocalNotifications:N}=await load();await clear(N);a.sort((x,y)=>x.at-y.at);
  // O iPhone guarda no máximo 64 avisos.
  const b=a.slice(0,60);if(b.length)await N.schedule({notifications:b.map(x=>({id:x.id,title:x.title,body:x.body,isExactNotification:false,schedule:{at:new Date(x.at),allowWhileIdle:true}}))})}catch(e){console.error(e)}},1500)}
// Liga dos amigos: com o app fechado, o próprio celular confere de tempos em tempos (app/www/amigos.js).
let wf=0;export async function watchFriends(w,now){if(!isNative()||!now&&Date.now()-wf<10*6e4)return;wf=Date.now();try{const u=window.capCloud?.user,{BackgroundRunner:B}=await load(),on=u&&w?.fl?.length&&alertsOn()&&wants('f');
  await B.dispatchEvent({label:'com.capfutebol.app.amigos',event:'guardar',details:on?{u:u.uid,k:u.refreshToken,l:w.fl.join(),t:JSON.stringify({in:tr('{n} entrou na liga'),out:tr('{n} saiu da liga'),lead:tr('{n} assumiu a liderança'),me:tr('Você assumiu a liderança!')})}:{u:''}})}catch(e){console.error('amigos',e)}}
// O Google não aceita login dentro de app pela página; o app usa a tela de contas do celular.
export async function googleToken(){const{FirebaseAuthentication:A}=await load(),r=await A.signInWithGoogle({skipNativeAuth:true});return r.credential}
export async function shareText(text,url){text=tr(text);
  if(isNative()){const{Share}=await load();await Share.share({text,url}).catch(()=>{});return}
  if(navigator.share&&matchMedia('(pointer:coarse)').matches)return navigator.share({text,url}).catch(()=>{});open('https://wa.me/?text='+encodeURIComponent(text+' '+url),'_blank','noopener');
}
export async function shareFile(blob,name,text){const{Share,Filesystem,Directory}=await load(),b=await new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(blob)}),f=await Filesystem.writeFile({path:name,data:b,directory:Directory.Cache});await Share.share({files:[f.uri],text}).catch(()=>{})}
