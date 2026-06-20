const images = [
  { src: "images/img1.jpg", category: "nature" },
  { src: "images/img2.jpg", category: "nature" },
  { src: "images/lightning nature.jpg", category: "nature" },
  { src: "images/boat nature.jpg", category: "nature" },
  { src: "images/water nature.jpg", category: "nature" },
  { src: "images/river nature.jpg", category: "nature" },
  { src: "images/rain.jpg", category: "nature" },

  { src: "images/deer.jpg", category: "animal" },
  { src: "images/dog.jpg", category: "animal" },
  { src: "images/lion.jpg", category: "animal" },

  { src: "images/birds1.jpg", category: "birds" },
  { src: "images/birds2.jpg", category: "birds" },
  { src: "images/birds3.jpg", category: "birds" },
  { src: "images/img3.jpg", category: "birds" },

  { src: "images/red car.jpg", category: "cars" },
  { src: "images/white car.jpg", category: "cars" },
  { src: "images/car on road.jpg", category: "cars" },
  { src: "images/img4.jpg", category: "cars" }
];

let filtered = [...images];
let index = 0;

const gallery = document.querySelector(".gallery");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");

const filterButtons = document.querySelectorAll(".filters button");

/* =========================
  RENDER GALLERY
========================= */
function render() {
  gallery.innerHTML = "";

  filtered.forEach((img, i) => {
    const el = document.createElement("img");
    el.src = img.src;

    el.onclick = () => {
      index = i;
      open();
    };

    gallery.appendChild(el);
  });
}

/* =========================
LIGHTBOX
========================= */
function open() {
  lightbox.style.display = "flex";
  lightboxImg.src = filtered[index].src;
}

function close() {
  lightbox.style.display = "none";
}

function next() {
  if (filtered.length === 0) return;
  index = (index + 1) % filtered.length;
  open();
}

function prev() {
  if (filtered.length === 0) return;
  index = (index - 1 + filtered.length) % filtered.length;
  open();
}

/* =========================
   FILTER BUTTONS (FIXED)
========================= */
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {

    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;

    filtered = (category === "all")
      ? [...images]
      : images.filter(img => img.category === category);

    index = 0;
    render();
  });
});

/* =========================
   EVENTS
========================= */
document.querySelector(".close").onclick = close;
document.querySelector(".next").onclick = next;
document.querySelector(".prev").onclick = prev;

/* =========================
   INIT
========================= */
render();