// 일꾼 곰, 뱃지, 보물상자, 소원 별자리 그림
window.BD=(()=>{
const svg=(b,v,x='')=>`<svg viewBox="${v}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" ${x}>${b}</svg>`;
const p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,c=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,el=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const ln=(d,s,w=3)=>p(d,'none',`stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
const star=(x,y,r,f,e='')=>`<polygon points="${Array.from({length:10},(_,i)=>{const q=i%2?r*.48:r,a=i*Math.PI/5;return(x+q*Math.sin(a)).toFixed(1)+','+(y-q*Math.cos(a)).toFixed(1)}).join(' ')}" fill="${f}" stroke-linejoin="round" ${e}/>`;
// 이름, 무엇을 하면, 단위, 네 등급의 기준
const B={cal:['꾸준 뱃지','쉬는 날이 있어도 해낸 날을 모두 더해요','일',[3,10,30,66]],heart:['사랑 뱃지','돈 없이 가족을 도운 일','번',[5,20,50,100]],flag:['도전 뱃지','끝까지 해낸 특별미션','개',[1,3,7,15]],star:['소원 뱃지','노력해서 이룬 소원','개',[1,3,6,10]],pig:['저금 뱃지','저금을 꺼내지 않고 지킨 달','달',[1,3,6,12]],cup:['목표 뱃지','돈을 모아서 산 목표','개',[1,2,4,7]]};
const TI=['','나무','동','은','금'],R=[['새싹 일꾼',0],['꼬마 일꾼',10],['든든 일꾼',40],['으뜸 일꾼',100],['대장 일꾼',200],['전설 일꾼',365]];
// 테두리, 안쪽 테, 바탕, 그림
const C=[['#c9c2b0','#d9d3c4','#e9e5da','#8d8570'],['#7d5230','#a9733f','#d9a86c','#5b3a1f'],['#a34f22','#d27a3f','#f3b98b','#7a3412'],['#7d8c9c','#b4c1cd','#eef3f7','#4f6072'],['#c98a00','#ffc31f','#fff0a8','#9a5b00']];
const I={cal:f=>`<rect x="-15" y="-12" width="30" height="27" rx="4" fill="#fff" stroke="${f}" stroke-width="3"/><path d="M-15-12h30v8h-30z" fill="${f}"/>`+ln('M-8-16v7M8-16v7M-7 5l5 5 10-10',f,3.5),
 heart:f=>p('M0 16C-32-4-15-24 0-9 15-24 32-4 0 16z','#e5484d',`stroke="${f}" stroke-width="2.5"`)+ln('M-11-6q2-5 6-4','#fff',2.5),
 flag:f=>p('M-9-15l24 8-24 9z','#2459cf',`stroke="${f}" stroke-width="2.5" stroke-linejoin="round"`)+ln('M-9-17v34',f,4),
 star:f=>star(0,0,18,'#7a4ddb',`stroke="${f}" stroke-width="2.5"`)+c(-4,-3,2,'#fff')+c(5,2,1.5,'#fff'),
 pig:f=>`<g stroke="${f}" stroke-width="2.5" stroke-linejoin="round">`+p('M-10 8h6v8h-6zM5 8h6v8H5z','#ff9dbd')+el(0,1,17,12,'#ff9dbd')+el(16,1,4,5,'#ff7ba6')+'</g>'+ln('M-5-6h9',f,3)+c(8,-3,1.8,f),
 cup:f=>ln('M-9-9h-6q0 9 8 11M9-9h6q0 9-8 11',f,3)+p('M-10-14h20c0 15-3 21-10 21s-10-6-10-21z','#157a4f',`stroke="${f}" stroke-width="2.5" stroke-linejoin="round"`)+p('M-2.500 7h5v6h6v4h-17v-4h6z',f)};
function bg(k,t){const[a,b,d,f]=C[t];let o='';
  if(t>3)o+=p('M-20 22l-8 27 13-6 8 11 7-26zM20 22l8 27-13-6-8 11-7-26z','#d9432a')+Array.from({length:16},(_,i)=>{const q=i*Math.PI/8;return c(+(35*Math.cos(q)).toFixed(1),+(35*Math.sin(q)).toFixed(1),6,a)}).join('');
  if(t===3)o+=Array.from({length:12},(_,i)=>{const q=i*Math.PI/6;return c(+(33*Math.cos(q)).toFixed(1),+(33*Math.sin(q)).toFixed(1),6,a)}).join('');
  o+=c(0,0,35,a,t?'':'stroke="#a89f88" stroke-width="2" stroke-dasharray="5 5"')+c(0,0,31,b)+c(0,0,25,d);
  if(t===1)o+=ln('M-27-12q8 4 6 14M26-14q-7 8-3 18M-18 21q10-3 18 1',a,1.6);
  o+=`<g ${t?'':'opacity=".75"'}>${I[k](f)}</g>`;if(t>1)o+=ln('M-24-15q6-9 15-12','#fffc',4);
  if(t>3)o+=star(27,-27,9,'#fff','stroke="#c98a00" stroke-width="2"');return o}
const badge=(k,t)=>svg(bg(k,t),'-44 -44 88 100');
const F='#b9783f',L='#e9c393',E='#8a5526',K='#2b1c10';
const HAT=[ln('M100 32q-3-12 0-20','#157a4f',4)+p('M100 14C86 14 80 6 80 0c12-1 19 4 20 14zM100 12c0-10 8-15 20-13 0 8-8 14-20 13z','#37a86b'),
 p('M61 42Q62 9 100 9t39 33z','#ff8a3d')+ln('M100 11v22M80 14q-7 9-8 20M120 14q7 9 8 20','#e06f22',2)+p('M54 43q46-17 92 0 3 7-6 6-40-10-80 0-9 1-6-6z','#c9591a')+c(100,9,4,'#c9591a'),
 p('M58 42C60 0 140 0 142 42z','#ffc31f')+p('M92 6h16v34H92z','#e79f00')+`<rect x="48" y="37" width="104" height="9" rx="4.500" fill="#e79f00"/>`,
 p('M58 42C60 0 140 0 142 42z','#e5484d')+`<rect x="48" y="37" width="104" height="9" rx="4.500" fill="#b3261e"/>`+star(100,24,12,'#ffd43b'),
 p('M62 42l-8-36 25 17L100-2l21 25 25-17-8 36z','#ffc31f','stroke="#c98a00" stroke-width="3" stroke-linejoin="round"')+c(100,30,5,'#e5484d')+c(78,33,3.500,'#2459cf')+c(122,33,3.500,'#2459cf'),''];
HAT[5]=p('M62 42l-8-36 25 17L100-2l21 25 25-17-8 36z','#ffe680','stroke="#e79f00" stroke-width="3" stroke-linejoin="round"')+c(100,28,6,'#7a4ddb')+c(78,33,4,'#e5484d')+c(122,33,4,'#157a4f')+star(54,5,7,'#fff')+star(146,5,7,'#fff')+star(100,-6,8,'#fff');
const head=r=>c(60,48,17,F)+c(140,48,17,F)+c(60,48,9,L)+c(140,48,9,L)+el(100,78,52,46,F)+el(100,94,25,19,L)+c(80,74,4.500,K)+c(120,74,4.500,K)+c(81.500,72.500,1.500,'#fff')+c(121.500,72.500,1.500,'#fff')+p('M92 84h16q-2 9-8 9t-8-9z',K)+ln('M100 93v4q-7 8-13 1M100 97q7 8 13 1',K,2.500)+el(67,90,8,5,'#f08a7a99')+el(133,90,8,5,'#f08a7a99')+HAT[r];
const AP=['#37a86b','#ff8a3d','#2f6f8f','#b3261e','#5b3fb0','#3a2a78'];
// l: 달고 있는 뱃지 [[종류,등급],…]
const bear=(r,l=[])=>svg(el(100,236,70,7,'#0003')+(r===5?p('M46 128Q100 104 154 128L172 232H28z','#7a4ddb'):r===4?p('M46 128Q100 104 154 128L168 232H32z','#d9432a'):'')+el(78,228,20,11,E)+el(122,228,20,11,E)+p('M42 212c-6-70 20-96 58-96s64 26 58 96q-2 16-58 16t-58-16z',F)
  +p('M52 146q48-14 96 0l7 64q-55 18-110 0z',AP[r])+ln('M62 146l10-24M138 146l-10-24',AP[r],8)+el(38,170,13,27,F,'transform="rotate(16 38 170)"')+el(162,170,13,27,F,'transform="rotate(-16 162 170)"')+head(r)
  +(l.length?l.slice(0,3).map(([k,t],i,a)=>`<g transform="translate(${a.length===1?100:a.length===2?[70,130][i]:[60,140,100][i]} ${a.length===3?[164,164,192][i]:178}) scale(${a.length===1?.95:a.length===2?.8:.7})">${bg(k,t)}</g>`).join(''):ln('M78 178h44M78 178v22q22 6 44 0v-22','#fff8',3)),'8 -16 184 262');
const face=r=>svg(head(r),'36 -18 128 146');
const chest=svg(`<g class="lid">${p('M20 62C20 22 40 10 80 10s60 12 60 52z','#a4632c')}${p('M34 62c0-34 8-46 18-50h10C52 20 48 34 48 62zM112 62c0-28-4-42-14-50h10c10 4 18 16 18 50z','#ffc31f')}</g>`+p('M20 62h120v52q0 8-8 8H28q-8 0-8-8z','#8a4f20')+p('M34 62h14v60H34zM112 62h14v60h-14zM20 62h120v9H20z','#ffc31f')+`<rect x="68" y="56" width="24" height="26" rx="5" fill="#ffe680" stroke="#c98a00" stroke-width="3"/>`+c(80,67,3.500,K)+p('M78.500 68h3v8h-3z',K),'0 0 160 126');
const stamp=svg(`<g transform="rotate(-10 60 60)"><circle cx="60" cy="60" r="54" fill="#fff6" stroke="#d1321c" stroke-width="5"/><circle cx="60" cy="60" r="45" fill="none" stroke="#d1321c" stroke-width="2"/>${star(60,27,8,'#d1321c')}<g font-family="Jua,'Noto Sans KR','Noto Sans CJK KR',sans-serif" fill="#d1321c" text-anchor="middle"><text x="60" y="61" font-size="25">참</text><text x="60" y="83" font-size="18">잘했어요</text></g></g>`,'0 0 120 120');
const mini=svg(c(20,20,18,'#fff','stroke="#d1321c" stroke-width="3"')+star(20,20,11,'#d1321c'),'0 0 40 40');
// 별자리: 같은 소원은 늘 같은 모양이 나온다
function sky(n,lit,wait,seed,pop){let h=2166136261;for(const x of String(seed))h=Math.imul(h^x.charCodeAt(0),16777619)>>>0;const rnd=()=>{h=Math.imul(h^h>>>15,2246822507)>>>0;h=(h+0x6d2b79f5)>>>0;return((h^h>>>13)>>>0)/4294967296};
  const row=Math.ceil(n/12),per=Math.ceil(n/row),H=row===1?120:60*row+20,P=[];for(let i=0;i<n;i++){const r=Math.floor(i/per),q=i%per,m=Math.min(per,n-r*per),x=m===1?150:26+248*(r%2?m-1-q:q)/(m-1);P.push([x,row===1?24+rnd()*72:22+r*60+rnd()*34])}
  const z=n>24?8:n>12?10:n>7?12:16,o=[`<rect width="300" height="${H}" rx="16" fill="#1b2452"/>`];for(let i=0;i<22;i++)o.push(c((rnd()*296+2).toFixed(0),(rnd()*(H-6)+3).toFixed(0),(rnd()*1.2+.5).toFixed(1),'#ffffff88'));
  if(lit<n&&n>1)o.push(`<path d="M${P.slice(Math.max(0,lit-1)).join('L')}" fill="none" stroke="#aab4ee" stroke-width="1.800" stroke-dasharray="5 5" opacity=".75"/>`);for(let i=1;i<lit;i++)o.push(`<path d="M${P[i-1]}L${P[i]}" stroke="#ffe680" stroke-width="2.500" opacity=".8"/>`);
  P.forEach(([x,y],i)=>o.push(i<lit?`<g class="${lit>=n?'tw':pop&&i===lit-1?'pop':''}" style="animation-delay:${lit>=n?(i%5)*.2:.3}s">${c(x,y,z*1.5,'#ffd43b2e')}${star(x,y,z,'#ffd43b')}</g>`:star(x,y,z*.9,i<lit+wait?'#8f8440':'#3b4788',`stroke="${i<lit+wait?'#ffe680':'#d5dbff'}" stroke-width="1.800" ${i<lit+wait?'':'stroke-dasharray="3 3"'}`)));
  return svg(o.join(''),`0 0 300 ${H}`,'class="sky"')}
const night=svg(`<defs><linearGradient id="ng" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#141b45"/><stop offset="1" stop-color="#4a4f9c"/></linearGradient></defs><rect width="400" height="240" fill="url(#ng)"/>`+Array.from({length:40},(_,i)=>c(i*97%400,i*53%170,1+i%3*.5,'#fff9')).join('')+p('M0 240v-40q70-46 150-14 90-54 250 6v48z','#23306b')+p('M0 240v-20q110-34 200-8 100-26 200 2v26z','#182352'),'0 0 400 240','preserveAspectRatio="xMidYMid slice"');
const shoot=svg(p('M62 58L196 4 78 74zM56 50L150 2 66 62z','#ffe68088')+star(50,72,30,'#ffd43b','stroke="#fff" stroke-width="3"'),'14 0 186 110');
return{B,TI,R,badge,bear,face,chest,stamp,mini,sky,night,shoot,star:(z=20)=>svg(star(12,12,11,'#ffd43b'),'0 0 24 24')}})();
