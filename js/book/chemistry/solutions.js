// Book chapter: Solutions. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- figures ----------
var figIdeal = D.plot({
  w: 400, h: 220, x: [0, 1], y: [0, 90], xlabel: 'x (benzene)', ylabel: 'p (mm Hg)', mathLabels: false, xticks: [[0.5, '0.5']], yticks: [[22, '22'], [75, '75']],
  fns: [{ f: function (x) { return 22 + 53 * x; }, color: 'k', label: 'total P', lx: 0.42, ly: 52, math: false }, { f: function (x) { return 75 * x; }, color: 'b', dash: '6 4', label: 'p(benzene)', lx: 0.72, ly: 44, math: false }, { f: function (x) { return 22 * (1 - x); }, color: 'o', dash: '6 4', label: 'p(toluene)', lx: 0.05, ly: 12, math: false }],
  label: 'Vapour pressure of an ideal solution of benzene and toluene'
});

var figDev = D.row([
  [D.plot({ w: 220, h: 180, x: [0, 1], y: [0, 100], xlabel: 'x_A', ylabel: 'P', xticks: [], yticks: [], fns: [{ f: function (x) { return 30 + 50 * x + 45 * x * (1 - x); }, color: 'r' }, { f: function (x) { return 30 + 50 * x; }, color: 'm', dash: '4 4', w: 1 }], texts: [{ x: 0.5, y: 85, s: 'above Raoult line', size: 10, color: 'r' }], label: 'positive deviation' }), 'positive deviation (ethanol + water)'],
  [D.plot({ w: 220, h: 180, x: [0, 1], y: [0, 100], xlabel: 'x_A', ylabel: 'P', xticks: [], yticks: [], fns: [{ f: function (x) { return 30 + 50 * x - 45 * x * (1 - x); }, color: 'b' }, { f: function (x) { return 30 + 50 * x; }, color: 'm', dash: '4 4', w: 1 }], texts: [{ x: 0.5, y: 28, s: 'below Raoult line', size: 10, color: 'b' }], label: 'negative deviation' }), 'negative deviation (acetone + chloroform)']
]);

var figBPFP = D.plot({
  w: 420, h: 230, x: [-6, 6], y: [0, 6], xlabel: 'T', ylabel: 'vapour pressure', mathLabels: false, xticks: [[-2.6, "T_f'"], [-1.6, 'T_f'], [2.6, 'T_b'], [3.7, "T_b'"]], yticks: [[4.4, '1 atm']], noOrigin: true,
  fns: [{ f: function (t) { return t < -1.6 ? 1.1 * Math.exp(0.38 * (t + 1.6)) : 1.1 * Math.exp(0.32 * (t + 1.6)); }, from: -6, to: 5.5, color: 'b', label: 'pure solvent', lx: 4.1, ly: 5.6, math: false },
    { f: function (t) { return 0.8 * Math.exp(0.32 * (t + 1.6)); }, from: -2.6, to: 5.8, color: 'r', label: 'solution', lx: 4.4, ly: 3.4, math: false },
    { f: function (t) { return 1.1 * Math.exp(0.6 * (t + 1.6)); }, from: -6, to: -1.6, color: 'k', w: 1.6, label: 'solid solvent', lx: -5.8, ly: 0.65, math: false }],
  segs: [{ x1: -6, y1: 4.4, x2: 6, y2: 4.4, color: 'm', dash: '4 3', w: 1 }],
  label: 'A solute lowers the vapour pressure, raising the boiling point and lowering the freezing point'
});

var figOsmosis = D.svg(420, 200, [
  D.path('M60 40 L60 180 L360 180 L360 40', { color: 'k', w: 2 }), D.line(210, 60, 210, 180, { color: 'g', w: 3, dash: '6 4' }), D.text(210, 52, 'semipermeable membrane', { size: 11, color: 'g', math: false }),
  D.rect(62, 110, 146, 68, { color: 'b', fill: 'soft', w: 0.01 }), D.rect(212, 80, 146, 98, { color: 'p', fill: 'soft', w: 0.01 }),
  D.line(60, 110, 208, 110, { color: 'b', w: 1.4 }), D.line(212, 80, 360, 80, { color: 'p', w: 1.4 }),
  D.text(135, 145, 'pure solvent', { size: 12, math: false, color: 'b' }), D.text(285, 135, 'solution', { size: 12, math: false, color: 'p' }),
  D.arrow(170, 150, 250, 150, { color: 'o', w: 2.2, head: 8, label: 'solvent flows in', ly: 18, math: false, size: 11 }),
  D.arrow(385, 110, 385, 80, { color: 'm', w: 1.2, head: 6, both: true }), D.text(392, 96, 'h', { math: true, anchor: 'start' }), D.line(360, 110, 390, 110, { color: 'm', w: 0.8, dash: '3 3' }),
  D.arrow(285, 20, 285, 76, { color: 'r', w: 2, head: 8, label: 'π stops it', lx: 40, ly: -10, math: false, size: 11 })
], 'Osmosis and osmotic pressure');

var figHenry = D.plot({ w: 320, h: 210, x: [0, 5.4], y: [0, 5.4], xlabel: 'partial pressure p', ylabel: 'solubility (mole fraction)', mathLabels: false, xticks: [], yticks: [],
  fns: [{ f: function (p) { return 0.9 * p; }, from: 0, to: 5.2, color: 'b', w: 2, label: 'gas A (smaller Kₕ)', lx: 2.4, ly: 4.6, math: false }, { f: function (p) { return 0.35 * p; }, from: 0, to: 5.2, color: 'o', w: 2, label: 'gas B (larger Kₕ)', lx: 3.0, ly: 0.7, math: false }],
  label: 'Henry law: solubility proportional to partial pressure' });

var figVant = D.plot({ w: 380, h: 220, x: [0, 0.3], y: [0, 1.3], xlabel: 'molality m', ylabel: 'ΔT_f (K)', mathLabels: false, xticks: [[0.1, '0.1'], [0.2, '0.2']], yticks: [[0.372, '0.37'], [0.744, '0.74'], [1.116, '1.12']],
  fns: [{ f: function (m) { return 1.86 * m; }, to: 0.22, color: 'g', w: 2, label: 'glucose, i = 1', lx: 0.225, ly: 0.41, math: false }, { f: function (m) { return 3.72 * m; }, to: 0.22, color: 'b', w: 2, label: 'NaCl, i = 2', lx: 0.225, ly: 0.82, math: false }, { f: function (m) { return 5.58 * m; }, to: 0.22, color: 'r', w: 2, label: 'CaCl₂, i = 3', lx: 0.225, ly: 1.23, math: false }],
  label: 'Freezing-point depression against molality for different van t Hoff factors' });

// ---------- chapter text ----------
JEE.book('chemistry', 'solutions', {
  intro: [
    R`Sea water, blood, air, brass and soft drinks are all solutions. Many properties of solutions depend only on <b>how many</b> solute particles are present, not on what they are: this is why salt melts ice on roads, why antifreeze protects car radiators, and why a cucumber shrivels in brine.`,
    R`This chapter covers types of solutions and concentration units, solubility and Henry's law, vapour pressure and Raoult's law, ideal and non-ideal solutions and azeotropes, the four colligative properties, finding molar masses from them, and abnormal molar masses explained by the van 't Hoff factor. Every formula is followed by worked numerical illustrations of the JEE type.`
  ],
  sections: [
    { h: R`Types of solutions`, t: [0], blocks: [
      R`A <b>solution</b> is a homogeneous mixture of two or more substances. The component in the largest amount is usually the <b>solvent</b>; the others are <b>solutes</b>. A binary solution has two components.`,
      { table: { head: [R`Solvent`, R`Solute`, R`Example`], rows: [
        [R`Gas`, R`gas / liquid / solid`, R`air (O₂ in N₂) / water vapour in air / camphor in N₂`], [R`Liquid`, R`gas / liquid / solid`, R`O₂ in water, soda / ethanol in water / glucose or salt in water`], [R`Solid`, R`gas / liquid / solid`, R`H₂ in palladium / amalgam of mercury with sodium / brass, gold alloys`]] } },
      R`Whatever the states, a true solution is uniform throughout: you cannot see separate particles even under a microscope, the solute does not settle, and it passes through filter paper. That is what distinguishes it from a suspension (muddy water) or a colloid (milk).`,
      { check: { q: R`What kind of solution is brass?`, ans: R`A solid solution (zinc in copper).` } }
    ] },

    { h: R`Expressing concentration`, t: [0], blocks: [
      { table: { head: [R`Term`, R`Definition`], rows: [
        [R`Mass percentage (w/w)`, R`mass of component / mass of solution × 100`], [R`Volume percentage (v/v)`, R`volume of component / volume of solution × 100 (e.g. 10% ethanol)`], [R`Mass by volume (w/v)`, R`grams of solute per 100 mL of solution (medicine, pharmacy)`],
        [R`ppm`, R`parts of component per 10⁶ parts of solution (pollutants: 5.8 ppm O₂ in sea water)`], [R`Mole fraction x`, R`moles of component / total moles (Σx = 1)`], [R`Molarity M`, R`moles of solute per litre of solution (changes with temperature)`], [R`Molality m`, R`moles of solute per kg of solvent (independent of temperature)`]] } },
      { ex: { q: R`A solution contains 18 g of glucose (M = 180) in 180 g of water. Find the molality and the mole fraction of glucose.`,
        steps: [R`n(glucose) = 0.1 mol; mass of water 0.18 kg: m = 0.1/0.18.`, R`n(water) = 10 mol: x = 0.1/10.1.`], ans: R`m ≈ 0.556 mol/kg; x ≈ 0.0099` } },
      { ex: { q: R`Concentrated sulphuric acid is 98% H₂SO₄ by mass and has density 1.84 g/mL. Find its molarity.`,
        steps: [R`1 L of acid has mass 1840 g, of which 98% = 1803 g is H₂SO₄.`, R`1803/98 mol in 1 L.`], ans: R`≈ 18.4 M` } },
      { ex: { q: R`Find the mole fraction of solute in a 1 molal aqueous solution.`,
        steps: [R`1 mol solute per 1000 g water = 55.5 mol water.`, R`x = 1/(1 + 55.5).`], ans: R`≈ 0.0177` } },
      { mistake: R`Using the volume of solvent instead of the volume of solution for molarity, or the mass of solution instead of the mass of solvent for molality. Molarity: per litre of <b>solution</b>; molality: per kg of <b>solvent</b>.` },
      { check: { q: R`Why is molality preferred to molarity for colligative properties?`, ans: R`It is based on mass, so it does not change with temperature.` } },
      { fig: D.svg(440, 180, [
          D.circle(100, 118, 42, { color: 'b', fill: 'soft', w: 1.6 }), D.rect(91, 26, 18, 56, { color: 'b', w: 1.6 }), D.rect(92, 46, 16, 36, { color: 'b', fill: 'soft', w: 0.01 }),
          D.line(84, 46, 116, 46, { color: 'r', w: 1.6 }), D.text(122, 42, 'fill to the mark: 1 L of solution', { size: 10, color: 'r', anchor: 'start' }), D.text(100, 122, '1 mol solute', { size: 10 }),
          D.text(100, 174, 'molarity: mol per litre of solution', { size: 11, color: 'b', bold: true }),
          D.rect(290, 70, 100, 80, { color: 'g', fill: 'soft', w: 1.6, r: 3 }), D.text(340, 102, '1 kg water', { size: 11 }), D.text(340, 120, '+ 1 mol solute', { size: 10 }),
          D.rect(270, 150, 140, 10, { color: 'k', fill: 'soft', w: 1.2 }), D.text(340, 60, 'weigh the solvent', { size: 10, color: 'g' }),
          D.text(340, 174, 'molality: mol per kg of solvent', { size: 11, color: 'g', bold: true })
        ], 'Molarity and molality'), cap: R`Molarity is measured by volume of the whole solution, and volume changes with temperature, so molarity does too. Molality is measured by mass of solvent only, which does not change on heating, so it is the natural choice for boiling-point and freezing-point work.` },
      { derive: R`Converting molarity to molality`, steps: [R`Take 1 L of solution of molarity M and density d (g/mL). Its mass is 1000d g, of which the solute is \(M \times M_2\) g (\(M_2\) = molar mass of solute).`, R`Mass of solvent = \(1000d - MM_2\) g = \((1000d - MM_2)/1000\) kg.`, R`So molality \(m = \dfrac{1000M}{1000d - MM_2}\). For dilute aqueous solutions (d ≈ 1, \(MM_2\) small), m ≈ M.`] },
      { ex: { q: R`A 3.00 M NaCl solution has density 1.25 g/mL. Find its molality. (NaCl = 58.5)`,
        steps: [R`1 L of solution: mass 1250 g, of which NaCl is 3.00 × 58.5 = 175.5 g. Water = 1074.5 g = 1.0745 kg.`, R`\(m = 3.00/1.0745 = 2.79\) mol/kg.`],
        ans: R`2.79 m` } }
    ] },

    { h: R`Solubility of solids in liquids`, t: [0], blocks: [
      R`<b>Solubility</b> is the maximum amount of a substance that dissolves in a given amount of solvent at a given temperature: the solution is then <b>saturated</b>, in dynamic equilibrium between dissolving and crystallising.`,
      { points: [R`<b>"Like dissolves like":</b> polar and ionic solutes dissolve in polar solvents (salt, sugar in water); non-polar solutes in non-polar solvents (naphthalene in benzene).`, R`<b>Temperature:</b> by Le Chatelier's principle, if dissolving is endothermic (most salts, ΔH_sol > 0), solubility rises with temperature; if exothermic, it falls (Ce₂(SO₄)₃, CaO).`, R`<b>Pressure</b> has almost no effect, since solids and liquids are incompressible.`] },
      R`Dissolving involves three steps: separating solute particles (needs energy), making room among the solvent molecules (needs energy), and attraction between solute and solvent (releases energy). If the third step releases more energy than the first two absorb, dissolving is exothermic; otherwise it is endothermic, as when ammonium nitrate dissolves and the solution turns cold (the basis of instant cold packs).`,
      { check: { q: R`Why does sugar dissolve better in hot tea than in cold?`, ans: R`Dissolving sugar is endothermic, so higher temperature increases its solubility.` } },
      { fig: D.plot({ w: 400, h: 230, x: [0, 100], y: [0, 260], xlabel: 't (°C)', ylabel: 'g per 100 g water', mathLabels: false, xticks: [[20, '20'], [40, '40'], [60, '60']], yticks: [[50, '50'], [100, '100'], [150, '150'], [200, '200']],
          fns: [{ f: (function () { var t = [0, 20, 40, 60, 80, 100], s = [13.3, 31.6, 63.9, 110, 169, 246]; return function (x) { for (var i = 0; i < 5; i++) if (x <= t[i + 1]) return s[i] + (s[i + 1] - s[i]) * (x - t[i]) / 20; return 246; }; })(), from: 0, to: 100, color: 'r', w: 2 },
            { f: function (x) { return 35.7 + 0.035 * x; }, from: 0, to: 100, color: 'b', w: 2 },
            { f: function (x) { return 21 * Math.exp(-x / 30); }, from: 0, to: 100, color: 'g', w: 2 }],
          texts: [{ x: 72, y: 175, s: 'KNO₃', size: 12, color: 'r' }, { x: 80, y: 52, s: 'NaCl', size: 12, color: 'b' }, { x: 40, y: 22, s: 'Ce₂(SO₄)₃', size: 12, color: 'g', anchor: 'start' }],
          label: 'Solubility of three salts against temperature' }), cap: R`Dissolving KNO₃ absorbs heat (endothermic), so by Le Chatelier's principle its solubility rises steeply with temperature. NaCl dissolves with almost no heat change, so its solubility hardly changes. Cerium(III) sulfate dissolves exothermically, so it becomes less soluble on heating.` },
      { derive: R`Le Chatelier and the temperature dependence of solubility`, steps: [R`In a saturated solution, dissolving and crystallising are in dynamic equilibrium: solute(s) ⇌ solute(aq), with enthalpy change \(\Delta_{sol}H\).`, R`If \(\Delta_{sol}H > 0\), heat is a "reactant"; raising the temperature shifts the equilibrium to the right, and solubility rises.`, R`If \(\Delta_{sol}H < 0\), heating shifts it to the left and solubility falls. Pressure has almost no effect on solids and liquids because they are nearly incompressible.`] }
    ] },

    { h: R`Solubility of gases in liquids: Henry's law`, t: [0], blocks: [
      R`<b>Henry's law:</b> at a constant temperature, the solubility of a gas in a liquid is proportional to the partial pressure of the gas above the liquid. In terms of mole fraction: \[p = K_Hx\] where \(K_H\) is Henry's constant (larger \(K_H\) means lower solubility).`,
      { points: [R`Soft drinks are bottled under high CO₂ pressure; opening the bottle lowers the pressure and the gas bubbles out.`, R`Deep-sea divers breathe compressed air: extra N₂ dissolves in their blood; rising too fast releases bubbles ("the bends"). Air tanks are diluted with helium, which is less soluble.`, R`At high altitude, the low partial pressure of O₂ means less dissolved O₂ in blood (anoxia).`, R`Gases dissolve less in hot water (dissolving is exothermic): aquatic animals prefer cold water.`] },
      { ex: { q: R`If the Henry's law constant gives a solubility of 1.3 × 10⁻³ mol/L per atm for O₂ in water, how much O₂ (in mg/L) dissolves from air (p(O₂) = 0.21 atm)?`,
        steps: [R`c = 1.3 × 10⁻³ × 0.21 mol/L = 2.73 × 10⁻⁴ mol/L.`, R`× 32 g/mol × 1000.`], ans: R`≈ 8.7 mg/L` } },
      { fig: figHenry, cap: R`Henry's law: solubility rises in proportion to the partial pressure of the gas. A gas with a larger Henry's constant \(K_H\) is less soluble, so its line is flatter.` },
      { ex: { q: R`N₂ is bubbled through water at 293 K with a partial pressure of 0.987 bar. If K_H for N₂ is 76.48 kbar, how many millimoles of N₂ dissolve in 1 L of water?`,
        steps: [R`\(x = \dfrac{p}{K_H} = \dfrac{0.987}{76\,480} = 1.29\times10^{-5}\).`, R`1 L of water is 55.5 mol, so n(N₂) ≈ x × 55.5 = 7.16 × 10⁻⁴ mol.`], ans: R`≈ 0.72 mmol` } },
      { check: { q: R`Does Henry's law hold for gases that react with water, like NH₃ or HCl?`, ans: R`No: they react with water, so their solubility is far higher than Henry's law predicts.` } },
      { derive: R`Henry's law from dynamic equilibrium`, steps: [R`At equilibrium, gas molecules enter the liquid and escape from it at equal rates.`, R`The rate of entry is proportional to how often gas molecules strike the surface, which is proportional to the partial pressure p. The rate of escape is proportional to the concentration already dissolved, roughly to its mole fraction x.`, R`Setting the rates equal gives \(x \propto p\), written \(p = K_Hx\). A larger \(K_H\) means a less soluble gas. Since dissolving a gas is usually exothermic, \(K_H\) increases (solubility falls) as the temperature rises.`] }
    ] },

    { h: R`Vapour pressure of liquid solutions`, t: [1], blocks: [
      R`In a closed vessel, a liquid evaporates until its vapour reaches equilibrium with it; the pressure then is its <b>vapour pressure</b>. In a solution of two volatile liquids, both contribute to the vapour. If a <b>non-volatile</b> solute is dissolved, it takes up some of the surface, so fewer solvent molecules escape: the vapour pressure is lowered.`,
      R`Think of the surface as a doorway. In pure water, every molecule at the surface is water and can escape. When a non-volatile solute is added, some surface places are taken by solute particles that do not escape, so fewer water molecules leave per second. Condensation then catches up at a lower vapour pressure.`,
      { check: { q: R`Which has the higher vapour pressure: pure water or salt water at the same temperature?`, ans: R`Pure water.` } }
    ] },

    { h: R`Raoult's law`, t: [1], blocks: [
      R`<b>Raoult's law:</b> for a solution of volatile liquids, the partial vapour pressure of each component is its mole fraction times its vapour pressure as a pure liquid: \[p_1 = x_1p_1^\circ,\qquad p_2 = x_2p_2^\circ,\qquad P_{total} = p_1^\circ + (p_2^\circ - p_1^\circ)x_2\] The total pressure varies linearly with composition.`,
      { fig: figIdeal, cap: R`For an ideal solution, each partial pressure and the total pressure are straight lines against mole fraction.` },
      R`The vapour is richer in the more volatile component: its mole fraction in the vapour is \(y_1 = p_1/P_{total}\). This is the basis of fractional distillation.`,
      { ex: { q: R`Benzene (p° = 75 mm Hg) and toluene (p° = 22 mm Hg) are mixed in equal moles. Find the total vapour pressure and the mole fraction of benzene in the vapour.`,
        steps: [R`P = 0.5 × 75 + 0.5 × 22 = 48.5 mm Hg.`, R`y(benzene) = 37.5/48.5.`], ans: R`48.5 mm Hg; ≈ 0.77` } },
      { ex: { q: R`Two liquids A (p° = 450 mm Hg) and B (p° = 700 mm Hg) form an ideal solution whose total vapour pressure is 600 mm Hg. Find the mole fraction of A in the liquid and in the vapour.`,
        steps: [R`\(600 = 700 + (450 - 700)x_A\), so \(x_A = 0.4\).`, R`\(p_A = 0.4\times450 = 180\) mm Hg, so \(y_A = 180/600\).`], ans: R`x_A = 0.4; y_A = 0.3 (the vapour is richer in the more volatile B)` } },
      { tip: R`Raoult's law is a special case of Henry's law with \(K_H = p^\circ\).` },
      { check: { q: R`In the vapour above an ideal solution, which component is enriched?`, ans: R`The more volatile one (higher p°).` } },
      { fig: D.row([
          [D.svg(200, 130, (function () { var out = [D.rect(10, 40, 180, 80, { color: 'b', w: 1.4 })], i, j; for (i = 0; i < 4; i++) for (j = 0; j < 8; j++) out.push(D.circle(24 + j * 22, 52 + i * 18, 7, { color: 'b', fill: 'soft', w: 1 })); [24, 68, 112, 156].forEach(function (x) { out.push(D.arrow(x, 40, x + 6, 14, { color: 'b', w: 1.2, head: 5 })); }); return out; })(), 'pure solvent'), 'pure solvent: every surface site can lose a molecule'],
          [D.svg(200, 130, (function () { var out = [D.rect(10, 40, 180, 80, { color: 'b', w: 1.4 })], i, j, sol = { '0,1': 1, '0,4': 1, '0,6': 1, '2,2': 1, '3,5': 1, '1,7': 1 }; for (i = 0; i < 4; i++) for (j = 0; j < 8; j++) out.push(D.circle(24 + j * 22, 52 + i * 18, 7, sol[i + ',' + j] ? { color: 'r', fill: 'r', w: 1 } : { color: 'b', fill: 'soft', w: 1 })); [24, 112].forEach(function (x) { out.push(D.arrow(x, 40, x + 6, 14, { color: 'b', w: 1.2, head: 5 })); }); return out; })(), 'solution'), 'solution: solute particles (red) take up surface sites']
        ]), cap: R`Molecules escape into the vapour only from the surface. In a solution some of the surface is occupied by non-volatile solute particles, so fewer solvent molecules escape per second. In an ideal solution the fraction of surface held by solvent equals its mole fraction, which is exactly Raoult's law.` },
      { derive: R`Raoult's law from the surface picture`, steps: [R`At equilibrium the rate of evaporation equals the rate of condensation. For the pure solvent, the vapour pressure \(p_A^\circ\) is set by this balance.`, R`In an ideal solution each surface site is occupied by solvent with probability \(x_A\), and an A molecule escapes as easily as it did from the pure liquid. So the evaporation rate falls to \(x_A\) times its pure value.`, R`Condensation is proportional to the vapour pressure, so the vapour pressure that balances the new evaporation rate is \(p_A = x_Ap_A^\circ\). For a two-volatile-component mixture, the same holds for each: \(P = x_Ap_A^\circ + x_Bp_B^\circ\).`] },
      { derive: R`Composition of the vapour`, steps: [R`By Dalton's law the mole fraction of A in the vapour is \(y_A = \dfrac{p_A}{P} = \dfrac{x_Ap_A^\circ}{P}\).`, R`Since \(P\) lies between \(p_A^\circ\) and \(p_B^\circ\), the more volatile component (larger p°) has \(y > x\): the vapour is richer in it than the liquid.`, R`This enrichment, repeated many times in a fractionating column, is what makes fractional distillation possible.`] }
    ] },

    { h: R`Ideal solutions`, t: [2], blocks: [
      R`An <b>ideal solution</b> obeys Raoult's law over the whole range of compositions. This happens when the A–B attractions are about the same as A–A and B–B attractions. Then: \[\Delta_{mix}H = 0,\qquad\Delta_{mix}V = 0\] Examples: n-hexane + n-heptane, benzene + toluene, bromoethane + chloroethane.`,
      { mistake: R`Thinking an ideal solution has no change at all on mixing. ΔH and ΔV are zero, but the entropy increases, and that increase drives mixing; ΔG_mix is negative.` },
      { check: { q: R`Is ΔS_mix zero for an ideal solution?`, ans: R`No: mixing increases disorder, ΔS_mix > 0 (which is why ideal solutions form spontaneously).` } },
      { derive: R`Why an ideal solution mixes with no heat or volume change`, steps: [R`Mixing breaks some A–A and B–B attractions and forms A–B attractions in their place.`, R`If A–B attractions are just as strong as the average of A–A and B–B, the energy released in forming them equals the energy spent breaking the others: \(\Delta_{mix}H = 0\). The molecules pack just as closely as before, so \(\Delta_{mix}V = 0\).`, R`Mixing still happens, because it increases entropy (\(\Delta_{mix}S > 0\)), so \(\Delta_{mix}G = \Delta_{mix}H - T\Delta_{mix}S < 0\). Benzene + toluene and n-hexane + n-heptane, with very similar molecules, come close to ideal.`] }
    ] },

    { h: R`Non-ideal solutions: positive and negative deviations`, t: [2], blocks: [
      R`Most solutions are <b>non-ideal</b>: their vapour pressures differ from Raoult's law.`,
      { fig: figDev, cap: R`Positive deviation: vapour pressure above the Raoult line. Negative deviation: below it.` },
      { table: { head: [R``, R`Positive deviation`, R`Negative deviation`], rows: [
        [R`A–B attractions`, R`weaker than A–A, B–B`, R`stronger than A–A, B–B`], [R`Vapour pressure`, R`higher than predicted`, R`lower than predicted`], [R`ΔH_mix, ΔV_mix`, R`> 0 (absorbs heat), > 0`, R`< 0 (releases heat), < 0`],
        [R`Examples`, R`ethanol + water, ethanol + acetone, CS₂ + acetone`, R`acetone + chloroform, HNO₃ + water, phenol + aniline`]] } },
      R`In ethanol + acetone, acetone breaks up ethanol's hydrogen bonds, so molecules escape more easily (positive). In acetone + chloroform, a new hydrogen bond forms between them (Cl₃C–H···O=C), holding them more tightly (negative).`,
      { ex: { q: R`Predict the type of deviation from Raoult's law and the sign of ΔH_mix for (a) acetone + chloroform (b) ethanol + cyclohexane.`,
        steps: [R`(a) A hydrogen bond forms between the C–H of chloroform and the O of acetone, so A–B attractions are stronger: negative deviation, heat released.`, R`(b) Cyclohexane gets between ethanol molecules and breaks their hydrogen bonds, so A–B attractions are weaker: positive deviation, heat absorbed.`], ans: R`(a) negative, ΔH < 0 (b) positive, ΔH > 0` } },
      { h3: R`Azeotropes` },
      R`Large deviations give <b>azeotropes</b>: mixtures that boil at a constant temperature with the same composition in liquid and vapour, so they cannot be separated by fractional distillation. Positive deviation gives a <b>minimum-boiling</b> azeotrope (95% ethanol + water, b.p. 351 K); negative deviation gives a <b>maximum-boiling</b> azeotrope (68% HNO₃ + water, b.p. 393.5 K).`,
      { check: { q: R`Why can't pure ethanol be made from dilute ethanol by fractional distillation alone?`, ans: R`It forms a minimum-boiling azeotrope at about 95% ethanol, which distils unchanged.` } },
      { fig: D.plot({ w: 400, h: 230, x: [0, 1], y: [66, 106], xlabel: 'mole fraction of B', ylabel: 'boiling point', mathLabels: false, noOrigin: true, xticks: [[0, 'pure A']], yticks: [],
          fns: [{ f: function (x) { return x <= 0.7 ? 72 + 28 * Math.pow((0.7 - x) / 0.7, 1.7) : 72 + 8 * Math.pow((x - 0.7) / 0.3, 1.7); }, from: 0, to: 1, color: 'b', w: 2 },
            { f: function (x) { return x <= 0.7 ? 72 + 28 * Math.pow((0.7 - x) / 0.7, 0.75) : 72 + 8 * Math.pow((x - 0.7) / 0.3, 0.75); }, from: 0, to: 1, color: 'r', w: 2 }],
          pts: [{ x: 0.7, y: 72, color: 'k', label: 'minimum-boiling azeotrope', pos: 's', math: false }],
          texts: [{ x: 0.3, y: 96, s: 'vapour', size: 11, color: 'r' }, { x: 0.2, y: 78, s: 'liquid', size: 11, color: 'b' }, { x: 0.86, y: 86, s: 'vapour', size: 11, color: 'r' }],
          label: 'Boiling point against composition for a mixture with positive deviation' }), cap: R`A mixture with a large positive deviation has a maximum in its vapour pressure, and therefore a minimum in its boiling point. At that composition (the azeotrope) the vapour has the same composition as the liquid, so distillation cannot separate them further. Ethanol and water form such an azeotrope at 95.6 % ethanol, boiling at 351.3 K.` },
      { ex: { q: R`Why cannot pure (absolute) ethanol be obtained by fractional distillation of a dilute ethanol–water mixture?`,
        steps: [R`Ethanol–water shows positive deviation and forms a minimum-boiling azeotrope at 95.6 % ethanol by mass.`, R`Distilling any weaker mixture drives the vapour towards the azeotrope, which comes over at the top of the column. Once the azeotrope is reached, its vapour has the same composition as its liquid, so no further enrichment is possible. Water must be removed chemically (for example with quicklime) or by adding a third component.`],
        ans: R`distillation stops at the 95.6 % azeotrope` } }
    ] },

    { h: R`Colligative properties: relative lowering of vapour pressure`, t: [3], blocks: [
      R`<b>Colligative properties</b> depend only on the number of solute particles in a given amount of solvent, not on their nature. There are four: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point, and osmotic pressure.`,
      { derive: R`Relative lowering of vapour pressure`, steps: [
        R`For a non-volatile solute (2) in solvent (1): \(p_1 = x_1p_1^\circ = (1 - x_2)p_1^\circ\).`,
        R`\[\frac{p_1^\circ - p_1}{p_1^\circ} = x_2 = \frac{n_2}{n_1 + n_2}\approx\frac{n_2}{n_1}\ \text{(dilute)}\]`,
        R`So \(\dfrac{\Delta p}{p^\circ} = \dfrac{w_2M_1}{M_2w_1}\), which gives the molar mass \(M_2\) of the solute.`
      ] },
      { ex: { q: R`The vapour pressure of water is 23.8 mm Hg at 25 °C. Find the vapour pressure of a solution of 18 g glucose in 180 g water.`,
        steps: [R`x(glucose) = 0.1/10.1 ≈ 0.0099.`, R`p = 23.8(1 − 0.0099).`], ans: R`≈ 23.56 mm Hg` } },
      { ex: { q: R`10 g of a non-volatile solute in 90 g of water lowers the vapour pressure from 17.50 to 17.31 mm Hg. Find the molar mass of the solute.`,
        steps: [R`\(M_2 = \dfrac{w_2M_1p^\circ}{w_1\Delta p} = \dfrac{10\times18\times17.50}{90\times0.19}\).`], ans: R`≈ 184 g/mol (close to glucose, 180)` } },
      { check: { q: R`Does relative lowering of vapour pressure depend on the temperature?`, ans: R`No: it equals the mole fraction of the solute.` } }
    ] },

    { h: R`Elevation of boiling point and depression of freezing point`, t: [3], blocks: [
      R`A liquid boils when its vapour pressure equals the external pressure. A solution has a lower vapour pressure, so it must be heated more: its boiling point is <b>raised</b>. It freezes at a <b>lower</b> temperature, since its vapour pressure meets that of the pure solid at a lower temperature.`,
      { fig: figBPFP, cap: R`The solution's vapour-pressure curve lies below the pure solvent's: it reaches 1 atm at a higher temperature (\(T_b' > T_b\)) and meets the solid's curve at a lower temperature (\(T_f' < T_f\)).` },
      R`For dilute solutions: \[\Delta T_b = K_b\,m,\qquad\Delta T_f = K_f\,m\] where m is the molality, and \(K_b\), \(K_f\) are the <b>ebullioscopic</b> and <b>cryoscopic</b> constants (molal elevation and depression constants), properties of the solvent: water \(K_b\) = 0.52, \(K_f\) = 1.86 K kg mol⁻¹; benzene 2.53 and 5.12.`,
      { derive: R`Why ΔT_b is proportional to molality`, steps: [R`Near the boiling point, the vapour-pressure curves of the solvent and the solution are almost parallel straight lines, so the extra temperature needed, ΔT_b, is proportional to the vapour-pressure gap Δp.`, R`By Raoult's law \(\Delta p = x_2p^\circ\), and for a dilute solution \(x_2 \approx \dfrac{n_2}{n_1} = \dfrac{M_1}{1000}\,m\).`, R`So \(\Delta T_b \propto m\); the constant of proportionality is K_b. The same reasoning gives \(\Delta T_f = K_fm\).`] },
      { ex: { q: R`Find the boiling point of a 0.1 m urea solution and the freezing point of a 0.1 m NaCl solution (complete dissociation).`,
        steps: [R`Urea: ΔT_b = 0.52 × 0.1 = 0.052 K.`, R`NaCl gives 2 ions: ΔT_f = 2 × 1.86 × 0.1 = 0.372 K.`], ans: R`373.202 K (100.052 °C); −0.372 °C` } },
      { adv: R`\(K_b = \dfrac{RT_b^2M_1}{1000\,\Delta_{vap}H}\) (with M₁ in g/mol and ΔH in J/mol): for water, 8.314 × 373² × 18/(1000 × 40 700) ≈ 0.51 K kg mol⁻¹.` },
      { ex: { q: R`What mass of ethylene glycol (M = 62) must be added to 1 kg of water so that it does not freeze above −5 °C?`,
        steps: [R`ΔT_f = 5 = 1.86 × m, so m = 2.69 mol/kg.`, R`2.69 × 62 g.`], ans: R`≈ 167 g` } },
      R`Why use molality and not mole fraction here? For dilute solutions both are proportional to the number of solute particles, but molality is easy to make up by weighing and does not change with temperature, which matters when the solution is heated or cooled through its boiling or freezing point.`,
      R`Spreading salt on icy roads works the same way: the salt dissolves in the thin film of water on the ice, and the resulting brine freezes well below 0 °C, so the ice melts. Each NaCl unit gives two ions, which doubles the effect.`,
      { check: { q: R`Why is ethylene glycol added to car radiators in cold countries?`, ans: R`It depresses the freezing point of water (antifreeze).` } },
      { derive: R`The ebullioscopic constant from thermodynamics`, steps: [R`Combining Raoult's law with the Clausius–Clapeyron equation for the solvent gives, for a dilute solution, \(\Delta T_b = \dfrac{RT_b^2}{\Delta_{vap}H}\,x_{solute}\).`, R`For a dilute solution \(x_{solute} \approx m M_1\), where \(M_1\) is the molar mass of the solvent in kg/mol and m is the molality.`, R`So \(K_b = \dfrac{RT_b^2M_1}{\Delta_{vap}H}\). In the same way \(K_f = \dfrac{RT_f^2M_1}{\Delta_{fus}H}\). Both constants depend only on the solvent, never on the solute.`] },
      { ex: { q: R`Calculate \(K_b\) for water. (\(T_b\) = 373 K, \(\Delta_{vap}H\) = 40.66 kJ/mol, M = 0.018 kg/mol)`,
        steps: [R`\(K_b = \dfrac{8.314 \times 373^2 \times 0.018}{40\,660}\).`, R`\(= \dfrac{8.314 \times 139\,129 \times 0.018}{40\,660} = \dfrac{20\,821}{40\,660} = 0.512\) K kg mol⁻¹, the tabulated value.`],
        ans: R`0.512 K kg mol⁻¹` } }
    ] },

    { h: R`Osmosis and osmotic pressure`, t: [3], blocks: [
      R`<b>Osmosis:</b> when a solution and pure solvent are separated by a <b>semipermeable membrane</b> (which lets solvent but not solute pass), solvent flows into the solution. The extra pressure that must be applied to the solution to stop this flow is the <b>osmotic pressure</b> π.`,
      { fig: figOsmosis, cap: R`Solvent passes through the membrane into the solution, raising its level by h; applying a pressure π on the solution stops the flow.` },
      R`\[\pi = CRT = \frac{n_2}{V}RT\] (van 't Hoff equation; C in mol/L, R = 0.0821 L atm K⁻¹ mol⁻¹). Osmotic pressure is large even for dilute solutions, so it is the best method for finding the molar masses of proteins and polymers.`,
      { points: [R`<b>Isotonic</b> solutions have equal osmotic pressures (0.9% saline is isotonic with blood).`, R`A cell in a <b>hypertonic</b> solution (more concentrated) shrinks; in a <b>hypotonic</b> solution it swells and may burst.`, R`<b>Reverse osmosis:</b> applying a pressure greater than π drives solvent out of the solution, used to desalinate sea water.`] },
      { ex: { q: R`Find the osmotic pressure of a 0.1 M glucose solution at 300 K.`,
        steps: [R`π = 0.1 × 0.0821 × 300.`], ans: R`≈ 2.46 atm` } },
      { ex: { q: R`A 5% (w/v) glucose solution is isotonic with a urea solution. Find the concentration of urea (M = 60) in g/L.`,
        steps: [R`Glucose: 50 g/L ÷ 180 = 0.278 M. Isotonic means equal π, so equal molarity (both non-electrolytes).`, R`Urea: 0.278 × 60 g/L.`], ans: R`≈ 16.7 g/L (1.67%)` } },
      R`Osmosis keeps living things working: water moves into plant roots from the soil, plant cells stay firm (turgid), and kidneys use it to concentrate urine. Salting meat and pickling vegetables in brine preserve them because water is drawn out of the microbes, which then cannot grow.`,
      { tip: R`In π = iCRT use R = 0.0821 L atm K⁻¹ mol⁻¹ with C in mol/L to get atm, or R = 8.314 with C in mol/m³ to get pascals.` },
      { check: { q: R`Why do raisins swell when placed in water?`, ans: R`Water moves by osmosis into the more concentrated solution inside the raisin.` } },
      { derive: R`Osmotic pressure: π = CRT`, steps: [R`At osmotic equilibrium the solvent in the solution, pushed by the extra pressure π, has the same tendency to escape as the pure solvent across the membrane.`, R`Raising the pressure on a liquid by π raises its escaping tendency by an amount proportional to \(\pi\bar V_A\) (\(\bar V_A\) = molar volume of solvent). The solute lowers it by an amount proportional to \(RT x_B\) for a dilute solution. Equating: \(\pi\bar V_A = RTx_B\).`, R`For a dilute solution \(x_B \approx n_B/n_A\) and \(n_A\bar V_A \approx V\), the volume of solution. So \(\pi = \dfrac{n_BRT}{V} = CRT\): the same form as the ideal gas law, as van 't Hoff noticed. With dissociation or association, \(\pi = iCRT\).`] },
      { ex: { q: R`Sea water is roughly 0.60 M NaCl. Find the minimum pressure needed to purify it by reverse osmosis at 300 K.`,
        steps: [R`NaCl gives two ions: i = 2.`, R`\(\pi = iCRT = 2 \times 0.60 \times 0.0821 \times 300 = 29.6\) atm. Any pressure above this forces water out of the sea water through the membrane.`],
        ans: R`about 30 atm` } }
    ] },

    { h: R`Molecular mass from colligative properties`, t: [4], blocks: [
      R`Each colligative property gives the molar mass of a non-volatile solute of mass \(w_2\) in solvent mass \(w_1\):`,
      { table: { head: [R`Property`, R`Molar mass`], rows: [
        [R`Relative lowering of VP`, R`\(M_2 = \dfrac{w_2M_1p^\circ}{w_1\Delta p}\)`], [R`Elevation of b.p.`, R`\(M_2 = \dfrac{1000\,K_bw_2}{\Delta T_bw_1}\) (w in g)`], [R`Depression of f.p.`, R`\(M_2 = \dfrac{1000\,K_fw_2}{\Delta T_fw_1}\)`], [R`Osmotic pressure`, R`\(M_2 = \dfrac{w_2RT}{\pi V}\)`]] } },
      { ex: { q: R`1 g of a protein in 100 mL of solution has an osmotic pressure of 0.0025 atm at 300 K. Find its molar mass.`,
        steps: [R`\(M = \dfrac{wRT}{\pi V} = \dfrac{1\times0.0821\times300}{0.0025\times0.1}\).`], ans: R`≈ 98 500 g/mol` } },
      { ex: { q: R`1.00 g of a non-electrolyte dissolved in 50 g of benzene lowers its freezing point by 0.40 K (K_f = 5.12 K kg mol⁻¹). Find its molar mass.`,
        steps: [R`\(M_2 = \dfrac{1000\,K_fw_2}{\Delta T_fw_1} = \dfrac{1000\times5.12\times1.00}{0.40\times50}\).`], ans: R`256 g/mol` } },
      { check: { q: R`Why is osmotic pressure preferred for finding the molar mass of polymers?`, ans: R`It gives measurable values even at the tiny molar concentrations of large molecules, at room temperature (no heating that could damage them).` } },
      { derive: R`Molar mass from the freezing-point depression`, steps: [R`Dissolve \(w_2\) g of solute of molar mass \(M_2\) in \(w_1\) g of solvent. The molality is \(m = \dfrac{w_2/M_2}{w_1/1000} = \dfrac{1000\,w_2}{M_2w_1}\).`, R`For a non-electrolyte, \(\Delta T_f = K_f m = \dfrac{1000\,K_fw_2}{M_2w_1}\).`, R`Rearranging: \(M_2 = \dfrac{1000\,K_fw_2}{\Delta T_f\,w_1}\). The same form holds with \(K_b\) and \(\Delta T_b\). If the solute dissociates or associates, the result is the "observed" molar mass, \(M_{normal}/i\).`] }
    ] },

    { h: R`Abnormal molar mass and the van 't Hoff factor`, t: [5], blocks: [
      R`Electrolytes dissociate in water (NaCl → Na⁺ + Cl⁻), producing more particles, so colligative properties are larger than expected and the calculated molar mass is too small. Some solutes associate (ethanoic acid forms dimers in benzene), giving fewer particles and too large a molar mass. Such values are <b>abnormal molar masses</b>.`,
      R`The <b>van 't Hoff factor</b> \[i = \frac{\text{observed colligative property}}{\text{calculated colligative property}} = \frac{\text{normal molar mass}}{\text{abnormal molar mass}}\] is included in all formulas: \(\Delta T_b = iK_bm\), \(\Delta T_f = iK_fm\), \(\pi = iCRT\), \(\Delta p/p^\circ = i\,x_2\).`,
      { points: [R`<b>Dissociation</b> into n particles with degree α: \(i = 1 + (n - 1)\alpha\). For complete dissociation, NaCl i = 2, K₂SO₄ i = 3.`, R`<b>Association</b> of n molecules into one: \(i = 1 - \alpha\left(1 - \dfrac1n\right)\). Ethanoic acid dimerising completely in benzene: i = ½.`] },
      { ex: { q: R`A 0.1 m solution of a weak acid HA freezes at −0.2046 °C (K_f = 1.86). Find its degree of dissociation.`,
        steps: [R`\(i = \dfrac{0.2046}{1.86\times0.1} = 1.1\).`, R`HA → H⁺ + A⁻ (n = 2): 1.1 = 1 + α.`], ans: R`α = 0.1 (10%)` } },
      { ex: { q: R`K₂SO₄ is 80% dissociated. Find i.`,
        steps: [R`n = 3: i = 1 + 2(0.8).`], ans: R`2.6` } },
      { fig: figVant, cap: R`At the same molality, the depression of freezing point is multiplied by i: 0.1 m glucose lowers the freezing point by 0.186 K, NaCl (i = 2) by 0.372 K and CaCl₂ (i = 3) by about 0.56 K.` },
      { ex: { q: R`Benzoic acid is 80% dimerised in benzene. Find i and say whether its observed molar mass is higher or lower than 122.`,
        steps: [R`Association with n = 2: \(i = 1 - \alpha\left(1 - \frac12\right) = 1 - 0.4\).`, R`i < 1 means fewer particles, so the colligative effect is smaller and the calculated molar mass larger: 122/0.6.`], ans: R`i = 0.6; observed M ≈ 203 (higher)` } },
      { check: { q: R`Which 0.1 m solution has the lowest freezing point: glucose, NaCl, CaCl₂ or AlCl₃?`, ans: R`AlCl₃ (i = 4, the most particles).` } },
      { derive: R`The van 't Hoff factor for dissociation and association`, steps: [R`<b>Dissociation:</b> a solute giving n ions, with degree of dissociation α. Start with 1 mol: \((1 - \alpha)\) mol undissociated + nα mol of ions. Total particles: \(1 + (n - 1)\alpha\), so \(i = 1 + (n - 1)\alpha\) and \(\alpha = \dfrac{i - 1}{n - 1}\).`, R`<b>Association:</b> n molecules join into one, with degree of association α. Particles: \((1 - \alpha) + \alpha/n\), so \(i = 1 - \alpha\left(1 - \dfrac{1}{n}\right)\).`, R`Colligative properties count particles, so they are multiplied by i, and the observed molar mass is \(M_{normal}/i\): too low for dissociation, too high for association.`] },
      { ex: { q: R`Find i for a solution of K₄[Fe(CN)₆] that is 50 % dissociated, and for acetic acid that is 90 % dimerised in benzene.`,
        steps: [R`K₄[Fe(CN)₆] → 4K⁺ + [Fe(CN)₆]⁴⁻ gives n = 5 ions: \(i = 1 + 4 \times 0.5 = 3.0\).`, R`Dimerisation (n = 2): \(i = 1 - 0.9 \times \tfrac{1}{2} = 0.55\).`],
        ans: R`3.0 and 0.55` } }
    ] }
  ],
  summary: [
    R`Concentration: mass %, volume %, ppm, mole fraction, molarity (T-dependent), molality (T-independent).`,
    R`Solids: like dissolves like; solubility vs T depends on ΔH_sol. Gases: Henry's law p = K_Hx; less soluble when hot.`,
    R`Raoult: pᵢ = xᵢpᵢ°; ideal solutions ΔH_mix = ΔV_mix = 0.`,
    R`Positive deviation (weaker A–B; ΔH > 0; min-boiling azeotrope) vs negative (stronger A–B; ΔH < 0; max-boiling azeotrope).`,
    R`Colligative: Δp/p° = x₂; ΔT_b = K_bm; ΔT_f = K_fm; π = CRT (water K_b 0.52, K_f 1.86).`,
    R`Molar mass from each property; osmotic pressure best for polymers. Isotonic, hypertonic, hypotonic; reverse osmosis.`,
    R`van 't Hoff factor i: dissociation i = 1 + (n − 1)α; association i = 1 − α(1 − 1/n); multiply all colligative formulas by i.`,
    R`Molarity of a stock acid = (10 × % × density)/M; Henry: x = p/K_H; isotonic non-electrolytes have equal molarity.`
  ],
  refs: [
    { t: R`OpenStax Chemistry 2e, §11.3 Solubility`, url: 'https://openstax.org/books/chemistry-2e/pages/11-3-solubility' },
    { t: R`OpenStax Chemistry 2e, §11.4 Colligative Properties`, url: 'https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties' },
    { t: R`Wikipedia: Raoult's law`, url: 'https://en.wikipedia.org/wiki/Raoult%27s_law' },
    { t: R`Wikipedia: Azeotrope`, url: 'https://en.wikipedia.org/wiki/Azeotrope' },
    { t: R`Wikipedia: Van 't Hoff factor`, url: 'https://en.wikipedia.org/wiki/Van_%27t_Hoff_factor' }
  ]
});
})();
