// Arrangement : lecture des mélodies et des grilles, réalisation automatique d'une section de vents, export MusicXML.
const A = (() => {
  // « F4:1 A4:.5~d r:2 » : note:durée en temps ; ~d = note de passage (accord diminué), ~c = approche chromatique
  const melodie = s => { let t = 0; return s.trim().split(/[\s|]+/).filter(Boolean).map(x => { const m = x.match(/^([A-G](?:#|b)?\d|r):([\d.]+)(?:~([dc]))?$/); if (!m) throw new Error('mélodie : ' + x);
    const e = {n: m[1] === 'r' ? null : m[1], d: +m[2], t}; if (m[3]) e.ap = m[3]; t += e.d; return e; }); };
  // « Dm7 G7 | Cmaj7 » : les accords d'une mesure se partagent les temps ; « % » répète la mesure précédente
  function grille(s, temps) {
    temps = temps || 4; const out = [], err = []; let prec = [];
    String(s).replace(/\n/g, '|').replace(/\|+/g, '|').replace(/^\s*\||\|\s*$/g, '').split('|').forEach((b, k) => {
      let c = b.trim().split(/\s+/).filter(Boolean); if (c.length === 1 && c[0] === '%') c = prec; prec = c;
      const n = c.length; c.forEach((x, i) => { const d = n === 3 && temps === 4 ? [2, 1, 1][i] : temps / n, t = k * temps + (n === 3 && temps === 4 ? [0, 2, 3][i] : i * temps / n);
        if (x === '/') { if (out.length) out[out.length - 1].d += d; return; }
        const a = T.accord(x); if (!a) err.push(x); else out.push({t, d, s: x, A: a}); }); });
    out.err = err; return out;
  }
  /* Articulation de chaque noire (phrasé swing) : s = courte (point), t = tenue (tiret), m = courte et accentuée (chapeau).
     Une articulation déjà choisie n'est jamais remplacée. */
  function articuler(l, tempo) { const lent = tempo && tempo < 90; l.forEach((e, i) => { if (e.art || !e.n || Math.abs(e.d - 1) > 1e-6) return; const s = l[i + 1];
      e.art = lent ? 't' : T.mod(e.t, 1) > 1e-6 ? 'm' : !s || !s.n ? 's' : s.d < 1 || s.d >= 1.5 ? 't' : 's'; }); return l; }
  const accordA = (g, t) => { let r = null; for (const c of g) if (c.t <= t + 1e-6) r = c; return r; };
  const nbMes = (mel, g, temps) => Math.max(Math.ceil(((mel.length ? mel[mel.length - 1].t + mel[mel.length - 1].d : 0) - 1e-6) / temps), g.length ? Math.floor(g[g.length - 1].t / temps) + 1 : 0, 1);
  const reg = ins => ins.map(i => [T.INS[i].bas, T.INS[i].haut]);

  // réalisation d'une suite de notes avec une technique « en bloc ». Renvoie pour chaque note {v:[...], ap, av (avertissement)}
  function blocs(mel, g, techDe, ins, arm) {
    const R = mel.map(() => null); let prec = null;
    mel.forEach((e, i) => { // 1er passage : notes de l'accord
      if (!e.n || e.ap) return; const tech = techDe(e, i); if (!T.nbVoix[tech] && tech !== 'quartes') return;
      const c = accordA(g, e.t); if (!c) return;
      const l = T.voicings(tech, e.n, c.A, {prec: tech === 'spread' ? prec : null, reg: tech === 'spread' ? reg(ins).map((x, k) => k === 4 ? [T.INS[ins[4]].min, x[1]] : x) : null, arm, nb: ins.length});
      if (l.length) { R[i] = {v: l[0].v, tech}; if (tech === 'spread') prec = l[0].v; } });
    for (let i = mel.length - 1; i >= 0; i--) { const e = mel[i]; if (!e.n || R[i]) continue; const tech = techDe(e, i); if (!T.nbVoix[tech] && tech !== 'quartes') continue;
      const c = accordA(g, e.t), s = mel[i + 1] && mel[i + 1].n && R[i + 1] && R[i + 1].v.length === ins.length ? R[i + 1].v : null; let v = null, ap = null, av = null;
      if (e.ap !== 'd' && s && (e.d <= 1 || e.ap)) { v = T.chrom(e.n, s); ap = 'c'; }
      if (!v && c && (e.d <= 1 || e.ap)) { v = T.dimVoix(tech, e.n, c.A); ap = 'd'; }
      if (v) R[i] = {v, tech, ap, av};
    }
    mel.forEach((e, i) => { // notes longues étrangères à l'accord : les autres voix tiennent
      if (!e.n || R[i]) return; const tech = techDe(e, i); if (!T.nbVoix[tech] && tech !== 'quartes') return;
      const c = accordA(g, e.t); let base = null;
      if (c) for (let k = 1; k <= 7 && !base; k++) for (const sg of [-1, 1]) { const m2 = T.simple(T.midi(e.n) + sg * k, true); if (!T.degre(c.A, m2)) continue; const l = T.voicings(tech, m2, c.A, {reg: reg(ins)}); const x = l.find(z => T.midi(z.v[1]) < T.midi(e.n)); if (x) { base = x.v; break; } }
      R[i] = {v: base ? [e.n].concat(base.slice(1).map(x => x)) : [e.n].concat(ins.slice(1).map(() => null)), tech, av: c ? `${T.nom(e.n)} n'est ni une note ni une couleur de ${T.symb(c.s)}` : 'pas d\'accord ici'};
    });
    return R;
  }
  // octave choisie pour toute la phrase, pour ne pas casser la ligne
  function octaves(notes, ins) { return ins.map(i => { const I = T.INS[i]; let b = null; [0, -1, -2, 1].forEach((k, r) => { let c = r * .5; notes.forEach(n => { const m = T.midi(n) + 12 * k; c += m > I.max || m < I.min ? 50 : Math.max(0, m - I.haut, I.bas - m) * 2; }); if (!b || c < b.c) b = {c, k}; }); return b.k; }); }
  // tapis : tenues sous la mélodie, conduites au plus près
  function tapis(mel, g, ins, prec, t0, t1) {
    const n = ins.length - 1, out = [];
    g.filter(c => c.t < t1 && c.t + c.d > t0).forEach(c => {
      const a = Math.max(c.t, t0), b = Math.min(c.t + c.d, t1), sous = mel.filter(e => e.n && e.t < b && e.t + e.d > a).map(e => T.midi(e.n));
      const mels = sous, plafond = (sous.length ? Math.min(...sous) : 74) - 1, P = c.A.T.places, sept = [P[3]].concat(c.A.T.alt[3] || []);
      const deg = n === 1 ? [P[1], ...sept] : [...new Set([P[1], ...sept, P[2], ...(c.A.T.coul[0] || []), ...(c.A.T.coul[2] || []), ...(n > 3 ? ['1'] : [])])], H = [];
      deg.forEach(d => { for (let o = 2; o <= 5; o++) { const x = T.txt(Object.assign(T.N(T.note(c.A, d)), {o})), m = T.midi(x); if (m <= Math.max(plafond, 57) && m >= 43) H.push({x, d, m}); } });
      H.sort((p, q) => q.m - p.m); let best = null;
      const rec = (k, i0, ch, cout) => { if (best && cout >= best.c) return; if (k === n) { const ds = ch.map(h => h.d);
          if (n > 1 && (!ds.includes(P[1]) || !ds.some(d => sept.includes(d)))) return; if (new Set(ds).size < Math.min(n, 4) || ds.filter(d => sept.includes(d)).length > 1) return;
          const df = T.defauts(ch.map(h => h.x), c.A).filter(d => d.t !== 'demi').length; const fr = ch.filter(h => mels.some(m => m - h.m > 0 && (m - h.m) % 12 === 1)).length; const cc = cout + df * 20 + fr * 12; if (!best || cc < best.c) best = {c: cc, v: ch.map(h => h.x)}; return; }
        for (let i = i0; i < H.length; i++) { const h = H[i], I = T.INS[ins[k + 1]]; if (h.m < I.bas || h.m > I.haut) continue;
          let c2 = cout + (prec && prec[k] ? Math.abs(T.midi(prec[k]) - h.m) * 1 : Math.abs(h.m - (Math.min(plafond, 69) - 4 - k * 4)) * .7) + (sept.indexOf(h.d) > 0 ? .8 : 0); if (k && (ch[k - 1].m - h.m > 12)) c2 += 6;
          rec(k + 1, i + 1, ch.concat(h), c2); } };
      rec(0, 0, [], 0); const v = best ? best.v : ins.slice(1).map(() => null); prec = best ? v : prec; out.push({t: a, d: b - a, v}); });
    return {l: out, prec};
  }
  /* projet : {arm, temps, mel:[{n,d,t,ap}], g:[…], ins:[…], tech:[technique par mesure], ret:{"voix,temps": note corrigée à la main}}
     -> {parties:[[{n,d,t,ap}]], av:[avertissements]} */
  function realiser(p) {
    const {mel, g, ins, arm} = p, temps = p.temps || 4, nb = nbMes(mel, g, temps), fin = nb * temps, N = ins.length, av = [];
    const techM = k => p.tech[Math.min(k, p.tech.length - 1)] || 'unisson', techDe = e => techM(Math.floor((e.t + 1e-6) / temps));
    const octs = {}; for (let k = 0; k < nb; k++) if (techM(k) === 'unisson') { let j = k; while (j + 1 < nb && techM(j + 1) === 'unisson') j++; const o = octaves(mel.filter(e => e.n && e.t >= k * temps - 1e-6 && e.t < (j + 1) * temps - 1e-6).map(e => e.n), ins); for (let q = k; q <= j; q++) octs[q] = o; k = j; }
    const parts = ins.map(() => []), R = blocs(mel, g, techDe, ins, arm);
    mel.forEach((e, i) => { const tech = techDe(e); if (tech === 'tapis') { parts[0].push(Object.assign({}, e)); return; }
      let v = tech === 'unisson' ? (e.n ? octs[Math.floor((e.t + 1e-6) / temps)].map(k => T.oct(e.n, k)) : ins.map(() => null)) : tech === 'seule' ? ins.map((x, k) => k ? null : e.n) : R[i] ? R[i].v : ins.map((x, k) => k ? null : e.n);
      if (R[i] && R[i].av) av.push({t: e.t, m: R[i].av});
      ins.forEach((x, k) => parts[k].push({n: v[k] || null, d: e.d, t: e.t, art: e.art, ap: k === 0 && R[i] && R[i].ap || undefined})); });
    let prec = null;
    for (let k = 0; k < nb; k++) if (techM(k) === 'tapis') { let j = k; while (j + 1 < nb && techM(j + 1) === 'tapis') j++;
      const r = tapis(mel, g, ins, prec, k * temps, (j + 1) * temps); r.l.forEach(c => c.v.forEach((n, q) => parts[q + 1].push({n, d: c.d, t: c.t}))); k = j; }
    parts.forEach((pt, k) => { pt.sort((a, b) => a.t - b.t); // une tenue de la mélodie ne doit pas recouvrir le tapis suivant ; on comble les trous par des silences
      const out = []; let t = 0; pt.forEach(e => { if (e.t < t - 1e-6) { const c = t - e.t; if (c >= e.d) return; e.t += c; e.d -= c; } if (e.t > t + 1e-6) out.push({n: null, d: e.t - t, t}); out.push(e); t = e.t + e.d; }); if (t < fin - 1e-6) out.push({n: null, d: fin - t, t}); parts[k] = out; });
    if (p.ret) parts.forEach((pt, k) => pt.forEach(e => { const r = p.ret[k + ',' + (+e.t.toFixed(3))]; if (r && e.n) { e.n = r; e.main = 1; } }));
    parts.forEach(pt => { if (p.arts) pt.forEach(e => { const a = p.arts[+e.t.toFixed(3) + '/' + e.d]; if (a && e.n) e.art = a; }); articuler(pt, p.tempo); });
    // contrôle vertical, à chaque attaque
    const at = [...new Set(parts.flat().map(e => +e.t.toFixed(3)))].sort((a, b) => a - b);
    at.forEach(t => { const c = accordA(g, t); if (!c) return; const v = parts.map(pt => { const e = pt.find(x => x.t <= t + 1e-6 && x.t + x.d > t + 1e-6); return e ? e.n : null; });
      const tech = techM(Math.floor((t + 1e-6) / temps)); if (tech === 'unisson') { v.forEach((x, k) => { if (x) { const q = T.verifEmpilement([x], c.A, [ins[k]]); q.e.concat(q.c).forEach(m => av.push({t, m})); } }); return; }
      const q = T.verifEmpilement(v, c.A, ins); q.e.forEach(m => av.push({t, m, g: 1})); q.c.forEach(m => av.push({t, m})); });
    return {parties: parts, av, nb};
  }

  // découpe une durée aux barres de mesure et en valeurs simples
  const VAL = [4, 3, 2, 1.5, 1, .75, .5, .25];
  function morceaux(e, temps) { const out = []; let t = e.t, r = e.d;
    while (r > 1e-6) { const reste = temps - T.mod(t, temps) , pos = T.mod(t, 1); let m = Math.min(r, reste < 1e-6 ? temps : reste);
      if (pos > 1e-6 && m > 1 - pos + 1e-6 && !(Math.abs(pos - .5) < 1e-6 && (m === 1 || m === 1.5) && m === r && e.n)) m = 1 - pos;
      const v = VAL.find(x => x <= m + 1e-6) || m; out.push({t, d: v}); t += v; r -= v; } return out; }

  const armT = (k, ins) => { const r = k + T.INS[ins].arm; return r > 6 ? r - 12 : r; };
  function ecritT(n, ins, k) { const x = T.ecrit(n, ins); return k + T.INS[ins].arm > 6 ? T.simple(T.midi(x), true) : x; }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  function musicxml(p, r, titre) {
    const temps = p.temps || 4, DIV = 4, TY = {4: ['whole', 0], 3: ['half', 1], 2: ['half', 0], 1.5: ['quarter', 1], 1: ['quarter', 0], .75: ['eighth', 1], .5: ['eighth', 0], .25: ['16th', 0]};
    const KIND = {maj7: 'major-seventh', maj: 'major', m7: 'minor-seventh', m: 'minor', m6: 'minor-sixth', mM7: 'major-minor', '7': 'dominant', '7alt': 'dominant', '7sus4': 'suspended-fourth', m7b5: 'half-diminished', o7: 'diminished-seventh'};
    let o = `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n<score-partwise version="3.1"><work><work-title>${esc(titre)}</work-title></work><part-list>`;
    p.ins.forEach((i, k) => o += `<score-part id="P${k + 1}"><part-name>${T.INS[i].nom}</part-name><part-abbreviation>${T.INS[i].ab}</part-abbreviation><score-instrument id="P${k + 1}-I1"><instrument-name>${T.INS[i].nom}</instrument-name></score-instrument><midi-instrument id="P${k + 1}-I1"><midi-channel>${k + 1}</midi-channel><midi-program>${T.INS[i].midi}</midi-program></midi-instrument></score-part>`);
    o += '</part-list>';
    p.ins.forEach((ins, k) => { const I = T.INS[ins]; o += `<part id="P${k + 1}">`; const mc = r.parties[k].flatMap(e => { const m = morceaux(e, temps); return m.map((x, j) => ({t: x.t, d: x.d, n: e.n, art: j ? null : e.art, deb: e.n && j < m.length - 1, fin: e.n && j > 0})); });
      for (let b = 0; b < r.nb; b++) { o += `<measure number="${b + 1}">`;
        if (!b) { const cl = I.cleT || I.cle; o += `<attributes><divisions>${DIV}</divisions><key><fifths>${armT(p.arm, ins)}</fifths></key><time><beats>${temps}</beats><beat-type>4</beat-type></time><clef><sign>${cl === 'bass' ? 'F' : 'G'}</sign><line>${cl === 'bass' ? 4 : 2}</line></clef>`;
          if (I.tr[1]) o += `<transpose><diatonic>${-(I.tr[0] % 7)}</diatonic><chromatic>${-(I.tr[1] % 12)}</chromatic>${I.tr[1] >= 12 ? `<octave-change>-1</octave-change>` : ''}</transpose>`; o += '</attributes>'; }
        const el = mc.filter(x => x.t >= b * temps - 1e-6 && x.t < (b + 1) * temps - 1e-6), ch = p.g.filter(c => c.t >= b * temps - 1e-6 && c.t < (b + 1) * temps - 1e-6);
        el.forEach(x => { ch.filter(c => c.t >= x.t - 1e-6 && c.t < x.t + x.d - 1e-6).forEach(c => { const rt = T.N(ecritT(c.A.r, ins, p.arm)); o += `<harmony><root><root-step>${T.L[rt.s]}</root-step>${rt.a ? `<root-alter>${rt.a}</root-alter>` : ''}</root><kind text="${esc(c.s.replace(/^[A-G][b#]?/, ''))}">${KIND[c.A.type]}</kind>${c.t > x.t ? `<offset>${Math.round((c.t - x.t) * DIV)}</offset>` : ''}</harmony>`; });
          const ty = TY[x.d] || ['quarter', 0]; o += '<note>'; if (x.n) { const n = T.N(ecritT(x.n, ins, p.arm)); o += `<pitch><step>${T.L[n.s]}</step>${n.a ? `<alter>${n.a}</alter>` : ''}<octave>${n.o}</octave></pitch>`; } else o += '<rest/>';
          o += `<duration>${x.d * DIV}</duration>${x.fin ? '<tie type="stop"/>' : ''}${x.deb ? '<tie type="start"/>' : ''}<voice>1</voice><type>${ty[0]}</type>${ty[1] ? '<dot/>' : ''}`;
          if (x.fin || x.deb || (x.art && x.n)) o += `<notations>${x.fin ? '<tied type="stop"/>' : ''}${x.deb ? '<tied type="start"/>' : ''}${x.art && x.n ? `<articulations>${{s: '<staccato/>', t: '<tenuto/>', m: '<strong-accent type="up"/>'}[x.art]}</articulations>` : ''}</notations>`; o += '</note>'; });
        if (b === r.nb - 1) o += '<barline location="right"><bar-style>light-heavy</bar-style></barline>'; o += '</measure>'; }
      o += '</part>'; });
    return o + '</score-partwise>';
  }
  return {articuler, melodie, grille, accordA, nbMes, blocs, octaves, tapis, realiser, morceaux, armT, ecritT, musicxml, reg};
})();
if (typeof module !== 'undefined') module.exports = A;
