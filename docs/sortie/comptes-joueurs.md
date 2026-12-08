# Comptes joueurs (mis de côté)

**Décision du 08/12 (Louis)** : pas de comptes joueurs pour la première sortie, 100 % gratuite.
On les ajoute **avant d'activer les achats intégrés** : on ne peut pas faire perdre à quelqu'un ce qu'il a payé.

Aujourd'hui, le joueur est anonyme : un identifiant créé au premier lancement et gardé dans le téléphone
(localStorage, en-tête `x-player-id`). Limite connue : si on supprime l'app, change de téléphone ou passe
du web à l'app, on repart de zéro.

## Plan prévu (à reprendre plus tard)

1. **Le compte s'accroche au joueur existant** (`players.id`). On se connecte, l'identité Apple ou Google est
   rattachée au joueur du téléphone : collection, stats, pollen et achats (tables `wallet` et `purchases`)
   suivent sans rien copier.
2. **Connexion Apple + Google seulement**, sans mot de passe ni e-mail. Apple est obligatoire sur iPhone dès
   qu'on propose Google. Le serveur vérifie le jeton d'identité (clés publiques Apple/Google) et donne son
   propre jeton de session.
3. **Changement d'appareil** : si l'appareil avait déjà un joueur anonyme, on fusionne collections et pollen
   dans le compte, puis on supprime le joueur anonyme.
4. **Sécurité** : un joueur rattaché à un compte n'est plus accessible avec le seul `x-player-id`.
5. **Écran Compte** (dans Stats) : se connecter, se déconnecter, supprimer son compte (exigé par l'App Store
   et Google Play ; efface tout et révoque l'accès Apple).
6. **RGPD** : on ne garde que l'identifiant Apple/Google, ni e-mail ni nom. Page de confidentialité à ajouter.
7. **Mode dev** : connexion simulée pour tester sans les clés.

## Ce qu'il faudra à ce moment-là

- Compte développeur Apple (clé « Sign in with Apple »).
- Identifiant OAuth Google (gratuit, Google Cloud).
- Plugins Capacitor de connexion native (l'app sera native via Capacitor).
