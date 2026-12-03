/* Composants A-Frame partagés par index.html (AR) et apercu.html (test sur ordinateur) */

/* Relance l'animation du modèle à chaque fois que la carte est détectée.
   Sans ça, l'animation démarre à l'ouverture de la page et on rate l'intro. */
AFRAME.registerComponent('rejouer-a-la-detection', {
  init: function () {
    const modele = this.el;
    const cible = modele.closest('[mindar-image-target]');
    this.rejouer = function () {
      const mixeur = modele.components['animation-mixer'];
      if (!mixeur || !mixeur.activeActions) return;
      mixeur.activeActions.forEach(function (action) { action.reset().play(); });
    };
    if (cible) cible.addEventListener('targetFound', this.rejouer);
    // Bouton "Rejouer" facultatif (utilisé dans apercu.html)
    const bouton = document.getElementById('rejouer');
    if (bouton) bouton.addEventListener('click', this.rejouer);
  }
});

/* Couleurs à plat, identiques à la carte imprimée : remplace les matériaux du .glb
   par des matériaux "sans éclairage". Retire l'attribut materiaux-plats du modèle
   si tu veux garder les ombres et lumières de Blender. */
AFRAME.registerComponent('materiaux-plats', {
  init: function () {
    this.el.addEventListener('model-loaded', function (e) {
      e.detail.model.traverse(function (objet) {
        if (!objet.isMesh) return;
        const ancien = objet.material;
        objet.material = new THREE.MeshBasicMaterial({
          color: ancien.color,
          map: ancien.map || null,
          transparent: ancien.transparent,
          opacity: ancien.opacity,
          side: THREE.DoubleSide
        });
        ancien.dispose();
      });
    });
  }
});
