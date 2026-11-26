/* Contenu pédagogique — d'après le cours de Code de la Route de M. NIASSE */

window.CHAPTERS = [
  {
    id: "permis",
    num: "00",
    title: "Obtenir son permis",
    kicker: "Au Sénégal",
    icon: "id",
    minutes: 5,
    summary: "Conditions, documents, tarifs et déroulement de l'examen au Sénégal.",
    blocks: [
      { type: "lead", text: "Le permis de conduire est obligatoire pour tout conducteur de véhicule motorisé de plus de 125 cm³. Plusieurs catégories existent selon le poids du véhicule et le nombre de passagers. Pour l'obtenir, il faut réussir l'examen du Code puis celui de la conduite." },
      { type: "stats", items: [
        { value: "18 ans", label: "Permis B (léger)" },
        { value: "25 ans", label: "Permis C (lourd) / D (transport)" },
        { value: "≈ 25", label: "questions à l'examen du Code" },
        { value: "≈ 15 min", label: "durée de l'examen, écrit ou oral" }
      ]},
      { type: "h", text: "Les documents à fournir" },
      { type: "checklist", items: [
        "4 photos d'identité",
        "Un certificat médical (vision)",
        "Un certificat de résidence de moins de 3 mois (fait à Dakar)",
        "Une photocopie légalisée du passeport ou de la carte d'identité nationale"
      ]},
      { type: "h", text: "Les tarifs" },
      { type: "text", text: "Ils dépendent de l'auto-école, en général entre <b>100 000 et 250 000 FCFA</b>, payables en plusieurs fois. Pour les étudiants, des tarifs privilégiés tournent autour de <b>90 000 FCFA</b>." },
      { type: "h", text: "Le parcours, étape par étape" },
      { type: "timeline", items: [
        { t: "Inscription", d: "Inscription dans une auto-école, qui gère la formation théorique et pratique." },
        { t: "Cours de Code", d: "Environ 21 jours de cours théoriques sur le code de la route." },
        { t: "Examen du Code", d: "Environ 25 questions en 15 minutes, à l'écrit ou à l'oral. À Dakar : Front de Terre, près de la gendarmerie." },
        { t: "Cours de conduite", d: "15 à 20 jours encadrés par un moniteur." },
        { t: "Examen de conduite", d: "Axé sur la maîtrise du véhicule et le créneau. À Dakar : stade Léopold Sédar Senghor." },
        { t: "Délivrance", d: "Le permis est remis dans un délai d'environ 21 jours." }
      ]},
      { type: "callout", tone: "info", text: "Les examens sont organisés par un département du ministère des Transports." }
    ]
  },
  {
    id: "bases",
    num: "01",
    title: "Notions de base",
    kicker: "Définitions",
    icon: "book",
    minutes: 10,
    summary: "Le code de la route, la voie publique et le vocabulaire indispensable.",
    blocks: [
      { type: "lead", text: "Le code de la route est l'ensemble des lois et règlements relatifs à l'utilisation des voies publiques (trottoirs, chaussées, autoroutes…) par les piétons, cyclistes, deux-roues motorisés, automobilistes et routiers." },
      { type: "grid3", items: [
        { t: "Il régit", d: "La manière dont un usager doit se comporter sur la voie publique et l'usage de celle-ci." },
        { t: "Il définit", d: "Les droits et les devoirs de chaque usager de la route." },
        { t: "Il détermine", d: "Comment assurer une circulation sûre et fluide." }
      ]},
      { type: "callout", tone: "warn", text: "Le non-respect du code expose à des sanctions selon la gravité : rappel à l'ordre, amende, voire peine de prison." },
      { type: "h", text: "Voie publique ou lieu public ?" },
      { type: "compare", items: [
        { t: "Voie publique", d: "Toutes les voies mises à la disposition des usagers (y compris des voies privées) et toutes celles qui en ont l'aspect." },
        { t: "Terrain public", d: "Librement accessible au public — par exemple le parking d'une grande surface." },
        { t: "Terrain non public", d: "Accessible à un nombre déterminé de personnes — parking privé payant, terrain de football clôturé." }
      ]},
      { type: "text", text: "En principe, le code de la route s'applique uniquement à la voie publique. Sur les lieux publics, pas de poursuites pour les infractions de circulation, <b>sauf</b> pour la conduite sous influence, le délit de fuite et le défaut d'assurance." },
      { type: "callout", tone: "key", text: "À retenir : toute voie publique est un lieu public." },
      { type: "widget", name: "roadAnatomy" },
      { type: "h", text: "Le glossaire de la route" },
      { type: "defs", items: [
        ["Rue", "Voie publique en agglomération, bordée d'immeubles, où l'espace est partagé entre usagers. Les voies en zone 30 ou résidentielle sont des rues."],
        ["Chaussée", "Partie revêtue de matériaux durs, aménagée pour la circulation des véhicules — même en gravier ou en cendrée."],
        ["Bande de circulation", "Partie de chaussée délimitée dans le sens de la longueur par des lignes blanches continues ou discontinues."],
        ["Piste cyclable", "Réservée aux bicyclettes et cyclomoteurs à deux roues (classe A). Elle ne fait pas partie de la chaussée."],
        ["Trottoir", "Partie aménagée pour les piétons, revêtue de matériaux durs, clairement séparée du reste de la voie."],
        ["Accotement de plain-pied", "Espace au même niveau que la chaussée, entre celle-ci et un fossé ou un talus, en matériau meuble."],
        ["Accotement en saillie", "Même espace, mais surélevé par rapport à la chaussée."],
        ["Terre-plein", "Aménagement longitudinal qui sépare les chaussées (hors simples marquages)."],
        ["Îlot directionnel", "Aménagement sur la chaussée (marquage et/ou surélévation) qui canalise la circulation."],
        ["Carrefour", "Lieu de rencontre de deux voies publiques ou plus : en +, en T, en Y, en K…"],
        ["Place", "Espace ouvert où aboutissent des voies et où circulation et autres activités sont organisées ensemble."],
        ["Rond-point", "Circulation à sens unique autour d'un dispositif central matérialisé."],
        ["Sentier", "Voie étroite réservée aux piétons et aux véhicules pas plus larges qu'eux (vélos, cyclos, motos à 2 roues)."],
        ["Chemin de terre", "Plus large qu'un sentier mais non revêtu, donc non aménagé pour les véhicules en général."],
        ["Passage à niveau", "Croisement d'une voie publique par une ou plusieurs voies ferrées."],
        ["Site spécial franchissable", "Partie réservée aux transports en commun (marquage « Bus » ou « Tram »). Ne fait pas partie de la chaussée."],
        ["Zone résidentielle", "Voies aménagées où le partage de l'espace est la règle, signalées en entrée et en sortie."],
        ["Zone piétonne", "Voies dont l'accès est signalé et réservé principalement aux piétons."],
        ["Abords d'école", "Zone incluant l'accès à une école, délimitée par une signalisation de début et de fin."],
        ["Circulation locale", "Voie accessible seulement aux riverains et visiteurs, livraisons, entretien, véhicules prioritaires, cyclistes et cavaliers."]
      ]}
    ]
  },
  {
    id: "panneaux",
    num: "02",
    title: "Signalisation verticale",
    kicker: "Panneaux & balises",
    icon: "sign",
    minutes: 15,
    summary: "Reconnaître une famille de panneaux à sa forme et à sa couleur.",
    blocks: [
      { type: "lead", text: "Un panneau désigne à la fois le support (le poteau) et le signal lui-même. Il est placé à côté de la route : sur le trottoir ou l'accotement." },
      { type: "widget", name: "signFamilies" },
      { type: "h", text: "Les panneaux de danger" },
      { type: "text", text: "Triangulaires, fond blanc, bordure rouge. Un symbole noir annonce un danger précis : virage, passage à niveau, carrefour giratoire… On les appelle aussi <b>panneaux d'annonce</b> : ils permettent d'anticiper, de ralentir et de rester vigilant." },
      { type: "distance" },
      { type: "signs", family: "danger" },
      { type: "h", text: "Les panneaux d'interdiction" },
      { type: "text", text: "Ronds, fond blanc et bordure rouge. Ils interdisent une action ou un type de véhicule à partir de l'endroit où ils sont placés." },
      { type: "signs", family: "interdiction" },
      { type: "h", text: "Les panneaux d'obligation" },
      { type: "text", text: "Ronds, fond bleu, symbole blanc. Ils imposent une direction, une voie ou un comportement." },
      { type: "signs", family: "obligation" },
      { type: "h", text: "Fin d'interdiction et fin d'obligation" },
      { type: "text", text: "Ils annulent une prescription précédente. On les reconnaît à leur <b>barre diagonale</b> : fond blanc et bandes noires/grises pour une fin d'interdiction, fond bleu barré de rouge pour une fin d'obligation." },
      { type: "signs", family: "fin" },
      { type: "h", text: "Les panneaux d'indication" },
      { type: "text", text: "Carrés ou rectangulaires. <b>Fond bleu</b> pour une indication utile, <b>fond blanc</b> pour des indications diverses (restaurant, aire de jeux, station de carburant…)." },
      { type: "signs", family: "indication" },
      { type: "h", text: "Les balises" },
      { type: "text", text: "Les balises sont placées le long des voies du réseau routier pour <b>guider les usagers</b> ou les avertir d'un risque clairement défini (virage, obstacle, intersection). Elles garantissent une signalisation homogène sur tout un itinéraire." },
      { type: "widget", name: "balises" }
    ]
  },
  {
    id: "marquage",
    num: "03",
    title: "Signalisation horizontale",
    kicker: "Marquage au sol",
    icon: "lines",
    minutes: 10,
    summary: "Lignes, flèches et marquages peints sur la chaussée.",
    blocks: [
      { type: "lead", text: "Le marquage au sol regroupe toutes les indications peintes sur la chaussée : lignes, flèches, voies spécialisées et marquages spécifiques. Il indique où rouler — et où ne pas rouler. Il peut être permanent (blanc) ou temporaire (jaune, en cas de travaux)." },
      { type: "widget", name: "marquage" },
      { type: "callout", tone: "key", text: "Ligne continue = on ne franchit pas, on ne chevauche pas. Les flèches de rabattement annoncent qu'une ligne continue arrive : rabattez-vous." }
    ]
  },
  {
    id: "feux",
    num: "04",
    title: "Les feux du véhicule",
    kicker: "Voir et être vu",
    icon: "light",
    minutes: 12,
    summary: "Position, croisement, route, brouillard… quel feu pour quelle situation.",
    blocks: [
      { type: "lead", text: "Tous les véhicules à moteur doivent être équipés de feux. Ils servent à la fois à <b>mieux voir</b> et à <b>être vu</b>. Mal les utiliser peut être dangereux — et sanctionné." },
      { type: "widget", name: "feux" },
      { type: "h", text: "Les autres feux à connaître" },
      { type: "cards", items: [
        { t: "Feux de stop", d: "À l'arrière, rouges. S'allument automatiquement quand on freine pour prévenir ceux qui suivent." },
        { t: "Feux de recul", d: "Blancs, à l'arrière. S'allument avec la marche arrière et éclairent la zone de manœuvre." },
        { t: "Clignotants", d: "Annoncent un changement de direction ou un déport. Obligatoires à chaque changement de direction." },
        { t: "Feux de détresse", d: "Le « warning ». En cas de panne ou de situation dangereuse, à garder allumés sur la bande d'arrêt d'urgence ou sur la chaussée." },
        { t: "Feux diurnes", d: "Feux de jour, allumés en continu à l'avant pour être vu. Facultatifs, mais présents sur les véhicules neufs depuis 2012." },
        { t: "Feux adaptatifs & d'angle", d: "Orientent le faisceau selon le volant ; les feux d'angle éclairent le côté du virage sous 40 km/h, clignotant activé." },
        { t: "Feux de gabarit", d: "Obligatoires pour les véhicules de plus de 2,10 m de large : ils montrent les extrémités du véhicule." },
        { t: "Catadioptres", d: "Dispositifs réfléchissants qui renvoient la lumière des autres. Moins visibles que les veilleuses : gardez-les propres." },
        { t: "Vélos & motos", d: "Vélo : feu blanc à l'avant, rouge à l'arrière, catadioptres. Hors agglomération de nuit, gilet réfléchissant obligatoire." }
      ]}
    ]
  },
  {
    id: "stationnement",
    num: "05",
    title: "Arrêt & stationnement",
    kicker: "S'immobiliser",
    icon: "park",
    minutes: 10,
    summary: "Faire la différence entre arrêt, stationnement et véhicule immobilisé.",
    blocks: [
      { type: "lead", text: "Dans les villes, les places sont rares. Pour garder une circulation fluide et sûre, l'arrêt et le stationnement sont réglementés." },
      { type: "compare", items: [
        { t: "À l'arrêt", d: "Immobilisation momentanée, le temps de faire monter/descendre des personnes ou de charger/décharger. Le conducteur reste aux commandes ou à proximité." },
        { t: "En stationnement", d: "Immobilisation au-delà du temps nécessaire à la montée/descente ou au chargement." },
        { t: "Immobilisé", d: "Arrêt non volontaire : par exemple devant un feu rouge ou dans un embouteillage." }
      ]},
      { type: "h", text: "Où s'arrêter et stationner ?" },
      { type: "checklist", items: [
        "À droite par rapport au sens de la marche (sauf chaussée à sens unique, zones résidentielles et de rencontre).",
        "Hors de la chaussée si possible : sur l'accotement de plain-pied ; hors agglomération, sur tous les accotements.",
        "Laisser au minimum 1,5 m de largeur aux piétons côté extérieur.",
        "Sur la chaussée : parallèlement au bord, le plus loin possible de l'axe, et en une seule file.",
        "Exception : les motos sans side-car peuvent se garer perpendiculairement si elles ne dépassent pas le marquage."
      ]},
      { type: "callout", tone: "warn", text: "Règle générale : il est interdit de s'arrêter ou de stationner partout où le véhicule peut constituer un danger ou une gêne inutile pour les autres." },
      { type: "h", text: "Arrêt et stationnement interdits" },
      { type: "chips", items: ["Intersection", "Virage", "Sommet de côte", "Passage à niveau", "Trottoir", "Passage piétons", "Voies bus, taxi, cycles", "Double file", "Pont ou tunnel", "Près d'une ligne continue", "Bande d'arrêt d'urgence", "Devant un panneau ou un feu", "Bouche à incendie", "Emplacement d'arrêt d'urgence"] },
      { type: "h", text: "Le marquage jaune en bordure" },
      { type: "widget", name: "curb" },
      { type: "signs", family: "parking" }
    ]
  },
  {
    id: "depassement",
    num: "06",
    title: "Le dépassement",
    kicker: "Manœuvre à risque",
    icon: "overtake",
    minutes: 10,
    summary: "Quand et comment dépasser en toute sécurité.",
    blocks: [
      { type: "lead", text: "Dépasser, c'est rouler un court instant à côté d'un autre usager (véhicule, piéton, animal…) à une vitesse supérieure à la sienne, dans le but de le précéder." },
      { type: "widget", name: "overtake" },
      { type: "h", text: "Par la gauche… sauf exceptions" },
      { type: "text", text: "On dépasse en général <b>par la gauche</b>. Il est possible de dépasser <b>par la droite</b> :" },
      { type: "checklist", items: [
        "un usager qui a signalé qu'il tourne à gauche ;",
        "quand la circulation est en files ininterrompues (bouchons) ;",
        "sur une voie à 2 files ou plus dans le même sens, comme la VDN ou l'autoroute."
      ]},
      { type: "h", text: "Les 5 conditions pour dépasser" },
      { type: "steps", items: [
        { t: "Bonne visibilité", d: "Sur une route à double sens, il faut au moins 500 m de visibilité à 90 km/h. Ne collez pas le véhicule de devant." },
        { t: "Absence d'interdiction", d: "Pas de panneau d'interdiction de dépasser, pas de ligne continue." },
        { t: "Aucun obstacle", d: "Rien en face (usager arrivant en sens inverse) ni derrière (vérifiez les rétroviseurs : quelqu'un vous dépasse-t-il déjà ?)." },
        { t: "Signaler", d: "Mettre le clignotant avant tout changement de voie. C'est obligatoire." },
        { t: "Accélérer franchement", d: "Un écart d'au moins +20 km/h avec le véhicule dépassé, sans jamais dépasser la limitation." }
      ]},
      { type: "h", text: "Le dépassement est interdit" },
      { type: "chips", tone: "red", items: ["Par la droite (hors exceptions)", "Ligne continue", "Ligne de dissuasion", "Ligne d'avertissement", "Côté continu d'une ligne mixte", "Usager en face", "Usager derrière qui dépasse déjà", "Virage ou sommet de côte sans visibilité"] },
      { type: "signs", family: "overtake" }
    ]
  },
  {
    id: "priorites",
    num: "07",
    title: "Règles de priorité",
    kicker: "Qui passe ?",
    icon: "cross",
    minutes: 12,
    summary: "Intersections, ronds-points, agents et feux : l'ordre qui s'applique.",
    blocks: [
      { type: "lead", text: "La priorité n'est <b>jamais un droit absolu</b>. À l'approche d'une intersection ou d'un rond-point, il faut ralentir en contrôlant son rétroviseur et observer les autres usagers pour deviner leurs intentions." },
      { type: "compare", items: [
        { t: "Intersection", d: "Sans signalisation, la priorité appartient aux véhicules venant de DROITE : c'est la « priorité à droite ». Valable aussi aux carrefours en T, en Y ou en K." },
        { t: "Rond-point", d: "La priorité appartient aux véhicules venant de GAUCHE, c'est-à-dire déjà engagés sur l'anneau." },
        { t: "Piéton", d: "Un piéton présent sur la chaussée est prioritaire : il est vulnérable." }
      ]},
      { type: "widget", name: "priority" },
      { type: "h", text: "Qui l'emporte ? L'ordre de priorité" },
      { type: "widget", name: "hierarchy" },
      { type: "text", text: "La règle générale (priorité à droite) ne s'applique qu'en l'absence d'agent, de feux et de panneaux. Quand ils sont présents, c'est eux qu'on suit, dans cet ordre." },
      { type: "signs", family: "priority" }
    ]
  },
  {
    id: "poids-lourds",
    num: "08",
    title: "Bonus : poids lourds",
    kicker: "PTAC > 3,5 t",
    icon: "truck",
    minutes: 6,
    summary: "Règles et panneaux spécifiques aux véhicules lourds.",
    blocks: [
      { type: "lead", text: "Un poids lourd est un véhicule à moteur dont le PTAC (poids total autorisé en charge) dépasse 3,5 tonnes : transport de passagers ou de marchandises. Leur gabarit justifie des règles particulières." },
      { type: "callout", tone: "info", text: "Les chiffres ci-dessous figurent en annexe du cours (référence : réglementation française). Vérifiez la réglementation sénégalaise en vigueur auprès de votre auto-école." },
      { type: "stats", items: [
        { value: "90", label: "km/h sur autoroute" },
        { value: "80", label: "km/h sur route" },
        { value: "50", label: "km/h en agglomération" },
        { value: "60", label: "km/h articulés > 12 t (voies normales)" }
      ]},
      { type: "h", text: "Les panneaux spécifiques" },
      { type: "signs", family: "trucks" },
      { type: "text", text: "Dans les sections interdites au dépassement, les poids lourds restent sur la voie de droite : ils ne peuvent dépasser que les deux-roues." }
    ]
  }
];

/* Panneaux — chaque glyphe est dessiné en SVG dans app.js */
window.SIGNS = {
  danger: [
    { k: "virage", n: "Virage à droite" },
    { k: "giratoire", n: "Carrefour à sens giratoire" },
    { k: "prioDroite", n: "Intersection : priorité à droite" },
    { k: "pn", n: "Passage à niveau avec barrières" },
    { k: "pietons", n: "Passage pour piétons" },
    { k: "dosane", n: "Cassis ou dos-d'âne" },
    { k: "feuxDanger", n: "Annonce de feux tricolores" },
    { k: "autre", n: "Autres dangers" }
  ],
  interdiction: [
    { k: "sensInterdit", n: "Sens interdit" },
    { k: "v50", n: "Vitesse limitée à 50 km/h" },
    { k: "noGauche", n: "Interdiction de tourner à gauche" },
    { k: "noKlaxon", n: "Signaux sonores interdits" },
    { k: "interditTous", n: "Circulation interdite à tout véhicule" }
  ],
  obligation: [
    { k: "obDroite", n: "Direction obligatoire à droite" },
    { k: "obContourne", n: "Contournement obligatoire par la droite" },
    { k: "obVelo", n: "Piste cyclable obligatoire" },
    { k: "obMin30", n: "Vitesse minimale obligatoire 30 km/h" }
  ],
  fin: [
    { k: "finTout", n: "Fin de toutes les interdictions" },
    { k: "fin70", n: "Fin de limitation à 70 km/h" },
    { k: "finDepasser", n: "Fin d'interdiction de dépasser" },
    { k: "finOb30", n: "Fin de vitesse minimale 30 km/h" }
  ],
  indication: [
    { k: "parking", n: "Parking" },
    { k: "hopital", n: "Hôpital" },
    { k: "sensUnique", n: "Sens unique" },
    { k: "impasse", n: "Impasse" },
    { k: "carburant", n: "Station de carburant" }
  ],
  parking: [
    { k: "statInterdit", n: "Stationnement interdit" },
    { k: "arretInterdit", n: "Arrêt et stationnement interdits" },
    { k: "parking", n: "Parking autorisé" }
  ],
  overtake: [
    { k: "noDepasser", n: "Interdiction de dépasser" },
    { k: "noDepasserPL", n: "Interdiction de dépasser pour les poids lourds" },
    { k: "finDepasser", n: "Fin d'interdiction de dépasser" }
  ],
  priority: [
    { k: "stop", n: "Stop : arrêt absolu, céder le passage" },
    { k: "cedez", n: "Cédez le passage" },
    { k: "routePrio", n: "Route à caractère prioritaire" },
    { k: "finRoutePrio", n: "Fin de route prioritaire" },
    { k: "giratoire", n: "Giratoire : priorité à l'anneau" },
    { k: "prioDroite", n: "Priorité à droite" }
  ],
  trucks: [
    { k: "noPL", n: "Accès interdit aux poids lourds" },
    { k: "tonnage", n: "Interdit au-delà de 5,5 t" },
    { k: "noDanger", n: "Interdit aux marchandises dangereuses" },
    { k: "noDepasserPL", n: "Dépassement interdit aux poids lourds" }
  ]
};

window.QUESTIONS = [
  { c: "permis", q: "Quel âge minimum faut-il pour passer le permis B (léger) au Sénégal ?", o: ["16 ans", "18 ans", "21 ans", "25 ans"], a: 1, e: "Le permis B est accessible dès 18 ans ; les permis C et D à 25 ans." },
  { c: "permis", q: "Combien de questions compte environ l'examen du Code ?", o: ["10", "25", "40", "50"], a: 1, e: "Environ 25 questions en 15 minutes, à l'écrit ou à l'oral." },
  { c: "permis", q: "Où se déroule l'examen théorique du Code pour la région de Dakar ?", o: ["Stade Léopold Sédar Senghor", "Front de Terre, près de la gendarmerie", "Place de l'Indépendance", "Aéroport de Yoff"], a: 1, e: "Théorie au Front de Terre ; la pratique au stade Léopold Sédar Senghor." },
  { c: "bases", q: "Sur un parking privé payant, le code de la route…", o: ["s'applique entièrement", "ne s'applique pas, sauf conduite sous influence, délit de fuite et assurance", "ne s'applique jamais", "s'applique seulement la nuit"], a: 1, e: "C'est un terrain non public : pas de poursuites pour les infractions de circulation, sauf ces trois cas." },
  { c: "bases", q: "La piste cyclable fait-elle partie de la chaussée ?", o: ["Oui", "Non"], a: 1, e: "La piste cyclable ne fait pas partie de la chaussée." },
  { c: "bases", q: "Comment appelle-t-on l'aménagement longitudinal qui sépare deux chaussées ?", o: ["Un îlot directionnel", "Un accotement", "Un terre-plein", "Un trottoir"], a: 2, e: "Le terre-plein sépare les chaussées dans le sens de la longueur." },
  { c: "bases", q: "Un carrefour est…", o: ["un espace réservé aux piétons", "le lieu de rencontre de deux voies publiques ou plus", "une voie à sens unique", "un parking public"], a: 1, e: "Il peut prendre la forme d'un +, d'un T, d'un Y ou d'un K." },
  { c: "panneaux", q: "Quelle est la forme d'un panneau de danger ?", o: ["Rond, bordure rouge", "Triangle, bordure rouge", "Carré bleu", "Octogone rouge"], a: 1, e: "Triangle à fond blanc et bordure rouge, symbole noir." },
  { c: "panneaux", q: "En agglomération, à quelle distance du danger est placé un panneau de danger ?", o: ["50 m", "100 m", "150 m", "300 m"], a: 0, e: "50 m en agglomération, 150 m hors agglomération." },
  { c: "panneaux", q: "Hors agglomération, un panneau de danger est implanté à environ…", o: ["50 m du danger", "150 m du danger", "500 m du danger", "Au niveau du danger"], a: 1, e: "150 m hors agglomération pour laisser le temps de ralentir." },
  { c: "panneaux", q: "Un panneau rond à fond bleu avec un symbole blanc est un panneau…", o: ["d'interdiction", "d'obligation", "de danger", "d'indication"], a: 1, e: "Rond + fond bleu = obligation." },
  { c: "panneaux", q: "Un panneau rond à fond blanc et bordure rouge est un panneau…", o: ["d'obligation", "d'indication", "d'interdiction", "de fin d'obligation"], a: 2, e: "Rond + bordure rouge = interdiction." },
  { c: "panneaux", q: "À quoi reconnaît-on un panneau de fin d'interdiction ?", o: ["À sa bordure jaune", "À sa barre diagonale", "À sa forme carrée", "À son fond vert"], a: 1, e: "Une barre (ou des bandes) diagonale annule la prescription précédente." },
  { c: "panneaux", q: "Les panneaux d'indication à fond blanc indiquent généralement…", o: ["des dangers", "des installations : restaurant, aire de jeux, carburant…", "des interdictions", "des obligations"], a: 1, e: "Fond bleu : indication utile ; fond blanc : installations ou aménagements divers." },
  { c: "panneaux", sign: "stop", q: "Ce panneau impose…", o: ["de ralentir", "de céder le passage sans forcément s'arrêter", "un arrêt absolu puis céder le passage", "de klaxonner"], a: 2, e: "Le STOP impose un arrêt complet à la limite de la chaussée abordée." },
  { c: "panneaux", sign: "sensInterdit", q: "Que signifie ce panneau ?", o: ["Stationnement interdit", "Sens interdit", "Fin de route prioritaire", "Route barrée pour travaux"], a: 1, e: "Disque rouge à barre blanche : accès interdit dans ce sens." },
  { c: "marquage", q: "Une ligne continue…", o: ["peut être chevauchée pour dépasser", "ne doit être ni franchie ni chevauchée", "autorise le stationnement", "annonce un rond-point"], a: 1, e: "Elle est infranchissable : dépassement et changement de voie interdits." },
  { c: "marquage", q: "Les flèches de rabattement indiquent…", o: ["une sortie d'autoroute", "qu'il faut se rabattre : une ligne continue approche", "un parking", "une voie de bus"], a: 1, e: "Elles avertissent qu'une ligne continue arrive." },
  { c: "marquage", q: "Une ligne mixte (continue + discontinue) peut être franchie…", o: ["par tous", "par personne", "par le conducteur situé du côté de la ligne discontinue", "par le conducteur situé du côté de la ligne continue"], a: 2, e: "Seul le côté discontinu autorise le franchissement." },
  { c: "marquage", q: "La ligne de rive sur autoroute délimite…", o: ["la voie de gauche", "la bande d'arrêt d'urgence", "une voie de bus", "le terre-plein"], a: 1, e: "Circulation, arrêt et stationnement y sont interdits sauf panne ou incident." },
  { c: "feux", q: "Quelle est la portée des feux de croisement ?", o: ["10 m", "30 m", "100 m", "150 m"], a: 1, e: "Les « codes » éclairent environ 30 m sans éblouir." },
  { c: "feux", q: "Les feux de route éclairent au moins…", o: ["30 m", "50 m", "100 m", "500 m"], a: 2, e: "Au moins 100 m, mais ils éblouissent : on repasse en croisement face à un usager." },
  { c: "feux", q: "Les feux de position permettent…", o: ["de mieux voir la route", "d'être vu, mais pas de mieux voir", "d'éclairer à 100 m", "d'éblouir les autres"], a: 1, e: "Les veilleuses sont visibles à 150 m mais n'éclairent pas la chaussée." },
  { c: "feux", q: "Par forte pluie, le feu de brouillard arrière est…", o: ["obligatoire", "conseillé", "interdit", "facultatif"], a: 2, e: "Interdit par forte pluie : il éblouit les conducteurs derrière." },
  { c: "feux", q: "Quels feux sont les plus adaptés par temps de pluie ?", o: ["Feux de position", "Feux de croisement", "Feux de route", "Feux de détresse"], a: 1, e: "Les feux de croisement sont les plus adaptés à la pluie." },
  { c: "feux", q: "Vous croisez un véhicule la nuit avec vos feux de route allumés. Vous…", o: ["gardez les feux de route", "passez en feux de croisement", "éteignez tout", "allumez les feux de détresse"], a: 1, e: "Il faut repasser en feux de croisement pour ne pas l'éblouir." },
  { c: "feux", q: "En cas de panne sur la bande d'arrêt d'urgence, on allume…", o: ["les feux de route", "les feux de détresse", "le feu de brouillard arrière", "rien"], a: 1, e: "Les « warning » signalent une situation anormale ou dangereuse." },
  { c: "stationnement", q: "Déposer un passager quelques secondes, conducteur au volant, c'est…", o: ["un stationnement", "un arrêt", "un véhicule immobilisé", "une infraction"], a: 1, e: "L'arrêt est momentané, le conducteur reste aux commandes ou à proximité." },
  { c: "stationnement", q: "Un véhicule bloqué à un feu rouge est…", o: ["à l'arrêt", "en stationnement", "immobilisé", "en infraction"], a: 2, e: "Immobilisé : ce n'est pas volontaire." },
  { c: "stationnement", q: "Hors agglomération, sur l'accotement, quelle largeur laisser aux piétons ?", o: ["0,5 m", "1 m", "1,5 m", "3 m"], a: 2, e: "Au minimum 1,5 m du côté extérieur de la voie." },
  { c: "stationnement", q: "Une ligne jaune discontinue en bordure de trottoir signifie…", o: ["arrêt et stationnement interdits", "arrêt possible, stationnement interdit", "stationnement payant", "aucune restriction"], a: 1, e: "Continue : arrêt et stationnement interdits. Discontinue : arrêt toléré, stationnement interdit." },
  { c: "stationnement", q: "Lequel de ces endroits n'interdit PAS l'arrêt ?", o: ["Un virage", "Un passage piétons", "Une place de parking signalée", "Un pont"], a: 2, e: "Virages, passages piétons, ponts et tunnels font partie des endroits interdits." },
  { c: "depassement", q: "En règle générale, on dépasse…", o: ["par la droite", "par la gauche", "des deux côtés", "jamais"], a: 1, e: "Le dépassement s'effectue par la gauche, sauf exceptions." },
  { c: "depassement", q: "Quel écart de vitesse minimum faut-il avec le véhicule dépassé ?", o: ["+5 km/h", "+10 km/h", "+20 km/h", "+50 km/h"], a: 2, e: "Au moins +20 km/h, sans dépasser la vitesse autorisée." },
  { c: "depassement", q: "À 90 km/h sur une route à double sens, quelle visibilité faut-il au minimum ?", o: ["100 m", "250 m", "500 m", "1 km"], a: 2, e: "Il faut voir au moins 500 m devant soi." },
  { c: "depassement", q: "Peut-on dépasser par la droite un véhicule qui a signalé qu'il tourne à gauche ?", o: ["Oui", "Non"], a: 0, e: "C'est l'une des exceptions autorisées." },
  { c: "depassement", q: "Avant de déboîter pour dépasser, il faut obligatoirement…", o: ["klaxonner", "mettre son clignotant", "allumer les feux de route", "freiner"], a: 1, e: "Signaler son intention est une obligation." },
  { c: "priorites", q: "Dans une intersection sans signalisation, la priorité est…", o: ["à gauche", "à droite", "au plus gros véhicule", "au plus rapide"], a: 1, e: "C'est la priorité à droite." },
  { c: "priorites", q: "Dans un rond-point, la priorité appartient aux véhicules…", o: ["venant de droite", "venant de gauche (déjà sur l'anneau)", "qui klaxonnent", "qui entrent"], a: 1, e: "Les véhicules engagés sur l'anneau, venant de gauche, sont prioritaires." },
  { c: "priorites", q: "Un agent règle la circulation alors que le feu est vert. Vous obéissez…", o: ["au feu", "à l'agent", "au panneau", "à la priorité à droite"], a: 1, e: "L'agent prime sur les feux, qui priment sur les panneaux, qui priment sur les règles générales." },
  { c: "priorites", q: "Un piéton est engagé sur la chaussée hors passage piéton. Il est…", o: ["en tort, vous passez", "prioritaire car vulnérable", "prioritaire seulement de jour", "non concerné par le code"], a: 1, e: "Le piéton présent sur la chaussée est prioritaire." },
  { c: "priorites", sign: "cedez", q: "Que vous impose ce panneau ?", o: ["Un arrêt obligatoire", "Céder le passage aux usagers de la route abordée", "Une route prioritaire", "Un sens interdit"], a: 1, e: "Triangle pointe en bas : cédez le passage, sans arrêt obligatoire si la voie est libre." },
  { c: "poids-lourds", q: "À partir de quel PTAC un véhicule est-il un poids lourd ?", o: ["1,5 t", "3,5 t", "7,5 t", "12 t"], a: 1, e: "Au-delà de 3,5 tonnes de PTAC." }
];
