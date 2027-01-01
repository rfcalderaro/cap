// Login com Google e cópia do jogo na nuvem (Firestore). O jogo comprimido é dividido em partes de até 900 KB.
import {FIREBASE} from './config.js';import {info,replace,choose,ready,toast,close,signedIn} from './app.js';import {api,newCode} from './friends.js';import {isNative,googleToken} from './native.js';import {erase} from './erase.js';import {chatApi} from './chat.js';
const PART=9e5,EVERY=5*60e3;
export const pack=async s=>new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
export const unpack=a=>new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
export const split=a=>{const o=[];for(let i=0;i<a.length;i+=PART)o.push(a.slice(i,i+PART));return o};
async function start(){
  // Só no endereço oficial (e em testes locais): em outros lugares o Google recusa o login.
  if(!/(^|\.)github\.io$|^localhost$/.test(location.hostname))return;
  const F=await import('../vendor/firebase.js'),app=F.initializeApp(FIREBASE),auth=F.getAuth(app),db=F.getFirestore(app);
  const google=async()=>{if(isNative()){const k=await googleToken();await F.signInWithCredential(auth,F.GoogleAuthProvider.credential(k?.idToken,k?.accessToken))}else await F.signInWithPopup(auth,new F.GoogleAuthProvider())};
  let last=0,timer=null,next=null,locked=true,chain=Promise.resolve();
  const root=()=>F.doc(db,'saves',auth.currentUser.uid),part=i=>F.doc(db,'saves',auth.currentUser.uid,'parts',String(i));
  const write=async json=>{const i=info();if(!i||!auth.currentUser)return false;last=Date.now();
    const ps=split(await pack(json)),b=F.writeBatch(db);ps.forEach((p,k)=>b.set(part(k),{d:F.Bytes.fromUint8Array(p),at:i.at}));b.set(root(),{at:i.at,id:i.id,name:i.name,n:ps.length});await b.commit();return true};
  const flush=json=>chain=chain.then(()=>write(json)).catch(e=>{console.error(e);return false});
  const read=async m=>{const ds=await Promise.all(Array.from({length:m.n},(_,k)=>F.getDoc(part(k)))),a=ds.map(d=>{if(!d.exists()||d.data().at!==m.at)throw Error('cópia incompleta');return d.data().d.toUint8Array()}),o=new Uint8Array(a.reduce((t,x)=>t+x.length,0));let p=0;for(const x of a){o.set(x,p);p+=x.length}return unpack(o)};
  const sync=async()=>{
    locked=true;const s=await F.getDoc(root()),m=s.exists()?s.data():null,l=info();
    if(m){let use=!l||(l.id===m.id&&m.at>l.at)?'cloud':'local';if(l&&l.id!==m.id)use=await choose(l.name,m.name);if(!use)return toast('Nada foi trocado. Entre de novo para escolher.');
      if(use==='cloud'){await replace(await read(m));locked=false;toast('Time carregado da sua conta');return}}
    locked=false;const n=info();if(n)toast(await flush(n.json())?'Conectado: seu time está salvo na nuvem':'Conectado, mas não consegui salvar na nuvem.');else toast('Conectado');
  };
  const c=window.capCloud={user:null,flush:j=>locked?Promise.resolve(false):flush(j),
    push(j){if(!auth.currentUser||locked)return;next=j;clearTimeout(timer);timer=setTimeout(()=>{const j=next;next=null;flush(j)},Math.max(0,last+EVERY-Date.now()))},
    chat:chatApi(F,db,()=>auth.currentUser.uid),fr:api(F,db,()=>auth.currentUser.uid),say:t=>F.setDoc(F.doc(db,'feedback',newCode()+newCode()+Date.now()),{t:t.slice(0,1000),v:1,at:Date.now()}),
    async login(){try{await google();close()}catch(e){console.error(e);if(!/popup-closed|cancel/i.test(e.code+e.message))toast('Não consegui entrar com o Google ('+(e.code||e.message||'erro')+').')}},
    logout:()=>F.signOut(auth),
    // O Google exige um login recente para apagar; se a pessoa escolher outra conta, nada é apagado.
    async erase(codes){const id=auth.currentUser.uid,was=locked;locked=true;try{await google();if(auth.currentUser.uid!==id)throw Error('outra conta');next=null;clearTimeout(timer);await chain;await erase(F,db,auth.currentUser,codes)}catch(e){if(auth.currentUser?.uid===id)locked=was;throw e}}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&next&&!locked){const j=next;next=null;clearTimeout(timer);flush(j)}});
  await ready;if(!info())document.querySelector('.wel')&&(await import('./app.js')).redraw();
  F.onAuthStateChanged(auth,u=>{c.user=u;if(u)sync().then(signedIn).catch(e=>{console.error(e);toast('Não consegui acessar a nuvem. O jogo segue salvo no aparelho.');if(!info())signedIn()});else locked=true});
}
start().catch(e=>console.error('nuvem',e));
