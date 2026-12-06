const header = document.querySelector(".site-header");

const sections = document.querySelectorAll("[data-navbar]");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const navbarTheme = entry.target.dataset.navbar;

            header.classList.remove("dark-navbar", "light-navbar");
            header.classList.add(`${navbarTheme}-navbar`);
        }
    });
}, {
    threshold: 0.2
});

sections.forEach((section) => {
    observer.observe(section);
});


// PROPERTY PHOTO CAROUSEL

const mainPhoto = document.getElementById("main-property-photo");
const thumbnails = document.querySelectorAll(".thumbnail");
const previousButton = document.querySelector(".carousel-arrow.previous");
const nextButton = document.querySelector(".carousel-arrow.next");

let currentPhoto = Array.from(thumbnails).findIndex(
    thumbnail => thumbnail.classList.contains("active")
);

if (currentPhoto === -1) {
    currentPhoto = 0;
}

function showPhoto(index) {

    if (!mainPhoto || thumbnails.length === 0) {
        return;
    }

    if (index < 0) {
        index = thumbnails.length - 1;
    }

    if (index >= thumbnails.length) {
        index = 0;
    }

    currentPhoto = index;

    const selectedThumbnail = thumbnails[currentPhoto];

    mainPhoto.src = selectedThumbnail.dataset.image;
    mainPhoto.alt = selectedThumbnail.dataset.alt;

    thumbnails.forEach(function(thumbnail) {
        thumbnail.classList.remove("active");
    });

    selectedThumbnail.classList.add("active");
}

thumbnails.forEach(function(thumbnail, index) {

    thumbnail.addEventListener("click", function() {
        showPhoto(index);
    });

});

if (previousButton) {
    previousButton.addEventListener("click", function() {
        showPhoto(currentPhoto - 1);
    });
}

if (nextButton) {
    nextButton.addEventListener("click", function() {
        showPhoto(currentPhoto + 1);
    });
}

// PHOTO LIGHTBOX

const galleryPhotos = document.querySelectorAll(".photo-collage img");

const lightbox = document.getElementById("photo-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeLightbox = document.getElementById("lightbox-close");

// Open enlarged photo
galleryPhotos.forEach(function(photo) {

    photo.addEventListener("click", function() {

        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt;

        lightbox.hidden = false;

    });

});

// Close using the X button
if (closeLightbox) {
    closeLightbox.addEventListener("click", function() {
        lightbox.hidden = true;
    });
}

// Close by clicking the dark background
if (lightbox) {
    lightbox.addEventListener("click", function(event) {

        if (event.target === lightbox) {
            lightbox.hidden = true;
        }

    });
}

// Close by pressing Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
        lightbox.hidden = true;
    }

});
