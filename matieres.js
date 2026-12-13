/* Liste des matières affichées sur l'accueil. Pour en ajouter une : déposez sa page dans le dossier matieres/ et ajoutez une ligne ici.
   icone : sante, graphique, balance, livre, calcul ou globe.
   statut : ouvert, demo ou bientot (carte grisée, sans bouton).
   categorie : texte de la pastille (remplace « Ouvert »). */
window.MATIERES = [
  { titre: "Évaluation des politiques publiques en santé", notions: "Doubles différences (DiD), tendances parallèles, anticipation, contrôle synthétique", exercices: 8, duree: "45 min", icone: "sante", statut: "ouvert", categorie: "Inférence causale", page: "matieres/epp-sante.html" },
  { titre: "Module démo", notions: "3 exercices de doubles différences pour découvrir le fonctionnement", exercices: 3, duree: "10 min", icone: "graphique", statut: "demo", page: "matieres/demo.html" },
  { titre: "Micro-économie de la santé", notions: "", exercices: 0, icone: "balance", statut: "bientot", page: "" }
];
