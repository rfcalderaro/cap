// Conversa com a App Store Connect: garante o Bundle ID e devolve o time e o próximo número de build.
import {createPrivateKey,sign} from 'crypto';import fs from 'fs';
const {APPLE_CHAVE:raw,APPLE_CHAVE_ID:kid,APPLE_EMISSOR:iss}=process.env,ID='com.capfutebol.app';
if(!raw||!kid||!iss)throw Error('Faltam APPLE_CHAVE, APPLE_CHAVE_ID ou APPLE_EMISSOR no grupo "apple"');
let pem=raw.includes('BEGIN')?raw.replace(/\\n/g,'\n'):Buffer.from(raw,'base64').toString();
if(!pem.includes('BEGIN'))pem=`-----BEGIN PRIVATE KEY-----\n${raw.trim()}\n-----END PRIVATE KEY-----\n`;
const key=createPrivateKey(pem);fs.writeFileSync(process.argv[2],key.export({type:'pkcs8',format:'pem'}),{mode:0o600});
const b=o=>Buffer.from(JSON.stringify(o)).toString('base64url'),now=Math.floor(Date.now()/1e3),h=b({alg:'ES256',kid,typ:'JWT'})+'.'+b({iss,iat:now,exp:now+900,aud:'appstoreconnect-v1'}),jwt=h+'.'+sign('sha256',Buffer.from(h),{key,dsaEncoding:'ieee-p1363'}).toString('base64url');
const api=async(p,body)=>{const r=await fetch('https://api.appstoreconnect.apple.com/v1/'+p,{method:body?'POST':'GET',headers:{authorization:'Bearer '+jwt,'content-type':'application/json'},body:body&&JSON.stringify(body)}),j=await r.json();if(!r.ok)throw Error(p+': '+JSON.stringify(j.errors?.map(e=>e.detail)));return j.data};
let d=(await api(`bundleIds?filter[identifier]=${ID}&limit=50`)).find(x=>x.attributes.identifier===ID);
if(!d){d=await api('bundleIds',{data:{type:'bundleIds',attributes:{identifier:ID,name:'Cap',platform:'IOS'}}});console.error('Bundle ID criado')}
const app=(await api(`apps?filter[bundleId]=${ID}`)).find(x=>x.attributes.bundleId===ID);
if(!app){console.error('AVISO: o app ainda não existe na App Store Connect. Crie em Apps > + com o Bundle ID '+ID);process.exit(3)}
const last=await api(`builds?filter[app]=${app.id}&sort=-uploadedDate&limit=20`);
console.log(`TEAM=${d.attributes.seedId}\nBUILD=${Math.max(0,...last.map(x=>+x.attributes.version||0))+1}`);
