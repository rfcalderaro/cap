// Ponte com o app Android/iOS. No navegador, nada disto é carregado.
import {tr} from './lang.js';import {alerts} from './alerts.js';
export const isNative=()=>!!window.Capacitor?.isNativePlatform?.();
let M;const load=()=>M??=import('../vendor/native.js');
const KEY='capAlerts';export const alertsOn=()=>{try{return localStorage[KEY]==='1'}catch{return false}};export const alertsAsked=()=>{try{return KEY in localStorage}catch{return true}};
export async function setAlerts(on){const{LocalNotifications:N}=await load();if(on)on=(await N.requestPermissions()).display==='granted';try{localStorage[KEY]=on?'1':'0'}catch{}if(!on)await clear(N);return on}
const clear=async N=>{const p=await N.getPending();if(p.notifications.length)await N.cancel({notifications:p.notifications.map(n=>({id:n.id}))})};
let t;export function schedule(w,me){if(!isNative()||!alertsOn())return;clearTimeout(t);t=setTimeout(async()=>{try{const{LocalNotifications:N}=await load();await clear(N);const a=alerts(w,me);if(a.length)await N.schedule({notifications:a.map(x=>({id:x.id,title:x.title,body:x.body,schedule:{at:new Date(x.at),allowWhileIdle:true}}))})}catch(e){console.error(e)}},1500)}
// O Google não aceita login dentro de app pela página; o app usa a tela de contas do celular.
export async function googleToken(){const{FirebaseAuthentication:A}=await load(),r=await A.signInWithGoogle({skipNativeAuth:true});return r.credential}
export async function shareText(text,url){text=tr(text);
  if(isNative()){const{Share}=await load();await Share.share({text,url}).catch(()=>{});return}
  if(navigator.share&&matchMedia('(pointer:coarse)').matches)return navigator.share({text,url}).catch(()=>{});open('https://wa.me/?text='+encodeURIComponent(text+' '+url),'_blank','noopener');
}
export async function shareFile(blob,name,text){const{Share,Filesystem,Directory}=await load(),b=await new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(blob)}),f=await Filesystem.writeFile({path:name,data:b,directory:Directory.Cache});await Share.share({files:[f.uri],text}).catch(()=>{})}
