# LUMEN

## Fonctionnalités attendues

### A. Navigation et structure

L’application comporte trois pages :

- **Accueil (`/`)**
	- Présenter LUMEN et le profil actif.
	- Afficher le nombre de réservations initiales du profil actif.
	- Afficher le nombre d’ateliers ajoutés à sa sélection locale.
- **Ateliers (`/ateliers`)**
	- Afficher les huit ateliers sous forme de cartes.
	- Chaque carte présente au minimum le titre, la catégorie, la durée, les places restantes, la description et une illustration.
- **Mes réservations (`/reservations`)**
	- Afficher les réservations initiales du profil actif.
	- Croiser les collections `reservations` et `ateliers`.
	- Prévoir un état vide pertinent.

### B. État partagé et communication React

- Proposer un sélecteur de profil commun aux trois pages.
- Conserver le profil actif dans un état unique chez l’ancêtre commun, par exemple `App`.
- Transmettre les données et la valeur sélectionnée via les props.
- Faire remonter les intentions utilisateur via des callbacks.
- Conserver la sélection pendant la navigation entre les pages.

### C. Catalogue interactif

- Ajouter une recherche par titre et un filtre par catégorie fonctionnant ensemble.
- Fournir une action **Réinitialiser**.
- Afficher le nombre d’ateliers visibles et leur durée cumulée en minutes.
- En l’absence de résultat, afficher un message et mettre les indicateurs à zéro.
- Ajouter à chaque carte un bouton :
	- **Ajouter à ma sélection** ;
	- **Retirer de ma sélection**.
- Conserver la sélection localement dans React, indépendamment pour chaque profil, sans modifier les réservations initiales.
- Le bouton doit refléter l’état actuel de l’atelier.

### D. Récupération des données

- Charger les trois collections avec `fetch` et `useEffect`.
- Gérer les états suivants :
	- **Chargement** ;
	- **Erreur API** ;
	- **Liste vide**.
- Vérifier le statut HTTP avant de lire la réponse.
- Effectuer uniquement des requêtes `GET`.
- Ne pas utiliser de requêtes `POST`, `PATCH` ou `DELETE`.
- Ne pas manipuler directement le DOM pour gérer les interactions.