// Visionneuse des photos, visible sur cretes-du-lomont.html et raquettes-ballon-alsace.html
const visionneuse = document.querySelector(".visionneuse");
const grandeImage = document.querySelector(".visionneuse__image");
const legende = document.querySelector(".visionneuse__legende");
const boutonPrecedent = document.querySelector(".visionneuse__precedent");
const boutonSuivant = document.querySelector(".visionneuse__suivant");
const boutonFermer = document.querySelector(".visionneuse__fermer");
const photos = [...document.querySelectorAll("[data-full-img]")];
let position = 0;

function afficher(numero) {
  position = (numero + photos.length) % photos.length;
  const photo = photos[position];
  const texte = photo.closest("figure")?.querySelector("figcaption")?.textContent ?? "";
  grandeImage.src = photo.dataset.fullImg;
  grandeImage.alt = photo.querySelector("img").alt;
  legende.textContent = texte;
  legende.hidden = texte === "";
}

if (visionneuse) {
  document.body.addEventListener("click", (evt) => {
    const photo = evt.target.closest("[data-full-img]");
    if (!photo) return;
    afficher(photos.indexOf(photo));
    visionneuse.showModal();
  });

  boutonPrecedent.addEventListener("click", () => {
    afficher(position - 1);
  });

  boutonSuivant.addEventListener("click", () => {
    afficher(position + 1);
  });

  boutonFermer.addEventListener("click", () => {
    visionneuse.close();
  });

  visionneuse.addEventListener("click", (evt) => {
    if (evt.target === visionneuse) visionneuse.close();
  });
}
