import {clamp} from './rng.js';
import {COUNTRIES} from '../data/countries.js';
export const POS=['GK','CB','FB','DM','AM','FW'];
// Quanto da força um jogador mantém fora da posição.
export const FIT={GK:{GK:1,CB:.35,FB:.35,DM:.3,AM:.3,FW:.3},CB:{GK:.3,CB:1,FB:.88,DM:.9,AM:.72,FW:.7},FB:{GK:.3,CB:.88,FB:1,DM:.88,AM:.86,FW:.76},DM:{GK:.3,CB:.9,FB:.88,DM:1,AM:.92,FW:.75},AM:{GK:.3,CB:.7,FB:.84,DM:.9,AM:1,FW:.92},FW:{GK:.3,CB:.68,FB:.74,DM:.74,AM:.91,FW:1}};
// id: [posições possíveis]. Efeito pequeno, aplicado na partida ou na evolução.
export const TRAITS={finisher:['FW','AM'],speedster:['FW','FB','AM'],header:['CB','FW'],playmaker:['AM','DM'],wall:['CB','GK','DM'],freekick:['AM','FB','DM'],engine:['DM','FB','AM'],leader:POS,clutch:['FW','AM','GK'],glass:POS,professional:POS};
// Nomes de jogadores famosos que o sorteio poderia montar por acaso.
const BLOCK=new Set(['Gonzalo Montero','Carlos Tévez','João Teixeira','Lucas Torres','Lucas Vázquez','Marco Rossi','Harry Winks','Thiago Neves','Bruno Rangel','Danilo Barbosa','Paulo Nunes','Marcos Rocha','Lucas Lima','Matheus Pereira','Thiago Galhardo','Gustavo Gómez','Lucas Moura','Rafael Moura','Diego Tardelli','Daniele De Santis','Marcos Llorente','Sergio Herrera','Sebastian Vogt','Kevin Vogt','Pierre Mercier','Alessio Romagnoli','Gilson Nunes','William Barbosa','Wesley Teixeira','Elias Trindade','Bruno Fuchs','Leandro Paredes','Lars Ricken','Mario Barbosa','Diego Souza','Ismaël Bennacer','Hugo Vidal','Dominic Sommer','Yann Sommer','Robin Gosens','Enrico Chiesa']);
export function newName(rng,cc,used){
  const c=COUNTRIES[cc];
  for(let i=0;i<60;i++){
    let n=c.nicks&&rng.chance(.12)?rng.pick(c.nicks)+' '+rng.pick(c.last):rng.pick(c.first)+' '+rng.pick(c.last);
    if(i>30)n=rng.pick(c.first)+' '+rng.pick(c.last)+'-'+rng.pick(c.last);
    if(!BLOCK.has(n)&&!used.has(n)){used.add(n);return n}
  }
  return rng.pick(c.first)+' '+rng.pick(c.last);
}
export function newPlayer(w,cc,pos,age,s,pot){
  const r=w.rng,tr=[];
  for(const t in TRAITS)if(tr.length<2&&TRAITS[t].includes(pos)&&r.chance(.07))tr.push(t);
  const p={id:w.nextId++,n:newName(r,cc,w.names),c:cc,pos,age,s:clamp(s,18,94),pot:clamp(Math.max(pot,s),25,97),en:100,mo:65,inj:0,ban:0,tr,club:0,wage:0,ct:0,ap:0,go:0,as:0,rt:0,tot:[0,0,0],loan:0};
  w.players.set(p.id,p);return p;
}
export const youthPos=r=>r.weighted(POS,p=>({GK:1.1,CB:2,FB:2,DM:2,AM:2,FW:2}[p]));

// ---- valor e salário (moeda do jogo: $) ----
const AGEF=[1.1,1.1,1.1,1.1,1.1,1.1,1.08,1.05,1,.92,.82,.7,.56,.42,.3,.2,.13,.08,.05]; // 20..38
export const base=s=>5e5*Math.exp(.11*(s-40));
export const fairWage=s=>6e4*Math.exp(.1*(s-40));
export function potEff(p){const a=p.pos==='GK'?p.age-3:p.age;return p.s+Math.max(0,p.pot-p.s)*clamp((27-a)*.055,0,.5)}
export function marketValue(p){const a=p.pos==='GK'?p.age-3:p.age;return base(potEff(p))*AGEF[clamp(a-20,0,18)]*(p.pos==='GK'?.8:1)}

// ---- evolução semanal ----
// focus: treino do clube (0 leve, 1 normal, 2 forte); play: minutos na semana (0..1)
export function growWeek(p,training,coach,focus,play,r,weeks){
  const a=p.pos==='GK'?p.age-3:p.age;let d=0;
  if(a<29){
    const gap=p.pot-p.s,rate=a<20?.25:a<23?.23:a<26?.2:.12;
    d+=gap*rate*(.45+.4*play+.03*training+.004*(coach-50)+.12*(focus-1))*(p.tr.includes('professional')?1.15:1);
  }
  if(a>=30)d-=(a-29)*.62*(p.tr.includes('professional')?.75:1)*(1.12-.025*training);
  p.s=clamp(p.s+(d+r.norm(0,1.1)*Math.sqrt(weeks)*.35)/weeks,15,97);
}

// Treino individual: 1 sessão por rodada da liga para todos os clubes. O jogador acumula até STOCK; o que passar, o assistente usa.
export const SESSIONS=1,STOCK=12;
export function trainSession(p,rounds=156){
  const a=p.pos==='GK'?p.age-3:p.age,g=Math.min(.25,Math.max(0,p.pot-p.s)*.012)*(a<23?1:a<27?.75:a<30?.45:.2)*90/rounds;
  p.s+=g;p.en=Math.max(20,p.en-4);p.ses=(p.ses||0)+1;return g;
}
export const canTrain=p=>!p.inj&&(p.ses||0)<3&&p.en>=40&&p.pot-p.s>.3;
