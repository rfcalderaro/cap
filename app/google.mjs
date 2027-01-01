// Liga o login do Google no plugin do iPhone de forma fixa (o pacote o deixa opcional).
import fs from 'node:fs';const f='node_modules/@capacitor-firebase/authentication/Package.swift';let s=fs.readFileSync(f,'utf8');
s=s.replace(/,\s*condition: \.when\(traits: \["Google"\]\)/,'').replace('.define("RGCFA_INCLUDE_GOOGLE", .when(traits: ["Google"]))','.define("RGCFA_INCLUDE_GOOGLE")');
if(/when\(traits: \["Google"\]\)/.test(s)||!s.includes('.define("RGCFA_INCLUDE_GOOGLE")'))throw Error('Package.swift do plugin mudou');fs.writeFileSync(f,s);console.log('Google incluído');
