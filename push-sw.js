// 우리집 용돈 통장: 휴대폰 알림만 맡는다. 화면 파일은 저장하지 않는다
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{const j=e.data.json();d=j.data||j.notification||{}}catch{}
  e.waitUntil(self.registration.showNotification(d.title||'우리집 용돈 통장',{body:d.body||'확인할 일이 있어요.',tag:d.tag||'yongdon',icon:'icon-192.png',badge:'icon-192.png',lang:'ko'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true}),c=l.find(x=>new URL(x.url).pathname===new URL('./',self.location).pathname);return c?c.focus():self.clients.openWindow('./')})())});
