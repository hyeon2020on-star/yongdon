// 동물 말풍선: 모양마다 외곽선을 그 자리 크기에 맞춰 그린다
window.BUB=(()=>{
const f=n=>n.toFixed(1),SH=['cloud','oval','flower','burst','round'],CO={cloud:'#ffc31f',oval:'#ff8fb1',flower:'#5aa9ea',burst:'#ff8a3d',round:'#37a86b'};
// 둥근 네모 둘레를 같은 간격으로 n등분
const ring=(w,h,n,q)=>{const P=[],N=720;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,c=Math.cos(a),s=Math.sin(a);P.push([w/2+(w/2-q)*Math.sign(c)*Math.abs(c)**.5,h/2+(h/2-q)*Math.sign(s)*Math.abs(s)**.5])}
 let L=[0];for(let i=1;i<=N;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const o=[];for(let k=0,i=0;k<n;k++){while(L[i]<L[N]*k/n)i++;o.push(P[i])}return[o,L[N]]};
const lobes=(w,h,step,q)=>{const len=ring(w,h,4,q)[1],n=Math.max(8,Math.round(len/step)),p=ring(w,h,n,q)[0];return'M'+p[0].map(f)+p.map((_,i)=>{const a=p[i],b=p[(i+1)%n],r=Math.hypot(b[0]-a[0],b[1]-a[1])*.56;return`A${f(r)} ${f(r)} 0 0 1 ${f(b[0])} ${f(b[1])}`}).join('')+'z'};
const body={cloud:(w,h)=>lobes(w,h,62,17),flower:(w,h)=>lobes(w,h,30,8),
 oval:(w,h)=>`M0 ${f(h/2)}A${f(w/2)} ${f(h/2)} 0 0 1 ${w} ${f(h/2)}A${f(w/2)} ${f(h/2)} 0 0 1 0 ${f(h/2)}z`,
 round:(w,h)=>`M28 0H${w-28}Q${w} 0 ${w} 28V${h-28}Q${w} ${h} ${w-28} ${h}H28Q0 ${h} 0 ${h-28}V28Q0 0 28 0z`,
 burst:(w,h)=>{const n=2*Math.max(10,Math.round(ring(w,h,4,0)[1]/52)),a=ring(w,h,n,-2)[0],b=ring(w,h,n,15)[0];return'M'+a.map((p,i)=>(i%2?b[i]:p).map(f)).join('L')+'z'}};
const svg=(s,w,h,x,y,up)=>{const bx=Math.max(w*.2,Math.min(w*.8,x));let t='';
 if(s==='cloud'){const y0=h+4,d=y-y0,n=Math.max(2,Math.min(6,Math.round(d/30)));for(let i=0;i<n;i++){const k=(i+.35)/n,r=13-8*k;t+=`<circle cx="${f(bx+(x-bx)*Math.min(1,k*1.3))}" cy="${f(y0+d*k+2)}" r="${f(r)}"/>`}}
 else t=`<path d="M${f(bx-17)} ${f(h*.72)}Q${f((bx+x)/2-8)} ${f(h+(y-h)*.4)} ${f(x)} ${f(y)}Q${f((bx+x)/2+10)} ${f(h+(y-h)*.4)} ${f(bx+17)} ${f(h*.72)}z"/>`;
 t+=`<path d="${body[s](w,h)}"/>`;return`<svg class="bsv" width="${w}" height="${h}" aria-hidden="true"><g ${up?`transform="translate(0 ${h}) scale(1 -1)"`:''}><g fill="${CO[s]}" stroke="${CO[s]}" stroke-width="8" stroke-linejoin="round">${t}</g><g fill="#fff">${t}</g></g></svg>`};
// 자리 잡기. 누른 동물 바로 위에 하나만. 휴대폰 세로에서는 동물이 안 가려지게 아래에 띄우고 풀밭을 그만큼 늘린다
const low=matchMedia('(orientation:portrait) and (max-width:700px)');
const lay=()=>{const m=document.querySelector('.meadow');if(m)for(const z of[1,.92,.84,.76,.68]){m.style.setProperty('--z',z);if(put(m))break}},put=m=>{let ok=1;const W=m.offsetWidth,G=16,F=[...m.querySelectorAll('figure')],X=F.map(e=>e.offsetLeft+e.offsetWidth/2),B=[...m.querySelectorAll('.sayb')];
 B.map(b=>({b,i:F.findIndex(e=>e.dataset.f===b.dataset.w)})).filter(z=>z.i>=0).forEach(({b,i})=>{
  b.style.maxWidth=W-2*G+'px';const w=b.offsetWidth,h=b.offsetHeight,x=X[i],l=Math.max(G,Math.min(W-G-w,x-w/2)),ft=F[i].offsetTop;
  if(low.matches){const fb=Math.max(...F.map(e=>e.offsetTop+e.offsetHeight)),t=fb+24;m.style.minHeight=t+h+14+'px';b.style.left=l+'px';b.style.top=t+'px';b.style.transformOrigin=`${x-l}px -20px`;b.querySelector('.bsv')?.remove();b.insertAdjacentHTML('afterbegin',svg(b.dataset.s,w,h,x-l,h+t-(ft+F[i].offsetHeight)-2,1));return}
  const bot=ft-(m.matches('.m1')?38:22);
  if(bot-h<G-6)ok=0;const t=Math.max(G-6,bot-h);b.style.left=l+'px';b.style.top=t+'px';b.style.transformOrigin=`${x-l}px ${ft-t}px`;b.querySelector('.bsv')?.remove();b.insertAdjacentHTML('afterbegin',svg(b.dataset.s,w,h,x-l,ft-t-4))});return ok};
return{SH,lay}})();
