// Exercices sur la portée : écriture au doigt, à la souris, au clavier ou au contrôleur MIDI, avec correction au fil de l'écriture.
const At = (() => {
  const K = t => t.toFixed(3), eq = (a, b) => a && b && T.midi(a) === T.midi(b), q = i => T.INS[i].nom.toLowerCase();
  const art = {trompette: 'à la trompette', alto: "à l'alto", tenor: 'au ténor', trombone: 'au trombone', baryton: 'au baryton'};
  // une hauteur MIDI écrite selon l'accord du moment, sinon selon l'armure
  function epeler(m, c, arm) { if (c) { const d = T.degre(c.A, T.simple(m)); if (d) { let x = T.note(c.A, d.d); while (T.midi(x) < m) x = T.oct(x, 1); while (T.midi(x) > m) x = T.oct(x, -1); return x; } }
    const al = T.armure(arm || 0); for (let s = 0; s < 7; s++) for (let o = 1; o < 7; o++) { const x = T.txt({s, a: al[s] || 0, o}); if (T.midi(x) === m) return x; } return T.simple(m, (arm || 0) <= 0); }

  // ------------------------------------------------------------------ préparation : solution + voix données
  function preparer(x) {
    const g = A.grille(x.g), mel = x.m ? A.articuler(A.melodie(x.m), x.tempo) : [], nb = A.nbMes(mel, g, 4), ins = x.ins || T.SECTIONS[x.nb]; let sol;
    if (x.mode === 'transpo') { sol = [mel, mel.map(e => Object.assign({}, e, {n: e.n && A.ecritT(e.n, x.i, x.arm)}))]; return {g, nb, ins: [x.i, x.i], sol, donnees: [0]}; }
    if (x.mode === 'lignes') { let prec = null; const l = g.map(c => { const P = c.A.T.places, s7 = [P[3]].concat(c.A.T.alt[3] || []); let b = null; [[P[1], s7], [null, null]].forEach(() => {}); s7.forEach((s, is) => [[P[1], s], [s, P[1]]].forEach(([h, ba]) => { for (let o = 3; o <= 5; o++) { const a = T.txt(Object.assign(T.N(T.note(c.A, h)), {o})), z = T.sousLe(T.note(c.A, ba), a); if (T.midi(a) > 69 || T.midi(z) < 51) continue; const k = is * 1.5 + (prec ? Math.abs(T.midi(a) - T.midi(prec[0])) + Math.abs(T.midi(z) - T.midi(prec[1])) : Math.abs(T.midi(a) - 64)); if (!b || k < b.k) b = {k, v: [a, z]}; } })); prec = b.v; return b.v; });
      const r = g.map(c => { let r = c.A.r; while (T.midi(r) > 53) r = T.oct(r, -1); return r; }); const mk = f => g.map((c, i) => ({n: f(i), d: c.d, t: c.t})); return {g, nb, ins: ['tenor', 'trombone', 'baryton'], sol: [mk(i => l[i][0]), mk(i => l[i][1]), mk(i => r[i])], donnees: [2]}; }
    const r = A.realiser({arm: x.arm, temps: 4, tempo: x.tempo, mel, g, ins, tech: Array(nb).fill(x.tech)}); return {g, nb, ins, sol: r.parties, donnees: x.donnees || [0], av: r.av};
  }
  const vide = p => p.sol.map((l, v) => l.map(e => p.donnees.includes(v) || !e.n ? Object.assign({}, e) : Object.assign({}, e, {n: null, vide: true})));

  // ------------------------------------------------------------------ correction
  function acceptables(x, p, notes, i) { // réalisations acceptées pour la colonne i (écriture en bloc)
    const e = p.sol[0][i], c = A.accordA(p.g, e.t), d = p.sol.map(l => l[i].n); if (!e.n) return [];
    if (e.ap === 'c') { const s = notes.map(l => l[i + 1] && l[i + 1].n), v = s.every(Boolean) ? T.chrom(e.n, s) : null; return v ? [v, d] : [d]; }
    if (e.ap === 'd' || !T.degre(c.A, e.n)) return [d];
    const l = T.voicings(x.tech, e.n, c.A, {arm: x.arm, nb: p.ins.length}).map(z => z.v); return l.length ? l : [d];
  }
  function expliquer(x, p, col, acc, c, ap) {
    const m = [], prs = acc.map(a => a.reduce((s, n, k) => s + (eq(n, col[k]) ? 1 : 0), 0)), ref = acc[prs.indexOf(Math.max(...prs))];
    col.forEach((n, k) => { if (!n || !k || eq(n, ref[k]) || p.donnees.includes(k)) return; const nk = `${T.nom(n)} ${art[p.ins[k]]}`;
      if (ap === 'c') { m.push(`${nk} : pour l'approche chromatique, chaque voix fait le même demi-ton que la mélodie vers l'accord suivant`); return; }
      if (ap === 'd') { const f = ref.map(T.nom); m.push(f.includes(T.nom(n)) ? `${nk} : bonne note de l'accord diminué, mais pas à cette place` : `${nk} n'est pas dans l'accord diminué de passage (des 3ces mineures empilées sous la mélodie)`); return; }
      if (x.tech === 'quartes') { m.push(k === 1 ? `${nk} : d'abord une 3ce sous la mélodie` : `${nk} : ensuite des quartes, avec les notes de l'armure`); return; }
      if (T.degre(c.A, n) === null) { m.push(`${nk} n'appartient pas à ${T.symb(c.s)} (${c.A.T.places.map(d => T.nom(T.note(c.A, d))).join('-')})`); return; }
      if (T.pc(n) === T.pc(ref[k])) { m.push(`${nk} : bonne note, mais une octave trop ${T.midi(n) > T.midi(ref[k]) ? 'haut' : 'bas'}`); return; }
      const autre = ref.findIndex(r => T.pc(r) === T.pc(n)); if (autre === 0) { m.push(`${nk} double la mélodie : il manque une autre note de l'accord`); return; }
      if (autre > 0) { m.push(`${nk} : cette note est bien dans l'accord, mais ici elle revient ${art[p.ins[autre]].replace(/^à la|^à l'|^au/, z => z)}`); return; }
      m.push(`${nk} : note possible en général, mais avec les autres voix il manque ${[T.guides(c.A)[0], T.guides(c.A)[1]].map(d => T.libDeg(d)).join(' ou ')}, ou ça frotte`); });
    return m.length ? m : ['Les notes sont bonnes une par une, mais pas ensemble : vérifie les octaves.'];
  }
  function corriger(x, p, N) { // {t -> {ok, plein, e:[], c:[]}}
    const R = {}, ts = [...new Set(N.flat().filter(e => e.n || e.vide).map(e => K(e.t)))]; const mes = t => `Mes. ${Math.floor(+t / 4 + 1e-6) + 1}`;
    const add = t => R[t] || (R[t] = {e: [], c: [], plein: true});
    N.forEach((l, v) => l.forEach(e => { if (e.vide) { const r = add(K(e.t)); r.v = true; if (!e.n) r.plein = false; } }));
    if (x.mode === 'transpo') { N[1].forEach((e, i) => { if (!e.vide || !e.n) return; const r = add(K(e.t)), b = p.sol[1][i].n; if (e.n === b) return; if (eq(e.n, b)) { r.c.push(`${T.nom(e.n)} sonne juste, mais dans cette tonalité on écrit ${T.nom(b)}`); return; }
        const d = T.midi(e.n) - T.midi(b); r.e.push(d % 12 === 0 ? `${T.nom(e.n)} : bonne note, mauvaise octave (${T.INS[x.i].nom.toLowerCase()} : on écrit ${INTER[x.i]} au-dessus)` : `${T.nom(e.n)} : on écrit ${INTER[x.i]} au-dessus du son réel`); }); return R; }
    if (['exact'].includes(x.mode)) { p.sol[0].forEach((e, i) => { if (!e.n) return; const col = N.map(l => l[i].n), r = add(K(e.t)), acc = acceptables(x, p, N, i), c = A.accordA(p.g, e.t);
        if (!acc.some(a => a.every((n, k) => !col[k] || eq(n, col[k])))) r.e.push(...expliquer(x, p, col, acc, c, e.ap)); }); return R; }
    // écriture libre : spread, contrechant, tapis, lignes de notes guides
    const lignes = N.map((l, v) => p.donnees.includes(v) ? null : l);
    ts.forEach(t => { const r = add(t), tt = +t, c = A.accordA(p.g, tt), col = N.map(l => { const e = l.find(z => z.t <= tt + 1e-6 && z.t + z.d > tt + 1e-6); return e ? e.n : null; }), P = c.A.T.places, s7 = [P[3]].concat(c.A.T.alt[3] || []);
      const ecr = N.map((l, v) => l.find(z => K(z.t) === t && z.vide)); if (x.mode === 'libre') { const e0 = p.sol[0].find(z => K(z.t) === t); if (e0 && e0.ap) return; }
      const deg = col.map(n => n && T.degre(c.A, n)); col.forEach((n, v) => { if (!ecr[v] || !n) return; const nk = `${T.nom(n)} ${art[p.ins[v]]}`;
        if (!deg[v]) { r.e.push(`${nk} n'appartient pas à ${T.symb(c.s)}`); return; }
        if ((x.mode === 'guides' || x.mode === 'lignes') && deg[v].d !== P[1] && !s7.includes(deg[v].d)) r.e.push(`${nk} est la ${T.libDeg(deg[v].d)} de ${T.symb(c.s)} : ici on veut la 3ce ou la 7e`);
        const l = lignes[v], i = l.findIndex(z => K(z.t) === t), pr = i > 0 ? l[i - 1].n : null; if (pr && x.mode !== 'libre') { const s = Math.abs(T.midi(n) - T.midi(pr)); if (x.mode === 'lignes' ? s > 3 : s > 4) (x.mode === 'lignes' ? r.e : r.c).push(`${nk} : saut de ${s} demi-tons depuis ${T.nom(pr)} ; une note plus proche existe sûrement`); } });
      const plein = col.every((n, v) => n || !N[v].some(z => z.vide && K(z.t) === t));
      if (x.mode === 'lignes' && plein && ecr[0]) { const u = [deg[0], deg[1]].map(d => d && d.d); if (u[0] && u[1] && !(u.includes(P[1]) && u.some(d => s7.includes(d)))) r.e.push(`Il faut la 3ce et la 7e de ${T.symb(c.s)}, une à chaque voix`); }
      if (x.mode === 'libre' && plein) { if (T.pc(col[4]) !== T.pc(c.A.r)) r.e.push(`La fondamentale de ${T.symb(c.s)} (${T.nom(c.A.r)}) doit être tout en bas`); const u = deg.map(d => d && d.d); if (!u.includes(P[1])) r.e.push(`Il manque la 3ce de ${T.symb(c.s)} (${T.nom(T.note(c.A, P[1]))})`); if (!u.some(d => s7.includes(d))) r.e.push(`Il manque la ${T.libDeg(P[3])} de ${T.symb(c.s)} (${T.nom(T.note(c.A, P[3]))})`);
        for (let k = 0; k < 3; k++) { const d = T.midi(col[k]) - T.midi(col[k + 1]); if (d > 12) r.e.push(`Plus d'une octave entre ${T.nom(col[k])} et ${T.nom(col[k + 1])} : il y a un trou`); if (d === 0) r.e.push(`${T.nom(col[k])} est joué deux fois à la même hauteur`); }
        if (T.midi(col[3]) - T.midi(col[4]) < 7) r.c.push('Laisse au moins une quinte au-dessus de la fondamentale : le bas sera plus clair'); }
      if (x.mode === 'tapis' && plein && ecr[1]) { const u = deg.slice(1).map(d => d && d.d); if (!u.includes(P[1])) r.e.push(`Le tapis doit contenir la 3ce de ${T.symb(c.s)} (${T.nom(T.note(c.A, P[1]))})`); if (!u.some(d => s7.includes(d))) r.e.push(`Le tapis doit contenir la ${T.libDeg(P[3])} de ${T.symb(c.s)} (${T.nom(T.note(c.A, P[3]))})`); if (new Set(u).size < u.length) r.c.push('Deux voix jouent la même note de l\'accord : une couleur (9e, 13e) serait plus riche'); }
      const w = T.verifEmpilement(col, c.A, p.ins); r.e.push(...w.e.filter(m => !r.e.includes(m))); if (x.mode !== 'lignes') r.c.push(...w.c); });
    return R;
  }
  const INTER = {trompette: 'une 2de majeure', tenor: 'une 9e majeure (octave + 2de)', alto: 'une 6te majeure', baryton: 'une 13e majeure (octave + 6te)', trombone: 'rien'};

  // ------------------------------------------------------------------ barre d'outils commune (exercices et studio)
  function outils(h) { const d = document.createElement('div'); d.className = 'outils'; const B = (t, l, f, c) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.title = l; b.setAttribute('aria-label', l); if (c) b.className = c; b.onclick = f; d.appendChild(b); return b; };
    B('▲', 'Monter d\'un degré', () => h.bouger(1)); B('▼', 'Descendre d\'un degré', () => h.bouger(-1)); B('♭', 'Bémol', () => h.alterer(-1)); B('♮', 'Bécarre', () => h.alterer(0)); B('♯', 'Dièse', () => h.alterer(1)); B('8va', 'Une octave plus haut', () => h.octave(1)); B('8vb', 'Une octave plus bas', () => h.octave(-1)); B('⌫', 'Effacer la note', () => h.effacer()); return d; }

  let courant = null; // exercice qui reçoit le clavier et le MIDI
  function monter(el, x, o) {
    o = o || {}; const p = preparer(x); let N = vide(p), sel = null, geo = null, vue = 'red', sol = false, fini = false; const edit = p.sol.map((l, v) => v).filter(v => !p.donnees.includes(v)); let voix = edit[0], indic = 0;
    try { const s = JSON.parse(localStorage.getItem('ecriture-jazz-exo-' + x.id)); if (s && s.length === N.length) s.forEach((l, v) => l.forEach((n, i) => { if (N[v][i] && N[v][i].vide && n) N[v][i].n = n; })); } catch (e) {}
    el.classList.add('atelier'); el.innerHTML = `<div class="voixb"></div><div class="portee"></div><div class="zout"></div><div class="row"><button type="button" class="btn" data-a="jouer">▶ Écouter</button><button type="button" class="btn" data-a="indice">Indice</button><button type="button" class="btn" data-a="sol">Voir une solution</button><button type="button" class="btn" data-a="trans">Parties transposées</button><button type="button" class="btn" data-a="raz">Recommencer</button></div><div class="retour" aria-live="polite"></div>`;
    const $$ = s => el.querySelector(s), port = $$('.portee'), fb = $$('.retour');
    const h = {bouger: d => { const e = note(); if (!e) return; const n = T.N(e.n), pp = n.o * 7 + n.s + d, s = T.mod(pp, 7); poser(sel.v, sel.t, T.txt({s, a: T.armure(armDe(sel.v))[s] || 0, o: Math.floor(pp / 7)})); }, alterer: a => { const e = note(); if (e) { const n = T.N(e.n); n.a = a; poser(sel.v, sel.t, T.txt(n)); } }, octave: k => { const e = note(); if (e) poser(sel.v, sel.t, T.oct(e.n, k)); }, effacer: () => { const e = note(); if (e) { e.n = null; maj(); } }};
    $$('.zout').appendChild(outils(h)); const armDe = v => x.mode === 'transpo' && v === 1 ? A.armT(x.arm, x.i) : x.arm;
    const note = () => { if (!sel || sol) return null; const e = N[sel.v].find(z => Math.abs(z.t - sel.t) < 1e-3); return e && e.vide && e.n ? e : null; };
    edit.forEach(v => { const b = document.createElement('button'); b.type = 'button'; b.dataset.v = v; b.style.setProperty('--c', G.COUL[v]); b.textContent = x.mode === 'transpo' ? T.INS[x.i].nom + ' (partie écrite)' : T.INS[p.ins[v]].nom; b.onclick = () => { voix = v; courant = api; maj(); }; $$('.voixb').appendChild(b); });
    if (x.mode === 'transpo') $$('[data-a=trans]').remove();
    function poser(v, t, n, chut) { const e = N[v].find(z => Math.abs(z.t - t) < 1e-3); if (!e || !e.vide) return false; e.n = n; sel = {v, t: e.t}; indic = 0; courant = api; maj();
      if (!chut) { if (x.mode === 'transpo') Son.accord([T.reel(n, x.i)], [x.i]); else Son.accord(N.map(l => { const z = l.find(w => w.t <= t + 1e-6 && w.t + w.d > t + 1e-6); return z ? z.n : null; }), p.ins); } return true; }
    const suivante = v => N[v].find(e => e.vide && !e.n);
    function maj() {
      const L = sol ? p.sol : N, R = sol ? {} : corriger(x, p, N), cd = {}; for (const t in R) if (R[t].e.length) cd[t] = '#c0392b'; else if (R[t].plein && R[t].v) cd[t] = R[t].c.length ? '#b7791f' : '#1e7b34'; const sv = !sol && suivante(voix); if (sv && !cd[K(sv.t)]) cd[K(sv.t)] = '#1f4e8c';
      let S; if (vue === 'trans') S = G.conducteur(L, p.g, x.arm, 4, p.nb, p.ins, true, {symbT: (c, q) => A.ecritT(c.A.r, q.ins, x.arm).replace(/\d/, '') + c.s.replace(/^[A-G][b#]?/, '')}); else if (x.mode === 'transpo') S = {temps: 4, nb: p.nb, g: [], couleurs: true, portees: [{cle: T.INS[x.i].cle, arm: x.arm, nom: 'Réel', num: [0], vs: [L[0]]}, {cle: 'treble', arm: armDe(1), nom: 'Écrit', num: [1], vs: [L[1]]}]};
      else S = G.reduit(L, p.g, x.arm, 4, p.nb, x.mode === 'lignes' ? 'ouvert3' : x.mode === 'tapis' || x.mode === 'guides' ? {2: 'deux', 3: 'ouvert3', 4: 'drop2'}[p.ins.length] : x.tech); S.coldef = cd; S.sel = vue === 'red' && sel; geo = G.graver(port, S, {echelle: o.echelle || (port.clientWidth > 620 ? 1.2 : 1)});
      el.querySelectorAll('.voixb button').forEach(b => b.classList.toggle('on', +b.dataset.v === voix)); $$('.zout').hidden = sol || vue === 'trans'; $$('[data-a=sol]').textContent = sol ? 'Revenir à mon travail' : 'Voir une solution'; const tb = $$('[data-a=trans]'); if (tb) tb.textContent = vue === 'trans' ? 'Partition réduite' : 'Parties transposées';
      if (sol) { fb.className = 'retour info'; fb.textContent = x.mode === 'exact' ? 'Voici la réalisation la plus simple.' + (['serre4', 'drop2', 'drop3', 'drop24', 'double', 'ddrop2', 'serre3', 'ouvert3'].includes(x.tech) ? ' Avec une 9e à la place de la fondamentale, ou une 13e à la place de la quinte, c\'est accepté aussi.' : '') : 'Voici une solution parmi d\'autres.'; return; }
      const errs = [], cons = []; Object.keys(R).sort((a, b) => a - b).forEach(t => { const m = `<b>Mes. ${Math.floor(+t / 4 + 1e-6) + 1}, temps ${tps(+t)}</b> : `; R[t].e.forEach(z => errs.push(m + z)); R[t].c.forEach(z => cons.push(m + z)); });
      const reste = N.flat().filter(e => e.vide && !e.n).length; fini = !reste && !errs.length;
      if (errs.length) { fb.className = 'retour bad'; fb.innerHTML = '<ul>' + errs.slice(0, 4).map(z => `<li>${z}</li>`).join('') + '</ul>' + (errs.length > 4 ? `<p>… et ${errs.length - 4} autres.</p>` : ''); } else if (fini) { fb.className = 'retour good'; fb.innerHTML = '<h4>Bravo, c\'est juste !</h4>' + (cons.length ? 'Pour aller plus loin :<ul>' + cons.slice(0, 3).map(z => `<li>${z}</li>`).join('') + '</ul>' : 'Écoute le résultat.'); o.reussi && o.reussi(x.id); } else { fb.className = 'retour info'; fb.innerHTML = N.flat().some(e => e.vide && e.n) ? `Bien : encore ${reste} note${reste > 1 ? 's' : ''}.` : 'Choisis un instrument, puis touche la portée dans la colonne bleue.'; }
      try { localStorage.setItem('ecriture-jazz-exo-' + x.id, JSON.stringify(N.map(l => l.map(e => e.vide ? e.n : 0)))); } catch (e) {}
    }
    const tps = t => { const b = T.mod(t, 4) + 1; return b % 1 ? Math.floor(b) + ' « et »' : b; };
    port.addEventListener('click', ev => { if (sol || vue === 'trans') return; courant = api; const z = G.toucher(geo, ev); if (!z) return; const lib = N[voix].find(w => w.t <= z.t + 1e-6 && w.t + w.d > z.t + 1e-6), pr = geo.ev.filter(e => e.iL === z.iL && edit.includes(e.v) && (e.v === voix || !(lib && lib.vide && !lib.n)) && Math.abs(e.x - z.X) < 16 && Math.abs(e.y - z.Y) < 6).sort((a, b) => Math.abs(a.y - z.Y) - Math.abs(b.y - z.Y))[0]; if (pr) { sel = {v: pr.v, t: pr.t}; voix = pr.v; maj(); return; }
      const c = z.pour(voix), l = N[voix], e = l.find(w => w.vide && w.t <= z.t + 1e-6 && w.t + w.d > z.t + 1e-6); if (c && e && c.p > c.bas - 10 && c.p < c.bas + 18) poser(voix, e.t, c.n); });
    function indice() { let e = suivante(voix); if (!e) { const v = edit.find(k => suivante(k)); if (v === undefined) { fb.className = 'retour info'; fb.textContent = 'Tout est rempli : corrige les colonnes rouges.'; return; } voix = v; maj(); e = suivante(v); } const i = N[voix].indexOf(e), c = A.accordA(p.g, e.t); let n = p.sol[voix][i].n;
      if (x.mode === 'exact') { const col = N.map(l => l[i].n), a = acceptables(x, p, N, i).find(z => z.every((m, k) => !col[k] || eq(m, col[k]))); if (a) n = a[voix]; } indic++; const ap = p.sol[0][i] && x.mode === 'exact' && p.sol[0][i].ap, d = x.mode === 'transpo' ? null : T.degre(c.A, n); let m = `Mesure ${Math.floor(e.t / 4) + 1}, temps ${tps(e.t)} : `;
      m += x.mode === 'transpo' ? `le son réel est ${T.nom(N[0][i].n)} ; monte de ${INTER[x.i].replace(/^une/, "d'une").replace(/^d'/, '')}` .replace('monte de une', "monte d'une") : ap === 'c' ? 'approche chromatique : regarde l\'accord suivant et décale chaque note du même demi-ton que la mélodie' : ap === 'd' ? 'accord diminué : descends par 3ces mineures sous la mélodie' : x.tech === 'quartes' && x.mode === 'exact' ? (voix === 1 ? 'une 3ce sous la mélodie' : 'une quarte sous la voix du dessus') : `cherche la ${T.libDeg(d.d)} de ${T.symb(c.s)}`;
      fb.className = 'retour info'; fb.innerHTML = m + (indic > 1 ? `. C'est <b>${T.nom(n)}</b>.` : '. (Encore un clic pour avoir la note.)'); }
    $$('[data-a=jouer]').onclick = ev => { const L = (sol ? p.sol : N), P2 = x.mode === 'transpo' ? [L[0], L[1].map(e => Object.assign({}, e, {n: e.n && T.reel(e.n, x.i)}))] : L; Son.jouer(P2, {g: p.g, nb: p.nb, ins: p.ins, ryth: Son.R.ryth && x.mode !== 'transpo', tempo: x.tempo && Son.R.tempo === 0 ? x.tempo : (Son.R.tempo || x.tempo || 100), bouton: ev.currentTarget, suivi: t => G.curseur(geo, t)}); };
    $$('[data-a=indice]').onclick = () => { if (!sol) indice(); }; $$('[data-a=sol]').onclick = () => { sol = !sol; Son.arreter(); maj(); }; if ($$('[data-a=trans]')) $$('[data-a=trans]').onclick = () => { vue = vue === 'red' ? 'trans' : 'red'; maj(); }; $$('[data-a=raz]').onclick = () => { N = vide(p); sel = null; sol = false; vue = 'red'; maj(); };
    const api = {el, x, p, geo: () => geo, midi: m => { if (sol || vue === 'trans') return; const e = suivante(voix) || (sel && N[sel.v].find(z => z.t === sel.t && z.vide)); if (!e) return; const c = x.mode === 'transpo' ? null : A.accordA(p.g, e.t), v = N[voix].includes(e) ? voix : sel.v; poser(v, e.t, epeler(m, c, armDe(v))); if (!suivante(voix)) { const k = edit.find(w => suivante(w)); if (k !== undefined) { voix = k; maj(); } } }, touche: k => { if (k === 'ArrowUp') h.bouger(1); else if (k === 'ArrowDown') h.bouger(-1); else if (k === 'Delete' || k === 'Backspace') h.effacer(); else if (k === '#' || k === '+') h.alterer(1); else if (k === '-' || k === 'b') h.alterer(-1); else if (k === '=' || k === 'n') h.alterer(0); else return false; return !!sel; }, maj, etat: () => ({N, fini, R: corriger(x, p, N)}), remplir: () => { N = p.sol.map((l, v) => l.map((e, i) => Object.assign({}, e, {vide: !p.donnees.includes(v) && !!e.n}))); maj(); }};
    maj(); return api;
  }
  return {monter, preparer, corriger, vide, epeler, outils, get courant() { return courant; }, set courant(c) { courant = c; }};
})();
if (typeof module !== 'undefined') module.exports = At;
