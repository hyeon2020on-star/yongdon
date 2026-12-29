// 소리 효과. 음원 파일 없이 기기에서 바로 만든다. window.SND = {play(이름,늦춤,번째,묶음), group(), on, flip()}
window.SND=(()=>{
let cx=null,out=null,nz=null,on=true;try{on=localStorage.getItem('yd-snd')!=='0'}catch{}
const setup=c=>{const g=c.createGain(),k=c.createDynamicsCompressor();g.gain.value=.55;k.threshold.value=-14;k.ratio.value=6;k.attack.value=.002;g.connect(k);k.connect(c.destination);const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;nz=b;return g};
// 브라우저는 화면을 한 번 만진 뒤에만 소리를 허락한다
const wake=()=>{if(!on)return;try{if(!cx){cx=new(window.AudioContext||window.webkitAudioContext)();out=setup(cx)}if(cx.state!=='running')cx.resume().catch(()=>{})}catch{cx=null}};
for(const e of['pointerdown','touchend','click','keydown'])document.addEventListener(e,wake,{capture:true,passive:true});
const env=(c,t,v,d,a)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);return g};
const tone=(c,o,t,f,d,v,w='sine',f2=0,a=.004)=>{const s=c.createOscillator(),g=env(c,t,v,d,a);s.type=w;s.frequency.setValueAtTime(f,t);if(f2)s.frequency.exponentialRampToValueAtTime(f2,t+d);s.connect(g);g.connect(o);s.start(t);s.stop(t+a+d+.03)};
const hiss=(c,o,t,f,d,v,q=1,f2=0,a=.003)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),g=env(c,t,v,d,a);s.buffer=nz;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);s.connect(b);b.connect(g);g.connect(o);s.start(t,Math.random()*.3);s.stop(t+a+d+.03)};
const P5=[1047,1175,1319,1568,1760,2093,2349,2637];
const S={
  // 동전 하나가 쌓이는 "짤랑". 쌓일수록 조금씩 높아진다
  coin:(c,o,t,i)=>{const f=2350*(1+Math.min(i,24)*.014)*(.97+Math.random()*.06);tone(c,o,t,f,.16,.16);tone(c,o,t,f*1.51,.22,.14);tone(c,o,t,f*2.37,.09,.07);hiss(c,o,t,6500,.025,.16);tone(c,o,t,240,.04,.14,'triangle',150)},
  // 다 쌓였을 때
  full:(c,o,t)=>{[1568,2093,3136].forEach((f,i)=>tone(c,o,t+i*.07,f,.5,.16,'triangle'))},
  // 뱃지가 "착" 붙고 반짝
  badge:(c,o,t,i)=>{tone(c,o,t,210,.13,.6,'sine',65);hiss(c,o,t,1700,.05,.5,.8);[0,2,3,5].forEach((n,j)=>tone(c,o,t+.09+j*.06,P5[(n+i)%8],.3,.15,'triangle'))},
  star:(c,o,t,i)=>{const f=P5[i*3%8];tone(c,o,t,f,.32,.14,'triangle');tone(c,o,t,f*2,.2,.05)},
  heart:(c,o,t,i)=>{const f=[523,659,784,880][i%4];tone(c,o,t,f,.4,.17,'sine',0,.03);tone(c,o,t,f*1.5,.35,.05,'sine',0,.03)},
  // 상자가 덜컹거림
  shake:(c,o,t)=>{for(let i=0;i<6;i++){tone(c,o,t+i*.075,120+i*14,.06,.22+i*.05,'triangle',80);hiss(c,o,t+i*.075,700,.03,.16+i*.03)}},
  // 짠!
  tada:(c,o,t)=>{const b=c.createBiquadFilter();b.type='lowpass';b.frequency.value=3200;b.connect(o);[392,523,659].forEach(f=>tone(c,b,t,f,.09,.12,'sawtooth',0,.01));[523,659,784,1047].forEach(f=>{tone(c,b,t+.13,f,.95,.12,'sawtooth',0,.015);tone(c,o,t+.13,f*2,.7,.05,'triangle')});tone(c,o,t+.13,131,.35,.4,'triangle',98);hiss(c,o,t+.13,7000,.7,.14,.6);[4,5,6,7,6,7].forEach((n,j)=>tone(c,o,t+.35+j*.075,P5[n]*2,.22,.07))},
  // 보물상자: 살며시 차오르다가 빵빠레가 울리고, 뱃지가 자리 잡을 때마다 은은하게 반짝. 놀라지 않도록 부드럽게 시작하고 크지 않게
  swell:(c,o,t)=>{tone(c,o,t,98,.25,.12,'triangle',131,.75);tone(c,o,t,196,.25,.07,'sine',262,.75);hiss(c,o,t,240,.25,.09,.7,900,.75)},
  grand:(c,o,t)=>{const b=c.createBiquadFilter();b.type='lowpass';b.Q.value=.5;b.frequency.setValueAtTime(1500,t);b.frequency.linearRampToValueAtTime(2400,t+.6);b.connect(o);
    const horn=(at,f,d,v)=>{v*=at<1?1.9:1.45;tone(c,b,t+at,f,d,v,'sawtooth',0,.028);tone(c,b,t+at,f*1.003,d,v*.6,'sawtooth',0,.035);tone(c,o,t+at,f,d,v*.7,'triangle',0,.028)};
    [[0,392],[.17,392],[.34,392]].forEach(([a,f])=>{horn(a,f,.17,.055);horn(a,f*.75,.17,.03)});horn(.51,523,.3,.06);horn(.51,330,.3,.035);horn(.8,659,.24,.06);horn(.8,392,.24,.035);
    [[784,.062],[659,.04],[523,.04],[262,.045]].forEach(([f,v])=>horn(1.04,f,1.7,v));tone(c,o,t+1.04,131,1.1,.12,'triangle',0,.05);hiss(c,o,t+1.04,6500,1,.02,.6,0,.06)},
  gleam:(c,o,t,i)=>{[0,2,4].forEach((k,j)=>tone(c,o,t+j*.07,P5[(k+i)%8],.8,.11,'sine',0,.02));tone(c,o,t,196,.5,.12,'triangle',0,.02)},
  paper:(c,o,t,i)=>{hiss(c,o,t,2600+i*700,.16,.4,.7,5200,.03);hiss(c,o,t+.1,3800,.1,.25,.8,1800,.02)},
  whoosh:(c,o,t)=>hiss(c,o,t,500,.35,.5,1.2,4500,.05)
};
return{S,setup,get on(){return on},play(n,at=0,i=0,g){if(!on||!cx||cx.state==='interrupted')return;try{S[n](cx,g||out,cx.currentTime+Math.max(.005,at-Math.min(.25,cx.outputLatency||cx.baseLatency||0)),i)}catch{}},
  // 장면을 건너뛰면 남은 소리도 함께 멈추도록 묶는다
  group(){if(!on||!cx)return null;const g=cx.createGain();g.connect(out);return g},cut(g){if(g){try{g.gain.setTargetAtTime(0,cx.currentTime,.02)}catch{}}},
  flip(){on=!on;try{localStorage.setItem('yd-snd',on?'1':'0')}catch{}if(on){wake();this.play('badge',.05)}return on}}})();
