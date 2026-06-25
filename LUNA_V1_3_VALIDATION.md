# Luna V1.3 - Validation memoire intelligente

## Statut

Version V1.3 validee cote code.

## Objectif

Transformer la memoire de Luna en systeme utile sur le long terme, distinct de l'historique.

## Fonctionnalites livrees

- Difference claire entre historique et memoire.
- Memoire court terme via messages recents de la conversation.
- Memoire long terme via souvenirs structures.
- Souvenirs avec titre, contenu, categorie, date, sensibilite, retention et projet lie.
- Detection de donnees sensibles avec double validation utilisateur.
- Recherche dans les souvenirs.
- Filtre par categorie.
- Modification d'un souvenir.
- Suppression immediate d'un souvenir.
- Blocage d'un sujet que Luna ne doit plus retenir.
- Memoire projet : les souvenirs peuvent etre lies a un projet.
- Transparence : l'utilisateur peut demander ce que Luna a retenu.
- Contexte memoire filtre avant envoi a l'IA.

## Categories de souvenirs

- Projet
- Objectif
- Preference
- Habitude
- Contrainte
- Decision
- Personnel

## Durees de conservation

- Temporaire
- Long terme
- Projet
- A confirmer

## Tests de validation

1. Creation d'un souvenir
   - Envoyer : `Mon objectif important est de finir Luna.`
   - Resultat attendu : un souvenir apparait dans l'ecran Memoire.

2. Donnee sensible
   - Envoyer une information contenant `mot de passe` ou `email`.
   - Resultat attendu : Luna demande deux validations avant d'enregistrer.

3. Modification
   - Cliquer `Modifier` sur un souvenir.
   - Resultat attendu : le titre et le contenu changent.

4. Suppression
   - Cliquer `Oublier`.
   - Resultat attendu : le souvenir disparait et n'est plus utilise.

5. Transparence
   - Envoyer : `Qu'est-ce que tu as retenu ?`
   - Resultat attendu : Luna explique les souvenirs stockes.

6. Projet
   - Lier une conversation a un projet puis creer un souvenir.
   - Resultat attendu : le souvenir garde le projet lie.

## Decision V1.3

La V1.3 est terminee lorsque ces tests sont valides dans l'application.
