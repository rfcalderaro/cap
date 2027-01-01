// Rodar antes de publicar: marca a versão e lista os arquivos que o jogo baixa.
import fs from 'fs';const v=new Date().toISOString().slice(0,19);
fs.writeFileSync('src/ver.js',`// Gerado por tools/ver.mjs.\nexport const V='${v}';\n`);
fs.writeFileSync('v.json',JSON.stringify({v,f:['./','style.css',...['src','data','vendor'].flatMap(d=>fs.readdirSync(d).filter(x=>x.endsWith('.js')).map(x=>d+'/'+x))]}));
