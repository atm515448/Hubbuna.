const $ = (id) => document.getElementById(id);
const read = (key, fallback=[]) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const escapeHTML = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600);}
$('menuBtn').addEventListener('click',()=>$('mainNav').classList.toggle('open'));
function showPage(page, updateHash=true){
  const valid=['home','us','story','days','letters','funny','poems','gallery','duas','more'];
  if(!valid.includes(page)) page='home';
  document.querySelectorAll('.app-page').forEach(el=>el.classList.toggle('is-active',el.dataset.page===page));
  document.querySelectorAll('[data-route]').forEach(a=>a.classList.toggle('active',a.dataset.route===page));
  $('mainNav').classList.remove('open');
  if(updateHash && location.hash!=='#'+page) history.pushState({page},'', '#'+page);
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-route]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showPage(a.dataset.route)}));
window.addEventListener('popstate',()=>showPage(location.hash.slice(1)||'home',false));
showPage(location.hash.slice(1)||'home',false);

const starterJokes=[
["Dalibin da ya yi shiri","Malam: Me ya sa ba ka yi homework ba? Dalibi: Na yi niyya sosai malam. Malam: To ina aikin? Dalibi: Ai niyya ita ce rabin aiki! Malam: To yau za ka yi sauran rabin a ofis dina. 😂"],
["Wayar da ta fi mai ita wayo","Wani ya sayi waya mai fingerprint. Da safe ya kasa budewa. Ya gwada babban yatsansa, karamin yatsa, har da na kafa. Abokinsa ya ce: Me kake yi? Ya ce: Jiya na yi barci a kan wayar, watakila ta haddace fuskar matashi na!"],
["A gidan likita","Likita: Kana samun barci da wuri? Mara lafiya: Sosai. Likita: To me ya kawo ka? Mara lafiya: Ina barci da wuri, amma matsalar ita ce ina tashi da wuri don in ci gaba da tunanin bashi!"],
["Mai neman aiki","Ma'aikaci: Kana da kwarewa? Mutum: Sosai. Ma'aikaci: Wace irin kwarewa? Mutum: Zan iya zama a gida tsawon wata uku ba tare da na gaji da zama ba. Ma'aikaci: Wannan ba kwarewar aiki ba ce. Mutum: To ku dauke ni, zan koya muku yadda ake!"],
["Baba da remote","Baba ya ce wa dansa: Ka kawo min remote. Yaron ya kawo shi. Baba: Ka rage sautin TV. Yaron ya ce: Baba ai remote din nan ba shi da magana, sai ka danna shi!"],
["A wajen mai gyaran waya","Mai gyara: Wayarka ta shiga ruwa? Mai ita: A'a, kawai ta yi wanka ne. Mai gyara: To me ya sa ba ta tashi? Mai ita: Wata kila ruwan ya yi sanyi, tana bukatar bargon caji!"],
["Mai mantuwa","Wani ya je shago ya ce: Ka ba ni abin da na zo saya. Dan shago: Me ka zo saya? Ya ce: Ai shi nake kokarin tunawa tun daga gida. Ka fara kawo min kujera in zauna in tuna!"],
["A makarantar tuƙi","Malamin tuki: Idan ka ga mutum a hanya, me za ka yi? Dalibi: Zan taka birki. Malami: Idan birkin ya ki? Dalibi: Sai in kira shi mu tattauna matsalar motar tare!"],
["Mai cin abinci","Uwa: Me ya sa ka bar abinci a faranti? Yaro: Na bar shi ne don gobe. Uwa: Ai ba ajiya ba ne wannan. Yaro: To ki saka min a fridge, shi ma yana bukatar gida!"],
["Kaza da agogo","Wani ya rataya agogo a dakin kaji. Abokinsa ya tambaya: Me ya sa? Ya ce: Ina son kajina su rika yin kwai a kan lokaci. Bayan kwana biyu sai kazar ta fara yin kara da karfe uku na dare, agogon ya koya mata aikin alarm!"],
["Mai son motsa jiki","Aboki: Kana motsa jiki? Mutum: Eh, kullum. Aboki: Wane irin motsa jiki? Mutum: Ina daga wayata daga kan tebur zuwa kunne sau da yawa a rana!"],
["A wajen mai sayar da takalma","Mai saye: Wannan takalmin zai yi min? Mai kaya: Tabbas. Mai saye: Amma yana dan matse kafa. Mai kaya: Ka saba da shi. Mai saye: Ni dai ina son takalmi ya saba da ni, ba ni in sha wahala saboda shi ba!"],
["Dalibi da agogo","Malam: Me ya sa kake kallon agogo kullum? Dalibi: Ina jiran lokacin hutu. Malam: Amma yanzu muka fara darasi. Dalibi: Shi ya sa nake fara jira da wuri, malam!"],
["Kudin mota","Fasinja: Nawa ne kudin zuwa kasuwa? Direba: Naira dari biyar. Fasinja: Ka rage dari biyu. Direba: To ka sauka a nan, kasuwar tana can gaba. Fasinja: Ai na ce ka rage kudin, ba ka rage hanya ba!"],
["Aure da girki","Miji: Abincin nan ya yi dadi sosai, me kika saka? Mata: Soyayya. Miji: To me ya sa yake da gishiri sosai? Mata: Na kara soyayyar ne sau biyu, ka san ina son ka!"],
["Mai neman sirri","Wani ya tambayi abokinsa: Yaya kake samun nutsuwa? Ya ce: Ina kashe waya. Abokin: To me kake yi bayan ka kashe ta? Ya ce: Ina zaune ina tunanin wanda zai fara nemana. Idan ba wanda ya kira ba, sai in kunna ta in duba ko network ne ya bata!"],
["A kasuwar tumatur","Mai saye: Tumatur din nan ya yi tsada. Mai kaya: Ai ya yi kyau. Mai saye: To ni ba kyau nake nema ba, miya nake son yi!"],
["Yaro da azumi","Baba: Yau kana azumi? Yaro: Eh. Baba: Ka ci komai? Yaro: Ban ci komai ba, na sha ruwa ne kawai. Baba: To ai ruwa ma yana karya azumi. Yaro: Na sha ne don in taimaka wa azumin kada ya ji kishirwa!"],
["Mai gyaran agogo","Mutum: Agogona yana gaba da lokaci. Mai gyara: To ka mayar da shi baya. Mutum: Na gwada, amma yanzu ya koma jiya!"],
["A dakin karatu","Dalibi ya shiga library ya ce: Ina neman littafin yadda ake cin jarabawa ba tare da karatu ba. Ma'aikaci: Akwai shi, amma an dauke shi. Dalibi: Wa ya dauka? Ma'aikaci: Duk wanda ya same shi bai dawo da shi ba, domin ya ci jarabawa!"],
["Kiran waya","Wani ya kira abokinsa: Ina kake? Abokin: Ina kan hanya. Bayan awa daya ya sake kira: Har yanzu kana kan hanya? Ya ce: Eh, amma yanzu hanyar ta fara sanina!"],
["Mai sayen agwagwa","Mai saye: Wannan agwagwar tana yin kwai? Mai kaya: A'a, agwagwa ce. Mai saye: To me ya sa ka ce tana da amfani? Mai kaya: Tana iyo, tana tafiya, kuma tana kallon ka kamar tana da shawara!"],
["Baba da Wi-Fi","Yaro: Baba, Wi-Fi ya yanke. Baba: To ku fita ku yi magana da juna. Bayan minti biyar yaron ya dawo: Baba, mun yi magana, amma ba mu san password din tattaunawar ba!"],
["Mai barci a aji","Malam: Me ya sa kake barci a aji? Dalibi: Ina kokarin haddace darasi ne cikin mafarki. Malam: To me ka haddace? Dalibi: Na tuna cewa na yi mafarki, amma darasin ya ki zuwa!"],
["Dan kasuwa mai gaskiya","Mai saye: Wannan kayan sabo ne? Dan kasuwa: Sabon abu ne a gare ni, amma ban san ko a gare ka sabon abu ne ba!"],
["A wajen mai aski","Mutum: Ka rage min gashi kadan. Mai aski ya rage sosai. Mutum: Na ce kadan fa! Mai aski: Na rage kadan ne, sai dai na rage shi a dukkan kai!"],
["Makaranta da hutu","Malam: Wa ya fi son makaranta? Kowa ya yi shiru. Malam: To wa ya fi son hutu? Duk dalibai suka daga hannu. Malam: To me ya sa kuka zo makaranta? Wani ya ce: Don mu tabbatar hutu ya zo da gaske!"],
["Mai tambayar hanya","Mutum: Don Allah ina hanyar asibiti? Wani: Ka bi titi nan ka juya hagu. Mutum: Idan na ji sauki fa? Wani: To ka juya dama ka koma gida!"],
["Abinci mai zafi","Yaro ya hura miya sau goma. Uwa: Me ya sa kake hura ta haka? Yaro: Ina sanyaya ta ne. Uwa: To me ya sa har yanzu ba ka ci ba? Yaro: Ina jiran ta ta gane cewa na gaji!"],
["Mai neman arziki","Aboki: Kana son zama attajiri? Mutum: Sosai. Aboki: Ka fara da ajiye kudi. Mutum: Na fara. Aboki: Nawa ka ajiye? Mutum: Na ajiye burin zama attajiri a zuciyata!"]
];
const storyFoundations=[
{date:'THE NAMES',title:'Abdussalam & Khadijah',text:'This space was made for Abdussalam Tahir and Khadijah Lawal. Two names held here with care — and a story that should be told truthfully, in their own words.'},
{date:'THE NAMES WE KEEP',title:'Abu Abdullah & Ummu Abdullah',text:'Abdussalam is known here as Abu Abdullah (أبو عبد الله), and Khadijah as Ummu Abdullah (أم عبد الله). These are the names and identities chosen for this little world.'},
{date:'THE NICKNAMES',title:'Habiby & Habibaty ❤️',text:'He is Habiby to her. She is Habibaty to him — his favourite name for her — and also Kaunata, Masoyiyata, Gimbiyata, Hajiyata and My Queen. A small word can carry affection, warmth and a reminder that someone is thought of.'},
{date:'WHAT THIS SPACE HOLDS',title:'Words, laughter and memories',text:'HUBBUNA keeps love notes, Hausa humour, photographs, duas and personal memories together. The moments saved here should be real and meaningful to both of you.'},
{date:'THE VALUES',title:'Respect, patience and sincerity',text:'A lasting bond needs more than sweet words. It needs honesty, good character, listening, patience, mercy and respect — especially when days are difficult.'},
{date:'THE HOPE',title:'Our Love, Our Prayers, Our Future',text:'The future is not something this app can predict. It is a hope to approach with sincere intentions, dua, wise choices and trust in Allah.'}
];
const poems=[
{title:'Addu’ar Alheri',tag:'HAUSA',text:'Allah Ya sa alheri ya zama jagora,\nYa sa gaskiya ta zama haske,\nIdan hanya ta yi tsawo, mu tuna da addu’a,\nDomin abin da aka nema da alheri ya fi dadin zuciya.'},
{title:'Habibaty',tag:'HAUSA',text:'Ba wai kalma kawai ba ce,\nSuna ne mai dauke da kulawa,\nMurmushi ya zama kamar safiya,\nAllah Ya kiyaye ki cikin rahama.'},
{title:'A Quiet Prayer',tag:'ENGLISH',text:'May peace find you in the morning,\nMay courage stay when days are long,\nMay every step be guided by goodness,\nAnd may your heart remain strong.'},
{title:'Abu Abdullah',tag:'HAUSA',text:'Aiki da gaskiya su zama ado,\nHakuri ya zama abokin tafiya,\nBa alkawari da baki kadai ba,\nSai kyakkyawan hali a kowace rana.'},
{title:'Makoma',tag:'HAUSA',text:'Gobe a hannun Allah take,\nMu yi kokari, mu yi addu’a,\nMu zabi alheri a yau,\nMu bar sakamako ga Mahalicci.'}
];
function renderPoems(){$('poemList').innerHTML=poems.map(x=>`<article class="poem-card"><small>${escapeHTML(x.tag)}</small><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.text).replace(/\n/g,'<br>')}</p></article>`).join('')}
function renderMemories(){const saved=read('hb_memories');const items=[...storyFoundations,...saved];$('memoryList').innerHTML=items.map(x=>`<article class="memory-item"><small>${escapeHTML(x.date||'A REAL MEMORY')}</small><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.text)}</p></article>`).join('')}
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
$('exportData').onclick=()=>download(JSON.stringify({memories:read('hb_memories'),letters:read('hb_letters'),jokes:read('hb_jokes'),days:read('hb_days')},null,2),'hubbuna-text-backup.json','application/json');
$('clearData').onclick=()=>{if(confirm('Clear saved memories, letters and custom stories from this browser? Photos will not be deleted.')){['hb_memories','hb_letters','hb_jokes','hb_days'].forEach(k=>localStorage.removeItem(k));renderMemories();renderLetters();renderJokes();renderDays();toast('Text data cleared')}};
$('themeToggle').onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('hb_theme',document.body.classList.contains('dark')?'dark':'light');toast(document.body.classList.contains('dark')?'Night mode 🌙':'Day mode ☀️')};
if(localStorage.getItem('hb_theme')==='dark')document.body.classList.add('dark');
renderMemories();renderLetters();renderJokes();renderPoems();renderPhotos();

/* Install prompt: show once per browser unless user chooses to install. */
let deferredInstallPrompt=null;
const overlay=$('installOverlay');
function isStandalone(){return window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true}
function closeInstall(){overlay.classList.remove('show');overlay.setAttribute('aria-hidden','true')}
function showInstall(){if(document.documentElement.classList.contains('is-locked'))return;if(isStandalone()||localStorage.getItem('hb_install_dismissed')==='yes')return;overlay.classList.add('show');overlay.setAttribute('aria-hidden','false')}
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstallPrompt=event;$('installHelp').textContent='Tap Install Now to add HUBBUNA to your device.';});
window.addEventListener('appinstalled',()=>{deferredInstallPrompt=null;closeInstall();localStorage.setItem('hb_install_dismissed','yes');toast('HUBBUNA installed successfully ❤️')});
$('installNow').addEventListener('click',async()=>{if(deferredInstallPrompt){deferredInstallPrompt.prompt();const choice=await deferredInstallPrompt.userChoice;if(choice.outcome==='accepted'){localStorage.setItem('hb_install_dismissed','yes');closeInstall()}deferredInstallPrompt=null;}else{$('installHelp').textContent='On Android Chrome: tap ⋮ (three dots), then “Install app” or “Add to Home screen”. If you do not see it, make sure you are using the published HTTPS website.';toast('Use your browser menu to add HUBBUNA to Home screen.')}});
$('maybeLater').onclick=()=>{localStorage.setItem('hb_install_dismissed','yes');closeInstall()};
$('closeInstall').onclick=()=>{localStorage.setItem('hb_install_dismissed','yes');closeInstall()};
overlay.addEventListener('click',e=>{if(e.target===overlay){localStorage.setItem('hb_install_dismissed','yes');closeInstall()}});
if(!isStandalone()&&localStorage.getItem('hb_install_dismissed')!=='yes'){setTimeout(showInstall,1800)}
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('Service worker registration failed',err)));


/* ==========================================================
   v6: Our Days (countdowns) · Backup everything · PIN lock
   ========================================================== */
const DAY_MS=864e5;
const todayStart=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const parseLocalDate=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
function dayInfo(ev){
  const today=todayStart(),base=parseLocalDate(ev.date);
  if(ev.yearly){
    let next=new Date(today.getFullYear(),base.getMonth(),base.getDate());
    if(next<today)next=new Date(today.getFullYear()+1,base.getMonth(),base.getDate());
    return {diff:Math.round((next-today)/DAY_MS),years:next.getFullYear()-base.getFullYear(),past:false};
  }
  const diff=Math.round((base-today)/DAY_MS);
  return {diff:Math.abs(diff),years:0,past:diff<0,today:diff===0};
}
const dayText=(info)=>info.past?`${info.diff} day${info.diff===1?'':'s'} ago`:(info.diff===0?'Today 🎉':(info.diff===1?'Tomorrow':`${info.diff} days to go`));
const fmtDate=s=>parseLocalDate(s).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'});
function sortedDays(){
  return read('hb_days').map((e,i)=>({...e,i,info:dayInfo(e)})).sort((a,b)=>(a.info.past-b.info.past)||(a.info.past?a.info.diff-b.info.diff:a.info.diff-b.info.diff));
}
function renderDays(){
  const items=sortedDays();
  $('daysList').innerHTML=items.length?items.map(x=>{
    const big=x.info.past?x.info.diff:(x.info.diff===0?'🎉':x.info.diff);
    const label=x.info.past?`day${x.info.diff===1?'':'s'} ago`:(x.info.diff===0?'Today!':`day${x.info.diff===1?'':'s'} to go`);
    const sub=x.yearly&&x.info.years>0?`${x.info.years} year${x.info.years===1?'':'s'} · every year`:(x.yearly?'every year':'one time');
    return `<article class="day-card${x.info.diff===0&&!x.info.past?' is-today':''}"><button class="day-del" data-i="${x.i}" aria-label="Delete this day">×</button><small>${escapeHTML(sub)}</small><h3>${escapeHTML(x.title)}</h3><div class="day-num">${big}</div><div class="day-label">${label}</div><p>${escapeHTML(fmtDate(x.date))}</p></article>`;
  }).join(''):'<div class="empty-note"><b>No special days yet</b><p>Add the first real date below — an anniversary, a birthday, or a day you are waiting for.</p></div>';
  renderNextDay();
}
function renderNextDay(){
  const up=sortedDays().filter(x=>!x.info.past)[0];
  $('nextDay').innerHTML=up?`<a class="next-band" href="#days" data-route="days"><span>NEXT SPECIAL DAY</span><b>${escapeHTML(up.title)}</b><em>${dayText(up.info)}</em></a>`:'';
  $('nextDay').querySelectorAll('[data-route]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showPage(a.dataset.route)}));
}
$('dayForm').addEventListener('submit',e=>{e.preventDefault();const a=read('hb_days');a.push({title:$('dayTitle').value.trim(),date:$('dayDate').value,yearly:$('dayYearly').checked});write('hb_days',a);e.target.reset();$('dayYearly').checked=true;renderDays();toast('Special day saved ❤️')});
$('daysList').addEventListener('click',e=>{const b=e.target.closest('.day-del');if(!b)return;if(!confirm('Delete this special day?'))return;const a=read('hb_days');a.splice(Number(b.dataset.i),1);write('hb_days',a);renderDays();toast('Day removed')});
renderDays();

/* ---------- Backup everything ---------- */
const ymd=d=>d.toISOString().slice(0,10);
function updateBackupInfo(){
  const t=Number(localStorage.getItem('hb_last_backup'))||0;
  $('backupInfo').textContent=t?`Last backup: ${new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})}. One file holds memories, letters, stories, special days and photos.`:'No backup yet. One file holds your memories, letters, stories, special days and photos.';
}
$('backupAll').onclick=async()=>{
  try{
    const photos=[];for(const x of await photoAll())photos.push({id:x.id,name:x.name,type:x.blob.type,data:await blobToData(x.blob)});
    const data={app:'HUBBUNA',version:6,created:new Date().toISOString(),memories:read('hb_memories'),letters:read('hb_letters'),jokes:read('hb_jokes'),days:read('hb_days'),photos};
    download(JSON.stringify(data),`hubbuna-backup-${ymd(new Date())}.json`,'application/json');
    localStorage.setItem('hb_last_backup',String(Date.now()));updateBackupInfo();toast(`Backup saved (${photos.length} photo${photos.length===1?'':'s'}) ❤️`);
  }catch(err){console.error(err);toast('Could not create the backup')}
};
function mergeList(cur,inc,keyFn){const seen=new Set(cur.map(keyFn));return [...cur,...inc.filter(x=>x&&!seen.has(keyFn(x)))]}
$('restoreAll').addEventListener('change',async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  try{
    const d=JSON.parse(await f.text());
    if(d.app!=='HUBBUNA')throw new Error('not a HUBBUNA backup');
    if(!confirm('Restore this backup? Items already here are kept; missing ones are added.'))return;
    const k3=x=>JSON.stringify([x.title,x.text,x.date]);
    write('hb_memories',mergeList(read('hb_memories'),d.memories||[],k3));
    write('hb_letters',mergeList(read('hb_letters'),d.letters||[],k3));
    write('hb_jokes',mergeList(read('hb_jokes'),d.jokes||[],k3));
    write('hb_days',mergeList(read('hb_days'),d.days||[],x=>JSON.stringify([x.title,x.date])));
    for(const x of d.photos||[]){const blob=await (await fetch(x.data)).blob();await photoPut({id:x.id||String(Date.now()+Math.random()),name:x.name,blob})}
    renderMemories();renderLetters();renderJokes();renderDays();renderPhotos();toast('Backup restored ❤️');
  }catch(err){console.error(err);toast('That is not a valid HUBBUNA backup file')}
});
updateBackupInfo();
/* gentle reminder: at most once a day, only if no backup in 30 days */
(function(){
  const now=Date.now(),first=Number(localStorage.getItem('hb_first_use'))||now;
  if(!localStorage.getItem('hb_first_use'))localStorage.setItem('hb_first_use',String(now));
  const last=Number(localStorage.getItem('hb_last_backup'))||first;
  const day=ymd(new Date());
  if(now-last>30*DAY_MS&&localStorage.getItem('hb_backup_nag')!==day){localStorage.setItem('hb_backup_nag',day);setTimeout(()=>toast('It has been a while — back up your memories in More 💾'),4000)}
})();

/* ---------- PIN lock ---------- */
const lockEl=$('lockScreen');
let lockMode='unlock',lockBuf='',lockTmp='',lockFails=0,lockBlockedUntil=0,lockHiddenAt=0;
async function hashPin(pin,salt){
  const s=salt+':'+pin;
  if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  let h=5381;for(const c of s)h=((h<<5)+h+c.charCodeAt(0))|0;return 'x'+h;
}
const pinSet=()=>!!localStorage.getItem('hb_pin');
function updatePinUI(){
  $('setPin').textContent=pinSet()?'Change PIN':'Set PIN lock';
  $('removePin').hidden=!pinSet();
  $('pinInfo').textContent=pinSet()?'PIN lock is on. The app locks when opened and after a minute away.':'Keep our little world private with a 4-digit PIN.';
}
const lockTexts={unlock:['Enter PIN','Welcome back ♡'],'verify-change':['Current PIN','Enter your current PIN first'],new:['New PIN','Choose 4 digits'],confirm:['Repeat PIN','Enter the same 4 digits again'],'verify-remove':['Current PIN','Enter your PIN to remove the lock']};
function paintLock(msg){
  const t=lockTexts[lockMode];$('lockTitle').textContent=t[0];$('lockMsg').textContent=msg||t[1];
  [...$('pinDots').children].forEach((d,i)=>d.classList.toggle('on',i<lockBuf.length));
  $('lockCancel').classList.toggle('k-empty',lockMode==='unlock');
}
function openLock(mode){lockMode=mode;lockBuf='';lockTmp=mode==='new'?'':lockTmp;lockEl.classList.add('show');paintLock()}
function closeLock(){lockEl.classList.remove('show');document.documentElement.classList.remove('is-locked');lockBuf='';lockFails=0}
function shake(msg){const d=$('pinDots');d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake');lockBuf='';paintLock(msg)}
async function pinEntered(){
  const pin=lockBuf;
  if(lockMode==='new'){lockTmp=pin;lockMode='confirm';lockBuf='';return paintLock()}
  if(lockMode==='confirm'){
    if(pin!==lockTmp){lockMode='new';lockTmp='';return shake('The PINs did not match — start again')}
    const salt=String(Math.random()).slice(2);localStorage.setItem('hb_pin_salt',salt);localStorage.setItem('hb_pin',await hashPin(pin,salt));
    closeLock();updatePinUI();return toast('PIN lock is on 🔒');
  }
  if(Date.now()<lockBlockedUntil)return shake('Too many tries — wait a little');
  const ok=(await hashPin(pin,localStorage.getItem('hb_pin_salt')||''))===localStorage.getItem('hb_pin');
  if(!ok){lockFails++;if(lockFails>=5){lockBlockedUntil=Date.now()+30000;lockFails=0;return shake('Too many tries — wait 30 seconds')}return shake('Wrong PIN, try again')}
  lockFails=0;
  if(lockMode==='unlock')return closeLock();
  if(lockMode==='verify-change')return openLock('new');
  if(lockMode==='verify-remove'){localStorage.removeItem('hb_pin');localStorage.removeItem('hb_pin_salt');closeLock();updatePinUI();toast('PIN lock removed')}
}
function pressKey(k){if(lockBuf.length>=4)return;lockBuf+=k;paintLock();if(lockBuf.length===4)setTimeout(pinEntered,120)}
$('keypad').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)pressKey(b.dataset.k)});
$('lockBack').onclick=()=>{lockBuf=lockBuf.slice(0,-1);paintLock()};
$('lockCancel').onclick=()=>{if(lockMode!=='unlock')closeLock()};
document.addEventListener('keydown',e=>{
  if(!lockEl.classList.contains('show'))return;
  if(/^\d$/.test(e.key))pressKey(e.key);else if(e.key==='Backspace'){lockBuf=lockBuf.slice(0,-1);paintLock()}else if(e.key==='Escape'&&lockMode!=='unlock')closeLock();
});
$('setPin').onclick=()=>openLock(pinSet()?'verify-change':'new');
$('removePin').onclick=()=>openLock('verify-remove');
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){lockHiddenAt=Date.now();return}
  if(pinSet()&&lockHiddenAt&&Date.now()-lockHiddenAt>60000&&!lockEl.classList.contains('show')){document.documentElement.classList.add('is-locked');openLock('unlock')}
});
updatePinUI();
if(pinSet())openLock('unlock');


/* ==========================================================
   v7: tabs · chips · songs · love messages · Arabic · duas · music
   ========================================================== */
document.querySelectorAll('.tabs').forEach(group=>{
  const btns=[...group.querySelectorAll('.tab')];
  group.addEventListener('click',e=>{
    const b=e.target.closest('.tab');if(!b)return;
    btns.forEach(x=>{const on=x===b;x.classList.toggle('is-on',on);const p=$(x.dataset.tab);if(p)p.hidden=!on});
  });
});
function makeChips(id,cats,onPick){
  const el=$(id);el.innerHTML=cats.map((c,i)=>`<button class="chip${i?'':' is-on'}" data-f="${c[0]}">${c[1]}</button>`).join('');
  el.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;el.querySelectorAll('.chip').forEach(x=>x.classList.toggle('is-on',x===b));onPick(b.dataset.f)});
}
const nl2br=s=>escapeHTML(s).replace(/\n/g,'<br>');
const copyBtns=text=>`<div class="act"><button class="mini-btn" data-copy="${escapeHTML(text)}">Copy</button>${navigator.share?`<button class="mini-btn" data-share="${escapeHTML(text)}">Share</button>`:''}</div>`;
async function copyText(t){try{await navigator.clipboard.writeText(t)}catch{const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();document.execCommand('copy');x.remove()}toast('Copied ❤️')}
document.addEventListener('click',e=>{
  const c=e.target.closest('[data-copy]');if(c)return copyText(c.dataset.copy);
  const s=e.target.closest('[data-share]');if(s)navigator.share({text:s.dataset.share}).catch(()=>{});
});

/* Songs */
function renderSongs(){
  $('songList').innerHTML=SONGS.map(s=>{
    const full=s.title+'\n\n'+s.parts.map(p=>p[0]+'\n'+p[1]).join('\n\n');
    return `<article class="song-card"><small>${escapeHTML(s.lang)}</small><h3>${escapeHTML(s.title)}</h3><p class="song-sub">${escapeHTML(s.sub)}</p>${s.parts.map(p=>`<div class="part${/Chorus|Amsa/.test(p[0])?' chorus':''}"><b>${escapeHTML(p[0])}</b><p>${nl2br(p[1])}</p></div>`).join('')}${copyBtns(full)}</article>`;
  }).join('');
}
/* Love messages */
function renderMessages(f='all'){
  const to={her:'For Habibaty',him:'For Habiby',both:'For both of us'};
  $('msgList').innerHTML=MESSAGES.filter(m=>f==='all'||m.cat===f).map(m=>`<article class="msg-card"><span class="tag">${to[m.to]}</span><p class="ha">${escapeHTML(m.ha)}</p><p class="en">${escapeHTML(m.en)}</p>${copyBtns(m.ha+'\n\n'+m.en)}</article>`).join('')||'<div class="empty-note"><b>Nothing here yet</b></div>';
}
makeChips('msgChips',MSG_CATS,renderMessages);
/* Arabic words */
$('arabicList').innerHTML=ARABIC.map(x=>`<article class="arabic-card"><div class="ar">${x[0]}</div><div class="tr">${escapeHTML(x[1])}</div><p>${escapeHTML(x[2])}</p><span>${escapeHTML(x[3])}</span>${copyBtns(x[0]+'\n'+x[1]+' — '+x[2]+' / '+x[3])}</article>`).join('');
/* Duas */
function renderDuas(f='all'){
  $('duaList').innerHTML=DUAS.filter(d=>f==='all'||d.cat===f).map(d=>`<article class="dua-card"><div class="dua-ar">${d.ar}</div><p>${escapeHTML(d.en)} <b>(${escapeHTML(d.src.toUpperCase())})</b></p><span>${escapeHTML(d.ha)}</span>${copyBtns(d.ar+'\n'+d.en+'\n'+d.ha+' ('+d.src+')')}</article>`).join('');
}
makeChips('duaChips',DUA_CATS,renderDuas);
renderSongs();renderMessages();renderDuas();

/* ---------- My music (stored on this device) ---------- */
let mdbPromise;
function mdb(){if(mdbPromise)return mdbPromise;mdbPromise=new Promise((res,rej)=>{const r=indexedDB.open('HUBBUNA_Music',1);r.onupgradeneeded=()=>r.result.createObjectStore('tracks',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});return mdbPromise}
const mreq=(mode,fn)=>mdb().then(d=>new Promise((res,rej)=>{const r=fn(d.transaction('tracks',mode).objectStore('tracks'));r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
async function renderTracks(){
  try{
    const items=(await mreq('readonly',s=>s.getAll())).sort((a,b)=>(a.added||'').localeCompare(b.added||''));
    $('trackList').innerHTML='';
    if(!items.length){$('trackList').innerHTML='<div class="empty-note"><b>No music yet</b><p>Add a song you both love and it will play here, even offline.</p></div>';return}
    for(const t of items){
      const d=document.createElement('article');d.className='track';
      d.innerHTML=`<div class="track-top"><b>${escapeHTML(t.name)}</b><button class="day-del static" aria-label="Delete song">×</button></div><audio controls preload="none"></audio>`;
      d.querySelector('audio').src=URL.createObjectURL(t.blob);
      d.querySelector('button').onclick=async()=>{if(!confirm('Remove this song from the app?'))return;await mreq('readwrite',s=>s.delete(t.id));renderTracks();toast('Song removed')};
      $('trackList').append(d);
    }
  }catch(err){console.error(err);$('trackList').innerHTML='<div class="empty-note"><b>Music storage is unavailable in this browser</b></div>'}
}
$('musicInput').addEventListener('change',async e=>{
  let n=0;
  for(const f of e.target.files){if(!f.type.startsWith('audio'))continue;await mreq('readwrite',s=>s.put({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random()),name:f.name.replace(/\.[^.]+$/,''),blob:f,added:new Date().toISOString()}));n++}
  e.target.value='';renderTracks();toast(n?`${n} song${n===1?'':'s'} added 🎵`:'Please choose audio files');
});
$('trackList').addEventListener('play',e=>{document.querySelectorAll('#trackList audio').forEach(a=>{if(a!==e.target)a.pause()})},true);
renderTracks();
