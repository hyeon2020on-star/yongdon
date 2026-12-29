// 로그인과 저장소 (Firebase)
const V='13.5.1',B=`https://www.gstatic.com/firebasejs/${V}/firebase-`;
const FBX=(async()=>{
  if(!window.FB)return null;
  const[a,u,f]=await Promise.all([import(B+'app.js'),import(B+'auth.js'),import(B+'firestore.js')]);
  const app=a.initializeApp(window.FB),auth=u.initializeAuth(app,{persistence:[u.indexedDBLocalPersistence,u.browserLocalPersistence]}),fs=f.getFirestore(app),emu=window.FB_EMU;
  if(emu){u.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});f.connectFirestoreEmulator(fs,'127.0.0.1',8080)}
  const d=p=>f.doc(fs,p),get=async p=>{const s=await f.getDoc(d(p));return s.exists()?s.data():null};
  const rnd=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join('');
  const norm=s=>s.normalize('NFC').replace(/\s/g,'').toLowerCase();
  const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('yongdon|'+norm(s))))].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,40);
  // 인터넷이 잠시 느려도 화면이 멈추지 않게, 6초가 지나면 저장 대기로 넘긴다
  const wait=p=>Promise.race([p,new Promise(r=>setTimeout(r,6000))]);
  const online=()=>{if(navigator.onLine===false)throw{code:'offline'}};
  // 지금 로그인한 계정은 그대로 두고 옆에서 다른 계정을 만든다
  const side=a2=>{const au=u.initializeAuth(a2,{persistence:u.inMemoryPersistence});if(emu)u.connectAuthEmulator(au,'http://127.0.0.1:9099',{disableWarnings:true});return au};
  const X={me:null,
    hasOwner:async()=>!!await get('app/owner'),
    watch(cb){return u.onAuthStateChanged(auth,cb)},
    async role(user){const[o,m]=await Promise.all([get('app/owner'),get('members/'+user.uid)]);if(o?.uid===user.uid)return{role:'par',owner:true,uid:user.uid,email:user.email};
      if(m?.par)return{role:'par',uid:user.uid,email:user.email};if(m)return{role:'kid',kid:m.kid,uid:user.uid};
      if(!o&&!/@kid\./.test(user.email||'')){await f.setDoc(d('app/owner'),{uid:user.uid});return{role:'par',owner:true,uid:user.uid,email:user.email}}return null},
    async login(id,pw){let e=id;if(!id.includes('@')){const l=await get('logins/'+await hash(id));if(!l)throw{code:'auth/invalid-credential'};e=l.e}
      await u.signInWithEmailAndPassword(auth,e,pw)},
    signup:(e,p)=>u.createUserWithEmailAndPassword(auth,e,p),
    reset:e=>{auth.languageCode='ko';return u.sendPasswordResetEmail(auth,e)},
    logout:()=>u.signOut(auth),
    // 이름이 바뀌거나 비밀번호를 새로 정할 때 아이 계정을 맞춘다. 비밀번호를 바꾸면 옛 계정은 바로 못 쓰게 된다
    async account(k,name,pw){online();const h=await hash(name),old=await get('accts/'+k),own=await get('logins/'+h);
      if(own&&old?.h!==h)throw{code:'dup'};if(!old&&!pw)return;
      let e=old?.e,uid=old?.uid;const b=f.writeBatch(fs);
      if(pw){e=rnd()+'@kid.'+window.FB.projectId+'.firebaseapp.com';const a2=a.initializeApp(window.FB,'mk'+rnd());
        try{const au=side(a2);
          uid=(await u.createUserWithEmailAndPassword(au,e,pw)).user.uid;await u.signOut(au)}finally{a.deleteApp(a2).catch(()=>{})}
        if(old)b.delete(d('members/'+old.uid));b.set(d('members/'+uid),{kid:k})}
      if(old&&old.h!==h)b.delete(d('logins/'+old.h));
      b.set(d('logins/'+h),{e});b.set(d('accts/'+k),{h,e,uid});await b.commit()},
    // 이미 가입한 이메일이면 그 비밀번호로 확인하고 연결한다
    async addParent(n,e,pw){online();await f.getDocs(f.query(f.collection(fs,'members'),f.where('par','==',true)));
      const a2=a.initializeApp(window.FB,'mk'+rnd());let uid;
      try{const au=side(a2);try{uid=(await u.createUserWithEmailAndPassword(au,e,pw)).user.uid}catch(x){if(x.code!=='auth/email-already-in-use')throw x;uid=(await u.signInWithEmailAndPassword(au,e,pw)).user.uid}await u.signOut(au)}finally{a.deleteApp(a2).catch(()=>{})}
      if(uid===auth.currentUser.uid||uid===(await get('app/owner'))?.uid)throw{code:'same'};
      await f.setDoc(d('members/'+uid),{par:true,n,e})},
    offParent:uid=>f.deleteDoc(d('members/'+uid)),
    parents:async()=>(await f.getDocs(f.query(f.collection(fs,'members'),f.where('par','==',true)))).docs.map(x=>({...x.data(),uid:x.id})),
    put(col,id,data){online();return wait(f.setDoc(d(col+'/'+id),data,{merge:true}))},
    listen(me,on,bad){const c=n=>f.collection(fs,n),all=s=>Object.fromEntries(s.docs.map(x=>[x.id,x.data()])),L=[];
      const w=(col,ref,m)=>L.push(f.onSnapshot(ref,s=>on(col,m(s)),bad));
      w('app',d('app/cfg'),s=>s.exists()?{cfg:s.data()}:{});w('chores',c('chores'),all);
      if(me.role==='par'){w('kids',c('kids'),all);w('ledger',c('ledger'),all)}
      else{w('kids',d('kids/'+me.kid),s=>s.exists()?{[s.id]:s.data()}:{});w('ledger',f.query(c('ledger'),f.where('k','==',me.kid)),all)}
      return()=>L.forEach(x=>x())},
    idToken:()=>auth.currentUser?.getIdToken()||'',
    // 이 기기로 알림 받기: 기기 주소(토큰)를 부모님 계정 아래에 적어 둔다. 규칙에서 부모님만 읽고 쓸 수 있는 자리다
    async pushOn(name){const g=await import(B+'messaging.js');if(!await g.isSupported())throw{code:'nopush'};const r=await navigator.serviceWorker.register('push-sw.js');await navigator.serviceWorker.ready;
      const t=await g.getToken(g.getMessaging(app),{serviceWorkerRegistration:r}),k='t'+(await hash(t)).slice(0,16);await f.setDoc(d('members/'+auth.currentUser.uid),{tk:{[k]:{t,n:name,ts:Date.now()}}},{merge:true});return k},
    async pushOff(k){await f.setDoc(d('members/'+auth.currentUser.uid),{tk:{[k]:f.deleteField()}},{merge:true});const g=await import(B+'messaging.js');await g.deleteToken(g.getMessaging(app)).catch(()=>{})},
    pic:async id=>(await get('pics/'+id))?.d||'',
    async addPic(k,url){online();const id=rnd();await f.setDoc(d('pics/'+id),{k,d:url});return id},
    delPic:id=>f.deleteDoc(d('pics/'+id))};
  return X})();
window.FBX=FBX;FBX.catch(()=>{});
