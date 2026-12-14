# Site d'exercices interactifs

Site statique, prévu pour GitHub Pages.

- `index.html` : accueil, une carte par matière (liste dans `matieres.js`).
- `matieres/epp-sante.html` : la série DiD. L'étudiant saisit le code de la formation, son pseudo, son nom et son prénom avant de commencer.
- `matieres/demo.html` : module démo (3 exercices), sans identification ni envoi.
- `etudiant.html` : espace étudiant, pour s'identifier une fois pour tous les modules.
- `enseignant.html` : connexion enseignant (active une fois Supabase branché).
- `tableau.html` : tableau à projeter. Pseudos seulement par défaut, noms visibles sur demande côté enseignant.
- `config.js` : URL et clé publique ("anon") Supabase. Vide = mode démonstration.

Ajouter une matière : déposer sa page HTML dans `matieres/` et ajouter une ligne dans `matieres.js` (titre, notions, exercices, duree, icone, statut `ouvert` / `demo` / `bientot`, categorie = texte de la pastille, page).

En tête du JSON des exercices de chaque page, deux champs donnent les titres :

```json
"module": "Évaluation des politiques publiques en santé",
"titre": "Doubles différences (DiD) : série d'exercices",
```

`module` est le grand titre affiché avec le picto (et le nom de l'onglet), `titre` le sous-titre. Si `module` manque, la page reprend l'ancien champ `sous_titre`.

Autres champs utiles :

- `"duree_minutes": 45` (en tête) : durée du chrono. À 0, les réponses enregistrées sont envoyées automatiquement.
- `"lien_cours": "https://..."` (en tête) : lien du bouton « Voir le cours ». Vide = bouton grisé.
- `"indice": "..."` (dans chaque exercice) : texte du bouton Indice. L'utiliser divise par deux les points de l'exercice.

Chaque question vaut 1 point (un exercice de classement compte pour 1 point).

Sauvegarde : pendant un module, les réponses enregistrées, les indices utilisés et l'heure de départ du chrono sont gardés dans le navigateur (localStorage, clé `td:<page>:<pseudo>`). Après un rechargement ou une déconnexion, l'étudiant retrouve tout et le chrono continue. La sauvegarde est effacée à l'envoi. Elle ne suit pas l'étudiant s'il change d'appareil.

## Supabase

1. Exécuter `supabase/schema.sql` une fois dans le SQL Editor.
2. Renseigner l'URL et la clé publique dans `config.js`.
3. Créer le compte enseignant dans Authentication > Users et désactiver les inscriptions publiques.

Les réponses partent dans la table `resultats`. Le tableau (`tableau.html?matiere=epp-sante`) lit les résultats du jour, se met à jour en direct et ne montre que les pseudos, sauf si l'enseignant choisit d'afficher les noms.
