// 1. Création de la fenêtre de zoom (Lightbox)
const popup = document.createElement('div');
popup.style.cssText = "display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.92); z-index:9999; flex-direction:column; justify-content:center; align-items:center; user-select:none;";

const popupImg = document.createElement('img');
popupImg.style.cssText = "max-width:80%; max-height:78%; border-radius:8px; border: 1px solid #7A4801; box-shadow:0 0 25px rgba(0,0,0,0.9); object-fit:contain;";

// Légende sous la photo zoomée
const popupLegende = document.createElement('div');
popupLegende.style.cssText = "color:#E1C9A8; font-size:30px; margin-top:15px; text-align:center;";

// Style commun des boutons ronds dorés (assorti à ta barre de navigation)
const styleBoutonRond = "position:absolute; display:flex; align-items:center; justify-content:center; width:55px; height:55px; border-radius:50%; background:linear-gradient(135deg, #a86b18, #613903); border:2px solid #fbae41; color:white; font-size:24px; font-weight:bold; box-shadow:0 0 12px rgba(214, 205, 156, 0.6); cursor:pointer; transition:all 0.25s ease;";

// Fonction pour l'effet lumineux au survol de la souris
function ajouterEffetSurvol(bouton, estFleche) {
    bouton.addEventListener('mouseenter', () => {
        bouton.style.background = "linear-gradient(135deg, #c58224, #7a4801)";
        bouton.style.boxShadow = "0 0 18px #fbae41";
        bouton.style.transform = estFleche ? "translateY(-50%) scale(1.1)" : "scale(1.1)";
    });
    bouton.addEventListener('mouseleave', () => {
        bouton.style.background = "linear-gradient(135deg, #a86b18, #613903)";
        bouton.style.boxShadow = "0 0 12px rgba(214, 205, 156, 0.6)";
        bouton.style.transform = estFleche ? "translateY(-50%) scale(1)" : "scale(1)";
    });
}

// Bouton Fermer (✕) en haut à droite
const boutonFermer = document.createElement('span');
boutonFermer.textContent = "✕";
boutonFermer.style.cssText = styleBoutonRond + "top:25px; right:30px; width:48px; height:48px; font-size:20px;";
ajouterEffetSurvol(boutonFermer, false);

// Flèche Précédente (❮) à gauche
const flecheGauche = document.createElement('span');
flecheGauche.textContent = "❮";
flecheGauche.style.cssText = styleBoutonRond + "left:30px; top:50%; transform:translateY(-50%);";
ajouterEffetSurvol(flecheGauche, true);

// Flèche Suivante (❯) à droite
const flecheDroite = document.createElement('span');
flecheDroite.textContent = "❯";
flecheDroite.style.cssText = styleBoutonRond + "right:30px; top:50%; transform:translateY(-50%);";
ajouterEffetSurvol(flecheDroite, true);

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
    if (index < 0) index = images.length - 1;
    if (index >= images.length) index = 0;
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
    e.stopPropagation();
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
