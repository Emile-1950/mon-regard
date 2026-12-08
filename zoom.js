// 1. Création de la fenêtre de zoom (Lightbox)
const popup = document.createElement('div');
popup.style.cssText = "display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.92); z-index:9999; flex-direction:column; justify-content:center; align-items:center; user-select:none;";

const popupImg = document.createElement('img');
popupImg.style.cssText = "max-width:85%; max-height:80%; border-radius:8px; box-shadow:0 0 25px rgba(0,0,0,0.8); object-fit:contain;";

// Légende sous la photo zoomée
const popupLegende = document.createElement('div');
popupLegende.style.cssText = "color:#E1C9A8; font-size:28px; margin-top:15px; text-align:center;";

// Bouton Fermer (✕)
const boutonFermer = document.createElement('span');
boutonFermer.textContent = "✕";
boutonFermer.style.cssText = "position:absolute; top:20px; right:30px; color:#fff; font-size:35px; font-weight:bold; cursor:pointer;";

// Flèche Précédente (❮)
const flecheGauche = document.createElement('span');
flecheGauche.textContent = "❮";
flecheGauche.style.cssText = "position:absolute; left:25px; top:50%; transform:translateY(-50%); color:#fbae41; font-size:45px; font-weight:bold; cursor:pointer; padding:15px; transition:0.2s;";

// Flèche Suivante (❯)
const flecheDroite = document.createElement('span');
flecheDroite.textContent = "❯";
flecheDroite.style.cssText = "position:absolute; right:25px; top:50%; transform:translateY(-50%); color:#fbae41; font-size:45px; font-weight:bold; cursor:pointer; padding:15px; transition:0.2s;";

popup.appendChild(popupImg);
popup.appendChild(popupLegende);
popup.appendChild(boutonFermer);
popup.appendChild(flecheGauche);
popup.appendChild(flecheDroite);
document.body.appendChild(popup);

// 2. Récupération de toutes les images de la galerie
const images = Array.from(document.querySelectorAll('.galerie img'));
let indexActuel = 0;

function afficherImage(index) {
    if (index < 0) index = images.length - 1; // Revient à la dernière photo
    if (index >= images.length) index = 0;    // Revient à la première photo
    indexActuel = index;
    popupImg.src = images[indexActuel].src;
    popupLegende.textContent = images[indexActuel].getAttribute('alt') || "";
    popup.style.display = "flex";
}

// 3. Configuration des vignettes et légendes au survol
images.forEach((img, index) => {
    const desc = document.createElement('div');
    desc.className = 'legende-survol';
    desc.textContent = img.getAttribute('alt') || "";
    
    img.style.cursor = "pointer";
    img.addEventListener('click', () => afficherImage(index));
    img.parentNode.appendChild(desc);
});

// 4. Événements des flèches, du clic fond noir et du clavier
flecheGauche.addEventListener('click', (e) => {
    e.stopPropagation(); // Empêche de fermer le zoom quand on clique sur la flèche
    afficherImage(indexActuel - 1);
});

flecheDroite.addEventListener('click', (e) => {
    e.stopPropagation();
    afficherImage(indexActuel + 1);
});

popup.addEventListener('click', (e) => {
    if (e.target === popup || e.target === boutonFermer) {
        popup.style.display = "none";
    }
});

document.addEventListener('keydown', (e) => {
    if (popup.style.display === "flex") {
        if (e.key === "ArrowLeft") afficherImage(indexActuel - 1);
        if (e.key === "ArrowRight") afficherImage(indexActuel + 1);
        if (e.key === "Escape") popup.style.display = "none";
    }
});
