const gallery = document.getElementById("gallery");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const filterBtn = document.getElementById("filterBtn");

const photos = [
  {
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    caption: "Mountain View",
    isFavorite: true
  },
  {
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    caption: "Forest Path",
    isFavorite: false
  },
  {
    url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80",
    caption: "Beach Sunset",
    isFavorite: true
  },
  {
    url: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80",
    caption: "City Lights",
    isFavorite: false
  },
  {
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    caption: "Ocean Waves",
    isFavorite: true
  },
  {
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
    caption: "Lake Reflection",
    isFavorite: false
  }
];

let showFavoritesOnly = false;

// Function to render gallery
function renderGallery(items) {
  gallery.innerHTML = "";

  for (let i = 0; i < items.length; i++) {
    const photo = items[i];

    const card = document.createElement("div");
    card.className = "gallery-card";

    card.innerHTML = `
      <img src="${photo.url}" alt="${photo.caption}">
      <div class="card-content">
        <h3>${photo.caption}</h3>
        ${photo.isFavorite ? '<span class="favorite-tag">Favorite</span>' : ""}
      </div>
    `;

    gallery.appendChild(card);
  }
}

// Toggle dark mode
themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Filter favorites
filterBtn.addEventListener("click", () => {
  showFavoritesOnly = !showFavoritesOnly;

  if (showFavoritesOnly) {
    const favoritePhotos = photos.filter(photo => photo.isFavorite === true);
    renderGallery(favoritePhotos);
    filterBtn.textContent = "Show All Photos";
  } else {
    renderGallery(photos);
    filterBtn.textContent = "Show Favorites Only";
  }
});

// Initial render
renderGallery(photos);