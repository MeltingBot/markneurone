# Changelog

## 1.10.2 (2026-12-09)

- Tags : ajouter à un élément un tag du référentiel propose ses propriétés suggérées, comme dans ZeroNeurone. Les propriétés cochées sont ajoutées vides, sur un élément existant comme sur un élément en cours de création.
- Propriétés : un passage rattaché à une propriété restée vide la remplit. En mode « Existante », choisir une propriété vide affiche sa valeur, reprise du passage et modifiable. En mode « Nouvelle », une propriété vide de l'élément reste proposée et se remplit au lieu d'être ajoutée une seconde fois. La lecture des formulaires remplit de même une propriété vide de même nom.

## 1.10.1 (2026-11-28)

- Formulaires : un pied de page répété sur chaque page n'est plus lu ni signalé lorsqu'il se termine par le numéro de la page (« ... page 1/2 »). Seuls les vrais numéros de page sont ignorés : une ligne qui change par un autre nombre (un total) reste lue.
- Formulaires : les deux-points écrits entre un libellé et sa valeur côte à côte n'entrent ni dans le libellé ni dans la valeur.
- Formulaires : dans un formulaire dont les libellés sont écrits à côté de leur valeur, un libellé inconnu écrit ainsi juste sous un libellé laissé vide est proposé à part, décoché, au lieu de devenir la valeur du libellé vide.
- Exemples : modèle pour les extraits Pappers du registre national des entreprises.

Contribution d'ArGwaster (pull request n° 12).

## 1.10.0 (2026-11-28)

- Modèles de formulaire : un modèle se fait à partir des surlignages d'un document. Vous lisez et surlignez un exemplaire comme d'habitude (le nom d'une personne comme élément, son adresse comme propriété), puis « Faire un modèle de mes surlignages » en déduit le modèle. Il reprend le tag de l'élément, le nom et le type de chaque propriété, et l'élément auquel chaque propriété est rattachée, même écrite ailleurs dans le document. Les éléments bâtis comme celui que vous avez surligné sont trouvés aussitôt. Un surlignage qui ne répond à aucun libellé n'entre pas dans le modèle, et leur nombre est indiqué. Les informations que vous n'avez pas surlignées sont proposées décochées sur les documents suivants (`"checked": false` dans le fichier de modèle).
- Éditeur de modèle : le document encadre chaque rubrique et chaque élément trouvé, numéroté (« Associé 1 », « Associé 2 »). Le panneau montre ce que le modèle créera : les éléments trouvés sous leur nom, une ligne par information avec sa valeur dans le document, le nom de l'élément composé d'informations choisies dans une liste. Les réglages de lecture sont regroupés à part.
- Éditeur de modèle : un clic sur un texte du document propose ce qui s'y applique, en mots simples : reprendre une valeur comme propriété ou dans le nom de l'élément, dire qu'un nouvel élément commence ici ou qu'un titre n'en est pas un, déclarer une valeur vide. Les textes que le modèle ne lit pas sont signalés en jaune.
- Éditeur de modèle : une liste « À vérifier » signale ce qui ne tient pas dans le document ouvert (titre absent, rubrique sans élément, élément sans nom, éléments de même nom, information manquante dans un seul élément). Un clic mène à l'endroit concerné.
- Éditeur de modèle : les textes repris du document (titres, libellés, valeurs vides) sont listés avant l'enregistrement ou l'export, pour retirer ce qui serait une donnée de la pièce, comme un nom.
- Fiches en colonnes : une rubrique peut donner un élément par occurrence d'un libellé (les associés d'une société) au lieu d'un seul. Une valeur écrite sur plusieurs lignes, comme une adresse, est lue en entier. Un libellé et sa valeur écrits l'un à la suite de l'autre, sans deux-points, sont séparés là où la police change. Les informations d'une même rangée suivent l'ordre de lecture, de gauche à droite. Ces fiches sont reconnues à l'ouverture de l'éditeur.
- Modèles de formulaire : une rubrique peut commencer avec le document, sans titre (`"start": true`), pour un document sans titres ou dont les éléments précèdent le premier titre.

## 1.9.0 (2026-11-27)

- Formulaires : lecture des fiches en colonnes (`"layout": "columns"`), comme les fiches imprimées depuis une page web. Chaque valeur est rattachée au libellé placé à sa gauche, même écrit sur deux lignes, et plusieurs paires peuvent partager une rangée. Dans un tableau, une valeur est rattachée à l'en-tête de sa colonne. Ces fiches se lisent d'après les libellés du modèle, quelle que soit la police.
- Formulaires : libellé et valeur côte à côte sur la même ligne, sans deux-points, reconnus au changement de police (extrait Kbis). Une qualité écrite seule sur sa ligne (« Président ») peut ouvrir un bloc et devenir sa valeur, et le nom d'un lien peut reprendre une valeur du bloc (« {Qualité} de »).
- Formulaires : un champ du document ou une rubrique de texte peut envoyer sa valeur à l'élément d'une rubrique en blocs (`addTo`) plutôt qu'à l'élément qui porte le document. Une fiche qui décrit une personne ou un véhicule regroupe ainsi sur cet élément les informations réparties entre plusieurs rubriques.
- Formulaires : `{Libellé|line}` reprend la première ligne d'une valeur écrite sur plusieurs, pour nommer un élément d'après un nom suivi de la date et du lieu de naissance.
- Formulaires : un titre de rubrique suivi de deux-points et d'une date sur la même ligne ouvre bien sa rubrique. Un en-tête répété sur chaque page et qui descend sous la marge du haut est retiré en entier, au lieu d'être lu comme des libellés.
- Formulaires : les libellés sont comparés sans tenir compte de la forme de l'apostrophe.
- Exemples : modèles du certificat de cession d'un véhicule d'occasion (cerfa 15776) et de l'extrait Kbis, chacun avec un exemplaire fictif rempli.

## 1.8.3 (2026-11-25)

- Propriétés de lien : un passage surligné peut devenir une propriété du lien dont la fiche est ouverte (touche P). La fiche du lien affiche et modifie ses propriétés, et la source du lien renvoie au passage.

## 1.8.2 (2026-11-04)

- Plusieurs sources d'un même élément, lien ou événement sont séparées par « ; » au lieu d'un retour à la ligne, que l'export ANX (i2 Analyst's Notebook) refuse. Les sources déjà écrites sur plusieurs lignes restent lues.
- Export Obsidian (ZeroNeurone 2.89 et suivantes) : la source d'un passage devient un lien vers le document joint, ouvert à la page du passage pour un PDF.

## 1.8.1 (2026-10-31)

- Correctif : dans la version compilée du plugin, les champs d'un PDF à champs (textes, cases et boutons) restaient vides dans le lecteur, alors qu'ils s'affichaient en développement. La compilation renommait des propriétés internes de pdf.js, qui les lit par leur nom.

## 1.8.0 (2026-10-30)

- Formulaires : MarkNeurone lit les formulaires produits par un logiciel à l'aide d'un modèle, et propose pour chaque fait, personne ou objet l'élément et ses propriétés, avec la référence au passage d'où vient chaque valeur. Trois sortes de formulaires sont lues : les formulaires à libellés (la valeur sous son libellé ou après deux-points), les formulaires à cases (la valeur dans une case, son libellé imprimé dessous) et les PDF à champs.
- Formulaires : chaque bloc se valide séparément, ou bien l'on relit les blocs un par un puis « Ajouter les blocs relus » les crée en une fois. Les liens entre rubriques et le lien vers l'élément qui porte le document sont proposés, et les nouveaux éléments sont rangés sous le document sur le canvas.
- Formulaires : « Créer depuis ce document » analyse le PDF ouvert et propose un premier modèle, à ajuster dans l'éditeur de modèle avec l'aperçu direct des valeurs lues. Les modèles se gèrent depuis le lecteur (ouvrir, modifier, exporter, supprimer, importer) comme dans les réglages.
- Formulaires : champs composés (`{Jour}/{Mois}/{Année}`), champs lus sans être proposés, cases cochées, propriétés booléennes (un « Non » venu d'une case vide est proposé décoché), texte d'une rubrique versé dans la note de l'élément du document.
- Lecteur : la corbeille du panneau efface tous les surlignages d'un document et, sur demande, les éléments et liens créés uniquement depuis ce document.
- Lecteur : le panneau de droite s'élargit ou se rétrécit en tirant son bord gauche ; le document s'ajuste à la place restante.
- Deux modèles d'exemple avec des exemplaires fictifs dans `examples/forms/` (Cerfa 13750 et 15459).
- Correctif : dans un PDF à champs rempli par un logiciel, les cases et boutons cochés apparaissaient vides dans le lecteur alors que l'aperçu de ZeroNeurone les montrait cochés. Ils sont désormais dessinés d'après leur valeur.

## 1.7.2 (2026-10-29)

- Correctif : un numéro de téléphone surligné ne retrouvait pas l'élément existant quand celui-ci était écrit avec des espaces, des points ou en +33 (`06 39 98 41 17`, `06.39.98.41.17`, `+33 6 39 98 41 17`). Les numéros sont désormais comparés par leurs chiffres, sans toucher aux libellés du dossier.

## 1.7.1 (2026-10-25)

- Correctif : l'outil « Encadrer un passage » lisait mal un tableau quadrillé, souvent sans aucun texte exploitable. Les traits du tableau sont désormais effacés avant la reconnaissance, et le tableau est lu ligne par ligne.

## 1.7.0 (2026-10-23)

- Image : une image encadrée peut être rattachée à n'importe quel élément existant du dossier (« Rattacher à un élément existant »), et pas seulement à un élément dont le nom ressemble au libellé saisi. La création d'un nouvel élément reste proposée.
- Correctif : dans Firefox, la sélection d'un passage prenait des caractères voisins et le surlignage était décalé par rapport au texte. Le texte invisible posé sur la page utilise désormais une police de même largeur que celle du PDF (Times, Arial, Courier, Calibri, Cambria).

## 1.6.3 (2026-10-11)

- Correctif : après l'import d'un dossier dont un lien n'avait pas pu être recréé, le lecteur s'arrêtait en erreur à l'ouverture du document qui portait le surlignage de ce lien.

## 1.6.2 (2026-10-11)

- Correctif : dans le lecteur ouvert en fenêtre séparée, le texte ne pouvait pas être sélectionné. Le glisser déplaçait le document. Le clic sur un surlignage ou une suggestion restait aussi sans effet.

## 1.6.1 (2026-10-11)

- Correctif : sur certains navigateurs, l'ouverture d'un PDF dans le lecteur échouait avec « getOrInsertComputed is not a function ». MarkNeurone utilise désormais la version compatible de pdf.js.

## 1.6.0 (2026-10-10)

- Courriels : un fichier EML s'ouvre dans le lecteur. Il affiche l'expéditeur, les destinataires, la date et le sujet, puis le texte du message (la version texte, ou à défaut la version HTML) et les noms des pièces jointes. Un message transféré en pièce jointe est affiché à la suite. Le contenu des pièces jointes n'est pas lu.

## 1.5.1 (2026-10-10)

- Correctif : avec MarkNeurone installé, des boutons de ZeroNeurone disparaissaient (en haut du dossier : thème, côté du panneau, etc.). Les classes de mise en forme embarquées par le plugin passaient avant celles de ZeroNeurone ; elles passent désormais après.

## 1.5.0 (2026-10-10)

- Onglet Marqueur : section « Surlignages orphelins », qui retire en une fois, après confirmation, les surlignages dont l'élément, l'événement ou le lien a été supprimé.
- Image : une photo, une signature, un tampon ou un schéma d'un PDF peut servir de source à un élément (« Encadrer une image », touche I). Aucune reconnaissance du texte n'est lancée, le libellé se saisit à la main, et l'image découpée peut être jointe à l'élément, que ZeroNeurone affiche en miniature.
- Lecteur : « Encadrer un passage » et « Encadrer une image » sont aussi dans la barre d'outils, et plus seulement dans le menu du clic droit.
- OneNeurone (ZeroNeurone 2.64) : « Extraire avec OneNeurone » dans la barre d'outils du lecteur, et « Extraire la sélection avec OneNeurone » sur une sélection, lorsque OneNeurone est installé avec sa licence d'extraction. Le lecteur se réduit et le panneau de OneNeurone s'ouvre.
- OneNeurone : les éléments, liens et événements acceptés dans OneNeurone ont pour source leur passage du document, surligné, au lieu du document entier, lorsque MarkNeurone le retrouve. Les objets acceptés tous ensemble donnent des passages à vérifier (trait pointillé, mention « à vérifier »), à valider ou rejeter un par un dans la fiche.

## 1.4.1 (2026-10-09)

- MarkNeurone nécessite désormais ZeroNeurone 2.63 ou une version ultérieure.
- Dates : une date en chiffres est reconnue même lorsque la couche texte du PDF place des espaces autour des barres (« 07 / 07 / 2004 ») ou utilise des barres, tirets, chiffres ou caractères invisibles Unicode.
- Choix d'un élément : sans élément actif, la liste occupe la hauteur du panneau et montre plus de résultats. Les éléments de même nom indiquent combien d'autres le portent et affichent ce qui les distingue : propriétés dont la valeur diffère et éléments auxquels ils sont liés. Les candidats au rattachement font de même.
- Liens : utiliser la barre de défilement du document ne vide plus la sélection, ce qui empêchait de lier deux passages éloignés de plusieurs pages.
- Lecteur : Ctrl+molette, ou le pincement sur un pavé tactile, agrandit ou réduit le document en gardant en place le point sous le pointeur.
- Lecteur : le document se déplace en faisant glisser la marge grise autour des pages ou avec le bouton du milieu. Le bouton « Main » permet de le faire glisser n'importe où, sans sélectionner de texte.
- Lecteur : masquage du texte (bouton œil ou touche M) pour la confidentialité, sans rien enregistrer ; les pages deviennent des aplats gris non sélectionnables.
- Lecteur : la fiche se réduit en un bandeau, comme le panneau de ZeroNeurone, et se rouvre d'elle-même lorsqu'un formulaire s'affiche.
- Lecteur : ouverture dans une fenêtre séparée, pour travailler sur deux écrans ; zoom et position de lecture conservés, ZeroNeurone reste utilisable dans sa fenêtre.
- Lecteur : la ligne en haut de l'écran reste en place quand l'échelle change (loupe, ajustement à la largeur, fenêtre redimensionnée).
- Firefox : un mot sélectionné par double-clic garde toute sa sélection (la première lettre, voire tout le mot, se désélectionnait à l'apparition de la barre de gestes).
- Propriété date et heure : la fiche affiche et permet de modifier l'heure, qui n'apparaissait pas.
- Propriété date et heure : fuseau horaire de l'heure, comme pour les événements, à la création et dans la fiche (ZeroNeurone 2.62.4).
- Nouvel élément : il est placé dans la partie visible du canvas, même avec un zoom fort ; il pouvait apparaître hors de l'écran, ce qui se remarquait avec le lecteur dans une fenêtre séparée.
- Propriété, événement ou localisation sans élément choisi : sélectionner un autre passage abandonne le premier, dont le surlignage restait affiché.
- Choix d'un élément : les éléments du document ouvert viennent en premier. La recherche par référence (« 00347/2026 ») liste tous les documents qui portent cette référence, puis les éléments surlignés dans ces documents ; le survol affiche ces références.
- Dossier partagé : les surlignages et les références des documents sont transmis aux autres membres du dossier, et un lien de source vers un passage s'ouvre chez chacun d'eux. Deux analystes peuvent surligner le même document en même temps. Tous les membres doivent utiliser la même version de MarkNeurone. Le texte reconnu par l'OCR reste sur le poste qui l'a produit.

## 1.4.0 (2026-10-08)

- Événement : date de fin (« De » et « À »), à la création comme dans la fiche d'un événement existant. Lorsque le passage contient deux dates, la seconde, si elle est postérieure, remplit la fin.
- Événement : fuseau horaire des heures, comme dans ZeroNeurone 2.61, à la création comme dans la fiche. Les heures se saisissent telles qu'elles sont écrites dans le document ; le fuseau vaut pour le début et la fin et reste enregistré avec l'événement.
- Événement : une date sans heure est enregistrée à 00:00, que ZeroNeurone lit comme la journée entière, au lieu de midi.
- Événement : seul l'élément affiché est coché dans « Éléments concernés ». Les éléments surlignés dans la même phrase restent proposés, non cochés.
- Événement : la description n'est plus préremplie avec la phrase, qui dans un procès-verbal de forme tabulaire peut couvrir tout un bloc de texte. « Reprendre la phrase » l'insère sur demande.

## 1.3.1 (2026-10-07)

- Retirer le surlignage d'un événement, ou d'une propriété d'événement, retire aussi son lien de la source de l'événement, et plus seulement de celle de l'élément.

## 1.3.0 (2026-10-07)

- Propriété : un passage peut être rattaché à une propriété que l'élément, ou l'un de ses événements, a déjà (« Existante »), sans en modifier la valeur. Une propriété de même valeur que le passage est proposée d'emblée ; le rattachement attend la validation.

## 1.2.0 (2026-10-07)

- La source des objets créés est un lien : `[PV n° 00347/2026 p.3](mn:1a2b3c4d)`. Dans ZeroNeurone 2.62 et suivantes, le champ Source affiche la référence et la page, et un clic ouvre le lecteur sur le passage. Après une fusion d'éléments, chaque passage reste accessible depuis la source de l'élément résultant. Un lien vers un passage dont le surlignage ou le document a disparu est grisé.
- Une source par ligne : chaque passage ajouté à un élément, un lien ou un événement occupe sa propre ligne du champ Source, comme les sources réunies par une fusion dans ZeroNeurone. Retirer un surlignage ne retire que sa ligne, y compris dans une source écrite sur plusieurs lignes ; les sources séparées par « ; » restent lues.
- L'ancienne forme de source (`PV p.3 [mn:1a2b3c4d]`) n'est plus reconnue.
- Avant ZeroNeurone 2.62, le lien s'affiche en texte brut et le retour au passage passe par l'onglet « Marqueur ».

## 1.1.1 (2026-10-05)

- Identifiants belges, suisses et luxembourgeois activés pays par pays dans l'onglet « Reconnaissance » des réglages, désactivés par défaut. Les identifiants français restent toujours recherchés.
- Le tableau des tags et propriétés par type de suggestion ne montre que les types des pays cochés.
- Une plaque suisse n'est plus reconnue dans un numéro suivi d'autres chiffres (« LU 150 274 42 », numéro de TVA luxembourgeois).
- Documentation : MarkNeurone est présenté pour tout document rédigé, le procès-verbal étant un cas d'usage parmi d'autres. Le champ « Référence de la pièce » devient « Référence du document ».

## 1.1.0 (2026-10-05)

**Suggestions : Belgique, Suisse, Luxembourg**
- Belgique : numéro national et numéro BIS, numéro d'entreprise BCE (y compris en numéro de TVA BE et sous l'ancienne forme à 9 chiffres), téléphones fixes et GSM, plaques (1-ABC-234 et formes antérieures).
- Suisse : numéro AVS, IDE (CHE), téléphones, plaques (canton et numéro), montants en francs suisses.
- Luxembourg : matricule national, numéro de TVA, numéro RCS. Les téléphones luxembourgeois sont reconnus au format international.
- Clés de contrôle vérifiées pour ces numéros. Un numéro écrit sans sa présentation habituelle n'est signalé que si sa clé est juste.
- Septante, huitante, octante et nonante dans les dates écrites en toutes lettres.
- Numéro de PV belge proposé comme référence de la pièce.
- Les types de suggestion ajoutés par une nouvelle version reçoivent leur tag et leur propriété par défaut, sans modifier les réglages déjà enregistrés.

## 1.0.0 (2026-10-05)

Première version. Documentation utilisateur dans `user_doc/`.

**Lecture**
- Lecteur affiché dans une fenêtre de ZeroNeurone, qui peut être réduite pour revenir au canvas.
- PDF avec PDF.js : couche texte sélectionnable, zoom, ajustement à la largeur.
- PDF numérisés : OCR en arrière-plan avec Tesseract.js et le modèle français `fast` embarqué, interruptible, mis en cache avec le dossier.
- DOCX, ODT, TXT (UTF-8 ou Windows-1252) et Markdown, affichés comme une feuille de texte.
- Recherche dans tout le document (Ctrl+F), texte reconnu compris.
- Relecture d'une sélection à haute résolution, ligne par ligne.
- Passage encadré à la souris (clic droit ou touche Z), relu à haute résolution.
- Encre de couleur (tampons) retirée de l'image avant la reconnaissance.
- Image du passage dans le formulaire lorsque la lecture est douteuse ou que le passage est encadré, pour corriger la lecture ; texte lu par l'OCR conservé à côté du texte validé.
- Correction de la sélection de texte : le passage du pointeur sur un interligne ne sélectionne plus la fin de la page.

**Création d'objets dans le graphe**
- Création d'éléments, de propriétés, d'événements et de localisations à partir d'un passage (touches E, P, V, G ou clic droit).
- Éléments existants de nom proche proposés lors de la création, sans rattachement automatique.
- Propriétés des huit types de ZeroNeurone (texte, numérique, date, date et heure, booléen, choix, pays, lien), avec la saisie propre à chacun ; une nouvelle propriété est enregistrée dans le dossier et associée aux tags de l'élément, comme dans ZeroNeurone. Le pays ou l'option lus dans le passage sont proposés.
- Recherche de l'élément concerné pour une propriété, un événement, une localisation, les extrémités d'un lien ou le rattachement d'un passage orphelin : libellé et valeurs des propriétés, sans tenir compte de la casse ni des accents. L'élément affiché peut être changé pendant la saisie.
- Dates et heures lues dans la phrase, y compris écrites en toutes lettres.
- Événements : description détaillée modifiable à la création (préremplie avec la phrase du passage) et dans la fiche ; propriétés propres à l'événement, comme dans ZeroNeurone. Une propriété lue dans un passage peut être rattachée à l'élément ou à l'un de ses événements.
- Liens entre deux surlignages (Ctrl+clic puis L), avec un libellé saisi par l'utilisateur ; rien n'est déduit du texte qui sépare les deux passages.
- Mode verbe, en option (réglages, onglet « Liens ») : surligner les mots d'une relation puis L propose comme extrémités les éléments surlignés les plus proches avant et après dans la phrase ; les extrémités se corrigent dans le formulaire.
- Liens possibles signalés dans la marge, en option et désactivés par défaut : deux éléments surlignés dans la même phrase ou le même paragraphe et pas encore liés. Un clic ouvre le formulaire de lien prérempli ; « Ne plus proposer » écarte le couple pour ce document.
- Fiche de l'élément sur le modèle du panneau de ZeroNeurone, tags et couleurs de tags compris.
- Sans sélection, la fiche liste les éléments surlignés dans le document, dans l'ordre du texte, avec une recherche ; un clic ouvre l'élément et va à son premier passage.
- Cotation de l'élément ou du lien dans la fiche, selon le modèle d'évaluation du dossier : niveau de confiance, grille Europol ou grille Amirauté / OTAN.
- Localisation avec le sélecteur de carte de ZeroNeurone.

**Suggestions**
- Repérage des noms des éléments du dossier (casse, accents, ordre inversé, initiale) et des motifs : téléphones, plaques, IBAN, SIRET, NIR, e-mails, URL, adresses IP, adresses Bitcoin et Ethereum, montants, dates.
- Traitement une par une (création, propriété, événement, localisation, ou Ignorer), avec tag et clé de propriété proposés selon le type.
- Signalement des clés de contrôle invalides.
- Suggestions masquées à la première ouverture d'un document, choix conservé par document.

**Onglet « Marqueur »**
- Passages de l'élément ou du lien sélectionné, dans tous les documents du dossier, dans le panneau de droite de ZeroNeurone ; un clic ouvre le document sur le passage.

**Réglages**
- Fenêtre de réglages depuis la carte du plugin : tags proposés, ordre et couleur, propriétés lues comme alias, tag et clé proposés par type de suggestion, retrait de l'encre de couleur avant l'OCR, nom des nouveaux éléments proposé en majuscules. Réglages communs à tous les dossiers.

**Traçabilité**
- Référence au passage d'origine enregistrée dans la source des éléments, des liens et des événements.
- Référence de la pièce (par exemple « PV n° 00347/2026, pièce n° 2 ») saisie dans le lecteur et reprise dans la source à la place du nom du fichier. Le plugin propose celle qu'il lit en tête de première page. Après un changement, il propose de mettre à jour les sources déjà écrites, sans toucher à ce que l'utilisateur y a saisi. La référence nomme le document dans le titre du lecteur et dans l'onglet « Marqueur ». Elle est incluse dans l'export.
- Prise en compte des fusions et suppressions d'éléments : les annotations sans élément sont conservées et peuvent être rattachées.
- Annotations et texte reconnu inclus dans l'export ZIP de ZeroNeurone et rattachés à l'import.
- Contrôle des annotations et du texte reconnu à l'import d'une archive : les données mal formées sont écartées, et un fichier de texte reconnu illisible n'empêche plus l'import des annotations.
- Suppression d'un document : son texte reconnu est effacé, ses surlignages sont conservés et un message l'indique. L'onglet « Marqueur » liste les documents supprimés dont des surlignages sont conservés et permet de les effacer. L'export n'inclut que les documents présents dans le dossier.
- Effacement du texte reconnu d'un document depuis le lecteur, avec confirmation.

**Distribution**
- Licence de MarkNeurone et des composants inclus placée en tête du fichier `markneurone.js`, la minification retirant les mentions de licence des bibliothèques.

**Outils**
- Banc d'essai OCR autonome, avec génération de procès-verbaux fictifs dégradés.
