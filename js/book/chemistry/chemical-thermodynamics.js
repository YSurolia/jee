// Book chapter: Chemical Thermodynamics. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- helpers ----------
function box(x, y, w, h, t, c) { return D.rect(x, y, w, h, { color: c || 'c', fill: 'soft', w: 1.6, r: 6 }) + D.text(x + w / 2, y + h / 2, t, { size: 11, math: false, bold: true }); }

// ---------- figures ----------
var figSystems = D.row([
  [D.svg(150, 140, [D.rect(30, 30, 90, 80, { color: 'b', fill: 'soft', w: 1.6, r: 8 }), D.arrow(75, 55, 75, 8, { color: 'r', w: 1.6, head: 6, label: 'matter', lx: 30, ly: 0, math: false, size: 10 }), D.arrow(125, 80, 148, 80, { color: 'o', w: 1.6, head: 6, label: 'energy', lx: 0, ly: -10, math: false, size: 10 })], 'open system'), 'open: matter and energy'],
  [D.svg(150, 140, [D.rect(30, 30, 90, 80, { color: 'b', fill: 'soft', w: 3, r: 8 }), D.arrow(125, 80, 148, 80, { color: 'o', w: 1.6, head: 6, label: 'energy', lx: 0, ly: -10, math: false, size: 10 }), D.text(75, 70, 'sealed', { size: 11, math: false })], 'closed system'), 'closed: energy only'],
  [D.svg(150, 140, [D.rect(22, 22, 106, 96, { color: 'm', w: 1.4, dash: '4 3', r: 10 }), D.rect(30, 30, 90, 80, { color: 'b', fill: 'soft', w: 3, r: 8 }), D.text(75, 70, 'insulated', { size: 11, math: false })], 'isolated system'), 'isolated: neither']
]);

var figPV = D.plot({
  w: 400, h: 210, x: [0, 25], y: [0, 2.6], xlabel: 'V (L)', ylabel: 'P (atm)', mathLabels: false, xticks: [[10, '10'], [20, '20']], yticks: [[1, '1'], [2, '2']],
  shade: [{ f: function (v) { return 1; }, from: 10, to: 20, color: 'o' }],
  fns: [{ f: function (v) { return 20 / v; }, from: 8, to: 24, color: 'b', label: 'reversible (isothermal)', lx: 13.5, ly: 1.75, math: false }],
  segs: [{ x1: 10, y1: 2, x2: 10, y2: 1, color: 'o', w: 2, arrow: true }, { x1: 10, y1: 1, x2: 20, y2: 1, color: 'o', w: 2, arrow: true }],
  texts: [{ x: 15, y: 0.5, s: 'irreversible work against 1 atm (shaded)', size: 11, color: 'o' }],
  label: 'Reversible versus irreversible expansion work'
});

var figHess = D.svg(420, 200, [
  D.line(40, 30, 180, 30, { w: 2 }), D.text(110, 18, 'C(s) + O₂(g)', { size: 12, math: false }),
  D.line(240, 90, 380, 90, { w: 2 }), D.text(310, 78, 'CO(g) + ½O₂(g)', { size: 12, math: false }),
  D.line(40, 175, 380, 175, { w: 2 }), D.text(210, 192, 'CO₂(g)', { size: 12, math: false }),
  D.arrow(80, 32, 80, 172, { color: 'r', w: 2, head: 8, label: '−393.5 kJ', lx: -40, ly: 0, math: false, size: 11 }),
  D.arrow(160, 32, 260, 88, { color: 'b', w: 2, head: 8, label: 'ΔH = ?', lx: 22, ly: -10, math: false, size: 11 }),
  D.arrow(330, 92, 330, 172, { color: 'g', w: 2, head: 8, label: '−283.0 kJ', lx: 42, ly: 0, math: false, size: 11 }),
  D.text(210, 130, 'two paths, same total change', { size: 11, color: 'm', math: false })
], "Hess's law: the enthalpy change is the same by either route");

var figBH = (function () {
  function y(e) { return 270 - (e + 411) / 1136 * 245; }
  var s = [], lv = [[0, 20, 200, 'Na(s) + ½Cl₂(g)'], [108, 20, 200, 'Na(g) + ½Cl₂(g)'], [604, 20, 240, 'Na⁺(g) + ½Cl₂(g) + e⁻'], [725, 20, 420, 'Na⁺(g) + Cl(g) + e⁻'], [376, 230, 420, 'Na⁺(g) + Cl⁻(g)'], [-411, 20, 420, 'NaCl(s)']];
  lv.forEach(function (l) { s.push(D.line(l[1], y(l[0]), l[2], y(l[0]), { w: 1.8 }), D.text(l[2], y(l[0]) - 8, l[3], { size: 10.5, math: false, anchor: 'end' })); });
  s.push(D.arrow(40, y(0), 40, y(108), { color: 'o', w: 1.6, head: 6 }), D.text(46, y(54) + 2, '+108', { size: 10, color: 'o', math: false, anchor: 'start' }));
  s.push(D.arrow(70, y(108), 70, y(604), { color: 'o', w: 1.6, head: 6 }), D.text(76, y(356), '+496 (IE)', { size: 10, color: 'o', math: false, anchor: 'start' }));
  s.push(D.arrow(100, y(604), 100, y(725), { color: 'o', w: 1.6, head: 6 }), D.text(106, y(665) + 2, '+121', { size: 10, color: 'o', math: false, anchor: 'start' }));
  s.push(D.arrow(330, y(725), 330, y(376), { color: 'b', w: 1.6, head: 6 }), D.text(336, y(550), '−349 (EA)', { size: 10, color: 'b', math: false, anchor: 'start' }));
  s.push(D.arrow(380, y(376), 380, y(-411), { color: 'r', w: 2, head: 7 }), D.text(374, y(0), 'lattice:', { size: 10, color: 'r', math: false, anchor: 'end' }), D.text(374, y(0) + 13, '−787', { size: 10, color: 'r', math: false, anchor: 'end' }));
  s.push(D.arrow(170, y(0), 170, y(-411), { color: 'g', w: 1.6, head: 6 }), D.text(176, y(-200), 'ΔH_f = −411', { size: 10, color: 'g', math: false, anchor: 'start' }));
  return D.svg(440, 290, s, 'Born-Haber cycle for sodium chloride (kJ/mol)');
})();

var figGT = D.plot({
  w: 400, h: 220, x: [0, 1000], y: [-140, 80], xlabel: 'T (K)', ylabel: 'ΔG (kJ/mol)', mathLabels: false, xticks: [[466, '466 K']], yticks: [], noOrigin: true,
  fns: [{ f: function (t) { return -92.4 + t * 0.1983; }, color: 'c', label: 'N₂ + 3H₂ → 2NH₃ (ΔH < 0, ΔS < 0)', lx: 40, ly: 62, math: false }],
  texts: [{ x: 200, y: -110, s: 'spontaneous below 466 K', size: 11, color: 'g' }, { x: 780, y: -60, s: 'non-spontaneous above', size: 11, color: 'r' }],
  label: 'Gibbs energy change against temperature for ammonia synthesis'
});

var figLevels = D.row([
  [D.svg(200, 170, [D.line(30, 50, 90, 50, { color: 'b', w: 2.4 }), D.line(110, 130, 170, 130, { color: 'g', w: 2.4 }), D.arrow(100, 52, 100, 126, { color: 'r', w: 1.8, head: 7 }), D.text(60, 40, 'reactants', { size: 11, math: false, color: 'b' }), D.text(140, 148, 'products', { size: 11, math: false, color: 'g' }), D.text(108, 92, 'ΔH < 0', { size: 11, math: false, color: 'r', anchor: 'start' }), D.text(14, 90, 'H', { size: 13, math: true, color: 'm' })], 'exothermic'), 'exothermic: heat released'],
  [D.svg(200, 170, [D.line(30, 130, 90, 130, { color: 'b', w: 2.4 }), D.line(110, 50, 170, 50, { color: 'g', w: 2.4 }), D.arrow(100, 128, 100, 54, { color: 'o', w: 1.8, head: 7 }), D.text(60, 148, 'reactants', { size: 11, math: false, color: 'b' }), D.text(140, 40, 'products', { size: 11, math: false, color: 'g' }), D.text(108, 92, 'ΔH > 0', { size: 11, math: false, color: 'o', anchor: 'start' }), D.text(14, 90, 'H', { size: 13, math: true, color: 'm' })], 'endothermic'), 'endothermic: heat absorbed']
]);

// ---------- chapter text ----------
JEE.book('chemistry', 'chemical-thermodynamics', {
  intro: [
    R`Why does petrol burn but water does not? Why does ice melt at room temperature but not in a freezer? <b>Thermodynamics</b> answers such questions using energy: how much heat a reaction gives out or takes in, and whether it can happen on its own.`,
    R`This chapter covers systems and state functions, the first law and enthalpy, heat capacity and calorimetry, the many kinds of enthalpy change, Hess's law (including bond enthalpies and the Born–Haber cycle), entropy and the second law, Gibbs energy as the test for spontaneity, and the link ΔG° = −RT ln K.`
  ],
  sections: [
    { h: R`System, surroundings and types of systems`, t: [0], blocks: [
      R`The part of the universe we study is the <b>system</b> (for example, a reaction mixture in a beaker); everything else is the <b>surroundings</b>. Together they form the universe. The boundary between them may be real or imaginary.`,
      { fig: figSystems, cap: R`An open system exchanges both matter and energy; a closed system only energy; an isolated system neither (an ideal thermos flask).` },
      { ex: { q: R`Classify as open, closed or isolated: (a) tea in a sealed vacuum flask (b) water boiling in an open pan (c) a sealed, uninsulated bottle of soda.`,
        steps: [R`Ask two questions: can matter cross the boundary? Can energy?`], ans: R`(a) isolated (approximately) (b) open (c) closed` } },
      { check: { q: R`Is a cup of hot tea with a lid an open, closed or isolated system?`, ans: R`Closed (approximately): heat escapes, but matter (vapour) mostly does not.` } },
      R`The boundary between system and surroundings is chosen to suit the problem, and it can be real (the walls of a flask) or imaginary (a surface drawn around a fixed mass of gas). What matters is what the boundary lets through: an open system exchanges both energy and matter, a closed system exchanges energy only, and an isolated system exchanges neither. The universe as a whole is the one truly isolated system.`
    ] },

    { h: R`Properties, state functions and processes`, t: [0], blocks: [
      { points: [R`<b>Extensive properties</b> depend on the amount of matter: mass, volume, internal energy, enthalpy, heat capacity.`, R`<b>Intensive properties</b> do not: temperature, pressure, density, molar heat capacity, boiling point.`, R`The ratio of two extensive properties is intensive (density = mass/volume).`] },
      R`A <b>state function</b> depends only on the present state of the system, not on how it got there: P, V, T, U, H, S, G. Its change is (final − initial) whatever the path. <b>Path functions</b> such as heat q and work w depend on how the change is carried out.`,
      { table: { head: [R`Process`, R`Condition`], rows: [[R`Isothermal`, R`constant temperature (ΔT = 0)`], [R`Adiabatic`, R`no heat exchange (q = 0)`], [R`Isobaric`, R`constant pressure`], [R`Isochoric`, R`constant volume`], [R`Cyclic`, R`returns to the initial state (ΔU = ΔH = 0)`], [R`Reversible`, R`carried out infinitely slowly through equilibrium states`]] } },
      { ex: { q: R`Classify as intensive or extensive: mass, temperature, density, enthalpy, molar enthalpy, refractive index.`,
        steps: [R`Extensive properties depend on the amount of matter (double the sample, double the value); intensive ones do not. A ratio of two extensive properties is intensive.`], ans: R`Extensive: mass, enthalpy. Intensive: temperature, density, molar enthalpy, refractive index` } },
      { check: { q: R`Is molar volume an intensive or extensive property?`, ans: R`Intensive (volume per mole).` } },
      { fig: D.plot({ w: 340, h: 230, x: [0, 5.2], y: [0, 5], xlabel: 'V', ylabel: 'p', mathLabels: false, xticks: [], yticks: [],
          fns: [{ f: function (v) { return 4 / v; }, from: 1, to: 4, color: 'g', w: 2, label: 'path 2', lx: 2.3, ly: 2.25, math: false }],
          segs: [{ x1: 1, y1: 4, x2: 3.95, y2: 4, color: 'b', w: 2, arrow: true }, { x1: 4, y1: 4, x2: 4, y2: 1.06, color: 'b', w: 2, arrow: true }, { x1: 1, y1: 4, x2: 1, y2: 1.06, color: 'o', w: 2, arrow: true }, { x1: 1, y1: 1, x2: 3.95, y2: 1, color: 'o', w: 2, arrow: true }],
          pts: [{ x: 1, y: 4, color: 'k', label: 'A', pos: 'nw', math: false }, { x: 4, y: 1, color: 'k', label: 'B', pos: 'se', math: false }],
          texts: [{ x: 2.5, y: 4.3, s: 'path 1', size: 11, color: 'b' }, { x: 2.5, y: 0.65, s: 'path 3', size: 11, color: 'o' }],
          label: 'Three paths between the same two states' }), cap: R`Three different ways of taking a gas from state A to state B. The work done (the area under each path) is different, and so is the heat absorbed, but ΔU, ΔH, ΔS and ΔG are the same for all three, because they depend only on the end states.` },
      R`A useful test: a quantity is a state function if it returns to its original value whenever the system returns to its original state, however roundabout the journey. Altitude is a state function (climbing a hill and coming back down leaves you at the same height); the distance walked is not. In thermodynamics U, H, S, G, p, V and T are state functions; q and w are not.`,
      { ex: { q: R`An ideal gas is taken round a complete cycle and returns to its initial state. During the cycle it absorbs 600 J of heat. Find ΔU and the total work.`,
        steps: [R`U is a state function and the gas is back where it started, so ΔU = 0.`, R`ΔU = q + w = 0, so w = −600 J.`], ans: R`ΔU = 0; w = −600 J (the gas does 600 J of work on the surroundings)` } }
    ] },

    { h: R`Internal energy, heat and work`, t: [1], blocks: [
      R`The <b>internal energy</b> U of a system is the total of all the energies of its particles (kinetic, potential, chemical, nuclear). Only changes, ΔU, can be measured. U can be changed by heat q or work w.`,
      R`<b>Sign convention (IUPAC):</b> q and w are positive when energy enters the system (heat absorbed, work done on the system) and negative when energy leaves it.`,
      { derive: R`Pressure–volume work`, steps: [
        R`A gas expanding against a constant external pressure \(p_{ext}\) pushes a piston: \(w = -p_{ext}\Delta V\) (negative, since the gas does work).`,
        R`For a <b>reversible isothermal</b> expansion of an ideal gas, \(p_{ext}\) always equals the gas pressure nRT/V: \[w_{rev} = -\int_{V_1}^{V_2}\frac{nRT}{V}dV = -2.303\,nRT\log\frac{V_2}{V_1}\]`,
        R`<b>Free expansion</b> (into a vacuum, \(p_{ext} = 0\)): w = 0.`
      ] },
      { fig: figPV, cap: R`The work done by a gas is the area under the P–V path. A reversible expansion does the maximum work.` },
      { ex: { q: R`1 mol of an ideal gas at 300 K expands from 10 L to 20 L (a) reversibly and isothermally (b) against a constant external pressure of 1 atm. Find w in each case.`,
        steps: [R`(a) \(w = -nRT\ln2 = -8.314\times300\times0.693\).`, R`(b) \(w = -p\Delta V = -1\times10\) L atm = −10 × 101.3 J.`], ans: R`(a) ≈ −1729 J (b) ≈ −1013 J` } },
      { check: { q: R`Which gives more work: a reversible or an irreversible expansion between the same states?`, ans: R`Reversible (the maximum possible work).` } }
    ] },

    { h: R`The first law of thermodynamics`, t: [1], blocks: [
      R`<b>First law:</b> energy can be neither created nor destroyed; the energy of an isolated system is constant. For a closed system, \[\Delta U = q + w\]`,
      { points: [R`Isothermal process of an ideal gas: ΔU = 0, so q = −w.`, R`Adiabatic process: q = 0, so ΔU = w.`, R`At constant volume (no PV work): ΔU = q_v.`] },
      { ex: { q: R`A system absorbs 500 J of heat and does 200 J of work. Find ΔU.`,
        steps: [R`q = +500, w = −200.`], ans: R`ΔU = +300 J` } },
      { mistake: R`Mixing sign conventions. Chemistry uses ΔU = q + w with w = work done <b>on</b> the system; some physics books use ΔU = q − W with W = work done <b>by</b> the system. Both are fine; just be consistent.` },
      { tip: R`Sign convention (IUPAC): q and w are positive when energy enters the system. So heat absorbed and work done on the system both increase U.` },
      { check: { q: R`What is ΔU for a cyclic process?`, ans: R`Zero (U is a state function).` } },
      { fig: D.svg(400, 168, [
          D.rect(130, 45, 140, 80, { color: 'c', fill: 'soft', w: 1.8, r: 8 }), D.text(200, 78, 'system', { size: 13, math: false, bold: true }), D.text(200, 98, 'ΔU = q + w', { size: 12, math: false, color: 'm' }),
          D.arrow(20, 62, 126, 62, { color: 'r', w: 2 }), D.text(72, 52, 'heat absorbed: q > 0', { size: 10, math: false, color: 'r' }),
          D.arrow(20, 110, 126, 110, { color: 'b', w: 2 }), D.text(72, 100, 'work done on it: w > 0', { size: 10, math: false, color: 'b' }),
          D.arrow(274, 62, 380, 62, { color: 'r', w: 2 }), D.text(327, 52, 'heat released: q < 0', { size: 10, math: false, color: 'r' }),
          D.arrow(274, 110, 380, 110, { color: 'b', w: 2 }), D.text(327, 100, 'work done by it: w < 0', { size: 10, math: false, color: 'b' }),
          D.text(200, 155, 'energy entering the system is positive, energy leaving it is negative', { size: 11, math: false, color: 'm' })
        ], 'Sign convention for heat and work'), cap: R`The IUPAC sign convention. Every energy transfer is seen from the system's point of view: whatever increases its internal energy (heat in, work done on it) is positive. Some physics books use w for work done <i>by</i> the system and write ΔU = q − w; the physics is the same, only the sign of w differs.` },
      { derive: R`The first law as conservation of energy`, steps: [R`Energy can be neither created nor destroyed. A closed system can gain or lose energy only by heat (energy transferred because of a temperature difference) or by work (energy transferred by any other means, such as a moving piston).`, R`So the change in its internal energy is exactly what crosses the boundary: \(\Delta U = q + w\).`, R`For an isolated system q = 0 and w = 0, so ΔU = 0: the internal energy of an isolated system is constant. In a cyclic process ΔU = 0, so any net work done by the system must be paid for by net heat absorbed: a machine cannot produce work from nothing.`] },
      { ex: { q: R`1 mol of an ideal gas expands isothermally into a vacuum (free expansion). Find q, w and ΔU.`,
        steps: [R`Against zero external pressure the gas does no work: w = 0.`, R`For an ideal gas, U depends only on temperature, and T does not change: ΔU = 0. So q = ΔU − w = 0.`], ans: R`q = 0, w = 0, ΔU = 0` } }
    ] },

    { h: R`Enthalpy`, t: [1], blocks: [
      R`Most reactions happen at constant pressure (open to the atmosphere), so the heat absorbed there is more useful. <b>Enthalpy</b> is defined as \(H = U + PV\), a state function. At constant pressure, \[\Delta H = \Delta U + P\Delta V = q_p\]`,
      R`For reactions involving gases, \(P\Delta V = \Delta n_gRT\), where \(\Delta n_g\) = moles of gaseous products − moles of gaseous reactants: \[\Delta H = \Delta U + \Delta n_gRT\]`,
      { points: [R`ΔH < 0: <b>exothermic</b> (heat released).`, R`ΔH > 0: <b>endothermic</b> (heat absorbed).`] },
      { ex: { q: R`For CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), ΔU = −885.4 kJ/mol at 298 K. Find ΔH.`,
        steps: [R`\(\Delta n_g = 1 - 3 = -2\).`, R`\(\Delta H = -885.4 + (-2)(8.314\times10^{-3})(298) = -885.4 - 4.96\).`], ans: R`ΔH ≈ −890.4 kJ/mol` } },
      { check: { q: R`For which reaction is ΔH = ΔU: N₂ + O₂ → 2NO or N₂ + 3H₂ → 2NH₃?`, ans: R`N₂ + O₂ → 2NO (Δn_g = 0).` } },
      { derive: R`ΔH = ΔU + Δn_g RT`, steps: [R`Enthalpy is defined as H = U + pV. At constant pressure, \(\Delta H = \Delta U + p\Delta V\).`, R`Solids and liquids hardly change volume, so only the gases matter. For ideal gases at constant p and T, \(p\Delta V = \Delta n_g\,RT\), where \(\Delta n_g\) is the moles of gaseous products minus the moles of gaseous reactants.`, R`Therefore \(\Delta H = \Delta U + \Delta n_gRT\). Also, at constant pressure with only pV work, \(q_p = \Delta U + p\Delta V = \Delta H\): ΔH is the heat absorbed at constant pressure, while ΔU is the heat absorbed at constant volume.`] },
      { ex: { q: R`For C(graphite) + ½O₂(g) → CO(g) at 298 K, find ΔH − ΔU.`,
        steps: [R`Δn_g = 1 − ½ = ½ (graphite is a solid and does not count).`, R`ΔH − ΔU = ½ × 8.314 × 298 J.`], ans: R`+1.24 kJ/mol` } }
    ] },

    { h: R`Measuring ΔU and ΔH: calorimetry`, t: [1], blocks: [
      R`Heat changes are measured with a <b>calorimeter</b>, from the temperature change of something of known heat capacity: q = C ΔT.`,
      { points: [R`<b>Bomb calorimeter</b> (constant volume): the substance is burnt in oxygen in a sealed steel bomb immersed in water. It measures \(q_v = \Delta U\).`, R`<b>Coffee-cup calorimeter</b> (constant pressure, open to air): used for reactions in solution (neutralisation, dissolution). It measures \(q_p = \Delta H\).`] },
      { ex: { q: R`Burning 0.5 g of graphite in a bomb calorimeter (heat capacity 10 kJ/K) raises the temperature by 1.64 K. Find ΔU of combustion per mole of carbon.`,
        steps: [R`q = 10 × 1.64 = 16.4 kJ for 0.5 g.`, R`Per mole (12 g): 16.4 × 24; the reaction releases heat.`], ans: R`ΔU ≈ −393.6 kJ/mol` } },
      { check: { q: R`Which calorimeter measures ΔH directly?`, ans: R`The constant-pressure (coffee-cup) calorimeter.` } },
      { fig: D.svg(330, 224, [
          D.rect(70, 40, 180, 160, { color: 'k', w: 1.6, dash: '6 4', r: 6 }), D.rect(85, 60, 150, 130, { color: 'b', fill: 'soft', w: 1.4 }),
          D.rect(125, 100, 70, 70, { color: 'm', fill: 'soft', w: 2, r: 10 }), D.text(160, 120, 'steel bomb', { size: 10, math: false, color: 'm', bold: true }), D.dot(160, 158, { r: 5, color: 'o' }), D.text(160, 140, 'sample + O₂', { size: 9, math: false, color: 'o' }),
          D.line(150, 100, 150, 26, { color: 'o', w: 1.2 }), D.line(170, 100, 170, 26, { color: 'o', w: 1.2 }), D.text(160, 16, 'ignition wires', { size: 10, math: false, color: 'o' }),
          D.line(100, 22, 100, 172, { color: 'k', w: 1.6 }), D.rect(92, 172, 16, 6, { color: 'k', fill: 'soft', w: 1 }), D.text(96, 16, 'stirrer', { size: 10, math: false, anchor: 'end' }),
          D.line(212, 20, 212, 160, { color: 'r', w: 3 }), D.dot(212, 162, { r: 5, color: 'r' }), D.text(220, 30, 'thermometer', { size: 10, math: false, color: 'r', anchor: 'start' }),
          D.text(118, 184, 'water', { size: 10, math: false, color: 'b' }), D.text(160, 216, 'insulated jacket', { size: 10, math: false })
        ], 'A bomb calorimeter'), cap: R`In a bomb calorimeter the sample burns in oxygen inside a sealed steel vessel, so the volume is constant and the heat measured is ΔU. The heat flows into the surrounding water, and ΔU = −C × ΔT, where C is the heat capacity of the whole calorimeter.` },
      { ex: { q: R`50 mL of 1.0 M HCl and 50 mL of 1.0 M NaOH, both at 25.0 °C, are mixed in an insulated cup. The temperature rises to 31.8 °C. Find the enthalpy of neutralisation (take the solution as 100 g of water, c = 4.18 J g⁻¹ K⁻¹).`,
        steps: [R`Heat released: 100 × 4.18 × 6.8 = 2842 J. This is at constant pressure, so it measures ΔH.`, R`Moles of water formed: 0.050. ΔH = −2842 J/0.050 mol.`], ans: R`about −56.8 kJ/mol` } }
    ] },

    { h: R`Heat capacity and specific heat`, t: [2], blocks: [
      R`The <b>heat capacity</b> C of a body is the heat needed to raise its temperature by 1 K: q = CΔT. The <b>specific heat</b> c is the heat capacity per gram (q = mcΔT), and the <b>molar heat capacity</b> \(C_m\) is per mole (q = nC_mΔT). Water's specific heat is high: 4.18 J g⁻¹ K⁻¹.`,
      R`For gases, the molar heat capacity at constant pressure is larger than at constant volume (extra heat is needed for expansion work): \(C_p - C_v = R\) for an ideal gas. Then \(\Delta U = nC_v\Delta T\) and \(\Delta H = nC_p\Delta T\).`,
      { ex: { q: R`How much heat is needed to warm 100 g of water from 25 °C to 75 °C?`,
        steps: [R`q = 100 × 4.18 × 50.`], ans: R`20.9 kJ` } },
      { ex: { q: R`50 g of a metal at 100 °C is dropped into 100 g of water at 25.0 °C; the final temperature is 25.6 °C. Find the specific heat of the metal (c of water = 4.18 J g⁻¹ K⁻¹).`,
        steps: [R`Heat lost by metal = heat gained by water: 50 × c × (100 − 25.6) = 100 × 4.18 × 0.6.`], ans: R`c ≈ 0.067 J g⁻¹ K⁻¹` } },
      { check: { q: R`Why do coastal areas have milder climates than inland areas?`, ans: R`Water's high specific heat means the sea warms and cools slowly, moderating temperatures.` } },
      { derive: R`Cₚ − Cᵥ = R for an ideal gas`, steps: [R`At constant volume all the heat goes into internal energy: \(q_V = \Delta U = C_V\Delta T\) (per mole).`, R`At constant pressure the gas also expands and does work, so more heat is needed: \(q_p = \Delta H = C_p\Delta T\).`, R`For one mole of ideal gas, \(\Delta H = \Delta U + \Delta(pV) = \Delta U + R\Delta T\). So \(C_p\Delta T = C_V\Delta T + R\Delta T\), giving \(C_p - C_V = R\).`] },
      { ex: { q: R`Find the heat needed to raise the temperature of 2 mol of a monatomic ideal gas by 10 K (a) at constant volume (b) at constant pressure. (C_V = 3R/2.)`,
        steps: [R`(a) q = nC_VΔT = 2 × 12.47 × 10 = 249 J.`, R`(b) C_p = 5R/2 = 20.79 J K⁻¹ mol⁻¹; q = 2 × 20.79 × 10 = 416 J. The extra 166 J (= nRΔT) is the work of expansion.`], ans: R`(a) 249 J (b) 416 J` } }
    ] },

    { h: R`Standard enthalpy of reaction`, t: [4], blocks: [
      R`Enthalpy changes depend on conditions, so we use a <b>standard state</b>: the pure substance at 1 bar (and a specified temperature, usually 298 K) in its most stable form. The <b>standard enthalpy of reaction</b> \(\Delta_rH^\circ\) is the enthalpy change when the reaction occurs with all reactants and products in their standard states.`,
      R`A <b>thermochemical equation</b> shows the balanced equation with physical states and ΔH: \(\text{C(graphite)} + \text{O}_2(\text{g})\to\text{CO}_2(\text{g})\), \(\Delta_rH^\circ = -393.5\) kJ/mol. Reversing a reaction changes the sign of ΔH; multiplying the equation multiplies ΔH.`,
      { fig: figLevels, cap: R`Enthalpy diagrams. In an exothermic reaction the products lie lower than the reactants and the difference is given out as heat; in an endothermic reaction they lie higher and heat must be supplied.` },
      R`Thermochemical equations must show the physical states, because changing a state changes ΔH: forming H₂O(l) releases 285.8 kJ/mol but forming H₂O(g) only 241.8 kJ/mol, the difference being the enthalpy of vaporisation. ΔH also scales with the amounts written, and changes sign when the equation is reversed.`,
      { check: { q: R`If 2H₂(g) + O₂(g) → 2H₂O(l) has ΔH = −571.6 kJ, what is ΔH for H₂O(l) → H₂(g) + ½O₂(g)?`, ans: R`+285.8 kJ.` } },
      R`A thermochemical equation states the physical states and the enthalpy change together, and the enthalpy change belongs to the equation exactly as written. Doubling the equation doubles ΔH; reversing it changes the sign of ΔH. The states matter: H₂(g) + ½O₂(g) → H₂O(l) has ΔH = −285.8 kJ, but forming H₂O(g) releases only −241.8 kJ, because 44 kJ is still needed to vaporise the water.`,
      { ex: { q: R`Given H₂(g) + ½O₂(g) → H₂O(l), ΔH = −285.8 kJ, find ΔH for 2H₂O(l) → 2H₂(g) + O₂(g).`,
        steps: [R`Reverse the equation: +285.8 kJ. Then double it.`], ans: R`+571.6 kJ` } }
    ] },

    { h: R`Enthalpies of formation, combustion, atomisation and bond dissociation`, t: [4], blocks: [
      { points: [
        R`<b>Standard enthalpy of formation</b> \(\Delta_fH^\circ\): for forming 1 mol of a compound from its elements in their standard states. For elements in their standard states it is zero.`,
        R`<b>Enthalpy of combustion</b> \(\Delta_cH^\circ\): for burning 1 mol of a substance completely in oxygen (always negative). Fuels and foods are compared this way.`,
        R`<b>Enthalpy of atomisation</b> \(\Delta_aH^\circ\): for breaking 1 mol of a substance completely into gaseous atoms.`,
        R`<b>Bond dissociation enthalpy:</b> for breaking 1 mol of a particular bond in gaseous molecules (H–H: 436 kJ/mol). For bonds that occur in different molecules (C–H), we use average <b>bond enthalpies</b>.`
      ] },
      R`From formation enthalpies: \[\Delta_rH^\circ = \sum\Delta_fH^\circ(\text{products}) - \sum\Delta_fH^\circ(\text{reactants})\] From bond enthalpies (gases): \(\Delta_rH^\circ = \sum\)(bonds broken) − \(\sum\)(bonds formed).`,
      { ex: { q: R`Using \(\Delta_fH^\circ\) (kJ/mol): CH₄ −74.8, CO₂ −393.5, H₂O(l) −285.8, find the enthalpy of combustion of methane.`,
        steps: [R`\(\Delta H = [-393.5 + 2(-285.8)] - [-74.8 + 0]\).`], ans: R`≈ −890.3 kJ/mol` } },
      { ex: { q: R`Estimate ΔH for H₂ + Cl₂ → 2HCl using bond enthalpies H–H 436, Cl–Cl 242, H–Cl 431 kJ/mol.`,
        steps: [R`Bonds broken: 436 + 242 = 678; bonds formed: 2 × 431 = 862.`], ans: R`ΔH ≈ −184 kJ` } },
      { ex: { q: R`The enthalpy of atomisation of methane, CH₄(g) → C(g) + 4H(g), is 1664 kJ/mol. Find the average C–H bond enthalpy.`,
        steps: [R`Four C–H bonds are broken: 1664/4.`], ans: R`416 kJ/mol (the four bonds actually break with different energies; 416 is their average)` } },
      { check: { q: R`What is the standard enthalpy of formation of O₂(g)?`, ans: R`Zero (an element in its standard state).` } }
    ] },

    { h: R`Enthalpies of phase transition`, t: [4], blocks: [
      R`Changes of state at constant temperature also involve enthalpy:`,
      { points: [R`<b>Fusion</b> (melting) \(\Delta_{fus}H\): ice, 6.01 kJ/mol at 273 K.`, R`<b>Vaporisation</b> \(\Delta_{vap}H\): water, 40.7 kJ/mol at 373 K (much larger: all intermolecular attractions must be overcome).`, R`<b>Sublimation</b> (solid → gas directly): \(\Delta_{sub}H = \Delta_{fus}H + \Delta_{vap}H\) (at the same temperature, by Hess's law). Dry ice and naphthalene sublime.`] },
      { check: { q: R`Why does steam at 100 °C cause worse burns than water at 100 °C?`, ans: R`Condensing steam releases its large enthalpy of vaporisation (40.7 kJ/mol) onto the skin.` } },
      { fig: D.plot({ w: 380, h: 230, x: [0, 62], y: [240, 405], xlabel: 'heat added per gram', ylabel: 'T (K)', mathLabels: false, xticks: [], yticks: [[273, '273'], [373, '373']],
          segs: [[0, 253, 0.8, 273, 'b'], [0.8, 273, 7.2, 273, 'g'], [7.2, 273, 15.2, 373, 'b'], [15.2, 373, 58.7, 373, 'r'], [58.7, 373, 59.5, 393, 'b']].map(function (s) { return { x1: s[0], y1: s[1], x2: s[2], y2: s[3], color: s[4], w: 2.4 }; }),
          texts: [{ x: 9, y: 262, s: 'melting: 334 J/g', size: 11, color: 'g', anchor: 'start' }, { x: 37, y: 382, s: 'boiling: 2260 J/g', size: 11, color: 'r' }, { x: 13.5, y: 318, s: 'liquid warms', size: 11, color: 'b', anchor: 'start' }, { x: 2, y: 248, s: 'ice', size: 10, color: 'b', anchor: 'start' }, { x: 58, y: 398, s: 'steam', size: 10, color: 'b', anchor: 'end' }],
          label: 'Heating curve of water at 1 atm' }), cap: R`Heating 1 g of ice from 253 K to steam at 393 K, drawn to scale. While the ice melts and while the water boils, the temperature stays constant: all the heat goes into breaking intermolecular attractions. Boiling needs nearly seven times as much heat as melting, because in vaporisation the molecules are separated completely.` },
      { ex: { q: R`How much heat converts 18 g of ice at 0 °C into steam at 100 °C? (ΔH_fus = 6.01 kJ/mol, ΔH_vap = 40.7 kJ/mol, c(water) = 4.18 J g⁻¹ K⁻¹)`,
        steps: [R`Melt 1 mol: 6.01 kJ. Warm 18 g by 100 K: 18 × 4.18 × 100 = 7.52 kJ. Vaporise 1 mol: 40.7 kJ.`], ans: R`6.01 + 7.52 + 40.7 ≈ 54.2 kJ` } }
    ] },

    { h: R`Enthalpies of solution, hydration and ionisation; lattice enthalpy`, t: [4], blocks: [
      { points: [
        R`<b>Lattice enthalpy</b>: the enthalpy change for completely separating 1 mol of an ionic solid into gaseous ions (positive). It measures ionic bond strength; it is larger for smaller, more highly charged ions (MgO ≫ NaCl).`,
        R`<b>Hydration enthalpy</b>: the enthalpy change when 1 mol of gaseous ions dissolve in water (negative). Small, highly charged ions are hydrated most strongly.`,
        R`<b>Enthalpy of solution</b>: for dissolving 1 mol of solute in a large amount of solvent: \(\Delta_{sol}H = \Delta_{lattice}H + \Delta_{hyd}H\).`,
        R`<b>Ionisation enthalpy</b> of a weak electrolyte (e.g. the enthalpy of ionisation of acetic acid), and the enthalpy of neutralisation of a strong acid by a strong base, −57.1 kJ per mole of water formed.`
      ] },
      { fig: figBH, cap: R`Born–Haber cycle: forming NaCl(s) directly (\(\Delta H_f\)) equals the sum of the steps through gaseous atoms and ions. This gives the lattice enthalpy, which cannot be measured directly.` },
      { ex: { q: R`Using: sublimation of Na +108, ionisation enthalpy of Na +496, ½ bond enthalpy of Cl₂ +121, electron gain enthalpy of Cl −349, ΔH_f(NaCl) −411 kJ/mol, find the lattice enthalpy of NaCl.`,
        steps: [R`\(-411 = 108 + 496 + 121 - 349 - U\).`], ans: R`U = 787 kJ/mol` } },
      { check: { q: R`Why is NaCl soluble in water even though its lattice enthalpy is large?`, ans: R`The hydration enthalpy of Na⁺ and Cl⁻ almost balances it, and the dissolving increases entropy.` } },
      R`The enthalpy of neutralisation of any strong acid by any strong base is almost the same, about −57 kJ per mole of water, because the only reaction in each case is H⁺(aq) + OH⁻(aq) → H₂O(l). For a weak acid or base the value is smaller in magnitude, because part of the heat released is used to complete the ionisation of the weak electrolyte.`,
      { ex: { q: R`The enthalpy of neutralisation of HCN by NaOH is −12.1 kJ/mol, and that of a strong acid by a strong base is −57.1 kJ/mol. Find the enthalpy of ionisation of HCN.`,
        steps: [R`HCN + OH⁻ → CN⁻ + H₂O can be split into HCN → H⁺ + CN⁻ (ΔH_ion) and H⁺ + OH⁻ → H₂O (−57.1).`, R`ΔH_ion − 57.1 = −12.1.`], ans: R`+45.0 kJ/mol` } }
    ] },

    { h: R`Hess's law of constant heat summation`, t: [3], blocks: [
      R`<b>Hess's law</b> (1840): the total enthalpy change of a reaction is the same whether it occurs in one step or several, because enthalpy is a state function. So thermochemical equations can be added and subtracted like algebraic equations.`,
      { fig: figHess, cap: R`Carbon can burn directly to CO₂, or first to CO and then to CO₂. The total ΔH is the same, so the unknown step can be found.` },
      { ex: { q: R`Given C + O₂ → CO₂, ΔH = −393.5 kJ and CO + ½O₂ → CO₂, ΔH = −283.0 kJ, find ΔH for C + ½O₂ → CO.`,
        steps: [R`Subtract the second equation from the first: C + ½O₂ → CO.`, R`ΔH = −393.5 − (−283.0).`], ans: R`−110.5 kJ/mol` } },
      R`<b>Applications:</b> finding enthalpies of formation that cannot be measured directly (CO, benzene), enthalpies of transition (graphite → diamond), lattice enthalpies (Born–Haber cycle) and resonance energies.`,
      { check: { q: R`Why can the enthalpy of formation of CO not be measured directly?`, ans: R`Burning carbon in limited oxygen always gives a mixture of CO and CO₂.` } },
      { derive: R`ΔH of reaction from enthalpies of formation`, steps: [R`Imagine taking the reaction by a roundabout route: first decompose all the reactants into their elements in standard states, then build all the products from those same elements.`, R`Decomposing the reactants costs \(-\sum \Delta_fH^\circ(\text{reactants})\); forming the products contributes \(+\sum \Delta_fH^\circ(\text{products})\), each multiplied by its coefficient.`, R`Since H is a state function, Hess's law says the direct route has the same ΔH: \(\Delta_rH^\circ = \sum \nu\,\Delta_fH^\circ(\text{products}) - \sum \nu\,\Delta_fH^\circ(\text{reactants})\). Elements in their standard states have \(\Delta_fH^\circ = 0\).`] },
      R`In the same way, enthalpies of combustion give \(\Delta_rH = \sum \Delta_cH(\text{reactants}) - \sum \Delta_cH(\text{products})\) (note the reversed order, since combustion goes from the substances to CO₂ and H₂O), and bond enthalpies give \(\Delta_rH \approx \sum \text{BE}(\text{bonds broken}) - \sum \text{BE}(\text{bonds formed})\), valid for gases only.`
    ] },

    { h: R`Spontaneous processes`, t: [5], blocks: [
      R`A <b>spontaneous process</b> occurs on its own without continuous outside help (it may still be slow): water flows downhill, heat flows from hot to cold, iron rusts, ice melts above 0 °C. Its reverse is non-spontaneous.`,
      R`Exothermic reactions are often spontaneous, but not always: ice melting, NH₄Cl dissolving and water evaporating are spontaneous yet endothermic. So ΔH alone cannot decide spontaneity; we also need <b>entropy</b>.`,
      R`Neither energy alone nor disorder alone decides spontaneity. Ice melts at room temperature although melting absorbs heat, because the disorder gained outweighs the energy cost; and water freezes below 0 °C although its disorder falls, because the heat it releases increases the disorder of the surroundings. The Gibbs energy combines the two effects into one test.`,
      { check: { q: R`Is a spontaneous reaction necessarily fast?`, ans: R`No. Diamond turning into graphite is spontaneous but immeasurably slow; spontaneity is about direction, not rate.` } },
      R`Spontaneity says nothing about rate. A spontaneous process may be immeasurably slow (diamond turning to graphite, or a mixture of H₂ and O₂ at room temperature) until a catalyst or a spark sets it going. Thermodynamics tells us whether a change can happen; kinetics tells us how fast it will.`
    ] },

    { h: R`Entropy and entropy change`, t: [5], blocks: [
      R`<b>Entropy</b> S is a measure of the randomness or disorder of a system: the number of ways its energy and particles can be arranged. It is a state function. Entropy increases from solid to liquid to gas, with temperature, on dissolving, and when the number of gas molecules increases.`,
      R`For a reversible process at temperature T, \[\Delta S = \frac{q_{rev}}{T}\quad(\text{J K}^{-1}\text{ mol}^{-1})\] At a phase transition: \(\Delta S = \dfrac{\Delta H_{transition}}{T_{transition}}\).`,
      { ex: { q: R`Find the entropy of vaporisation of water (ΔH_vap = 40.7 kJ/mol at 373 K).`,
        steps: [R`\(\Delta S = 40\,700/373\).`], ans: R`≈ 109 J K⁻¹ mol⁻¹` } },
      { tip: R`Predict the sign of ΔS quickly from gases: if a reaction increases the number of moles of gas (CaCO₃(s) → CaO(s) + CO₂(g)), ΔS > 0; if it decreases them (N₂ + 3H₂ → 2NH₃), ΔS < 0.` },
      { adv: R`<b>Third law:</b> the entropy of a perfect crystal at absolute zero is zero. This allows absolute entropies to be measured, and \(\Delta_rS^\circ = \sum S^\circ(\text{products}) - \sum S^\circ(\text{reactants})\).` },
      { ex: { q: R`Predict the sign of ΔS: (a) 2NO₂(g) → N₂O₄(g) (b) CaCO₃(s) → CaO(s) + CO₂(g) (c) NaCl(s) → Na⁺(aq) + Cl⁻(aq) (d) H₂O(g) → H₂O(l).`,
        steps: [R`Entropy rises with more moles of gas, with solid → liquid → gas, and with dissolving; it falls on condensation or when gas molecules combine.`], ans: R`(a) − (b) + (c) + (d) −` } },
      { check: { q: R`Does entropy increase or decrease when water freezes?`, ans: R`It decreases (the molecules become more ordered).` } },
      { fig: D.plot({ w: 380, h: 230, x: [0, 430], y: [0, 230], xlabel: 'T (K)', ylabel: 'S (J/K mol)', mathLabels: false, xticks: [[273, '273'], [373, '373']], yticks: [[41, '41'], [63, '63'], [196, '196']],
          fns: [{ f: function (t) { return 41 * Math.pow(t / 273, 0.8); }, from: 0, to: 273, color: 'b', w: 2.2 }, { f: function (t) { return 63 + 75.3 * Math.log(t / 273); }, from: 273, to: 373, color: 'g', w: 2.2 }, { f: function (t) { return 195.6 + 33.6 * Math.log(t / 373); }, from: 373, to: 425, color: 'r', w: 2.2 }],
          segs: [{ x1: 273, y1: 41, x2: 273, y2: 63, color: 'm', w: 1.4, dash: '4 3' }, { x1: 373, y1: 86.5, x2: 373, y2: 195.6, color: 'm', w: 1.4, dash: '4 3' }],
          texts: [{ x: 150, y: 40, s: 'ice', size: 11, color: 'b' }, { x: 323, y: 100, s: 'water', size: 11, color: 'g' }, { x: 405, y: 180, s: 'steam', size: 11, color: 'r' }, { x: 266, y: 56, s: 'melting: +22', size: 10, color: 'm', anchor: 'end' }, { x: 365, y: 140, s: 'boiling: +109', size: 10, color: 'm', anchor: 'end' }],
          label: 'Molar entropy of water against temperature' }), cap: R`The molar entropy of water rises steadily as it is heated and jumps at each phase change: by ΔH_fus/T = 6010/273 = 22 J K⁻¹ mol⁻¹ on melting and by ΔH_vap/T = 40 700/373 = 109 J K⁻¹ mol⁻¹ on boiling. The jump on boiling is far larger because a gas is far more disordered than a liquid.` },
      { derive: R`Why ΔS = q_rev/T, and the entropy change on isothermal expansion`, steps: [R`Heat added to a system spreads energy among more arrangements; the same amount of heat makes a bigger relative difference to a cold system (little disorder to begin with) than to a hot one. So the entropy change is the heat divided by the temperature.`, R`The heat must be transferred reversibly, because S is a state function and only the reversible heat depends on the end states alone. For an irreversible change, ΔS is found from any reversible path between the same states.`, R`For the reversible isothermal expansion of an ideal gas, ΔU = 0 and \(q_{rev} = -w_{rev} = nRT\ln\dfrac{V_2}{V_1}\), so \(\Delta S = nR\ln\dfrac{V_2}{V_1} = 2.303\,nR\log\dfrac{V_2}{V_1}\). Doubling the volume of 1 mol gives R ln 2 = 5.76 J K⁻¹.`] }
    ] },

    { h: R`The second law: entropy and spontaneity`, t: [5], blocks: [
      R`<b>Second law of thermodynamics:</b> in any spontaneous process, the total entropy of the universe increases: \[\Delta S_{total} = \Delta S_{system} + \Delta S_{surroundings} > 0\] At equilibrium, \(\Delta S_{total} = 0\).`,
      R`The surroundings gain entropy when the system releases heat: \(\Delta S_{surr} = -\dfrac{\Delta H_{sys}}{T}\). So an exothermic reaction increases the entropy of the surroundings, which is why many exothermic reactions are spontaneous even when the system's own entropy falls.`,
      { check: { q: R`Water freezes spontaneously below 0 °C even though ΔS_system < 0. How is the second law satisfied?`, ans: R`The heat released raises the entropy of the colder surroundings by more than the system's entropy falls, so ΔS_total > 0.` } },
      R`The second law can be stated in several equivalent ways: heat flows spontaneously only from hot to cold; no engine working in a cycle can turn heat completely into work; and in every spontaneous process the total entropy of the system and its surroundings increases. A process in which the total entropy would decrease never happens on its own.`,
      { ex: { q: R`1000 J of heat flows from a reservoir at 400 K to one at 300 K. Find the total entropy change.`,
        steps: [R`Hot reservoir loses heat: ΔS = −1000/400 = −2.50 J/K.`, R`Cold reservoir gains it: ΔS = +1000/300 = +3.33 J/K.`], ans: R`ΔS_total = +0.83 J/K: positive, so the flow is spontaneous (the reverse flow would give −0.83 J/K)` } }
    ] },

    { h: R`Gibbs energy`, t: [6], blocks: [
      R`Working out the entropy of the surroundings is awkward. Gibbs combined both effects into one property of the system, the <b>Gibbs energy</b>: \[G = H - TS,\qquad \Delta G = \Delta H - T\Delta S\ \ (\text{constant }T, P)\]`,
      { derive: R`ΔG and the total entropy`, steps: [
        R`\(\Delta S_{total} = \Delta S_{sys} - \dfrac{\Delta H_{sys}}{T}\).`,
        R`Multiply by −T: \(-T\Delta S_{total} = \Delta H_{sys} - T\Delta S_{sys} = \Delta G_{sys}\).`,
        R`So ΔS_total > 0 is the same as ΔG < 0.`
      ] },
      R`ΔG is also the maximum <b>useful (non-expansion) work</b> a process can do, for example the electrical work of a cell: \(\Delta G = -nFE_{cell}\).`,
      { check: { q: R`What is the unit of G?`, ans: R`J (or J/mol, kJ/mol), the same as H.` } },
      R`Gibbs energy turns the condition on the total entropy into a condition on the system alone. At constant temperature and pressure the surroundings gain heat −ΔH, so their entropy changes by −ΔH/T, and \(\Delta S_{total} = \Delta S - \dfrac{\Delta H}{T} = -\dfrac{\Delta G}{T}\). A positive total entropy change is the same as a negative ΔG. ΔG is also the maximum useful (non-expansion) work the process can deliver, which is the basis of the cell equation ΔG = −nFE.`,
      { ex: { q: R`For melting ice, ΔH = +6.01 kJ/mol and ΔS = +22.0 J K⁻¹ mol⁻¹. Find ΔG at 263 K, 273 K and 283 K.`,
        steps: [R`263 K: 6010 − 263 × 22.0 = +224 J/mol. 273 K: 6010 − 6006 ≈ 0. 283 K: 6010 − 6226 = −216 J/mol.`], ans: R`Ice does not melt at −10 °C (ΔG > 0), is in equilibrium with water at 0 °C (ΔG = 0), and melts at 10 °C (ΔG < 0)` } }
    ] },

    { h: R`ΔG as the criterion of spontaneity`, t: [6], blocks: [
      { points: [R`ΔG < 0: spontaneous.`, R`ΔG = 0: at equilibrium.`, R`ΔG > 0: non-spontaneous (the reverse is spontaneous).`] },
      { h3: R`Effect of temperature` },
      { table: { head: [R`ΔH`, R`ΔS`, R`ΔG = ΔH − TΔS`, R`Spontaneous`], rows: [
        [R`−`, R`+`, R`always −`, R`at all temperatures`], [R`+`, R`−`, R`always +`, R`never`], [R`−`, R`−`, R`− at low T`, R`below T = ΔH/ΔS`], [R`+`, R`+`, R`− at high T`, R`above T = ΔH/ΔS`]] } },
      { fig: figGT, cap: R`For ammonia synthesis (ΔH < 0, ΔS < 0), ΔG becomes positive above about 466 K.` },
      { ex: { q: R`For N₂ + 3H₂ → 2NH₃, ΔH = −92.4 kJ and ΔS = −198.3 J/K. Find ΔG at 298 K and the temperature above which the reaction stops being spontaneous.`,
        steps: [R`ΔG = −92.4 − 298(−0.1983) = −33.3 kJ.`, R`T = ΔH/ΔS = 92.4/0.1983.`], ans: R`ΔG ≈ −33.3 kJ (spontaneous); above ≈ 466 K` } },
      { ex: { q: R`For CaCO₃ → CaO + CO₂, ΔH = +178 kJ and ΔS = +160 J/K. Above what temperature does it decompose spontaneously?`,
        steps: [R`T = 178 000/160.`], ans: R`≈ 1113 K` } },
      { check: { q: R`A reaction has ΔH > 0 and ΔS > 0. At what temperatures is it spontaneous?`, ans: R`At high temperatures (T > ΔH/ΔS).` } }
    ] },

    { h: R`Gibbs energy and the equilibrium constant`, t: [7], blocks: [
      R`The standard Gibbs energy change \(\Delta G^\circ\) (all species in their standard states) is related to the equilibrium constant: \[\Delta G^\circ = -RT\ln K = -2.303RT\log K\] More generally, \(\Delta G = \Delta G^\circ + RT\ln Q\), where Q is the reaction quotient; at equilibrium ΔG = 0 and Q = K.`,
      { points: [R`ΔG° < 0 ⇒ K > 1: products favoured at equilibrium.`, R`ΔG° > 0 ⇒ K < 1: reactants favoured.`, R`ΔG° = 0 ⇒ K = 1.`] },
      { ex: { q: R`For ammonia synthesis at 298 K, ΔG° = −33.3 kJ/mol. Find K.`,
        steps: [R`\(\ln K = \dfrac{33\,300}{8.314\times298} = 13.44\).`], ans: R`K ≈ 6.9 × 10⁵` } },
      { check: { q: R`If K = 1, what is ΔG°?`, ans: R`Zero.` } },
      { derive: R`ΔG° = −RT ln K`, steps: [R`For any composition, \(\Delta G = \Delta G^\circ + RT\ln Q\), where Q is the reaction quotient (pressures in bar or concentrations in mol/L).`, R`At equilibrium the reaction has no tendency to go either way, so ΔG = 0 and Q = K.`, R`Hence \(\Delta G^\circ = -RT\ln K = -2.303RT\log K\). At 298 K, 2.303RT = 5.71 kJ/mol, so every 5.71 kJ/mol of ΔG° changes K by a factor of 10.`] },
      { ex: { q: R`For a reaction at 298 K, ΔG° = +10.0 kJ/mol. Find K. What does the value tell you?`,
        steps: [R`\(\log K = -\dfrac{10\,000}{5705} = -1.75\).`], ans: R`K ≈ 0.018: a positive ΔG° gives K < 1, so at equilibrium reactants predominate, but some product still forms` } }
    ] }
  ],
  summary: [
    R`System and surroundings; open, closed, isolated. Extensive vs intensive; state functions (U, H, S, G) vs path functions (q, w).`,
    R`w = −p_ext ΔV; reversible isothermal w = −2.303 nRT log(V₂/V₁); free expansion w = 0.`,
    R`First law ΔU = q + w; ΔH = ΔU + Δn_gRT; q_v = ΔU (bomb), q_p = ΔH (coffee cup).`,
    R`q = mcΔT = nC_mΔT; C_p − C_v = R.`,
    R`ΔrH° = ΣΔfH°(products) − ΣΔfH°(reactants) = Σ(bonds broken) − Σ(bonds formed). Formation, combustion, atomisation, bond, phase transition, solution, hydration, lattice enthalpies.`,
    R`Hess's law; Born–Haber cycle gives lattice enthalpy.`,
    R`Entropy: ΔS = q_rev/T; ΔS_vap = ΔH_vap/T_b. Second law: ΔS_total > 0 for spontaneous change.`,
    R`G = H − TS; ΔG = ΔH − TΔS < 0 for spontaneity; T = ΔH/ΔS at the crossover.`,
    R`ΔG° = −RT ln K = −2.303RT log K; ΔG = ΔG° + RT ln Q.`,
    R`ΔS > 0 when the number of gas moles rises, on melting, vaporising or dissolving; physical states must be shown in thermochemical equations.`
  ],
  refs: [
    { t: R`OpenStax Chemistry 2e, §5.1 Energy Basics`, url: 'https://openstax.org/books/chemistry-2e/pages/5-1-energy-basics' },
    { t: R`OpenStax Chemistry 2e, §5.2 Calorimetry`, url: 'https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry' },
    { t: R`OpenStax Chemistry 2e, §5.3 Enthalpy`, url: 'https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy' },
    { t: R`OpenStax Chemistry 2e, §16.2 Entropy`, url: 'https://openstax.org/books/chemistry-2e/pages/16-2-entropy' },
    { t: R`OpenStax Chemistry 2e, §16.3 The Second and Third Laws of Thermodynamics`, url: 'https://openstax.org/books/chemistry-2e/pages/16-3-the-second-and-third-laws-of-thermodynamics' },
    { t: R`OpenStax Chemistry 2e, §16.4 Free Energy`, url: 'https://openstax.org/books/chemistry-2e/pages/16-4-free-energy' },
    { t: R`Wikipedia: Born–Haber cycle`, url: 'https://en.wikipedia.org/wiki/Born%E2%80%93Haber_cycle' }
  ]
});
})();
