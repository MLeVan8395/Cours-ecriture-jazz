// Le cours. {{nom}} insère un exemple gravé et jouable (liste EX plus bas).
const EX = {
  tess: {parts: ['A3:2 G5:2', 'E3:2 F5:2', 'Bb2:2 C5:2', 'F2:2 G4:2', 'C2:2 F4:2'], ins: ['trompette', 'alto', 'tenor', 'trombone', 'baryton'], arm: 0, g: '', vue: 'cond', l: 'Tessitures confortables, en sons réels : de la note grave à la note aiguë.'},
  transpo: {parts: ['C5:4', 'C4:4', 'C4:4', 'C4:4', 'C4:4'], ins: ['trompette', 'alto', 'tenor', 'trombone', 'baryton'], arm: 0, g: '', vue: 'ecrit', l: 'Tout le monde joue un Do réel. Voici ce que chacun lit.'},
  guides: {parts: ['F4:4 F4:4 E4:4', 'C4:4 B3:4 B3:4', 'D3:4 G2:4 C3:4'], ins: ['tenor', 'trombone', 'baryton'], po: 'ouvert3', arm: 0, g: 'Dm7 | G7 | Cmaj7', l: 'La basse en bas ; au-dessus, seulement la 3ce et la 7e de chaque accord.'},
  analyse: {m: 'E5:1 D5:1 C5:1 B4:1 | A4:1 G4:1 F4:1 E4:1', g: 'Cmaj7 | Cmaj7', tech: 'seule', nb: 2, arm: 0, l: 'La gamme de C sur Cmaj7. Mi, Do, Si, Sol : notes de l\'accord. Ré (9e) et La (6te) : couleurs. Fa : note de passage.'},
  noires: {m: 'r:1 A4:1 C5:.5 D5:.5 C5:1 | A4:1 F4:1 r:2 | r:.5 C5:1 A4:.5 C5:1 A4:1 | F4:4', g: 'F7 | Bb7 | F7 | F7', tech: 'seule', nb: 2, arm: -1, ryth: 1, l: 'Chaque noire porte son articulation : point, tiret ou chapeau. Écoute la différence de longueur.'},
  unis: {m: 'r:.5 A4:.5 C5:.5 D5:.5 C5:1 A4:1 | r:.5 Ab4:.5 C5:.5 D5:.5 C5:1 Ab4:1', g: 'F7 | Bb7', tech: 'unisson', nb: 2, arm: -1, ryth: 1, l: 'Unisson : trompette et ténor sur les mêmes sons.'},
  deux: {m: 'r:.5 A4:.5 C5:.5 D5:.5 C5:1 A4:1 | r:.5 Ab4:.5 C5:.5 D5:.5 C5:1 Ab4:1', g: 'F7 | Bb7', tech: 'deux', nb: 2, arm: -1, ryth: 1, l: 'Le même riff à deux voix.'},
  contre: {m: 'A4:1 C5:1 D5:1 F5:1 | E5:1 D5:1 B4:2 | G4:1 B4:1 D5:1 E5:1 | D5:4', g: 'Dm7 | G7 | Cmaj7 | Cmaj7', tech: 'tapis', nb: 2, arm: 0, ryth: 1, l: 'La trompette chante, le ténor tient les notes guides.'},
  trois: {m: 'A4:2 C5:2 | B4:2 D5:2 | B4:2 G4:2 | E5:4', g: 'Dm7 | G7 | Cmaj7 | Cmaj7', tech: 'serre3', nb: 3, arm: 0, ryth: 1, l: 'Trois voix serrées : la mélodie, la 3ce, la 7e.'},
  troisS: {m: 'D5:4 | D5:4 | E5:4', g: 'Dm7 | G7 | Cmaj7', tech: 'serre3', nb: 3, arm: 0, l: 'Version serrée.'},
  troisO: {m: 'D5:4 | D5:4 | E5:4', g: 'Dm7 | G7 | Cmaj7', tech: 'ouvert3', nb: 3, arm: 0, l: 'Version ouverte : la 2e voix est descendue d\'une octave.'},
  quatre: {m: 'C5:2 A4:2 | B4:2 G4:2 | G4:2 B4:2 | C5:4', g: 'Dm7 | G7 | Cmaj7 | C6', tech: 'serre4', nb: 4, arm: 0, ryth: 1, l: 'Quatre voix serrées sur un II-V-I.'},
  saints: {m: 'r:1 F4:1 A4:1 Bb4:1~d | C5:4 | r:1 F4:1 A4:1 Bb4:1~d | C5:4', g: 'F6 | F6 | F6 | F6', tech: 'serre4', nb: 4, arm: -1, ryth: 1, l: 'When the Saints (traditionnel) : le Si♭ de passage reçoit un accord diminué.'},
  gamme: {m: 'C5:1 B4:1~d A4:1 Ab4:1~d | G4:1 F4:1~d E4:2', g: 'C6 | C6', tech: 'serre4', nb: 4, arm: 0, l: 'La gamme harmonisée : C6 et diminué, en alternance.'},
  chrom: {m: 'r:1 G#4:.5~c A4:1.5 C5:1 | B4:.5~c C5:3.5', g: 'F7 | F7', tech: 'serre4', nb: 4, arm: -1, ryth: 1, l: 'Approche chromatique : tout l\'accord glisse d\'un demi-ton.'},
  d0: {m: 'C5:4 | B4:4 | B4:4', g: 'Dm7 | G7 | Cmaj7', tech: 'serre4', nb: 4, arm: 0, l: 'Position serrée.'},
  d2: {m: 'C5:4 | B4:4 | B4:4', g: 'Dm7 | G7 | Cmaj7', tech: 'drop2', nb: 4, arm: 0, l: 'Drop 2.'},
  d3: {m: 'C5:4 | B4:4 | B4:4', g: 'Dm7 | G7 | Cmaj7', tech: 'drop3', nb: 4, arm: 0, l: 'Drop 3.'},
  d24: {m: 'C5:4 | B4:4 | B4:4', g: 'Dm7 | G7 | Cmaj7', tech: 'drop24', nb: 4, arm: 0, l: 'Drop 2 et 4.'},
  cinq: {m: 'r:.5 A4:.5 C5:.5 D5:.5 C5:1 A4:1 | r:.5 Ab4:.5 C5:.5 D5:.5 C5:1 Ab4:1', g: 'F7 | Bb7', tech: 'double', nb: 5, arm: -1, ryth: 1, l: 'Mélodie doublée à l\'octave par le baryton.'},
  cinqd: {m: 'F5:2 D5:2 | D5:2 B4:2 | D5:2 E5:2 | G5:4', g: 'Dm7 | G7 | Cmaj7 | C6', tech: 'ddrop2', nb: 5, arm: 0, ryth: 1, l: 'Mélodie doublée et drop 2.'},
  spread: {m: 'F5:4 | E5:4 | D5:4 | B4:4', g: 'Dm7 | G7 | Cmaj7 | Cmaj7', tech: 'spread', nb: 5, arm: 0, tempo: 66, l: 'Cinq notes différentes, bien étalées, avec la fondamentale au baryton.'},
  quartes: {m: 'r:2 B4:1.5 A4:.5 | A4:4', g: 'Dm7 | Dm7', tech: 'quartes', nb: 5, arm: 0, ryth: 1, tempo: 138, l: 'Une 3ce puis des quartes, en parallèle, sur Dm7.'},
  tapis: {m: 'A4:1 D5:1 F5:2 | E5:1 D5:1 B4:2 | B4:1 D5:1 E5:2 | C5:4', g: 'Dm7 | G7 | Cmaj7 | Am7', tech: 'tapis', nb: 4, arm: 0, ryth: 1, l: 'La trompette joue la mélodie, les trois autres tiennent l\'harmonie.'},
  reponse: {parts: ['A4:1 C5:1.5 A4:1.5 | r:4 | Ab4:1 C5:1.5 Ab4:1.5 | r:4', 'r:4 | r:.5 Eb4:.5 r:1 Eb4:1 r:1 | r:4 | r:.5 D4:.5 r:1 D4:1 r:1', 'r:4 | r:.5 A3:.5 r:1 A3:1 r:1 | r:4 | r:.5 Ab3:.5 r:1 Ab3:1 r:1'], ins: ['trompette', 'tenor', 'trombone'], po: 'ouvert3', arm: -1, g: 'F7 | F7 | Bb7 | Bb7', ryth: 1, l: 'Question à la trompette, réponse en accords courts.'},
  plan: {id: 'blues', nb: 4, l: 'Un chorus de blues : 4 mesures à l\'unisson, 4 en position serrée, 4 en drop 2. L\'intensité monte sans changer la mélodie.'}
};
const COURS = [
  {n: 1, p: 'Avant d\'écrire', t: 'Les instruments à vent', h: `
<p>Écrire pour des vents, c'est écrire pour des gens qui respirent, qui se fatiguent et qui ne lisent pas tous la même note. Dans cet atelier, la section compte de deux à cinq musiciens : <b>trompette, sax alto, sax ténor, trombone, sax baryton</b>.</p>
{{tess}}
<p>Un instrument peut aller plus loin, surtout avec un musicien avancé. Reste dans ces limites pour des élèves : l'aigu de la trompette et du trombone fatigue vite.</p>
<h3>Les instruments transpositeurs</h3>
<p>Quand un saxophone alto lit Do, on entend Mi♭. On dit qu'il est « en Mi♭ ». Pour lui faire jouer la bonne note, il faut écrire plus haut que le son réel :</p>
<table><tr><th>Instrument</th><th>Ton</th><th>On écrit</th></tr>
<tr><td>Trompette</td><td>Si♭</td><td>une 2de majeure au-dessus</td></tr>
<tr><td>Sax ténor</td><td>Si♭</td><td>une 9e majeure au-dessus (octave + 2de)</td></tr>
<tr><td>Sax alto</td><td>Mi♭</td><td>une 6te majeure au-dessus</td></tr>
<tr><td>Sax baryton</td><td>Mi♭</td><td>une 13e majeure au-dessus (octave + 6te), en clé de Sol</td></tr>
<tr><td>Trombone</td><td>Ut</td><td>la note réelle, en clé de Fa</td></tr></table>
{{transpo}}
<p><b>L'armure change aussi.</b> Si♭ : deux dièses de plus (ou deux bémols de moins). Mi♭ : trois dièses de plus. Un morceau en F (un bémol) se lit en G (un dièse) à la trompette et en D (deux dièses) à l'alto.</p>
<p class="retenir"><b>À retenir.</b> On compose toujours en <b>sons réels</b>. La transposition se fait à la fin, quand l'arrangement est terminé.</p>`},
  {n: 2, p: 'Avant d\'écrire', t: 'Les accords et les notes guides', h: `
<p>Dans un accord de quatre sons, toutes les notes n'ont pas la même importance.</p>
<ul><li>La <b>fondamentale</b> : le bassiste la joue déjà.</li><li>La <b>5te</b> : elle ne dit presque rien (sauf si elle est altérée).</li><li>La <b>3ce</b> dit si l'accord est majeur ou mineur. La <b>7e</b> dit de quelle famille il est. Ce sont les <b>notes guides</b>.</li></ul>
<p>Avec deux notes, on entend donc tout l'accord :</p>
{{guides}}
<p>Regarde le mouvement : sur un II-V-I, la 7e de Dm7 (Do) descend d'un demi-ton sur la 3ce de G7 (Si). L'autre note ne bouge pas. À l'accord suivant, les rôles s'échangent.</p>
<h3>Les couleurs</h3>
<p>Au-delà de la 7e, on ajoute des couleurs : 9e, 11e, 13e. Dans l'écriture pour vents, une couleur <b>prend la place</b> d'une note moins utile :</p>
<table><tr><th>Couleur</th><th>Remplace</th><th>Sur quels accords</th></tr>
<tr><td>9e</td><td>la fondamentale</td><td>majeur, mineur, dominante</td></tr>
<tr><td>13e</td><td>la 5te</td><td>dominante</td></tr>
<tr><td>11e</td><td>la 5te</td><td>mineur</td></tr>
<tr><td>♯11</td><td>la 5te</td><td>majeur, dominante</td></tr>
<tr><td>♭9, ♯9, ♭13</td><td>fondamentale ou 5te</td><td>dominante seulement</td></tr></table>
<p class="attention"><b>Attention.</b> Pas de ♭9 sur un accord mineur : elle frotte avec la fondamentale. Prends la 11e. Sur un m7♭5, prends la 11e aussi ; la 9e naturelle (m9♭5) convient quand l'accord vient du mineur mélodique.</p>`},
  {n: 3, p: 'Avant d\'écrire', t: 'Analyser la mélodie', h: `
<p>Avant d'ajouter une seule voix, prends la mélodie et regarde chaque note <b>par rapport à l'accord</b>. Il y a trois cas.</p>
<ol><li><b>Note de l'accord</b> (fondamentale, 3ce, 5te, 7e) : harmonise-la avec l'accord.</li><li><b>Couleur</b> (9e, 11e, 13e…) : pareil, elle remplace une note de l'accord.</li><li><b>Note de passage</b> : elle est courte et va vers la suivante. Elle recevra un accord de passage (chapitre 9).</li></ol>
{{analyse}}
<p>Le Fa sur Cmaj7 est la note délicate : tenue longtemps, elle frotte avec le Mi. En passage, aucun problème.</p>
<h3>Quelles notes harmoniser ?</h3>
<p>Repère les <b>notes cibles</b> : les longues, les accentuées, celles qui anticipent un temps fort. Soigne-les d'abord. Les petites notes entre deux cibles viennent ensuite.</p>
<h3>Le phrasé swing : articuler chaque noire</h3>
<p>Une noire peut être courte ou longue, et c'est elle qui fait swinguer la phrase. Si la partition ne dit rien, chaque musicien choisit et la section n'est plus ensemble. <b>Toute noire reçoit donc une articulation</b> :</p>
<table><tr><th>Signe</th><th>Jeu</th><th>Où, en général</th></tr>
<tr><td>• point</td><td>courte, « dit »</td><td>noire sur le temps, suite de noires, fin de phrase avant un silence</td></tr>
<tr><td>– tiret</td><td>tenue sur toute sa valeur, « dah »</td><td>noire qui mène à des croches ou à une note longue ; ballade</td></tr>
<tr><td>^ chapeau</td><td>courte et accentuée, « dat »</td><td>noire syncopée, placée entre deux temps</td></tr></table>
{{noires}}
<p>Ce sont des points de départ : chante la phrase, puis choisis. Toute la section joue la même articulation.</p>
<p class="retenir"><b>Méthode.</b> 1. Écris les accords au-dessus. 2. Note le rôle de chaque note de la mélodie. 3. Entoure les notes cibles. 4. Articule chaque noire. 5. Seulement après, choisis le nombre de voix.</p>`},
  {n: 4, p: 'À deux voix', t: 'Unisson, 3ces et 6tes', h: `
<h3>L'unisson n'est pas une absence d'arrangement</h3>
<p>Trompette et ténor à l'unisson (ou à l'octave) : c'est le son de beaucoup de thèmes de be-bop et de hard bop. La mélodie est puissante, claire, et la suite paraîtra plus riche quand les voix s'ouvriront.</p>
{{unis}}
<h3>La 2e voix en 3ces et en 6tes</h3>
<ol><li>Essaie la <b>3ce</b> sous la mélodie. Est-elle dans l'accord (ou une bonne couleur) ? Garde-la.</li><li>Sinon, essaie la <b>6te</b>.</li><li>Si aucune ne marche, prends une note guide à la quarte ou au triton.</li></ol>
{{deux}}
<p>Entre deux solutions justes, choisis celle qui fait entendre la 3ce ou la 7e de l'accord : à deux voix, il faut en dire beaucoup avec peu de notes.</p>
<p class="attention"><b>Attention.</b> Quartes, quintes et octaves isolées sonnent creux au milieu d'une suite de 3ces. Évite-les sur les notes cibles.</p>`},
  {n: 5, p: 'À deux voix', t: 'Le contrechant', h: `
<p>Deuxième façon d'écrire à deux : la 2e voix ne suit plus le rythme de la mélodie. Elle a sa propre ligne, plus lente. C'est du contrepoint, avec les notes guides comme point de départ.</p>
{{contre}}
<p><b>Comment faire.</b></p>
<ol><li>Pour chaque accord, choisis la 3ce ou la 7e.</li><li>Va de l'une à l'autre par le plus petit mouvement possible.</li><li>Reste sous la mélodie, sans la croiser.</li><li>Quand la ligne est juste, anime-la : une anticipation, une note de passage, un petit motif quand la mélodie se repose.</li></ol>
<p class="retenir"><b>À retenir.</b> Quand la mélodie bouge, le contrechant tient. Quand la mélodie tient, le contrechant bouge.</p>`},
  {n: 6, p: 'À trois voix', t: 'Trois voix serrées', h: `
<p>Trompette, ténor (ou alto), trombone : la section la plus courante du petit ensemble. Avec trois voix, la règle est simple :</p>
<p class="retenir"><b>Mélodie + 3ce + 7e.</b> Si la mélodie est déjà la 3ce ou la 7e, complète avec la 5te ou une couleur (9e, 13e).</p>
{{trois}}
<p>Place les deux notes <b>juste sous</b> la mélodie, au plus près. Sur un accord parfait (F, Bb…), utilise simplement les trois notes de l'accord.</p>
<h3>Le demi-ton sous la mélodie</h3>
<p>Quand la mélodie est la fondamentale d'un accord maj7, la 7e majeure se retrouve un demi-ton dessous, et la mélodie s'entend mal. Remplace la 7e par la <b>6te</b> : sur Cmaj7 avec Do à la mélodie, écris Do-La-Mi.</p>`},
  {n: 7, p: 'À trois voix', t: 'Trois voix ouvertes', h: `
<p>Prends la version serrée et descends la <b>2e voix d'une octave</b>. Les mêmes notes occupent alors plus d'espace.</p>
{{troisS}}
{{troisO}}
<p>Deux avantages : la section paraît plus grosse qu'elle n'est, et le trombone retrouve son bon registre. C'est la bonne solution quand la mélodie monte au-dessus du Do du 3e interligne.</p>
<p><b>Serré ou ouvert ?</b> Serré : léger, précis, bon pour les phrases rapides. Ouvert : large, chantant, bon pour les notes longues et les fins de phrase.</p>
<p class="attention"><b>Attention au grave.</b> Des intervalles serrés deviennent confus en bas. Repère simple : pas de 2de sous le Mi du 3e interligne de la clé de Fa, pas de 3ce mineure sous le Do du 2e interligne.</p>`},
  {n: 8, p: 'À quatre voix', t: 'Quatre voix serrées', h: `
<p>C'est l'écriture de base du big band, celle des sections de saxophones de l'époque swing. Les quatre notes de l'accord tiennent dans une octave, sous la mélodie.</p>
{{quatre}}
<p><b>Comment faire.</b> Pars de la mélodie et descends : prends chaque note de l'accord dans l'ordre, sans en sauter. Sur Dm7 avec Do à la mélodie : Do, La, Fa, Ré.</p>
<h3>Trois réglages</h3>
<ul><li>Sur un accord majeur, <b>la 6te remplace la 7e</b> quand la mélodie est la fondamentale. Beaucoup d'arrangeurs prennent la 6te partout pour un son swing.</li><li>Une <b>9e</b> à la mélodie remplace la fondamentale. Une <b>13e</b> remplace la 5te.</li><li>Tu peux aussi glisser une couleur à l'intérieur : 9e au lieu de la fondamentale, si elle n'est pas à un demi-ton de la voix du dessus.</li></ul>
<p>Toutes les voix ont le même rythme que la mélodie et vont dans la même direction. Les quintes parallèles, interdites dans le choral, sont normales ici : on n'entend pas quatre lignes, mais une mélodie épaissie.</p>`},
  {n: 9, p: 'À quatre voix', t: 'Harmoniser les notes de passage', h: `
<p>Que faire d'une note qui n'est pas dans l'accord ? Voici les deux solutions les plus utiles.</p>
<h3>1. L'accord diminué</h3>
<p>Sur C6 (Do Mi Sol La), les notes de passage sont Si, Ré, Fa, La♭ : elles forment justement un accord diminué, Bdim7. C'est G7♭9 sans sa fondamentale : on alterne donc repos et tension.</p>
{{gamme}}
<p>Le principe marche partout : sur Dm7, le diminué est Do♯ Mi Sol Si♭ (A7♭9 sans fondamentale). En pratique, empile des 3ces mineures sous la note de passage.</p>
{{saints}}
<h3>2. L'approche chromatique</h3>
<p>La note de passage est à un demi-ton de la suivante ? Décale <b>tout l'accord d'arrivée</b> d'un demi-ton. Chaque musicien fait le même petit glissement.</p>
{{chrom}}
<p class="retenir"><b>Ordre de travail.</b> Écris d'abord tous les accords des notes cibles. Reviens ensuite sur les notes de passage : elles dépendent de l'accord où elles arrivent.</p>`},
  {n: 10, p: 'À quatre voix', t: 'Ouvrir les voix : les drops', h: `
<p>« Drop » veut dire « laisser tomber ». On part de la position serrée et on descend une ou deux voix d'une octave. On compte les voix <b>à partir du haut</b>.</p>
{{d0}}{{d2}}{{d3}}{{d24}}
<table><tr><th>Écriture</th><th>Son</th><th>Quand l'utiliser</th></tr>
<tr><td>Serré</td><td>compact, incisif</td><td>phrases rapides, mélodie entre le Fa du 1er interligne et le Do du 3e (clé de Sol)</td></tr>
<tr><td>Drop 2</td><td>chaud, équilibré</td><td>mélodie plus haute, tempo moyen, ballade</td></tr>
<tr><td>Drop 3</td><td>creusé au milieu</td><td>notes longues, trombone bien détaché</td></tr>
<tr><td>Drop 2 et 4</td><td>très large</td><td>tenues, fins de phrase, tutti majestueux</td></tr></table>
<p>Si tu joues de la guitare, tu connais déjà les drop 2 et drop 3 : ce sont les accords à quatre sons les plus courants sur le manche.</p>
<p class="attention"><b>Vérifie les ♭9.</b> En ouvrant, une 7e majeure peut se retourner en ♭9 entre deux voix (sur Cmaj7, un Do au-dessus d'un Si grave). Remplace alors la fondamentale par la 9e, ou la 7e par la 6te.</p>`},
  {n: 11, p: 'À cinq voix', t: 'La mélodie doublée', h: `
<p>Cinq musiciens, mais seulement quatre notes dans l'accord ? Première solution : le cinquième <b>double la mélodie une octave plus bas</b>.</p>
{{cinq}}
<p>C'est le son classique des cinq saxophones : la mélodie est entendue deux fois, elle ressort même dans un tutti. On parle aussi de « soli » quand toute la section joue ainsi une longue phrase.</p>
<h3>La même chose en drop 2</h3>
<p>Dès que la mélodie monte, descends la 2e voix d'une octave. De haut en bas : mélodie, 3e voix, 4e voix, mélodie à l'octave, 2e voix à l'octave.</p>
{{cinqd}}`},
  {n: 12, p: 'À cinq voix', t: 'L\'écriture écartée', h: `
<p>Deuxième solution : <b>cinq notes différentes</b>, bien étalées, avec la fondamentale en bas (en anglais, « spread »). C'est l'écriture des ballades, des introductions et des accords tenus.</p>
{{spread}}
<p><b>Construis de bas en haut :</b></p>
<ol><li><b>Baryton</b> : la fondamentale, entre le Do sous la clé de Fa et le Fa de la 4e ligne.</li><li><b>Trombone et ténor</b> : 3ce et 7e, au moins une quinte au-dessus de la basse.</li><li><b>Alto</b> : une couleur, 9e, 13e ou 5te.</li><li><b>Trompette</b> : la mélodie.</li></ol>
<p>Ici, contrairement à l'écriture serrée, on retrouve les habitudes de l'harmonie classique : garde les notes communes, bouge par petits intervalles, évite les trous de plus d'une octave entre les quatre voix du haut.</p>
<p>Avec quatre musiciens et une contrebasse, retire la fondamentale : la basse s'en charge.</p>`},
  {n: 13, p: 'À cinq voix', t: 'Les accords en quartes', h: `
<p>Jusqu'ici, les accords étaient bâtis en 3ces. En jazz modal, on empile plutôt des <b>quartes</b>. Le son est ouvert, flottant, moderne.</p>
<p>La disposition la plus connue vient de <i>So What</i> (Miles Davis, 1959) : de haut en bas, une 3ce majeure puis trois quartes justes.</p>
{{quartes}}
<p>Quand un accord dure longtemps (huit mesures de Dm7, par exemple), promène cette forme avec la mélodie, en restant dans les notes de l'armure. Les voix sont parallèles et aucune n'a besoin de se résoudre.</p>
<p class="attention"><b>Attention.</b> Certaines notes de mélodie créent une ♭9 à l'intérieur (en Dm7, un Do ou un Fa à la mélodie). L'atelier te le signale dans le studio.</p>`},
  {n: 14, p: 'L\'arrangement', t: 'Tapis, riffs et réponses', h: `
<p>Un bon arrangement ne fait pas jouer tout le monde tout le temps en bloc. Les vents peuvent aussi <b>accompagner</b>.</p>
<h3>Le tapis</h3>
<p>Des notes longues sous un soliste ou un chanteur. Prends 3ce, 7e et une couleur, dans le médium, et bouge le moins possible. Reste <b>sous</b> la mélodie.</p>
{{tapis}}
<h3>Question et réponse</h3>
<p>Un instrument joue une phrase, la section répond dans le silence. C'est la base du blues et du gospel.</p>
{{reponse}}
<h3>Le riff</h3>
<p>Une courte phrase répétée. Écris-la avec peu de notes pour qu'elle passe sur plusieurs accords, en ajustant une note si besoin (La sur F7, La♭ sur Bb7). Superpose deux riffs différents, un aux saxophones, un aux cuivres : tu obtiens la montée finale d'un chorus de big band.</p>`},
  {n: 15, p: 'L\'arrangement', t: 'Construire la forme', h: `
<p>Tu as maintenant une palette de textures. Arranger, c'est décider <b>laquelle vient quand</b>.</p>
{{plan}}
<h3>Un plan qui marche</h3>
<table><tr><th>Partie</th><th>Idée</th><th>Texture possible</th></tr>
<tr><td>Introduction</td><td>4 ou 8 mesures, un motif du thème ou la fin de la grille</td><td>riff à l'unisson, accords écartés</td></tr>
<tr><td>Thème, 1re fois</td><td>présenter simplement</td><td>unisson, ou soliste + tapis</td></tr>
<tr><td>Thème, 2e fois</td><td>enrichir</td><td>3 ou 4 voix serrées</td></tr>
<tr><td>Solos</td><td>laisser de la place</td><td>rien au 1er chorus, tapis ou riff au 2e</td></tr>
<tr><td>Chorus arrangé</td><td>le sommet : tout le monde, plus haut, plus fort</td><td>5 voix, mélodie doublée</td></tr>
<tr><td>Thème final et coda</td><td>retour, puis une vraie fin</td><td>drop 2, dernier accord écarté</td></tr></table>
<h3>Trois principes</h3>
<ul><li><b>Le contraste.</b> Quatre voix paraissent énormes après un unisson, et banales après trois minutes de quatre voix.</li><li><b>La courbe.</b> Garde le registre aigu et le tutti pour un seul endroit.</li><li><b>L'air.</b> Prévois des silences : pour respirer, et pour la musique.</li></ul>
<p>L'onglet <b>Studio</b> sert à ça : choisis une texture pour chaque mesure et écoute le résultat.</p>`},
  {n: 16, p: 'L\'arrangement', t: 'Finir et donner les parties', h: `
<h3>Les indications</h3>
<p>Sans indications, chaque musicien interprète à sa façon. Écris-les, les mêmes pour toute la section :</p>
<ul><li><b>Articulations</b> : d'abord <b>chaque noire</b>, courte (point), tenue (tiret) ou courte et accentuée (chapeau) ; ensuite les accents (&gt;) et les liaisons. (Chapitre 3.)</li><li><b>Nuances</b> : au moins une par phrase. Les notes longues ont besoin d'un crescendo ou d'un decrescendo.</li><li><b>Respirations</b> : une virgule toutes les 2 à 4 mesures.</li><li><b>Style et tempo</b> : « swing médium, noire = 132 ». Précise si les croches sont ternaires ou binaires.</li></ul>
<h3>Les parties séparées</h3>
<ul><li>Transpose chaque partie, avec sa clé et son armure.</li><li>Numérote les mesures, mets des lettres de repère à chaque section.</li><li>Écris les silences regroupés et le nom du morceau, de l'instrument, de l'arrangeur.</li></ul>
<h3>La relecture</h3>
<ol><li>Chaque partie se chante-t-elle seule ? Sinon, simplifie.</li><li>Tout le monde est-il dans son registre ?</li><li>La mélodie s'entend-elle toujours ?</li><li>Y a-t-il une ♭9 cachée, un accord trop serré dans le grave ?</li><li>Le trompettiste peut-il se reposer ?</li></ol>
<p class="retenir"><b>Le meilleur correcteur, c'est la répétition.</b> Fais jouer, écoute, enlève des notes. On en écrit presque toujours trop.</p>
<p>Dans le <b>Studio</b>, tu peux afficher les parties transposées, les imprimer, ou exporter en MusicXML vers Finale, Sibelius, MuseScore ou Dorico pour ajouter les nuances et les liaisons. Les articulations des noires y sont déjà : l'appli les propose, et tu peux les changer note par note.</p>`}
];
const QUIZ = [
  [1, 'Un sax alto lit un Do. Quelle note entend-on ?', ['Mi♭', 'Si♭', 'La', 'Do'], 'L\'alto est en Mi♭ : quand il lit Do, on entend Mi♭.'],
  [1, 'Pour faire entendre un Do réel à la trompette, qu\'écris-tu ?', ['Ré', 'Si♭', 'La', 'Mi♭'], 'La trompette est en Si♭ : on écrit une 2de majeure au-dessus.'],
  [1, 'Un morceau est en F (un bémol). Quelle armure pour la trompette ?', ['Un dièse (G)', 'Trois bémols (Eb)', 'Deux dièses (D)', 'Aucune altération (C)'], 'Deux dièses de plus : d\'un bémol, on passe à un dièse.'],
  [1, 'Un morceau est en F (un bémol). Quelle armure pour l\'alto ?', ['Deux dièses (D)', 'Un dièse (G)', 'Quatre bémols (Ab)', 'Aucune altération (C)'], 'Trois dièses de plus : d\'un bémol, on passe à deux dièses.'],
  [1, 'Quel instrument de la section lit sa partie en sons réels ?', ['Le trombone', 'Le sax baryton', 'La trompette', 'Le sax ténor'], 'Le trombone lit en clé de Fa, sans transposer.'],
  [1, 'Quand transpose-t-on les parties ?', ['À la fin, quand l\'arrangement est écrit', 'Dès la première note', 'Seulement pour les saxophones', 'Avant de choisir les accords'], 'On écrit en sons réels et on transpose à la fin.'],
  [2, 'Quelles sont les notes guides d\'un accord ?', ['La 3ce et la 7e', 'La fondamentale et la 5te', 'La 5te et la 9e', 'La fondamentale et la 3ce'], 'La 3ce donne le mode, la 7e la famille de l\'accord.'],
  [2, 'Les notes guides de G7 sont…', ['Si et Fa', 'Sol et Ré', 'Si et Ré', 'Ré et Fa'], '3ce = Si, 7e mineure = Fa.'],
  [2, 'Les notes guides de Cm7 sont…', ['Mi♭ et Si♭', 'Mi et Si♭', 'Do et Sol', 'Mi♭ et Si'], '3ce mineure = Mi♭, 7e mineure = Si♭.'],
  [2, 'De Dm7 à G7, que fait la 7e de Dm7 ?', ['Elle descend d\'un demi-ton', 'Elle monte d\'un ton', 'Elle ne bouge pas', 'Elle descend d\'une 3ce'], 'Do descend sur Si, la 3ce de G7.'],
  [2, 'Quelle note de l\'accord la 9e remplace-t-elle ?', ['La fondamentale', 'La 3ce', 'La 7e', 'La 5te'], 'La basse joue déjà la fondamentale.'],
  [2, 'Quelle couleur choisir sur un accord m7 ?', ['La 11e', 'La ♭9', 'La ♯9', 'La ♭13'], 'Jamais de ♭9 sur un accord mineur : la 11e sonne très bien.'],
  [2, 'La 13e d\'un accord de dominante remplace…', ['La 5te', 'La 7e', 'La 3ce', 'La fondamentale'], 'La 5te est la note la moins utile.'],
  [3, 'Sur Cmaj7, quelle note de mélodie est délicate si elle est tenue ?', ['Fa', 'Ré', 'La', 'Si'], 'Fa frotte avec Mi, la 3ce de l\'accord.'],
  [3, 'Sur Dm7, la note Mi est…', ['La 9e, une couleur', 'La 3ce', 'La 13e, une couleur', 'Une note à éviter'], 'Mi est un ton au-dessus de Ré : c\'est la 9e.'],
  [3, 'Quelles notes de la mélodie faut-il harmoniser en premier ?', ['Les notes longues ou accentuées', 'Les notes de passage', 'Les notes les plus graves', 'La première de chaque mesure'], 'Ce sont les notes cibles.'],
  [3, 'Quelles notes faut-il toujours articuler dans une partition swing ?', ['Les noires', 'Les rondes', 'Les silences', 'Seulement la première note'], 'Sans indication, une noire peut être jouée courte ou longue : la section ne serait pas ensemble.'],
  [3, 'Une noire porte un tiret. Comment la joues-tu ?', ['Tenue sur toute sa valeur', 'Très courte', 'Accentuée et courte', 'Une octave plus haut'], 'Le tiret demande une note tenue : « dah ».'],
  [3, 'Une noire syncopée porte un chapeau (^). Comment la joues-tu ?', ['Courte et accentuée', 'Tenue et douce', 'Liée à la suivante', 'Sans attaque'], 'Le chapeau donne une note courte avec un accent : « dat ».'],
  [4, 'Mélodie La sur Dm7. Quelle 2e voix en 3ce ?', ['Fa', 'Fa♯', 'Sol', 'Mi'], 'Fa est une 3ce majeure sous La et c\'est la 3ce de Dm7.'],
  [4, 'Mélodie Sol sur Cmaj7. La meilleure 2e voix ?', ['Mi', 'Fa', 'Ré', 'Do'], 'Mi est à la 3ce et c\'est la 3ce de l\'accord.'],
  [4, 'Si la 3ce sous la mélodie n\'est pas dans l\'accord, tu essaies…', ['La 6te', 'La 2de', 'La 7e', 'L\'octave'], 'La 6te a la même douceur que la 3ce.'],
  [4, 'Pourquoi commencer un thème à l\'unisson ?', ['Pour que la suite paraisse plus riche', 'Parce que les voix sont interdites au début', 'Pour cacher la mélodie', 'Pour accorder les instruments'], 'Le contraste fait la moitié du travail.'],
  [5, 'Que fait le contrechant quand la mélodie tient une note longue ?', ['Il bouge', 'Il s\'arrête', 'Il double la mélodie', 'Il joue la fondamentale'], 'Les deux voix se répondent.'],
  [5, 'Avec quelles notes commence-t-on un contrechant ?', ['La 3ce ou la 7e de chaque accord', 'La fondamentale de chaque accord', 'Les notes de la mélodie', 'Les 5tes'], 'Les notes guides, reliées au plus près.'],
  [6, 'À trois voix sur Gm7, mélodie Do. Quelles notes dessous ?', ['Si♭ et Fa', 'Sol et Ré', 'La et Ré', 'Si et Fa'], 'Mélodie + 3ce (Si♭) + 7e (Fa).'],
  [6, 'À trois voix sur C7, mélodie Mi. Que faut-il absolument ?', ['Si♭', 'Do', 'Sol', 'Ré'], 'Mi est la 3ce : il manque la 7e, Si♭. On complète avec Sol.'],
  [6, 'Mélodie Do sur Cmaj7 : pourquoi mettre La et pas Si ?', ['Si est à un demi-ton sous la mélodie', 'Si n\'est pas dans l\'accord', 'La est plus grave', 'Le trombone n\'a pas de Si'], 'Le demi-ton brouille la mélodie : la 6te remplace la 7e.'],
  [7, 'Comment ouvre-t-on un accord de trois voix ?', ['On descend la 2e voix d\'une octave', 'On monte la 3e voix d\'une octave', 'On enlève la 2e voix', 'On double la mélodie'], 'C\'est un drop 2 à trois voix.'],
  [7, 'Pourquoi éviter les intervalles serrés dans le grave ?', ['Le son devient confus', 'C\'est trop difficile à jouer', 'La mélodie est trop forte', 'Les instruments sont faux'], 'Dans le grave, les intervalles serrés se brouillent.'],
  [8, 'Position serrée sur Dm7, mélodie Do. De haut en bas :', ['Do, La, Fa, Ré', 'Do, Fa, La, Ré', 'Do, Si, Fa, Ré', 'Do, Sol, Fa, Ré'], 'On descend dans l\'ordre des notes de l\'accord.'],
  [8, 'Position serrée sur F6, mélodie Do. De haut en bas :', ['Do, La, Fa, Ré', 'Do, Si♭, La, Fa', 'Do, La, Sol, Fa', 'Do, Mi, Ré, La'], 'F6 = Fa La Do Ré : les mêmes notes que Dm7 !'],
  [8, 'F6 a les mêmes notes que…', ['Dm7', 'Am7', 'Bbmaj7', 'C7'], 'Fa La Do Ré = Ré Fa La Do.'],
  [8, 'Dans l\'écriture en bloc, les quintes parallèles sont…', ['Normales', 'Interdites', 'Réservées au trombone', 'Permises une seule fois'], 'On n\'entend pas quatre lignes, mais une mélodie épaissie.'],
  [9, 'Quel accord pour les notes de passage sur C6 ?', ['Bdim7', 'Cdim7', 'Dm7', 'F7'], 'Si Ré Fa La♭ : c\'est G7♭9 sans fondamentale.'],
  [9, 'Les quatre notes d\'un accord diminué sont séparées par…', ['Des 3ces mineures', 'Des 3ces majeures', 'Des quartes', 'Des tons'], 'Quatre 3ces mineures font une octave.'],
  [9, 'Dans l\'approche chromatique, on déplace…', ['Toutes les voix d\'un demi-ton', 'Seulement la mélodie', 'Seulement la basse', 'Une voix sur deux'], 'C\'est l\'accord d\'arrivée, décalé d\'un demi-ton.'],
  [9, 'Par quoi commence-t-on ?', ['Par les accords des notes cibles', 'Par les notes de passage', 'Par la voix grave', 'Par les nuances'], 'Une note de passage dépend de l\'accord où elle arrive.'],
  [10, 'Serré : Do, La, Fa, Ré. En drop 2, de haut en bas :', ['Do, Fa, Ré, La', 'Do, La, Ré, Fa', 'La, Fa, Ré, Do', 'Do, Ré, Fa, La'], 'La 2e voix (La) descend d\'une octave.'],
  [10, 'Serré : Do, La, Fa, Ré. En drop 3, de haut en bas :', ['Do, La, Ré, Fa', 'Do, Fa, Ré, La', 'Do, La, Fa, Ré', 'Do, Ré, La, Fa'], 'La 3e voix (Fa) descend d\'une octave.'],
  [10, 'À partir d\'où compte-t-on les voix pour un drop ?', ['Du haut', 'Du bas', 'De la fondamentale', 'De la 7e'], 'La mélodie est la voix 1.'],
  [10, 'La mélodie monte au Sol aigu. Pourquoi passer en drop 2 ?', ['Le trombone retrouve son bon registre', 'La mélodie devient plus grave', 'On économise un musicien', 'L\'accord change de fonction'], 'En serré, le trombone jouerait dans l\'aigu.'],
  [11, 'À cinq voix avec mélodie doublée, que joue le baryton ?', ['La mélodie une octave plus bas', 'La fondamentale', 'La 9e', 'La même note que le trombone'], 'La mélodie est entendue deux fois.'],
  [12, 'Dans l\'écriture écartée, qui joue la fondamentale ?', ['La voix la plus grave', 'La trompette', 'L\'alto', 'Personne'], 'Le baryton porte l\'accord.'],
  [12, 'Pour quel usage l\'écriture écartée convient-elle le mieux ?', ['Les ballades et les accords tenus', 'Les traits rapides de be-bop', 'Les riffs courts', 'Les unissons'], 'Chaque voix a besoin de temps pour s\'entendre.'],
  [13, 'La disposition de So What, de haut en bas :', ['Une 3ce puis trois quartes', 'Quatre quartes', 'Une quarte puis trois 3ces', 'Une 2de puis des 5tes'], '3ce majeure, puis trois quartes justes.'],
  [14, 'Où place-t-on un tapis ?', ['Sous la mélodie, dans le médium', 'Au-dessus de la mélodie', 'Le plus grave possible', 'À l\'unisson avec le soliste'], 'Il soutient sans gêner.'],
  [14, 'Un riff a un La sur F7. Que devient-il sur Bb7 ?', ['La♭', 'La♯', 'Si', 'Sol'], 'La♭ est la 7e de Bb7.'],
  [15, 'Où place-t-on le tutti le plus fort ?', ['Vers la fin, à un seul endroit', 'Dès l\'introduction', 'À chaque mesure', 'Pendant le solo de basse'], 'Un seul sommet, bien préparé.'],
  [16, 'La première question à se poser devant une partie séparée :', ['Est-ce que je peux la chanter ?', 'Est-elle assez difficile ?', 'Est-elle assez longue ?', 'Y a-t-il assez d\'altérations ?'], 'Une voix qui se chante se joue bien.']
].map(q => ({c: q[0], q: q[1], r: q[2], x: q[3]}));
if (typeof module !== 'undefined') module.exports = {COURS, EX, QUIZ};
