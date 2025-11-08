// script.js — manual list
const imageFolder = "images/";
const imageFiles = [
    "img1.jpg.jpg",
    "img2.jpg.jpg",
    "img3.jpg.jpg",
    "img4.jpg.jpg",
    "img5.jpg.jpg",
    "img6.jpg.jpg",
    "img7.jpg.jpg",
    "img8.jpg.jpg", 
    "img9.jpg.jpg",
    "img10.jpg.jpg"
];
const gallery = document.getElementById("gallery");

imageFiles.forEach((file, i) => {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <img src="${imageFolder + file}" alt="FAKER213 image ${i+1}" loading="lazy">
    <div class="meta">
      <div class="name">FAKER213@</div>
      <div class="type">${file}</div>
    </div>
  `;
  gallery.appendChild(card);
});
