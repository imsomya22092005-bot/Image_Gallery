const starterPhotos = [
  {id:"demo-1",name:"Mountain morning.jpg",src:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85",date:"2026-12-10",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true},
  {id:"demo-2",name:"Blue hour.jpg",src:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85",date:"2026-12-09",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true},
  {id:"demo-3",name:"Golden fields.jpg",src:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85",date:"2026-12-09",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true},
  {id:"demo-4",name:"City lines.jpg",src:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=85",date:"2026-12-08",size:0,type:"image/jpeg",width:0,height:0,album:"Screenshots",demo:true},
  {id:"demo-5",name:"Ocean day.jpg",src:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",date:"2026-12-07",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true},
  {id:"demo-6",name:"Together.jpg",src:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85",date:"2026-12-06",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true},
  {id:"demo-7",name:"Slow morning.jpg",src:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",date:"2026-12-05",size:0,type:"image/jpeg",width:0,height:0,album:"Downloads",demo:true},
  {id:"demo-8",name:"The long way.jpg",src:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",date:"2026-12-04",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true},
  {id:"demo-9",name:"Misty valley.jpg",src:"https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=85",date:"2026-12-03",size:0,type:"image/jpeg",width:1920,height:1280,album:"Camera",demo:true},
  {id:"demo-10",name:"Into the mountains.jpg",src:"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=85",date:"2026-12-02",size:0,type:"image/jpeg",width:1920,height:1280,album:"Camera",demo:true},
  {id:"demo-11",name:"Green escape.jpg",src:"https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=85",date:"2026-12-01",size:0,type:"image/jpeg",width:1920,height:1280,album:"Camera",demo:true},
  {id:"demo-12",name:"Lakeside view.jpg",src:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85",date:"2026-11-30",size:0,type:"image/jpeg",width:1920,height:1280,album:"Camera",demo:true},
  {id:"demo-13",name:"Ocean waves.jpg",src:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=85",date:"2026-11-29",size:0,type:"image/jpeg",width:1920,height:1280,album:"Camera",demo:true},
  {id:"demo-14",name:"Little blooms.jpg",src:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85",date:"2026-11-28",size:0,type:"image/jpeg",width:1280,height:1920,album:"Camera",demo:true},
  {id:"demo-15",name:"Morning light.jpg",src:"https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",date:"2026-11-27",size:0,type:"image/jpeg",width:1920,height:1280,album:"Downloads",demo:true},
  {id:"demo-16",name:"Forest walk.jpg",src:"https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85",date:"2026-11-26",size:0,type:"image/jpeg",width:1280,height:1920,album:"Camera",demo:true},
  {id:"demo-17",name:"Wild encounter.jpg",src:"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85",date:"2026-11-25",size:0,type:"image/jpeg",width:1920,height:1280,album:"Camera",demo:true},
  {id:"demo-18",name:"A quiet portrait.jpg",src:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",date:"2026-11-24",size:0,type:"image/jpeg",width:1280,height:1920,album:"Camera",demo:true},
  {id:"demo-19",name:"Weekend smile.jpg",src:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",date:"2026-11-23",size:0,type:"image/jpeg",width:1280,height:1920,album:"Camera",demo:true},
  {id:"demo-20",name:"Soft sunlight.jpg",src:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",date:"2026-11-22",size:0,type:"image/jpeg",width:1280,height:1920,album:"Camera",demo:true},
  {id:"demo-21",name:"Golden hour.jpg",src:"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85",date:"2026-11-21",size:0,type:"image/jpeg",width:1280,height:1920,album:"Camera",demo:true},
  {id:"demo-22",name:"Fresh on the table.jpg",src:"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=85",date:"2026-11-20",size:0,type:"image/jpeg",width:1280,height:1280,album:"Downloads",demo:true},
  {id:"demo-23",name:"Sunday brunch.jpg",src:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85",date:"2026-11-19",size:0,type:"image/jpeg",width:1920,height:1280,album:"Camera",demo:true},
  {id:"demo-24",name:"A little goodness.jpg",src:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85",date:"2026-11-18",size:0,type:"image/jpeg",width:1280,height:1920,album:"Camera",demo:true},
  {id:"demo-25",name:"Modern lines.jpg",src:"https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=85",date:"2026-11-17",size:0,type:"image/jpeg",width:1920,height:1280,album:"Screenshots",demo:true},
  {id:"demo-26",name:"City from above.jpg",src:"https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=85",date:"2026-11-16",size:0,type:"image/jpeg",width:1920,height:1280,album:"Camera",demo:true},
  {id:"demo-27",name:"The little explorer.jpg",src:"https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85",date:"2026-11-15",size:0,type:"image/jpeg",width:1280,height:1280,album:"Camera",demo:true},
  {id:"demo-28",name:"Golden retriever.jpg",src:"https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85",date:"2026-11-14",size:0,type:"image/jpeg",width:1280,height:1280,album:"Camera",demo:true},
  {id:"demo-29",name:"Somewhere new.jpg",src:"https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=900&q=85",date:"2026-11-13",size:0,type:"image/jpeg",width:1920,height:1280,album:"Downloads",demo:true},
  {id:"demo-30",name:"A room to pause.jpg",src:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",date:"2026-11-12",size:0,type:"image/jpeg",width:1920,height:1280,album:"Camera",demo:true},
  {id:"demo-31",name:"Evening skyline.jpg",src:"https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=900&q=85",date:"2026-11-11",size:0,type:"image/jpeg",width:1920,height:1280,album:"Screenshots",demo:true},
  {id:"demo-32",name:"Blue and quiet.jpg",src:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85",date:"2026-11-10",size:0,type:"image/jpeg",width:1920,height:1280,album:"Camera",demo:true}
];

const savedTrash=readStorage("gallery-trash",[]).filter(item=>Date.now()-item.deletedAt<30*24*60*60*1000);
const $ = selector => document.querySelector(selector);
const grid = $("#photo-grid");
const searchInput = $("#search-input");
const fileInput = $("#file-input");
const viewer = $("#viewer");
const albumDialog = $("#album-dialog");
const state = {
  photos:starterPhotos.filter(photo=>!savedTrash.some(item=>item.id===photo.id)), deletedPhotos:starterPhotos.filter(photo=>savedTrash.some(item=>item.id===photo.id)).map(photo=>({...photo,deletedAt:savedTrash.find(item=>item.id===photo.id).deletedAt})), view:"photos", quick:"all", query:"", sort:"newest",
  favorites:readStorage("gallery-favorites",[]), albums:readStorage("gallery-albums",["Camera","Screenshots","Downloads"]),
  selected:new Set(), selectionMode:false, currentIndex:0, layout:"grid", lastFocus:null,
  theme:readStorage("gallery-theme","light"), activeAlbum:null, smartCategory:null, isPlaying:false, slideshowTimer:null, duplicateGroups:[]
};
let toastTimer;

function readStorage(key,fallback){try{const value=JSON.parse(localStorage.getItem(key));return value ?? fallback;}catch(error){return fallback;}}
function writeStorage(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch(error){showToast("Browser storage is full. Some changes may not be saved.");}}

const DB_NAME="FableDB";
const DB_VERSION=1;
let galleryDB=null;
function openGalleryDB(){
  return new Promise((resolve,reject)=>{
    if(!("indexedDB" in window)){reject(new Error("IndexedDB is not available in this browser."));return;}
    const request=indexedDB.open(DB_NAME,DB_VERSION);
    request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains("photos"))db.createObjectStore("photos",{keyPath:"id"});};
    request.onsuccess=()=>{galleryDB=request.result;galleryDB.onversionchange=()=>galleryDB.close();resolve(galleryDB);};
    request.onerror=()=>reject(request.error||new Error("Could not open the photo library."));
  });
}
function runPhotoTransaction(mode,action){
  return new Promise((resolve,reject)=>{
    if(!galleryDB){reject(new Error("Photo storage is not ready."));return;}
    const transaction=galleryDB.transaction("photos",mode);
    const store=transaction.objectStore("photos");
    let request;
    try{request=action(store);}catch(error){reject(error);return;}
    transaction.oncomplete=()=>resolve(request?.result);
    transaction.onerror=()=>reject(transaction.error||new Error("Photo storage failed."));
    transaction.onabort=()=>reject(transaction.error||new Error("Photo storage was interrupted."));
  });
}
function savePhotoRecord(photo){
  if(photo.demo)return Promise.resolve();
  const record={id:photo.id,name:photo.name,date:photo.date,size:photo.size,type:photo.type,album:photo.album,width:photo.width||0,height:photo.height||0,blob:photo.file||photo.blob,deletedAt:photo.deletedAt||null,place:photo.place||""};
  if(!record.blob)return Promise.reject(new Error("The original image file is unavailable."));
  return runPhotoTransaction("readwrite",store=>store.put(record));
}
function savePhotoRecords(photos){
  const records=photos.filter(photo=>!photo.demo).map(photo=>({
    id:photo.id,name:photo.name,date:photo.date,size:photo.size,type:photo.type,
    album:photo.album,width:photo.width||0,height:photo.height||0,
    blob:photo.file||photo.blob,deletedAt:photo.deletedAt||null,place:photo.place||""
  }));
  if(records.some(record=>!record.blob)){
    return Promise.reject(new Error("One or more original image files are unavailable."));
  }
  if(!records.length)return Promise.resolve();
  return runPhotoTransaction("readwrite",store=>{
    records.forEach(record=>store.put(record));
    return null;
  });
}
function removePhotoRecord(id){return runPhotoTransaction("readwrite",store=>store.delete(id));}
function getAllPhotoRecords(){return runPhotoTransaction("readonly",store=>store.getAll());}
async function loadSavedPhotos(){
  const records=await getAllPhotoRecords();
  for(const record of records||[]){
    if(record.deletedAt&&Date.now()-record.deletedAt>=30*24*60*60*1000){await removePhotoRecord(record.id);continue;}
    const src=URL.createObjectURL(record.blob);
    const photo={...record,src,blob:record.blob,objectUrl:true,demo:false};
    delete photo.deletedAt;
    if(record.deletedAt)state.deletedPhotos.push({...photo,deletedAt:record.deletedAt});
    else state.photos.push(photo);
  }
}
function showToast(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);}
function askConfirmation(title,message,confirmLabel="Delete"){const dialog=$("#confirm-dialog");$("#confirm-title").textContent=title;$("#confirm-message").textContent=message;$("#confirm-action").textContent=confirmLabel;dialog.returnValue="";return new Promise(resolve=>{dialog.addEventListener("close",()=>resolve(dialog.returnValue==="confirm"),{once:true});dialog.showModal();});}
function getLocalDateString(date=new Date()){const year=date.getFullYear();const month=String(date.getMonth()+1).padStart(2,"0");const day=String(date.getDate()).padStart(2,"0");return year+"-"+month+"-"+day;}
function formatDate(value){return new Intl.DateTimeFormat("en",{day:"numeric",month:"short",year:"numeric"}).format(new Date(value+"T12:00:00"));}
function formatSize(bytes){if(!bytes)return "Sample image";const units=["B","KB","MB","GB"];const index=Math.min(Math.floor(Math.log(bytes)/Math.log(1024)),3);return (bytes/1024**index).toFixed(index?1:0)+" "+units[index];}
function getCurrentPhotos(){
  if(state.view==="trash")return [...state.deletedPhotos].sort((a,b)=>b.deletedAt-a.deletedAt);
  let list=[...state.photos];
  if(state.view==="favorites")list=list.filter(photo=>state.favorites.includes(photo.id));
  if(state.view==="albums"&&state.activeAlbum)list=list.filter(photo=>photo.album===state.activeAlbum);
  if(state.quick==="recent")list=list.filter(photo=>!photo.demo);
  if(state.quick==="screenshots")list=list.filter(photo=>photo.album==="Screenshots");
  if(state.query){const query=state.query.toLowerCase();list=list.filter(photo=>photo.name.toLowerCase().includes(query)||photo.album.toLowerCase().includes(query));}
  if(state.smartCategory){const category=state.smartCategory;list=list.filter(photo=>{if(category==="Screenshots")return photo.album==="Screenshots"||photo.name.toLowerCase().includes("screenshot");if(category==="Portraits")return photo.width>0&&photo.height>photo.width;if(category==="Landscapes")return photo.width>photo.height;if(category==="Square photos")return photo.width>0&&photo.width===photo.height;return photo.album!=="Screenshots"&&(!photo.width||!photo.height);});}
  if(state.sort==="newest")list.sort((a,b)=>b.date.localeCompare(a.date));
  if(state.sort==="oldest")list.sort((a,b)=>a.date.localeCompare(b.date));
  if(state.sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}
function createPhotoCard(photo,index){
  const card=document.createElement("article");card.className="photo-card"+(photo.justRestored?" just-restored":"");card.style.setProperty("--photo-index",String(index||0));card.dataset.id=photo.id;
  if(state.selected.has(photo.id))card.classList.add("selected");
  const select=document.createElement("input");select.type="checkbox";select.className="photo-select";select.checked=state.selected.has(photo.id);select.setAttribute("aria-label","Select "+photo.name);select.addEventListener("change",()=>toggleSelection(photo.id));
  const open=document.createElement("button");open.type="button";open.className="photo-thumb";open.setAttribute("aria-label","Open "+photo.name);
  const image=document.createElement("img");image.src=photo.src;image.alt=photo.name;image.loading="lazy";image.decoding="async";open.append(image);open.addEventListener("click",()=>{if(state.selectionMode)toggleSelection(photo.id);else openViewer(photo.id);});
  const favorite=document.createElement("button");favorite.type="button";favorite.className="photo-favorite"+(state.favorites.includes(photo.id)?" is-favorite":"");favorite.textContent=state.favorites.includes(photo.id)?"♥":"♡";favorite.setAttribute("aria-label",state.favorites.includes(photo.id)?"Remove from favorites":"Add to favorites");favorite.setAttribute("aria-pressed",String(state.favorites.includes(photo.id)));favorite.addEventListener("click",()=>{favorite.classList.remove("heart-pop");void favorite.offsetWidth;favorite.classList.add("heart-pop");toggleFavorite(photo.id);});
  const info=document.createElement("div");info.className="photo-info";const text=document.createElement("div");const name=document.createElement("h3");name.textContent=photo.name;const date=document.createElement("p");date.textContent=formatDate(photo.date)+" · "+photo.album;text.append(name,date);
  const more=document.createElement("button");more.type="button";more.className="photo-more";more.textContent="···";more.setAttribute("aria-label","View details for "+photo.name);more.addEventListener("click",()=>openViewer(photo.id,true));
  info.append(text,more);card.append(select,open,favorite,info);return card;
}
function render(){
  const featureViews=["on-this-day","places","smart","duplicates","slideshow"];
  const featurePanel=$("#feature-panel");
  const isFeature=featureViews.includes(state.view);
  featurePanel.hidden=!isFeature;
  $(".gallery-section").hidden=isFeature;
  $("#album-strip").hidden=isFeature;
  $("#selection-bar").hidden=isFeature;
  $(".view-tools").hidden=isFeature;
  if(isFeature){renderFeaturePage();updateNavigation();$("#current-location").textContent=featureTitle(state.view);$("#footer-count").textContent=state.photos.length+" photos in your library";return;}
  if(state.view==="trash"){renderTrash();return;}
  const photos=getCurrentPhotos();grid.replaceChildren();
  if(state.view==="albums"&&!state.activeAlbum){renderAlbumOverview();return;}
  photos.forEach((photo,index)=>grid.append(createPhotoCard(photo,index)));
  grid.classList.toggle("list-view",state.layout==="list");document.body.classList.toggle("selection-mode",state.selectionMode);
  $("#empty-state").hidden=photos.length>0;grid.hidden=photos.length===0;
  $("#visible-count").textContent=photos.length+" "+(photos.length===1?"item":"items");
  $("#footer-count").textContent=state.photos.length+" photos in your library";
  $("#photo-nav-count").textContent=String(state.photos.length).padStart(2,"0");
  $("#favorite-nav-count").textContent=state.favorites.length;
  $("#group-title").textContent=state.smartCategory|| (state.view==="albums"?(state.activeAlbum||"Albums"):state.view==="favorites"?"Your favorites":state.quick==="recent"?"Recently added":state.quick==="screenshots"?"Screenshots":"Recently added");
  $("#page-title").innerHTML=state.smartCategory?state.smartCategory+".":state.view==="albums"?(state.activeAlbum||"Your albums")+".":state.view==="favorites"?"Favorites.":"All photos<span>.</span>";
  $("#current-location").textContent=state.view==="albums"?(state.activeAlbum||"Albums"):state.view==="favorites"?"Favorites":"Photos";
  $("#page-subtitle").textContent=state.view==="favorites"?"The moments you chose to keep.":state.view==="albums"?"A little collection of your own.":"Every little moment, in one place.";
  $("#selected-count").textContent=state.selected.size+" selected";
  $("#selection-bar").hidden=!state.selectionMode;
  $("#select-mode").setAttribute("aria-pressed",String(state.selectionMode));
  updateNavigation();renderAlbumChips();
  $("#empty-title").textContent=state.view==="favorites"?"Nothing saved just yet.":state.view==="albums"?"This album is empty.":"Your gallery is waiting.";
  $("#empty-copy").textContent=state.view==="favorites"?"Tap the heart on a photo to keep it here.":"Add a few photos to start collecting your moments here.";
}
function renderAlbumOverview(){
  grid.classList.remove("list-view");grid.hidden=false;$("#empty-state").hidden=true;
  const cards=state.albums.map((album,index)=>{
    const albumPhotos=state.photos.filter(photo=>photo.album===album);
    const card=document.createElement("button");card.type="button";card.className="album-card";card.style.setProperty("--photo-index",String(index||0));
    const cover=document.createElement("div");cover.className="album-cover";
    if(albumPhotos[0]){const image=document.createElement("img");image.src=albumPhotos[0].src;image.alt="";cover.append(image);}else{cover.textContent="▤";}
    const title=document.createElement("strong");title.textContent=album;
    const count=document.createElement("span");count.textContent=albumPhotos.length+" items";
    const info=document.createElement("div");info.className="album-card-info";info.append(title,count);
    card.append(cover,info);card.addEventListener("click",()=>{state.activeAlbum=album;render();});return card;
  });
  cards.forEach(card=>grid.append(card));
  $("#group-title").textContent="Your albums";$("#visible-count").textContent=state.albums.length+" albums";
  $("#page-title").innerHTML="Your albums<span>.</span>";$("#current-location").textContent="Albums";
  $("#page-subtitle").textContent="Collections for the things you want to keep together.";
  $("#footer-count").textContent=state.albums.length+" albums";$("#selection-bar").hidden=true;
  $("#select-mode").setAttribute("aria-pressed","false");updateNavigation();renderAlbumChips();
  $("#empty-state").hidden=state.albums.length>0;grid.hidden=state.albums.length===0;
  $("#empty-title").textContent="No albums yet.";$("#empty-copy").textContent="Create an album to start organizing your photos.";
}

function saveTrash(){
  writeStorage("gallery-trash",state.deletedPhotos.filter(photo=>photo.demo).map(photo=>({id:photo.id,deletedAt:photo.deletedAt})));
}
function renderTrash(){
  const photos=getCurrentPhotos();
  grid.replaceChildren();
  $("#album-strip").hidden=true;$("#selection-bar").hidden=true;$(".view-tools").hidden=true;
  $("#group-title").textContent="Recently Deleted";
  $("#page-title").innerHTML="Recently deleted<span>.</span>";
  $("#current-location").textContent="Recently Deleted";
  $("#page-subtitle").textContent="Photos stay here for 30 days. Restore them whenever you like.";
  $("#date-label").textContent="A SECOND CHANCE";
  $("#visible-count").textContent=photos.length+" items";
  $("#footer-count").textContent=photos.length+" items in Recently Deleted";
  $("#empty-state").hidden=photos.length>0;grid.hidden=photos.length===0;
  $("#empty-title").textContent="Nothing in Recently Deleted.";
  $("#empty-copy").textContent="Photos you delete will appear here for a while.";
  photos.forEach(photo=>{
    const card=createPhotoCard(photo);
    const actions=document.createElement("div");actions.className="trash-actions";
    const restore=document.createElement("button");restore.type="button";restore.textContent="↶ Restore";restore.addEventListener("click",()=>restorePhoto(photo.id));
    const remove=document.createElement("button");remove.type="button";remove.className="danger-text";remove.textContent="Delete permanently";remove.addEventListener("click",async()=>{const confirmed=await askConfirmation("Delete permanently?","“"+photo.name+"” will be removed for good. This cannot be undone.","Delete permanently");if(confirmed)permanentlyDeletePhotos([photo.id]);});
    actions.append(restore,remove);card.append(actions);grid.append(card);
  });
  const existing=$("#empty-trash");if(existing)existing.remove();
  const empty=document.createElement("button");empty.id="empty-trash";empty.className="secondary-button";empty.textContent="Empty Recently Deleted";
  empty.disabled=!photos.length;empty.addEventListener("click",async()=>{const count=state.deletedPhotos.length;const confirmed=await askConfirmation("Empty Recently Deleted?","This will permanently delete all "+count+" photos. This cannot be undone.","Empty trash");if(confirmed)permanentlyDeletePhotos(state.deletedPhotos.map(photo=>photo.id));});
  $(".date-group-heading").append(empty);
  updateNavigation();
}
async function restorePhoto(id){
  const photo=state.deletedPhotos.find(item=>item.id===id);if(!photo)return;
  const restored={...photo,justRestored:true};delete restored.deletedAt;
  try{if(!restored.demo)await savePhotoRecord(restored);}
  catch(error){showToast("Could not restore this photo. Please try again.");return;}
  state.deletedPhotos=state.deletedPhotos.filter(item=>item.id!==id);
  state.photos.push(restored);saveTrash();render();showToast("Photo restored to "+photo.album+".");
}
async function permanentlyDeletePhotos(ids){
  const idSet=new Set(ids);
  const targets=state.deletedPhotos.filter(photo=>idSet.has(photo.id));
  try{await Promise.all(targets.filter(photo=>!photo.demo).map(photo=>removePhotoRecord(photo.id)));}
  catch(error){showToast("Could not permanently delete every photo. Please try again.");return;}
  state.deletedPhotos=state.deletedPhotos.filter(photo=>{
    if(!idSet.has(photo.id))return true;
    if(photo.objectUrl)URL.revokeObjectURL(photo.src);
    return false;
  });
  state.favorites=state.favorites.filter(id=>!idSet.has(id));
  writeStorage("gallery-favorites",state.favorites);saveTrash();
  if(viewer.classList.contains("open"))closeViewer();
  render();showToast(ids.length+" photo"+(ids.length===1?"":"s")+" permanently deleted.");
}

function updateNavigation(){$("#trash-nav-count").textContent=String(state.deletedPhotos.length);document.querySelectorAll(".nav-item").forEach(button=>button.classList.toggle("active",button.dataset.view===state.view));document.querySelectorAll("[data-quick]").forEach(button=>button.classList.toggle("active",button.dataset.quick===state.quick));}
function renderAlbumChips(){
  const strip=$("#album-strip");strip.replaceChildren();
  const all=makeChip("▦","All items",()=>{state.view="photos";state.activeAlbum=null;state.smartCategory=null;state.quick="all";render();});strip.append(all);
  const recent=makeChip("◷","Recently added",()=>{state.view="photos";state.activeAlbum=null;state.smartCategory=null;state.quick="recent";render();});strip.append(recent);
  state.albums.forEach(album=>{const chip=makeChip("▤",album,()=>{state.view="albums";state.activeAlbum=album;state.smartCategory=null;state.quick="all";render();});if(state.view==="albums"&&state.activeAlbum===album)chip.classList.add("active");strip.append(chip);});
  const add=makeChip("＋","New album",()=>openAlbumDialog());add.classList.add("create-chip");strip.append(add);
  if(state.quick==="recent")recent.classList.add("active");if(state.quick==="all"&&state.view==="photos")all.classList.add("active");
}
function makeChip(icon,label,action){const button=document.createElement("button");button.type="button";button.className="album-chip";const symbol=document.createElement("span");symbol.textContent=icon;button.append(symbol,document.createTextNode(label));button.addEventListener("click",action);return button;}
function setView(view){if(state.isPlaying)stopSlideshow();state.smartCategory=null;state.view=view;state.activeAlbum=null;state.quick="all";state.selectionMode=false;state.selected.clear();render();$("#sidebar").classList.remove("open");}
function toggleFavorite(id){state.favorites=state.favorites.includes(id)?state.favorites.filter(item=>item!==id):[...state.favorites,id];writeStorage("gallery-favorites",state.favorites);render();if(viewer.classList.contains("open"))updateViewer();}
function toggleSelection(id){if(state.selected.has(id))state.selected.delete(id);else state.selected.add(id);state.selectionMode=true;render();}
function openViewer(id,showDetails=false){const photos=getCurrentPhotos();const index=photos.findIndex(photo=>photo.id===id);if(index<0)return;state.currentIndex=index;state.lastFocus=document.activeElement;updateViewer();viewer.classList.remove("open");void viewer.offsetWidth;viewer.classList.add("open");viewer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";if(showDetails)$("#details-panel").hidden=false;$("#viewer-close").focus();}
function closeViewer(){stopSlideshow();viewer.classList.remove("open");viewer.setAttribute("aria-hidden","true");$("#details-panel").hidden=true;document.body.style.overflow="";if(state.lastFocus?.isConnected)state.lastFocus.focus();}
function updateViewer(){
  const photo=getCurrentPhotos()[state.currentIndex];if(!photo)return;
  const viewerImage=$("#viewer-image");viewerImage.classList.remove("photo-changing");void viewerImage.offsetWidth;viewerImage.classList.add("photo-changing");viewerImage.src=photo.src;$("#viewer-image").alt=photo.name;$("#viewer-name").textContent=photo.name;$("#viewer-position").textContent=(state.currentIndex+1)+" of "+getCurrentPhotos().length;$("#viewer-caption").textContent=photo.album+" · "+formatDate(photo.date);
  const favorite=$("#viewer-favorite");favorite.textContent=state.favorites.includes(photo.id)?"♥":"♡";favorite.setAttribute("aria-label",state.favorites.includes(photo.id)?"Remove from favorites":"Add to favorites");
  $("#detail-name").textContent=photo.name;$("#detail-date").textContent=formatDate(photo.date);$("#detail-size").textContent=formatSize(photo.size);$("#detail-type").textContent=photo.type||"Unknown";
  if(photo.width&&photo.height)$("#detail-dimensions").textContent=photo.width+" × "+photo.height+" px";else{$("#detail-dimensions").textContent="Loading…";const image=new Image();image.onload=()=>{$("#detail-dimensions").textContent=image.naturalWidth+" × "+image.naturalHeight+" px";};image.src=photo.src;}
}
function stepViewer(direction){const photos=getCurrentPhotos();if(!photos.length)return;state.currentIndex=(state.currentIndex+direction+photos.length)%photos.length;updateViewer();}
function stopSlideshow(){if(state.slideshowTimer){clearInterval(state.slideshowTimer);state.slideshowTimer=null;}state.isPlaying=false;const button=$("#slideshow-toggle");if(button){button.textContent="▶";button.setAttribute("aria-label","Play slideshow");}}
function startSlideshow(){
  const photos=[...state.photos].sort((a,b)=>b.date.localeCompare(a.date));
  if(!photos.length){showToast("Add photos before starting a slideshow.");return;}
  state.view="photos";state.activeAlbum=null;state.quick="all";state.query="";searchInput.value="";render();
  openViewer(photos[0].id);state.isPlaying=true;$("#slideshow-toggle").textContent="Ⅱ";$("#slideshow-toggle").setAttribute("aria-label","Pause slideshow");
  state.slideshowTimer=setInterval(()=>stepViewer(1),3500);
}
function toggleSlideshow(){
  if(state.isPlaying){stopSlideshow();return;}
  if(!viewer.classList.contains("open")){startSlideshow();return;}
  state.isPlaying=true;$("#slideshow-toggle").textContent="Ⅱ";$("#slideshow-toggle").setAttribute("aria-label","Pause slideshow");
  state.slideshowTimer=setInterval(()=>stepViewer(1),3500);
}
function featureTitle(view){return ({"on-this-day":"On this day",places:"Places",smart:"Smart collections",duplicates:"Duplicate finder",slideshow:"Slideshow"})[view]||"Fable";}
function makeFeatureHeader(kicker,title,copy){return '<div class="feature-intro"><p class="eyebrow">'+kicker+'</p><h2>'+title+'</h2><p>'+copy+'</p></div>';}
function renderFeaturePage(){
  const panel=$("#feature-panel");panel.replaceChildren();
  const heading=document.createElement("div");
  const title=featureTitle(state.view);
  $("#page-title").textContent=title+".";
  $("#page-subtitle").textContent=({ "on-this-day":"A little look back at moments from this date.","places":"Your memories, gathered by the places you tag.","smart":"Collections suggested from your photo details.","duplicates":"Find photos that look almost the same.","slideshow":"Sit back and let your memories play."})[state.view];
  $("#date-label").textContent="A LITTLE SOMETHING EXTRA";
  const photos=state.photos;
  if(state.view==="on-this-day"){
    const today=new Date();const matches=photos.filter(p=>{const d=new Date(p.date+"T12:00:00");return d.getMonth()===today.getMonth()&&d.getDate()===today.getDate();});
    panel.innerHTML=makeFeatureHeader("A MOMENT FROM THIS DATE","On this day","Photos added on this calendar date, across your library.")+
      '<div class="feature-stat"><strong>'+matches.length+'</strong><span>matching memories</span><small>'+new Intl.DateTimeFormat("en",{month:"long",day:"numeric"}).format(today)+'</small></div><div class="feature-photo-grid" id="on-this-day-grid"></div>';
    const target=$("#on-this-day-grid");matches.forEach(p=>target.append(createPhotoCard(p)));
    if(!matches.length)target.innerHTML='<p class="feature-empty">No photos from this date yet. Add photos and Fable will look back here each year.</p>';
  }
  if(state.view==="places"){
    panel.innerHTML=makeFeatureHeader("YOUR PERSONAL MAP","Places & memories","Add a place to any photo. Fable groups them here without guessing where you were.")+
      '<div class="feature-toolbar"><span>'+photos.filter(p=>p.place).length+' photos with places</span><span>Location tags are stored in this browser.</span></div><div class="place-list" id="place-list"></div>';
    const list=$("#place-list");
    photos.forEach(photo=>{
      const row=document.createElement("div");row.className="place-row";
      const img=document.createElement("img");img.src=photo.src;img.alt="";
      const info=document.createElement("div");info.className="place-info";const name=document.createElement("strong");name.textContent=photo.name;const place=document.createElement("span");place.textContent=photo.place||"No place added";info.append(name,place);
      const edit=document.createElement("button");edit.className="secondary-button";edit.textContent=photo.place?"Edit place":"Add place";
      edit.addEventListener("click",()=>{const value=prompt("Where was this photo taken?",photo.place||"");if(value===null)return;photo.place=value.trim();const saved=readStorage("gallery-places",{});if(photo.place)saved[photo.id]=photo.place;else delete saved[photo.id];writeStorage("gallery-places",saved);renderFeaturePage();});
      row.append(img,info,edit);list.append(row);
    });
    const saved=readStorage("gallery-places",{});
    photos.forEach(p=>{if(saved[p.id])p.place=saved[p.id];});
  }
  if(state.view==="smart"){
    const groups=[
      ["Screenshots",p=>p.album==="Screenshots"||/screenshot|screen.?shot/i.test(p.name),"▣"],
      ["Portraits",p=>p.width&&p.height&&p.height>p.width,"▤"],
      ["Landscapes",p=>p.width&&p.height&&p.width>p.height,"▧"],
      ["Square photos",p=>p.width&&p.height&&p.width===p.height,"□"],
      ["Other photos",p=>p.album!=="Screenshots"&&!(p.width&&p.height),"✧"]
    ];
    panel.innerHTML=makeFeatureHeader("AUTOMATICALLY SORTED","Smart collections","Fable uses file names, albums and image dimensions to suggest useful groups. No AI or cloud upload.")+
      '<div class="smart-grid" id="smart-grid"></div>';
    const grid=$("#smart-grid");
    groups.forEach(([name,test,icon])=>{const items=photos.filter(test);const card=document.createElement("button");card.className="smart-card";card.type="button";const symbol=document.createElement("span");symbol.textContent=icon;const strong=document.createElement("strong");strong.textContent=name;const count=document.createElement("small");count.textContent=items.length+" photos";card.append(symbol,strong,count);card.addEventListener("click",()=>{state.smartCategory=name;state.view="photos";state.activeAlbum=null;state.quick="all";state.query="";searchInput.value="";render();showToast(name+": "+getCurrentPhotos().length+" matching photos.");});grid.append(card);});
    const note=document.createElement("p");note.className="feature-note";note.textContent="Portrait and landscape groups become more accurate after Fable reads dimensions from an uploaded photo or when you open its details.";panel.append(note);
  }
  if(state.view==="duplicates"){
    panel.innerHTML=makeFeatureHeader("CLEAN UP YOUR LIBRARY","Duplicate finder","Scan local photo pixels for visually similar images. Images stay in your browser.")+
      '<div class="duplicate-actions"><button class="upload-button" id="scan-duplicates">Scan my photos</button><span id="scan-status">Ready to scan '+photos.length+' photos.</span></div><div id="duplicate-results" class="duplicate-results"></div>';
    $("#scan-duplicates").addEventListener("click",scanDuplicates);
    if(state.duplicateGroups.length)renderDuplicateGroups();
  }
  if(state.view==="slideshow"){
    panel.innerHTML=makeFeatureHeader("TAKE A LITTLE BREAK","Your memories, in motion","A calm, hands-free slideshow with a new photo every few seconds.")+
      '<div class="slideshow-preview"><div class="slideshow-stack"><span>f.</span><strong>Fable memories</strong><small>'+photos.length+' photos ready to play</small></div><div class="slideshow-controls"><button class="upload-button" id="start-slideshow">▷ Start slideshow</button><span>3.5 seconds per photo · Use arrow keys to navigate</span></div></div>';
    $("#start-slideshow").addEventListener("click",startSlideshow);
  }
}
const duplicateHashCache=new Map();
function imageHash(photo){
  if(duplicateHashCache.has(photo.id))return duplicateHashCache.get(photo.id);
  const task=new Promise(resolve=>{
    const img=new Image();img.crossOrigin="anonymous";
    img.onload=()=>{try{
      const canvas=document.createElement("canvas");canvas.width=8;canvas.height=8;
      const ctx=canvas.getContext("2d",{willReadFrequently:true});
      if(!ctx)throw new Error("Canvas is unavailable.");
      ctx.drawImage(img,0,0,8,8);
      const data=ctx.getImageData(0,0,8,8).data;const values=[];
      for(let i=0;i<data.length;i+=4)values.push((data[i]+data[i+1]+data[i+2])/3);
      const avg=values.reduce((a,b)=>a+b,0)/values.length;
      resolve({id:photo.id,hash:values.map(v=>v>=avg?"1":"0").join(""),photo});
    }catch(error){resolve(null);}};
    img.onerror=()=>resolve(null);img.src=photo.src;
  });
  duplicateHashCache.set(photo.id,task);
  task.then(result=>{if(!result)duplicateHashCache.delete(photo.id);});
  return task;
}
function hashDistance(a,b){let count=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])count++;return count;}
function duplicateBuckets(hash){
  const keys=[];
  for(let i=0;i<64;i+=8)keys.push(i/8+":"+hash.slice(i,i+8));
  return keys;
}
async function scanDuplicates(){
  const status=$("#scan-status");const button=$("#scan-duplicates");
  if(!status||!button)return;
  button.disabled=true;state.duplicateGroups=[];
  status.textContent="Preparing image scan…";
  try{
    const photos=[...state.photos];const hashes=new Array(photos.length);let next=0;let completed=0;
    const worker=async()=>{
      while(true){
        const index=next++;if(index>=photos.length)return;
        hashes[index]=await imageHash(photos[index]);completed++;
        if(completed%10===0||completed===photos.length){
          status.textContent="Reading image details… "+completed+" of "+photos.length;
          await new Promise(resolve=>setTimeout(resolve,0));
        }
      }
    };
    await Promise.all(Array.from({length:Math.min(4,photos.length)},worker));
    const valid=hashes.filter(Boolean);const buckets=new Map();const used=new Set();const groups=[];
    status.textContent="Comparing "+valid.length+" readable images…";
    for(const item of valid){
      const candidateIds=new Set();
      for(const key of duplicateBuckets(item.hash)){
        for(const candidate of buckets.get(key)||[])candidateIds.add(candidate);
      }
      let group=null;
      for(const candidate of candidateIds){
        if(hashDistance(item.hash,candidate.hash)<=5){
          if(!group)group=[candidate,item];
          else if(!group.some(member=>member.id===candidate.id))group.push(candidate);
        }
      }
      if(group){
        const merged=new Set(group.map(member=>member.id));
        for(const existing of groups){
          if(existing.some(member=>merged.has(member.id))){
            existing.forEach(member=>{if(!merged.has(member.id)){group.push(member);merged.add(member.id);}});
          }
        }
        for(let i=groups.length-1;i>=0;i--){
          if(groups[i].some(member=>merged.has(member.id)))groups.splice(i,1);
        }
        groups.push(group);
      }
      for(const key of duplicateBuckets(item.hash)){
        if(!buckets.has(key))buckets.set(key,[]);
        buckets.get(key).push(item);
      }
    }
    state.duplicateGroups=groups;
    status.textContent=valid.length+" images scanned · "+groups.length+" possible duplicate groups.";
    renderDuplicateGroups();
    if(!valid.length)status.textContent="The browser could not read these images for comparison. Try locally uploaded photos.";
  }catch(error){
    console.error("Fable duplicate scan:",error);
    status.textContent="The scan could not be completed. Please try again.";
    showToast("Duplicate scanning failed. Your photos have not been changed.");
  }finally{
    button.disabled=false;
  }
}
function renderDuplicateGroups(){
  const target=$("#duplicate-results");if(!target)return;target.replaceChildren();
  if(!state.duplicateGroups.length){target.innerHTML='<p class="feature-empty">No similar images found yet. Upload a few photos (including a copy or resized version) and scan again.</p>';return;}
  state.duplicateGroups.forEach((group,index)=>{const section=document.createElement("section");section.className="duplicate-group";const heading=document.createElement("h3");heading.textContent="Possible matches · Group "+(index+1);const row=document.createElement("div");row.className="duplicate-thumbs";group.forEach(item=>{const figure=document.createElement("figure");const img=document.createElement("img");img.src=item.photo.src;img.alt=item.photo.name;const cap=document.createElement("figcaption");cap.textContent=item.photo.name;figure.append(img,cap);row.append(figure);});section.append(heading,row);target.append(section);});
}
async function addFiles(fileList){
  const files=[...fileList];const accepted=files.filter(file=>file.type.startsWith("image/"));const rejected=files.length-accepted.length;
  const saved=[];
  for(const file of accepted){
    const src=URL.createObjectURL(file);
    const photo={id:"upload-"+crypto.randomUUID(),name:file.name,src,date:getLocalDateString(),size:file.size,type:file.type,album:"Camera",demo:false,objectUrl:true,file};
    const image=new Image();
    image.onload=()=>{photo.width=image.naturalWidth;photo.height=image.naturalHeight;savePhotoRecord(photo).catch(()=>showToast("Photo saved, but its dimensions could not be updated."));};
    image.src=src;
    try{await savePhotoRecord(photo);saved.push(photo);state.photos.unshift(photo);}
    catch(error){URL.revokeObjectURL(src);showToast("Could not save "+file.name+". Check available browser storage.");}
  }
  if(saved.length){state.view="photos";state.activeAlbum=null;state.quick="all";state.query="";searchInput.value="";render();showToast(saved.length+" photo"+(saved.length===1?"":"s")+" saved on this device.");}
  if(rejected)showToast(rejected+" file"+(rejected===1?" was":"s were")+" skipped. Choose image files only.");
  fileInput.value="";
}

function deletePhotos(ids){
  const idSet=new Set(ids);
  ids.forEach(id=>{const card=grid.querySelector(`[data-id="${CSS.escape(id)}"]`);if(card)card.classList.add("is-removing");});
  const moved=state.photos.filter(photo=>idSet.has(photo.id)).map(photo=>({...photo,deletedAt:Date.now()}));
  const finishMove=async()=>{try{await savePhotoRecords(moved);}catch(error){console.error("Fable trash transaction:",error);showToast("Could not move photos to Recently Deleted. No photos were moved. Please try again.");return;}state.deletedPhotos.push(...moved);state.photos=state.photos.filter(photo=>!idSet.has(photo.id));state.selected.clear();state.selectionMode=false;saveTrash();if(viewer.classList.contains("open"))closeViewer();render();showToast(moved.length+" photo"+(moved.length===1?"":"s")+" moved to Recently Deleted.");};
  if(moved.some(photo=>grid.querySelector(`[data-id="${CSS.escape(photo.id)}"]`)))setTimeout(finishMove,220);else finishMove();
}
function openAlbumDialog(){albumDialog.showModal();$("#album-name").focus();}
function createAlbum(event){event.preventDefault();const input=$("#album-name");const name=input.value.trim();if(!name)return;if(state.albums.some(album=>album.toLowerCase()===name.toLowerCase())){showToast("An album with that name already exists.");return;}state.albums.push(name);writeStorage("gallery-albums",state.albums);albumDialog.close();input.value="";state.view="albums";state.activeAlbum=name;render();showToast("Album created.");}
function applyTheme(){document.body.classList.toggle("dark",state.theme==="dark");$("#theme-label").textContent=state.theme==="dark"?"Light appearance":"Dark appearance";document.querySelector('meta[name="theme-color"]').content=state.theme==="dark"?"#20221f":"#f7f4ec";}
function setupDropZone(){
  let dragDepth=0;document.addEventListener("dragenter",event=>{if(!event.dataTransfer?.types.includes("Files"))return;event.preventDefault();dragDepth++;$("#drop-overlay").classList.add("visible");});
  document.addEventListener("dragleave",event=>{if(!event.dataTransfer?.types.includes("Files"))return;dragDepth=Math.max(0,dragDepth-1);if(!dragDepth)$("#drop-overlay").classList.remove("visible");});
  document.addEventListener("dragover",event=>{if(event.dataTransfer?.types.includes("Files"))event.preventDefault();});
  document.addEventListener("drop",event=>{if(!event.dataTransfer?.files.length)return;event.preventDefault();dragDepth=0;$("#drop-overlay").classList.remove("visible");addFiles(event.dataTransfer.files);});
}
document.querySelectorAll(".nav-item").forEach(button=>button.addEventListener("click",()=>setView(button.dataset.view)));
$("#upload-trigger").addEventListener("click",()=>fileInput.click());$("#empty-upload").addEventListener("click",()=>fileInput.click());fileInput.addEventListener("change",event=>addFiles(event.target.files));
searchInput.addEventListener("input",()=>{state.query=searchInput.value;render();});
$("#sort-select").addEventListener("change",event=>{state.sort=event.target.value;render();});
$("#select-mode").addEventListener("click",()=>{state.selectionMode=!state.selectionMode;state.selected.clear();render();});
$("#cancel-selection").addEventListener("click",()=>{state.selectionMode=false;state.selected.clear();render();});
$("#delete-selected").addEventListener("click",async()=>{if(!state.selected.size)return;const count=state.selected.size;const confirmed=await askConfirmation("Delete selected photos?","Move "+count+" selected photo"+(count===1?"":"s")+" to Recently Deleted?","Move to trash");if(confirmed)deletePhotos([...state.selected]);});
$("#add-to-album").addEventListener("click",async()=>{if(!state.selected.size){showToast("Select at least one photo first.");return;}const album=prompt("Enter an existing album name:\n"+state.albums.join(", "));if(!album)return;const target=state.albums.find(item=>item.toLowerCase()===album.trim().toLowerCase());if(!target){showToast("Album not found. Create it first.");return;}const changed=state.photos.filter(photo=>state.selected.has(photo.id));const updated=changed.map(photo=>({...photo,album:target}));try{await savePhotoRecords(updated);}catch(error){console.error("Fable album transaction:",error);showToast("Could not update the selected photos. No album changes were saved.");return;}changed.forEach(photo=>photo.album=target);state.selected.clear();state.selectionMode=false;render();showToast("Photos added to "+target+".");});
$("#theme-toggle").addEventListener("click",()=>{state.theme=state.theme==="dark"?"light":"dark";writeStorage("gallery-theme",state.theme);applyTheme();});
$("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
document.querySelectorAll(".view-toggle").forEach(button=>button.addEventListener("click",()=>{state.layout=button.dataset.layout;document.querySelectorAll(".view-toggle").forEach(item=>{item.classList.toggle("active",item===button);item.setAttribute("aria-pressed",String(item===button));});render();}));
$("#viewer-close").addEventListener("click",closeViewer);$("#slideshow-toggle").addEventListener("click",toggleSlideshow);$("#viewer-prev").addEventListener("click",()=>stepViewer(-1));$("#viewer-next").addEventListener("click",()=>stepViewer(1));
$("#viewer-favorite").addEventListener("click",()=>{const photo=getCurrentPhotos()[state.currentIndex];if(photo)toggleFavorite(photo.id);});
$("#viewer-details-toggle").addEventListener("click",()=>{$("#details-panel").hidden=!$("#details-panel").hidden;});
$("#details-close").addEventListener("click",()=>{$("#details-panel").hidden=true;});
$("#viewer-delete").addEventListener("click",async()=>{const photo=getCurrentPhotos()[state.currentIndex];if(!photo)return;const permanent=state.view==="trash";const confirmed=await askConfirmation(permanent?"Delete permanently?":"Move to Recently Deleted?",permanent?"“"+photo.name+"” will be removed for good. This cannot be undone.":"“"+photo.name+"” will be moved to Recently Deleted. You can restore it later.",permanent?"Delete permanently":"Move to trash");if(confirmed){if(permanent)permanentlyDeletePhotos([photo.id]);else deletePhotos([photo.id]);}});
$("#album-form").addEventListener("submit",createAlbum);
document.addEventListener("keydown",event=>{if(viewer.classList.contains("open")){if(event.key==="Escape")closeViewer();if(event.key==="ArrowRight")stepViewer(1);if(event.key==="ArrowLeft")stepViewer(-1);}else if(event.key==="Escape"){$("#sidebar").classList.remove("open");}});
async function initializeFable(){
  try{await openGalleryDB();await loadSavedPhotos();}
  catch(error){console.error("Fable local photo storage:",error);showToast("Persistent photo storage is unavailable in this browser.");}
  const storedPlaces=readStorage("gallery-places",{});
  [...state.photos,...state.deletedPhotos].forEach(photo=>{if(storedPlaces[photo.id])photo.place=storedPlaces[photo.id];});
  setupDropZone();applyTheme();render();
}
initializeFable();