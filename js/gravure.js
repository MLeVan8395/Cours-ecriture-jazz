// Gravure : dessine une partition (VexFlow) et garde la position des notes pour l'écriture au doigt ou à la souris.
const G = (() => {
  const V = Vex.Flow, KEYS = {0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'B', 6: 'F#', '-1': 'F', '-2': 'Bb', '-3': 'Eb', '-4': 'Ab', '-5': 'Db', '-6': 'Gb'};
  const COUL = ['#b3261e', '#b35c00', '#1e7b34', '#1f4e8c', '#7b2d8e'], NOIR = '#1c2633';
  const VD = {4: ['w', 0], 3: ['h', 1], 2: ['h', 0], 1.5: ['q', 1], 1: ['q', 0], .75: ['8', 1], .5: ['8', 0], .25: ['16', 0]};
  const BAS = {treble: 30, bass: 18}, FONT = 'Verdana, Geneva, "DejaVu Sans", sans-serif';
  const vk = n => { const x = T.N(n); return T.L[x.s].toLowerCase() + (x.a ? {1: '#', '-1': 'b', 2: '##', '-2': 'bb'}[x.a] : '') + '/' + x.o; };
  const PORTEES = {deux: [0, 0], serre3: [0, 0, 0], ouvert3: [0, 0, 1], serre4: [0, 0, 0, 0], drop2: [0, 0, 1, 1], drop3: [0, 0, 1, 1], drop24: [0, 0, 1, 1], double: [0, 0, 0, 1, 1], ddrop2: [0, 0, 0, 1, 1], spread: [0, 0, 0, 1, 1], quartes: [0, 0, 0, 1, 1]};
  /* S = {temps, nb, g:[accords], portees:[{cle, arm, nom, vs:[[{n,d,t,ap}], …], num:[numéro de voix], accords:bool}], couleurs, coldef:{t:couleur}, sel:{v,t}, parMes, titreMes}
     o = {largeur, echelle} ; renvoie {svg, geo} */
  function graver(hote, S, o) {
    o = o || {}; const temps = S.temps, ech = o.echelle || 1, W = Math.max(300, (o.largeur || hote.clientWidth || 700) / ech), nbP = S.portees.length;
    const nks = Math.max(...S.portees.map(p => Math.abs(p.arm))), nomW = S.portees.some(p => p.nom) ? 46 : 0, G0 = 12 + nomW, tete = 46 + nks * 11;
    const larg = k => { const at = new Set(); S.portees.forEach(p => p.vs.forEach(v => v.forEach(e => { if (e.t >= k * temps - 1e-6 && e.t < (k + 1) * temps - 1e-6) at.add(e.t.toFixed(3)); }))); const nc = S.g.filter(c => c.t >= k * temps - 1e-6 && c.t < (k + 1) * temps - 1e-6).length; return Math.max(100, 46 + at.size * 36, nc * 78); };
    const lignes = []; let li = [], w = 0; const max = S.parMes || 4;
    for (let k = 0; k < S.nb; k++) { const l = larg(k), t = G0 + tete + (lignes.length ? 0 : 24); if (li.length && (w + l + t > W || li.length >= max)) { lignes.push(li); li = []; w = 0; } li.push(k); w += l; } if (li.length) lignes.push(li);
    hote.innerHTML = ''; const rd = new V.Renderer(hote, V.Renderer.Backends.SVG), cx = rd.getContext(); const geo = {ev: [], st: [], ech}; let y = 6; const svg = hote.querySelector('svg');
    const ajout = [], fond = [];
    lignes.forEach((ms, iL) => {
      // hauteur nécessaire au-dessus et au-dessous de chaque portée
      const ys = []; let yy = y;
      S.portees.forEach((p, ip) => { let hi = BAS[p.cle] + 8, lo = BAS[p.cle]; p.vs.forEach(v => v.forEach(e => { if (e.n && e.t < (ms[ms.length - 1] + 1) * temps && e.t + e.d > ms[0] * temps) { const q = T.dpos(e.n); hi = Math.max(hi, q); lo = Math.min(lo, q); } }));
        const marge = (hi - BAS[p.cle] - 8) * 5 + (ip === 0 || p.accords ? 48 : 16) + (p.vs.length > 1 && !p.memeRythme ? 14 : 8); yy += marge; ys.push(yy); yy += 40 + Math.max(0, (BAS[p.cle] - lo) * 5) + 22; });
      const t0 = tete + (iL ? 0 : 24), dispo = W - G0 - 8 - t0, som = ms.reduce((a, k) => a + larg(k), 0), plein = iL < lignes.length - 1 || som > dispo * .55, f = plein ? dispo / som : Math.min(1.35, dispo / som);
      let x = G0; const deb = [];
      ms.forEach((k, im) => { const lw = larg(k) * f + (im ? 0 : t0), tous = [];
        S.portees.forEach((p, ip) => {
          const st = new V.Stave(x, ys[ip] - 40, lw, {space_above_staff_ln: 4}); st.setStyle({strokeStyle: '#55606e', fillStyle: NOIR});
          if (!im) { st.addClef(p.cle); if (p.arm) st.addKeySignature(KEYS[p.arm]); if (!iL) st.addTimeSignature(temps + '/4'); }
          if (k === S.nb - 1) st.setEndBarType(V.Barline.type.END);
          st.setContext(cx).draw(); deb[ip] = deb[ip] || st; geo.st.push({iL, ip, k, x: st.getNoteStartX() - 8, x1: x + lw, y0: st.getYForLine(0), y4: st.getYForLine(4), cle: p.cle, num: p.num, arm: p.arm});
          // regroupe les voix de même rythme
          const mc = p.vs.map(v => v.filter(e => e.t < (k + 1) * temps - 1e-6 && e.t + e.d > k * temps + 1e-6).flatMap(e => { const m = A.morceaux(e, temps); return m.map((z, j) => ({t: z.t, d: z.d, e, n: e.n, lie: e.n && j < m.length - 1, j})); }).filter(z => z.t >= k * temps - 1e-6 && z.t < (k + 1) * temps - 1e-6));
          const grp = []; mc.forEach((l, iv) => { const sig = l.map(z => z.t.toFixed(3) + ':' + z.d).join(); const g = grp.find(h => h.sig === sig); if (g) g.vs.push(iv); else grp.push({sig, vs: [iv]}); });
          const voix = grp.map((g, ig) => { const base = mc[g.vs[0]];
            const notes = base.map((z, iz) => { const l = g.vs.map(iv => ({iv, z: mc[iv][iz]})).filter(q => q.z.n).sort((a, b) => T.midi(a.z.n) - T.midi(b.z.n) || a.iv - b.iv), vd = VD[z.d] || ['q', 0]; let nt;
              const vide = g.vs.some(iv => mc[iv][iz].e.vide);
              if (!l.length && vide) nt = new V.GhostNote({duration: vd[0], dots: vd[1]});
              else if (!l.length) { if (ig && z.d >= 1 && grp.length > 1) nt = new V.GhostNote({duration: vd[0], dots: vd[1]}); else { nt = new V.StaveNote({keys: [z.d === 4 ? (p.cle === 'bass' ? 'f/3' : 'd/5') : p.cle === 'bass' ? 'd/3' : 'b/4'], duration: vd[0] + 'r', dots: vd[1], clef: p.cle}); if (vd[1]) V.Dot.buildAndAttach([nt], {all: true}); } }
              else { const vus = new Set(), u = l.filter(q => { const h = vk(q.z.n); if (vus.has(h)) return false; vus.add(h); return true; });
                nt = new V.StaveNote({keys: u.map(q => vk(q.z.n)), duration: vd[0], dots: vd[1], clef: p.cle, auto_stem: grp.length === 1, stem_direction: grp.length === 1 ? undefined : ig === 0 ? 1 : -1});
                if (vd[1]) V.Dot.buildAndAttach([nt], {all: true});
                u.forEach((q, i) => { const c = S.couleurs ? COUL[p.num[q.iv]] : q.z.e.main ? '#1f4e8c' : NOIR; nt.setKeyStyle(i, {fillStyle: c, strokeStyle: c}); }); nt._u = u;
                const ar = !z.j && l[0].z.e.art; if (ar) { const dir = nt.getStemDirection(), haut = ar === 'm' || (grp.length > 1 ? ig === 0 : dir === -1); nt.addModifier(new V.Articulation({s: 'a.', t: 'a-', m: 'a^'}[ar]).setPosition(haut ? V.Modifier.Position.ABOVE : V.Modifier.Position.BELOW), haut ? u.length - 1 : 0); nt._ah = haut; } }
              nt._z = z; nt._g = g; return nt; });
            const vv = new V.Voice({num_beats: temps, beat_value: 4}).setMode(V.Voice.Mode.SOFT); vv.addTickables(notes); vv._notes = notes; vv._ig = ig; return vv; });
          V.Accidental.applyAccidentals(voix, KEYS[p.arm]); tous.push({st, voix, grp, ip, p}); });
        const fm = new V.Formatter(); tous.forEach(q => { if (q.voix.length) fm.joinVoices(q.voix); }); const all = tous.flatMap(q => q.voix), nsx = Math.max(...tous.map(q => q.st.getNoteStartX())); tous.forEach(q => q.st.setNoteStartX(nsx));
        if (all.length) fm.format(all, x + lw - nsx - 14);
        const evs = {};
        tous.forEach(q => q.voix.forEach(v => { const bm = V.Beam.generateBeams(v._notes.filter(n => n instanceof V.StaveNote), {groups: [new V.Fraction(1, 4)], maintain_stem_directions: q.voix.length > 1, stem_direction: q.voix.length > 1 ? (v._ig ? -1 : 1) : undefined});
          v.draw(cx, q.st); bm.forEach(b => b.setContext(cx).draw());
          v._notes.forEach((n, iz) => { const X = n.getAbsoluteX() + 6; const key = n._z.t.toFixed(3); if (!evs[key] || n instanceof V.StaveNote) evs[key] = {x: X, t: n._z.t, k, iL};
            if (n._u) { const yk = n.getYs(); n._u.forEach((r, i) => { geo.ev.push({haut: (n.getStemDirection && n.getStemDirection() === 1 && n._z.d < 4 ? Math.min(...yk) - 34 : Math.min(...yk) - 6) - (n._ah ? 12 : 0), t: r.z.e.t, tm: r.z.t, v: q.p.num[r.iv], x: X, y: yk[i], ip: q.ip, iL});
              if (r.z.lie) { const s = n._z.lieN = true; geo.liens = geo.liens || []; geo.liens.push({v: q.p.num[r.iv], ip: q.ip, t: r.z.e.t, j: r.z.j, x: X, y: yk[i], iL, dir: q.voix.length > 1 ? (v._ig ? 1 : -1) : (i === 0 ? 1 : -1), d: 1}); }
              if (r.z.j > 0) { geo.liens = geo.liens || []; geo.liens.push({v: q.p.num[r.iv], ip: q.ip, t: r.z.e.t, j: r.z.j - 1, x: X, y: yk[i], iL, d: 0}); }
              if (r.z.e.ap && r.z.j === 0 && S.marques) geo.ap = 1, ajout.push(txt(X, ys[q.ip] - 40 + (Math.min(...yk) < ys[q.ip] ? 0 : 0) + 34 - Math.max(0, ys[q.ip] - Math.min(...yk)) - (n.getStemDirection && n.getStemDirection() === 1 && n._z.d < 4 && Math.min(...yk) - 35 < ys[q.ip] ? Math.max(0, ys[q.ip] - Math.min(...yk) + 35 - Math.max(0, ys[q.ip] - Math.min(...yk))) : 0), r.z.e.ap === 'c' ? 'chr' : 'dim', 9.5, '#7b2d8e', 'italic')); }); } }); }));
        geo.col = geo.col || []; const L2 = Object.values(evs).sort((a, b) => a.t - b.t); L2.forEach((e, i) => { e.x0 = i ? (L2[i - 1].x + e.x) / 2 : nsx - 6; e.x1 = i < L2.length - 1 ? (e.x + L2[i + 1].x) / 2 : x + lw - 3; e.y0 = ys[0] - 10; e.y1 = ys[nbP - 1] + 50; geo.col.push(e); });
        // accords
        S.portees.forEach((p, ip) => { if (ip && !p.accords) return; const haut = Math.min(ys[ip], ...geo.ev.filter(e => e.iL === iL && e.ip === ip).map(e => e.y - 26));
          S.g.filter(c => c.t >= k * temps - 1e-6 && c.t < (k + 1) * temps - 1e-6).forEach(c => { let X = null; for (const e of L2) if (Math.abs(e.t - c.t) < 1e-3) X = e.x; if (X === null) { const av = L2.filter(e => e.t < c.t).pop(), ap = L2.find(e => e.t > c.t), a = av || {t: k * temps, x: nsx}, b = ap || {t: (k + 1) * temps, x: x + lw}; X = a.x + (b.x - a.x) * (c.t - a.t) / (b.t - a.t); }
            geo.acc = geo.acc || []; geo.acc.push({X, ip, iL, s: S.symbT ? S.symbT(c, p) : c.s}); }); });
        if (S.titreMes) { const m = S.titreMes(k); if (m) ajout.push(txt(x + (im ? 2 : t0 - 12), ys[nbP - 1] + 66, m, 9.5, '#5d6b7c', 'normal', 'start')); }
        x += lw; });
      // accords : tous à la même hauteur sur la ligne
      S.portees.forEach((p, ip) => { const l = (geo.acc || []).filter(a => a.iL === iL && a.ip === ip); if (!l.length) return; let haut = ys[ip]; geo.ev.filter(e => e.iL === iL && e.ip === ip).forEach(e => { haut = Math.min(haut, e.haut); });
        l.forEach(a => ajout.push(txt(a.X - 6, haut - (S.marques && geo.ap ? 20 : 11), T.symb(a.s), 13.5, '#1f4e8c', 'normal', 'start', 700))); });
      if (nbP > 1) { const c = new V.StaveConnector(deb[0], deb[nbP - 1]); c.setType(V.StaveConnector.type.SINGLE).setContext(cx).draw(); const b = new V.StaveConnector(deb[0], deb[nbP - 1]); b.setType(S.accolade ? V.StaveConnector.type.BRACE : V.StaveConnector.type.BRACKET).setContext(cx).draw(); }
      S.portees.forEach((p, ip) => { if (p.nom) ajout.push(txt(2, ys[ip] + 24, p.nom, 10.5, NOIR, 'normal', 'start')); });
      if (iL && !o.sansNum) ajout.push(txt(G0, ys[0] - 14, String(ms[0] + 1), 9.5, '#5d6b7c', 'normal', 'start'));
      (geo.sys = geo.sys || []).push([y, yy + (S.titreMes ? 14 : 0) + 6]); y = yy + (S.titreMes ? 14 : 0) + 6; });
    // liaisons de prolongation
    (geo.liens || []).filter(a => a.d).forEach(a => { const b = geo.liens.find(z => !z.d && z.v === a.v && z.ip === a.ip && z.t === a.t && z.j === a.j); const x2 = b && b.iL === a.iL ? b.x - 7 : a.x + 34, dy = a.dir * 8; ajout.push(`<path d="M${a.x + 7} ${a.y + dy * .6} Q${(a.x + x2) / 2} ${a.y + dy * 1.9} ${x2} ${a.y + dy * .6}" fill="none" stroke="${NOIR}" stroke-width="1.3"/>`); if (b && b.iL !== a.iL) ajout.push(`<path d="M${b.x - 28} ${b.y + dy * .6} Q${b.x - 18} ${b.y + dy * 1.6} ${b.x - 7} ${b.y + dy * .6}" fill="none" stroke="${NOIR}" stroke-width="1.3"/>`); });
    if (S.coldef) geo.col.forEach(c => { const d = S.coldef[c.t.toFixed(3)]; if (d) fond.push(`<rect x="${c.x0}" y="${c.y0}" width="${Math.max(8, c.x1 - c.x0)}" height="${c.y1 - c.y0}" rx="5" fill="${d}" fill-opacity=".13"/>`); });
    if (S.sel) geo.ev.filter(e => e.v === S.sel.v && Math.abs(e.t - S.sel.t) < 1e-3).slice(0, 1).forEach(e => ajout.push(`<circle cx="${e.x}" cy="${e.y}" r="11" fill="none" stroke="${COUL[S.sel.v]}" stroke-width="1.6" stroke-dasharray="3 2"/>`));
    svg.setAttribute('viewBox', `0 0 ${W} ${y}`); svg.setAttribute('width', W * ech); svg.setAttribute('height', y * ech); svg.style.cssText = 'display:block;max-width:100%;height:auto;touch-action:manipulation';
    const NS = 'http://www.w3.org/2000/svg', gf = document.createElementNS(NS, 'g'), ga = document.createElementNS(NS, 'g'), gc = document.createElementNS(NS, 'g'); gf.innerHTML = fond.join(''); ga.setAttribute('stroke', 'none'); ga.innerHTML = ajout.join(''); gc.setAttribute('class', 'curseur'); svg.insertBefore(gf, svg.firstChild); svg.insertBefore(gc, svg.firstChild); svg.appendChild(ga);
    geo.svg = svg; geo.curseur = gc; geo.W = W; geo.H = y; return geo;
  }
  const txt = (x, y, s, size, c, st, anc, w) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family='${FONT}' font-size="${size}" font-style="${st || 'normal'}" font-weight="${w || 400}" text-anchor="${anc || 'middle'}" fill="${c}">${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
  // colonne et hauteur touchées
  function toucher(geo, ev) { const r = geo.svg.getBoundingClientRect(), X = (ev.clientX - r.left) * geo.W / r.width, Y = (ev.clientY - r.top) * geo.H / r.height;
    const st = geo.st.filter(s => X >= s.x - 40 && X <= s.x1).sort((a, b) => Math.abs((a.y0 + a.y4) / 2 - Y) - Math.abs((b.y0 + b.y4) / 2 - Y)); if (!st.length) return null;
    const iL = st[0].iL, col = geo.col.filter(c => c.iL === iL).sort((a, b) => (X < a.x0 ? a.x0 - X : X > a.x1 ? X - a.x1 : 0) - (X < b.x0 ? b.x0 - X : X > b.x1 ? X - b.x1 : 0))[0]; if (!col) return null;
    return {X, Y, iL, t: col.t, st, pour: v => { const s = geo.st.find(q => q.iL === iL && q.k === col.k && q.num.includes(v)); if (!s) return null; const p = Math.round((s.y4 - Y) / 5) + BAS[s.cle], sd = T.mod(p, 7); return {n: T.txt({s: sd, a: T.armure(s.arm)[sd] || 0, o: Math.floor(p / 7)}), p, bas: BAS[s.cle]}; }}; }
  function curseur(geo, t) { if (!geo) return; if (t === null) { geo.curseur.innerHTML = ''; return; } let c = null; geo.col.forEach(q => { if (q.t <= t + 1e-3 && (!c || q.t > c.t)) c = q; }); if (c) geo.curseur.innerHTML = `<rect x="${c.x - 11}" y="${c.y0}" width="22" height="${c.y1 - c.y0}" rx="6" fill="#f2b134" fill-opacity=".35"/>`; }
  // partition réduite (1 ou 2 portées) et conducteur
  const voixDe = (l) => l;
  function reduit(parties, g, arm, temps, nb, tech, plus) { const P = PORTEES[tech] || parties.map((x, i) => i < (parties.length > 3 ? 3 : parties.length > 2 ? 2 : parties.length) ? 0 : 1), u = [...new Set(P.slice(0, parties.length))];
    return Object.assign({temps, nb, g, accolade: true, couleurs: true, marques: true, portees: u.map(k => { const num = parties.map((x, i) => i).filter(i => P[i] === k); return {cle: k ? 'bass' : 'treble', arm, num, vs: num.map(i => parties[i])}; })}, plus || {}); }
  function conducteur(parties, g, arm, temps, nb, ins, ecrit, plus) {
    return Object.assign({temps, nb, g, marques: true, portees: ins.map((x, i) => { const I = T.INS[x], ka = ecrit ? A.armT(arm, x) : arm; return {ins: x, cle: ecrit && I.cleT ? I.cleT : I.cle, arm: ka, nom: I.ab, num: [i], vs: [parties[i].map(e => Object.assign({}, e, {n: e.n && ecrit ? A.ecritT(e.n, x, arm) : e.n}))]}; })}, plus || {}); }
  return {graver, toucher, curseur, reduit, conducteur, PORTEES, COUL};
})();
