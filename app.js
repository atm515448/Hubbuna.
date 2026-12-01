const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const STORE = 'hubbuna_v1';
const defaultData = {memories:[],letters:[],jokes:[],theme:'light'};
let data = loadData();
let deferredPrompt = null;

function loadData(){try{return {...defaultData,...JSON.parse(localStorage.getItem(STORE)||'{}')}}catch(e){return {...defaultData}}}
function saveData(){localStorage.setItem(STORE,JSON.stringify(data))}
function escapeHTML(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function showPage(id){$$('.page').forEach(p=>p.classList.toggle('active',p.id===id));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===id));window.scrollTo({top:0,behavior:'smooth'});location.hash=id}
$$('.nav-item').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
function setTheme(){document.body.classList.toggle('dark',data.theme==='dark');$('#themeToggle').textContent=data.theme==='dark'?'☀':'☾';}
function toggleTheme(){data.theme=data.theme==='dark'?'light':'dark';saveData();setTheme()}
$('#themeToggle').addEventListener('click',toggleTheme);$('#settingsTheme').addEventListener('click',toggleTheme);setTheme();
if(location.hash && $('#'+location.hash.slice(1))) showPage(location.hash.slice(1));

function renderMemories(){
 const el=$('#timeline');
 if(!data.memories.length)return;
 el.innerHTML=data.memories.slice().reverse().map(m=>`<div class="timeline-item"><span class="timeline-dot">♥</span><div><small>${escapeHTML(m.date||'A SPECIAL MOMENT')}</small><h3>${escapeHTML(m.title)}</h3><p>${escapeHTML(m.text)}</p></div></div>`).join('')+`<div class="timeline-item"><span class="timeline-dot">✧</span><div><small>THE STORY CONTINUES</small><h3>More memories to come</h3></div></div>`;
}
$('#memoryForm').addEventListener('submit',e=>{e.preventDefault();data.memories.push({title:$('#memoryTitle').value.trim(),date:$('#memoryDate').value,text:$('#memoryText').value.trim()});saveData();e.target.reset();renderMemories();toast('Memory saved ❤️')});
function renderLetters(){$('#savedLetters').innerHTML=data.letters.slice().reverse().map(l=>`<article class="saved-item"><h4>${escapeHTML(l.title)}</h4><p>${escapeHTML(l.text)}</p></article>`).join('')}
$('#letterForm').addEventListener('submit',e=>{e.preventDefault();data.letters.push({title:$('#letterTitle').value.trim(),text:$('#letterText').value.trim()});saveData();e.target.reset();renderLetters();toast('Your note has been saved 💌')});

const starterJokes=[
 {title:'Wayar Khadijah ta fi mai ita hankali 😂',text:'Wata rana wayar Khadijah ta yi ƙara. Ta ɗauka, sai aka ce mata: “Muna kiran ki ne saboda kin daɗe ba ki yi amfani da wayarki ba.”\\nSai ta ce: “To ku yi haƙuri, wayar ce take hutawa daga gare ni!”'},
 {title:'Abdussalam da girkin shayi ☕',text:'Abdussalam ya ce zai yi shayi mai daɗi sosai. Ya zuba ruwa, madara, sukari… sannan ya tsaya yana kallon kofin.\\nAka tambaye shi: “Me kake jira?”\\nYa ce: “Ina jiran shayin ya gane cewa yau ni ne chef!”'},
 {title:'Ƙaramin bincike 😄',text:'Khadijah ta tambayi Abdussalam: “Idan na ce maka ka zaɓi tsakanin ni da barci, me za ka zaɓa?”\\nYa ce: “Ke mana!”\\nTa ce: “Da gaske?”\\nYa ce: “Eh, domin idan na zaɓe ki, ke ma za ki ce in je in yi barci!”'},
 {title:'Alƙawarin minti biyar ⏰',text:'An ce wa wani mutum: “Zan zo cikin minti biyar.”\\nBayan awa biyu sai aka kira shi. Ya ce: “Ai minti biyar ɗin nan bai ƙare ba, hanya ce kawai ta yi nisa!”'},
 {title:'Ƙwaƙwalwar ajiya 🤭',text:'Wani ya ce: “Ina da ƙwaƙwalwa mai ƙarfi sosai.”\\nAbokinsa ya tambaye shi: “To me ka ci da safe?”\\nYa yi shiru na ɗan lokaci, sannan ya ce: “Ka ga ƙwaƙwalwata tana da tsaro, ba kowa take ba wa bayanai ba!”'},
 {title:'Hoton da bai yi murmushi ba 📸',text:'Wani ya ce wa mai ɗaukar hoto: “Don Allah ka sa hotona ya yi kyau.”\\nMai ɗaukar hoton ya ce: “Ka yi murmushi.”\\nYa ce: “Ni dai hoton nake so ya yi kyau, ba ni ne zan yi aiki ba!”'},
 {title:'Mai neman network 📶',text:'Wani ya hau rufin gida yana neman network. Aka tambaye shi ko yana neman tauraro ne.\\nYa ce: “A’a, ina neman layin da zai haɗa ni da duniya. A ƙasa duniya ta yi nisa!”'},
 {title:'Khadijah ta yi tambaya ❤️',text:'Khadijah ta ce: “Me ya sa kake murmushi kai kaɗai?”\\nAbdussalam ya ce: “Na tuna wani abu mai daɗi.”\\nTa ce: “Me?”\\nYa ce: “Na tuna cewa yau ban manta da cin abinci ba!”'}
];
function renderJokes(){const all=[...starterJokes,...data.jokes];$('#funnyList').innerHTML=all.map((j,i)=>`<article class="joke-card"><span class="joke-number">LAUGH NO. ${String(i+1).padStart(2,'0')}</span><h3>${escapeHTML(j.title)}</h3><p>${escapeHTML(j.text)}</p><button type="button" data-copy="${i}">Share / copy story</button></article>`).join('');$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const j=all[Number(b.dataset.copy)];const text=j.title+'\\n\\n'+j.text;try{await navigator.clipboard.writeText(text);toast('Story copied. You can share it!')}catch(e){toast('Select and copy the story text to share.')}}))}
$('#jokeForm').addEventListener('submit',e=>{e.preventDefault();data.jokes.push({title:$('#jokeTitle').value.trim(),text:$('#jokeText').value.trim()});saveData();e.target.reset();renderJokes();toast('Funny story added 😂')});

const DB_NAME='hubbuna_photos', DB_VERSION=1;
function openPhotoDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('photos'))req.result.createObjectStore('photos',{keyPath:'id',autoIncrement:true})};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function photoAction(mode,value){const db=await openPhotoDB();return new Promise((resolve,reject)=>{const tx=db.transaction('photos',mode==='getAll'?'readonly':'readwrite');const store=tx.objectStore('photos');let req;if(mode==='getAll')req=store.getAll();if(mode==='add')req=store.add(value);if(mode==='delete')req=store.delete(value);if(mode==='clear')req=store.clear();req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);tx.oncomplete=()=>db.close()})}
async function renderPhotos(){try{const photos=await photoAction('getAll');$('#photoCount').textContent=`${photos.length} photo${photos.length===1?'':'s'}`;const grid=$('#photoGrid');if(!photos.length){grid.innerHTML='<div class="empty-state">Your gallery is waiting for its first memory. 📷</div>';return}grid.innerHTML=photos.map(p=>`<article class="photo-card"><img src="${p.data}" alt="${escapeHTML(p.caption||'Saved memory')}"><div class="caption">${escapeHTML(p.caption||'A memory')}</div><button class="delete-photo" data-delete-photo="${p.id}" aria-label="Delete photo">×</button></article>`).join('');$$('[data-delete-photo]').forEach(b=>b.addEventListener('click',async()=>{if(confirm('Delete this photo from this device?')){await photoAction('delete',Number(b.dataset.deletePhoto));renderPhotos();toast('Photo deleted')}}))}catch(e){$('#photoGrid').innerHTML='<div class="empty-state">Photo storage is unavailable in this browser.</div>'}}
$('#photoForm').addEventListener('submit',async e=>{e.preventDefault();const file=$('#photoFile').files[0];if(!file)return;if(!file.type.startsWith('image/')){toast('Please choose an image file.');return}if(file.size>8*1024*1024){toast('Please choose a photo smaller than 8 MB.');return}const reader=new FileReader();reader.onload=async()=>{try{await photoAction('add',{data:reader.result,caption:$('#photoCaption').value.trim(),createdAt:new Date().toISOString()});e.target.reset();await renderPhotos();toast('Photo saved on this device 📸')}catch(err){toast('Could not save photo. Device storage may be full.')}};reader.readAsDataURL(file)});
$('#exportPhotos').addEventListener('click',async()=>{try{const photos=await photoAction('getAll');downloadJSON({app:'HUBBUNA',photos},'hubbuna-photos-backup.json');toast('Photo backup exported')}catch(e){toast('Could not export photos')}});
$('#importPhotos').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const obj=JSON.parse(await f.text());if(!Array.isArray(obj.photos))throw Error('Invalid backup');for(const p of obj.photos){if(p.data&&p.data.startsWith('data:image/'))await photoAction('add',{data:p.data,caption:p.caption||'',createdAt:p.createdAt||new Date().toISOString()})}await renderPhotos();toast('Photo backup imported')}catch(err){toast('This backup file is not valid')}e.target.value=''});

function downloadJSON(obj,name){const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
$('#exportData').addEventListener('click',()=>{downloadJSON({app:'HUBBUNA',exportedAt:new Date().toISOString(),data},'hubbuna-text-backup.json');toast('Your text backup is ready')});
$('#clearData').addEventListener('click',()=>{if(confirm('Clear saved memories, letters and custom funny stories? Photos will not be deleted.')){data={...defaultData,theme:data.theme};saveData();renderMemories();renderLetters();renderJokes();toast('Text data cleared')}});

window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('#installBtn').textContent='Install app'});
$('#installBtn').addEventListener('click',async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null}else{toast('On Android Chrome: open the browser menu ⋮ and choose “Install app” or “Add to Home screen”.')}});
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
renderMemories();renderLetters();renderJokes();renderPhotos();
