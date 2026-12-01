const $ = (id) => document.getElementById(id);
const read = (key, fallback=[]) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const escapeHTML = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600);}
$('menuBtn').addEventListener('click',()=>$('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('mainNav').classList.remove('open')));

const starterJokes=[
["Malamin lissafi","Malam ya tambayi dalibi: Idan kana da apple biyar, na karbe biyu, me ya rage? Dalibi ya ce: Fushi malam, domin ba naka ba ne! 😂"],
["Wayar zamani","Wani ya ce wa abokinsa: Wayata tana da memory 256GB. Abokin ya ce: To ka saka min tunanin bashi na ciki, ko za ta manta?"],
["Mai azumi","Wani yaro ya ce: Baba yau na yi azumi. Baba ya ce: Har zuwa yaushe? Ya ce: Har zuwa lokacin da na tuna akwai kunu a fridge!"],
["A makaranta","Malam: Me yasa ka makara? Dalibi: Na bi mafarki ne malam. Malam: Wane irin mafarki? Dalibi: Na yi mafarkin ina tafiya a hankali, ban so in farka kafin in isa ba!"],
["Kaza mai wayo","Wani ya kori kaza tana gudu. Ya ce: Tsaya! Kazar ta ce: Ka fara gaya min dalilin da zai sa in tsaya!"],
["A kasuwa","Mai saye: Wannan agogon nawa ne? Mai kaya: Naira dubu goma. Mai saye: Yana nuna lokaci kuwa? Mai kaya: A'a, yana tunatar da kai cewa ka kashe dubu goma!"],
["Bature da Hausa","Bature ya tambayi yaro: How are you? Yaron ya ce: Lafiya kalau. Bature ya ce: I don't understand. Yaron ya ce: Ni ma ban gane Turancin naka ba!"],
["Bacci","Wani ya ce: Ina son in rage bacci. Abokinsa ya ce: Ka fara da cire matashin kai daga karkashin kanka. Ya ce: Kai! Wannan shawara ce ko korar ni daga gida?"]
];
function renderMemories(){const items=read('hb_memories');$('memoryList').innerHTML=items.length?items.map((x,i)=>`<article class="memory-item"><small>${escapeHTML(x.date||'A special day')}</small><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.text)}</p></article>`).join(''):'<p class="privacy-note">Your shared memories will appear here when you add them.</p>'}
function renderLetters(){const items=read('hb_letters');$('letterList').innerHTML=items.map(x=>`<article class="story-card"><small>${escapeHTML(x.date)}</small><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.text)}</p></article>`).join('')}
function renderJokes(){const custom=read('hb_jokes');$('jokeList').innerHTML=[...starterJokes.map(x=>({title:x[0],text:x[1],date:'Hausa Dariya'})),...custom].map(x=>`<article class="story-card"><small>😂 ${escapeHTML(x.date||'Our joke corner')}</small><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.text)}</p></article>`).join('')}
$('memoryForm').addEventListener('submit',e=>{e.preventDefault();const a=read('hb_memories');a.unshift({title:$('memoryTitle').value.trim(),text:$('memoryText').value.trim(),date:new Date().toLocaleDateString()});write('hb_memories',a);e.target.reset();renderMemories();toast('Memory saved ❤️')});
$('letterForm').addEventListener('submit',e=>{e.preventDefault();const a=read('hb_letters');a.unshift({title:$('letterTitle').value.trim(),text:$('letterText').value.trim(),date:new Date().toLocaleDateString()});write('hb_letters',a);e.target.reset();renderLetters();toast('Letter saved ❤️')});
$('jokeForm').addEventListener('submit',e=>{e.preventDefault();const a=read('hb_jokes');a.unshift({title:$('jokeTitle').value.trim(),text:$('jokeText').value.trim(),date:new Date().toLocaleDateString()});write('hb_jokes',a);e.target.reset();renderJokes();toast('Story added 😂')});
let dbPromise;
function db(){if(dbPromise)return dbPromise;dbPromise=new Promise((resolve,reject)=>{const req=indexedDB.open('HUBBUNA_Photos',1);req.onupgradeneeded=()=>req.result.createObjectStore('photos',{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});return dbPromise}
async function photoAll(){const d=await db();return new Promise((res,rej)=>{const r=d.transaction('photos').objectStore('photos').getAll();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function photoPut(item){const d=await db();return new Promise((res,rej)=>{const r=d.transaction('photos','readwrite').objectStore('photos').put(item);r.onsuccess=res;r.onerror=()=>rej(r.error)})}
async function photoDelete(id){const d=await db();return new Promise((res,rej)=>{const r=d.transaction('photos','readwrite').objectStore('photos').delete(id);r.onsuccess=res;r.onerror=()=>rej(r.error)})}
async function renderPhotos(){try{const items=await photoAll();$('photoGrid').innerHTML='';for(const item of items){const url=URL.createObjectURL(item.blob);const card=document.createElement('article');card.className='photo-card';card.innerHTML=`<img alt="Saved memory photo"><button aria-label="Delete photo">×</button><p>${escapeHTML(item.name||'A memory')}</p>`;card.querySelector('img').src=url;card.querySelector('button').onclick=async()=>{await photoDelete(item.id);renderPhotos();toast('Photo deleted')};$('photoGrid').append(card)}}catch(e){console.error(e);toast('Photo storage is unavailable in this browser')}}
$('photoInput').addEventListener('change',async e=>{for(const file of e.target.files){await photoPut({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random()),name:file.name,blob:file,added:new Date().toISOString()})}e.target.value='';renderPhotos();toast('Photos saved on this device ❤️')});
$('exportPhotos').onclick=async()=>{const items=await photoAll();const packed=[];for(const x of items){packed.push({id:x.id,name:x.name,type:x.blob.type,data:await blobToData(x.blob)})}download(JSON.stringify(packed),'hubbuna-photo-backup.json','application/json')};
$('importPhotos').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const arr=JSON.parse(await f.text());for(const x of arr){const blob=await (await fetch(x.data)).blob();await photoPut({id:x.id||String(Date.now()+Math.random()),name:x.name,blob})}renderPhotos();toast('Photo backup restored')}catch{toast('Could not read that backup file')}e.target.value=''});
function blobToData(blob){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob)})}
function download(content,name,type){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([content],{type}));a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
$('exportData').onclick=()=>download(JSON.stringify({memories:read('hb_memories'),letters:read('hb_letters'),jokes:read('hb_jokes')},null,2),'hubbuna-text-backup.json','application/json');
$('clearData').onclick=()=>{if(confirm('Clear saved memories, letters and custom stories from this browser? Photos will not be deleted.')){['hb_memories','hb_letters','hb_jokes'].forEach(k=>localStorage.removeItem(k));renderMemories();renderLetters();renderJokes();toast('Text data cleared')}};
$('themeToggle').onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('hb_theme',document.body.classList.contains('dark')?'dark':'light')};
if(localStorage.getItem('hb_theme')==='dark')document.body.classList.add('dark');
renderMemories();renderLetters();renderJokes();renderPhotos();

/* Install prompt: show once per browser unless user chooses to install. */
let deferredInstallPrompt=null;
const overlay=$('installOverlay');
function isStandalone(){return window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true}
function closeInstall(){overlay.classList.remove('show');overlay.setAttribute('aria-hidden','true')}
function showInstall(){if(isStandalone()||localStorage.getItem('hb_install_dismissed')==='yes')return;overlay.classList.add('show');overlay.setAttribute('aria-hidden','false')}
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstallPrompt=event;$('installHelp').textContent='Tap Install Now to add HUBBUNA to your device.';});
window.addEventListener('appinstalled',()=>{deferredInstallPrompt=null;closeInstall();localStorage.setItem('hb_install_dismissed','yes');toast('HUBBUNA installed successfully ❤️')});
$('installNow').addEventListener('click',async()=>{if(deferredInstallPrompt){deferredInstallPrompt.prompt();const choice=await deferredInstallPrompt.userChoice;if(choice.outcome==='accepted'){localStorage.setItem('hb_install_dismissed','yes');closeInstall()}deferredInstallPrompt=null;}else{$('installHelp').textContent='On Android Chrome: tap ⋮ (three dots), then “Install app” or “Add to Home screen”. If you do not see it, make sure you are using the published HTTPS website.';toast('Use your browser menu to add HUBBUNA to Home screen.')}});
$('maybeLater').onclick=()=>{localStorage.setItem('hb_install_dismissed','yes');closeInstall()};
$('closeInstall').onclick=()=>{localStorage.setItem('hb_install_dismissed','yes');closeInstall()};
overlay.addEventListener('click',e=>{if(e.target===overlay){localStorage.setItem('hb_install_dismissed','yes');closeInstall()}});
if(!isStandalone()&&localStorage.getItem('hb_install_dismissed')!=='yes'){setTimeout(showInstall,1800)}
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('Service worker registration failed',err)));
