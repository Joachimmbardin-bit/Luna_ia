# Luna V1.2 - Validation IA reelle et recherche web

## Statut

Version V1.2 validee cote code.

## Architecture livree

- Frontend : `luna.html`, `luna.css`, `script.js`
- Backend : `server.js`
- Routes : `routes/api.js`
- Services : `services/openaiService.js`, `services/http.js`, `services/staticFiles.js`
- Configuration : `config/env.js`, `.env.example`
- Securite locale : `.gitignore` protege `.env`

## Fonctionnalites validees

- Chat connecte au backend.
- Backend connecte a l'API IA via variable d'environnement.
- Cle API non exposee dans le frontend.
- Contexte conversationnel envoye au backend.
- Recherche web disponible via `/api/search`.
- Sources web affichees dans le frontend quand elles sont renvoyees.
- Logo connecte aux etats `thinking`, `searching`, `responding`.
- Erreurs serveur, IA et timeout affichees clairement.

## Tests de fin de version

1. Question simple
   - Envoyer : `Explique-moi ce que tu peux faire.`
   - Resultat attendu : reponse dynamique de Luna.

2. Conversation longue
   - Envoyer plusieurs messages sur le meme sujet.
   - Resultat attendu : Luna tient compte des messages precedents.

3. Question recente
   - Activer Recherche Web.
   - Envoyer une question necessitant une information recente.
   - Resultat attendu : etat `searching`, reponse, sources si disponibles.

4. Perte serveur
   - Fermer le serveur.
   - Envoyer un message.
   - Resultat attendu : message clair indiquant que le serveur est introuvable.

5. Conversations successives
   - Ouvrir plusieurs conversations.
   - Resultat attendu : application stable, historique conserve.

## Decision V1.2

La V1.2 est consideree terminee lorsque ces tests sont valides en usage reel avec une cle API active.
