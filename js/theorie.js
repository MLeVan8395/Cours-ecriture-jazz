// Théorie : notes, accords, instruments, techniques d'écriture et correction. Aucune dépendance (testable avec Node).
// Une note s'écrit « Eb4 » dans le code ; elle s'affiche toujours en français (Mi♭) pour l'élève. Les lettres sont réservées aux accords.
const T = (() => {
  const L = 'CDEFGAB', FR = ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'], SEMI = [0, 2, 4, 5, 7, 9, 11];
  const mod = (a, b) => ((a % b) + b) % b;
  const N = t => { if (typeof t !== 'string') return t; const m = t.match(/^([A-G])(bb|b|##|#)?(-?\d)$/); if (!m) throw new Error('note ' + t);
    return {s: L.indexOf(m[1]), a: {b: -1, bb: -2, '#': 1, '##': 2}[m[2]] || 0, o: +m[3]}; };
  const ALT = {'-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: '##'}, ALTF = {'-2': '♭♭', '-1': '♭', 0: '', 1: '♯', 2: '𝄪'};
  const txt = n => L[n.s] + ALT[n.a] + n.o;
  const midi = t => { const n = N(t); return 12 * (n.o + 1) + SEMI[n.s] + n.a; };
  const dpos = t => { const n = N(t); return n.o * 7 + n.s; };
  const nom = t => { const n = N(t); return FR[n.s] + ALTF[n.a]; };
  const pc = t => mod(midi(t), 12);
  // transpose une note de « pas » degrés diatoniques et « d » demi-tons
  function trans(t, pas, d) {
    const n = N(t), p = n.o * 7 + n.s + pas, s = mod(p, 7), o = Math.floor(p / 7);
    const r = {s, o, a: 0}; r.a = midi(t) + d - midi(r);
    if (Math.abs(r.a) > 1) return simple(midi(t) + d, r.a < 0);
    return txt(r);
  }
  // écriture simple d'une hauteur MIDI
  function simple(m, bemol) {
    const p = mod(m, 12), o = Math.floor(m / 12) - 1;
    const D = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'], S = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    return (bemol ? D : S)[p] + o;
  }
  const oct = (t, k) => { const n = N(t); return txt({s: n.s, a: n.a, o: n.o + k}); };

  // ------------------------------------------------------------------ accords
  const DEG = {'1': [0, 0], 'b9': [1, 1], '9': [1, 2], '#9': [1, 3], 'b3': [2, 3], '3': [2, 4], '11': [3, 5], '#11': [3, 6], 'b5': [4, 6], '5': [4, 7], '#5': [4, 8], 'b13': [5, 8], '13': [5, 9], '6': [5, 9], 'bb7': [6, 9], 'b7': [6, 10], '7': [6, 11]};
  // places : les 4 places de l'accord ; tens : note de couleur -> places qu'elle remplace ; coul : couleurs proposées dans le remplissage
  const TYPES = {
    maj7: {nom: 'majeur 7', places: ['1', '3', '5', '7'], alt: {3: ['6']}, tens: {'9': [0], '#11': [2], '6': [3]}, coul: {0: ['9']}},
    maj: {nom: 'majeur', places: ['1', '3', '5', '6'], alt: {3: ['7']}, tens: {'9': [0], '#11': [2], '7': [3]}, coul: {0: ['9']}, triade: 1},
    m7: {nom: 'mineur 7', places: ['1', 'b3', '5', 'b7'], alt: {}, tens: {'9': [0], '11': [2, 1]}, coul: {0: ['9'], 2: ['11']}},
    m: {nom: 'mineur', places: ['1', 'b3', '5', 'b7'], alt: {3: ['6']}, tens: {'9': [0], '11': [2, 1], '6': [3]}, coul: {0: ['9']}, triade: 1},
    m6: {nom: 'mineur 6', places: ['1', 'b3', '5', '6'], alt: {3: ['7']}, tens: {'9': [0], '11': [2, 1], '7': [3]}, coul: {0: ['9']}},
    mM7: {nom: 'mineur, 7e majeure', places: ['1', 'b3', '5', '7'], alt: {3: ['6']}, tens: {'9': [0], '11': [2, 1], '6': [3]}, coul: {0: ['9']}},
    '7': {nom: 'septième (dominante)', places: ['1', '3', '5', 'b7'], alt: {}, tens: {'9': [0], 'b9': [0], '#9': [0], '#11': [2], '13': [2], 'b13': [2]}, coul: {0: ['9'], 2: ['13']}, dom: 1},
    '7alt': {nom: 'dominante altérée', places: ['1', '3', '5', 'b7'], alt: {}, tens: {'b9': [0], '#9': [0], '#11': [2], 'b13': [2]}, coul: {0: ['b9'], 2: ['b13']}, dom: 1},
    '7sus4': {nom: 'dominante sus4', places: ['1', '11', '5', 'b7'], alt: {}, tens: {'9': [0], '13': [2]}, coul: {0: ['9'], 2: ['13']}, dom: 1},
    m7b5: {nom: 'demi-diminué', places: ['1', 'b3', 'b5', 'b7'], alt: {}, tens: {'11': [1], '9': [0]}, coul: {}},
    o7: {nom: 'diminué 7', places: ['1', 'b3', 'b5', 'bb7'], alt: {}, tens: {}, coul: {}}
  };
  function accord(sym) {
    const m = String(sym).trim().replace(/♭/g, 'b').replace(/♯/g, '#').match(/^([A-G])([b#]?)([^/]*)(?:\/([A-G][b#]?))?$/);
    if (!m) return null;
    const q = m[3].replace(/[()\s]/g, '').replace(/Δ7?|M7|ma7|Maj7|maj9|maj13/g, 'maj7');
    const TT = [[/^maj7(#11)?$/, 'maj7'], [/^(6|69|6\/9|maj|M|add9)?$/, 'maj'], [/^(m|-|min)(7|9|11)$|^(m|-|min)7(9|11)$/, 'm7'], [/^(m|-|min)(6|69)$/, 'm6'], [/^(m|-|min)$/, 'm'],
      [/^(m|-|min)(maj7)$/, 'mM7'], [/^((m|-|min)(7|9)(b5|-5)|ø7?|m11b5)$/, 'm7b5'], [/^(°|o|dim)7?$/, 'o7'], [/^(7|9|13|7#11|9#11|79|713)$/, '7'],
      [/^7(alt|b9|#9|b13|b9b13|#5|#9b13|#5b9|#5#9)$|^13b9$/, '7alt'], [/^(7|9|13)?sus4?$/, '7sus4']];
    const t = TT.find(x => x[0].test(q)); if (!t) return null;
    const r = m[1] + m[2] + '4';
    return {sym: String(sym), type: t[1], r, basse: m[4] || null, T: TYPES[t[1]]};
  }
  const symb = s => String(s).replace(/b/g, '♭').replace(/#/g, '♯').replace('maj7', 'maj7');
  const note = (A, d) => { const [p, s] = DEG[d]; const n = N(trans(A.r, p, s)); return txt({s: n.s, a: n.a, o: 4}); };
  // degré d'une note dans l'accord : place, couleur, ou null
  function degre(A, t) {
    const d = mod(midi(t) - midi(A.r), 12), Ty = A.T;
    for (let k = 0; k < 4; k++) if (DEG[Ty.places[k]][1] % 12 === d) return {d: Ty.places[k], places: [k], base: true};
    for (const k in Ty.tens) if (DEG[k][1] % 12 === d) return {d: k, places: Ty.tens[k], base: false};
    return null;
  }
  const guides = A => [A.T.places[1], A.T.places[3]];
  const libDeg = d => ({'1': 'fondamentale', 'b3': '3ce mineure', '3': '3ce', '5': '5te', 'b5': '5te diminuée', '#5': '5te augmentée', 'b7': '7e mineure', '7': '7e majeure', 'bb7': '7e diminuée', '6': '6te', '11': '11e', '#11': '♯11', '9': '9e', 'b9': '♭9', '#9': '♯9', '13': '13e', 'b13': '♭13'}[d]);
  const sousLe = (t, haut) => { // la note t (sans octave utile) placée juste sous « haut »
    let x = t; const h = midi(haut); while (midi(x) >= h) x = oct(x, -1); while (midi(x) + 12 < h) x = oct(x, 1); return x; };
  const tri = v => v.slice().sort((a, b) => midi(b) - midi(a));

  // ------------------------------------------------------------------ contrôle d'un empilement (frottements, graves)
  function defauts(v, A) {
    const out = [];
    for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) {
      if (!v[i] || !v[j]) continue;
      const d = midi(v[i]) - midi(v[j]);
      if (d > 12 && d % 12 === 1 && !(A && A.T.dom && j === v.length - 1 && pc(v[j]) === pc(A.r))) out.push({t: 'b9', i, j});
      if (j === i + 1 && d === 1 && i === 0) out.push({t: 'demi', i, j});
      const g = midi(v[j]);
      if (j === i + 1 && d > 0 && ((d <= 2 && g < 52) || (d === 3 && g < 48) || (d === 4 && g < 46) || (d <= 6 && g < 43))) out.push({t: 'grave', i, j});
    }
    return out;
  }
  // ------------------------------------------------------------------ position serrée à 4
  function serre4(M, A) {
    const g = degre(A, M); if (!g) return [];
    const res = [], vus = new Set();
    g.places.forEach((pl, kp) => {
      const libres = [0, 1, 2, 3].filter(k => k !== pl), opts = libres.map(k => {
        let o = [A.T.places[k]].concat(A.T.alt[k] || [], A.T.coul[k] || []);
        if (['b9', '#9', 'b13'].includes(g.d)) o = o.map(x => x === '9' ? 'b9' : x === '13' ? 'b13' : x);
        return o.map((d, i) => ({d, c: i === 0 ? 0 : (A.T.alt[k] || []).includes(d) ? 1 : 2.5}));
      });
      opts[0].forEach(a => opts[1].forEach(b => opts[2].forEach(c => {
        const v = [M].concat(tri([a, b, c].map(x => sousLe(note(A, x.d), M))));
        const k = v.map(midi).join(); if (new Set(v.map(midi)).size < 4 || vus.has(k)) return;
        if (defauts(v, A).some(x => x.t === 'demi')) return;
        vus.add(k); res.push({v, c: a.c + b.c + c.c + kp * 3, deg: [g.d, a.d, b.d, c.d]});
      })));
    });
    return res.sort((a, b) => a.c - b.c);
  }
  const baisse = (v, ks) => tri(v.map((x, i) => ks.includes(i) ? oct(x, -1) : x));
  const filtre = (l, A) => l.filter(x => !defauts(x.v, A).some(d => d.t === 'b9'));
  // position serrée à 3 : les notes guides d'abord
  function serre3(M, A) {
    const g = degre(A, M); if (!g) return [];
    const P = A.T.places, res = [];
    const add = (ds, c) => { const v = [M].concat(tri(ds.map(d => sousLe(note(A, d), M)))); if (new Set(v.map(midi)).size < 3 || defauts(v, A).some(x => x.t === 'demi')) return; if (!res.some(r => r.v.join() === v.join())) res.push({v, c}); };
    const tierce = P[1], sept = [P[3]].concat(A.T.alt[3] || []);
    if (A.T.triade) { const tr = [P[0], P[1], P[2]]; if (tr.includes(g.d)) add(tr.filter(x => x !== g.d), 0); else if (g.d !== P[3] && !sept.includes(g.d)) add([P[1], P[2]], 0); }
    if (g.d === tierce) sept.forEach((s, i) => [P[2]].concat(A.T.coul[0] || [], A.T.coul[2] || [], ['1']).forEach((x, j) => add([s, x], i * 1.5 + j + .5)));
    else if (sept.includes(g.d)) [P[2]].concat(A.T.coul[0] || [], A.T.coul[2] || [], ['1']).forEach((x, j) => add([tierce, x], j + .5));
    else sept.forEach((s, i) => add([tierce, s], i * 1.5 + .5));
    return res.sort((a, b) => a.c - b.c);
  }
  // 2 voix : 3ce ou 6te sous la mélodie
  function deux(M, A) {
    const g = degre(A, M); if (!g) return [];
    const P = A.T.places, sept = [P[3]].concat(A.T.alt[3] || []), pool = [...new Set(P.concat(A.T.alt[3] || [], A.T.coul[0] || [], A.T.coul[2] || []))], res = [];
    pool.forEach(d => { const x = sousLe(note(A, d), M), i = midi(M) - midi(x); if (i < 3 || i > 9) return;
      const imp = i === 3 || i === 4 ? 0 : i === 8 || i === 9 ? 1 : i === 5 || i === 6 ? 4 : 5;
      const c = imp + (d === P[1] || sept[0] === d ? 0 : d === P[2] ? .3 : d === '1' ? .4 : .8);
      res.push({v: [M, x], c, imp}); });
    res.sort((a, b) => a.c - b.c);
    const ok = res.filter(r => r.imp <= 1);
    return ok.length ? ok : res.filter(r => { const d = degre(A, r.v[1]).d; return d === P[1] || sept.includes(d); }).concat(res).slice(0, 1);
  }
  // 5 voix écartées : fondamentale en bas, les deux notes guides, une couleur, la mélodie
  function spread(M, A, prec, reg) {
    const g = degre(A, M); if (!g) return [];
    const P = A.T.places, [t3, t7] = guides(A), sept = [t7].concat(A.T.alt[3] || []);
    const extra = A.type === 'm7b5' ? ['11', '1'] : A.type === 'o7' ? ['1'] : [];
    const pool = [...new Set([P[1]].concat(sept, [P[2]], A.T.coul[0] || [], A.T.coul[2] || [], extra))], ms = midi(M), res = [];
    const reg_ = reg || [[0, 127], [45, 72], [44, 71], [40, 67], [34, 53]], hauteurs = [];
    pool.forEach(d => { for (let o = 2; o <= 5; o++) { const x = txt(Object.assign(N(note(A, d)), {o})); if (midi(x) < ms - 1 && midi(x) >= 43) hauteurs.push({x, d, m: midi(x)}); } });
    hauteurs.sort((a, b) => b.m - a.m);
    const roots = []; for (let o = 1; o <= 3; o++) { const x = txt(Object.assign(N(A.basse ? A.basse + '4' : A.r), {o})); if (midi(x) >= reg_[4][0] && midi(x) <= reg_[4][1]) roots.push(x); }
    for (let i = 0; i < hauteurs.length; i++) for (let j = i + 1; j < hauteurs.length; j++) for (let k = j + 1; k < hauteurs.length; k++) {
      const h = [hauteurs[i], hauteurs[j], hauteurs[k]], ds = h.map(x => x.d);
      if (new Set(ds).size < 3) continue; if (sept.includes(ds[0]) + sept.includes(ds[1]) + sept.includes(ds[2]) > 1) continue;
      const tout = ds.concat(g.d); if (!tout.includes(t3) || !sept.some(s => tout.includes(s))) continue;
      if (ds.includes(g.d) || (sept.includes(g.d) && ds.some(d => sept.includes(d)))) continue;
      if (h.some((x, q) => x.m < reg_[q + 1][0] || x.m > reg_[q + 1][1])) continue;
      const e = [ms - h[0].m, h[0].m - h[1].m, h[1].m - h[2].m]; if (e.some(x => x > 11 || x < 2)) continue;
      roots.forEach(r => { const er = h[2].m - midi(r); if (er < 7 || er > 19) return;
        const v = [M].concat(h.map(x => x.x), [r]); if (defauts(v, A).length) return;
        let c = e.reduce((a, x) => a + Math.abs(x - 5) * .5, 0) + Math.abs(er - 11) * .25 + (sept[0] !== ds.find(d => sept.includes(d)) && !sept.includes(g.d) ? 1.5 : 0) + (ds.includes(P[2]) ? .6 : 0);
        if (prec) for (let q = 1; q < 5; q++) if (prec[q]) c += Math.abs(midi(prec[q]) - midi(v[q])) * (q === 4 ? .12 : .6);
        res.push({v, c}); });
    }
    return res.sort((a, b) => a.c - b.c);
  }
  // accords en quartes : 3ce sous la mélodie puis quartes, dans les notes de l'armure (type « So What »)
  function quartes(M, arm, nb) {
    const al = armure(arm), v = [M]; let p = dpos(M) - 2;
    for (let i = 1; i < nb; i++) { const s = mod(p, 7); v.push(txt({s, a: al[s] || 0, o: Math.floor(p / 7)})); p -= 3; }
    return [{v, c: 0}];
  }
  const SH = [3, 0, 4, 1, 5, 2, 6], FL = [6, 2, 5, 1, 4, 0, 3];
  const armure = k => { const d = {}; (k > 0 ? SH.slice(0, k) : FL.slice(0, -k)).forEach(s => d[s] = k > 0 ? 1 : -1); return d; };

  const TECH = {
    seule: {nom: 'Mélodie seule', nb: [2, 3, 4, 5]}, unisson: {nom: 'Unisson / octaves', nb: [2, 3, 4, 5]},
    deux: {nom: '2 voix : 3ces et 6tes', nb: [2]}, serre3: {nom: '3 voix serrées', nb: [3]}, ouvert3: {nom: '3 voix ouvertes', nb: [3]},
    serre4: {nom: '4 voix serrées', nb: [4]}, drop2: {nom: 'Drop 2', nb: [4]}, drop3: {nom: 'Drop 3', nb: [4]}, drop24: {nom: 'Drop 2 et 4', nb: [4]},
    double: {nom: '5 voix : mélodie doublée', nb: [5]}, ddrop2: {nom: '5 voix : doublée + drop 2', nb: [5]}, spread: {nom: '5 voix écartées', nb: [5]},
    quartes: {nom: 'Accords en quartes', nb: [4, 5]}, tapis: {nom: 'Mélodie + tapis', nb: [2, 3, 4, 5]}
  };
  const depuis4 = (l, tech) => l.map(x => ({c: x.c, v: tech === 'serre4' ? x.v : tech === 'drop2' ? baisse(x.v, [1]) : tech === 'drop3' ? baisse(x.v, [2]) : tech === 'drop24' ? baisse(x.v, [1, 3])
    : tech === 'double' ? x.v.concat(oct(x.v[0], -1)) : tri(x.v.concat(oct(x.v[0], -1)).map((n, i) => i === 1 ? oct(n, -1) : n))}));
  // toutes les réalisations acceptables d'une note de mélodie
  function voicings(tech, M, A, o) {
    o = o || {};
    if (tech === 'deux') return deux(M, A);
    if (tech === 'serre3') return serre3(M, A);
    if (tech === 'ouvert3') return filtre(serre3(M, A).map(x => ({c: x.c, v: baisse(x.v, [1])})), A);
    if (tech === 'spread') return spread(M, A, o.prec, o.reg);
    if (tech === 'quartes') return quartes(M, o.arm || 0, o.nb || 5);
    const l = filtre(depuis4(serre4(M, A), tech), A), prop = l.filter(x => !defauts(x.v, A).some(d => d.t === 'grave'));
    return prop.length ? prop : l;
  }
  // note de passage harmonisée par l'accord diminué (7e, 9e, 11e, ♭13 de l'accord) : null si impossible
  function dim(M, A) {
    const min = A.T.places[1] === 'b3', ds = ['7', '9', '11', 'b13'], k = ds.findIndex(d => pc(note(A, d)) === pc(M));
    if (k < 0) return null;
    return [M].concat([1, 2, 3].map(i => note(A, ds[mod(k - i, 4)])).map(x => sousLe(x, M)));
  }
  const nbVoix = {deux: 2, serre3: 3, ouvert3: 3, serre4: 4, drop2: 4, drop3: 4, drop24: 4, double: 5, ddrop2: 5, spread: 5};
  function dimVoix(tech, M, A) {
    const v = dim(M, A); if (!v) return null;
    if (tech === 'deux') return v.slice(0, 2);
    if (tech === 'serre3') return v.slice(0, 3);
    if (tech === 'ouvert3') return baisse(v.slice(0, 3), [1]);
    return depuis4([{v, c: 0}], tech === 'spread' ? 'ddrop2' : tech)[0].v;
  }
  // approche chromatique : tout l'accord suivant, décalé d'un demi-ton
  function chrom(M, suiv) {
    const d = midi(M) - midi(suiv[0]); if (Math.abs(d) !== 1) return null;
    return suiv.map((x, i) => { if (i === 0) return M; if (oct(suiv[0], -1) === x) return oct(M, -1);
      const n = N(x), a = n.a + d, t = Math.abs(a) <= 1 ? txt({s: n.s, a, o: n.o}) : simple(midi(x) + d, d < 0);
      return /^(Cb|Fb|E#|B#)/.test(t) ? simple(midi(t), d < 0) : t; });
  }

  // ------------------------------------------------------------------ instruments (sons réels)
  const INS = {
    trompette: {nom: 'Trompette', ab: 'Tpt', ton: 'Si♭', cle: 'treble', tr: [1, 2], min: 52, max: 82, bas: 57, haut: 79, arm: 2, midi: 57},
    alto: {nom: 'Sax alto', ab: 'Alto', ton: 'Mi♭', cle: 'treble', tr: [5, 9], min: 49, max: 80, bas: 52, haut: 77, arm: 3, midi: 66},
    tenor: {nom: 'Sax ténor', ab: 'Ténor', ton: 'Si♭', cle: 'treble', tr: [8, 14], min: 44, max: 75, bas: 46, haut: 72, arm: 2, midi: 67},
    trombone: {nom: 'Trombone', ab: 'Tbn', ton: 'Ut', cle: 'bass', tr: [0, 0], min: 40, max: 70, bas: 41, haut: 67, arm: 0, midi: 58},
    baryton: {nom: 'Sax baryton', ab: 'Bar', ton: 'Mi♭', cle: 'bass', tr: [12, 21], min: 36, max: 68, bas: 36, haut: 65, arm: 3, midi: 68, cleT: 'treble'}
  };
  const SECTIONS = {2: ['trompette', 'tenor'], 3: ['trompette', 'tenor', 'trombone'], 4: ['trompette', 'alto', 'tenor', 'trombone'], 5: ['trompette', 'alto', 'tenor', 'trombone', 'baryton']};
  const ecrit = (t, ins) => trans(t, INS[ins].tr[0], INS[ins].tr[1]);
  const reel = (t, ins) => trans(t, -INS[ins].tr[0], -INS[ins].tr[1]);

  // ------------------------------------------------------------------ messages de contrôle
  function verifEmpilement(v, A, ins, opt) {
    const e = [], c = [], q = i => INS[ins[i]].nom.toLowerCase();
    v.forEach((x, i) => { if (!x) return; const I = INS[ins[i]], m = midi(x);
      if (m < I.min || m > I.max) e.push(`${nom(x)} est hors de la tessiture : ${q(i)}`);
      else if (m > I.haut) c.push(`${nom(x)} est très aigu : ${q(i)}`); else if (m < I.bas) c.push(`${nom(x)} est très grave : ${q(i)}`);
      if (i && v[i - 1] && m > midi(v[i - 1])) e.push(`croisement : ${q(i)} passe au-dessus de ${q(i - 1)}`); });
    defauts(v, A).forEach(d => { const p = `${nom(v[d.i])} et ${nom(v[d.j])}`;
      if (d.t === 'b9') e.push(`${p} forment une ♭9 entre deux voix : ça frotte durement`);
      if (d.t === 'demi') c.push(`${p} : un demi-ton juste sous la mélodie, elle s'entend moins bien`);
      if (d.t === 'grave') e.push(`${p} sont trop serrés dans le grave : le son devient confus`); });
    return {e, c};
  }
  return {L, FR, N, txt, midi, dpos, nom, pc, trans, simple, oct, accord, symb, note, degre, guides, libDeg, sousLe, tri, defauts, serre4, serre3, deux, spread, quartes, voicings, dim, dimVoix, chrom, TECH, nbVoix, INS, SECTIONS, ecrit, reel, armure, verifEmpilement, mod, DEG, TYPES};
})();
if (typeof module !== 'undefined') module.exports = T;
