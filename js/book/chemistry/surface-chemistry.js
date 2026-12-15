// Book chapter: Surface Chemistry. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D, PI = Math.PI;

// ---------- figures ----------
var figAdsT = D.row([
  [D.plot({ w: 220, h: 170, x: [0, 10], y: [0, 1.1], xlabel: 'T', ylabel: 'x/m', xticks: [], yticks: [], fns: [{ f: function (t) { return Math.exp(-0.35 * t); }, color: 'b' }], label: 'physisorption against temperature' }), 'physisorption falls as T rises'],
  [D.plot({ w: 220, h: 170, x: [0, 10], y: [0, 1.1], xlabel: 'T', ylabel: 'x/m', xticks: [], yticks: [], fns: [{ f: function (t) { return Math.exp(-Math.pow((t - 4.5) / 2.2, 2)); }, color: 'r' }], label: 'chemisorption against temperature' }), 'chemisorption first rises (needs Eₐ)']
]);

var figFreund = D.row([
  [D.plot({ w: 230, h: 180, x: [0, 10], y: [0, 7], xlabel: 'p', ylabel: 'x/m', xticks: [], yticks: [], fns: [{ f: function (p) { return 2 * Math.sqrt(p); }, color: 'c', label: '1/n < 1', lx: 3.2, ly: 2.6, math: false }], texts: [{ x: 8.8, y: 6.4, s: 'saturation', size: 10, color: 'm', anchor: 'end' }], label: 'Freundlich isotherm' }), 'x/m against p'],
  [D.plot({ w: 230, h: 180, x: [0, 2], y: [0, 1.6], xlabel: 'log p', ylabel: 'log(x/m)', xticks: [], yticks: [[0.3, 'log k']], fns: [{ f: function (x) { return 0.3 + 0.5 * x; }, color: 'c', label: 'slope = 1/n', lx: 1.0, ly: 0.6, math: false }], label: 'log form of Freundlich isotherm' }), 'log(x/m) against log p: straight line']
]);

var figScale = D.svg(440, 110, [
  D.rect(20, 40, 110, 30, { color: 'b', fill: 'soft', w: 1.4 }), D.text(75, 55, 'true solution', { size: 11, math: false, bold: true }),
  D.rect(130, 40, 170, 30, { color: 'o', fill: 'soft', w: 1.4 }), D.text(215, 55, 'colloid', { size: 11, math: false, bold: true }),
  D.rect(300, 40, 120, 30, { color: 'r', fill: 'soft', w: 1.4 }), D.text(360, 55, 'suspension', { size: 11, math: false, bold: true }),
  D.text(130, 86, '1 nm', { size: 11, math: false }), D.text(300, 86, '1000 nm', { size: 11, math: false }),
  D.text(75, 25, 'ions, small molecules', { size: 10, math: false, color: 'm' }), D.text(215, 25, 'starch, proteins, gold sol, milk', { size: 10, math: false, color: 'm' }), D.text(360, 25, 'sand in water', { size: 10, math: false, color: 'm' }),
  D.text(215, 102, 'particle size →', { size: 10, math: false, color: 'm' })
], 'Particle size: true solutions, colloids and suspensions');

var figTyndall = D.svg(420, 160, [
  D.rect(10, 70, 40, 20, { color: 'o', fill: 'soft', w: 1.4 }), D.text(30, 104, 'light', { size: 10, math: false }),
  D.path('M110 40 L110 130 L190 130 L190 40', { color: 'k', w: 1.8 }), D.rect(112, 60, 76, 68, { color: 'b', fill: 'soft', w: 0.01 }), D.text(150, 148, 'true solution', { size: 11, math: false }),
  D.path('M250 40 L250 130 L330 130 L330 40', { color: 'k', w: 1.8 }), D.rect(252, 60, 76, 68, { color: 'o', fill: 'soft', w: 0.01 }), D.text(290, 148, 'colloid', { size: 11, math: false }),
  D.line(50, 80, 400, 80, { color: 'o', w: 1, dash: '3 5' }), '<rect x="252" y="76" width="76" height="8" fill="#f5c542" opacity="0.8"/>',
  D.text(290, 30, 'path of light visible', { size: 10, math: false, color: 'o' }), D.text(150, 30, 'beam not seen', { size: 10, math: false, color: 'b' }),
  D.circle(375, 40, 10, { color: 'k', w: 1.2 }), D.arrow(372, 50, 300, 78, { color: 'm', w: 1, head: 5 }), D.text(395, 30, 'eye at 90°', { size: 10, math: false, anchor: 'start' })
], 'Tyndall effect');

var figMicelle = (function () {
  var p = [], cx = 110, cy = 100, n = 14;
  for (var k = 0; k < n; k++) { var a = 2 * PI * k / n, x1 = cx + 62 * Math.cos(a), y1 = cy + 62 * Math.sin(a), x2 = cx + 18 * Math.cos(a), y2 = cy + 18 * Math.sin(a);
    p.push(D.path('M' + x1 + ' ' + y1 + ' Q ' + ((x1 + x2) / 2 + 6 * Math.sin(a)) + ' ' + ((y1 + y2) / 2 - 6 * Math.cos(a)) + ' ' + x2 + ' ' + y2, { color: 'o', w: 1.6 }), D.circle(x1, y1, 7, { color: 'b', fill: 'soft', w: 1.4 }), D.text(x1, y1 + 0.5, '−', { size: 10, color: 'b', bold: true, raw: true })); }
  p.push(D.text(cx, cy, 'oil / grease', { size: 10, math: false, color: 'o' }), D.text(250, 60, 'polar head (COO⁻)', { size: 11, math: false, color: 'b', anchor: 'start' }), D.text(250, 80, 'faces water', { size: 11, math: false, color: 'b', anchor: 'start' }),
    D.text(250, 120, 'hydrocarbon tail', { size: 11, math: false, color: 'o', anchor: 'start' }), D.text(250, 140, 'points inwards', { size: 11, math: false, color: 'o', anchor: 'start' }));
  return D.svg(400, 200, p, 'A soap micelle');
})();

var figElectro = D.svg(320, 210, (function () {
  var out = [];
  out.push(D.path('M90,40 L90,160 Q90,190 120,190 L200,190 Q230,190 230,160 L230,40', { color: 'm', w: 2 }));
  out.push(D.path('M120,40 L120,155 Q120,165 130,165 L190,165 Q200,165 200,155 L200,40', { color: 'm', w: 2 }));
  out.push(D.rect(92, 90, 26, 70, { color: 'o', fill: 'soft', w: 0.6 }), D.rect(202, 90, 26, 70, { color: 'o', fill: 'soft', w: 0.6 }), D.rect(118, 163, 84, 25, { color: 'o', fill: 'soft', w: 0.6 }));
  out.push(D.line(105, 20, 105, 70, { color: 'k', w: 3 }), D.line(215, 20, 215, 70, { color: 'k', w: 3 }));
  out.push(D.text(105, 12, '+ anode', { size: 11, color: 'r', bold: true }), D.text(215, 12, '− cathode', { size: 11, color: 'b', bold: true }));
  [[106, 150], [180, 176], [208, 96], [220, 104], [212, 116], [222, 126], [208, 134], [218, 144], [210, 154]].forEach(function (p) { out.push(D.circle(p[0], p[1], 4, { color: 'r', fill: 'soft', w: 1 })); });
  out.push(D.arrow(240, 140, 240, 100, { color: 'r', w: 1.6, head: 6 }), D.text(250, 120, 'Fe(OH)₃ particles (+)', { size: 10, color: 'r', anchor: 'start' }), D.text(250, 134, 'gather at the cathode', { size: 10, color: 'r', anchor: 'start' }));
  return out;
})(), 'Electrophoresis of a positive sol in a U-tube');

// ---------- chapter text ----------
JEE.book('chemistry', 'surface-chemistry', {
  intro: [
    R`Much important chemistry happens at surfaces: gas masks trap poisons on charcoal, catalytic converters clean car exhaust on metal surfaces, and soap lifts grease from cloth. <b>Surface chemistry</b> studies what happens at the boundary between phases.`,
    R`This chapter covers adsorption (physisorption and chemisorption, the factors affecting it, and the Freundlich isotherm), colloids and their classification, preparation and purification, their special properties (Tyndall effect, Brownian movement, charge and coagulation), and emulsions, surfactants and micelles. (Catalysis is treated in the Chemical Kinetics chapter.)`
  ],
  sections: [
    { h: R`Adsorption`, t: [0], blocks: [
      R`<b>Adsorption</b> is the accumulation of molecules of a substance at the surface of another, rather than in its bulk. The substance adsorbed is the <b>adsorbate</b> and the surface material is the <b>adsorbent</b> (charcoal, silica gel, alumina, finely divided metals). Removing adsorbed molecules is <b>desorption</b>.`,
      R`<b>Absorption</b> is different: the substance spreads uniformly through the bulk (water absorbed by a sponge, ammonia by water). When both happen together, it is called <b>sorption</b>. Silica gel adsorbs water vapour; anhydrous CaCl₂ absorbs it.`,
      R`Surface particles have unbalanced attractive forces, so adsorption lowers the surface energy: it is always <b>exothermic</b> (ΔH < 0). Although the entropy of the adsorbate decreases (ΔS < 0), ΔG = ΔH − TΔS is negative while ΔH outweighs TΔS; as adsorption continues, ΔH becomes less negative until ΔG = 0 and equilibrium is reached.`,
      { ex: { q: R`Classify each as adsorption, absorption or sorption: (a) silica gel taking up water vapour (b) anhydrous CaCl₂ taking up water (c) a chalk stick dipped in ink (d) dye picked up by cotton.`,
        steps: [R`Adsorption stays on the surface; absorption spreads through the bulk.`, R`In (c) the colour stays on the surface while the liquid soaks in.`], ans: R`(a) adsorption (b) absorption (c) both: adsorption of the dye and absorption of the solvent (d) sorption` } },
      { check: { q: R`Is adsorption exothermic or endothermic?`, ans: R`Always exothermic.` } },
      { fig: D.svg(440, 175, (function () {
        var o = [D.text(110, 16, 'adsorption', { size: 12, math: false, bold: true, color: 'b' }), D.text(330, 16, 'absorption', { size: 12, math: false, bold: true, color: 'o' }),
          D.rect(30, 62, 160, 88, { color: 'k', fill: 'soft', w: 1.4 }), D.rect(250, 62, 160, 88, { color: 'k', fill: 'soft', w: 1.4, r: 10 }),
          D.text(110, 110, 'solid (adsorbent)', { size: 10, math: false, color: 'm' }), D.text(330, 112, 'sponge-like bulk', { size: 10, math: false, color: 'm' }),
          D.text(110, 168, 'molecules stay on the surface', { size: 10, math: false }), D.text(330, 168, 'molecules spread through the bulk', { size: 10, math: false })];
        for (var x = 40; x <= 182; x += 13) o.push(D.dot(x, 56, { r: 4, color: 'b' }));
        [[60, 34], [118, 28], [160, 38]].forEach(function (p) { o.push(D.dot(p[0], p[1], { r: 4, color: 'b' })); });
        [[265, 75], [300, 90], [340, 72], [385, 85], [275, 132], [320, 128], [360, 138], [395, 120], [290, 100], [372, 100], [312, 140], [262, 110], [350, 92], [398, 140]].forEach(function (p) { o.push(D.dot(p[0], p[1], { r: 4, color: 'o' })); });
        return o;
      })(), 'Adsorption compared with absorption'),
        cap: R`In adsorption the molecules (the adsorbate) gather only on the surface of the solid; in absorption they enter and spread uniformly through the whole material, as water soaks into a sponge. Silica gel adsorbs water vapour, while anhydrous CaCl₂ absorbs it.` },
      R`Adsorption is called <b>sorption</b> when both processes happen together, as when a chalk stick is dipped in ink: the colouring matter stays near the surface (adsorption) while the water soaks right through (absorption). The reverse process, removing an adsorbed substance from the surface, is called <b>desorption</b>, and it is usually brought about by heating or by lowering the pressure.`
    ] },

    { h: R`Physisorption and chemisorption`, t: [0], blocks: [
      { table: { head: [R`Physisorption`, R`Chemisorption`], rows: [
        [R`van der Waals forces`, R`chemical bonds (activated adsorption)`], [R`low enthalpy, 20–40 kJ/mol`, R`high enthalpy, 80–240 kJ/mol`], [R`not specific`, R`highly specific`], [R`reversible`, R`usually irreversible`],
        [R`multimolecular layers`, R`a single (unimolecular) layer`], [R`decreases with rise in temperature`, R`first increases (needs activation energy), then decreases`], [R`easily liquefiable gases (higher T_c) adsorb more`, R`depends on chemical reactivity`]] } },
      { fig: figAdsT, cap: R`Physisorption decreases steadily with temperature; chemisorption first increases (activation energy is needed) and then decreases.` },
      { ex: { q: R`The enthalpies of adsorption of two gases on a metal are −25 kJ/mol and −180 kJ/mol. Which is physisorbed and which chemisorbed? Why does chemisorption first increase with temperature?`,
        steps: [R`Physisorption releases 20–40 kJ/mol; chemisorption 80–240 kJ/mol, like a chemical reaction.`, R`Forming a chemical bond with the surface needs activation energy, so raising the temperature at first speeds it up; at still higher temperatures desorption wins.`], ans: R`−25: physisorption; −180: chemisorption. It is an activated process` } },
      { check: { q: R`Which forms a single layer of adsorbed molecules?`, ans: R`Chemisorption.` } },
      { derive: R`Why adsorption is exothermic (ΔH < 0)`, steps: [
        R`When a gas is adsorbed, its molecules lose the freedom to move in three dimensions and are held on a two-dimensional surface. The disorder falls, so \(\Delta S < 0\).`,
        R`For any spontaneous process at constant T and p, \(\Delta G = \Delta H - T\Delta S < 0\).`,
        R`With \(\Delta S < 0\), the term \(-T\Delta S\) is positive. The only way \(\Delta G\) can still be negative is if \(\Delta H\) is negative and larger in size: \(|\Delta H| > T|\Delta S|\).`,
        R`So adsorption must be <b>exothermic</b>. As more molecules are adsorbed, \(\Delta H\) becomes less negative until \(\Delta H = T\Delta S\), \(\Delta G = 0\), and adsorption equilibrium is reached.`
      ], open: true },
      R`The same argument explains the effect of temperature. Because adsorption gives out heat, Le Chatelier's principle predicts that raising the temperature shifts the equilibrium towards desorption, so the amount physisorbed falls as T rises. Chemisorption first increases with temperature only because it has an activation energy, like any chemical reaction; once the activation barrier is overcome, it too falls at high temperature.`,
      { ex: { q: R`The enthalpy of adsorption of N₂ on charcoal is about −20 kJ mol⁻¹ and that of H₂ on nickel is about −400 kJ mol⁻¹. Classify each.`,
        steps: [R`Physisorption enthalpies are small, about 20–40 kJ mol⁻¹, similar to enthalpies of condensation.`, R`Chemisorption enthalpies are 80–240 kJ mol⁻¹ or more, similar to bond energies.`],
        ans: R`N₂ on charcoal: physisorption; H₂ on Ni: chemisorption` } }
    ] },

    { h: R`Factors affecting adsorption of gases on solids`, t: [1], blocks: [
      { points: [
        R`<b>Nature of the gas:</b> easily liquefiable gases (NH₃, SO₂, HCl, with high critical temperatures and stronger van der Waals forces) are adsorbed more than H₂, N₂, O₂.`,
        R`<b>Surface area:</b> finely divided and porous adsorbents (activated charcoal, silica gel) adsorb more.`,
        R`<b>Pressure:</b> adsorption increases with pressure, quickly at first and then levelling off as the surface saturates.`,
        R`<b>Temperature:</b> being exothermic, physisorption decreases with temperature (Le Chatelier).`,
        R`<b>Activation of the adsorbent:</b> heating charcoal in steam, or subdividing it, increases its surface and adsorbing power.`
      ] },
      { ex: { q: R`Arrange H₂ (T_c = 33 K), CH₄ (190 K), CO₂ (304 K) and SO₂ (430 K) in order of increasing adsorption on charcoal.`,
        steps: [R`The higher the critical temperature, the stronger the van der Waals forces and the more easily the gas is adsorbed.`], ans: R`H₂ < CH₄ < CO₂ < SO₂` } },
      { check: { q: R`Which is adsorbed more by charcoal: NH₃ or H₂?`, ans: R`NH₃ (higher critical temperature, more easily liquefied).` } },
      R`<b>Why easily liquefied gases are adsorbed more.</b> Physisorption is held by van der Waals forces, the same forces that hold a liquid together. A gas with a high critical temperature, such as NH₃ (406 K) or SO₂ (430 K), has strong intermolecular forces and so is adsorbed far more than H₂ (33 K) or N₂ (126 K). One gram of charcoal adsorbs roughly 180 mL of NH₃ but only about 5 mL of H₂ at room temperature.`,
      R`<b>Why surface area matters.</b> Adsorption occurs only at the surface, so a finely divided or porous adsorbent with a large surface area per gram adsorbs more. Activated charcoal has a surface area of several hundred square metres per gram, which is why it is used in gas masks and water filters. Activation (heating in steam) opens up the pores and enlarges the area further.`
    ] },

    { h: R`Freundlich adsorption isotherm`, t: [1], blocks: [
      R`An <b>adsorption isotherm</b> shows how the amount adsorbed per gram of adsorbent, x/m, varies with pressure at constant temperature. Freundlich (1909) gave the empirical relation \[\frac xm = k\,p^{1/n}\quad(n > 1)\] Taking logs: \(\log\dfrac xm = \log k + \dfrac1n\log p\): a straight line with slope 1/n and intercept log k.`,
      { fig: figFreund, cap: R`Freundlich isotherm: x/m rises with p and flattens at high pressure; its log plot is a straight line of slope 1/n.` },
      { points: [R`At low pressure, 1/n ≈ 1: x/m ∝ p.`, R`At high pressure, 1/n → 0: x/m is constant (saturation).`, R`The isotherm fails at high pressures; it applies to adsorption from solution too, using concentration C instead of p.`] },
      { ex: { q: R`A plot of log(x/m) against log p is a straight line with slope 0.5 and intercept 0.3. Find k, n and x/m at p = 4 atm.`,
        steps: [R`log k = 0.3, so k = 2; 1/n = 0.5, so n = 2.`, R`x/m = 2 × 4^{0.5}.`], ans: R`k = 2, n = 2, x/m = 4` } },
      { ex: { q: R`On a certain adsorbent, x/m = 2 at 1 atm and x/m = 4 at 16 atm. Find n in the Freundlich equation.`,
        steps: [R`\(\dfrac{4}{2} = \left(\dfrac{16}{1}\right)^{1/n}\), so \(2 = 16^{1/n} = 2^{4/n}\).`], ans: R`n = 4` } },
      { check: { q: R`What is the value of 1/n at very high pressure?`, ans: R`Close to 0 (x/m becomes independent of pressure).` } },
      { derive: R`Log form of the Freundlich isotherm`, steps: [
        R`Freundlich found experimentally that \(\dfrac{x}{m} = kP^{1/n}\), where x is the mass of gas adsorbed on mass m of adsorbent at pressure P, and k and n (n ≥ 1) are constants for a given gas, adsorbent and temperature.`,
        R`Take logarithms of both sides: \[\log\frac{x}{m} = \log k + \frac{1}{n}\log P.\]`,
        R`This has the form y = c + mx. A plot of \(\log\dfrac xm\) against \(\log P\) is a straight line with <b>slope 1/n</b> and <b>intercept log k</b>.`,
        R`<b>Limits:</b> at low pressure, 1/n ≈ 1 and \(\dfrac xm \propto P\). At high pressure, 1/n → 0 and \(\dfrac xm\) becomes constant: the surface is saturated. Between these, 0 < 1/n < 1.`
      ], open: true },
      { ex: { q: R`For the adsorption of a gas on charcoal, a plot of log(x/m) against log P gives a straight line of slope 0.5 and intercept 0.30. Find k and n, and x/m at P = 4 atm.`,
        steps: [R`Slope = 1/n = 0.5, so n = 2.`, R`log k = 0.30, so k = 2.0.`, R`\(\dfrac xm = 2 \times 4^{0.5} = 4\).`],
        ans: R`n = 2, k = 2, x/m = 4 (in the units of k)` } },
      { fig: D.plot({ w: 400, h: 220, x: [0, 10.5], y: [0, 1.3], xlabel: 'P', ylabel: 'x/m', mathLabels: false, xticks: [], yticks: [],
        fns: [{ f: function (p) { return p / (1 + p); }, from: 0, to: 10.4, color: 'b', w: 2.2 }, { f: function (p) { return 0.36 * Math.pow(p, 0.45); }, from: 0, to: 10.4, color: 'o', w: 2, dash: '6 4' }],
        segs: [{ x1: 0, y1: 1, x2: 10.4, y2: 1, color: 'm', w: 1, dash: '3 4' }],
        texts: [{ x: 0.5, y: 1.05, s: 'monolayer complete', size: 10, color: 'm', anchor: 'start' }, { x: 3.0, y: 0.62, s: 'Langmuir', size: 10.5, color: 'b', anchor: 'start' }, { x: 8.2, y: 1.18, s: 'Freundlich', size: 10.5, color: 'o', anchor: 'end' }],
        label: 'Langmuir and Freundlich isotherms compared' }),
        cap: R`The Langmuir isotherm levels off at a fixed limit when the surface is covered by one layer of molecules. The Freundlich expression keeps rising slowly, so it fails at high pressure, which is one reason Langmuir's model was an improvement.` },
      { adv: R`<b>Langmuir isotherm.</b> Langmuir assumed the surface has a fixed number of identical sites, each holding one molecule, so that adsorption stops at one layer. If θ is the fraction of sites covered, the rate of adsorption is \(k_aP(1 - \theta)\) and the rate of desorption is \(k_d\theta\). At equilibrium they are equal, giving \[\theta = \frac{KP}{1 + KP}, \quad K = \frac{k_a}{k_d}.\] At low P, θ ≈ KP (linear); at high P, θ → 1 (saturation). Both limits of Freundlich's curve are explained.` }
    ] },

    { h: R`Applications of adsorption`, t: [1], blocks: [
      { points: [
        R`Gas masks (activated charcoal adsorbs poisonous gases); high vacuum (charcoal in Dewar flasks).`,
        R`Removing colour from cane sugar solutions (animal charcoal) and humidity control (silica gel).`,
        R`Heterogeneous catalysis (Fe in the Haber process, Ni in hydrogenation).`,
        R`Separating inert gases (adsorbed to different extents on coconut charcoal), and chromatography.`,
        R`Froth flotation of sulphide ores (pine oil), adsorption indicators in precipitation titrations (eosin, fluorescein), and curing diseases (drugs adsorbed by germs).`
      ] },
      { check: { q: R`Why is activated charcoal used in gas masks?`, ans: R`Its huge porous surface adsorbs poisonous gases strongly while letting air pass.` } },
      R`Several applications follow directly from the theory. Gas masks contain activated charcoal, which preferentially adsorbs poisonous gases with high critical temperatures and lets air through. In <b>chromatography</b>, the components of a mixture are adsorbed to different extents on a stationary phase such as silica or alumina and so travel at different speeds. In <b>froth flotation</b> of sulphide ores, pine oil is adsorbed on the ore particles, which then stick to air bubbles and float, while the earthy gangue is wetted and sinks. Adsorption indicators such as eosin and fluorescein change colour at the end point of precipitation titrations because the dye is adsorbed on the charged surface of the precipitate.`,
      { ex: { q: R`Why is a vacuum maintained by cooling charcoal in liquid nitrogen in a sealed apparatus?`,
        steps: [R`Adsorption is exothermic, so it is greatest at low temperature.`, R`Cold charcoal adsorbs the last traces of gas left in the apparatus.`],
        ans: R`cold charcoal adsorbs the remaining gas, giving a high vacuum` } }
    ] },

    { h: R`True solutions, colloids and suspensions`, t: [2], blocks: [
      R`A <b>colloid</b> is a heterogeneous system in which one substance (the <b>dispersed phase</b>) is spread as very fine particles, 1 nm to 1000 nm in size, through another (the <b>dispersion medium</b>).`,
      { fig: figScale, cap: R`Colloids lie between true solutions (particles below 1 nm) and suspensions (above 1000 nm).` },
      { table: { head: [R`Property`, R`True solution`, R`Colloid`, R`Suspension`], rows: [
        [R`Nature`, R`homogeneous`, R`heterogeneous (appears homogeneous)`, R`heterogeneous`], [R`Passes through filter paper`, R`yes`, R`yes`, R`no`], [R`Passes through parchment (membrane)`, R`yes`, R`no`, R`no`],
        [R`Visibility of particles`, R`invisible`, R`seen only by scattered light (ultramicroscope)`, R`visible`], [R`Settles on standing`, R`no`, R`no (only in an ultracentrifuge)`, R`yes`], [R`Tyndall effect`, R`no`, R`yes`, R`yes`]] } },
      { ex: { q: R`Classify as true solution, colloid or suspension: (a) sugar in water (b) milk (c) muddy water (d) starch in hot water.`,
        steps: [R`Size decides: below 1 nm, 1–1000 nm, or above 1000 nm. Milk and starch show the Tyndall effect but do not settle; mud settles.`], ans: R`(a) true solution (b) colloid (c) suspension (d) colloid` } },
      { check: { q: R`Can colloidal particles be separated by filter paper?`, ans: R`No; they pass through it (but not through parchment or cellophane).` } },
      R`The size range explains the properties. A colloidal particle (1–1000 nm) is large enough to scatter light, which is why colloids show the Tyndall effect, but small enough that the random impacts of solvent molecules keep it suspended against gravity. It is also too large to pass through a parchment or cellophane membrane, so colloids can be separated from dissolved ions by dialysis, yet small enough to pass through ordinary filter paper.`
    ] },

    { h: R`Classification of colloids`, t: [2], blocks: [
      { h3: R`By physical state of the two phases` },
      { table: { head: [R`Dispersed phase`, R`Medium`, R`Type`, R`Examples`], rows: [
        [R`Solid`, R`liquid`, R`sol`, R`paints, cell fluids, gold sol`], [R`Liquid`, R`liquid`, R`emulsion`, R`milk, hair cream`], [R`Gas`, R`liquid`, R`foam`, R`froth, whipped cream, soap lather`], [R`Solid`, R`gas`, R`aerosol`, R`smoke, dust`],
        [R`Liquid`, R`gas`, R`aerosol`, R`fog, mist, cloud`], [R`Liquid`, R`solid`, R`gel`, R`cheese, butter, jellies`], [R`Solid`, R`solid`, R`solid sol`, R`coloured glass, gemstones`], [R`Gas`, R`solid`, R`solid foam`, R`pumice, foam rubber`]] } },
      { h3: R`By interaction with the medium` },
      { points: [R`<b>Lyophilic</b> ("solvent-loving") colloids: gum, gelatin, starch, rubber. Formed simply by mixing; stable; <b>reversible</b> (can be re-formed after evaporation); highly solvated.`, R`<b>Lyophobic</b> ("solvent-hating") colloids: metal sols, sulphides, hydroxides. Need special methods to prepare; unstable, coagulated easily by electrolytes; <b>irreversible</b>.`] },
      { h3: R`By type of particle` },
      { points: [R`<b>Multimolecular</b>: aggregates of many small molecules (gold sol, sulphur sol) held by van der Waals forces.`, R`<b>Macromolecular</b>: single large molecules of colloidal size (starch, proteins, cellulose, nylon); usually lyophilic.`, R`<b>Associated colloids</b> (micelles): substances like soaps that behave as normal electrolytes at low concentration but form aggregates above a certain concentration.`] },
      { ex: { q: R`Name the type of colloid: (a) butter (b) smoke (c) pumice (d) starch in water (e) soap solution above its CMC.`,
        steps: [R`Use the states of the dispersed phase and medium, and the nature of the particles.`], ans: R`(a) gel (b) aerosol (solid in gas) (c) solid foam (d) lyophilic, macromolecular sol (e) associated colloid (micelles)` } },
      { tip: R`A lyophobic sol cannot be made just by shaking the solid with water; it needs a chemical or electrical method, and it is easily coagulated by a pinch of electrolyte. A lyophilic sol forms on its own and survives electrolytes much better.` },
      { check: { q: R`What type of colloid is fog?`, ans: R`An aerosol (liquid dispersed in gas).` } }
    ] },

    { h: R`Preparation of colloids`, t: [3], blocks: [
      { points: [
        R`<b>Chemical methods</b> (double decomposition, oxidation, reduction, hydrolysis) produce insoluble substances as tiny particles: As₂O₃ + 3H₂S → As₂S₃ (sol) + 3H₂O; SO₂ + 2H₂S → 3S (sol) + 2H₂O; 2AuCl₃ + 3HCHO + 3H₂O → 2Au (sol) + 3HCOOH + 6HCl; FeCl₃ + 3H₂O (boiling) → Fe(OH)₃ (sol) + 3HCl.`,
        R`<b>Electrical disintegration (Bredig's arc method):</b> an electric arc between metal electrodes under water (ice-cooled) vaporises the metal, which condenses into colloidal particles: sols of Au, Ag, Pt.`,
        R`<b>Peptisation:</b> converting a freshly made precipitate into a colloid by shaking it with a small amount of an electrolyte (the peptising agent), whose ions are adsorbed and charge the particles so they repel apart: fresh Fe(OH)₃ with a little FeCl₃.`
      ] },
      { ex: { q: R`How is a sulphur sol made by oxidation, and a ferric hydroxide sol by hydrolysis?`,
        steps: [R`Bubble H₂S through a solution of SO₂ (or through bromine water): SO₂ + 2H₂S → 3S + 2H₂O.`, R`Add FeCl₃ solution drop by drop to boiling water: FeCl₃ + 3H₂O → Fe(OH)₃ + 3HCl.`], ans: R`Both make insoluble products as very fine particles` } },
      { check: { q: R`What is the role of the electrolyte in peptisation?`, ans: R`Its common ion is adsorbed on the precipitate particles, giving them the same charge so they repel and disperse.` } },
      R`<b>Bredig's arc method</b> is a dispersion method for metal sols such as gold, silver and platinum. An electric arc is struck between two electrodes of the metal under ice-cold water. The intense heat vaporises the metal, and the vapour condenses at once in the cold water into particles of colloidal size. A trace of KOH is often added to stabilise the sol.`,
      R`<b>Peptisation</b> converts a freshly made precipitate into a colloid by shaking it with a small amount of an electrolyte that has an ion in common with it. For example, freshly precipitated Fe(OH)₃ shaken with a little FeCl₃ adsorbs Fe³⁺ ions, becomes positively charged, and the particles repel each other and break up into a red-brown sol.`,
      { ex: { q: R`Name the method and write the reaction for preparing a sulphur sol from H₂S.`,
        steps: [R`This is a chemical (condensation) method: oxidation.`, R`Pass H₂S into a solution of SO₂ (or bubble it through bromine water or nitric acid).`],
        ans: R`oxidation: SO₂ + 2H₂S → 3S (sol) + 2H₂O` } }
    ] },

    { h: R`Purification of colloids`, t: [3], blocks: [
      R`Colloids usually contain excess electrolytes, which destabilise them. They are purified by:`,
      { points: [R`<b>Dialysis:</b> the sol is placed in a parchment or cellophane bag in running water; small ions and molecules diffuse out, colloidal particles stay behind.`, R`<b>Electrodialysis:</b> applying an electric field speeds up dialysis when the impurities are electrolytes.`, R`<b>Ultrafiltration:</b> filter papers impregnated with collodion (with very fine pores) hold back colloidal particles; ultracentrifugation can also settle them.`] },
      R`Our kidneys work like a dialysis unit; artificial kidney machines purify blood by dialysis.`,
      { check: { q: R`Which purification method uses an electric field?`, ans: R`Electrodialysis.` } },
      { fig: D.svg(440, 222, (function () {
        var o = [D.rect(40, 45, 340, 150, { color: 'b', fill: 'soft', w: 1.6 }), D.rect(150, 62, 120, 105, { color: 'p', w: 1.8, dash: '4 3', r: 14 }),
          D.text(210, 38, 'parchment or cellophane bag', { size: 10, math: false, color: 'p' }),
          D.arrow(4, 70, 40, 70, { color: 'b', w: 1.6, head: 6 }), D.text(6, 60, 'fresh water', { size: 9.5, math: false, color: 'b', anchor: 'start' }),
          D.arrow(380, 165, 430, 165, { color: 'g', w: 1.6, head: 6 }), D.text(436, 154, 'water + ions out', { size: 9.5, math: false, color: 'g', anchor: 'end' }),
          D.text(210, 214, 'colloid particles stay inside the bag', { size: 10, math: false, color: 'o' }), D.text(325, 85, 'ions diffuse out', { size: 10, math: false, color: 'g' })];
        [[178, 90], [215, 82], [245, 100], [170, 130], [205, 120], [240, 140], [190, 152], [228, 112]].forEach(function (p) { o.push(D.circle(p[0], p[1], 8, { color: 'o', fill: 'soft', w: 1.4 })); });
        [[160, 110], [258, 125], [196, 100], [232, 158], [292, 110], [310, 140], [340, 125], [300, 160], [80, 100], [110, 150], [355, 150]].forEach(function (p) { o.push(D.dot(p[0], p[1], { r: 2.6, color: 'g' })); });
        return o;
      })(), 'Dialysis of a colloid'),
        cap: R`In dialysis the sol is held in a bag of a membrane whose pores are wide enough for ions and small molecules but too narrow for colloidal particles. Dissolved electrolyte diffuses out into the running water, leaving a purer sol. Applying an electric field across the membrane (electrodialysis) speeds this up when the impurity is an electrolyte.` },
      R`Purification matters because a colloid needs only a <b>trace</b> of electrolyte to stay stable: a little adsorbed charge keeps the particles apart. Too much electrolyte does the opposite and coagulates the sol, so excess ions left over from the preparation must be removed. Artificial kidneys use exactly this idea, dialysing blood against a fluid so that urea and excess salts pass out while blood cells and proteins stay in.`
    ] },

    { h: R`Tyndall effect and colour`, t: [4], blocks: [
      R`When a beam of light passes through a colloid, its path becomes visible as a bright cone when viewed from the side, because the colloidal particles scatter light: the <b>Tyndall effect</b>. True solutions do not show it.`,
      { fig: figTyndall, cap: R`The beam is invisible in a true solution but visible in a colloid, seen at right angles to the beam.` },
      R`It needs the particle size not much smaller than the wavelength of light, and a large difference in refractive index between the phases. Examples: the blue sky, sunbeams in a dusty room, headlights in fog. The ultramicroscope (Zsigmondy) uses it to see colloidal particles as bright spots.`,
      R`<b>Colour</b> of a sol depends on the wavelength scattered, which depends on particle size: finest gold sol is red, larger particles purple, then blue, then golden. Milk looks blue in reflected light and red in transmitted light.`,
      { check: { q: R`Why does the sky look blue?`, ans: R`Fine particles and molecules in the air scatter blue light (short wavelength) much more than red.` } }
    ] },

    { h: R`Brownian movement`, t: [4], blocks: [
      R`Viewed through an ultramicroscope, colloidal particles move in a continuous random zigzag: <b>Brownian movement</b> (first seen by Robert Brown in pollen grains in water, 1827). It is caused by unbalanced bombardment of the particles by the molecules of the medium, and it is faster for smaller particles and less viscous media.`,
      R`Brownian movement keeps colloidal particles stirred up, opposing the pull of gravity, which is why sols do not settle and are stable.`,
      R`Brownian movement gave the first direct evidence that molecules are real: in 1905 Einstein showed how the size of the random jiggles depends on the number of molecules in a mole, and Perrin's measurements of it gave a value of Avogadro's number.`,
      { check: { q: R`Does Brownian movement depend on the nature of the colloid?`, ans: R`No: only on particle size and the viscosity of the medium.` } },
      R`Brownian motion is not caused by the particles themselves: it is the visible result of the uneven bombardment of each particle by the much smaller, invisible molecules of the dispersion medium. A small particle receives too few impacts per instant for them to cancel out, so it is pushed first one way and then another. The smaller the particle and the less viscous the medium, the more vigorous the motion. Einstein's analysis of this motion and Perrin's measurements of it (1908) gave some of the first direct evidence that molecules are real, and a value of the Avogadro constant.`,
      R`Brownian motion also helps to <b>stabilise</b> a sol. The constant stirring opposes the settling of particles under gravity, so a colloid does not separate on standing as a suspension does.`
    ] },

    { h: R`Charge on colloidal particles and electrophoresis`, t: [4], blocks: [
      R`Colloidal particles carry an electric charge (all particles of a sol have the same sign), which keeps them apart. The charge comes from preferential adsorption of ions from the medium, electron capture during Bredig's arc, or ionisation of surface groups.`,
      { points: [R`<b>Positive sols:</b> hydrated metal oxides and hydroxides (Fe(OH)₃, Al(OH)₃), basic dyes (methylene blue), haemoglobin.`, R`<b>Negative sols:</b> metals (Cu, Ag, Au), metal sulphides (As₂S₃), acidic dyes (eosin), starch, gum, clay.`, R`<b>Example:</b> AgI formed from KI in excess adsorbs I⁻ and is negative (AgI/I⁻); formed from AgNO₃ in excess, it adsorbs Ag⁺ and is positive (AgI/Ag⁺).`] },
      R`The adsorbed layer attracts a diffuse layer of opposite ions from the medium (the <b>Helmholtz electrical double layer</b>); the potential difference across it is the <b>zeta (electrokinetic) potential</b>.`,
      R`<b>Electrophoresis:</b> in an electric field, colloidal particles move towards the electrode of opposite charge; this shows their sign. If the particles are held still, the medium moves instead: <b>electro-osmosis</b>.`,
      { fig: figElectro, cap: R`In electrophoresis, the positively charged particles of a ferric hydroxide sol move towards the cathode, where they gather and the colour deepens.` },
      { ex: { q: R`AgI sol is made by adding AgNO₃ solution slowly to excess KI solution. What is the charge on the particles, and to which electrode do they move?`,
        steps: [R`The AgI particles adsorb the ion common to them that is in excess: I⁻.`], ans: R`Negative (AgI/I⁻); they move to the anode` } },
      { check: { q: R`Which way does a ferric hydroxide sol move in electrophoresis?`, ans: R`Towards the cathode (it is positively charged).` } },
      R`<b>Origin of the charge.</b> A colloidal particle usually becomes charged by preferentially adsorbing ions common to its own lattice. When AgI is precipitated by adding AgNO₃ to excess KI, the particles adsorb I⁻ and become negative (AgI/I⁻). When KI is added to excess AgNO₃, they adsorb Ag⁺ and become positive (AgI/Ag⁺). The charged layer then attracts a diffuse layer of oppositely charged ions from the solution, forming the <b>Helmholtz electrical double layer</b>. The potential difference between the fixed layer and the bulk of the solution is the <b>zeta (electrokinetic) potential</b>.`
    ] },

    { h: R`Coagulation and the Hardy–Schulze rule; protection of colloids`, t: [4], blocks: [
      R`<b>Coagulation</b> (flocculation) is the settling of colloidal particles, caused by neutralising their charge. It can be brought about by adding an electrolyte, by electrophoresis, by mixing two oppositely charged sols, or by boiling or persistent dialysis.`,
      R`<b>Hardy–Schulze rule:</b> the ion with charge opposite to that of the sol particles causes coagulation, and its coagulating power increases with its charge (valency).`,
      { points: [R`For a negative sol (As₂S₃): Al³⁺ > Ba²⁺ > Na⁺.`, R`For a positive sol (Fe(OH)₃): [Fe(CN)₆]⁴⁻ > PO₄³⁻ > SO₄²⁻ > Cl⁻.`, R`The <b>coagulating (flocculation) value</b> is the minimum concentration (mmol/L) of electrolyte needed to coagulate a sol in 2 hours; the smaller it is, the greater the coagulating power.`] },
      R`<b>Protection:</b> lyophilic colloids, added to lyophobic sols, form a protective layer around their particles and prevent coagulation by electrolytes. Their protective power is measured by the <b>gold number</b>: the milligrams of protective colloid needed to prevent coagulation of 10 mL of gold sol by 1 mL of 10% NaCl. A smaller gold number means a better protector (gelatin ≈ 0.005–0.01, starch ≈ 15–25).`,
      { ex: { q: R`Arrange NaCl, BaCl₂ and AlCl₃ in order of coagulating power for an As₂S₃ sol.`,
        steps: [R`As₂S₃ is negative, so the cations matter: Na⁺ (1), Ba²⁺ (2), Al³⁺ (3).`], ans: R`AlCl₃ > BaCl₂ > NaCl` } },
      { ex: { q: R`The coagulating values of NaCl, BaCl₂ and MgSO₄ for a sol are 52, 0.69 and 0.22 mmol/L. Is the sol positive or negative? Which electrolyte is the best coagulant?`,
        steps: [R`The values fall sharply from Na⁺ (1+) to Ba²⁺ and Mg²⁺ (2+), whereas the anions (Cl⁻ in both NaCl and BaCl₂) are the same: the cations do the work, so the sol is negative.`, R`The smallest coagulating value means the greatest power.`], ans: R`Negative sol (like As₂S₃); MgSO₄` } },
      { ex: { q: R`The gold numbers of gelatin and starch are 0.01 and 25. Which is the better protective colloid?`,
        steps: [R`A smaller gold number means less is needed to protect the sol.`], ans: R`Gelatin (2500 times more effective)` } },
      { check: { q: R`Why is alum used to purify muddy water?`, ans: R`Its Al³⁺ ions coagulate the negatively charged clay particles, which settle.` } },
      { fig: D.svg(440, 190, (function () {
        var o = [], rows = [['NaCl (Na⁺)', 51, 'b'], ['KCl (K⁺)', 49.5, 'b'], ['MgCl₂ (Mg²⁺)', 0.72, 'p'], ['BaCl₂ (Ba²⁺)', 0.69, 'p'], ['AlCl₃ (Al³⁺)', 0.093, 'r']];
        function X(v) { return 130 + (Math.log(v) / Math.LN10 + 1.5) * 80; }
        rows.forEach(function (r, i) { var y = 22 + i * 28; o.push(D.text(122, y + 10, r[0], { size: 10.5, math: false, anchor: 'end' }), D.rect(130, y, X(r[1]) - 130, 18, { color: r[2], fill: 'soft', w: 1.3 }), D.text(X(r[1]) + 5, y + 10, String(r[1]), { size: 10, math: false, anchor: 'start', color: r[2] })); });
        o.push(D.line(130, 164, 430, 164, { color: 'k', w: 1.2 }));
        [[0.1, '0.1'], [1, '1'], [10, '10'], [100, '100']].forEach(function (t) { o.push(D.line(X(t[0]), 160, X(t[0]), 168, { color: 'k', w: 1 }), D.text(X(t[0]), 178, t[1], { size: 9.5, math: false })); });
        o.push(D.text(280, 188, 'flocculation value, mmol/L (log scale)', { size: 9.5, math: false, color: 'm' }));
        return o;
      })(), 'Flocculation values of electrolytes for a negative arsenious sulphide sol'),
        cap: R`For a negatively charged As₂S₃ sol, the flocculation value (the least concentration that coagulates the sol in a fixed time) falls sharply with the charge on the cation: roughly 50 mmol/L for Na⁺ and K⁺, under 1 for Mg²⁺ and Ba²⁺, and under 0.1 for Al³⁺. A smaller flocculation value means a greater coagulating power.` },
      { derive: R`Justifying the Hardy–Schulze rule`, steps: [
        R`A sol is stable because all its particles carry the same charge and repel each other. To coagulate it, this charge must be neutralised, which is done by the ions of opposite charge (the coagulating ions) from an added electrolyte.`,
        R`An ion of charge z delivers z units of charge to the particle surface. It is also held more strongly in the double layer, which squeezes the double layer and lowers the zeta potential much faster.`,
        R`So the coagulating power rises steeply with z: very roughly in the ratio 1 : 60 : 700 for charges 1, 2 and 3 (the Schulze–Hardy result is often summarised as proportional to z⁶).`,
        R`For a positive sol such as Fe(OH)₃, the anions coagulate: [Fe(CN)₆]⁴⁻ > PO₄³⁻ > SO₄²⁻ > Cl⁻. For a negative sol such as As₂S₃, the cations do: Al³⁺ > Ba²⁺ > Na⁺.`
      ], open: true },
      { ex: { q: R`The flocculation values of NaCl, BaCl₂ and AlCl₃ for a sol are 52, 0.69 and 0.093 mmol/L. What is the sign of the charge on the sol, and what is the order of coagulating power?`,
        steps: [R`The flocculation value depends strongly on the cation (Na⁺, Ba²⁺, Al³⁺) while the anion is the same (Cl⁻), so the cations are the coagulating ions.`, R`Cations coagulate a negative sol. Coagulating power is inversely proportional to the flocculation value.`],
        ans: R`negative sol; Al³⁺ > Ba²⁺ > Na⁺` } }
    ] },

    { h: R`Emulsions`, t: [5], blocks: [
      R`An <b>emulsion</b> is a colloid of one liquid dispersed in another immiscible liquid. Two types:`,
      { points: [R`<b>Oil in water (o/w):</b> oil drops in water: milk, vanishing cream.`, R`<b>Water in oil (w/o):</b> water drops in oil: butter, cold cream.`] },
      R`Emulsions separate on standing unless an <b>emulsifying agent</b> (emulsifier) is added, which forms a film between the drops. Proteins, gums and soaps stabilise o/w emulsions; heavy metal salts of fatty acids and long-chain alcohols stabilise w/o emulsions. Emulsions show Brownian movement and the Tyndall effect, and can be broken by heating, freezing or centrifuging (demulsification).`,
      { ex: { q: R`How can you tell whether an emulsion is oil-in-water or water-in-oil?`,
        steps: [R`Dilution test: an emulsion mixes freely with more of its own dispersion medium. Add water: o/w dilutes smoothly; w/o forms separate drops.`, R`Dye test: an oil-soluble dye colours the drops in o/w but the whole background in w/o.`], ans: R`Dilute with water, or use an oil-soluble dye` } },
      { check: { q: R`Which type of emulsion is milk, and what stabilises it?`, ans: R`Oil (fat) in water; stabilised by the protein casein.` } },
      { fig: D.svg(440, 180, (function () {
        var o = [D.circle(110, 85, 64, { color: 'b', fill: 'soft', w: 1.8 }), D.circle(330, 85, 64, { color: 'o', fill: 'soft', w: 1.8 }),
          D.text(110, 170, 'oil in water (milk, vanishing cream)', { size: 10, math: false, color: 'b' }), D.text(330, 170, 'water in oil (butter, cold cream)', { size: 10, math: false, color: 'o' })];
        [[85, 60], [125, 52], [140, 90], [100, 100], [70, 95], [120, 125], [90, 130]].forEach(function (p) { o.push(D.circle(p[0], p[1], 9, { color: 'o', fill: 'soft', w: 1.4 })); });
        [[305, 60], [345, 52], [360, 90], [320, 100], [290, 95], [340, 125], [310, 130]].forEach(function (p) { o.push(D.circle(p[0], p[1], 9, { color: 'b', fill: 'soft', w: 1.4 })); });
        return o;
      })(), 'Oil-in-water and water-in-oil emulsions'),
        cap: R`In an oil-in-water emulsion, oil droplets are dispersed in water (the continuous phase); in a water-in-oil emulsion it is the other way round. A simple test is dilution: an emulsion mixes with more of its continuous phase but not with the dispersed one.` },
      R`An emulsion of two pure liquids separates quickly, so an <b>emulsifying agent</b> is needed. It forms a film at the oil–water interface that keeps the droplets from merging. Soaps, detergents, proteins and gums stabilise oil-in-water emulsions, while heavy-metal salts of fatty acids, long-chain alcohols and lampblack stabilise water-in-oil emulsions. Emulsions can be broken (<b>demulsified</b>) by heating, freezing, centrifuging or adding an electrolyte, which is how cream is separated from milk.`
    ] },

    { h: R`Surfactants`, t: [5], blocks: [
      R`<b>Surfactants</b> (surface-active agents) are molecules with a polar (water-loving) head and a long non-polar (water-hating) hydrocarbon tail. They collect at surfaces and interfaces and lower surface tension.`,
      { points: [R`<b>Anionic:</b> soaps (sodium stearate, C₁₇H₃₅COO⁻ Na⁺) and synthetic detergents (sodium lauryl sulphate, alkylbenzenesulphonates).`, R`<b>Cationic:</b> quaternary ammonium salts (cetyltrimethylammonium bromide), used in hair conditioners and as germicides.`, R`<b>Non-ionic:</b> polyethylene glycol esters, used in liquid dishwashing detergents.`] },
      { check: { q: R`Why can detergents be used in hard water but soaps cannot?`, ans: R`Soaps form insoluble scum with Ca²⁺ and Mg²⁺; the calcium salts of detergents (sulphonates) are soluble.` } },
      R`The key feature of a surfactant molecule is that it has two ends with opposite preferences. The long hydrocarbon tail is <b>hydrophobic</b> (non-polar), and the head is <b>hydrophilic</b> (ionic or polar). In water, surfactant molecules first collect at the surface with their tails sticking out into the air, which lowers the surface tension. That is why soap solution spreads over greasy cloth and forms bubbles that pure water cannot.`,
      { table: { head: [R`Type`, R`Head group`, R`Example`], rows: [[R`anionic`, R`—COO⁻ or —SO₃⁻`, R`sodium stearate (soap), sodium dodecylbenzenesulphonate`], [R`cationic`, R`—NR₃⁺`, R`cetyltrimethylammonium bromide (hair conditioner)`], [R`non-ionic`, R`polar —OH or ether chain`, R`polyethylene glycol esters (liquid dishwashing detergents)`]] } }
    ] },

    { h: R`Micelles and the critical micelle concentration`, t: [5], blocks: [
      R`At low concentration a soap behaves as a normal electrolyte. Above a certain concentration, the <b>critical micelle concentration</b> (CMC, about 10⁻⁴ to 10⁻³ mol/L for soaps), and above a certain temperature (the Krafft temperature), the ions cluster into aggregates called <b>micelles</b> (associated colloids), each containing about 100 or more ions.`,
      { fig: figMicelle, cap: R`In a micelle, the hydrocarbon tails point inward (away from water) and the ionic heads face outward into the water. Grease is held inside.` },
      R`<b>Cleansing action of soap:</b> soap molecules surround a grease drop with their tails dissolved in the grease and their heads in water, forming a micelle around it. The charged micelles repel each other, and the grease is washed away with the water.`,
      R`Micelles also explain why soap solutions behave oddly: below the CMC, properties such as conductivity change steadily with concentration, but at the CMC the curves bend sharply, because adding more soap now makes more micelles rather than more free ions. This sudden change is how the CMC is measured.`,
      { check: { q: R`What happens to soap molecules below the CMC?`, ans: R`They stay as separate ions (a true solution); micelles form only above the CMC.` } },
      { derive: R`Why micelles form only above the CMC and the Kraft temperature`, steps: [
        R`Dissolving the hydrocarbon tails in water forces the water molecules around them into ordered cages, lowering the entropy of the water.`,
        R`When enough surfactant is present (above the CMC), the tails cluster together inside a micelle. The caged water is released, so the entropy of the system rises (\(\Delta S > 0\)), and \(\Delta G = \Delta H - T\Delta S\) becomes negative.`,
        R`Below the CMC there are too few molecules for this gain to outweigh the cost of bringing them together, so they stay as individual ions. Below the Kraft temperature, the soap is not soluble enough to reach the CMC, so micelles cannot form either.`
      ] },
      { ex: { q: R`Why does soap not work well in hard water, and why do synthetic detergents?`,
        steps: [R`Hard water contains Ca²⁺ and Mg²⁺. They react with the soap anion to form insoluble scum: 2C₁₇H₃₅COO⁻ + Ca²⁺ → (C₁₇H₃₅COO)₂Ca↓.`, R`This uses up the soap, so it cannot reach the CMC and form micelles.`, R`The calcium salts of alkylbenzenesulphonate detergents are soluble, so no scum forms.`],
        ans: R`Ca²⁺/Mg²⁺ precipitate soap; sulphonate detergents give soluble Ca salts and still form micelles` } }
    ] }
  ],
  summary: [
    R`Adsorption is a surface phenomenon; always exothermic. Adsorbate, adsorbent, desorption; absorption is bulk.`,
    R`Physisorption (van der Waals, low ΔH, multilayer, falls with T) vs chemisorption (bonds, high ΔH, monolayer, specific, rises then falls with T).`,
    R`Factors: nature of gas (liquefiable gases more), surface area, pressure, temperature.`,
    R`Freundlich: x/m = kp^{1/n}; log(x/m) = log k + (1/n) log p.`,
    R`Colloids 1–1000 nm; sol, emulsion, foam, aerosol, gel; lyophilic (reversible, stable) vs lyophobic; multimolecular, macromolecular, associated.`,
    R`Preparation: chemical, Bredig's arc, peptisation. Purification: dialysis, electrodialysis, ultrafiltration.`,
    R`Properties: Tyndall effect, colour, Brownian movement, charge (double layer, zeta potential), electrophoresis.`,
    R`Coagulation; Hardy–Schulze: higher charge of the opposite ion coagulates more; gold number (smaller = better protection).`,
    R`Emulsions o/w and w/o, emulsifiers; surfactants (anionic, cationic, non-ionic); micelles above the CMC; cleansing action of soap.`,
    R`Coagulating value: the smaller it is, the stronger the coagulant; gold number: the smaller it is, the better the protector.`
  ],
  refs: [
    { t: R`OpenStax Chemistry 2e, §11.5 Colloids`, url: 'https://openstax.org/books/chemistry-2e/pages/11-5-colloids' },
    { t: R`Wikipedia: Adsorption`, url: 'https://en.wikipedia.org/wiki/Adsorption' },
    { t: R`Wikipedia: Freundlich equation`, url: 'https://en.wikipedia.org/wiki/Freundlich_equation' },
    { t: R`Wikipedia: Tyndall effect`, url: 'https://en.wikipedia.org/wiki/Tyndall_effect' },
    { t: R`Wikipedia: Micelle`, url: 'https://en.wikipedia.org/wiki/Micelle' }
  ]
});
})();
