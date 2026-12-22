// Book chapter: Semiconductor Electronics. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D, PI = Math.PI;

// ---------- helpers ----------
// Diode on a horizontal wire from x1 to x2 at height y, pointing right (conventional current flows left to right).
function diode(x1, x2, y, o) {
  o = o || {}; var m = (x1 + x2) / 2, c = o.color || 'k';
  return D.line(x1, y, m - 9, y, { color: c, w: 1.8 }) + D.line(m + 9, y, x2, y, { color: c, w: 1.8 }) +
    D.poly([[m - 9, y - 10], [m + 9, y], [m - 9, y + 10]], { closed: true, color: c, fill: 'soft', w: 1.8 }) + D.line(m + 9, y - 10, m + 9, y + 10, { color: c, w: 2.4 }) +
    (o.zener ? D.line(m + 9, y - 10, m + 4, y - 14, { color: c, w: 2 }) + D.line(m + 9, y + 10, m + 14, y + 14, { color: c, w: 2 }) : '') +
    (o.label ? D.text(m, y - 18, o.label, { size: 12, math: false }) : '');
}
// Vertical diode from y1 (top) to y2, pointing up (o.up) or down.
function vdiode(x, y1, y2, o) {
  o = o || {}; var m = (y1 + y2) / 2, c = o.color || 'k', s = o.up ? -1 : 1;
  return D.line(x, y1, x, m - 9, { color: c, w: 1.8 }) + D.line(x, m + 9, x, y2, { color: c, w: 1.8 }) +
    D.poly([[x - 10, m - 9 * s], [x, m + 9 * s], [x + 10, m - 9 * s]], { closed: true, color: c, fill: 'soft', w: 1.8 }) + D.line(x - 10, m + 9 * s, x + 10, m + 9 * s, { color: c, w: 2.4 }) +
    (o.zener ? D.line(x - 10, m + 9 * s, x - 14, m + 4 * s, { color: c, w: 2 }) + D.line(x + 10, m + 9 * s, x + 14, m + 14 * s, { color: c, w: 2 }) : '') +
    (o.label ? D.text(x + 18, m, o.label, { size: 12, math: false, anchor: 'start' }) : '');
}
function gate(type) {
  var p = [], x = 50, y = 25, bub = /^N(AND|OR|OT)$/.test(type) || type === 'NOT', outX;
  if (type === 'AND' || type === 'NAND') { p.push(D.path('M' + x + ' ' + y + ' L' + (x + 22) + ' ' + y + ' A 20 20 0 0 1 ' + (x + 22) + ' ' + (y + 40) + ' L' + x + ' ' + (y + 40) + ' Z', { color: 'c', fill: 'soft', w: 2 })); outX = x + 42; }
  else if (type === 'OR' || type === 'NOR') { p.push(D.path('M' + x + ' ' + y + ' Q ' + (x + 14) + ' ' + (y + 20) + ' ' + x + ' ' + (y + 40) + ' Q ' + (x + 30) + ' ' + (y + 40) + ' ' + (x + 46) + ' ' + (y + 20) + ' Q ' + (x + 30) + ' ' + y + ' ' + x + ' ' + y + ' Z', { color: 'c', fill: 'soft', w: 2 })); outX = x + 46; }
  else { p.push(D.poly([[x, y], [x + 36, y + 20], [x, y + 40]], { closed: true, color: 'c', fill: 'soft', w: 2 })); outX = x + 36; }
  if (bub) { p.push(D.circle(outX + 5, y + 20, 5, { color: 'c', w: 2 })); outX += 10; }
  if (type === 'NOT') p.push(D.line(15, y + 20, x, y + 20, { w: 1.8 }), D.text(10, y + 20, 'A', { math: true, anchor: 'end' }));
  else { var inset = /OR/.test(type) ? 8 : 0; p.push(D.line(15, y + 10, x + inset, y + 10, { w: 1.8 }), D.line(15, y + 30, x + inset, y + 30, { w: 1.8 }), D.text(10, y + 10, 'A', { math: true, anchor: 'end' }), D.text(10, y + 30, 'B', { math: true, anchor: 'end' })); }
  p.push(D.line(outX, y + 20, 135, y + 20, { w: 1.8 }), D.text(142, y + 20, 'Y', { math: true, anchor: 'start' }));
  return D.svg(160, 90, p, type + ' gate');
}

// ---------- figures ----------
function bandPanel(gap, overlap, lab) {
  var p = [], vbTop = overlap ? 90 : 120, cbBot = overlap ? 70 : 120 - gap;
  p.push(D.rect(30, cbBot - 45, 100, 45, { color: 'b', fill: 'soft', w: 1.4 }), D.text(80, cbBot - 22, 'conduction', { size: 10, math: false, color: 'b' }));
  p.push(D.rect(30, vbTop, 100, 45, { color: 'r', fill: 'soft', w: 1.4 }), D.text(80, vbTop + 22, 'valence', { size: 10, math: false, color: 'r' }));
  if (!overlap) { p.push(D.arrow(145, vbTop, 145, cbBot, { color: 'm', w: 1, head: 5, both: true }), D.text(150, (vbTop + cbBot) / 2, 'E_g', { size: 11, anchor: 'start' })); }
  else p.push(D.text(80, 80, 'bands overlap', { size: 10, math: false, color: 'm' }));
  return D.svg(180, 175, p, lab);
}
var figBands = D.row([[bandPanel(0, true, 'conductor bands'), 'conductor (metal)'], [bandPanel(22, false, 'semiconductor bands'), 'semiconductor: E<sub>g</sub> ≈ 1 eV'], [bandPanel(60, false, 'insulator bands'), 'insulator: E<sub>g</sub> > 3 eV']]);

function lattice(kind) {
  var p = [], cx = [40, 100, 160], cy = [40, 100, 160];
  cy.forEach(function (y) { p.push(D.line(10, y, 190, y, { color: 'm', w: 1, dash: '3 3' })); }); cx.forEach(function (x) { p.push(D.line(x, 10, x, 190, { color: 'm', w: 1, dash: '3 3' })); });
  cx.forEach(function (x) { cy.forEach(function (y) {
    var centre = x === 100 && y === 100, lab = centre && kind === 'n' ? 'P' : centre && kind === 'p' ? 'B' : 'Si';
    p.push(D.circle(x, y, 15, { color: centre && kind ? (kind === 'n' ? 'b' : 'r') : 'k', fill: 'soft', w: 1.6 }), D.text(x, y, lab, { size: 11, math: false, bold: true }));
  }); });
  if (kind === 'n') p.push(D.dot(128, 78, { color: 'b', r: 4 }), D.text(136, 70, 'free electron', { size: 10, color: 'b', math: false, anchor: 'start' }));
  else if (kind === 'p') p.push(D.dot(100, 72, { color: 'r', r: 5, open: true }), D.text(110, 62, 'hole', { size: 10, color: 'r', math: false, anchor: 'start' }));
  else p.push(D.dot(130, 130, { color: 'b', r: 4 }), D.dot(160, 125, { color: 'r', r: 5, open: true }), D.text(130, 145, 'e⁻', { size: 10, color: 'b', math: false }), D.text(170, 140, 'hole', { size: 10, color: 'r', math: false }));
  return D.svg(200, 200, p, kind ? kind + '-type silicon' : 'intrinsic silicon');
}
var figDoping = D.row([[lattice(''), 'intrinsic: pairs from heat'], [lattice('n'), 'n-type: P donates an electron'], [lattice('p'), 'p-type: B leaves a hole']]);

var figPN = (function () {
  var p = [D.rect(20, 30, 380, 90, { color: 'm', w: 1.6 }), D.rect(170, 30, 80, 90, { color: 'o', fill: 'soft', w: 0.01 }), D.line(210, 25, 210, 125, { color: 'k', w: 1.4, dash: '4 3' })];
  [[40, 50], [70, 80], [100, 55], [130, 95], [55, 105], [145, 60], [95, 100]].forEach(function (q) { p.push(D.dot(q[0], q[1], { color: 'r', r: 4, open: true })); });
  [[270, 50], [300, 85], [330, 55], [360, 95], [285, 105], [375, 60], [320, 100]].forEach(function (q) { p.push(D.dot(q[0], q[1], { color: 'b', r: 3.5 })); });
  [50, 75, 100].forEach(function (y) { p.push(D.text(185, y, '−', { color: 'r', bold: true, raw: true, size: 14 }), D.text(235, y, '+', { color: 'b', bold: true, raw: true, size: 14 })); });
  p.push(D.text(95, 20, 'p-side (holes)', { size: 12, color: 'r', math: false }), D.text(325, 20, 'n-side (electrons)', { size: 12, color: 'b', math: false }), D.text(210, 138, 'depletion region', { size: 11, color: 'o', math: false }));
  p.push(D.arrow(245, 112, 175, 112, { color: 'g', w: 1.4, head: 6, label: 'E (barrier field)', ly: 0, lx: 0, size: 10, math: false }));
  var pts = []; for (var x = 20; x <= 400; x += 2) { var u = Math.max(0, Math.min(1, (x - 170) / 80)); pts.push([x, 200 - 40 * (u * u * (3 - 2 * u))]); }
  p.push(D.poly(pts, { color: 'c', w: 2 }), D.text(40, 210, 'potential', { size: 11, color: 'c', math: false, anchor: 'start' }), D.arrow(390, 200, 390, 160, { color: 'm', w: 1, head: 5, both: true }), D.text(384, 182, 'V_B', { size: 12, anchor: 'end' }));
  return D.svg(420, 220, p, 'A p-n junction and its depletion region');
})();

var figIV = D.plot({
  w: 420, h: 230, x: [-6.5, 1.6], y: [-1.2, 1.2], xlabel: 'V', ylabel: 'I', xticks: [[0.7, '0.7 V'], [-5, '−V_{br}']], yticks: [], noOrigin: true,
  fns: [{ f: function (v) { if (v > 0) return Math.min(2, 0.002 * (Math.exp(v * 9.5) - 1)); if (v > -5) return -0.04; return -0.04 - (-5 - v) * 3; }, from: -6.5, to: 1.4, color: 'r', steps: 600 }],
  texts: [{ x: 0.9, y: 0.9, s: 'forward bias', size: 11, color: 'r', anchor: 'end' }, { x: -2.5, y: 0.25, s: 'reverse bias: tiny current', size: 11, color: 'r' }, { x: -5.1, y: -0.75, s: 'breakdown', size: 11, color: 'r', anchor: 'end' }],
  label: 'I-V characteristic of a p-n junction diode (not to scale)'
});

var figHalf = D.row([
  [D.svg(230, 150, [D.ac(30, 40, 30, 110, { label: 'AC in', math: false, lx: -26, ly: 0, size: 11 }), D.line(30, 40, 60, 40, { w: 1.8 }), diode(60, 140, 40), D.line(140, 40, 190, 40, { w: 1.8 }),
    D.res(190, 40, 190, 110, { label: 'R_L', lx: 24, ly: 0 }), D.line(30, 110, 190, 110, { w: 1.8 }), D.text(110, 138, 'output across R_L', { size: 11, math: false, color: 'm' })], 'half-wave rectifier circuit'), 'circuit'],
  [D.plot({ w: 260, h: 170, x: [0, 2.1], y: [-1.3, 1.4], xlabel: 't', ylabel: '', xticks: [], yticks: [], fns: [{ f: function (t) { return Math.sin(2 * PI * t); }, color: 'm', dash: '4 4', w: 1.2, label: 'input', lx: 1.3, ly: -1.15, math: false }, { f: function (t) { return Math.max(0, Math.sin(2 * PI * t)); }, color: 'r', w: 2.4, label: 'output', lx: 0.15, ly: 1.2, math: false }], label: 'half-wave rectified output' }), 'only positive half-cycles pass']
]);

var figFull = D.row([
  [D.svg(250, 190, [D.rect(20, 30, 14, 130, { color: 'm', fill: 'soft', w: 1.2 }), D.text(27, 175, 'transformer', { size: 10, math: false, color: 'm' }),
    D.line(34, 40, 70, 40, { w: 1.8 }), diode(70, 150, 40, { label: 'D₁' }), D.line(34, 150, 70, 150, { w: 1.8 }), diode(70, 150, 150, { label: 'D₂' }),
    D.line(150, 40, 200, 40, { w: 1.8 }), D.line(150, 150, 200, 150, { w: 1.8 }), D.line(200, 40, 200, 150, { w: 1.8 }), D.dot(200, 95, { r: 3 }),
    D.line(34, 95, 90, 95, { w: 1.8 }), D.res(90, 95, 200, 95, { label: 'R_L', ly: -14 }), D.text(40, 88, 'centre tap', { size: 10, math: false, color: 'm', anchor: 'start' })], 'full-wave rectifier circuit'), 'centre-tap full-wave rectifier'],
  [D.plot({ w: 240, h: 170, x: [0, 2.1], y: [-0.2, 1.4], xlabel: 't', ylabel: '', xticks: [], yticks: [], fns: [{ f: function (t) { return Math.abs(Math.sin(2 * PI * t)); }, color: 'r', w: 2.4 }, { f: function (t) { var a = Math.abs(Math.sin(2 * PI * t)); return t < 0.25 ? a : Math.max(a, 1 - 0.35 * ((t - 0.25) % 0.5)); }, color: 'g', w: 1.4, dash: '4 3' }],
    texts: [{ x: 1.05, y: 1.28, s: 'with filter capacitor: nearly steady', size: 10, color: 'g' }], label: 'full-wave rectified output' }), 'both half-cycles used (D₁ then D₂)']
]);

var figPhoto = D.row([
  [D.plot({ w: 220, h: 180, x: [-4, 0.6], y: [-1.3, 0.4], xlabel: 'V', ylabel: 'I', xticks: [], yticks: [], noOrigin: true,
    fns: [{ f: function () { return -0.3; }, from: -4, to: 0, color: 'o' }, { f: function () { return -0.65; }, from: -4, to: 0, color: 'r' }, { f: function () { return -1.0; }, from: -4, to: 0, color: 'p' }],
    texts: [{ x: -2, y: -0.2, s: 'I₁', size: 11, color: 'o' }, { x: -2, y: -0.55, s: 'I₂ > I₁', size: 11, color: 'r' }, { x: -2, y: -0.9, s: 'I₃ > I₂', size: 11, color: 'p' }],
    label: 'photodiode reverse current at three light intensities' }), 'photodiode (reverse bias): current ∝ light'],
  [D.plot({ w: 220, h: 180, x: [-0.2, 1.1], y: [-1.3, 0.3], xlabel: 'V', ylabel: 'I', xticks: [[0.85, 'V_{oc}']], yticks: [[-1, 'I_{sc}']], noOrigin: true,
    fns: [{ f: function (v) { return -1 + 0.01 * (Math.exp(v * 5.4) - 1); }, from: 0, to: 0.86, color: 'o' }],
    texts: [{ x: 0.42, y: -0.6, s: 'works in the 4th quadrant', size: 10, color: 'o' }],
    label: 'solar cell I-V curve' }), 'solar cell: no bias, gives power']
]);

var figZener = D.row([
  [D.svg(250, 160, [D.line(20, 40, 60, 40, { w: 1.8 }), D.res(60, 40, 130, 40, { label: 'R_s', ly: -16 }), D.line(130, 40, 210, 40, { w: 1.8 }), vdiode(150, 40, 120, { up: true, zener: true, label: 'V_Z' }), D.res(210, 40, 210, 120, { label: 'R_L', lx: 22, ly: 0 }),
    D.line(20, 120, 210, 120, { w: 1.8 }), D.dot(20, 40, { r: 4, open: true }), D.dot(20, 120, { r: 4, open: true }), D.text(14, 82, 'unregulated', { size: 10, math: false, color: 'm', anchor: 'start' }), D.text(14, 95, 'input', { size: 10, math: false, color: 'm', anchor: 'start' }), D.text(180, 145, 'steady V_Z across R_L', { size: 10, math: false, color: 'g' })], 'Zener regulator circuit'), 'Zener diode as a voltage regulator'],
  [D.plot({ w: 200, h: 170, x: [-7, 1.2], y: [-1.3, 1], xlabel: 'V', ylabel: 'I', xticks: [[-5.5, '−V_Z']], yticks: [], noOrigin: true,
    fns: [{ f: function (v) { if (v > 0) return Math.min(2, 0.002 * (Math.exp(v * 9) - 1)); if (v > -5.5) return -0.02; return -0.02 - (-5.5 - v) * 8; }, from: -7, to: 1.1, color: 'b', steps: 500 }], label: 'Zener I-V curve' }), 'sharp, controlled reverse breakdown']
]);

var figGates = D.row([[gate('AND'), 'AND: Y = A·B'], [gate('OR'), 'OR: Y = A + B'], [gate('NOT'), 'NOT: Y = Ā'], [gate('NAND'), 'NAND: Y = (A·B)‾'], [gate('NOR'), 'NOR: Y = (A + B)‾']]);

// ---------- chapter text ----------
JEE.book('physics', 'electronic-devices', {
  intro: [
    R`Your phone holds billions of tiny switches made of silicon. They are built from <b>semiconductors</b>, materials whose conductivity lies between that of metals and insulators, and can be controlled precisely by adding impurities, light or voltage.`,
    R`This chapter explains energy bands and why semiconductors behave as they do, intrinsic and doped (n-type and p-type) semiconductors, the p–n junction diode and its uses as a rectifier, special diodes (LED, photodiode, solar cell, Zener diode), and the logic gates from which every digital circuit is built. Numerical illustrations follow each idea.`
  ],
  sections: [
    { h: R`Conductors, semiconductors and insulators`, t: [0], blocks: [
      R`In an isolated atom, electrons occupy sharp energy levels. In a solid, the atoms are so close that each level spreads into a band of very closely spaced levels. Two bands matter most:`,
      { points: [R`The <b>valence band</b>: the highest band filled with electrons at absolute zero.`, R`The <b>conduction band</b>: the next band above, empty at absolute zero. Electrons in it are free to move and carry current.`, R`The <b>energy gap</b> \(E_g\) (forbidden gap) between them, where no electron states exist.`] },
      { fig: figBands, cap: R`Energy bands: in a metal the bands overlap; in a semiconductor the gap is small (about 1 eV); in an insulator it is large.` },
      { table: { head: [R`Material`, R`Energy gap`, R`Resistivity (Ω m)`, R`Examples`], rows: [
        [R`Conductor`, R`none (bands overlap)`, R`10⁻⁸ to 10⁻²`, R`copper, silver, aluminium`], [R`Semiconductor`, R`small, < 3 eV (Si 1.1 eV, Ge 0.7 eV)`, R`10⁻⁵ to 10⁶`, R`silicon, germanium, GaAs`], [R`Insulator`, R`large, > 3 eV (diamond 5.4 eV)`, R`10¹¹ to 10¹⁹`, R`glass, diamond, rubber`]] } },
      R`At room temperature, thermal energy (about 0.025 eV per particle on average, but much more for a few) lifts some electrons across the small gap of a semiconductor, so it conducts a little. Heating it frees more electrons: unlike a metal, a semiconductor's resistance <b>falls</b> as it gets hotter.`,
      { ex: { q: R`What is the longest wavelength of light that can create an electron–hole pair in silicon (E_g = 1.1 eV)? Could visible light do it?`,
        steps: [R`\(\lambda_{max} = \dfrac{hc}{E_g} = \dfrac{1240}{1.1}\) nm.`, R`Visible light (400–700 nm) has photons of 1.8–3.1 eV, more than 1.1 eV.`], ans: R`≈ 1130 nm (near infrared); yes, all visible light can` } },
      { check: { q: R`Why is diamond an insulator but silicon a semiconductor, though both have the same crystal structure?`, ans: R`Diamond's band gap (5.4 eV) is far too large for thermal energy to bridge; silicon's (1.1 eV) is small enough for some electrons to cross.` } },
      R`Band theory explains why resistance behaves so differently in the three classes. In a metal, raising the temperature does not add carriers (there are already about 10²⁸ free electrons per m³), but it makes the lattice vibrate harder, so electrons collide more often and resistance rises. In a semiconductor, heating frees many more electrons across the gap; the number of carriers grows roughly as \(e^{-E_g/2kT}\), far faster than the extra collisions, so resistance falls. This is why a semiconductor has a <b>negative temperature coefficient of resistance</b>.`,
      { derive: R`Conductivity from carrier numbers and mobilities`, steps: [R`Current in a wire of cross-section A carried by electrons of density \(n_e\) drifting with speed \(v_e\): \(I = n_e e A v_e\). Holes moving the other way carry current in the same direction, so add \(n_h e A v_h\).`, R`Mobility is drift speed per unit field: \(v = \mu E\). So the current density is \(j = I/A = e(n_e\mu_e + n_h\mu_h)E\).`, R`Comparing with Ohm's law \(j = \sigma E\): \(\sigma = e(n_e\mu_e + n_h\mu_h)\) and \(\rho = 1/\sigma\). In a metal only the electron term exists; in a semiconductor both terms count.`] },
      { ex: { q: R`Copper has about 8.5 × 10²⁸ free electrons per m³ with mobility 4.3 × 10⁻³ m² V⁻¹ s⁻¹. Find its resistivity and compare with pure silicon (about 2.3 × 10³ Ω m).`,
        steps: [R`\(\sigma = n e\mu = 8.5 \times 10^{28} \times 1.6 \times 10^{-19} \times 4.3 \times 10^{-3} = 5.8 \times 10^{7}\) S/m.`, R`\(\rho = 1/\sigma = 1.7 \times 10^{-8}\) Ω m. Silicon's resistivity is about \(10^{11}\) times larger, almost entirely because it has about \(10^{12}\) times fewer carriers.`],
        ans: R`ρ ≈ 1.7 × 10⁻⁸ Ω m, about 10¹¹ times smaller than for pure silicon` } }
    ] },

    { h: R`Intrinsic semiconductors`, t: [0], blocks: [
      R`A pure semiconductor is <b>intrinsic</b>. Silicon and germanium have 4 valence electrons; each atom forms covalent bonds with 4 neighbours. When thermal energy breaks a bond, an electron becomes free, leaving behind a vacancy, a <b>hole</b>, which behaves like a positive charge +e: a neighbouring electron can jump into it, so the hole moves.`,
      R`In an intrinsic semiconductor, electrons and holes are created in pairs, so \[n_e = n_h = n_i\] where \(n_i\) is the intrinsic carrier concentration (about 1.5 × 10¹⁶ m⁻³ for silicon at room temperature, compared with about 10²⁸ m⁻³ free electrons in a metal). Current is carried by both: \(I = I_e + I_h\).`,
      R`The conductivity of a semiconductor is \(\sigma = e(n_e\mu_e + n_h\mu_h)\), where μ is the <b>mobility</b> (drift speed per unit field). Electrons are more mobile than holes, because a hole moves only when bound electrons hop from bond to bond.`,
      { ex: { q: R`Find the conductivity and resistivity of pure silicon at room temperature (nᵢ = 1.5 × 10¹⁶ m⁻³, μ_e = 0.135 and μ_h = 0.048 m² V⁻¹ s⁻¹).`,
        steps: [R`\(\sigma = 1.6\times10^{-19}\times1.5\times10^{16}\times(0.135 + 0.048)\) ≈ 4.4 × 10⁻⁴ S/m.`, R`ρ = 1/σ.`], ans: R`σ ≈ 4.4 × 10⁻⁴ S/m; ρ ≈ 2.3 × 10³ Ω m (about 10¹¹ times that of copper)` } },
      { check: { q: R`In an intrinsic semiconductor, which is greater: the number of free electrons or the number of holes?`, ans: R`They are equal.` } },
      { derive: R`Why electrons and holes are equal in number in a pure semiconductor`, steps: [R`In a pure crystal the only way to create a free electron is to break a covalent bond, and each broken bond leaves exactly one hole behind.`, R`Each recombination removes one electron and one hole together. So electrons and holes are always created and destroyed in pairs, and their numbers stay equal: \(n_e = n_h = n_i\).`, R`\(n_i\) depends only on the material and the temperature. Raising T, or using a material with a smaller gap, increases it sharply (germanium, 0.7 eV, has a far larger \(n_i\) than silicon, 1.1 eV).`] },
      { ex: { q: R`In a sample of pure germanium, 2.4 × 10¹⁹ electron–hole pairs per m³ exist at room temperature. If the electron and hole mobilities are 0.39 and 0.19 m² V⁻¹ s⁻¹, find the conductivity.`,
        steps: [R`\(\sigma = e n_i(\mu_e + \mu_h) = 1.6 \times 10^{-19} \times 2.4 \times 10^{19} \times (0.39 + 0.19)\).`, R`\(= 3.84 \times 0.58 = 2.2\) S/m, so \(\rho \approx 0.45\) Ω m.`],
        ans: R`σ ≈ 2.2 S/m (ρ ≈ 0.45 Ω m)` } }
    ] },

    { h: R`Extrinsic semiconductors: n-type and p-type`, t: [0], blocks: [
      R`Adding a tiny, controlled amount of impurity (<b>doping</b>, typically 1 atom in a million) increases the conductivity enormously. The result is an <b>extrinsic</b> semiconductor.`,
      { fig: figDoping, cap: R`Left: thermal pair creation in pure silicon. Middle: a pentavalent phosphorus atom gives a free electron. Right: a trivalent boron atom leaves a hole.` },
      { points: [
        R`<b>n-type:</b> doped with a <b>pentavalent</b> impurity (P, As, Sb). Four of its five electrons form bonds; the fifth is very loosely bound and easily becomes free. The impurity is a <b>donor</b>. Electrons are the <b>majority carriers</b>, holes the minority carriers: \(n_e \gg n_h\).`,
        R`<b>p-type:</b> doped with a <b>trivalent</b> impurity (B, Al, In). It can form only three bonds, leaving a hole that accepts an electron from a neighbour. The impurity is an <b>acceptor</b>. Holes are the majority carriers: \(n_h \gg n_e\).`,
        R`Both types are electrically <b>neutral</b> overall: each free carrier is balanced by an ionised impurity atom.`
      ] },
      R`In thermal equilibrium, the product of the carrier concentrations is fixed: \[n_en_h = n_i^2\] Adding donors increases \(n_e\) and so reduces \(n_h\) (more electrons fill holes).`,
      { ex: { q: R`Silicon (\(n_i = 1.5\times10^{16}\) m⁻³) is doped with 10²² donor atoms per m³. Find the hole concentration.`,
        steps: [R`\(n_e \approx 10^{22}\) m⁻³ (each donor gives one electron).`, R`\(n_h = n_i^2/n_e = (1.5\times10^{16})^2/10^{22}\).`], ans: R`≈ 2.25 × 10¹⁰ m⁻³ (electrons outnumber holes by 10¹² to 1)` } },
      { ex: { q: R`Germanium (4.4 × 10²⁸ atoms/m³, nᵢ = 2.4 × 10¹⁹ m⁻³) is doped with one boron atom per million germanium atoms. Find the hole and electron concentrations.`,
        steps: [R`Acceptors = 4.4 × 10²⁸ / 10⁶ = 4.4 × 10²² m⁻³, so n_h ≈ 4.4 × 10²² m⁻³.`, R`\(n_e = n_i^2/n_h = (2.4\times10^{19})^2/4.4\times10^{22}\).`], ans: R`n_h ≈ 4.4 × 10²² m⁻³; n_e ≈ 1.3 × 10¹⁶ m⁻³ (p-type)` } },
      R`Why does such a tiny amount of impurity matter so much? Pure germanium has only one free carrier for every billion atoms. One impurity atom per million therefore supplies about a thousand times as many carriers as the pure crystal has, so the conductivity rises enormously and is set by the doping, not by temperature.`,
      { check: { q: R`Is an n-type semiconductor negatively charged?`, ans: R`No. It is neutral: the extra electrons are balanced by positive donor ions.` } },
      { derive: R`The mass-action law nₑnₕ = nᵢ²`, steps: [R`Pairs are generated by heat at a rate G that depends only on the temperature and the material, not on the doping.`, R`An electron and a hole recombine when they meet, so the recombination rate is proportional to both densities: \(R = r\,n_e n_h\).`, R`In equilibrium \(G = R\), so \(n_e n_h = G/r\), a constant at a given temperature. For the pure crystal \(n_e = n_h = n_i\), so the constant is \(n_i^2\).`, R`Doping therefore trades one carrier for the other: adding donors raises \(n_e\), and the extra electrons mop up holes until the product is back to \(n_i^2\).`] },
      { ex: { q: R`A silicon sample (nᵢ = 1.5 × 10¹⁶ m⁻³) is doped with 5 × 10²² m⁻³ donors and 2 × 10²² m⁻³ acceptors. Find the electron and hole concentrations. Is it n-type or p-type?`,
        steps: [R`Acceptors capture as many of the donated electrons as they can (compensation), so \(n_e \approx N_D - N_A = 3 \times 10^{22}\) m⁻³.`, R`\(n_h = \dfrac{n_i^2}{n_e} = \dfrac{2.25 \times 10^{32}}{3 \times 10^{22}} = 7.5 \times 10^{9}\) m⁻³.`],
        ans: R`n_e ≈ 3 × 10²² m⁻³, n_h ≈ 7.5 × 10⁹ m⁻³: n-type` } }
    ] },

    { h: R`The p–n junction diode`, t: [1], blocks: [
      R`A <b>p–n junction</b> is formed when one side of a single crystal is made p-type and the other n-type. At the junction, electrons diffuse from the n-side (where they are plentiful) into the p-side, and holes diffuse the other way. They recombine, leaving behind a thin layer of fixed, uncovered ions: negative acceptor ions on the p-side and positive donor ions on the n-side.`,
      { fig: figPN, cap: R`The depletion region contains no free carriers, only fixed ions. Their field opposes further diffusion, creating the barrier potential \(V_B\).` },
      { points: [R`This layer, empty of mobile carriers, is the <b>depletion region</b> (about 1 μm thick).`, R`The ions create an electric field from the n-side to the p-side, and a <b>potential barrier</b> \(V_B\) (about 0.7 V for Si, 0.3 V for Ge) that stops further diffusion. In equilibrium, the diffusion current is balanced by a drift current.`, R`The device made from such a junction, with metal contacts, is a <b>semiconductor diode</b>. Its symbol is an arrow (the p-side, anode) pointing to a bar (the n-side, cathode), in the direction of easy current flow.`] },
      { analogy: R`Picture two crowded rooms, one full of electrons (n) and one full of holes (p), with the door between them opened. People rush across and pair off near the door, leaving a strip with no free people but with the "furniture" (fixed ions) still charged. That charged strip then pushes back on anyone else trying to cross: the barrier.` },
      { check: { q: R`Why is the depletion region so called?`, ans: R`It is depleted of free charge carriers (electrons and holes), containing only fixed ions.` } },
      { fig: D.row([
          [D.plot({ w: 200, h: 150, x: [-2, 2], y: [-1.4, 1.4], xlabel: 'x', ylabel: 'ρ', xticks: [], yticks: [],
            fns: [{ f: function (x) { return x < -1 || x > 1 ? 0 : (x < 0 ? -1 : 1); }, from: -2, to: 2, color: 'm', steps: 400 }],
            texts: [{ x: -1.5, y: 0.6, s: 'p', size: 13, color: 'r' }, { x: 1.5, y: -0.6, s: 'n', size: 13, color: 'b' }, { x: -0.55, y: -0.7, s: '−', size: 14, color: 'r' }, { x: 0.55, y: 0.7, s: '+', size: 14, color: 'b' }],
            label: 'Charge density across the junction' }), 'charge: − ions on p side, + on n side'],
          [D.plot({ w: 200, h: 150, x: [-2, 2], y: [0, 1.3], xlabel: 'x', ylabel: '|E|', xticks: [], yticks: [],
            fns: [{ f: function (x) { return Math.max(0, 1 - Math.abs(x)); }, from: -2, to: 2, color: 'g', steps: 400 }],
            label: 'Electric field across the junction' }), 'field: largest at the junction, n → p'],
          [D.plot({ w: 200, h: 150, x: [-2, 2], y: [0, 1.3], xlabel: 'x', ylabel: 'V', xticks: [], yticks: [[1, 'V₀']],
            fns: [{ f: function (x) { return x < -1 ? 0 : x < 0 ? (x + 1) * (x + 1) / 2 : x < 1 ? 1 - (1 - x) * (1 - x) / 2 : 1; }, from: -2, to: 2, color: 'c', steps: 400 }],
            label: 'Potential across the junction' }), 'potential: a step of V₀']
        ]), cap: R`Inside the depletion region the fixed ions form two slabs of charge, negative on the p side and positive on the n side. The field they make is largest at the junction itself and points from n to p, and the potential rises smoothly by V₀ (about 0.7 V for silicon, 0.3 V for germanium) from the p side to the n side. That step is the barrier a majority carrier must climb to cross.` },
      { derive: R`Why a barrier forms and then stops growing`, steps: [R`When p and n regions meet, electrons diffuse from the n side (where they are plentiful) into the p side, and holes diffuse the other way. Each one that crosses leaves behind an uncovered ion.`, R`The uncovered ions set up a field pointing from n to p. This field pushes electrons back towards n and holes back towards p: a <b>drift</b> current opposite to the diffusion current.`, R`Diffusion widens the depletion region and strengthens the field; the stronger field increases the drift. Growth stops when the two currents are equal and opposite, with zero net current. The potential difference across the region at that point is the barrier potential V₀.`] },
      { ex: { q: R`The barrier potential of a silicon junction is 0.7 V and the depletion region is 1.0 μm wide. Estimate the average electric field in it, and the minimum energy an electron from the n side needs to cross it.`,
        steps: [R`Average field \(= V_0/d = 0.7/(1.0 \times 10^{-6}) = 7 \times 10^{5}\) V/m, a huge field across a tiny distance.`, R`The electron must climb a potential energy step of \(eV_0\), that is 0.7 eV, or \(1.1 \times 10^{-19}\) J.`],
        ans: R`about 7 × 10⁵ V/m; 0.7 eV` } }
    ] },

    { h: R`Forward and reverse bias: I–V characteristics`, t: [1], blocks: [
      { points: [
        R`<b>Forward bias:</b> p-side connected to the positive terminal. The applied voltage opposes the barrier, the depletion region narrows, and majority carriers flow easily across. Above the <b>threshold (knee) voltage</b> (≈ 0.7 V for Si), the current rises steeply (exponentially).`,
        R`<b>Reverse bias:</b> p-side to the negative terminal. The barrier increases, the depletion region widens, and only a tiny current of minority carriers flows (microamperes), almost independent of voltage. At a large reverse voltage, the <b>breakdown voltage</b>, the current suddenly rises sharply.`
      ] },
      { fig: figIV, cap: R`A diode conducts easily in forward bias above about 0.7 V, and hardly at all in reverse bias until breakdown.` },
      R`Because its I–V graph is not a straight line, a diode is non-ohmic. Its <b>dynamic resistance</b> at a point is \(r_d = \dfrac{\Delta V}{\Delta I}\), small in forward bias and very large in reverse bias.`,
      { ex: { q: R`In forward bias, raising the voltage across a diode from 0.70 V to 0.80 V increases the current from 10 mA to 20 mA. Find the dynamic resistance.`,
        steps: [R`\(r_d = \dfrac{0.1}{0.01}\).`], ans: R`10 Ω` } },
      { ex: { q: R`A silicon diode (threshold 0.7 V) is connected in series with a 1 kΩ resistor across a 5 V battery. Find the current (a) in forward bias (b) in reverse bias (ideal diode).`,
        steps: [R`(a) The diode takes about 0.7 V, leaving 4.3 V across the resistor: I = 4.3/1000.`, R`(b) A reverse-biased diode blocks current (only a few μA of leakage).`], ans: R`(a) ≈ 4.3 mA (b) ≈ 0` } },
      { mistake: R`Applying Ohm's law to a diode as if it had a fixed resistance. Its resistance depends on where it is working on its I–V curve; in circuit problems, use a constant voltage drop (≈ 0.7 V for Si) in forward bias.` },
      { tip: R`A diode is forward biased when its p-side (anode) is at a higher potential than its n-side (cathode). Check the potentials, not just the direction of the battery.` },
      { check: { q: R`What happens to the width of the depletion region in reverse bias?`, ans: R`It increases.` } },
      R`The forward characteristic follows the diode equation \(I = I_0\left(e^{eV/\eta kT} - 1\right)\), where \(I_0\) is the tiny reverse saturation current and η is between 1 and 2. At room temperature \(kT/e \approx 26\) mV, so each extra 60 mV or so multiplies the current by about ten. That is why the curve looks like a sharp "knee": below about 0.6 V (silicon) the current is negligible, and just above it the current shoots up.`,
      { derive: R`Static and dynamic resistance`, steps: [R`Static (DC) resistance at an operating point is the ratio \(R = V/I\). It changes from point to point, because the characteristic is not a straight line.`, R`Dynamic (AC) resistance is the inverse slope of the curve: \(r_d = \dfrac{\Delta V}{\Delta I}\). It governs how a small signal riding on the DC level is passed.`, R`From the diode equation, \(\dfrac{dI}{dV} \approx \dfrac{eI}{\eta kT}\), so \(r_d \approx \dfrac{\eta \times 26\text{ mV}}{I}\): about 26 Ω at 1 mA and 2.6 Ω at 10 mA, falling as the current rises.`] }
    ] },

    { h: R`The diode as a rectifier`, t: [2], blocks: [
      R`A diode conducts in one direction only, so it can turn alternating current into one-directional (DC) current: <b>rectification</b>. Every phone charger and power supply contains rectifiers.`,
      { h3: R`Half-wave rectifier` },
      { fig: figHalf, cap: R`A single diode passes only the positive half-cycles of the AC input; the output is a series of pulses.` },
      R`During the positive half-cycle the diode is forward biased and current flows through the load R_L; during the negative half-cycle it is reverse biased and no current flows. The output frequency equals the input frequency (50 Hz from 50 Hz mains). It wastes half the input.`,
      { h3: R`Full-wave rectifier` },
      { fig: figFull, cap: R`A centre-tapped transformer with two diodes: D₁ conducts on one half-cycle and D₂ on the other, sending current the same way through \(R_L\) both times.` },
      R`Both halves of each cycle are used, so the output pulses come at twice the input frequency (100 Hz from 50 Hz mains) and the efficiency is higher. A <b>bridge rectifier</b> with four diodes does the same without a centre-tapped transformer. A <b>capacitor filter</b> across the load charges at each peak and discharges slowly in between, smoothing the pulsating output into nearly steady DC.`,
      { ex: { q: R`A half-wave rectifier is fed with 12 V (rms) AC. Find the peak output voltage for a silicon diode, and the output frequency for 50 Hz mains.`,
        steps: [R`Peak input = 12√2 ≈ 17.0 V; subtract the diode drop of 0.7 V.`, R`Half-wave: one pulse per input cycle.`], ans: R`≈ 16.3 V; 50 Hz` } },
      { check: { q: R`For 50 Hz input, what is the frequency of the ripple in the output of a full-wave rectifier?`, ans: R`100 Hz.` } },
      { derive: R`Average (DC) output of half-wave and full-wave rectifiers`, steps: [R`The output of a half-wave rectifier is \(V_m\sin\omega t\) for half the cycle and zero for the other half. Its average over a full period T is \(\dfrac{1}{T}\displaystyle\int_0^{T/2} V_m\sin\omega t\,dt = \dfrac{V_m}{\omega T}\left[-\cos\omega t\right]_0^{T/2} = \dfrac{2V_m}{2\pi} = \dfrac{V_m}{\pi}\).`, R`A full-wave rectifier passes both halves, so its average is twice as large: \(\dfrac{2V_m}{\pi}\).`, R`The output repeats once per input cycle for half-wave (ripple frequency f) and twice per cycle for full-wave (ripple frequency 2f). A higher ripple frequency is much easier to smooth with a capacitor.`] },
      { ex: { q: R`A full-wave rectifier gives a peak output of 15 V. Find the average output voltage. What would a half-wave rectifier give from the same peak?`,
        steps: [R`Full-wave: \(V_{dc} = 2V_m/\pi = 2 \times 15/3.14 = 9.55\) V.`, R`Half-wave: \(V_{dc} = V_m/\pi = 4.77\) V, half as much.`],
        ans: R`9.55 V (full-wave); 4.77 V (half-wave)` } },
      { ex: { q: R`A bridge rectifier uses four silicon diodes and is fed with 9 V (rms) AC at 50 Hz. Find the peak output voltage and the ripple frequency.`,
        steps: [R`Peak input \(= 9\sqrt{2} = 12.7\) V. In a bridge, current flows through two diodes in each half cycle, so the drop is 2 × 0.7 = 1.4 V.`, R`Peak output \(= 12.7 - 1.4 = 11.3\) V. Full-wave, so the ripple frequency is 2 × 50 = 100 Hz.`],
        ans: R`about 11.3 V; 100 Hz` } }
    ] },

    { h: R`LED, photodiode and solar cell`, t: [3], blocks: [
      { h3: R`Light-emitting diode (LED)` },
      R`In a forward-biased junction of a suitable semiconductor (GaAs, GaAsP, GaN), electrons and holes recombine and release energy as light. The photon energy is about the band gap: \(\lambda\approx\dfrac{hc}{E_g}\). The colour is set by the material. LEDs need a small voltage (about 1.5 V to 3 V), last very long, switch fast and are very efficient. Their I–V graph is like a diode's, with a higher threshold voltage.`,
      { ex: { q: R`An LED is made from a semiconductor with a band gap of 1.9 eV. What colour does it emit?`,
        steps: [R`\(\lambda = 1240/1.9\) nm.`], ans: R`≈ 653 nm: red` } },
      { h3: R`Photodiode` },
      R`A <b>photodiode</b> is operated in <b>reverse bias</b>. Light with photon energy above \(E_g\) creates electron–hole pairs in the depletion region; the field sweeps them apart, adding to the reverse current. The reverse current is proportional to the light intensity, so photodiodes detect light (in remote-control receivers, fibre-optic links and smoke detectors). Reverse bias is used because the tiny reverse current makes the change due to light easy to measure.`,
      { h3: R`Solar cell` },
      R`A <b>solar cell</b> is a p–n junction with a large area and no external bias. Light creates electron–hole pairs that the junction field separates, building up a voltage (the photovoltaic effect) that drives current through a load. Its I–V curve lies in the fourth quadrant: it supplies power. Key values are the <b>open-circuit voltage</b> \(V_{oc}\) and the <b>short-circuit current</b> \(I_{sc}\). Silicon (\(E_g\) = 1.1 eV) works well because its small band gap lets it absorb most of the solar spectrum.`,
      { fig: figPhoto, cap: R`Left: a photodiode's reverse current increases with light intensity. Right: a solar cell's I–V curve, with open-circuit voltage and short-circuit current.` },
      { ex: { q: R`A solar cell has an open-circuit voltage of 0.6 V and a short-circuit current of 3 A. If its fill factor (P_max/V_oc I_sc) is 0.75, find its maximum power output.`,
        steps: [R`\(P_{max} = 0.75\times0.6\times3\).`], ans: R`1.35 W` } },
      { tip: R`Remember the biasing: LED forward biased (emits light), photodiode reverse biased (detects light), solar cell unbiased (makes power), Zener reverse biased in breakdown (holds voltage).` },
      { check: { q: R`A photodiode has a band gap of 2.8 eV. What is the longest wavelength it can detect?`, ans: R`1240/2.8 ≈ 443 nm (violet); longer wavelengths cannot create electron–hole pairs.` } },
      { derive: R`Wavelength emitted or detected from the band gap`, steps: [R`An electron dropping from the bottom of the conduction band to the top of the valence band releases energy equal to the gap: one photon of energy \(h\nu = E_g\).`, R`So \(\lambda = \dfrac{hc}{E_g}\), or in convenient units \(\lambda\,(\text{nm}) = \dfrac{1240}{E_g\,(\text{eV})}\).`, R`A photodiode works the same way in reverse: a photon is absorbed only if \(h\nu \ge E_g\), so the longest wavelength it can detect is \(1240/E_g\) nm. Shorter wavelengths are detected; longer ones pass through unnoticed.`] },
      { ex: { q: R`Three photodiodes have band gaps of 1.4 eV, 2.2 eV and 2.8 eV. Which of them can detect light of wavelength 600 nm?`,
        steps: [R`Photon energy \(= 1240/600 = 2.07\) eV.`, R`Only a diode with \(E_g \le 2.07\) eV can absorb it: the 1.4 eV diode.`],
        ans: R`only the 1.4 eV photodiode` } }
    ] },

    { h: R`The Zener diode`, t: [4], blocks: [
      R`A <b>Zener diode</b> is a heavily doped p–n junction designed to work in <b>reverse breakdown</b>. Its very thin depletion region gives a sharp breakdown at a precise voltage \(V_Z\) (from about 2 V to 200 V). In breakdown, the voltage across it stays almost constant at \(V_Z\) over a wide range of current.`,
      { fig: figZener, cap: R`A Zener diode in reverse bias across the load keeps the output voltage steady at \(V_Z\) even when the input voltage or the load changes. Its I–V curve has a sharp, vertical breakdown.` },
      R`<b>As a voltage regulator:</b> the Zener (reverse-biased) is connected in parallel with the load, with a series resistor \(R_s\). If the input voltage rises, the extra voltage drops across \(R_s\) as the Zener draws more current, while the output stays at \(V_Z\). The current through \(R_s\) splits: \(I = I_Z + I_L\).`,
      { ex: { q: R`An unregulated supply varies from 10 V to 15 V. A 6 V Zener with a 450 Ω series resistor feeds a 1 kΩ load. Find the Zener current at both input voltages.`,
        steps: [R`Load current \(I_L = 6/1000 = 6\) mA (fixed).`, R`At 15 V: \(I = (15 - 6)/450 = 20\) mA, so \(I_Z = 14\) mA.`, R`At 10 V: \(I = 4/450 \approx 8.9\) mA, so \(I_Z \approx 2.9\) mA.`], ans: R`14 mA and ≈ 2.9 mA; the output stays at 6 V` } },
      R`Why does a Zener break down so sharply? Heavy doping makes its depletion region very thin, so even a few volts produce an enormous electric field (about 10⁷ V/m) across it. This field pulls electrons straight out of their bonds (the Zener effect), and the current rises suddenly at a well-defined voltage. Lightly doped diodes break down at higher voltages by a different process, avalanche multiplication.`,
      { check: { q: R`Why is a Zener diode connected in reverse bias in a regulator?`, ans: R`Its useful property, a constant voltage over a wide range of current, appears only in reverse breakdown.` } },
      { derive: R`Designing a Zener regulator`, steps: [R`With the Zener conducting, the output is held at \(V_Z\). The series resistor R drops the rest: \(I_R = \dfrac{V_{in} - V_Z}{R}\).`, R`The load takes \(I_L = V_Z/R_L\), and the Zener takes whatever is left: \(I_Z = I_R - I_L\).`, R`For regulation \(I_Z\) must stay above a small minimum (so the diode stays in breakdown) at the lowest input and heaviest load, and below the maximum allowed by its power rating \(P = V_Z I_Z\) at the highest input and lightest load.`] },
      { ex: { q: R`A 5.0 V Zener is to supply a load drawing 10 mA from a 9.0 V source. The Zener needs at least 5 mA to stay in breakdown. Find the largest series resistance that can be used, and the Zener current if the load is disconnected.`,
        steps: [R`Minimum current through R: \(I_R = 10 + 5 = 15\) mA. So \(R = \dfrac{9.0 - 5.0}{0.015} = 267\) Ω.`, R`With no load, all 15 mA flows through the Zener: power \(= 5.0 \times 0.015 = 75\) mW, which the diode must be rated for.`],
        ans: R`R ≈ 267 Ω; with no load I_Z = 15 mA (75 mW)` } }
    ] },

    { h: R`Logic gates`, t: [5], blocks: [
      R`Digital circuits work with just two voltage levels: high (1) and low (0). A <b>logic gate</b> is a circuit with one or more inputs and one output, whose output depends on the inputs according to a fixed logical rule. Its behaviour is summarised by a <b>truth table</b> and a Boolean expression.`,
      { fig: figGates, cap: R`Symbols of the five basic logic gates. A small circle (bubble) at the output means "NOT".` },
      { table: { head: [R`A`, R`B`, R`AND (A·B)`, R`OR (A + B)`, R`NAND`, R`NOR`], rows: [
        [R`0`, R`0`, R`0`, R`0`, R`1`, R`1`], [R`0`, R`1`, R`0`, R`1`, R`1`, R`0`], [R`1`, R`0`, R`0`, R`1`, R`1`, R`0`], [R`1`, R`1`, R`1`, R`1`, R`0`, R`0`]] } },
      { points: [R`<b>NOT</b> (inverter): one input; output is the opposite, \(Y = \bar A\).`, R`<b>AND:</b> output 1 only if all inputs are 1.`, R`<b>OR:</b> output 1 if any input is 1.`, R`<b>NAND</b> (NOT-AND) and <b>NOR</b> (NOT-OR) invert the AND and OR outputs.`] },
      R`NAND and NOR are <b>universal gates</b>: any logic circuit can be built from NAND gates alone (or NOR gates alone). For example, a NAND gate with both inputs joined is a NOT gate; a NAND followed by a NOT is an AND gate.`,
      { ex: { q: R`The output of an OR gate is fed into a NOT gate. Which gate does the combination act as, and what is its output for A = 1, B = 0?`,
        steps: [R`NOT(A + B) is NOR.`, R`A + B = 1, so the output is 0.`], ans: R`NOR; output 0` } },
      { tip: R`De Morgan's theorems: \(\overline{A\cdot B} = \bar A + \bar B\) and \(\overline{A + B} = \bar A\cdot\bar B\). They let you convert between NAND/OR and NOR/AND forms quickly.` },
      { ex: { q: R`Inputs A and B each pass through a NOT gate, and the two outputs feed a NOR gate. Find the output and identify the combination.`,
        steps: [R`\(Y = \overline{\bar A + \bar B}\). By De Morgan, \(\overline{\bar A + \bar B} = A\cdot B\).`, R`Check: only A = B = 1 makes both NOT outputs 0, so the NOR gives 1.`], ans: R`Y = A·B: the combination is an AND gate` } },
      { ex: { q: R`Write the truth table of Y = A·B̄ + Ā·B. What is this gate called?`,
        steps: [R`(0, 0): 0 + 0 = 0; (0, 1): 0 + 1 = 1; (1, 0): 1 + 0 = 1; (1, 1): 0 + 0 = 0.`], ans: R`0, 1, 1, 0: the exclusive-OR (XOR) gate, output 1 when the inputs differ` } },
      R`Gates are built from transistors working as switches, and millions of them combine into adders, memories and processors. An adder for two binary digits, for example, needs an XOR gate for the sum and an AND gate for the carry.`,
      { check: { q: R`For what inputs is the output of a NOR gate 1?`, ans: R`Only when both inputs are 0.` } },
      { fig: D.row([
          [D.svg(210, 130, (function () {
            function sw(x, y, lab) { return [D.dot(x, y, { r: 2.5 }), D.dot(x + 30, y, { r: 2.5 }), D.line(x, y, x + 27, y - 13, { w: 1.6 }), D.text(x + 14, y - 20, lab, { size: 12, bold: true })]; }
            var p = [D.line(20, 40, 50, 40, {}), D.line(80, 40, 110, 40, {}), D.line(140, 40, 185, 40, {}), D.line(185, 40, 185, 70, {}), D.line(185, 90, 185, 115, {}), D.line(20, 115, 185, 115, {}), D.line(20, 40, 20, 70, {}), D.line(20, 78, 20, 115, {})];
            p.push(D.line(8, 70, 32, 70, { w: 2 }), D.line(13, 78, 27, 78, { w: 3 }));
            p.push(D.circle(185, 80, 10, { color: 'o', fill: 'soft' }), D.line(178, 73, 192, 87, { color: 'o' }), D.line(192, 73, 178, 87, { color: 'o' }), D.text(170, 84, 'Y', { size: 12, color: 'o', bold: true, anchor: 'end' }));
            return p.concat(sw(50, 40, 'A'), sw(110, 40, 'B'));
          })(), 'AND as switches in series'), 'AND: series, both must close'],
          [D.svg(210, 130, (function () {
            function sw(x, y, lab) { return [D.dot(x, y, { r: 2.5 }), D.dot(x + 30, y, { r: 2.5 }), D.line(x, y, x + 27, y - 13, { w: 1.6 }), D.text(x + 14, y - 18, lab, { size: 12, bold: true })]; }
            var p = [D.line(20, 40, 65, 40, {}), D.line(95, 40, 140, 40, {}), D.line(140, 40, 185, 40, {}), D.line(50, 40, 50, 75, {}), D.line(140, 40, 140, 75, {}), D.line(50, 75, 65, 75, {}), D.line(95, 75, 140, 75, {}),
              D.line(185, 40, 185, 70, {}), D.line(185, 90, 185, 115, {}), D.line(20, 115, 185, 115, {}), D.line(20, 40, 20, 70, {}), D.line(20, 78, 20, 115, {})];
            p.push(D.line(8, 70, 32, 70, { w: 2 }), D.line(13, 78, 27, 78, { w: 3 }));
            p.push(D.circle(185, 80, 10, { color: 'o', fill: 'soft' }), D.line(178, 73, 192, 87, { color: 'o' }), D.line(192, 73, 178, 87, { color: 'o' }), D.text(170, 84, 'Y', { size: 12, color: 'o', bold: true, anchor: 'end' }));
            return p.concat(sw(65, 40, 'A'), sw(65, 75, 'B'));
          })(), 'OR as switches in parallel'), 'OR: parallel, either may close']
        ]), cap: R`Boolean algebra is the arithmetic of switches. Let 1 mean "closed" (or "lamp on") and 0 mean "open" (or "lamp off"). Two switches in series light the lamp only if A and B are both closed: Y = A·B. Two in parallel light it if either is closed: Y = A + B. A relay whose contact opens when its coil is energised gives NOT. Transistor gates in a chip do exactly this, with voltage levels in place of switch positions.` },
      { derive: R`De Morgan's theorems and the NAND/NOR formulas`, steps: [R`NAND is AND followed by NOT: \(Y = \overline{A\cdot B}\). NOR is OR followed by NOT: \(Y = \overline{A + B}\).`, R`Check \(\overline{A\cdot B} = \bar A + \bar B\) row by row: for A = B = 1 both sides are 0; for any other input at least one of \(\bar A, \bar B\) is 1 and \(A\cdot B = 0\), so both sides are 1.`, R`Similarly \(\overline{A + B} = \bar A\cdot\bar B\): both sides are 1 only when A = B = 0.`, R`So a NAND is an OR with inverted inputs, and a NOR is an AND with inverted inputs. This is how the earlier examples could be identified without writing out every row.`] },
      { derive: R`NAND is a universal gate`, steps: [R`<b>NOT:</b> join both inputs of a NAND to A: \(\overline{A\cdot A} = \bar A\).`, R`<b>AND:</b> follow a NAND with a NAND-wired-as-NOT: \(\overline{\overline{A\cdot B}} = A\cdot B\) (two gates).`, R`<b>OR:</b> invert each input with a NAND, then NAND the results: \(\overline{\bar A\cdot\bar B} = A + B\) by De Morgan (three gates).`, R`Since AND, OR and NOT can build any logic function, NAND alone can too. The same argument works for NOR (NOT: inputs joined; OR: NOR then NOT; AND: NOR of inverted inputs).`] },
      { ex: { q: R`How many NOR gates are needed to make an AND gate? Show the circuit in Boolean form.`,
        steps: [R`Invert A and B with one NOR each (inputs joined): \(\bar A\) and \(\bar B\).`, R`Feed them into a third NOR: \(\overline{\bar A + \bar B} = A\cdot B\) by De Morgan.`],
        ans: R`three NOR gates` } }
    ] }
  ],
  summary: [
    R`Energy bands: conductors (overlap), semiconductors (E_g ≈ 1 eV; Si 1.1, Ge 0.7), insulators (> 3 eV). Semiconductor resistance falls with temperature.`,
    R`Intrinsic: n_e = n_h = n_i. Extrinsic: n-type (pentavalent donors, electrons majority), p-type (trivalent acceptors, holes majority); n_e n_h = n_i²; both neutral.`,
    R`p–n junction: diffusion creates a depletion region and barrier (0.7 V Si, 0.3 V Ge).`,
    R`Forward bias: barrier lowered, large current above the knee; reverse bias: tiny current until breakdown. Dynamic resistance ΔV/ΔI.`,
    R`Half-wave rectifier: output frequency = input; full-wave: twice the input; capacitor filter smooths.`,
    R`LED: forward bias, λ ≈ hc/E_g. Photodiode: reverse bias, current ∝ light. Solar cell: no bias, 4th-quadrant I–V, V_oc and I_sc.`,
    R`Zener: heavily doped, sharp reverse breakdown at V_Z; regulator in parallel with load, I = I_Z + I_L.`,
    R`Gates: AND, OR, NOT, NAND, NOR (truth tables); NAND and NOR are universal; De Morgan's theorems.`,
    R`σ = e(n_eμ_e + n_hμ_h); in a series circuit take ≈ 0.7 V across a forward-biased Si diode; NOT inputs into NOR give AND.`
  ],
  refs: [
    { t: R`OpenStax University Physics Vol. 3, §9.5 Band Theory of Solids`, url: 'https://openstax.org/books/university-physics-volume-3/pages/9-5-band-theory-of-solids' },
    { t: R`OpenStax University Physics Vol. 3, §9.6 Semiconductors and Doping`, url: 'https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping' },
    { t: R`OpenStax University Physics Vol. 3, §9.7 Semiconductor Devices`, url: 'https://openstax.org/books/university-physics-volume-3/pages/9-7-semiconductor-devices' },
    { t: R`Wikipedia: Zener diode`, url: 'https://en.wikipedia.org/wiki/Zener_diode' },
    { t: R`Wikipedia: Logic gate`, url: 'https://en.wikipedia.org/wiki/Logic_gate' }
  ]
});
})();
