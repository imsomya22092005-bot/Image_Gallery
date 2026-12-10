const starterPhotos = [
  {id:"demo-1",name:"Mountain morning.jpg",src:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85",date:"2026-12-10",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true},
  {id:"demo-2",name:"Blue hour.jpg",src:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85",date:"2026-12-09",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true},
  {id:"demo-3",name:"Golden fields.jpg",src:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85",date:"2026-12-09",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true},
  {id:"demo-4",name:"City lines.jpg",src:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=85",date:"2026-12-08",size:0,type:"image/jpeg",width:0,height:0,album:"Screenshots",demo:true},
  {id:"demo-5",name:"Ocean day.jpg",src:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",date:"2026-12-07",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true},
  {id:"demo-6",name:"Together.jpg",src:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85",date:"2026-12-06",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true},
  {id:"demo-7",name:"Slow morning.jpg",src:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",date:"2026-12-05",size:0,type:"image/jpeg",width:0,height:0,album:"Downloads",demo:true},
  {id:"demo-8",name:"The long way.jpg",src:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",date:"2026-12-04",size:0,type:"image/jpeg",width:0,height:0,album:"Camera",demo:true}
];

const $ = selector => document.querySelector(selector);
const grid = $("#photo-grid");
const searchInput = $("#search-input");
const fileInput = $("#file-input");
const viewer = $("#viewer");
const albumDialog = $("#album-dialog");
const state = {
  photos:[...starterPhotos], view:"photos", quick:"all", query:"", sort:"newest",
  favorites:readStorage("gallery-favorites",[]), albums:readStorage("gallery-albums",["Camera","Screenshots","Downloads"]),
  selected:new Set(), selectionMode:false, currentIndex:0, layout:"grid", lastFocus:null,
  theme:readStorage("gallery-theme","light"), activeAlbum:null
};
let toastTimer;

function readStorage(key,fallback){try{const value=JSON.parse(localStorage.getItem(key));return value ?? fallback;}catch(error){return fallback;}}
function writeStorage(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch(error){showToast("Browser storage is full. Some changes may not be saved.");}}
function showToast(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);}
function formatDate(value){return new Intl.DateTimeFormat("en",{day:"numeric",month:"short",year:"numeric"}).format(new Date(value+"T12:00:00"));}
function formatSize(bytes){if(!bytes)return "Sample image";const units=["B","KB","MB","GB"];const index=Math.min(Math.floor(Math.log(bytes)/Math.log(1024)),3);return (bytes/1024**index).toFixed(index?1:0)+" "+units[index];}
function getCurrentPhotos(){
  let list=[...state.photos];
  if(state.view==="favorites")list=list.filter(photo=>state.favorites.includes(photo.id));
  if(state.view==="albums"&&state.activeAlbum)list=list.filter(photo=>photo.album===state.activeAlbum);
  if(state.quick==="recent")list=list.filter(photo=>!photo.demo);
  if(state.quick==="screenshots")list=list.filter(photo=>photo.album==="Screenshots");
  if(state.query){const query=state.query.toLowerCase();list=list.filter(photo=>photo.name.toLowerCase().includes(query)||photo.album.toLowerCase().includes(query));}
  if(state.sort==="newest")list.sort((a,b)=>b.date.localeCompare(a.date));
  if(state.sort==="oldest")list.sort((a,b)=>a.date.localeCompare(b.date));
  if(state.sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}
function createPhotoCard(photo,index){
  const card=document.createElement("article");card.className="photo-card";card.dataset.id=photo.id;
  if(state.selected.has(photo.id))card.classList.add("selected");
  const select=document.createElement("input");select.type="checkbox";select.className="photo-select";select.checked=state.selected.has(photo.id);select.setAttribute("aria-label","Select "+photo.name);select.addEventListener("change",()=>toggleSelection(photo.id));
  const open=document.createElement("button");open.type="button";open.className="photo-thumb";open.setAttribute("aria-label","Open "+photo.name);
  const image=document.createElement("img");image.src=photo.src;image.alt=photo.name;image.loading="lazy";image.decoding="async";open.append(image);open.addEventListener("click",()=>{if(state.selectionMode)toggleSelection(photo.id);else openViewer(photo.id);});
  const favorite=document.createElement("button");favorite.type="button";favorite.className="photo-favorite"+(state.favorites.includes(photo.id)?" is-favorite":"");favorite.textContent=state.favorites.includes(photo.id)?"♥":"♡";favorite.setAttribute("aria-label",state.favorites.includes(photo.id)?"Remove from favorites":"Add to favorites");favorite.setAttribute("aria-pressed",String(state.favorites.includes(photo.id)));favorite.addEventListener("click",()=>toggleFavorite(photo.id));
  const info=document.createElement("div");info.className="photo-info";const text=document.createElement("div");const name=document.createElement("h3");name.textContent=photo.name;const date=document.createElement("p");date.textContent=formatDate(photo.date)+" · "+photo.album;text.append(name,date);
  const more=document.createElement("button");more.type="button";more.className="photo-more";more.textContent="···";more.setAttribute("aria-label","View details for "+photo.name);more.addEventListener("click",()=>openViewer(photo.id,true));
  info.append(text,more);card.append(select,open,favorite,info);return card;
}
function render(){
  const photos=getCurrentPhotos();grid.replaceChildren();
  if(state.view==="albums"&&!state.activeAlbum){renderAlbumOverview();return;}
  photos.forEach((photo,index)=>grid.append(createPhotoCard(photo,index)));
  grid.classList.toggle("list-view",state.layout==="list");document.body.classList.toggle("selection-mode",state.selectionMode);
  $("#empty-state").hidden=photos.length>0;grid.hidden=photos.length===0;
  $("#visible-count").textContent=photos.length+" "+(photos.length===1?"item":"items");
  $("#footer-count").textContent=state.photos.length+" photos in your library";
  $("#photo-nav-count").textContent=String(state.photos.length).padStart(2,"0");
  $("#favorite-nav-count").textContent=state.favorites.length;
  $("#group-title").textContent=state.view==="albums"?(state.activeAlbum||"Albums"):state.view==="favorites"?"Your favorites":state.quick==="recent"?"Recently added":state.quick==="screenshots"?"Screenshots":"Recently added";
  $("#page-title").innerHTML=state.view==="albums"?(state.activeAlbum||"Your albums")+".":state.view==="favorites"?"Favorites.":"All photos<span>.</span>";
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
  const cards=state.albums.map(album=>{
    const albumPhotos=state.photos.filter(photo=>photo.album===album);
    const card=document.createElement("button");card.type="button";card.className="album-card";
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
function updateNavigation(){document.querySelectorAll(".nav-item").forEach(button=>button.classList.toggle("active",button.dataset.view===state.view));document.querySelectorAll("[data-quick]").forEach(button=>button.classList.toggle("active",button.dataset.quick===state.quick));}
function renderAlbumChips(){
  const strip=$("#album-strip");strip.replaceChildren();
  const all=makeChip("▦","All items",()=>{state.view="photos";state.activeAlbum=null;state.quick="all";render();});strip.append(all);
  const recent=makeChip("◷","Recently added",()=>{state.view="photos";state.activeAlbum=null;state.quick="recent";render();});strip.append(recent);
  state.albums.forEach(album=>{const chip=makeChip("▤",album,()=>{state.view="albums";state.activeAlbum=album;state.quick="all";render();});if(state.view==="albums"&&state.activeAlbum===album)chip.classList.add("active");strip.append(chip);});
  const add=makeChip("＋","New album",()=>openAlbumDialog());add.classList.add("create-chip");strip.append(add);
  if(state.quick==="recent")recent.classList.add("active");if(state.quick==="all"&&state.view==="photos")all.classList.add("active");
}
function makeChip(icon,label,action){const button=document.createElement("button");button.type="button";button.className="album-chip";const symbol=document.createElement("span");symbol.textContent=icon;button.append(symbol,document.createTextNode(label));button.addEventListener("click",action);return button;}
function setView(view){state.view=view;state.activeAlbum=null;state.quick="all";state.selectionMode=false;state.selected.clear();render();$("#sidebar").classList.remove("open");}
function toggleFavorite(id){state.favorites=state.favorites.includes(id)?state.favorites.filter(item=>item!==id):[...state.favorites,id];writeStorage("gallery-favorites",state.favorites);render();if(viewer.classList.contains("open"))updateViewer();}
function toggleSelection(id){if(state.selected.has(id))state.selected.delete(id);else state.selected.add(id);state.selectionMode=true;render();}
function openViewer(id,showDetails=false){const photos=getCurrentPhotos();const index=photos.findIndex(photo=>photo.id===id);if(index<0)return;state.currentIndex=index;state.lastFocus=document.activeElement;updateViewer();viewer.classList.add("open");viewer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";if(showDetails)$("#details-panel").hidden=false;$("#viewer-close").focus();}
function closeViewer(){viewer.classList.remove("open");viewer.setAttribute("aria-hidden","true");$("#details-panel").hidden=true;document.body.style.overflow="";if(state.lastFocus?.isConnected)state.lastFocus.focus();}
function updateViewer(){
  const photo=getCurrentPhotos()[state.currentIndex];if(!photo)return;
  $("#viewer-image").src=photo.src;$("#viewer-image").alt=photo.name;$("#viewer-name").textContent=photo.name;$("#viewer-position").textContent=(state.currentIndex+1)+" of "+getCurrentPhotos().length;$("#viewer-caption").textContent=photo.album+" · "+formatDate(photo.date);
  const favorite=$("#viewer-favorite");favorite.textContent=state.favorites.includes(photo.id)?"♥":"♡";favorite.setAttribute("aria-label",state.favorites.includes(photo.id)?"Remove from favorites":"Add to favorites");
  $("#detail-name").textContent=photo.name;$("#detail-date").textContent=formatDate(photo.date);$("#detail-size").textContent=formatSize(photo.size);$("#detail-type").textContent=photo.type||"Unknown";
  if(photo.width&&photo.height)$("#detail-dimensions").textContent=photo.width+" × "+photo.height+" px";else{$("#detail-dimensions").textContent="Loading…";const image=new Image();image.onload=()=>{$("#detail-dimensions").textContent=image.naturalWidth+" × "+image.naturalHeight+" px";};image.src=photo.src;}
}
function stepViewer(direction){const photos=getCurrentPhotos();if(!photos.length)return;state.currentIndex=(state.currentIndex+direction+photos.length)%photos.length;updateViewer();}
function addFiles(fileList){
  const files=[...fileList];const accepted=files.filter(file=>file.type.startsWith("image/"));const rejected=files.length-accepted.length;
  accepted.forEach(file=>{const src=URL.createObjectURL(file);const photo={id:"upload-"+crypto.randomUUID(),name:file.name,src,date:new Date().toISOString().slice(0,10),size:file.size,type:file.type,album:"Camera",demo:false,objectUrl:true};const image=new Image();image.onload=()=>{photo.width=image.naturalWidth;photo.height=image.naturalHeight;};image.src=src;state.photos.unshift(photo);});
  if(accepted.length){state.view="photos";state.activeAlbum=null;state.quick="all";state.query="";searchInput.value="";render();showToast(accepted.length+" photo"+(accepted.length===1?"":"s")+" added to this session.");}
  if(rejected)showToast(rejected+" file"+(rejected===1?" was":"s were")+" skipped. Choose image files only.");
  fileInput.value="";
}
function deletePhotos(ids){
  const idSet=new Set(ids);state.photos=state.photos.filter(photo=>{if(idSet.has(photo.id)){if(photo.objectUrl)URL.revokeObjectURL(photo.src);return false;}return true;});
  state.favorites=state.favorites.filter(id=>!idSet.has(id));state.selected.clear();state.selectionMode=false;writeStorage("gallery-favorites",state.favorites);closeViewer();render();showToast(ids.length+" photo"+(ids.length===1?"":"s")+" deleted.");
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
$("#delete-selected").addEventListener("click",()=>{if(state.selected.size&&confirm("Delete "+state.selected.size+" selected photo(s)?"))deletePhotos([...state.selected]);});
$("#add-to-album").addEventListener("click",()=>{if(!state.selected.size){showToast("Select at least one photo first.");return;}const album=prompt("Enter an existing album name:\n"+state.albums.join(", "));if(!album)return;const target=state.albums.find(item=>item.toLowerCase()===album.trim().toLowerCase());if(!target){showToast("Album not found. Create it first.");return;}state.photos.forEach(photo=>{if(state.selected.has(photo.id))photo.album=target;});state.selected.clear();state.selectionMode=false;render();showToast("Photos added to "+target+".");});
$("#theme-toggle").addEventListener("click",()=>{state.theme=state.theme==="dark"?"light":"dark";writeStorage("gallery-theme",state.theme);applyTheme();});
$("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
document.querySelectorAll(".view-toggle").forEach(button=>button.addEventListener("click",()=>{state.layout=button.dataset.layout;document.querySelectorAll(".view-toggle").forEach(item=>{item.classList.toggle("active",item===button);item.setAttribute("aria-pressed",String(item===button));});render();}));
$("#viewer-close").addEventListener("click",closeViewer);$("#viewer-prev").addEventListener("click",()=>stepViewer(-1));$("#viewer-next").addEventListener("click",()=>stepViewer(1));
$("#viewer-favorite").addEventListener("click",()=>{const photo=getCurrentPhotos()[state.currentIndex];if(photo)toggleFavorite(photo.id);});
$("#viewer-details-toggle").addEventListener("click",()=>{$("#details-panel").hidden=!$("#details-panel").hidden;});
$("#details-close").addEventListener("click",()=>{$("#details-panel").hidden=true;});
$("#viewer-delete").addEventListener("click",()=>{const photo=getCurrentPhotos()[state.currentIndex];if(photo&&confirm("Delete "+photo.name+"?"))deletePhotos([photo.id]);});
$("#album-form").addEventListener("submit",createAlbum);
document.addEventListener("keydown",event=>{if(viewer.classList.contains("open")){if(event.key==="Escape")closeViewer();if(event.key==="ArrowRight")stepViewer(1);if(event.key==="ArrowLeft")stepViewer(-1);}else if(event.key==="Escape"){$("#sidebar").classList.remove("open");}});
setupDropZone();applyTheme();render();