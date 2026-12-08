# Mundus Minor : sortie sur l'App Store et Google Play, boutique

Cadrage du 08/12/2026. La boutique décidée ici est dans l'app (achats simulés en attendant les stores).

> **Décision de Louis (08/12/2026, version finale)** : une seule monnaie, le **pollen**, qu'on gagne en détruisant ses doubles et qu'on **ne vend jamais**, nulle part. Il achète des cartes manquantes et des boosters partout, Belgique comprise (pas de mise, donc pas de jeu de hasard).
> En euros : **cartes individuelles partout** (en touchant une case vide de la Collection), **boosters seulement hors Belgique**, proposés quand les 5 boosters gratuits du jour sont ouverts, avec les probabilités affichées avant l'achat.
> Les boosters en euros restent **coupés par un interrupteur** (`PAID_BOOSTERS`) jusqu'à l'avis d'un avocat. Une carte ne s'achète que si la case est vide et on ne détruit que les doubles : une carte payée ne devient jamais du pollen.
> Point à soumettre à l'avocat : les doubles issus de boosters payés hors Belgique deviennent du pollen ; si le joueur passe ensuite sur un compte belge, ce pollen peut acheter un booster.
> Pistes écartées le même jour : monnaie achetable (même seulement hors Belgique), deux monnaies séparées (trop compliqué, problème du changement de pays).

Ce que veut Louis : publier l'app sur les deux stores, jeu gratuit, avec une boutique pour acheter plus de boosters et débloquer les saisons passées.

Ce document n'est pas un avis juridique ni fiscal. Les points marqués « à confirmer » sont à faire valider par un comptable ou un guichet d'entreprise avant la première vente.

---

## 1. Le point bloquant : acheter des boosters, c'est interdit en Belgique

Un booster payant au contenu aléatoire est une **loot box**. En Belgique, la Commission des jeux de hasard considère depuis avril 2018 que les loot boxes payantes sont des **jeux de hasard** au sens de la loi du 7 mai 1999, dès qu'il y a quatre éléments : un jeu, une mise (de l'argent réel ou une monnaie virtuelle achetée), un gain ou une perte possible, et du hasard. Il n'existe pas de licence pour ça : c'est simplement interdit.

- Sanctions prévues par la loi : pénales (amendes et prison), pas seulement administratives.
- En pratique, la Commission a très peu fait respecter cette position (une étude de 2023 trouvait encore des loot boxes payantes dans 82 % des 100 jeux iPhone les plus rentables en Belgique). Mais Louis est **belge, publie depuis la Belgique, sous son nom** : c'est exactement le profil le plus exposé, et il n'a pas les juristes d'EA.
- Le 16/01/2025, le tribunal de l'entreprise d'Antwerpen (affaire LS c. Apple) a relevé que des loot boxes vendues sur l'App Store belge violaient la loi sur les jeux de hasard, et a posé des questions à la Cour de justice de l'UE sur la responsabilité d'Apple. Les stores ont donc une raison de plus d'être stricts.
- Acheter une monnaie virtuelle (des « pièces ») puis l'échanger contre un booster aléatoire **ne contourne pas** la règle : la monnaie achetée compte comme une mise.
- Un booster **gratuit** (gagné en jouant, offert chaque jour) n'est **pas** un jeu de hasard : il n'y a pas de mise. Le jeu actuel (boosters gratuits) est donc conforme.

À l'échelle de l'UE, le **Digital Fairness Act** proposé par la Commission européenne le 11/11/2026 (pas encore voté) prévoit : afficher la probabilité de chaque objet des systèmes à récompense aléatoire payants, pouvoir les désactiver, les désactiver par défaut pour les mineurs, afficher le prix réel en euros des monnaies virtuelles, interdire le « pay-to-win » pour les enfants. Autant concevoir la boutique pour être déjà dans les clous.

Règles des stores (en plus de la loi) : Apple (règle 3.1.1) et Google Play exigent d'**afficher les probabilités avant l'achat** de tout objet aléatoire payant. Apple demande aussi, dans son questionnaire de classification d'âge (refondu en 2025 : 4+, 9+, 13+, 16+, 18+), si l'app contient des loot boxes.

**Conséquence** : « acheter plus de boosters » tel quel n'est pas possible. On garde la sensation d'ouvrir un booster, mais l'argent n'achète jamais du hasard.

## 2. Modèles de boutique conformes

| Ce qu'on vend | Conforme en Belgique ? | Commentaire |
|---|---|---|
| Boosters payants (ou pièces pour boosters) | **Non** | Loot box. Exclu. |
| Boosters gratuits gagnés en jouant (1 toutes les X heures, quêtes, série de jours) | Oui | C'est le cœur du jeu, gratuit. |
| **Saison passée en coffret complet** (les 100 cartes d'un coup, contenu affiché) | Oui | Contenu connu à l'avance, pas de hasard. Répond à « débloquer les saisons passées ». |
| **Carte au choix** (acheter une espèce précise qui manque) | Oui | Contenu connu. Prix par rareté. |
| **Cosmétiques** (finitions holo, dos de carte, thèmes d'album, cadres) | Oui | Aucun impact sur le hasard. |
| Abonnement « Cabinet » (ex. carte au choix chaque semaine + cosmétiques) | Oui si l'abonnement ne donne **pas** de boosters aléatoires en plus | Revenu régulier, mais à doser : peu de joueurs au début. |
| Accélérer le minuteur des boosters gratuits contre de l'argent | **Non (zone rouge)** | Payer pour obtenir un booster aléatoire plus tôt revient à acheter le booster. |
| Débloquer l'accès à une saison passée puis en ouvrir les boosters gratuitement | Zone grise | Paiement qui donne accès à du hasard. À éviter : préférer le coffret complet. |
| Boosters payants partout sauf en Belgique, cartes directes en Belgique | Possible, avec réserves | Voir section 2 bis. |

Mécanique gratuite qui rend le modèle agréable : les **doublons** se transforment en une ressource (ex. « pollen ») qui sert à fabriquer une carte choisie. Cette ressource ne doit **jamais** être vendue, sinon on recrée une loot box.

**Recommandation** : boosters uniquement gratuits + boutique à contenu connu, en trois rayons :

1. **Saisons passées** : coffret complet de la saison (ex. 4,99 €), ou demi-coffret.
2. **Cartes au choix** : une espèce précise, prix selon la rareté (ex. 0,99 € à 2,99 €).
3. **Cosmétiques** : finitions et dos de carte.

L'abonnement peut venir plus tard, une fois qu'il y a des joueurs. Les prix sont des exemples, à fixer avec les paliers des stores.

## 2 bis. Piste de Louis : un système à part pour la Belgique

Idée : boosters payants dans les autres pays, et en Belgique seulement l'achat direct de cartes (plus cher).

- **Techniquement, c'est faisable.** L'app peut lire le pays du compte store du joueur (StoreKit donne le pays du « storefront », Google Play Billing aussi) et n'afficher que les produits autorisés. On peut même ne déclarer les produits « booster » que dans certains pays dans les consoles.
- **D'autres l'ont fait.** EA a retiré l'achat de packs FIFA Ultimate Team en Belgique en 2019 ; Blizzard a désactivé les coffres payants d'Overwatch et Heroes of the Storm en Belgique ; Diablo Immortal n'est pas sorti en Belgique ni aux Pays-Bas. Aux Pays-Bas, le Conseil d'État a jugé en 2022 que les packs FIFA n'étaient pas des jeux de hasard, donc les règles varient d'un pays à l'autre.
- **La vente directe de cartes en Belgique est conforme**, même chère : le contenu est connu. Attention seulement à ne pas tromper sur la valeur (prix en euros clair, pas de faux rabais).
- **Les réserves :**
  1. Louis reste un **opérateur établi en Belgique**. Que la loi belge sur les jeux de hasard s'applique ou non à des loot boxes vendues depuis la Belgique à des joueurs étrangers n'est pas tranché. **À vérifier avec un avocat** avant d'activer des boosters payants nulle part.
  2. Le pays du store n'est pas le pays de résidence : un joueur vivant en Belgique avec un compte store français verrait les boosters. Les gros éditeurs acceptent ce risque, mais il existe.
  3. Chaque pays a ses propres règles (Pays-Bas, Royaume-Uni, Corée, Chine, Brésil…), et le Digital Fairness Act européen va imposer l'affichage des probabilités, la désactivation possible et le blocage pour les mineurs. Deux économies de jeu, c'est aussi deux fois plus à équilibrer et à maintenir.
- **Recommandation** : sortir avec **la même boutique partout** (cartes au choix, coffrets de saisons, cosmétiques), qui marche en Belgique. Garder les boosters payants hors Belgique comme **option pour plus tard**, une fois l'avis d'un avocat obtenu et le jeu lancé. Le code peut prévoir dès le départ une boutique par pays pour que ce soit simple à activer.

## 2 ter. Et une monnaie achetée qui sert à tout, boosters compris ?

Non, ça ne contourne pas l'interdiction. Le rapport de la Commission des jeux de hasard de 2018 compte comme « mise » l'argent réel **et la monnaie virtuelle achetée avec de l'argent réel**. Si une pièce achetée peut finir dans un booster aléatoire, ce booster est une loot box payante, même si la même monnaie sert aussi à autre chose. Le Digital Fairness Act européen vise justement ce montage (afficher la valeur en euros des monnaies virtuelles).

Une seule monnaie qu'on peut **à la fois gagner et acheter** pose le même problème : les pièces sont interchangeables, on ne peut pas prouver qu'un booster a été payé uniquement avec des pièces gagnées.

Ce qui marche : **deux monnaies séparées.**

- Une monnaie **gagnée seulement** (ex. pollen : doublons, quêtes, connexion quotidienne), jamais vendue, qui peut acheter des boosters. Conforme : pas de mise.
- Une monnaie **achetée** (ex. ambre), qui n'achète **que du contenu connu** : cartes au choix, coffrets, cosmétiques. Jamais de booster, et pas de conversion possible vers le pollen.

Plus simple encore : pas de monnaie achetée du tout, des prix directement en euros pour chaque article. Moins de travail, plus transparent, et rien à prouver.

## 3. Ce que Louis doit mettre en place, légalement (Belgique)

Vendre dans une app, même quelques euros, c'est une activité commerciale régulière : il faut un cadre.

### 3.1 Statut

- **Indépendant à titre complémentaire** (personne physique) : le plus simple pour démarrer si Louis a déjà une activité principale (emploi au moins à mi-temps, ou statut d'étudiant-indépendant s'il est étudiant). Si ce n'est pas le cas, ce serait un indépendant à titre principal (cotisations plus lourdes).
- **Société (SRL)** : seulement si les revenus deviennent sérieux. Pas utile au départ.
- « Revenus divers occasionnels » sans statut : à éviter. Une app publiée avec une boutique est une activité répétée et organisée, donc professionnelle.

### 3.1 bis Et avec Smart ?

Smart (coopérative) sert surtout à facturer des **prestations** à des clients (missions, cachets, droits d'auteur) : Smart signe avec le client et paie Louis en salaire, contre environ 6,5 % du chiffre d'affaires et 30 € de part par an. Pour une app, ça coince :

- Apple et Google paient **le titulaire du compte développeur**. Si le compte est au nom de Louis, l'argent est à Louis, pas à Smart. Pour que ça passe par Smart, il faudrait un compte développeur au nom de Smart (compte organisation, numéro D-U-N-S, contrats Apple et Google signés par Smart), ce que la coopérative n'a probablement pas prévu.
- Ce sont des ventes continues de contenu numérique à des milliers d'acheteurs via une plateforme, pas une prestation pour un client. Ce n'est pas le cadre habituel de Smart.
- Ce qui pourrait passer par Smart : des **missions** liées au jeu (illustrations commandées par quelqu'un, prestations pour un éditeur qui publierait le jeu à sa place).

Conclusion : **probablement pas pour les revenus des stores**, mais non confirmé. Une question à poser à Smart (coop@smart.coop) : « Puis-je publier une app sur l'App Store et Google Play avec un compte développeur au nom de Smart et encaisser les ventes d'achats intégrés via mon Activité ? » Si c'est non, l'indépendant complémentaire reste la voie simple.

### 3.2 Démarches

1. **Ouvrir un compte bancaire dédié** (pas obligatoire en personne physique, mais fortement conseillé).
2. **S'inscrire à la Banque-Carrefour des Entreprises (BCE)** via un **guichet d'entreprise** agréé (payant, environ une centaine d'euros) : on obtient un **numéro d'entreprise**. Code d'activité NACE à choisir (édition de jeux électroniques).
3. **Faire activer le numéro de TVA** (le guichet peut le faire en même temps).
4. **S'affilier à une caisse d'assurances sociales** (Xerius, Partena, Acerta, Liantis, UCM…). En complémentaire en 2026 : pas de cotisation si le revenu net imposable reste sous 1 922,16 € par an (sur demande), sinon environ 20,5 % du revenu, avec un minimum d'environ 98,51 € par trimestre.
5. Prévenir son employeur si le contrat le demande (clause d'exclusivité).

### 3.3 TVA

- Bonne nouvelle : **ce n'est pas Louis qui vend au joueur**. Apple et Google sont considérés comme le vendeur du contenu au consommateur (confirmé par la Cour de justice de l'UE en 2025) : ce sont eux qui facturent et reversent la TVA belge et européenne sur chaque achat.
- Louis, lui, fournit un service à Apple (Apple Distribution International, Irlande) et à Google (entité irlandaise) : c'est du B2B intra-UE, en **autoliquidation** (pas de TVA belge facturée par Louis).
- **Régime de la franchise des petites entreprises** (art. 56bis) : seuil de 25 000 € de chiffre d'affaires par an en 2026, 26 000 € en 2027 (puis +1 000 € par an jusqu'à 30 000 € en 2031). Depuis 2025, dès que le seuil est dépassé, la franchise s'arrête immédiatement.
- À confirmer avec un comptable : même en franchise, les services rendus à une entreprise d'un autre pays de l'UE demandent un numéro de TVA actif et un **relevé intracommunautaire** ; et la façon dont ces recettes comptent (ou pas) dans le seuil de franchise.

### 3.4 Impôts

- Les versements d'Apple et de Google sont des **revenus professionnels** (bénéfices ou profits d'indépendant), à déclarer chaque année dans la déclaration à l'impôt des personnes physiques. On déduit les frais réels (compte développeur Apple, Google, outils, matériel en partie).
- Tenir une comptabilité simple : rapports de paiement mensuels des stores, factures des frais.
- Conseil : un comptable ou une plateforme comptable pour indépendants complémentaires, au moins la première année.

### 3.5 Protection du consommateur

- Vente, remboursements et droit de rétractation : gérés par **Apple et Google**, vendeurs de l'achat intégré. Louis n'a pas de remboursement à traiter lui-même (sauf s'il vend un jour en dehors des stores, sur un site).
- À fournir quand même : **conditions d'utilisation** (ce qu'on achète : une licence d'utilisation dans le jeu, pas un bien ; ce qui se passe si le jeu s'arrête), **mentions légales** sur le site (nom, adresse, numéro d'entreprise, e-mail), et une page boutique claire : contenu exact de chaque achat, prix en euros, pas de pression (compte à rebours trompeur, etc.).
- Statut de « professionnel » dans l'UE (Digital Services Act) : les deux stores demandent de se déclarer **« trader »** pour vendre, et affichent alors publiquement **nom, adresse, téléphone et e-mail** sur la fiche de l'app. Pour ne pas exposer son adresse perso : une adresse de domiciliation d'entreprise (service payant) ou une adresse professionnelle.

### 3.6 RGPD et données

- **Politique de confidentialité** obligatoire (URL demandée par les deux stores) : quelles données (identifiant de joueur, e-mail de connexion, collection, achats), pourquoi, combien de temps, où (Neon, Europe, Francfort), droits du joueur, contact.
- **Fiches de confidentialité** à remplir : « Privacy Nutrition Label » chez Apple, « Sécurité des données » chez Google.
- Pas de publicité, pas de pistage : pas besoin de la fenêtre de consentement de suivi d'Apple (ATT). À garder comme ça.
- **Suppression du compte depuis l'app** : obligatoire chez Apple et Google dès qu'on crée des comptes.
- Âge : en Belgique, un enfant peut consentir seul au traitement de ses données à partir de 13 ans. Viser une classification 13+ ou ne pas cibler les enfants dans la fiche, et ne rien collecter d'inutile.

### 3.7 Nom et marque

Avant la sortie : vérifier puis déposer **Mundus Minor** (Benelux via l'OBPI, ou UE via l'EUIPO, classes 9 et 28 au minimum) et réserver les domaines (mundusminor.com / .app). Déjà noté dans la fiche.

## 4. Passer de la PWA aux stores

L'app est une SPA Nuxt (rendu serveur désactivé) : c'est le cas idéal pour **Capacitor** (Ionic), qui emballe le site dans une vraie app iOS et Android et donne accès aux fonctions natives.

- On génère le site statique et on l'**embarque dans l'app** (pas une simple fenêtre vers netlify.app, qu'Apple refuse souvent au titre de la règle 4.2 « fonctionnalité minimale »).
- L'API reste sur Netlify (fonctions) et Neon : l'app l'appelle par son adresse complète.
- Natif à ajouter pour que ça « fasse app » : retours haptiques à l'ouverture, **gyroscope** (sur iOS il faut demander l'autorisation), notifications « ton booster gratuit est prêt », écran de lancement et icônes, mode hors ligne pour la collection.
- Il faut un Mac avec Xcode pour la version iOS : le MacBook Air de Louis suffit.
- Alternatives écartées : TWA (Android seulement), réécriture en React Native ou Flutter (trop coûteux pour rien).

## 5. Achats intégrés : les règles techniques

- **Obligatoire** : tout contenu numérique vendu dans l'app passe par l'achat intégré du store (StoreKit chez Apple, Google Play Billing chez Google). Pas de Stripe dans l'app pour ça.
- Commissions (UE, petit développeur) :
  - **Apple** : 15 % avec le Small Business Program (moins d'un million de dollars par an). Nouvelles conditions UE depuis le 01/10/2026 : 26 % au tarif normal, 15 % pour les petits développeurs.
  - **Google** : depuis le 30/06/2026 dans l'EEE, 10 % de frais de service sur le premier million de dollars, plus 5 % de frais de facturation si on utilise Google Play Billing, soit environ 15 %.
  - Sur 4,99 €, après TVA belge (21 %, retenue par le store) et 15 % de commission, il reste environ 3,50 € à Louis, avant impôts.
- Côté code : un service comme **RevenueCat** (gratuit jusqu'à un certain revenu) ou le plugin Capacitor d'achats, et surtout une **validation côté serveur** : l'API vérifie le reçu auprès d'Apple / Google, puis inscrit l'achat dans Neon. Le joueur doit pouvoir **restaurer** ses achats sur un nouveau téléphone.
- Les produits (coffrets, cartes, cosmétiques) se déclarent dans App Store Connect et la Play Console, avec des paliers de prix imposés.

## 6. Comptes joueurs

Aujourd'hui le joueur est anonyme par navigateur. Avec des achats, ce n'est plus possible : un achat doit survivre à un changement de téléphone.

- **Garder le démarrage anonyme** (on joue tout de suite), et proposer de **relier un compte** dès qu'on veut sauvegarder ou acheter.
- Connexion : **Se connecter avec Apple** et **Google**. Apple impose de proposer « Se connecter avec Apple » (ou un équivalent respectueux de la vie privée) dès qu'on propose Google.
- La collection anonyme est fusionnée dans le compte à la connexion.
- **Supprimer son compte** depuis l'app (obligatoire).
- Outil possible : Neon Auth (déjà chez Neon) ou une solution dédiée. À choisir au moment du code.

## 7. Comptes développeur

| | Apple Developer Program | Google Play Console |
|---|---|---|
| Prix | 99 $ par an | 25 $ une fois |
| Compte personnel | Oui, le vendeur affiché est le nom de Louis | Oui |
| Compte organisation | Demande un numéro D-U-N-S (gratuit) et une entité juridique | Idem (D-U-N-S) |
| Particularité | Vérification d'identité ; contrat « Paid Apps » + infos bancaires et fiscales pour vendre | Vérification d'identité ; un **compte personnel récent doit faire un test fermé avec au moins 12 testeurs pendant 14 jours** avant de publier |
| Statut UE « trader » | Obligatoire pour vendre, coordonnées publiques | Idem |
| Tests | TestFlight | Tests fermés / internes |

Conseil : un compte personnel suffit pour démarrer (indépendant en personne physique). Passer en organisation seulement si une société est créée.

## 8. Grandes étapes

1. **Décisions** (maintenant) : modèle de boutique (section 2), statut (section 3).
2. **Démarches de Louis** : BCE et TVA via guichet, caisse sociale, compte bancaire, marque et domaines, comptes Apple et Google, adresse de domiciliation si besoin.
3. **Économie du jeu sans argent** : minuteur des boosters gratuits, quêtes, doublons transformés en pollen, fabrication de carte. Vérifier que le jeu est agréable sans rien payer.
4. **Comptes joueurs** : connexion Apple et Google, fusion de la collection anonyme, suppression du compte.
5. **Emballage Capacitor** : builds iOS et Android, haptique, gyroscope, notifications, icônes, écran de lancement.
6. **Boutique** : produits dans les deux consoles, achats intégrés, validation serveur, restauration, page boutique.
7. **Textes légaux** : politique de confidentialité, conditions d'utilisation, mentions légales, fiches de confidentialité des stores.
8. **Tests** : TestFlight, test fermé Google (12 testeurs, 14 jours : à lancer tôt, c'est le plus long).
9. **Fiches store** : captures, description, classification d'âge (questionnaire Apple, IARC chez Google), puis soumission.

Les étapes 3 à 6 sont du code, à faire une par une dans l'onglet Code, après feu vert.

## 9. Décisions à prendre par Louis

- [x] Modèle de boutique : pollen gagné seulement ; euros pour des cartes partout et des boosters hors Belgique (décision du 08/12, voir en tête).
- [ ] Statut : indépendant complémentaire (si activité principale ailleurs), ou Smart si la coopérative confirme que c'est possible.
- [ ] Avis d'un avocat sur la vente de boosters payants hors Belgique par un opérateur belge, avant de les activer.
- [ ] Compte développeur personnel ou organisation.

## Sources

- Commission des jeux de hasard, position 2018, et suivi : [Promise Legal, lois loot boxes par pays](https://blog.promise.legal/loot-box-laws-by-jurisdiction-indie-game-studios/), [Xiao et al., PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12583229)
- Affaire LS c. Apple, Antwerpen 16/01/2025 : [jugement (Juportal)](https://juportal.just.fgov.be/JUPORTAwork/ECLI:BE:ORANT:2025:JUG.20250116.1_NL.pdf), [iGaming Business](https://igamingbusiness.com/esports/belgium-seeks-eu-clarification-on-apples-liability-for-hosting-illegal-loot-boxes/), [Taylor Wessing](https://www.taylorwessing.com/en/insights-and-events/insights/2025/03/an-iphone-a-gambling-problem-and-the-loot-box-debate)
- Digital Fairness Act : [Pinsent Masons](https://www.pinsentmasons.com/out-law/analysis/digital-fairness-act-proposal-puts-video-game-monetisation-models-in-focus)
- Probabilités : [App Review Guidelines Apple](https://developer.apple.com/app-store/review/guidelines/), [Google Play, paiements](https://support.google.com/googleplay/android-developer/answer/9858738)
- Classification d'âge Apple : [Apple Developer](https://developer.apple.com/news/?id=ks775ehf)
- Commissions : [Apple, changements UE (08/2026)](https://www.apple.com/uk/newsroom/2026/08/apple-announces-changes-for-apps-in-the-european-union/), [Google Play, facturation (06/2026)](https://android-developers.googleblog.com/2026/06/play-expanded-billing.html)
- Test fermé Google : [Aide Play Console](https://support.google.com/googleplay/android-developer/answer/14151465)
- Revue Apple et applis web emballées : [Forums Apple, règle 4.2](https://developer.apple.com/forums/thread/806726)
- TVA et stores : [Cour de justice UE, stores = vendeurs (VATupdate)](https://www.vatupdate.com/2025/10/30/cjeu-clarifies-vat-rules-for-app-stores-platforms-deemed-suppliers-in-digital-sales), [Apple, taxes](https://developer.apple.com/help/app-store-connect/making-payments-to-apple/understanding-taxes)
- Smart : [FAQ sociétariat](https://smartbe.be/fr/faq/)
- Franchise TVA : [seuil et hausse progressive](https://aureliesoldai.be/2026/09/23/franchise-tva-le-seuil-passera-progressivement-a-30-000-eur/)
- Cotisations 2026 : [Accountable](https://www.accountable.eu/fr-be/blog/cotisations-sociales-independant-complementaire/), [SPF Sécurité sociale](https://socialsecurity.belgium.be/sites/default/files/content/docs/fr/elaboration-politique-sociale/independants/note_de_cotisations_2026_tableau_fr.pdf)
