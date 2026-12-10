const photos = [
  {id:1,title:"The quiet between peaks",category:"nature",categoryName:"Nature",description:"A still morning, a glassy lake and mountains holding the silence.",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=90",alt:"Mountain peaks reflected in a calm alpine lake"},
  {id:2,title:"A city after the rain",category:"places",categoryName:"Places",description:"The familiar streets look different when the light begins to fade.",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=90",alt:"City skyline glowing beneath a dramatic evening sky"},
  {id:3,title:"Where the day turns gold",category:"nature",categoryName:"Nature",description:"The last light settling softly over an open green field.",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=90",alt:"Golden sunset light falling across a grassy landscape"},
  {id:4,title:"Lines, light and space",category:"places",categoryName:"Places",description:"A study of shape, shadow and the spaces we move through.",image:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=90",alt:"Sculptural modern architecture viewed from below"},
  {id:5,title:"A little further out",category:"nature",categoryName:"Nature",description:"Salt in the air and nowhere in particular to be.",image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",alt:"Turquoise sea meeting a pale sandy beach"},
  {id:6,title:"The best kind of ordinary",category:"people",categoryName:"People",description:"Good company can turn an ordinary afternoon into a memory.",image:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=90",alt:"Friends sharing an outdoor moment together"},
  {id:7,title:"A room for slow mornings",category:"places",categoryName:"Places",description:"A small corner that makes staying in feel like an adventure.",image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=90",alt:"Warm, sunlit interior with carefully arranged furniture"},
  {id:8,title:"The long way home",category:"nature",categoryName:"Nature",description:"Sometimes the scenic route is the whole point.",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=90",alt:"Wide mountain landscape beneath a soft open sky"},
  {id:9,title:"Little moments, kept close",category:"people",categoryName:"People",description:"The small details are often the ones we remember most.",image:"https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=90",alt:"People enjoying a relaxed moment together"}
];

const galleryGrid = document.getElementById("gallery-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const favoritesToggle = document.getElementById("favorites-toggle");
const resultCount = document.getElementById("result-count");
const emptyState = document.getElementById("empty-state");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCategory = document.getElementById("lightbox-category");
const lightboxDescription = document.getElementById("lightbox-description");
const lightboxCounter = document.getElementById("lightbox-counter");
const closeButton = document.getElementById("close-lightbox");
const backdrop = document.getElementById("lightbox-backdrop");
const previousButton = document.getElementById("previous-photo");
const nextButton = document.getElementById("next-photo");

let activeCategory = "all";
let visiblePhotos = [...photos];
let currentPhotoIndex = 0;
let lastFocusedElement = null;
let showFavoritesOnly = false;
let savedPhotos = loadSavedPhotos();

function loadSavedPhotos() {
  try {
    return JSON.parse(localStorage.getItem("stillSeenSaved") || "[]");
  } catch (error) {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem("stillSeenSaved", JSON.stringify(savedPhotos));
  } catch (error) {
    console.warn("Your browser could not save favorites for this session.");
  }
}

function createPhotoElement(photo, index) {
  const card = document.createElement("article");
  card.className = "gallery-item";
  card.style.animationDelay = `${Math.min(index, 8) * 55}ms`;

  const openButton = document.createElement("button");
  openButton.type = "button";
  openButton.className = "gallery-image photo-open";
  openButton.setAttribute("aria-label", `Open photo: ${photo.title}`);

  const image = document.createElement("img");
  image.src = photo.image;
  image.alt = photo.alt;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => {
    image.alt = "Image could not be loaded";
    openButton.classList.add("image-unavailable");
  }, { once: true });

  openButton.appendChild(image);
  openButton.addEventListener("click", () => openLightbox(photo.id));

  const meta = document.createElement("div");
  meta.className = "photo-meta";

  const text = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = photo.title;
  const category = document.createElement("p");
  category.className = "photo-category";
  category.textContent = photo.categoryName;
  text.append(title, category);

  const saveButton = document.createElement("button");
  saveButton.type = "button";
  saveButton.className = "save-photo";
  saveButton.classList.toggle("is-saved", savedPhotos.includes(photo.id));
  saveButton.textContent = savedPhotos.includes(photo.id) ? "♥" : "♡";
  saveButton.setAttribute("aria-pressed", String(savedPhotos.includes(photo.id)));
  saveButton.setAttribute("aria-label", savedPhotos.includes(photo.id) ? `Remove ${photo.title} from saved photos` : `Save ${photo.title}`);
  saveButton.addEventListener("click", () => toggleFavorite(photo.id));

  meta.append(text, saveButton);
  card.append(openButton, meta);
  return card;
}

function renderPhotos() {
  galleryGrid.innerHTML = "";
  visiblePhotos.forEach((photo, index) => {
    galleryGrid.appendChild(createPhotoElement(photo, index));
  });

  const total = visiblePhotos.length;
  resultCount.textContent = `Showing ${String(total).padStart(2, "0")} ${total === 1 ? "photograph" : "photographs"}`;
  emptyState.hidden = total !== 0;
  galleryGrid.hidden = total === 0;
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();

  visiblePhotos = photos.filter(photo => {
    const matchesCategory = activeCategory === "all" || photo.category === activeCategory;
    const searchableText = `${photo.title} ${photo.categoryName} ${photo.description}`.toLowerCase();
    const matchesSearch = searchableText.includes(query);
    const matchesFavorites = !showFavoritesOnly || savedPhotos.includes(photo.id);
    return matchesCategory && matchesSearch && matchesFavorites;
  });

  if (sortSelect.value === "az") {
    visiblePhotos.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortSelect.value === "za") {
    visiblePhotos.sort((a, b) => b.title.localeCompare(a.title));
  }

  renderPhotos();
}

function toggleFavorite(photoId) {
  if (savedPhotos.includes(photoId)) {
    savedPhotos = savedPhotos.filter(id => id !== photoId);
  } else {
    savedPhotos.push(photoId);
  }
  saveFavorites();
  updateFavoritesButton();
  applyFilters();
}

function updateFavoritesButton() {
  favoritesToggle.setAttribute("aria-pressed", String(showFavoritesOnly));
  favoritesToggle.innerHTML = `${showFavoritesOnly ? "♥" : "♡"} <span>Saved (${savedPhotos.length})</span>`;
}

function openLightbox(photoId) {
  currentPhotoIndex = visiblePhotos.findIndex(photo => photo.id === photoId);
  if (currentPhotoIndex < 0) return;

  lastFocusedElement = document.activeElement;
  updateLightbox();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

function updateLightbox() {
  const photo = visiblePhotos[currentPhotoIndex];
  if (!photo) return;

  lightboxImage.src = photo.image;
  lightboxImage.alt = photo.alt;
  lightboxTitle.textContent = photo.title;
  lightboxCategory.textContent = photo.categoryName;
  lightboxDescription.textContent = photo.description;
  lightboxCounter.textContent = `${String(currentPhotoIndex + 1).padStart(2, "0")} / ${String(visiblePhotos.length).padStart(2, "0")}`;
}

function showNextPhoto() {
  currentPhotoIndex = (currentPhotoIndex + 1) % visiblePhotos.length;
  updateLightbox();
}

function showPreviousPhoto() {
  currentPhotoIndex = (currentPhotoIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
  updateLightbox();
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    filterButtons.forEach(filter => {
      const isActive = filter === button;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);
sortSelect.addEventListener("change", applyFilters);

favoritesToggle.addEventListener("click", () => {
  showFavoritesOnly = !showFavoritesOnly;
  updateFavoritesButton();
  applyFilters();
});

closeButton.addEventListener("click", closeLightbox);
backdrop.addEventListener("click", closeLightbox);
nextButton.addEventListener("click", showNextPhoto);
previousButton.addEventListener("click", showPreviousPhoto);

document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("is-open")) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") showNextPhoto();
  if (event.key === "ArrowLeft") showPreviousPhoto();

  if (event.key === "Tab") {
    const focusable = [closeButton, previousButton, nextButton];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

updateFavoritesButton();
applyFilters();