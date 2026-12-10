const photos=[
 {title:"Where the mountains breathe",category:"nature",categoryName:"Nature",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",alt:"Mountain landscape under a wide sky"},
 {title:"A quiet place to pause",category:"nature",categoryName:"Nature",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",alt:"Still lake surrounded by mountains"},
 {title:"The city in soft light",category:"architecture",categoryName:"Places",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",alt:"City buildings under a colorful evening sky"},
 {title:"A little golden hour",category:"nature",categoryName:"Nature",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",alt:"Golden sunlight over a green field"},
 {title:"Details make the place",category:"architecture",categoryName:"Places",image:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",alt:"Modern architectural structure"},
 {title:"Somewhere by the sea",category:"nature",categoryName:"Nature",image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",alt:"Blue ocean waves meeting a sandy beach"},
 {title:"A moment in motion",category:"people",categoryName:"Life",image:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",alt:"Friends spending time together outdoors"},
 {title:"The art of wandering",category:"architecture",categoryName:"Places",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",alt:"A beautiful view of a city"},
 {title:"Little things, big memories",category:"people",categoryName:"Life",image:"https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85",alt:"People enjoying a shared moment"}
];
const galleryGrid=document.getElementById("gallery-grid");
const filterButtons=document.querySelectorAll(".filter-btn");
const photoCount=document.getElementById("photo-count");
const lightbox=document.getElementById("lightbox");
const lightboxImage=document.getElementById("lightbox-image");
const lightboxTitle=document.getElementById("lightbox-title");
const lightboxCategory=document.getElementById("lightbox-category");
const lightboxCounter=document.getElementById("lightbox-counter");
const closeButton=document.getElementById("close-lightbox");
const previousButton=document.getElementById("previous-photo");
const nextButton=document.getElementById("next-photo");
let visiblePhotos=[...photos];
let currentPhotoIndex=0;

function displayPhotos(photoList){
 galleryGrid.innerHTML="";
 photoList.forEach(photo=>{
  const item=document.createElement("button");
  item.className="gallery-item";item.type="button";
  item.setAttribute("aria-label",`View ${photo.title}`);
  const image=document.createElement("img");
  image.src=photo.image;image.alt=photo.alt;image.loading="lazy";
  item.appendChild(image);
  item.addEventListener("click",()=>{currentPhotoIndex=visiblePhotos.indexOf(photo);openLightbox()});
  galleryGrid.appendChild(item);
 });
 photoCount.textContent=`${photoList.length.toString().padStart(2,"0")} photographs`;
}
function filterPhotos(category){
 visiblePhotos=category==="all"?[...photos]:photos.filter(photo=>photo.category===category);
 displayPhotos(visiblePhotos);
}
function openLightbox(){
 updateLightbox();lightbox.classList.add("open");
 lightbox.setAttribute("aria-hidden","false");
 document.body.style.overflow="hidden";closeButton.focus();
}
function closeLightbox(){
 lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");
 document.body.style.overflow="";
}
function updateLightbox(){
 const photo=visiblePhotos[currentPhotoIndex];
 lightboxImage.src=photo.image;lightboxImage.alt=photo.alt;
 lightboxTitle.textContent=photo.title;lightboxCategory.textContent=photo.categoryName;
 lightboxCounter.textContent=`${currentPhotoIndex+1} / ${visiblePhotos.length}`;
}
function showNextPhoto(){currentPhotoIndex=(currentPhotoIndex+1)%visiblePhotos.length;updateLightbox()}
function showPreviousPhoto(){currentPhotoIndex=(currentPhotoIndex-1+visiblePhotos.length)%visiblePhotos.length;updateLightbox()}
filterButtons.forEach(button=>button.addEventListener("click",()=>{
 filterButtons.forEach(item=>{item.classList.remove("active");item.setAttribute("aria-pressed","false")});
 button.classList.add("active");button.setAttribute("aria-pressed","true");
 filterPhotos(button.dataset.filter);
}));
closeButton.addEventListener("click",closeLightbox);
nextButton.addEventListener("click",showNextPhoto);
previousButton.addEventListener("click",showPreviousPhoto);
lightbox.addEventListener("click",event=>{if(event.target.dataset.close==="true")closeLightbox()});
document.addEventListener("keydown",event=>{
 if(!lightbox.classList.contains("open"))return;
 if(event.key==="Escape")closeLightbox();
 if(event.key==="ArrowRight")showNextPhoto();
 if(event.key==="ArrowLeft")showPreviousPhoto();
});
displayPhotos(visiblePhotos);