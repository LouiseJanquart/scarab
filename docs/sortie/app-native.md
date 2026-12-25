# App iOS et Android (Capacitor)

Décision du 08/12/2026 : Mundus Minor sort sur l'App Store et Google Play en emballant
l'app Nuxt existante avec **Capacitor 8**. Aucune réécriture : les mêmes pages tournent
dans une coquille native (dossiers `ios/` et `android/`).

## Ce qui change dans l'app des stores

| Sujet | Choix |
| --- | --- |
| Pages | Générées en fichiers statiques (`npm run build:app`) et embarquées dans l'app, gravures comprises. Pas de service worker. |
| API | Appelée sur le site en ligne (`https://scarab-collection.netlify.app`). Le serveur autorise les origines de l'app (`server/middleware/cors.js`). Autre adresse : variable `NUXT_PUBLIC_API_BASE` au build. |
| Joueur | Toujours anonyme. Son identifiant est recopié dans le stockage natif (`@capacitor/preferences`), qu'iOS ne vide pas. |
| Boutique | Pas de prix en euros ni de bouton « bientôt disponible » dans l'app tant que StoreKit / Play Billing ne sont pas branchés (Apple et Google refusent l'app sinon). Le pollen reste. Le mode dev les réaffiche. |
| Vibrations | Moteur haptique natif (`@capacitor/haptics`) : iOS n'a pas `navigator.vibrate`. |
| Notifications | « Tes boosters sont arrivés », à 9 h (heure du téléphone) après l'arrivée des boosters du jour (minuit UTC). Programmées par le téléphone (`@capacitor/local-notifications`), sans serveur. Le joueur les active avec un bouton (sous le compte à rebours ou dans Stats) ; elles s'arrêtent après 3 jours sans ouvrir l'app. Absentes du site web. |
| Gyroscope | Même code que le web. Capacitor accorde la permission d'orientation sans fenêtre ; texte d'usage dans `Info.plist`. |
| Encoches | `env(safe-area-inset-*)` dans le CSS, app bord à bord sur Android 15+. |
| Orientation | Portrait seulement. iPhone seulement pour la 1re sortie (pas d'iPad : moins de captures à fournir). |
| Nom, identifiant | « Mundus Minor », `app.mundusminor` (définitif après la 1re publication). |
| Icône, lancement | Icône Élytre + MM ; écran de lancement noir avec le MM lumineux. Sources dans `assets/`, régénérées par `npm run app:assets`. |

## Lancer l'app sur le Mac

### Une seule fois

1. **Node 22 ou plus** : `node -v` dans le Terminal. Sinon : https://nodejs.org (version LTS).
2. **Xcode** depuis l'App Store (gratuit, long à télécharger). L'ouvrir une fois et accepter
   l'installation des composants, dont le simulateur iOS.
3. **Android Studio** depuis https://developer.android.com/studio. Au premier lancement,
   laisser l'assistant installer le SDK Android, puis créer un téléphone virtuel :
   *Device Manager* > *+* > un Pixel récent.

### À chaque fois

Dans le Terminal :

```bash
cd ~/Desktop/Projets/scarab
git pull
npm install
npm run app:ios       # construit l'app et ouvre Xcode
npm run app:android   # construit l'app et ouvre Android Studio
```

- **Xcode** : en haut, choisir un iPhone du simulateur, puis le bouton ▶.
- **Android Studio** : attendre la fin de « Gradle sync » (barre du bas), choisir le
  téléphone virtuel, puis ▶.

Après une modification du code : `npm run build:app`, puis ▶ à nouveau.

### Tester la notification

```bash
NUXT_PUBLIC_IS_DEV=true npm run app:ios   # ou app:android
```

Le bouton DEV apparaît dans l'app : *NOTIFICATION DANS 10 S*, accepter les notifications,
puis quitter l'app et attendre. Refaire `npm run build:app` sans la variable avant de publier.

### Sur ton propre téléphone (sans compte développeur)

- **iPhone** : le brancher au Mac. Dans Xcode, cliquer sur *App* (à gauche) > onglet
  *Signing & Capabilities* > *Team* : *Add an Account…* avec ton identifiant Apple
  (équipe « Personal Team », gratuite). Choisir ton iPhone en haut, puis ▶. Sur
  l'iPhone : *Réglages > Confidentialité et sécurité > Mode développeur* à activer, puis
  *Réglages > Général > VPN et gestion de l'appareil* pour faire confiance à ton compte.
  Avec l'équipe gratuite, l'app s'arrête au bout de 7 jours : relancer ▶.
- **Android** : *Paramètres > À propos > Numéro de build* tapé 7 fois, puis
  *Options pour les développeurs > Débogage USB*. Brancher, accepter sur le téléphone,
  le choisir dans Android Studio, puis ▶.

## Pour publier (plus tard)

- **Apple Developer Program** : 99 $ par an, à ton nom (https://developer.apple.com/programs/).
- **Google Play Console** : 25 $ une fois (https://play.google.com/console). Un compte
  personnel récent doit faire tester l'app par au moins 12 personnes pendant 14 jours
  (test fermé) avant la mise en production.
- À préparer : une page de politique de confidentialité (l'app ne garde qu'un identifiant
  anonyme), des captures d'écran, la description, la classification d'âge.
- Avant tout envoi : changer le numéro de version (Xcode : *Version* / *Build* ;
  Android : `versionCode` et `versionName` dans `android/app/build.gradle`).
