
const imagesFolder = "/images/realisations/commercial/";

const images = [
    "commercial-1.jpg",
    "commercial-2.jpg",
    "commercial-3.jpg",
    "commercial-4.jpg",
    "commercial-5.jpg",
    "commercial-6.jpg",
    "commercial-7.jpg",
    "commercial-8.jpg",
    "commercial-9.jpg",
    "commercial-10.jpg",
    "commercial-11.jpg",
    "commercial-12.jpg",
    "commercial-13.jpg",
    "commercial-14.jpg",
    "commercial-15.jpg",
    "commercial-16.jpg",
    "commercial-17.jpg",
    "commercial-18.jpg",
    "commercial-19.jpg",
    "commercial-20.jpg",
    "commercial-21.jpg",
    "commercial-22.jpg"
];

const imagesGrid = document.getElementById("images-grid");
const imageOverlay = document.getElementById("image-overlay");

let fullscreenImage = null;
let touchStartX = 0;
let touchStartY = 0;
let isAnimating = false;


/* Display commercial images */

function displayImages() {
    imagesGrid.innerHTML = "";

    images.forEach(filename => {
        const img = document.createElement("img");

        img.loading = "lazy";
        img.src = imagesFolder + filename;
        img.alt = "Commercial";

        imagesGrid.appendChild(img);
    });
}


/* Open an image in fullscreen */

function openFullscreen(img) {
    if (fullscreenImage) return;

    fullscreenImage = img;
    img.classList.add("fullscreen");
    imageOverlay.classList.add("active");
}


/* Close fullscreen preview */

function closeFullscreen() {
    if (!fullscreenImage) return;

    fullscreenImage.classList.remove("fullscreen");
    imageOverlay.classList.remove("active");

    fullscreenImage = null;
}


/* Handle image clicks */

imagesGrid.addEventListener("click", event => {
    const img = event.target.closest("img");

    if (!img) return;

    if (fullscreenImage) {
        closeFullscreen();
    } else {
        openFullscreen(img);
    }
});


/* Close when clicking outside the image */

imageOverlay.addEventListener("click", closeFullscreen);


/* Close with Escape */

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeFullscreen();
    }
});


/* Navigate between fullscreen images */

function changeFullscreenImage(direction) {
    if (!fullscreenImage || isAnimating) return;

    const allImages = [...imagesGrid.querySelectorAll("img")];

    const currentIndex = allImages.indexOf(fullscreenImage);
    const nextIndex = currentIndex + direction;

    if (nextIndex < 0 || nextIndex >= allImages.length) return;

    isAnimating = true;

    const currentImage = fullscreenImage;
    const nextImage = allImages[nextIndex];

    // Animate current image out

    currentImage.classList.add(
        direction > 0 ? "swipe-out-left" : "swipe-out-right"
    );

    currentImage.addEventListener("animationend", function handleExit() {
        currentImage.removeEventListener("animationend", handleExit);

        currentImage.classList.remove(
            "fullscreen",
            "swipe-out-left",
            "swipe-out-right"
        );

        // Show next image

        fullscreenImage = nextImage;
        nextImage.classList.add("fullscreen");

        nextImage.classList.add(
            direction > 0 ? "swipe-in-left" : "swipe-in-right"
        );

        nextImage.addEventListener("animationend", function handleEnter() {
            nextImage.removeEventListener("animationend", handleEnter);

            nextImage.classList.remove(
                "swipe-in-left",
                "swipe-in-right"
            );

            isAnimating = false;
        });
    });
}


/* Detect touch start */

document.addEventListener("touchstart", event => {
    if (!fullscreenImage) return;

    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;

}, { passive: true });


/* Detect horizontal swipe */

document.addEventListener("touchend", event => {
    if (!fullscreenImage) return;

    if (!window.matchMedia("(pointer: coarse)").matches) return;

    const touchEndX = event.changedTouches[0].clientX;
    const touchEndY = event.changedTouches[0].clientY;

    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;

    if (
        Math.abs(deltaX) < 50 ||
        Math.abs(deltaX) < Math.abs(deltaY)
    ) {
        return;
    }

    event.preventDefault();

    if (deltaX < 0) {
        changeFullscreenImage(1);
    } else {
        changeFullscreenImage(-1);
    }

}, { passive: false });


/* Initialize page */

displayImages();
