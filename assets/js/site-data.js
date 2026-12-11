/* =====================================================================
   LHH — DONNÉES MODIFIABLES DU SITE
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour :
     1. les liens des réseaux sociaux et le courriel du laboratoire ;
     2. la liste des chercheurs associés.
   Aucune autre modification de index.html n'est nécessaire.
   ===================================================================== */

window.LHH_SOCIAL = {
  // Lien de la chaîne YouTube (ex. "https://www.youtube.com/@NomDeLaChaine").
  // Laissé vide = les boutons YouTube restent cachés.
  youtube: "https://www.youtube.com/@LHH.UEH_CHCL",

  // (Optionnel) Identifiant d'UNE vidéo à mettre en avant dans la section Médias.
  // C'est la partie après "v=" dans l'adresse : youtube.com/watch?v=XXXXXXXXXXX
  youtubeFeaturedVideo: "",

  linkedin: "https://www.linkedin.com/company/112281719/",
  facebook: "https://www.facebook.com/profile.php?id=61579491693611",
  email: "lhh.chcl@ueh.edu.ht"
};

/* ---------------------------------------------------------------------
   CHERCHEURS ASSOCIÉS
   Copiez le modèle ci-dessous pour chaque personne (une accolade { } par
   personne, séparées par des virgules). Les champs vides sont ignorés.
   Photo : déposez l'image dans assets/team/ (carrée, ~400×400 px).
   Sans photo, les initiales s'affichent automatiquement.
   --------------------------------------------------------------------- */
window.LHH_ASSOCIATES = [
  /* MODÈLE — supprimez la ligne de début et la ligne de fin de ce commentaire pour l'activer
  {
    name: "Prénom Nom",
    title: { fr: "Professeur agrégé", en: "Associate Professor", ht: "Pwofesè agrege" },
    affiliation: "Université, Pays",
    focus: {
      fr: "Hydrologie, modélisation des crues",
      en: "Hydrology, flood modeling",
      ht: "Idwoloji, modelizasyon inondasyon"
    },
    photo: "assets/team/prenom-nom.jpg",
    links: {
      linkedin: "https://www.linkedin.com/in/...",
      scholar: "https://scholar.google.com/citations?user=...",
      website: "https://...",
      email: "prenom.nom@exemple.org"
    }
  },
  */
];
