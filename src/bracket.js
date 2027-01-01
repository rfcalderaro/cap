// Monta a árvore da copa a partir dos jogos. Chave fixa: o vencedor de um jogo pega o do jogo ao lado.
// 1ª fase com 24 jogos; 8 times entram nos 16 avos, um a cada três jogos.
export const advanceTies=(win,bye)=>{const o=[];if(bye.length)bye.forEach((b,g)=>o.push([win[3*g],b],[win[3*g+1],win[3*g+2]]));else for(let i=0;i<win.length;i+=2)o.push([win[i],win[i+1]]);return o};
export function tree(c){
  const f=c.f||0,list=r=>r<f?null:r<c.r||c.champ?c.past[r-f]:r===c.r?c.tie:null;
  const node=(r,i)=>{const L=list(r),t=L?.[i];
    if(L){if(!t)return null;const P=r>f?list(r-1):null,k=P?[t[0],t[1]].map(x=>P.findIndex(q=>q[0]===x||q[1]===x)).filter(j=>j>=0).map(j=>node(r-1,j)):[];return{r,t:[t[0],t[1]],g:t.length>2?[t[2],t[3]]:null,pen:t[4]||null,k}}
    if(r===f+1){const g=i>>1;return i%2?{r,t:[0,0],k:[node(f,3*g+1),node(f,3*g+2)]}:{r,t:[0,c.bye[g]||0],k:[node(f,3*g)]}}
    return{r,t:[0,0],k:[node(r-1,2*i),node(r-1,2*i+1)]}};
  return node(5,0);
}
export const has=(n,id)=>!!n&&(n.t.includes(id)||n.k.some(x=>has(x,id)));
export const find=(n,r,id)=>!n||n.r<r?null:n.r===r?has(n,id)?n:null:n.k.map(x=>find(x,r,id)).find(Boolean)||null;
// Posição de cada jogo: folhas empilhadas, os outros no meio dos seus dois jogos anteriores.
export function layout(root,min){let y=0;const out=[],go=n=>{const k=n.r>min?n.k.map(go):[];n.y=k.length?k.reduce((a,b)=>a+b.y,0)/k.length:y++;n.p=k;out.push(n);return n};go(root);return{nodes:out,rows:y,cols:root.r-min+1}}
