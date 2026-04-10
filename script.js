// ===== STICKY HEADER SHOW/HIDE =====
let lastScroll = 0;
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    if (currentScroll > lastScroll) {
      header.style.transform = "translateY(-100%)";
    } else {
      header.style.transform = "translateY(0)";
    }
  }

  lastScroll = currentScroll;
});


// ===== HERO CAROUSEL =====
const heroImg = document.querySelector(".hero-left img");
const images = [
  "assets/hero-image.png",
  "assets/hero-image-3.png"
];

let currentIndex = 0;

document.querySelector(".right").onclick = () => {
  currentIndex = (currentIndex + 1) % images.length;
  heroImg.src = images[currentIndex];
};

document.querySelector(".left").onclick = () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  heroImg.src = images[currentIndex];
};


// ===== PROCESS TABS =====
document.querySelectorAll(".tabs button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".tabs .active").classList.remove("active");
    btn.classList.add("active");
  });
});


// ===== FAQ ACCORDION =====
// document.querySelectorAll(".faq-item").forEach(item => {
//   item.addEventListener("click", () => {
//     item.classList.toggle("active");
//   });
// });
document.querySelectorAll(".faq-item").forEach(item => {
  item.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});


// ===== HORIZONTAL SCROLL =====
const scrollRow = document.querySelector(".scroll-row");

function scrollLeft() {
  scrollRow.scrollBy({ left: -300, behavior: "smooth" });
}

function scrollRight() {
  scrollRow.scrollBy({ left: 300, behavior: "smooth" });
}


const scrollContainer = document.querySelector(".scroll-row");

function scrollRightApp() {
  scrollContainer.scrollBy({ left: 300, behavior: "smooth" });
}

function scrollLeftApp() {
  scrollContainer.scrollBy({ left: -300, behavior: "smooth" });
}