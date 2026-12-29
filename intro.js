// 앱을 열 때 나오는 첫 화면. 세 그림(꿈나무, 꿈 버스, 저금 로켓) 가운데 하나가 무작위로 나온다. 바로 앞에 나온 그림은 건너뛴다.
// 떠 있는 동안 window.INTRO가 참이고, 닫히면 introend를 알린다. 그동안 뒤에서는 로그인과 연결이 진행된다.
(()=>{
const st=document.createElement('style');st.textContent=`#intro{position:fixed;inset:0;z-index:99;overflow:hidden;background:#8fd3f5;color-scheme:light;font-family:Jua,'Noto Sans KR','Noto Sans CJK KR',sans-serif;line-height:1.5;word-break:keep-all;cursor:pointer;transition:opacity .35s;-webkit-user-select:none;user-select:none}#intro.bye{opacity:0;pointer-events:none}#intro>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
#intro .i-tx{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;text-align:center;padding:max(clamp(10px,3.5vh,36px),env(safe-area-inset-top)) 18px max(clamp(14px,3.5vh,34px),env(safe-area-inset-bottom));pointer-events:none}
#intro .i-tt{margin:0;font-size:clamp(18px,3.2vmin,28px);font-weight:400;background:#fff;border-radius:99px;padding:5px 18px;box-shadow:0 3px 0 #0002}
#intro .i-mo{margin:clamp(8px,1.8vh,18px) 0 0;font-size:clamp(30px,6.4vmin,60px);line-height:1.25;font-weight:400;text-wrap:balance;max-width:16em;-webkit-text-stroke:8px var(--o);paint-order:stroke fill;color:var(--c)}
#intro .i-mo span{display:inline-block;animation:i-wd .6s cubic-bezier(.2,1.5,.4,1) both;animation-delay:calc(.5s + var(--i)*.16s)}@keyframes i-wd{from{opacity:0;transform:translateY(24px) scale(.7)}}
#intro .i-go{border:0;font-family:inherit;line-height:1.5;min-height:0;cursor:pointer;margin-top:auto;background:#ffd43b;color:#2b2118;border-radius:99px;font-size:clamp(22px,4vmin,32px);padding:10px 40px;box-shadow:0 5px 0 #c98a00,0 10px 22px #0003;animation:i-gi .6s 3.6s both,i-pu 1.8s 4.4s ease-in-out infinite}@keyframes i-gi{from{opacity:0;transform:translateY(30px)}}@keyframes i-pu{50%{transform:scale(1.05)}}
#intro .i-a{transform-box:fill-box;transform-origin:50% 100%}#intro .i-m{transform-origin:50% 50%}
#intro .i-pop{animation:i-pop .7s cubic-bezier(.2,1.6,.4,1) var(--d,0s) both}@keyframes i-pop{from{transform:scale(0)}}
#intro .i-grow{animation:i-grow 1.3s cubic-bezier(.3,1.1,.5,1) var(--d,0s) both}@keyframes i-grow{from{transform:scale(.3,0)}}
#intro .i-sway{animation:i-sway 4s ease-in-out var(--d,0s) infinite alternate}@keyframes i-sway{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}
#intro .i-hop{animation:i-hop 1.7s ease-in-out var(--d,0s) infinite}@keyframes i-hop{0%,55%,100%{transform:none}12%{transform:scale(1.07,.92)}32%{transform:translateY(-22px) scale(.96,1.05)}48%{transform:scale(1.05,.95)}}
#intro .i-bob{animation:i-bob 3s ease-in-out var(--d,0s) infinite alternate}@keyframes i-bob{from{transform:translateY(-9px)}to{transform:translateY(9px)}}
#intro .i-drop{animation:i-drop 1.1s cubic-bezier(.5,0,.9,.6) .1s both}@keyframes i-drop{0%{transform:translateY(-420px) rotate(-200deg)}80%{transform:none;opacity:1}100%{transform:translateY(26px);opacity:0}}
#intro .i-sl{animation:i-sl linear infinite}@keyframes i-sl{to{transform:translateX(var(--w))}}
#intro .i-sp{animation:i-sp 1s linear infinite}@keyframes i-sp{to{transform:rotate(360deg)}}
#intro .i-jg{animation:i-jg .5s ease-in-out infinite alternate}@keyframes i-jg{to{transform:translateY(-5px)}}
#intro .i-in{animation:i-in 1.6s cubic-bezier(.2,.8,.3,1) both}@keyframes i-in{from{transform:translateX(-900px)}}
#intro .i-up{animation:i-up 1.9s cubic-bezier(.2,.8,.3,1) both}@keyframes i-up{from{transform:translateY(700px)}}
#intro .i-tw{animation:i-tw 2.4s ease-in-out var(--d,0s) infinite alternate}@keyframes i-tw{from{opacity:.35;transform:scale(.8)}}
#intro .i-fl{transform-origin:50% 0;animation:i-fl .22s ease-in-out infinite alternate}@keyframes i-fl{to{transform:scale(.88,1.18)}}
#intro .i-ct{animation:i-ct 2.8s ease-in var(--d,0s) infinite both}@keyframes i-ct{0%{transform:none;opacity:0}12%{opacity:1}100%{transform:translate(var(--x),230px) scale(.35);opacity:0}}
@media(max-height:480px){#intro .i-tt{display:none}#intro .i-mo{margin:0;font-size:26px}#intro .i-go{align-self:flex-end}}
@media(prefers-reduced-motion:reduce){#intro *{animation:none!important}#intro .i-drop,#intro .i-ct{display:none}}`;document.head.append(st);
const A=ART,at=(s,x,y,w,h)=>s.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h||w}" `),
g=(x,y,c,s,st='')=>`<g transform="translate(${x} ${y})"><g class="i-a ${c.split(' ').map(x=>'i-'+x).join(' ')}" style="${st}">${s}</g></g>`,
an=(k,i,w)=>at(A.svg(A.Z[k][i]),-w/2,-w,w),it=(k,i,w)=>at(A.svg(A.G[k][i]),-w/2,-w,w),
coin=r=>`<circle r="${r}" fill="#c98a00"/><circle r="${r*.86}" fill="#ffd43b"/><circle r="${r*.64}" fill="none" stroke="#e0a106" stroke-width="${r*.1}"/><text y="${r*.36}" text-anchor="middle" font-size="${r}" fill="#a86b00">원</text>`,
star=r=>`<path fill="#ffe27a" d="M0-${r}L${r*.24}-${r*.24}L${r} 0L${r*.24} ${r*.24}L0 ${r}L-${r*.24} ${r*.24}L-${r} 0L-${r*.24}-${r*.24}Z"/>`,
cloud=(x,y,s,o=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${o}"><ellipse rx="70" ry="24"/><circle cx="-26" cy="-16" r="26"/><circle cx="14" cy="-24" r="34"/></g>`;
const S=[
{c:'#2b2118',o:'#fff',t:['작은 동전이 자라서 큰 꿈이 돼요','오늘 아낀 동전 하나가 꿈나무를 키워요','조금씩 모으면 꼭 이루어져요'],
 d(){const cr=[[0,0,105],[-105,42,78],[105,42,78],[-58,-62,72],[60,-62,72]],fr=[[-120,40],[-52,-58],[4,18],[62,-66],[122,34],[-58,72],[62,78]];
 return `<defs><linearGradient id="iq" x2="0" y2="1"><stop stop-color="#8fd3f5"/><stop offset="1" stop-color="#e6f8ff"/></linearGradient></defs><path fill="url(#iq)" d="M-900-600h3000v2000H-900z"/>
 ${g(1090,215,'m tw','<circle r="62" fill="#ffd43b"/><circle r="84" fill="#ffd43b" opacity=".3"/>')}<g class="i-a i-bob">${cloud(180,210,1.1)}${cloud(930,350,.8)}</g>
 <ellipse cx="180" cy="800" rx="700" ry="230" fill="#a9dc8c"/><ellipse cx="1080" cy="820" rx="720" ry="240" fill="#93cf78"/><path d="M-900 660q1500-60 3000 0v900H-900z" fill="#79bf5e"/>
 <ellipse cx="600" cy="655" rx="92" ry="20" fill="#8a5a34"/>${g(600,628,'m drop',coin(30))}
 <g transform="translate(600 652)"><g class="i-a i-sway"><g class="i-a i-grow" style="--d:1.1s"><path d="M-20 0Q-12-90-15-190L-60-240L-48-248L-6-212L0-262L10-212L52-250L62-240L16-188Q12-90 24 0Z" fill="#9a6538"/></g>
 <g transform="translate(0 -262)">${cr.map((c,i)=>g(c[0],c[1],'m pop',`<circle r="${c[2]}" fill="${i%2?'#5fb04c':'#4fa03e'}"/><circle cx="${-c[2]*.25}" cy="${-c[2]*.3}" r="${c[2]*.55}" fill="#7cc866" opacity=".6"/>`,`--d:${1.8+i*.13}s`)).join('')}
 ${fr.map((f,i)=>g(f[0],f[1],'m pop',coin(25),`--d:${2.6+i*.16}s`)).join('')}</g></g></g>
 ${g(438,704,'pop',`<g class="i-a i-hop">${an('rabbit',2,104)}</g>`,'--d:.3s')}${g(764,708,'pop',`<g class="i-a i-hop" style="--d:.5s">${an('dog',2,112)}</g>`,'--d:.5s')}${g(520,722,'pop',`<g class="i-a i-hop" style="--d:.9s">${an('chick',2,70)}</g>`,'--d:.7s')}
 ${g(240,712,'pop',`<g class="i-a i-hop" style="--d:.3s">${an('panda',2,130)}</g>`,'--d:.6s')}${g(970,714,'pop',`<g class="i-a i-hop" style="--d:.8s">${an('lion',2,136)}</g>`,'--d:.8s')}`}},
{c:'#2b2118',o:'#fff',t:['내 꿈을 향해 출발!','약속을 지킬 때마다 꿈에 가까워져요','천천히 가도 괜찮아, 끝까지 가 보자!'],
 d(){const hill=[0,1,2,3].map(i=>`<ellipse cx="${i*600-600}" cy="640" rx="380" ry="210" fill="${i%2?'#a5da93':'#8fce86'}"/>`).join(''),
 sign=(i,k)=>`<g transform="translate(${i*400} 640)"><path d="M-6 0v-90h12V0z" fill="#9a6538"/><rect x="-62" y="-192" width="124" height="116" rx="20" fill="#fff" stroke="#ffb02e" stroke-width="7"/>${at(A.svg(A.G[k][2]),-44,-180,88)}</g>`,
 K=['car','bike','book','robot'],win=(x,k,i,d)=>`<g transform="translate(${x} -168)"><clipPath id="iw${x+200}"><rect x="-44" y="-46" width="88" height="84" rx="16"/></clipPath><rect x="-44" y="-46" width="88" height="84" rx="16" fill="#cdefff"/><g clip-path="url(#iw${x+200})"><g class="i-a i-bob" style="--d:${d}s">${at(A.svg(A.Z[k][i]),-52,-44,104)}</g></g><rect x="-44" y="-46" width="88" height="84" rx="16" fill="none" stroke="#fff" stroke-width="6"/></g>`,
 wh=x=>`<g transform="translate(${x} -14)"><circle r="40" fill="#33302e"/><g class="i-a i-m i-sp"><circle r="21" fill="#f3efe6"/><path d="M-21 0h42M0-21v42" stroke="#b9b1a3" stroke-width="6"/></g></g>`;
 return `<defs><linearGradient id="iq" x2="0" y2="1"><stop stop-color="#7cc9f2"/><stop offset=".7" stop-color="#fff3cf"/></linearGradient></defs><path fill="url(#iq)" d="M-900-600h3000v2000H-900z"/>
 <g class="i-sl" style="--w:-1200px;animation-duration:60s">${[0,1,2,3].map(i=>cloud(i*600+40,i%2?330:250,i%2?.8:1.1)).join('')}</g>
 <g class="i-sl" style="--w:-1200px;animation-duration:26s">${hill}<g transform="translate(2400 0)">${hill}</g></g>
 <path d="M-900 600h3000v900H-900z" fill="#86c96a"/><g class="i-sl" style="--w:-1600px;animation-duration:14s">${[-1,0,1,2,3,4,5,6,7,8].map(i=>sign(i,K[(i+4)%4])).join('')}</g>
 <path d="M-900 640h3000v110H-900z" fill="#6d6a75"/><g class="i-sl" style="--w:-160px;animation-duration:1.4s">${Array.from({length:22},(_,i)=>`<rect x="${i*160-900}" y="690" width="84" height="11" rx="5" fill="#ffe27a"/>`).join('')}</g><path d="M-900 750h3000v800H-900z" fill="#74b95a"/>
 <g transform="translate(600 700)"><g class="i-in"><g class="i-a i-jg"><path d="M-205-30v-170q0-48 48-48h290q30 0 44 30l28 74q6 14 6 30v84z" fill="#ffc526"/><path d="M-205-92h416v24h-416z" fill="#fff"/>${win(-140,'panda',2,0)}${win(-40,'rabbit',2,.6)}${win(60,'cat',2,.3)}<path d="M120-214h12q14 0 20 14l28 68h-60z" fill="#cdefff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><circle cx="196" cy="-52" r="12" fill="#fff3a8"/>
 <text x="-20" y="-41" text-anchor="middle" font-size="26" fill="#7a4a00">꿈 버스</text><g transform="translate(-40 -246)"><g class="i-a i-hop">${an('chick',2,78)}</g></g><g transform="translate(70 -240)">${at(A.pig(9000),-52,-92,104,99)}</g></g>${wh(-118)}${wh(116)}</g></g>`}},
{c:'#fff',o:'#1d2352',t:['오늘 참은 마음이 내일의 보물이 돼요','꿈은 모을수록 더 반짝여요','나는 내 용돈의 멋진 선장!'],
 d(){const r=(i,n)=>((Math.sin(i*n)*43758.5)%1+1)%1,pl=(x,y,R,c,k,i,d)=>g(x,y,'m bob',`<circle r="${R}" fill="${c}"/><path d="M${-R*.6} ${-R*.5}A${R*.8} ${R*.8} 0 0 1 ${R*.3} ${-R*.75}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/><g transform="translate(0 ${-R*.78})">${it(k,i,R*1.35)}</g>`,`--d:${d}s`);
 return `<defs><linearGradient id="iq" x2="0" y2="1"><stop stop-color="#1d2352"/><stop offset=".65" stop-color="#4a3f8f"/><stop offset="1" stop-color="#8d62ad"/></linearGradient></defs><path fill="url(#iq)" d="M-900-600h3000v2000H-900z"/>
 ${Array.from({length:70},(_,i)=>g(r(i+1,12.9)*2000-400,r(i+1,78.2)*1100-250,'m tw',star(4+r(i+1,37.7)*9),`--d:${-r(i+1,9.1)*4}s`)).join('')}
 ${pl(225,520,82,'#f08a7a','bike',2,0)}${pl(985,470,90,'#5cc3b1','car',2,.7)}${pl(432,392,34,'#ffb85c','gift',2,.4)}${pl(782,614,36,'#8fb7ff','book',2,.9)}
 <g transform="translate(600 520)"><g class="i-up"><g transform="rotate(14)"><g class="i-a i-m i-bob">
 ${[-34,0,34,-14,20].map((x,i)=>g(x,130,'m ct',coin(17),`--d:${i*.56}s;--x:${x*1.6}px`)).join('')}
 <g transform="translate(0 104)"><g class="i-a i-fl"><path d="M-34 0Q-30 60 0 104Q30 60 34 0Z" fill="#ff8a3c"/><path d="M-18 0Q-14 36 0 62Q14 36 18 0Z" fill="#ffe27a"/></g></g>
 <path d="M-62 40l-52 62q-4 14 12 12l52-20zM62 40l52 62q4 14-12 12l-52-20z" fill="#e8574f"/><path d="M0-190Q86-112 72 30L52 108H-52L-72 30Q-86-112 0-190Z" fill="#fff"/><path d="M0-190Q42-152 60-98H-60Q-42-152 0-190Z" fill="#e8574f"/><path d="M-60 76h120l-8 32H-52z" fill="#ffc526"/>
 <circle cy="-8" r="58" fill="#ffc526"/><circle cy="-8" r="49" fill="#cdefff"/><g transform="rotate(-14 0 -8)">${at(A.pig(9000),-44,-51,88,84)}</g></g></g></g></g>
 <g class="i-a i-pop" style="--d:.8s">${g(400,730,'bob',an('penguin',2,86))}</g>`}}];
let p=-1;try{p=+(localStorage.getItem('yd-in')??-1)}catch{}
const L=[0,1,2].filter(x=>x!==p),k=L[Math.floor(Math.random()*L.length)],s=S[k],w=s.t[Math.floor(Math.random()*s.t.length)].split(' ');try{localStorage.setItem('yd-in',k)}catch{}
const el=document.createElement('div'),app=document.getElementById('app');el.id='intro';el.dataset.k=k;
el.innerHTML=`<svg viewBox="0 62 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s.d()}</svg><div class="i-tx" style="--c:${s.c};--o:${s.o}"><p class="i-tt">우리집 용돈 통장</p><h1 class="i-mo">${w.map((x,i)=>`<span style="--i:${i}">${x}</span>`).join(' ')}</h1><button type="button" class="i-go">시작하기</button></div>`;
const key=e=>e.stopPropagation();
window.INTRO=true;app.inert=true;document.body.append(el);addEventListener('keydown',key,true);
el.addEventListener('click',()=>{if(!window.INTRO)return;window.INTRO=false;app.inert=false;removeEventListener('keydown',key,true);el.classList.add('bye');setTimeout(()=>{el.remove();st.remove()},380);dispatchEvent(new Event('introend'))});
})();
