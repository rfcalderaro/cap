// Gerador com semente: o mesmo mundo e a mesma semente dão sempre o mesmo resultado.
export class Rng{
  constructor(s=1){this.s=s>>>0}
  next(){let t=this.s=(this.s+0x6D2B79F5)>>>0;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
  int(a,b){return a+Math.floor(this.next()*(b-a+1))}
  range(a,b){return a+this.next()*(b-a)}
  chance(p){return this.next()<p}
  pick(a){return a[Math.floor(this.next()*a.length)]}
  norm(m=0,d=1){return m+d*Math.sqrt(-2*Math.log(1-this.next()))*Math.cos(6.283185307*this.next())}
  shuffle(a){for(let i=a.length-1;i>0;i--){const j=this.int(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
  weighted(a,w){let t=0;for(const x of a)t+=w(x);let r=this.next()*t;for(const x of a)if((r-=w(x))<=0)return x;return a[a.length-1]}
}
export const clamp=(x,a,b)=>x<a?a:x>b?b:x;
