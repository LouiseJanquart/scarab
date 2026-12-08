# Saison 02 : Papillons de nuit

Statut : **validé par Louis le 08/12/2026** (liste des 100 espèces et couverture ocelle). Pas encore de code : l'intégration attend une nouvelle demande.

## Décision
- Louis a validé le principe d'une **Saison 02 consacrée aux papillons de nuit** (hétérocères) le 08/12/2026.
- Même structure que la Saison 01 : **100 cartes**, identifiants `S02-001` à `S02-100`, même format que `server/utils/catalog.js` : `[id, nom, nom latin, rareté, description]`.
- Répartition des raretés identique : **60 communes · 25 rares · 10 épiques · 5 légendaires**.
- Logique de rareté proposée (la Saison 01 n'en avait pas d'écrite) : communes = espèces d'Europe qu'on croise au jardin ou à la lampe ; rares = espèces spectaculaires ou plus discrètes d'Europe, et quelques grands bombyx d'Amérique ; épiques = géants, espèces protégées ou à légende ; légendaires = records mondiaux et espèces mythiques.
- Couverture du booster : règle de `docs/visuels/boosters.md` (gros plan sur une partie d'insecte, jamais l'insecte entier). Pistes plus bas.

## Catalogue proposé

### Communes (S02-001 à S02-060)
| ID | Nom | Nom latin | Description |
|---|---|---|---|
| S02-001 | Écaille Martre | Arctia caja | Ses ailes postérieures rouge vif ponctuées de bleu surgissent pour effrayer les prédateurs. |
| S02-002 | Moro-Sphinx | Macroglossum stellatarum | Il butine en vol stationnaire comme un colibri, ailes vibrant à plus de 70 battements par seconde. |
| S02-003 | Phalène du Sureau | Ourapteryx sambucaria | Jaune pâle et prolongée de petites queues, elle flotte comme une feuille de papier dans la nuit. |
| S02-004 | Bombyx du Chêne | Lasiocampa quercus | Le mâle vole en plein jour, guidé par le parfum de la femelle sur des kilomètres. |
| S02-005 | Gamma | Autographa gamma | Une lettre grecque argentée est gravée sur chacune de ses ailes ; migratrice infatigable. |
| S02-006 | Fiancée | Noctua pronuba | Brune et discrète au repos, elle dévoile en s'envolant des ailes jaune d'or bordées de noir. |
| S02-007 | Zygène de la Filipendule | Zygaena filipendulae | Ses six taches rouges avertissent : son corps renferme du cyanure. |
| S02-008 | Goutte-de-Sang | Tyria jacobaeae | Noire et carmin, elle tire sa toxicité du séneçon dont se nourrit sa chenille rayée. |
| S02-009 | Phalène du Bouleau | Biston betularia | Sa forme noire a envahi l'Angleterre industrielle : un cas d'école de l'évolution. |
| S02-010 | Cul-Brun | Euproctis chrysorrhoea | Tout blanc, il protège ses œufs d'une touffe de poils roux urticants. |
| S02-011 | Processionnaire du Pin | Thaumetopoea pityocampa | Ses chenilles défilent en file indienne parfaite, tête contre queue. |
| S02-012 | Bombyx Disparate | Lymantria dispar | Mâle brun et femelle blanche sont si différents qu'on les a crus d'espèces distinctes. |
| S02-013 | Pyrale du Buis | Cydalima perspectalis | Arrivée d'Asie, elle a dévoré en quelques années les buis de toute l'Europe. |
| S02-014 | Mite des Vêtements | Tineola bisselliella | Ses larves digèrent la kératine de la laine, de la soie et des plumes. |
| S02-015 | Pyrale des Fruits Secs | Plodia interpunctella | Ses ailes bicolores trahissent sa présence dans les placards à farine. |
| S02-016 | Carpocapse des Pommes | Cydia pomonella | Le fameux « ver » de la pomme, c'est sa chenille. |
| S02-017 | Ptérophore Blanc | Pterophorus pentadactyla | Ses ailes découpées en plumes lui donnent la silhouette d'une lettre T immaculée. |
| S02-018 | Écaille Chinée | Euplagia quadripunctaria | Rayée de crème et noir, elle se rassemble par milliers dans la Vallée des papillons de Rhodes. |
| S02-019 | Sphinx de l'Euphorbe | Hyles euphorbiae | Sa chenille arbore un costume de clown pour signaler le latex toxique qu'elle a ingéré. |
| S02-020 | Petit Sphinx de la Vigne | Deilephila porcellus | Rose bonbon et olive, il est la version miniature de son grand cousin. |
| S02-021 | Grand Sphinx de la Vigne | Deilephila elpenor | Il distingue les couleurs dans une quasi-obscurité, un record chez les animaux. |
| S02-022 | Sphinx du Peuplier | Laothoe populi | Au repos, ses ailes décalées imitent à s'y méprendre un bouquet de feuilles mortes. |
| S02-023 | Sphinx Demi-Paon | Smerinthus ocellata | Dérangé, il dévoile deux grands yeux bleus sur fond rose. |
| S02-024 | Sphinx du Tilleul | Mimas tiliae | Ses ailes festonnées vert amande et rose s'accordent aux avenues de tilleuls. |
| S02-025 | Noctuelle de la Patience | Acronicta rumicis | Grise et chinée, elle disparaît sur l'écorce comme une tache de lichen. |
| S02-026 | Zérène du Groseillier | Abraxas grossulariata | Blanche tachetée de noir et de jaune, elle annonce clairement son mauvais goût. |
| S02-027 | Citronnelle Rouillée | Opisthograptis luteolata | Jaune citron marqué de rouille, elle est l'une des premières à venir aux lampes au printemps. |
| S02-028 | Brocatelle d'Or | Camptogramma bilineata | Ses ailes dorées sont parcourues de lignes fines comme un tissu brodé. |
| S02-029 | Hépiale du Houblon | Hepialus humuli | Le mâle blanc danse en suspension au crépuscule pour attirer les femelles. |
| S02-030 | Laineuse du Prunellier | Eriogaster lanestris | Ses chenilles vivent en colonie sous une tente de soie commune. |
| S02-031 | Buveuse | Euthrix potatoria | Sa chenille boit les gouttes de rosée, d'où son nom. |
| S02-032 | Écaille Tigrée | Spilosoma lubricipeda | Blanche mouchetée de noir, son abdomen jaune vif signale qu'elle est immangeable. |
| S02-033 | Lithosie Quadrille | Lithosia quadra | Sa chenille se nourrit exclusivement de lichens sur les troncs. |
| S02-034 | Écaille Cramoisie | Phragmatobia fuliginosa | Sa chenille velue est l'une des dernières à se montrer avant l'hiver. |
| S02-035 | Méticuleuse | Phlogophora meticulosa | Au repos, ses ailes plissées imitent une feuille fanée à la perfection. |
| S02-036 | Brèche | Shargacucullia verbasci | Sa forme en capuchon et ses ailes striées la confondent avec un éclat de bois. |
| S02-037 | Toupet | Hypena proboscidalis | Ses palpes démesurés lui font un long nez pointu. |
| S02-038 | Tordeuse Verte du Chêne | Tortrix viridana | Ses chenilles roulent les feuilles de chêne en cigares pour s'y cacher. |
| S02-039 | Phalène Brumeuse | Operophtera brumata | Elle vole en plein hiver ; la femelle, presque sans ailes, grimpe aux troncs à pied. |
| S02-040 | Hyponomeute du Pommier | Yponomeuta malinellus | Ses chenilles emballent des arbres entiers dans un voile de soie blanche. |
| S02-041 | Pyrale de la Farine | Pyralis farinalis | Elle se repose l'abdomen relevé, dans les moulins et les greniers. |
| S02-042 | Fausse-Teigne des Ruches | Galleria mellonella | Elle entend les ultrasons mieux que tout autre animal connu. |
| S02-043 | Sésie Apiforme | Sesia apiformis | Ailes transparentes et corps rayé : un papillon déguisé en frelon. |
| S02-044 | Zeuzère | Zeuzera pyrina | Blanche à points bleu acier, sa chenille creuse des galeries dans les branches. |
| S02-045 | Cossus Gâte-Bois | Cossus cossus | Sa chenille vit trois ans dans le bois et dégage une forte odeur de vinaigre. |
| S02-046 | Céladon | Campaea margaritaria | D'un vert d'eau nacré qui pâlit avec l'âge jusqu'au blanc. |
| S02-047 | Pyrale du Houblon | Pleuroptya ruralis | Ses ailes nacrées jettent des reflets d'opale à la lumière. |
| S02-048 | Zygène du Trèfle | Zygaena trifolii | Bleu nuit métallique à cinq taches rouges, elle vole lourdement dans les prés humides. |
| S02-049 | Turquoise | Adscita statices | Une petite zygène d'un vert métallique qui vire au bleu selon la lumière. |
| S02-050 | Adèle de Degeer | Nemophora degeerella | Ses antennes blanches font quatre fois la longueur de ses ailes. |
| S02-051 | Micropteryx du Populage | Micropterix calthella | Un papillon primitif qui a gardé des mandibules et mâche le pollen. |
| S02-052 | Leucanie Point-Blanc | Mythimna albipuncta | Un seul point blanc au centre de l'aile ocre, comme une étoile. |
| S02-053 | Phalène Picotée | Ematurga atomaria | Elle vole de jour dans les landes de bruyère, saupoudrée de brun. |
| S02-054 | Psyché | Psyche casta | Sa chenille vit dans un fourreau de brindilles qu'elle porte comme une maison. |
| S02-055 | Tortue | Apoda limacodes | Sa chenille sans pattes visibles glisse sur les feuilles comme une limace. |
| S02-056 | Écaille Fermière | Arctia villica | Noire à taches crème, elle cache des ailes postérieures jaune soleil. |
| S02-057 | Noctuelle Ipsilon | Agrotis ipsilon | Grande migratrice, sa chenille sectionne les jeunes plants au ras du sol. |
| S02-058 | Grande Naïade | Geometra papilionaria | D'un vert émeraude vif qui s'efface en quelques jours après l'éclosion. |
| S02-059 | Timandre Aimée | Timandra comae | Une ligne pourpre unique traverse ses quatre ailes quand elles sont ouvertes. |
| S02-060 | Vert-Doré | Diachrysia chrysitis | Deux bandes de métal vert-doré barrent ses ailes comme des lames de laiton. |

### Rares (S02-061 à S02-085)
| ID | Nom | Nom latin | Description |
|---|---|---|---|
| S02-061 | Petit Paon de Nuit | Saturnia pavonia | Quatre yeux sur les ailes et des antennes qui captent la femelle à des kilomètres. |
| S02-062 | Hachette | Aglia tau | Chaque aile porte un ocelle marqué d'un T blanc comme une lame. |
| S02-063 | Sphinx du Liseron | Agrius convolvuli | Sa trompe de 10 cm puise le nectar au fond des fleurs les plus profondes. |
| S02-064 | Sphinx du Pin | Sphinx pinastri | Gris strié de noir, il disparaît sur l'écorce des pins. |
| S02-065 | Sphinx de l'Épilobe | Proserpinus proserpina | Vert mousse aux ailes festonnées, il est protégé dans toute l'Europe. |
| S02-066 | Feuille-Morte du Chêne | Gastropacha quercifolia | Au repos, c'est un bouquet de feuilles rousses, nervures comprises. |
| S02-067 | Lichénée Bleue | Catocala fraxini | Le plus grand de nos papillons de nuit à bande bleue, caché sous des ailes d'écorce. |
| S02-068 | Lichénée Rouge | Catocala nupta | Ses ailes grises s'ouvrent sur un éclair rouge qui désoriente l'oiseau. |
| S02-069 | Écaille Pourprée | Rhyparia purpurata | Jaune soufre tacheté de brun, elle dévoile des ailes pourpres en s'envolant. |
| S02-070 | Écaille Marbrée | Callimorpha dominula | Bleu-vert métallique et rouge, elle vole de jour au bord des ruisseaux. |
| S02-071 | Queue Fourchue | Cerura vinula | Sa chenille dresse deux fouets rouges et projette de l'acide formique. |
| S02-072 | Bombyx du Mûrier | Bombyx mori | Domestiqué depuis 5000 ans, il ne sait plus voler ; son cocon a fait naître la route de la soie. |
| S02-073 | Sphinx du Caille-Lait | Hyles gallii | Migrateur puissant, il traverse les Alpes au crépuscule. |
| S02-074 | Sphinx Gazé | Hemaris fuciformis | Ses ailes perdent leurs écailles au premier vol et deviennent transparentes. |
| S02-075 | Pyramide | Amphipyra pyramidea | Sombre et lustrée, elle cache des ailes postérieures cuivre brûlé. |
| S02-076 | Bombyx de l'Ailante | Samia cynthia | Venu de Chine pour la soie, il s'est établi dans les villes d'Europe. |
| S02-077 | Gentille | Utetheisa pulchella | Blanche pointillée de rouge et de noir comme un tissu imprimé. |
| S02-078 | Versicolore | Endromis versicolora | Il vole aux premiers jours du printemps dans les forêts de bouleaux. |
| S02-079 | Écureuil | Stauropus fagi | Sa chenille aux longues pattes ressemble à une fourmi géante ou à un homard. |
| S02-080 | Monnaie d'Or | Polychrysia moneta | Ses ailes portent des taches d'or pâle comme des pièces anciennes. |
| S02-081 | Dryocampe de l'Érable | Dryocampa rubicunda | Rose bonbon et jaune beurre, un bonbon ailé des forêts d'Amérique du Nord. |
| S02-082 | Polyphème | Antheraea polyphemus | Nommé d'après le cyclope pour les grands yeux transparents de ses ailes. |
| S02-083 | Cécropia | Hyalophora cecropia | Le plus grand papillon d'Amérique du Nord, adulte sans bouche, qui ne vit que quelques jours. |
| S02-084 | Paon Io | Automeris io | Jaune au repos, il dévoile deux grands yeux noirs et bleus au moindre danger. |
| S02-085 | Écaille Léopard | Hypercompe scribonia | Blanc pur constellé d'anneaux noirs, il cache un abdomen bleu et orange. |

### Épiques (S02-086 à S02-095)
| ID | Nom | Nom latin | Description |
|---|---|---|---|
| S02-086 | Grand Paon de Nuit | Saturnia pyri | Le plus grand papillon d'Europe, jusqu'à 15 cm d'envergure. |
| S02-087 | Sphinx Tête-de-Mort | Acherontia atropos | Il porte un crâne sur le thorax, couine quand on le saisit et vole le miel des ruches. |
| S02-088 | Sphinx du Laurier-Rose | Daphnis nerii | Un camouflage militaire vert et rose, venu d'Afrique sur les vents chauds. |
| S02-089 | Isabelle de France | Graellsia isabellae | Vert d'eau veiné de brique, elle n'existe que dans quelques pinèdes d'Espagne et des Alpes. |
| S02-090 | Lune Américaine | Actias luna | Vert pâle à longues queues, elle vit une semaine sans jamais se nourrir. |
| S02-091 | Uranie de Madagascar | Chrysiridia rhipheus | Ses couleurs arc-en-ciel ne viennent d'aucun pigment, seulement de la lumière diffractée. |
| S02-092 | Sorcière Noire | Ascalapha odorata | Dans les légendes d'Amérique, sa visite annonce une mort dans la maison. |
| S02-093 | Brahmée | Brahmaea wallichii | Ses ailes sont couvertes de vagues et d'yeux comme une gravure hypnotique. |
| S02-094 | Noctuelle Vampire | Calyptra thalictri | Sa trompe à crochets lui permet de percer la peau et de boire du sang. |
| S02-095 | Impérial | Eacles imperialis | Jaune d'or moucheté de pourpre, il ne s'alimente plus une fois adulte. |

### Légendaires (S02-096 à S02-100)
| ID | Nom | Nom latin | Description |
|---|---|---|---|
| S02-096 | Atlas | Attacus atlas | Le bout de ses ailes imite deux têtes de serpent ; l'une des plus grandes surfaces alaires du monde. |
| S02-097 | Comète de Madagascar | Argema mittrei | Ses queues de 15 cm tournoient en vol pour leurrer les chauves-souris. |
| S02-098 | Hercule | Coscinocera hercules | Le géant de Nouvelle-Guinée, aux queues longues comme un avant-bras. |
| S02-099 | Sorcière Blanche | Thysania agrippina | Plus de 30 cm d'envergure : le record mondial chez les insectes. |
| S02-100 | Sphinx de Darwin | Xanthopan praedicta | Darwin a prédit son existence en voyant une orchidée à nectar de 30 cm ; on l'a découvert 40 ans plus tard. |

## Couverture du booster : pistes
Planche : `docs/saisons/saison-02-couvertures-pistes.jpg`. Images Figma AI dans le fichier `z2sBHjlxpNglkT3Pf78Hwo`, nœuds 53:6 à 53:10.

| Piste | Gros plan | Avis |
|---|---|---|
| 1 | Écailles d'aile en tuiles irisées | Belle matière, mais trop proche des plumes d'oiseau et de l'élytre S01. |
| 2 | Antenne plumeuse en contre-jour néon | Très lisible, très « nuit », graphique. |
| 3 | Ocelle (œil du paon) | **CHOISIE (08/12)** : un œil qui fixe dans le noir, iconique et immédiatement « papillon de nuit ». |
| 4 | Trompe enroulée en spirale | Forte et hypnotique, rappelle le Sphinx de Darwin (légendaire). |
| 5 | Œil composé et fourrure | Belle, mais moins identifiable comme papillon que les autres. |

## Choix de Louis (08/12/2026)
- Liste des 100 espèces : **validée telle quelle**.
- Couverture du booster Saison 02 : **piste 3, l'ocelle** (nœud Figma 53:8).

## Suite possible (pas encore demandée)
Générer les 100 gravures (kit `docs/visuels/kit-style.md`), puis intégrer la saison dans l'app (le catalogue n'a aujourd'hui qu'une saison).
