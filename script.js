// ================= CAROUSEL SCRIPT =================

const track = document.getElementById("carouselTrack");
const dots = document.querySelectorAll(".dot");
const carousel = document.querySelector(".carousel");

let currentSlide = 0;
const totalSlides = 5;
let autoSlideInterval = null;

// Show slide by index
function showSlide(index) {
    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }

    if (track) {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    dots.forEach((dot, idx) => {
        if (idx === currentSlide) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });
}

// Next and previous controls
function nextSlide() {
    showSlide(currentSlide + 1);
    resetAutoSlide();
}

function prevSlide() {
    showSlide(currentSlide - 1);
    resetAutoSlide();
}

// Dot direct navigation
function goToSlide(index) {
    showSlide(index);
    resetAutoSlide();
}

// Auto slide controls
function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 4000);
}

function stopAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        autoSlideInterval = null;
    }
}

function resetAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
}

// Pause carousel on hover
if (carousel) {
    carousel.addEventListener("mouseenter", stopAutoSlide);
    carousel.addEventListener("mouseleave", startAutoSlide);
}

// Keyboard arrow navigation for carousel
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
        prevSlide();
    } else if (e.key === "ArrowRight") {
        nextSlide();
    }
});

// Start auto slide on load
startAutoSlide();


// ================= ACTIVE NAVBAR HIGHLIGHTER ON SCROLL =================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute("id");

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${sectionId}` || 
                    (sectionId === "home" && link.getAttribute("href") === "#home")) {
                    link.classList.add("active");
                }
            });
        }
    });
});
