# Site d'exercices interactifs

Site statique, prévu pour GitHub Pages.

- `index.html` : accueil, une carte par matière (liste dans `matieres.js`).
- `matieres/epp-sante.html` : la série DiD. L'étudiant saisit pseudo, nom et prénom avant de commencer.
- `enseignant.html` : connexion enseignant (active une fois Supabase branché).
- `tableau.html` : tableau à projeter. Pseudos seulement par défaut, noms visibles sur demande côté enseignant.
- `config.js` : URL et clé publique ("anon") Supabase. Vide = mode démonstration.

Ajouter une matière : déposer sa page HTML dans `matieres/` et ajouter une ligne dans `matieres.js`.
