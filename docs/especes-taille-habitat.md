# Taille et habitat des espèces de la Saison 01

Décision du 08/12/2026 : chaque espèce du catalogue (`server/utils/catalog.js`) porte une taille adulte (plage en mm) et un habitat court. Ils s'affichent dans le cartouche de la carte et calent l'échelle en haut de la carte.

## Règles

- **Taille** : longueur du corps de l'adulte, de l'avant de la tête au bout de l'abdomen, sans antennes ni pattes. Cornes et mandibules comptées pour les espèces qui en portent (Dynaste, Lucane, Mégasoma…), comme dans la littérature. Rostre compté pour les petits charançons des réserves, pas pour Lixus.
- **Habitat** : 28 caractères au plus pour tenir dans le cartouche.
- **Échelle** : la gravure occupe la hauteur de la zone d'illustration (226 unités). La part de cette hauteur occupée par le corps a été mesurée sur chaque gravure (`BODY_RATIO`, `server/utils/images.js`). L'échelle prend le milieu de la plage de taille et choisit l'unité (0,5 à 100 mm) qui donne une barre proche de 50 unités. Si une gravure est refaite, il faut remesurer sa part.

Sources : ouvrages et fiches de référence (INPN, Wikipedia, UK Beetles, galerie-insecte.org) et connaissances générales ; les lignes marquées ⚠ sont à confirmer.

## Tableau

| N° | Espèce | Taille | Habitat | Part du corps | Remarque |
|---|---|---|---|---|---|
| 001 | Carabe Doré (*Carabus auratus*) | 17 – 30 mm | Champs, jardins, prairies | 0.65 |  |
| 002 | Gendarme (*Pyrrhocoris apterus*) | 7 – 12 mm | Pied des tilleuls, jardins | 0.54 |  |
| 003 | Cétoine Dorée (*Cetonia aurata*) | 14 – 20 mm | Fleurs, jardins, lisières | 0.60 |  |
| 004 | Nécrophore Enterreur (*Nicrophorus vespillo*) | 12 – 22 mm | Charognes, champs | 0.63 |  |
| 005 | Coccinelle à 7 Points (*Coccinella septempunctata*) | 5 – 8 mm | Prairies, jardins | 0.67 |  |
| 006 | Charançon du Blé (*Sitophilus granarius*) | 3 – 5 mm | Greniers à grain | 0.75 |  |
| 007 | Dermeste du Lard (*Dermestes lardarius*) | 7 – 9,5 mm | Maisons, nids, cadavres | 0.68 |  |
| 008 | Blaps des Caves (*Blaps mucronata*) | 18 – 24 mm | Caves, étables | 0.70 |  |
| 009 | Silphe Noir (*Phosphuga atrata*) | 10 – 16 mm | Forêts, haies | 0.67 |  |
| 010 | Chrysomèle du Peuplier (*Chrysomela populi*) | 10 – 12 mm | Peupliers, saules | 0.58 |  |
| 011 | Calosome Sycophante (*Calosoma sycophanta*) | 21 – 35 mm | Chênaies | 0.68 |  |
| 012 | Orycte Pygmée (*Peltis grossa*) | 13 – 22 mm | Bois mort de résineux | 0.76 | ⚠ Peltis grossa : plage 13 à 22 mm selon les sources, à confirmer. |
| 013 | Coccinelle à 2 Points (*Adalia bipunctata*) | 3,5 – 5,5 mm | Arbres, jardins | 0.65 |  |
| 014 | Longicorne Musqué (*Aromia moschata*) | 13 – 34 mm | Saules des berges | 0.68 |  |
| 015 | Elatère Sanglant (*Ampedus sanguineus*) | 12 – 17 mm | Bois mort de pins | 0.71 |  |
| 016 | Taupin Élancé (*Agriotes lineatus*) | 7 – 10 mm | Prairies, cultures | 0.76 |  |
| 017 | Méloé Printanier (*Meloe proscarabaeus*) | 11 – 35 mm | Pelouses, prairies | 0.78 |  |
| 018 | Bousier Sacré (*Scarabaeus sacer*) | 26 – 40 mm | Sables méditerranéens | 0.72 |  |
| 019 | Niptus Hololeucus (*Niptus hololeucus*) | 3 – 4,5 mm | Greniers, maisons | 0.37 |  |
| 020 | Callidium Violet (*Callidium violaceum*) | 8 – 16 mm | Bois de résineux | 0.75 |  |
| 021 | Galéruque de l'Orme (*Xanthogaleruca luteola*) | 6 – 8 mm | Ormes | 0.65 |  |
| 022 | Pique-Prune (*Osmoderma eremita*) | 24 – 35 mm | Vieux arbres creux | 0.76 |  |
| 023 | Anobie du Pain (*Stegobium paniceum*) | 2 – 3,5 mm | Réserves sèches | 0.62 |  |
| 024 | Hylecoetus Dermestoïde (*Hylecoetus dermestoides*) | 6 – 18 mm | Bois mort, forêts humides | 0.77 |  |
| 025 | Cryptocéphale Bipoint (*Cryptocephalus bipunctatus*) | 4 – 6 mm | Lisières, landes | 0.49 | ⚠ Plage des Cryptocephalus de ce groupe, pas de fiche précise trouvée. |
| 026 | Clytre à 4 Points (*Clytra quadripunctata*) | 7 – 11 mm | Près des fourmilières | 0.58 |  |
| 027 | Chrysobothris Affinis (*Chrysobothris affinis*) | 10 – 15 mm | Bois mort de chênes | 0.71 | ⚠ Chrysobothris affinis : 10 à 15 mm courant, à confirmer. |
| 028 | Malachie à 2 Points (*Malachius bipustulatus*) | 5 – 7 mm | Prairies fleuries | 0.58 |  |
| 029 | Dytique Bordé (*Dytiscus marginalis*) | 27 – 35 mm | Mares, étangs | 0.64 |  |
| 030 | Hydrophile Brun (*Hydrophilus piceus*) | 34 – 50 mm | Mares végétalisées | 0.65 |  |
| 031 | Gyrin Tourbillon (*Gyrinus natator*) | 5 – 7 mm | Surface des eaux calmes | 0.61 |  |
| 032 | Staphylin Odorant (*Ocypus olens*) | 20 – 32 mm | Jardins, haies, bois | 0.80 |  |
| 033 | Pédère Ripaire (*Paederus riparius*) | 6,5 – 8 mm | Berges humides | 0.72 |  |
| 034 | Sitone du Pois (*Sitona lineatus*) | 3,5 – 5 mm | Champs de pois, trèfles | 0.60 |  |
| 035 | Bruche de la Lentille (*Bruchus lentis*) | 3 – 4 mm | Champs de lentilles | 0.51 |  |
| 036 | Altise de la Betterave (*Chaetocnema tibialis*) | 1,6 – 2,2 mm | Champs de betteraves | 0.50 | ⚠ Altise minuscule, ordre de grandeur sûr, bornes à confirmer. |
| 037 | Xylotrechus Rusticus (*Xylotrechus rusticus*) | 10 – 20 mm | Bois mort de feuillus | 0.73 |  |
| 038 | Lepture Tachetée (*Rutpela maculata*) | 13 – 20 mm | Lisières fleuries | 0.72 |  |
| 039 | Plagionotus Arcuatus (*Plagionotus arcuatus*) | 8 – 20 mm | Chênaies, bois coupé | 0.71 |  |
| 040 | Pogonocherus Hispidus (*Pogonocherus hispidus*) | 4 – 6,5 mm | Haies, branches mortes | 0.62 |  |
| 041 | Obrium Brunneum (*Obrium brunneum*) | 6 – 10 mm | Forêts de résineux | 0.53 |  |
| 042 | Mordelle à 5 Points (*Mordellistena pumila*) | 2,5 – 4 mm | Prairies fleuries | 0.62 | ⚠ Mordellistena pumila : pas de mesure fiable trouvée, ordre de grandeur des Mordellistena. |
| 043 | Byturus Tomenteux (*Byturus tomentosus*) | 3,5 – 4,5 mm | Framboisiers, ronciers | 0.67 |  |
| 044 | Canthare Brun (*Cantharis fusca*) | 11 – 15 mm | Prairies, lisières | 0.60 |  |
| 045 | Téléphore Fauve (*Rhagonycha fulva*) | 7 – 10 mm | Ombellifères, prairies | 0.59 |  |
| 046 | Ptine des Fourrures (*Ptinus fur*) | 2,5 – 4,5 mm | Maisons, musées | 0.38 |  |
| 047 | Corticarie Rousse (*Corticaria fulva*) | 1,8 – 2,5 mm | Débris végétaux, greniers | 0.60 | ⚠ Corticaria fulva : ordre de grandeur de la famille. |
| 048 | Épurée Mouchetée (*Epuraea melanocephala*) | 2 – 3,2 mm | Sève, champignons | 0.55 | ⚠ Epuraea melanocephala : ordre de grandeur du genre. |
| 049 | Nécrobie Rouge (*Necrobia rufipes*) | 3,5 – 7 mm | Denrées sèches, charognes | 0.51 |  |
| 050 | Attagenus Pellio (*Attagenus pellio*) | 3,5 – 6 mm | Maisons, nids | 0.48 |  |
| 051 | Agapanthie des Chardons (*Agapanthia villosoviridescens*) | 10 – 22 mm | Chardons, ombellifères | 0.64 |  |
| 052 | Acanthocine Gris (*Acanthocinus aedilis*) | 12 – 20 mm | Pinèdes | 0.63 |  |
| 053 | Donacée des Roseaux (*Donacia vulgaris*) | 6 – 10 mm | Roselières | 0.62 | ⚠ Donacia vulgaris : 6 à 10 mm selon les sources. |
| 054 | Criocère du Lis (*Lilioceris lilii*) | 6 – 9 mm | Lis des jardins | 0.62 |  |
| 055 | Casside Verte (*Cassida viridis*) | 7 – 10 mm | Menthes des lieux humides | 0.78 |  |
| 056 | Hispe de la Ronce (*Hispella atra*) | 3 – 4 mm | Pelouses à graminées | 0.56 | ⚠ Hispella atra vit sur les graminées, pas sur la ronce (la description dit ronce). |
| 057 | Zeugophora Subspinosa (*Zeugophora subspinosa*) | 2,5 – 3,5 mm | Peupliers, trembles | 0.53 | ⚠ Zeugophora subspinosa : ordre de grandeur, à confirmer. |
| 058 | Lixus Iridis (*Lixus iridis*) | 10 – 20 mm | Bords des eaux | 0.64 | ⚠ Lixus iridis : plage large, rostre non compté. |
| 059 | Brachycerus Algirus (*Brachycerus algirus*) | 15 – 25 mm | Garrigues du Maghreb | 0.69 | ⚠ Brachycerus algirus : pas de fiche fiable trouvée. |
| 060 | Strangalie Maculée (*Strangalia maculata*) | 13 – 20 mm | Lisières fleuries | 0.74 | Même espèce que S01-038 (Strangalia maculata = Rutpela maculata). |
| 061 | Hanneton Commun (*Melolontha melolontha*) | 20 – 30 mm | Lisières, prairies | 0.68 |  |
| 062 | Cicindèle Champêtre (*Cicindela campestris*) | 10 – 16 mm | Landes, chemins sableux | 0.65 |  |
| 063 | Clairon des Ruches (*Trichodes alvearius*) | 9 – 16 mm | Fleurs, nids d'abeilles | 0.67 |  |
| 064 | Bupreste du Frêne (*Agrilus planipennis*) | 8 – 14 mm | Frênes (Asie, Amérique) | 0.75 |  |
| 065 | Trichie Fascié (*Trichius fasciatus*) | 9 – 13 mm | Lisières fleuries | 0.60 |  |
| 066 | Gnorimus Noble (*Gnorimus nobilis*) | 15 – 20 mm | Vieux vergers | 0.63 |  |
| 067 | Valgus Hémiptère (*Valgus hemipterus*) | 6 – 10 mm | Bois mort, vergers | 0.60 |  |
| 068 | Protaetia Fieberi (*Protaetia fieberi*) | 18 – 23 mm | Vieilles chênaies | 0.67 | ⚠ Protaetia fieberi : à confirmer. |
| 069 | Limnoxenus Niger (*Limnoxenus niger*) | 8 – 10 mm | Mares, fossés, marais | 0.61 | [UK Beetles](https://www.ukbeetles.co.uk/limnoxenus-niger) |
| 070 | Dryops Ernesti (*Dryops ernesti*) | 4 – 5,5 mm | Ruisseaux, berges | 0.66 | ⚠ Dryops ernesti : à confirmer. |
| 071 | Graphiptère Africain (*Graphipterus serrator*) | 10 – 20 mm | Savanes, semi-déserts | 0.59 | [Wikipedia](https://en.wikipedia.org/wiki/Graphipterus_serrator) |
| 072 | Mégasoma Actéon (*Megasoma actaeon*) | 50 – 135 mm | Forêts d'Amazonie | 0.84 |  |
| 073 | Hoplie Bleue (*Hoplia coerulea*) | 8 – 11 mm | Bords de rivières | 0.57 |  |
| 074 | Anthaxia Nitidula (*Anthaxia nitidula*) | 5 – 7 mm | Fleurs, vergers | 0.67 |  |
| 075 | Eurythyrea Quercus (*Eurythyrea quercus*) | 15 – 23 mm | Vieux chênes ensoleillés | 0.75 | [INPN](https://inpn.mnhn.fr/espece/cd_nom/222100) |
| 076 | Osphya Bipunctata (*Osphya bipunctata*) | 6 – 11 mm | Lisières en fleurs | 0.55 |  |
| 077 | Ampedus Pomorum (*Ampedus pomorum*) | 9 – 13 mm | Bois mort de feuillus | 0.74 |  |
| 078 | Cebrio Gigas (*Cebrio gigas*) | 15 – 25 mm | Garrigues méditerranéennes | 0.76 | ⚠ Cebrio gigas : pas de mesure trouvée en ligne. La gravure lui donne de grandes mandibules qu'il n'a pas. |
| 079 | Phytoecia Cylindrica (*Phytoecia cylindrica*) | 8 – 15 mm | Ombellifères des prairies | 0.58 | ⚠ Phytoecia cylindrica : à confirmer. |
| 080 | Lamia Textor (*Lamia textor*) | 15 – 32 mm | Saules, berges humides | 0.76 |  |
| 081 | Saperda Carcharias (*Saperda carcharias*) | 20 – 30 mm | Peupliers | 0.62 |  |
| 082 | Oberea Oculata (*Oberea oculata*) | 15 – 21 mm | Saules | 0.72 |  |
| 083 | Plagiohammus Spinosus (*Plagiohammus spinosus*) | 25 – 35 mm | Forêts tropicales | 0.68 | ⚠ « Plagiohammus spinosus » ne semble pas exister (proche : Plagiohammus spinipennis). Valeurs indicatives. |
| 084 | Acrocinus Longimanus (*Acrocinus longimanus*) | 40 – 80 mm | Forêts tropicales | 0.62 |  |
| 085 | Psalidognathus Superbus (*Psalidognathus superbus*) | 45 – 75 mm | Forêts des Andes | 0.78 | ⚠ Psalidognathus superbus : pas de fiche fiable, spécimens de collection vers 70 mm. |
| 086 | Scarabée Rhinocéros (*Oryctes nasicornis*) | 25 – 40 mm | Bois pourri, compost | 0.72 |  |
| 087 | Carabe Intriqué (*Carabus intricatus*) | 24 – 36 mm | Forêts de feuillus | 0.66 |  |
| 088 | Bostryche Typographe (*Ips typographus*) | 4,2 – 5,5 mm | Forêts d'épicéas | 0.69 |  |
| 089 | Chalcophore Mariana (*Chalcophora mariana*) | 21 – 33 mm | Pinèdes | 0.76 |  |
| 090 | Cerambyx Cerdo (*Cerambyx cerdo*) | 24 – 55 mm | Vieux chênes | 0.69 |  |
| 091 | Dicerca Berolinensis (*Dicerca berolinensis*) | 18 – 24 mm | Hêtraies anciennes | 0.80 | ⚠ Dicerca berolinensis : à confirmer. |
| 092 | Purpuricenus Kaehleri (*Purpuricenus kaehleri*) | 14 – 20 mm | Feuillus du Midi | 0.64 |  |
| 093 | Dorcus Parallelipipedus (*Dorcus parallelipipedus*) | 18 – 32 mm | Souches de feuillus | 0.69 |  |
| 094 | Sinodendron Cylindricum (*Sinodendron cylindricum*) | 12 – 16 mm | Hêtraies anciennes | 0.64 |  |
| 095 | Goliathus Goliatus (*Goliathus goliatus*) | 50 – 110 mm | Forêts d'Afrique centrale | 0.72 |  |
| 096 | Lucane Cerf-Volant (*Lucanus cervus*) | 30 – 75 mm | Vieilles chênaies | 0.77 |  |
| 097 | Rosalie des Alpes (*Rosalia alpina*) | 15 – 38 mm | Hêtraies de montagne | 0.66 |  |
| 098 | Dynastes Hercule (*Dynastes hercules*) | 50 – 170 mm | Forêts tropicales | 0.86 |  |
| 099 | Chrysochroa Fulminans (*Chrysochroa fulminans*) | 30 – 40 mm | Forêts d'Asie du Sud-Est | 0.86 | [Wikipedia](https://en.wikipedia.org/wiki/Chrysochroa_fulminans) |
| 100 | Carabus Olympiae (*Carabus olympiae*) | 30 – 40 mm | Hêtraies du Piémont | 0.68 | [Wikipedia](https://en.wikipedia.org/wiki/Carabus_olympiae) |
