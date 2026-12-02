/* HUBBUNA private chat: only Habiby and Habibaty.
   - Messages travel through Firebase (free plan), over mobile data or Wi-Fi.
   - Every message, photo and voice note is locked (AES-GCM) with a secret phrase only the two of you know.
   - Works offline for reading; messages written offline are sent when the phone is online again. */
(function(){
const $=id=>document.getElementById(id);
const CFG=window.HB_FIREBASE;
const configured=!!(CFG&&CFG.apiKey&&CFG.projectId&&!/PASTE|YOUR/i.test(CFG.apiKey));
const ha=()=>window.i18n&&i18n.lang==='ha';
const T=(en,h)=>ha()?h:en;
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const say=m=>{try{toast(m)}catch(e){}};

function show(which){['chatSetup','chatLogin','chatApp'].forEach(id=>{const el=$(id);if(el)el.hidden=id!==which})}
if(!$('chat'))return;
if(!configured){show('chatSetup');return}

/* ---------- state ---------- */
let auth,store,me=null,role=LS.get('hb_chat_role')||'habiby',key=null;
let unsubMsg=null,unsubStatus=null,started=false;
let items=[],plain=new Map(),nodes=new Map(),firstLoad=true,unread=0,replyTo=null,searchTerm='';
const dataSaver=()=>LS.get('hb_chat_data_saver')==='1';
let statusDocs={},lastTyping=0,presenceTimer=null,statusTimer=null;
const otherName=()=>role==='habiby'?'Habibaty':'Habiby';
const chatPage=()=>document.querySelector('.app-page[data-page="chat"]');
const onChat=()=>!!chatPage()&&chatPage().classList.contains('is-active')&&!document.hidden;

/* ---------- lock (AES-GCM with a phrase) ---------- */
const TE=new TextEncoder(),TD=new TextDecoder();
function b64(buf){let s='';const a=new Uint8Array(buf);for(let i=0;i<a.length;i+=0x8000)s+=String.fromCharCode.apply(null,a.subarray(i,i+0x8000));return btoa(s)}
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function deriveKey(p){
  const base=await crypto.subtle.importKey('raw',TE.encode(p.trim()),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt:TE.encode('hubbuna-chat-v1'),iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function seal(obj){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,TE.encode(JSON.stringify(obj)));return{iv:b64(iv),ct:b64(ct)}}
async function unseal(d){try{return JSON.parse(TD.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(d.iv)},key,unb64(d.ct))))}catch(e){return null}}

/* ---------- load Firebase (kept in the app folder so it works offline) ---------- */
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('load '+src));document.head.appendChild(s)})}
async function boot(){
  try{
    await loadScript('firebase-app-compat.js');
    await loadScript('firebase-auth-compat.js');
    await loadScript('firebase-firestore-compat.js');
  }catch(e){show('chatLogin');$('loginMsg').textContent=T('Could not load the chat files. Open the app once with internet, then try again.','Ba a iya buɗe fayilolin hira ba. Ka buɗe app da intanet sau ɗaya, sannan ka sake gwadawa.');return}
  firebase.initializeApp(CFG);
  auth=firebase.auth();store=firebase.firestore();
  // Keep the Firebase account signed in on this device after the first login.
  // The app-wide PIN screen in app.js remains the local privacy lock.
  try{await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)}catch(e){}
  try{await store.enablePersistence({synchronizeTabs:true})}catch(e){}
  auth.onAuthStateChanged(async u=>{
    me=u;
    if(!u){stop();show('chatLogin');prefill();return}
    const phrase=LS.get('hb_chat_phrase');
    if(!phrase){stop();show('chatLogin');prefill();return}
    try{key=await deriveKey(phrase)}catch(e){show('chatLogin');return}
    openChat();
  });
}

/* ---------- login ---------- */
function prefill(){
  const e=LS.get('hb_chat_email');if(e)$('chatEmail').value=e;
  document.querySelectorAll('input[name=chatRole]').forEach(r=>r.checked=r.value===role);
}
const AUTH_ERR={
  'auth/invalid-credential':['Wrong email or password.','Imel ko kalmar sirri ba daidai ba ne.'],
  'auth/wrong-password':['Wrong email or password.','Imel ko kalmar sirri ba daidai ba ne.'],
  'auth/user-not-found':['This email has no account. Add it in Firebase first.','Wannan imel ba shi da asusu. Ka ƙara shi a Firebase tukuna.'],
  'auth/invalid-email':['That email does not look right.','Wannan imel bai yi daidai ba.'],
  'auth/too-many-requests':['Too many tries. Wait a few minutes.','An gwada sau da yawa. Ka jira ƴan mintuna.'],
  'auth/network-request-failed':['No internet. Connect and try again.','Babu intanet. Ka haɗa ka sake gwadawa.']
};
$('chatLogin').addEventListener('submit',async e=>{
  e.preventDefault();
  const email=$('chatEmail').value.trim(),pass=$('chatPass').value,phrase=$('chatPhrase').value;
  role=(document.querySelector('input[name=chatRole]:checked')||{}).value||'habiby';
  if(phrase.trim().length<6){$('loginMsg').textContent=T('The secret phrase must be at least 6 characters.','Kalmar sirri ta zama aƙalla haruffa 6.');return}
  const btn=$('chatLoginBtn');btn.disabled=true;$('loginMsg').textContent='';
  try{
    LS.set('hb_chat_role',role);LS.set('hb_chat_email',email);LS.set('hb_chat_phrase',phrase.trim());
    if(auth.currentUser&&auth.currentUser.email===email){key=await deriveKey(phrase);me=auth.currentUser;openChat()}
    else await auth.signInWithEmailAndPassword(email,pass);
    $('chatPass').value='';
  }catch(err){
    LS.del('hb_chat_phrase');
    const m=AUTH_ERR[err&&err.code];$('loginMsg').textContent=m?T(m[0],m[1]):T('Could not sign in. Check the details and try again.','Ba a iya shiga ba. Ka duba bayanan ka sake gwadawa.');
  }finally{btn.disabled=false}
});

/* ---------- open / close ---------- */
function stop(){
  started=false;if(unsubMsg){unsubMsg();unsubMsg=null}if(unsubStatus){unsubStatus();unsubStatus=null}
  clearInterval(presenceTimer);clearInterval(statusTimer);
  items=[];plain.clear();nodes.clear();firstLoad=true;setUnread(0);$('chatList').innerHTML='';
}
function openChat(){
  show('chatApp');
  $('chatWho').textContent=otherName();$('chatAvatar').textContent=role==='habiby'?'خ':'أ';
  if(started)return;started=true;
  const root=store.collection('chat').doc('main');
  unsubMsg=root.collection('messages').orderBy('ts','desc').limit(dataSaver()?60:200).onSnapshot({includeMetadataChanges:true},onMessages,err=>{console.error(err);say(T('Chat cannot reach the server. Check the Firestore rules.','Hira ba ta iya isa ga sabar ba. Ka duba dokokin Firestore.'))});
  unsubStatus=root.collection('status').onSnapshot(s=>{statusDocs={};s.forEach(d=>{statusDocs[d.id]=d.data({serverTimestamps:'estimate'})});paintStatus()});
  ping();presenceTimer=setInterval(()=>{if(!document.hidden)ping()},45000);statusTimer=setInterval(paintStatus,15000);
}
function ping(){if(!me)return;store.collection('chat').doc('main').collection('status').doc(me.uid).set({role,seenAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).catch(()=>{})}

/* ---------- receiving ---------- */
async function onMessages(snap){
  const list=[];
  snap.forEach(doc=>list.push({id:doc.id,ref:doc.ref,d:doc.data({serverTimestamps:'estimate'}),pending:doc.metadata.hasPendingWrites}));
  list.reverse();
  for(const it of list){plain.set(it.id,await unseal(it.d))}
  const added=[];snap.docChanges().forEach(c=>{if(c.type==='added'&&!c.doc.metadata.hasPendingWrites&&c.doc.data().from!==me.uid)added.push(c.doc.id)});
  items=list;paint();
  const incoming=list.filter(i=>i.d.from!==me.uid);
  const batch=store.batch();let n=0;
  incoming.forEach(i=>{
    if(i.pending)return;
    const upd={};
    if(!i.d.delivered)upd.delivered=true;
    if(onChat()&&!i.d.seen){upd.seen=true;upd.seenAt=firebase.firestore.FieldValue.serverTimestamp()}
    if(Object.keys(upd).length){batch.update(i.ref,upd);n++}
  });
  if(n)batch.commit().catch(()=>{});
  setUnread(incoming.filter(i=>!i.d.seen&&!onChat()).length);
  if(!firstLoad&&added.length&&!onChat())notify();
  firstLoad=false;
}
function markSeen(){
  if(!started||!onChat())return;
  const batch=store.batch();let n=0;
  items.forEach(i=>{if(i.d.from!==me.uid&&!i.d.seen&&!i.pending){batch.update(i.ref,{seen:true,delivered:true,seenAt:firebase.firestore.FieldValue.serverTimestamp()});n++}});
  if(n)batch.commit().catch(()=>{});
  setUnread(0);ping();
}
document.addEventListener('visibilitychange',markSeen);
new MutationObserver(markSeen).observe(chatPage(),{attributes:true,attributeFilter:['class']});

function setUnread(n){
  unread=n;
  document.querySelectorAll('[data-route="chat"]').forEach(a=>{let b=a.querySelector('.chat-badge');if(n>0){if(!b){b=document.createElement('i');b.className='chat-badge';b.setAttribute('data-notr','');a.appendChild(b)}b.textContent=n>9?'9+':n}else if(b)b.remove()});
  document.title=(n>0?'('+n+') ':'')+document.title.replace(/^\(\d+\)\s*/,'');
}
function notify(){
  say(T('💌 New message from '+otherName(),'💌 Sabon saƙo daga '+otherName()));
  try{
    if('Notification' in window&&Notification.permission==='granted'&&navigator.serviceWorker){
      navigator.serviceWorker.ready.then(r=>r.showNotification('HUBBUNA 💌',{body:T('You have a new message','Kana da sabon saƙo'),icon:'icon-192.png',badge:'icon-192.png',tag:'hb-chat',renotify:true}));
    }
  }catch(e){}
}

/* ---------- drawing the conversation ---------- */
const pad=n=>String(n).padStart(2,'0');
const tm=d=>pad(d.getHours())+':'+pad(d.getMinutes());
function dayLabel(d){
  const t=new Date(),y=new Date(Date.now()-864e5);
  if(d.toDateString()===t.toDateString())return T('Today','Yau');
  if(d.toDateString()===y.toDateString())return T('Yesterday','Jiya');
  return d.toLocaleDateString(ha()?'ha':undefined,{day:'numeric',month:'long',year:'numeric'});
}
function ticks(i){
  if(i.pending||!i.d.ts)return '<span class="tk wait" title="sending">◷</span>';
  if(i.d.seen)return '<span class="tk seen" title="seen">✓✓</span>';
  if(i.d.delivered)return '<span class="tk" title="delivered">✓✓</span>';
  return '<span class="tk" title="sent">✓</span>';
}
function bodyHTML(p){
  if(!p)return '<em class="locked">🔒 '+T("Can't open this message","Ba a iya buɗe wannan saƙon ba")+'</em>';
  if(p.k==='img')return '<img class="b-img" loading="lazy" decoding="async" alt="photo" src="'+esc(p.src)+'">'+(p.t?'<p>'+esc(p.t).replace(/\n/g,'<br>')+'</p>':'');
  if(p.k==='voice')return '<div class="b-voice"><span>🎙️ '+Math.floor((p.dur||0)/60)+':'+pad((p.dur||0)%60)+'</span><audio controls preload="metadata" src="'+esc(p.src)+'"></audio></div>';
  return '<p>'+esc(p.t||'').replace(/\n/g,'<br>')+'</p>';
}
function makeNode(i){
  const mine=i.d.from===me.uid,el=document.createElement('div'),payload=plain.get(i.id)||{};
  el.className='bubble '+(mine?'me':'her');el.dataset.id=i.id;
  const reply=payload.reply?'<div class="b-reply-quote">↪ '+esc(payload.reply)+'</div>':'';
  const reactions=payload.rx?Object.entries(payload.rx).map(([uid,emoji])=>'<span class="b-reaction">'+esc(emoji)+'</span>').join(''):'';
  el.innerHTML=reply+'<div class="b-body">'+bodyHTML(payload)+'</div><div class="b-reactions">'+reactions+'</div><div class="b-actions"><button type="button" data-act="reply">Reply</button><button type="button" data-act="react">React</button><button type="button" data-act="forward">Forward</button>'+(mine&&payload.k==='text'?'<button type="button" data-act="edit">Edit</button>':'')+(mine?'<button type="button" data-act="delete">Delete</button>':'')+'</div><div class="b-meta"><span class="b-time"></span>'+(mine?'<span class="b-tick"></span>':'')+'</div>';
  return el;
}
function paint(){
  const box=$('chatList'),near=box.scrollHeight-box.scrollTop-box.clientHeight<140;
  const frag=document.createDocumentFragment();let last='',bad=0,fromHer=0;
  items.filter(i=>{if(!searchTerm)return true;const p=plain.get(i.id)||{};return String(p.t||'').toLowerCase().includes(searchTerm)}).forEach(i=>{
    const dt=i.d.ts&&i.d.ts.toDate?i.d.ts.toDate():new Date();
    const lab=dayLabel(dt);if(lab!==last){const s=document.createElement('div');s.className='day-sep';s.innerHTML='<span>'+esc(lab)+'</span>';frag.appendChild(s);last=lab}
    let el=nodes.get(i.id);if(!el){el=makeNode(i);nodes.set(i.id,el)}
    el.querySelector('.b-time').textContent=tm(dt);
    const tk=el.querySelector('.b-tick');if(tk)tk.innerHTML=ticks(i);
    if(i.d.from!==me.uid){fromHer++;if(!plain.get(i.id))bad++}
    frag.appendChild(el);
  });
  for(const id of [...nodes.keys()])if(!items.some(i=>i.id===id))nodes.delete(id);
  box.replaceChildren(frag);
  $('chatEmpty').hidden=items.length>0;
  $('chatWarn').hidden=!(fromHer&&bad===fromHer);
  const lastMine=items.length&&items[items.length-1].d.from===me.uid;
  if(near||firstLoad||lastMine)box.scrollTop=box.scrollHeight;
}
async function updateEncryptedMessage(id,mutate){
  const old=plain.get(id);if(!old)return;
  const next={...old};mutate(next);const sealed=await seal(next);
  await store.collection('chat').doc('main').collection('messages').doc(id).update({iv:sealed.iv,ct:sealed.ct,kind:next.k});
  plain.set(id,next);nodes.delete(id);paint();
}
$('chatList').addEventListener('click',async e=>{
  const img=e.target.closest('.b-img');if(img){$('chatLight').querySelector('img').src=img.src;$('chatLight').hidden=false;return}
  if(e.target.closest('audio'))return;
  const bubble=e.target.closest('.bubble');if(!bubble)return;
  const id=bubble.dataset.id,entry=items.find(x=>x.id===id),payload=plain.get(id)||{};
  const action=e.target.closest('[data-act]')?.dataset.act;
  if(!action)return;
  try{
    if(action==='delete'){
      if(confirm('Delete this message for both of you?'))await store.collection('chat').doc('main').collection('messages').doc(id).delete();
    }else if(action==='reply'){
      replyTo={id,text:String(payload.t|| (payload.k==='img'?'Photo':'Voice message')).slice(0,100)};
      $('replyText').textContent='Replying to: '+replyTo.text;$('replyStrip').hidden=false;inp.focus();
    }else if(action==='edit'){
      const value=prompt('Edit your message:',payload.t||'');if(value!==null&&value.trim())await updateEncryptedMessage(id,p=>{p.t=value.trim()});
    }else if(action==='forward'){
      if(confirm('Forward this message into your chat?'))await sendPayload({...payload,reply:undefined,rx:undefined});
    }else if(action==='react'){
      const emoji=prompt('Choose a reaction: ❤️ 😂 👍 😢 😍','❤️');if(emoji)await updateEncryptedMessage(id,p=>{p.rx={...(p.rx||{}),[me.uid]:emoji.slice(0,8)}});
    }
  }catch(err){console.error(err);say(T('That action could not be completed.','Ba a iya kammala wannan aikin ba.'))}
});
$('chatSearch').addEventListener('input',e=>{searchTerm=e.target.value.trim().toLowerCase();paint()});
$('replyCancel').onclick=()=>{replyTo=null;$('replyStrip').hidden=true};
$('chatLight').addEventListener('click',()=>{$('chatLight').hidden=true});

/* ---------- typing and "last seen" ---------- */
function paintStatus(){
  const other=Object.entries(statusDocs).find(([id])=>me&&id!==me.uid),el=$('chatState');
  if(!other){el.textContent='';return}
  const s=other[1],now=Date.now(),ms=f=>s[f]&&s[f].toMillis?s[f].toMillis():0;
  if(now-ms('typingAt')<5500){el.textContent=T('typing…','yana rubutu…');el.className='typing';setTimeout(paintStatus,5600);return}
  el.className='';
  if(now-ms('seenAt')<100000)el.textContent=T('online','yana kan layi');
  else if(ms('seenAt'))el.textContent=T('last seen ','an ganshi ƙarshe ')+tm(new Date(ms('seenAt')));
  else el.textContent='';
}
function typing(){
  const n=Date.now();if(n-lastTyping<2500||!me)return;lastTyping=n;
  store.collection('chat').doc('main').collection('status').doc(me.uid).set({role,typingAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).catch(()=>{});
}

/* ---------- sending ---------- */
async function sendPayload(p){
  if(!key||!me)return;
  const s=await seal(p);
  if(s.ct.length>900000){say(T('That file is too big to send.','Wannan fayil ya yi girma da yawa.'));return}
  store.collection('chat').doc('main').collection('messages').add({from:me.uid,role,kind:p.k,iv:s.iv,ct:s.ct,ts:firebase.firestore.FieldValue.serverTimestamp(),delivered:false,seen:false})
    .catch(err=>{console.error(err);say(T('Message not sent. Check your connection.','Ba a aika saƙon ba. Ka duba haɗin intanet.'))});
}
const inp=$('chatInput');
function syncBtn(){const has=inp.value.trim().length>0;$('chatSend').hidden=!has;$('chatMic').hidden=has;inp.style.height='auto';inp.style.height=Math.min(inp.scrollHeight,120)+'px'}
inp.addEventListener('input',()=>{syncBtn();typing()});
function sendText(){const t=inp.value.trim();if(!t)return;const payload={k:'text',t};if(replyTo)payload.reply=replyTo.text;replyTo=null;$('replyStrip').hidden=true;inp.value='';syncBtn();sendPayload(payload);inp.focus()}
$('chatSend').onclick=sendText;
inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&window.matchMedia('(hover:hover)').matches){e.preventDefault();sendText()}});

/* photos */
$('chatAttach').onclick=()=>$('chatPhoto').click();
$('chatPhoto').addEventListener('change',async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  try{say(T('Preparing photo…','Ana shirya hoton…'));const src=await shrink(f);await sendPayload({k:'img',src})}
  catch(err){console.error(err);say(T('Could not use that photo.','Ba a iya amfani da wannan hoton ba.'))}
});
async function shrink(file){
  const bmp=await createImageBitmap(file);let max=dataSaver()?640:1000,q=dataSaver()?.55:.72,out='';
  for(let t=0;t<8;t++){
    const k=Math.min(1,max/Math.max(bmp.width,bmp.height)),c=document.createElement('canvas');
    c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);
    c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);
    if(out.length<(dataSaver()?220000:480000))break;q-=.1;if(q<.4){q=.65;max*=.75}
  }
  return out;
}

/* voice notes */
let rec=null,recStream=null,recChunks=[],recT0=0,recTick=null,recCancel=false;
function fmt(s){return Math.floor(s/60)+':'+pad(s%60)}
$('chatMic').onclick=async()=>{
  if(!navigator.mediaDevices||!window.MediaRecorder){say(T('Voice notes are not supported on this phone.','Wannan wayar ba ta goyon bayan saƙon murya.'));return}
  try{recStream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){say(T('Allow the microphone to send voice notes.','Ka ba da izinin makirufo don aika saƙon murya.'));return}
  const mime=['audio/webm;codecs=opus','audio/webm','audio/mp4'].find(m=>MediaRecorder.isTypeSupported(m))||'';
  rec=new MediaRecorder(recStream,mime?{mimeType:mime,audioBitsPerSecond:dataSaver()?12000:24000}:{audioBitsPerSecond:dataSaver()?12000:24000});
  recChunks=[];recCancel=false;rec.ondataavailable=e=>e.data.size&&recChunks.push(e.data);
  rec.onstop=async()=>{
    recStream.getTracks().forEach(t=>t.stop());clearInterval(recTick);$('chatBar').hidden=false;$('chatRec').hidden=true;
    if(recCancel||!recChunks.length)return;
    const dur=Math.max(1,Math.round((Date.now()-recT0)/1000)),blob=new Blob(recChunks,{type:rec.mimeType||'audio/webm'});
    const src=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(blob)});
    if(src.length>650000){say(T('Voice note too long.','Saƙon muryar ya yi tsawo.'));return}
    sendPayload({k:'voice',src,dur});
  };
  rec.start();recT0=Date.now();$('chatBar').hidden=true;$('chatRec').hidden=false;$('recTime').textContent='0:00';
  recTick=setInterval(()=>{const s=Math.round((Date.now()-recT0)/1000);$('recTime').textContent=fmt(s);if(s>=(dataSaver()?60:90))rec.stop()},500);
};
$('recSend').onclick=()=>{if(rec&&rec.state!=='inactive')rec.stop()};
$('recCancel').onclick=()=>{recCancel=true;if(rec&&rec.state!=='inactive')rec.stop()};

/* ---------- menu ---------- */
$('chatMenuBtn').onclick=e=>{e.stopPropagation();$('chatMenu').hidden=!$('chatMenu').hidden};
document.addEventListener('click',()=>{if($('chatMenu'))$('chatMenu').hidden=true});
$('chatDataSaver').textContent='Data Saver: '+(dataSaver()?'On':'Off');
$('chatDataSaver').onclick=()=>{LS.set('hb_chat_data_saver',dataSaver()?'0':'1');$('chatDataSaver').textContent='Data Saver: '+(dataSaver()?'On':'Off');if(unsubMsg){unsubMsg();unsubMsg=null;unsubMsg=store.collection('chat').doc('main').collection('messages').orderBy('ts','desc').limit(dataSaver()?60:200).onSnapshot({includeMetadataChanges:true},onMessages,err=>console.error(err));}say(dataSaver()?'Data Saver enabled: loads fewer recent messages and compresses new media.':'Data Saver disabled')};
$('chatNotif').onclick=async()=>{
  if(!('Notification' in window)){say(T('Notifications are not supported here.','Wannan wayar ba ta goyon bayan sanarwa.'));return}
  const r=await Notification.requestPermission();say(r==='granted'?T('Notifications are on 💌','An kunna sanarwa 💌'):T('Notifications are off.','An kashe sanarwa.'));
};
$('chatPhraseChange').onclick=$('chatWarnBtn').onclick=()=>{LS.del('hb_chat_phrase');stop();show('chatLogin');prefill();$('chatPhrase').value='';$('chatPhrase').focus()};
$('chatOut').onclick=async()=>{LS.del('hb_chat_phrase');stop();try{await auth.signOut()}catch(e){}show('chatLogin');prefill()};

syncBtn();
show('chatLogin');
boot();
})();
