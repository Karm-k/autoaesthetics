const lightbox = document.getElementById("lightbox");
const lightboxCard = document.getElementById("lightboxCard");
const polaroids = document.querySelectorAll(".polaroid");

polaroids.forEach((card) => {
  card.addEventListener("click", () => {
    lightboxCard.innerHTML = card.innerHTML;
    lightbox.classList.add("active");
    document.body.classList.add("locked");
  });
});

lightbox.addEventListener("click", (event) => {
  if (!lightboxCard.contains(event.target)) {
    lightbox.classList.remove("active");
    document.body.classList.remove("locked");
    lightboxCard.innerHTML = "";
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    lightbox.classList.remove("active");
    document.body.classList.remove("locked");
    lightboxCard.innerHTML = "";
  }
});