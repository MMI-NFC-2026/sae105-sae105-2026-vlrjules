const carrousel = document.querySelector(".carrousel");
const commandes = document.querySelector(".carrousel__commandes");
const boutonPrecedent = document.querySelector(".bouton-carrousel--precedent");
const boutonSuivant = document.querySelector(".bouton-carrousel--suivant");

if (carrousel) { 
  commandes.hidden = false;

  
  function pas() {
    const premiereCarte = carrousel.querySelector(".carrousel__element");
    const ecart = parseFloat(getComputedStyle(carrousel).columnGap);
    return premiereCarte.clientWidth + ecart;
  }

  
  function defiler(sens) {
    const reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    carrousel.scrollBy({ left: sens * pas(), behavior: reduire ? "auto" : "smooth" });
  }

  
  boutonPrecedent.addEventListener("click", () => {
    defiler(-1);
  });

  
  boutonSuivant.addEventListener("click", () => {
    defiler(1);
  });
}
