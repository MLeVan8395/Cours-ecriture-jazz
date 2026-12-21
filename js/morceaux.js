// Mélodies et grilles du studio. Études écrites pour l'appli, sauf mention « traditionnel ».
const MORCEAUX = [
  {id: 'saints', t: 'When the Saints Go Marching In (traditionnel)', arm: -1, temps: 4, tempo: 160,
    g: 'F | F | F | F | F | F | F | C7 | F | F7 | Bb | Bb | F | D7 | Gm7 C7 | F',
    m: 'r:1 F4:1 A4:1 Bb4:1 | C5:4 | r:1 F4:1 A4:1 Bb4:1 | C5:4 | r:1 F4:1 A4:1 Bb4:1 | C5:2 A4:2 | F4:2 A4:2 | G4:4 | r:1 A4:1 A4:1 G4:1 | F4:3 F4:1 | A4:2 C5:1 C5:1 | C5:1 Bb4:3 | r:2 A4:1 Bb4:1 | C5:2 A4:2 | F4:2 G4:2 | F4:4',
    tech: {2: 'unisson*8 deux*4 tapis*2 deux*2', 3: 'unisson*4 serre3*4 tapis*4 ouvert3*4', 4: 'unisson*4 serre4*4 tapis*4 drop2*2 serre4*2', 5: 'unisson*4 double*4 tapis*4 double*2 spread*2'}},
  {id: 'blues', t: 'Blues en F (étude)', arm: -1, temps: 4, tempo: 132,
    g: 'F7 | Bb7 | F7 | F7 | Bb7 | Bb7 | F7 | D7b9 | Gm7 | C7 | F7 D7 | Gm7 C7',
    m: 'r:.5 A4:.5 C5:.5 D5:.5 C5:1 A4:1 | r:.5 Ab4:.5 C5:.5 D5:.5 C5:1 Ab4:1 | r:.5 A4:.5 C5:.5 D5:.5 C5:1 A4:1 | Eb5:1.5 C5:2.5 | r:.5 Ab4:.5 C5:.5 D5:.5 C5:1 Ab4:1 | F4:1 Ab4:1 Bb4:2 | r:.5 A4:.5 C5:.5 D5:.5 C5:1 A4:1 | Eb5:1 C5:1 A4:1 F#4:1 | G4:1 Bb4:.5 A4:.5 Bb4:1 D5:1 | E5:1.5 D5:.5 C5:1 Bb4:1 | A4:1 C5:1 F#4:2 | G4:1 Bb4:1 C5:2',
    tech: {2: 'unisson*4 deux*4 tapis*2 deux*2', 3: 'unisson*4 serre3*4 ouvert3*4', 4: 'unisson*4 serre4*4 drop2*4', 5: 'unisson*4 double*4 ddrop2*2 double*2'}},
  {id: 'anatole', t: 'Anatole en B♭ (étude)', arm: -2, temps: 4, tempo: 168,
    g: 'Bbmaj7 G7 | Cm7 F7 | Bbmaj7 G7 | Cm7 F7 | Fm7 Bb7 | Ebmaj7 Ebm6 | Bbmaj7 G7 | Cm7 F7',
    m: 'D5:1 Bb4:.5 D5:.5 B4:2 | C5:1 Bb4:.5 G4:.5 A4:2 | D5:1 Bb4:.5 D5:.5 F5:1 D5:1 | Eb5:1 C5:1 A4:2 | C5:1 Ab4:1 D5:1 Bb4:1 | G4:1.5 Bb4:.5 C5:2 | D5:1 C5:1 B4:1 G4:1 | Bb4:1 G4:1 A4:2',
    tech: {2: 'unisson*2 deux*6', 3: 'serre3*2 ouvert3*2 tapis*2 serre3*2', 4: 'serre4*4 tapis*2 drop2*2', 5: 'double*4 tapis*2 spread*2'}},
  {id: 'ballade', t: 'Ballade en C (étude)', arm: 0, temps: 4, tempo: 76,
    g: 'Dm7 | G7 | Cmaj7 | A7b9 | Dm7 | Bm7b5 E7b9 | Am7 D7 | G7 | Dm7 | G7 | Em7 | A7b9 | Dm7 | Fm6 | Cmaj7 | C6',
    m: 'F4:1 A4:1 C5:2 | B4:3 A4:1 | G4:1.5 E4:.5 G4:2 | Bb4:3 A4:1 | A4:1 C5:1 E5:2 | D5:2 B4:2 | C5:2 A4:2 | B4:4 | F4:1 A4:1 C5:2 | D5:3 B4:1 | D5:1.5 B4:.5 G4:2 | C#5:3 Bb4:1 | A4:1 C5:1 F5:2 | D5:2 C5:2 | B4:2 G4:2 | E5:4',
    tech: {2: 'tapis*8 deux*8', 3: 'tapis*8 ouvert3*8', 4: 'tapis*8 drop2*8', 5: 'tapis*8 spread*8'}},
  {id: 'mineur', t: 'Blues mineur en Cm (étude)', arm: -3, temps: 4, tempo: 144,
    g: 'Cm7 | Cm7 | Cm7 | Cm7 | Fm7 | Fm7 | Cm7 | Cm7 | Dm7b5 | G7b9 | Cm7 | G7b9',
    m: 'G4:1 C5:.5 D5:.5 Eb5:1 C5:1 | Bb4:1.5 G4:2.5 | G4:1 C5:.5 D5:.5 Eb5:1 C5:1 | F5:1.5 Eb5:2.5 | Ab4:1 C5:.5 D5:.5 Eb5:1 C5:1 | Bb4:1.5 Ab4:2.5 | G4:1 C5:.5 D5:.5 Eb5:1 C5:1 | Bb4:1.5 G4:2.5 | Ab4:1 C5:1 D5:1 F5:1 | Eb5:1.5 D5:.5 B4:2 | C5:1.5 G4:2.5 | Ab4:1 B4:1 D5:2',
    tech: {2: 'unisson*4 deux*4 tapis*4', 3: 'unisson*4 serre3*4 ouvert3*4', 4: 'unisson*4 serre4*4 drop2*4', 5: 'unisson*4 double*4 ddrop2*4'}},
  {id: 'modal', t: 'Thème modal en Dm7 (étude, quartes)', arm: 0, temps: 4, tempo: 138,
    g: 'Dm7 | Dm7 | Dm7 | Dm7 | Dm7 | Dm7 | Dm7 | Dm7',
    m: 'r:2 B4:1.5 A4:.5 | r:4 | r:2 E5:1.5 D5:.5 | r:4 | D5:1 E5:1 B4:1 A4:1 | G4:3 A4:1 | B4:1.5 A4:2.5 | r:4',
    tech: {2: 'unisson*8', 3: 'unisson*8', 4: 'quartes*8', 5: 'quartes*8'}}
];
const depliTech = s => s.split(/\s+/).flatMap(x => { const [t, n] = x.split('*'); return Array(+n || 1).fill(t); });
if (typeof module !== 'undefined') module.exports = {MORCEAUX, depliTech};
