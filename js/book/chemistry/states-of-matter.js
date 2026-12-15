// Book chapter: States of Matter: Gases and Liquids. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- figures ----------
var figBoyle = D.row([
  [D.plot({ w: 210, h: 170, x: [0, 5], y: [0, 5], xlabel: 'V', ylabel: 'P', xticks: [], yticks: [], fns: [{ f: function (v) { return 2 / v; }, from: 0.42, to: 4.8, color: 'b', label: 'T₁', lx: 3.4, ly: 0.9, math: false }, { f: function (v) { return 4 / v; }, from: 0.82, to: 4.8, color: 'r', label: 'T₂ > T₁', lx: 2.3, ly: 2.2, math: false }], label: 'Boyle isotherms' }), 'Boyle: P against V (isotherms)'],
  [D.plot({ w: 210, h: 170, x: [0, 5], y: [0, 5], xlabel: '1/V', ylabel: 'P', xticks: [], yticks: [], fns: [{ f: function (x) { return 0.8 * x; }, color: 'b' }, { f: function (x) { return 1.5 * x; }, from: 0, to: 3.2, color: 'r' }], label: 'P against 1/V' }), 'P against 1/V: straight lines'],
  [D.plot({ w: 210, h: 170, x: [-300, 120], y: [0, 5], xlabel: 't (°C)', ylabel: 'V', mathLabels: false, xticks: [[-273, '−273']], yticks: [], noOrigin: true,
    fns: [{ f: function (t) { return 3.5 * (t + 273) / 393; }, from: 0, to: 120, color: 'o' }, { f: function (t) { return 3.5 * (t + 273) / 393; }, from: -273, to: 0, color: 'o', dash: true, w: 1.2 }], label: 'Charles law' }), 'Charles: V against t meets −273 °C']
]);

var figSpeeds = (function () {
  function f(a) { return function (v) { return 4 / Math.sqrt(Math.PI) * v * v / (a * a * a) * Math.exp(-v * v / (a * a)); }; }
  var f1 = f(1);
  return D.plot({
    w: 420, h: 220, x: [0, 4], y: [0, 1], xlabel: 'u (molecular speed)', ylabel: 'fraction', mathLabels: false, xticks: [], yticks: [],
    fns: [{ f: f1, color: 'b', label: 'lower T', lx: 0.45, ly: 0.9, math: false }, { f: f(1.6), color: 'r', label: 'higher T', lx: 2.3, ly: 0.47, math: false }],
    segs: [[1, 'u_{mp}'], [1.128, 'u_{av}'], [1.2247, 'u_{rms}']].map(function (s) { return { x1: s[0], y1: 0, x2: s[0], y2: f1(s[0]), color: 'b', dash: '3 3', w: 1 }; }),
    texts: [{ x: 0.98, y: -0.05, s: 'u_{mp}', size: 10, color: 'b', anchor: 'end' }, { x: 1.4, y: -0.05, s: 'u_{av} u_{rms}', size: 10, color: 'b', anchor: 'start' }],
    pad: [18, 22, 34, 30], label: 'Maxwell distribution of molecular speeds'
  });
})();

var figZ = D.plot({
  w: 420, h: 230, x: [0, 1000], y: [0, 2.2], xlabel: 'P (atm)', ylabel: 'Z', mathLabels: false, xticks: [[200, '200'], [400, '400'], [600, '600'], [800, '800']], yticks: [[1, '1']],
  fns: [{ f: function () { return 1; }, color: 'k', dash: '5 4', w: 1.2, label: 'ideal gas', lx: 820, ly: 0.9, math: false },
    { f: function (p) { return 1 + 0.00058 * p; }, color: 'b', label: 'H₂, He', lx: 120, ly: 1.2, math: false },
    { f: function (p) { return 1 - 0.0011 * p + 0.0000021 * p * p; }, color: 'g', label: 'N₂', lx: 955, ly: 1.72, math: false },
    { f: function (p) { return 1 - 0.0037 * p + 0.0000052 * p * p; }, from: 0, to: 950, color: 'r', label: 'CO₂', lx: 520, ly: 0.36, math: false }],
  label: 'Compressibility factor Z against pressure for real gases'
});

var figIMF = D.plot({
  w: 400, h: 210, x: [0.8, 3.2], y: [-1.2, 1.5], xlabel: 'distance between molecules', ylabel: 'potential energy', mathLabels: false, xticks: [], yticks: [], noOrigin: true,
  fns: [{ f: function (r) { return 4 * (Math.pow(1 / r, 12) - Math.pow(1 / r, 6)); }, from: 0.95, to: 3.2, color: 'c' }],
  texts: [{ x: 1.0, y: 1.2, s: 'repulsion', size: 11, color: 'r', anchor: 'start' }, { x: 1.8, y: -0.75, s: 'attraction (well)', size: 11, color: 'b', anchor: 'start' }],
  label: 'Potential energy of two molecules against distance'
});

var figVP = D.plot({
  w: 400, h: 210, x: [0, 120], y: [0, 1000], xlabel: 't (°C)', ylabel: 'vapour pressure (mm Hg)', mathLabels: false, xticks: [[34.6, '34.6'], [78.4, '78.4'], [100, '100']], yticks: [[760, '760']],
  fns: [[1, 'r', 'diethyl ether', 34.6], [1, 'o', 'ethanol', 78.4], [1, 'b', 'water', 100]].map(function (t) { return { f: function (x) { return 760 * Math.exp(0.045 * (x - t[3])); }, from: 0, to: 120, color: t[1], label: t[2], lx: t[3] - 30, ly: 760 * Math.exp(0.045 * (-28)) + 90, math: false }; }),
  segs: [{ x1: 0, y1: 760, x2: 120, y2: 760, color: 'm', dash: '4 3', w: 1 }],
  label: 'Vapour pressure against temperature; each liquid boils where its curve reaches 760 mm Hg'
});

var figTube = D.svg(440, 130, (function () {
  var x0 = 40, L = 360, ring = x0 + L * 0.594, out = [];
  out.push(D.rect(x0, 50, L, 30, { color: 'm', w: 1.4 }));
  out.push(D.rect(x0 - 22, 44, 22, 42, { color: 'b', fill: 'soft', w: 1.2 }), D.rect(x0 + L, 44, 22, 42, { color: 'o', fill: 'soft', w: 1.2 }));
  out.push(D.text(x0 - 11, 100, 'NH₃', { size: 11, color: 'b', bold: true }), D.text(x0 + L + 11, 100, 'HCl', { size: 11, color: 'o', bold: true }));
  out.push(D.rect(ring - 5, 50, 10, 30, { color: 'k', fill: 'soft', w: 1.2 }), D.text(ring, 40, 'white ring of NH₄Cl', { size: 11, color: 'k' }));
  out.push(D.arrow(x0 + 10, 110, ring - 8, 110, { color: 'b', w: 1.6, head: 7 }), D.text((x0 + ring) / 2, 124, '59.4 cm', { size: 10, color: 'b' }));
  out.push(D.arrow(x0 + L - 10, 110, ring + 8, 110, { color: 'o', w: 1.6, head: 7 }), D.text((ring + x0 + L) / 2, 124, '40.6 cm', { size: 10, color: 'o' }));
  return out;
})(), 'Diffusion of ammonia and hydrogen chloride in a 1 m tube');

// ---------- chapter text ----------
JEE.book('chemistry', 'states-of-matter', {
  intro: [
    R`Why does a balloon shrink in the cold? Why do pressure cookers cook faster? Why does water rise in a thin tube? The behaviour of gases and liquids depends on a balance between two things: the <b>thermal energy</b> of molecules, which keeps them moving apart, and the <b>intermolecular forces</b> that pull them together.`,
    R`This chapter studies the gas laws and the ideal gas equation, Dalton's and Graham's laws, the kinetic theory of gases and molecular speeds, real gases and the van der Waals equation, the types of intermolecular forces, and the properties of liquids: vapour pressure, surface tension and viscosity.`
  ],
  sections: [
    { h: R`The gas laws`, t: [0], blocks: [
      R`The state of a gas is described by pressure P, volume V, temperature T and amount n. Pressure is measured in pascals (Pa), bar (10⁵ Pa), atmospheres (1 atm = 101 325 Pa = 760 mm Hg = 760 torr) or mm Hg.`,
      { points: [
        R`<b>Boyle's law</b> (1662): at constant T and n, \(P\propto\dfrac1V\), i.e. PV = constant, \(P_1V_1 = P_2V_2\).`,
        R`<b>Charles' law</b> (1787): at constant P and n, \(V\propto T\) (kelvin), \(\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}\).`,
        R`<b>Gay-Lussac's law:</b> at constant V and n, \(P\propto T\).`,
        R`<b>Avogadro's law:</b> at constant T and P, \(V\propto n\); equal volumes contain equal numbers of molecules.`
      ] },
      { fig: figBoyle, cap: R`Boyle's law: P–V curves are hyperbolas, and P against 1/V is a straight line. Charles' law: V against t (°C) is a straight line that extrapolates to zero volume at −273.15 °C.` },
      { h3: R`The absolute (kelvin) scale of temperature` },
      R`Charles found that a gas expands by 1/273.15 of its volume at 0 °C for each degree rise. Extrapolated, every gas would have zero volume at −273.15 °C, the lowest possible temperature, <b>absolute zero</b>. Kelvin's scale starts there: T(K) = t(°C) + 273.15. (Real gases liquefy long before reaching it.)`,
      { ex: { q: R`A gas occupies 2 L at 1 atm. What is its volume at 0.5 atm (same temperature)? A balloon of 1 L at 27 °C is warmed to 87 °C at constant pressure; find its new volume.`,
        steps: [R`Boyle: \(V_2 = 1\times2/0.5\).`, R`Charles: \(V_2 = 1\times360/300\).`], ans: R`4 L; 1.2 L` } },
      { ex: { q: R`A car tyre is at 2.0 atm at 27 °C. After a long drive its temperature is 57 °C. Find the new pressure (volume constant).`,
        steps: [R`Gay-Lussac: \(P_2 = P_1\dfrac{T_2}{T_1} = 2.0\times\dfrac{330}{300}\).`], ans: R`2.2 atm (this is why tyres can burst in summer)` } },
      R`Each law can be pictured with molecules. Squeeze a gas into half the volume and each molecule hits the walls twice as often: pressure doubles (Boyle). Heat it and the molecules move faster, hitting harder and more often: either the pressure rises (fixed volume) or the gas expands until the pressure is back to its old value (Charles).`,
      { check: { q: R`Why must kelvin temperatures be used in gas laws?`, ans: R`Volume and pressure are proportional to absolute temperature, not to Celsius temperature (which can be zero or negative).` } },
      { derive: R`Absolute zero from Charles's law`, steps: [R`Experiment shows that at constant pressure a gas expands by 1/273.15 of its volume at 0 °C for every degree rise: \(V_t = V_0\left(1 + \dfrac{t}{273.15}\right) = V_0\,\dfrac{273.15 + t}{273.15}\).`, R`Define a new temperature \(T = 273.15 + t\) (the kelvin scale). Then \(V_t = \dfrac{V_0}{273.15}\,T\), so \(V \propto T\) at constant P.`, R`Extrapolating the straight line to V = 0 gives t = −273.15 °C, the lowest conceivable temperature. In practice every gas liquefies before reaching it, but the kelvin scale built on it makes all the gas laws simple proportions.`] },
      { ex: { q: R`A gas has volume 273 mL at 0 °C. Find its volume at 100 °C and at −100 °C, pressure constant.`,
        steps: [R`In kelvin: 273 K, 373 K and 173 K. \(V \propto T\), so the volume in mL equals the temperature in K here.`, R`At 100 °C: 373 mL; at −100 °C: 173 mL.`],
        ans: R`373 mL and 173 mL` } }
    ] },

    { h: R`The ideal gas equation`, t: [1], blocks: [
      R`Combining the gas laws gives the <b>ideal gas equation</b>: \[PV = nRT\] R is the universal gas constant: 8.314 J K⁻¹ mol⁻¹ = 0.0821 L atm K⁻¹ mol⁻¹ = 0.08314 L bar K⁻¹ mol⁻¹ = 1.987 cal K⁻¹ mol⁻¹. For a fixed amount, \(\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}\) (the combined gas law).`,
      { h3: R`Density and molar mass` },
      R`With n = m/M: \(PV = \dfrac mMRT\), so the density is \[d = \frac mV = \frac{PM}{RT}\quad\text{and}\quad M = \frac{dRT}{P}\] This is used to find molar masses of gases and vapours.`,
      { ex: { q: R`How many moles of gas are in 10 L at 2 atm and 300 K? A gas has density 1.25 g/L at STP; find its molar mass.`,
        steps: [R`\(n = \dfrac{PV}{RT} = \dfrac{2\times10}{0.0821\times300}\).`, R`At STP, 1 mol occupies 22.4 L: M = 1.25 × 22.4.`], ans: R`≈ 0.81 mol; 28 g/mol (N₂ or CO)` } },
      { ex: { q: R`A gas has density 2.5 g/L at 27 °C and 1 atm. Find its molar mass. A 500 mL sample of a gas at 27 °C and 760 mm Hg is heated to 127 °C and the pressure lowered to 380 mm Hg; find its new volume.`,
        steps: [R`\(M = \dfrac{dRT}{P} = 2.5\times0.0821\times300\) ≈ 61.6 g/mol.`, R`\(V_2 = V_1\dfrac{P_1}{P_2}\dfrac{T_2}{T_1} = 500\times\dfrac{760}{380}\times\dfrac{400}{300}\).`], ans: R`≈ 61.6 g/mol; ≈ 1333 mL` } },
      { mistake: R`Mixing units of R. With P in atm and V in litres, use R = 0.0821 L atm K⁻¹ mol⁻¹; with SI units (Pa, m³), use 8.314 J K⁻¹ mol⁻¹. Using 8.314 with litres and atmospheres gives nonsense.` },
      { check: { q: R`Which is denser at STP: CO₂ or N₂?`, ans: R`CO₂ (density ∝ M: 44 vs 28).` } },
      { fig: D.plot({ w: 380, h: 230, x: [0, 6], y: [0, 5.4], xlabel: 'V', ylabel: 'P', xticks: [], yticks: [],
          fns: [{ f: function (v) { return 6 / v; }, from: 1.15, to: 5.8, color: 'b', w: 1.4, dash: '5 4' }, { f: function (v) { return 12 / v; }, from: 2.3, to: 5.8, color: 'r', w: 1.4, dash: '5 4' }, { f: function (v) { return 6 / v; }, from: 1.5, to: 2, color: 'b', w: 2.6 }],
          segs: [{ x1: 2, y1: 3, x2: 3.92, y2: 3, color: 'o', w: 2.4, arrow: true }],
          pts: [{ x: 1.5, y: 4, color: 'k', label: '1 (P₁, V₁, T₁)', pos: 'e' }, { x: 2, y: 3, color: 'k', label: 'x', pos: 'sw' }, { x: 4, y: 3, color: 'k', label: '2 (P₂, V₂, T₂)', pos: 'se' }],
          texts: [{ x: 5.5, y: 0.75, s: 'T₁', size: 12, color: 'b' }, { x: 5.5, y: 1.75, s: 'T₂', size: 12, color: 'r' }, { x: 0.95, y: 3.1, s: 'Boyle', size: 11, color: 'b' }, { x: 3, y: 2.6, s: 'Charles', size: 11, color: 'o' }],
          label: 'Reaching any state in two steps' }), cap: R`Any change from state 1 to state 2 can be split into two steps: first change the pressure at constant temperature T₁ (Boyle's law) to reach an intermediate state x, then change the temperature at constant pressure P₂ (Charles's law). Combining the two laws gives the combined gas equation.` },
      { derive: R`The combined gas law and PV = nRT`, steps: [R`Step 1 (T₁ fixed, Boyle): \(P_1V_1 = P_2V_x\), so \(V_x = \dfrac{P_1V_1}{P_2}\).`, R`Step 2 (P₂ fixed, Charles): \(\dfrac{V_x}{T_1} = \dfrac{V_2}{T_2}\). Substitute \(V_x\): \(\dfrac{P_1V_1}{P_2T_1} = \dfrac{V_2}{T_2}\), that is \(\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}\).`, R`So PV/T is constant for a fixed amount of gas. Avogadro's law says that at fixed P and T the volume is proportional to n, so the constant is proportional to n: \(PV/T = nR\), or \(PV = nRT\). R is the same for every gas.`] },
      { derive: R`Density and molar mass from the gas equation`, steps: [R`Write \(n = m/M\): \(PV = \dfrac{m}{M}RT\).`, R`Density \(d = m/V\), so \(d = \dfrac{PM}{RT}\) and \(M = \dfrac{dRT}{P}\).`, R`At fixed P and T, density is proportional to molar mass: this is why CO₂ (M = 44) sinks in air (average M ≈ 29) and helium (M = 4) rises.`] },
      { ex: { q: R`Convert R = 0.0821 L atm K⁻¹ mol⁻¹ into J K⁻¹ mol⁻¹. (1 atm = 101 325 Pa, 1 L = 10⁻³ m³)`,
        steps: [R`1 L atm = 101 325 × 10⁻³ Pa m³ = 101.3 J.`, R`R = 0.0821 × 101.3 = 8.31 J K⁻¹ mol⁻¹.`],
        ans: R`8.31 J K⁻¹ mol⁻¹` } }
    ] },

    { h: R`Dalton's law of partial pressures`, t: [2], blocks: [
      R`<b>Dalton's law:</b> the total pressure of a mixture of non-reacting gases is the sum of the partial pressures of its components: \(P = p_1 + p_2 + p_3 + \dots\) The <b>partial pressure</b> of a gas is the pressure it would exert alone in the same volume and temperature, and \(p_i = x_iP\) where \(x_i\) is its mole fraction.`,
      R`<b>Gas collected over water:</b> the gas is saturated with water vapour, so \(p_{dry\,gas} = P_{total} - \text{aqueous tension}\) (the vapour pressure of water at that temperature).`,
      { ex: { q: R`Oxygen is collected over water at 25 °C, with total pressure 750 mm Hg. The vapour pressure of water at 25 °C is 23.8 mm Hg. Find the pressure of dry oxygen.`,
        steps: [R`\(p_{O_2} = 750 - 23.8\).`], ans: R`726.2 mm Hg` } },
      { ex: { q: R`8 g of O₂ and 4 g of H₂ are put in a 10 L flask at 300 K. Find the partial pressures and the total pressure.`,
        steps: [R`n(O₂) = 0.25 mol, n(H₂) = 2 mol. Each gas behaves as if alone: \(p = \dfrac{nRT}{V}\).`, R`p(O₂) = 0.25 × 0.0821 × 300/10 ≈ 0.62 atm; p(H₂) ≈ 4.93 atm.`], ans: R`0.62 atm, 4.93 atm; total ≈ 5.54 atm` } },
      { check: { q: R`A mixture has 2 mol N₂ and 3 mol O₂ at a total pressure of 10 atm. What is the partial pressure of N₂?`, ans: R`(2/5) × 10 = 4 atm.` } },
      { fig: D.svg(440, 140, (function () {
          var out = [], A = [[30, 50], [62, 85], [88, 60]], B = [[175, 45], [205, 80], [232, 52], [190, 100], [240, 98]], i;
          out.push(D.rect(15, 30, 100, 82, { color: 'r', w: 1.6, r: 4 }), D.rect(160, 30, 100, 82, { color: 'b', w: 1.6, r: 4 }), D.rect(320, 30, 100, 82, { color: 'm', w: 1.6, r: 4 }));
          A.forEach(function (q) { out.push(D.dot(q[0], q[1], { r: 5, color: 'r' })); });
          [[345, 72], [378, 38], [408, 70]].forEach(function (q) { out.push(D.dot(q[0], q[1], { r: 5, color: 'r' })); });
          B.forEach(function (q) { out.push(D.dot(q[0], q[1], { r: 5, color: 'b' }), D.dot(q[0] + 160, q[1], { r: 5, color: 'b' })); });
          out.push(D.text(137, 74, '+', { size: 20, color: 'k' }), D.arrow(272, 71, 310, 71, { color: 'k', w: 1.6, head: 7 }));
          out.push(D.text(65, 128, 'gas A alone: 0.3 atm', { size: 11, color: 'r' }), D.text(210, 128, 'gas B alone: 0.5 atm', { size: 11, color: 'b' }), D.text(370, 128, 'mixture: 0.8 atm', { size: 11, color: 'm', bold: true }));
          out.push(D.text(220, 14, 'same volume V and temperature T in every box', { size: 11, color: 'k' }));
          return out;
        })(), 'Partial pressures add'), cap: R`Each gas in a mixture hits the walls as if the others were not there, because ideal-gas molecules do not attract or repel. The pressure of the mixture is simply the sum of the pressures each gas would exert alone in the same volume at the same temperature.` },
      { derive: R`Partial pressure and mole fraction`, steps: [R`Each gas obeys the ideal gas equation on its own in the shared volume: \(p_i = \dfrac{n_iRT}{V}\).`, R`Adding: \(P = \sum p_i = \dfrac{(n_1 + n_2 + \dots)RT}{V} = \dfrac{n_{total}RT}{V}\).`, R`Divide the two: \(\dfrac{p_i}{P} = \dfrac{n_i}{n_{total}} = x_i\), so \(p_i = x_iP\). The partial pressure is the total pressure shared out in proportion to the number of moles.`] },
      { ex: { q: R`Dry air is about 78 % N₂, 21 % O₂ and 1 % Ar by moles. Find the partial pressure of each at a total pressure of 1.00 atm. What is the partial pressure of oxygen at the top of a mountain where the total pressure is 0.60 atm?`,
        steps: [R`\(p_i = x_iP\): N₂ 0.78 atm, O₂ 0.21 atm, Ar 0.01 atm.`, R`The composition does not change with height, so on the mountain \(p_{O_2} = 0.21 \times 0.60 = 0.13\) atm, which is why breathing is harder there.`],
        ans: R`0.78, 0.21 and 0.01 atm; 0.13 atm of O₂ on the mountain` } }
    ] },

    { h: R`Graham's law of diffusion and effusion`, t: [3], blocks: [
      R`<b>Diffusion</b> is the spreading of one gas through another; <b>effusion</b> is the escape of a gas through a tiny hole. <b>Graham's law</b> (1829): at the same temperature and pressure, the rate is inversely proportional to the square root of the density or molar mass: \[\frac{r_1}{r_2} = \sqrt{\frac{d_2}{d_1}} = \sqrt{\frac{M_2}{M_1}}\] Since rate = volume/time (or moles/time), for equal volumes \(\dfrac{t_1}{t_2} = \sqrt{\dfrac{M_1}{M_2}}\).`,
      { ex: { q: R`Compare the rates of effusion of CH₄ and SO₂.`,
        steps: [R`\(\dfrac{r_{CH_4}}{r_{SO_2}} = \sqrt{\dfrac{64}{16}}\).`], ans: R`Methane effuses twice as fast` } },
      { tip: R`Graham's law follows from kinetic theory: rate ∝ average speed ∝ \(\sqrt{T/M}\). It was used in the Manhattan Project to enrich uranium (²³⁵UF₆ effuses 0.43% faster than ²³⁸UF₆).` },
      { ex: { q: R`An unknown gas effuses at one-quarter the rate of hydrogen under the same conditions. Find its molar mass.`,
        steps: [R`\(\dfrac{r_{H_2}}{r_x} = \sqrt{\dfrac{M_x}{2}} = 4\), so \(M_x = 2\times16\).`], ans: R`32 g/mol (oxygen)` } },
      { fig: figTube, cap: R`Cotton plugs soaked in NH₃ and HCl solutions are placed at the ends of a 1 m tube. NH₃ moves √(36.5/17) ≈ 1.47 times faster, so the white ring of NH₄Cl appears about 59 cm from the ammonia end.` },
      { check: { q: R`Which diffuses faster: NH₃ or HCl? Where does the white ring of NH₄Cl form in a tube with the two gases released from opposite ends?`, ans: R`NH₃ (M = 17) diffuses faster than HCl (36.5), so the ring forms nearer the HCl end.` } },
      { derive: R`Graham's law from kinetic theory`, steps: [R`At the same temperature every gas has the same average kinetic energy per molecule: \(\tfrac{1}{2}m_1\overline{u_1^2} = \tfrac{1}{2}m_2\overline{u_2^2}\).`, R`So \(\dfrac{u_{rms,1}}{u_{rms,2}} = \sqrt{\dfrac{m_2}{m_1}} = \sqrt{\dfrac{M_2}{M_1}}\).`, R`The rate of effusion through a tiny hole is proportional to how fast molecules arrive at it, that is to their average speed. Hence \(\dfrac{r_1}{r_2} = \sqrt{\dfrac{M_2}{M_1}} = \sqrt{\dfrac{d_2}{d_1}}\) at the same pressure and temperature.`] },
      { ex: { q: R`50 mL of a gas A effuses through a pinhole in 20 s. The same volume of oxygen takes 25 s under the same conditions. Find the molar mass of A.`,
        steps: [R`Rate = volume/time, so for equal volumes \(\dfrac{r_A}{r_{O_2}} = \dfrac{t_{O_2}}{t_A} = \dfrac{25}{20} = 1.25\).`, R`\(\dfrac{r_A}{r_{O_2}} = \sqrt{\dfrac{32}{M_A}}\), so \(M_A = \dfrac{32}{1.25^2} = 20.5\) g/mol.`],
        ans: R`about 20.5 g/mol` } }
    ] },

    { h: R`Kinetic theory of gases`, t: [4], blocks: [
      R`The <b>kinetic molecular theory</b> explains the gas laws from molecular motion. Its postulates:`,
      { points: [R`A gas consists of a large number of tiny particles whose own volume is negligible compared with the volume of the container.`, R`The particles move randomly in straight lines and collide with each other and the walls; the collisions are perfectly elastic.`, R`There are no attractive or repulsive forces between particles (except during collisions).`, R`Pressure is due to collisions of the particles with the walls.`, R`The average kinetic energy of the particles is proportional to the absolute temperature.`] },
      { derive: R`Kinetic gas equation`, steps: [
        R`Consider N molecules of mass m in a cube; the momentum change at each wall collision and the collision rate give the force on the walls (see the Physics chapter on kinetic theory).`,
        R`Result: \[PV = \frac13mNu_{rms}^2\] where \(u_{rms}\) is the root-mean-square speed.`,
        R`Comparing with PV = nRT for one mole: the average kinetic energy per mole is \(\frac32RT\), and per molecule \(\frac32kT\) (k = R/N_A = 1.38 × 10⁻²³ J/K).`
      ] },
      { ex: { q: R`Find the total kinetic energy of 1 mol of a gas at 300 K.`,
        steps: [R`\(E = \frac32RT = 1.5\times8.314\times300\).`], ans: R`≈ 3741 J (the same for every gas at this temperature)` } },
      R`The theory explains each gas law. With more molecules (Avogadro) or a smaller volume (Boyle), more molecules hit each square metre of wall per second, so the pressure rises. Raising T raises the average kinetic energy, so the molecules hit harder and more often (Gay-Lussac). And because the molecules do not interact, each gas in a mixture behaves as if alone (Dalton).`,
      { check: { q: R`Two gases are at the same temperature. Do their molecules have the same average speed? The same average kinetic energy?`, ans: R`Same average kinetic energy, but lighter molecules move faster.` } }
    ] },

    { h: R`Molecular speeds`, t: [4], blocks: [
      R`Molecules in a gas have a spread of speeds, given by the <b>Maxwell–Boltzmann distribution</b>. Three characteristic speeds:`,
      { table: { head: [R`Speed`, R`Formula`, R`Ratio`], rows: [[R`Most probable \(u_{mp}\)`, R`\(\sqrt{\dfrac{2RT}{M}}\)`, R`1`], [R`Average \(u_{av}\)`, R`\(\sqrt{\dfrac{8RT}{\pi M}}\)`, R`1.128`], [R`Root mean square \(u_{rms}\)`, R`\(\sqrt{\dfrac{3RT}{M}}\)`, R`1.224`]] } },
      { fig: figSpeeds, cap: R`At higher temperature the curve flattens and shifts to higher speeds; the area (total number of molecules) stays the same.` },
      R`All three speeds increase as \(\sqrt T\) and decrease as \(1/\sqrt M\). Use M in kg/mol to get speeds in m/s.`,
      { ex: { q: R`Find the rms speed of N₂ at 300 K. At what temperature would O₂ have the same rms speed?`,
        steps: [R`\(u_{rms} = \sqrt{\dfrac{3\times8.314\times300}{0.028}}\).`, R`Equal speeds need equal T/M: \(T = 300\times\dfrac{32}{28}\).`], ans: R`≈ 517 m/s; ≈ 343 K` } },
      { ex: { q: R`Show that the rms speed of H₂ at 50 K equals that of O₂ at 800 K.`,
        steps: [R`\(u_{rms} \propto \sqrt{T/M}\): for H₂, √(50/2) = 5; for O₂, √(800/32) = 5.`], ans: R`Equal` } },
      { check: { q: R`By what factor must T increase to double u_rms?`, ans: R`4.` } },
      { derive: R`The three molecular speeds from the kinetic gas equation`, steps: [R`From \(PV = \tfrac{1}{3}mN\overline{u^2}\) and \(PV = nRT\), with \(mN = nM\): \(\overline{u^2} = \dfrac{3RT}{M}\), so \(u_{rms} = \sqrt{\dfrac{3RT}{M}}\).`, R`Averaging the Maxwell distribution gives \(u_{av} = \sqrt{\dfrac{8RT}{\pi M}}\), and its peak (the most probable speed) is at \(u_{mp} = \sqrt{\dfrac{2RT}{M}}\).`, R`Ratio: \(u_{mp} : u_{av} : u_{rms} = \sqrt{2} : \sqrt{8/\pi} : \sqrt{3} = 1 : 1.128 : 1.225\). All three scale as \(\sqrt{T/M}\).`] },
      { mistake: R`Using M in g/mol in \(\sqrt{3RT/M}\) with R = 8.314 J K⁻¹ mol⁻¹. The joule is kg m² s⁻², so M must be in kg/mol (0.028 for N₂, not 28); otherwise the speed comes out about 32 times too large.` }
    ] },

    { h: R`Real gases: deviation from ideal behaviour`, t: [5], blocks: [
      R`Real gases deviate from PV = nRT, especially at <b>high pressure and low temperature</b>. The deviation is measured by the <b>compressibility factor</b> \[Z = \frac{PV}{nRT} = \frac{V_{real}}{V_{ideal}}\] Z = 1 for an ideal gas.`,
      { fig: figZ, cap: R`For H₂ and He, Z > 1 at all pressures at room temperature. For N₂ and CO₂, Z dips below 1 at moderate pressure (attractions dominate), then rises above 1 at high pressure (molecular size dominates).` },
      { points: [R`<b>Z < 1:</b> the gas is more compressible than ideal; attractive forces dominate (easily liquefiable gases like CO₂, NH₃).`, R`<b>Z > 1:</b> less compressible; the finite size of molecules (repulsion) dominates.`, R`Two faulty assumptions of the ideal model cause this: molecules do have volume, and they do attract each other.`] },
      { ex: { q: R`1 mol of a gas at 0 °C and 100 atm occupies 0.2 L. Find Z and say which force dominates.`,
        steps: [R`\(Z = \dfrac{100\times0.2}{0.0821\times273}\).`], ans: R`Z ≈ 0.89 < 1: attractions dominate` } },
      { ex: { q: R`Why is Z for hydrogen greater than 1 at all pressures at room temperature, while for CO₂ it first falls below 1?`,
        steps: [R`H₂ molecules attract each other very weakly (small a), so the only important correction is their volume (b), which makes the gas harder to compress: Z > 1.`, R`CO₂ has strong attractions (large a). At moderate pressure these pull the molecules together (Z < 1); only at very high pressure does their own volume take over.`], ans: R`The balance between attraction (a) and size (b)` } },
      { check: { q: R`Under what conditions do real gases behave most nearly ideally?`, ans: R`Low pressure and high temperature.` } },
      { derive: R`Boyle temperature from the van der Waals equation`, steps: [R`For one mole at low pressure, expand the van der Waals equation: \(P = \dfrac{RT}{V - b} - \dfrac{a}{V^2} \approx \dfrac{RT}{V}\left(1 + \dfrac{b}{V}\right) - \dfrac{a}{V^2}\).`, R`So \(Z = \dfrac{PV}{RT} \approx 1 + \dfrac{1}{V}\left(b - \dfrac{a}{RT}\right)\).`, R`At low T the attraction term wins and Z < 1; at high T the size term wins and Z > 1. They balance, and the gas behaves ideally over a wide range of pressures, at the <b>Boyle temperature</b> \(T_B = \dfrac{a}{Rb}\).`] },
      { ex: { q: R`Estimate the Boyle temperature of nitrogen (a = 1.39 L² atm mol⁻², b = 0.0391 L mol⁻¹).`,
        steps: [R`\(T_B = \dfrac{a}{Rb} = \dfrac{1.39}{0.0821 \times 0.0391}\).`, R`\(= \dfrac{1.39}{3.21 \times 10^{-3}} = 433\) K.`],
        ans: R`about 433 K (the measured value is about 327 K: the formula gives the right size, not exact values)` } }
    ] },

    { h: R`The van der Waals equation`, t: [5], blocks: [
      R`Van der Waals (1873) corrected the ideal gas equation for both faults: \[\left(P + \frac{an^2}{V^2}\right)(V - nb) = nRT\]`,
      { points: [
        R`<b>Volume correction b</b> (L/mol): the molecules themselves occupy volume, so the free volume is V − nb. b is about four times the actual volume of the molecules in one mole, and measures molecular size.`,
        R`<b>Pressure correction a</b> (L² atm mol⁻²): attractions pull molecules back from the wall, so the measured pressure is less than the ideal one by \(an^2/V^2\). A larger a means stronger attractions and an easier-to-liquefy gas.`
      ] },
      { ex: { q: R`Find the pressure of 1 mol of CO₂ in 1 L at 300 K using the van der Waals equation (a = 3.59, b = 0.0427), and compare with the ideal value.`,
        steps: [R`\(P = \dfrac{nRT}{V - nb} - \dfrac{an^2}{V^2} = \dfrac{24.63}{0.9573} - 3.59\).`], ans: R`≈ 22.1 atm, versus 24.6 atm for an ideal gas` } },
      { adv: R`At low pressure, Z ≈ 1 + (b − a/RT)·(P/RT)·… so Z < 1 when a/RT > b. The <b>Boyle temperature</b> \(T_B = \dfrac{a}{Rb}\) is where a real gas obeys Boyle's law over a wide range. The <b>critical constants</b> are \(T_c = \dfrac{8a}{27Rb}\), \(P_c = \dfrac{a}{27b^2}\), \(V_c = 3b\). For CO₂, \(T_c\) ≈ 303 K: above it, CO₂ cannot be liquefied however much it is compressed. A gas must be cooled below \(T_c\) before pressure can liquefy it.` },
      { ex: { q: R`The van der Waals constants are: NH₃ a = 4.17, b = 0.037; N₂ a = 1.39, b = 0.039 (L, atm, mol units). Which is more easily liquefied, and which has the larger molecules?`,
        steps: [R`a measures attraction: NH₃ (hydrogen bonding) has the larger a, so it liquefies more easily.`, R`b measures size: N₂ has the slightly larger b.`], ans: R`NH₃ liquefies more easily; N₂ molecules are slightly larger` } },
      R`Liquefaction of gases uses these ideas. Ammonia and carbon dioxide (large a, high T_c) are liquefied simply by compressing them at room temperature. Oxygen, nitrogen and hydrogen have critical temperatures far below room temperature, so they must first be cooled, for example by letting the compressed gas expand through a nozzle (the Joule–Thomson effect), before pressure can turn them into liquids.`,
      { check: { q: R`Which gas has the larger value of a: NH₃ or He?`, ans: R`NH₃ (strong intermolecular forces, including hydrogen bonding).` } },
      { fig: D.row([
          [D.svg(220, 140, [
            D.line(200, 10, 200, 130, { color: 'k', w: 3 }), D.text(206, 120, 'wall', { size: 10, anchor: 'start' }),
            D.circle(176, 70, 9, { color: 'r', fill: 'soft', w: 1.4 }), D.arrow(186, 70, 196, 70, { color: 'r', w: 1.6, head: 5 }),
            D.circle(130, 40, 9, { color: 'b', fill: 'soft', w: 1.2 }), D.circle(122, 76, 9, { color: 'b', fill: 'soft', w: 1.2 }), D.circle(140, 106, 9, { color: 'b', fill: 'soft', w: 1.2 }), D.circle(60, 60, 9, { color: 'b', fill: 'soft', w: 1.2 }), D.circle(80, 100, 9, { color: 'b', fill: 'soft', w: 1.2 }), D.circle(90, 30, 9, { color: 'b', fill: 'soft', w: 1.2 }),
            D.arrow(168, 64, 145, 50, { color: 'g', w: 1.3, head: 5 }), D.arrow(167, 72, 140, 75, { color: 'g', w: 1.3, head: 5 }), D.arrow(169, 77, 153, 98, { color: 'g', w: 1.3, head: 5 }),
            D.text(70, 132, 'pulled back by neighbours', { size: 10, color: 'g' })
          ], 'pressure correction'), 'P(real) is lower: add an²/V²'],
          [D.svg(220, 140, [
            D.circle(90, 70, 40, { color: 'o', w: 1.4, dash: '5 4', fill: 'soft' }),
            D.circle(90, 70, 20, { color: 'r', fill: 'soft', w: 1.6 }), D.circle(130, 70, 20, { color: 'b', fill: 'soft', w: 1.6 }),
            D.line(90, 70, 110, 70, { color: 'k', w: 1 }), D.text(100, 63, 'r', { size: 11 }),
            D.arrow(90, 70, 62, 42, { color: 'o', w: 1.2, head: 5 }), D.text(64, 58, '2r', { size: 11, color: 'o', anchor: 'end' }),
            D.text(160, 24, 'no other centre', { size: 10, color: 'o' }), D.text(160, 36, 'can enter here', { size: 10, color: 'o' })
          ], 'excluded volume'), 'V(free) is less: subtract nb']
        ]), cap: R`Left: a molecule about to hit the wall has neighbours only on one side, so it is pulled back and strikes more gently. The loss is proportional to the number of molecules hitting the wall and to the number pulling each back, both proportional to n/V, hence the correction an²/V². Right: two molecules of radius r cannot have their centres closer than 2r, so each pair shuts out a sphere of radius 2r. Per molecule that is four times the molecule's own volume, and b is this excluded volume per mole.` },
      { derive: R`Critical constants from the van der Waals equation`, steps: [R`At the critical point the isotherm has a horizontal point of inflection: \(\dfrac{\partial P}{\partial V} = 0\) and \(\dfrac{\partial^2 P}{\partial V^2} = 0\), with \(P = \dfrac{RT}{V - b} - \dfrac{a}{V^2}\) for one mole.`, R`\(-\dfrac{RT}{(V - b)^2} + \dfrac{2a}{V^3} = 0\) and \(\dfrac{2RT}{(V - b)^3} - \dfrac{6a}{V^4} = 0\). Dividing one by the other gives \(\dfrac{V - b}{2} = \dfrac{V}{3}\), so \(V_c = 3b\).`, R`Substituting back: \(T_c = \dfrac{8a}{27Rb}\) and \(P_c = \dfrac{a}{27b^2}\). These give \(Z_c = \dfrac{P_cV_c}{RT_c} = \dfrac{3}{8} = 0.375\) for every van der Waals gas (real gases give about 0.29).`] },
      { fig: D.plot({ w: 420, h: 250, x: [0.3, 4], y: [0, 1.75], xlabel: 'V', ylabel: 'P', xticks: [], yticks: [],
          fns: (function () {
            function vdw(t) { return function (v) { return 8 * t / (3 * v - 1) - 3 / (v * v); }; }
            function sat(t, ps, vl, vg) { var f = vdw(t); return function (v) { return v < vl || v > vg ? f(v) : ps; }; }
            return [{ f: vdw(1.2), from: 0.5, to: 4, color: 'r', w: 1.8 }, { f: vdw(1.0), from: 0.5, to: 4, color: 'o', w: 1.8 },
              { f: sat(0.9, 0.647, 0.603, 2.349), from: 0.5, to: 4, color: 'b', w: 1.8, steps: 600 }, { f: sat(0.85, 0.504, 0.553, 3.128), from: 0.5, to: 4, color: 'c', w: 1.8, steps: 600 }];
          })(),
          extra: function (X, Y) {
            var dome = [[0.553, 0.504], [0.603, 0.647], [0.69, 0.812], [1, 1], [1.6, 0.812], [2.349, 0.647], [3.128, 0.504]].map(function (p) { return [X(p[0]), Y(p[1])]; });
            return [D.poly(dome, { color: 'm', w: 1, dash: '3 3' }), D.dot(X(1), Y(1), { r: 4, color: 'o' })];
          },
          texts: [{ x: 1.15, y: 1.1, s: 'critical point', size: 11, color: 'o', anchor: 'start' }, { x: 1.55, y: 0.36, s: 'liquid + vapour', size: 11, color: 'm' }, { x: 3.4, y: 1.05, s: 'T > Tc: gas only', size: 10, color: 'r' }, { x: 3.4, y: 0.25, s: 'T < Tc', size: 10, color: 'c' }, { x: 0.42, y: 1.55, s: 'liquid', size: 10, color: 'b', anchor: 'start' }],
          label: 'Isotherms of a real gas near its critical point' }), cap: R`Andrews' isotherms (here drawn from the van der Waals equation in reduced units). Below the critical temperature, compressing the gas eventually starts condensation: the pressure stays constant (the flat part) while liquid and vapour coexist, then rises steeply once all is liquid. At the critical temperature the flat part shrinks to a single point; above it, no pressure can liquefy the gas.` },
      { ex: { q: R`Estimate the critical temperature of CO₂ from its van der Waals constants (a = 3.59 L² atm mol⁻², b = 0.0427 L mol⁻¹).`,
        steps: [R`\(T_c = \dfrac{8a}{27Rb} = \dfrac{8 \times 3.59}{27 \times 0.0821 \times 0.0427}\).`, R`\(= \dfrac{28.7}{0.0947} = 303\) K, close to the measured 304 K (31 °C).`],
        ans: R`about 303 K: CO₂ cannot be liquefied by pressure alone above about 31 °C` } }
    ] },

    { h: R`Intermolecular forces`, t: [6], blocks: [
      R`<b>Intermolecular forces</b> are the attractions between molecules (much weaker than covalent bonds within molecules). Collectively they are called van der Waals forces, plus hydrogen bonding:`,
      { table: { head: [R`Force`, R`Between`, R`Energy varies as`, R`Example`], rows: [
        [R`London (dispersion)`, R`all molecules, including non-polar: temporary (instantaneous) dipoles induce dipoles`, R`\(1/r^6\)`, R`noble gases, I₂, CH₄`],
        [R`Dipole–dipole`, R`polar molecules with permanent dipoles`, R`\(1/r^3\) (fixed), \(1/r^6\) (rotating)`, R`HCl, SO₂`],
        [R`Dipole–induced dipole`, R`a polar molecule and a non-polar one`, R`\(1/r^6\)`, R`HCl with Ar`],
        [R`Hydrogen bonding`, R`H bonded to N, O or F, attracted to another N, O or F`, R`strong, ~10–40 kJ/mol`, R`H₂O, NH₃, HF`]] } },
      { fig: figIMF, cap: R`Two molecules attract at moderate distances and repel strongly when pushed together; the balance gives a potential-energy well.` },
      R`<b>Effect on properties:</b> stronger intermolecular forces give higher boiling and melting points, lower vapour pressure, higher viscosity and surface tension. London forces grow with the size (polarisability) of the molecule: boiling points rise from F₂ to I₂, and from CH₄ to C₄H₁₀. Water's unusually high boiling point comes from hydrogen bonding.`,
      R`<b>Thermal energy versus intermolecular forces</b> decides the state: when forces dominate, the substance is solid or liquid; when thermal energy dominates, it is a gas.`,
      { ex: { q: R`Arrange CH₄, SiH₄, GeH₄ and SnH₄ in order of increasing boiling point, and explain why HF boils higher than HCl.`,
        steps: [R`The group 14 hydrides are non-polar; London forces grow with size and number of electrons: CH₄ < SiH₄ < GeH₄ < SnH₄.`, R`HF molecules form strong hydrogen bonds; HCl has only dipole–dipole and London forces.`], ans: R`CH₄ < SiH₄ < GeH₄ < SnH₄; hydrogen bonding in HF` } },
      { check: { q: R`Why does H₂O (M = 18) boil at 100 °C while H₂S (M = 34) boils at −60 °C?`, ans: R`Water molecules are linked by strong hydrogen bonds; H₂S has only weaker dipole–dipole and London forces.` } }
    ] },

    { h: R`The liquid state: vapour pressure`, t: [7], blocks: [
      R`Molecules at the surface of a liquid with enough energy escape into the vapour (evaporation). In a closed container, evaporation and condensation reach equilibrium; the pressure of the vapour then is the liquid's <b>vapour pressure</b>. It increases with temperature and is lower for liquids with stronger intermolecular forces.`,
      { fig: figVP, cap: R`A liquid boils when its vapour pressure equals the external pressure. At 1 atm (760 mm Hg) this is its normal boiling point.` },
      R`<b>Boiling point:</b> the temperature at which the vapour pressure equals the external pressure. At 1 atm it is the normal boiling point (at 1 bar, the standard boiling point). At high altitude (lower pressure) water boils below 100 °C, so food takes longer to cook; in a pressure cooker (higher pressure) it boils above 100 °C, so food cooks faster.`,
      { ex: { q: R`Arrange acetone, ethanol and water in order of decreasing vapour pressure at 25 °C.`,
        steps: [R`Acetone has no O–H, so no hydrogen bonds between its molecules; ethanol has one O–H per molecule; water can form up to four hydrogen bonds per molecule.`], ans: R`Acetone > ethanol > water` } },
      { check: { q: R`Which has the higher vapour pressure at room temperature: diethyl ether or water?`, ans: R`Diethyl ether (weaker intermolecular forces, lower boiling point).` } },
      { derive: R`Why vapour pressure rises steeply with temperature`, steps: [R`Only molecules with kinetic energy above some threshold E can escape from the liquid surface. The fraction of molecules with that much energy is roughly proportional to \(e^{-E/RT}\) (per mole).`, R`Raising T increases this fraction exponentially, so evaporation speeds up sharply. The vapour pressure, set by the balance of evaporation and condensation, rises in the same way.`, R`Taking logarithms gives \(\ln p = -\dfrac{\Delta_{vap}H}{RT} + C\): a plot of ln p against 1/T is a straight line of slope \(-\Delta_{vap}H/R\). A liquid boils when its vapour pressure equals the external pressure.`] },
      { ex: { q: R`Water boils at 100 °C at 1 atm. Why does it boil at about 70 °C at the top of Mount Everest, and why does a pressure cooker cook food faster?`,
        steps: [R`On Everest the air pressure is about one-third of an atmosphere. Water's vapour pressure reaches that value at about 70 °C, so it boils there, and food cooks slowly at this lower temperature.`, R`A pressure cooker raises the pressure above the water to about 2 atm. Water must reach about 120 °C before its vapour pressure matches this, so food cooks at a higher temperature.`],
        ans: R`boiling point is the temperature where vapour pressure equals the outside pressure` } }
    ] },

    { h: R`Surface tension and viscosity`, t: [7], blocks: [
      R`<b>Surface tension</b> γ: a molecule inside a liquid is pulled equally in all directions, but one at the surface is pulled inward. The surface behaves like a stretched membrane and tries to shrink to the smallest area. γ is the force per unit length acting along the surface (N/m), or the energy needed to increase the surface area by 1 m² (J/m²). It explains spherical drops, capillary rise, and why some insects walk on water. Surface tension <b>decreases</b> as temperature rises (molecules have more kinetic energy) and is lowered by detergents.`,
      R`<b>Viscosity</b> η: the resistance of a liquid to flow, due to friction between layers moving at different speeds. The force between layers is \(F = \eta A\dfrac{dv}{dx}\) (η in Pa s; 1 poise = 0.1 Pa s). Liquids with strong intermolecular forces (glycerol, honey) are very viscous. Viscosity <b>decreases</b> as temperature rises.`,
      { table: { head: [R`Liquid (20 °C)`, R`Surface tension (N/m)`, R`Viscosity (mPa s)`], rows: [[R`Water`, R`0.073`, R`1.0`], [R`Ethanol`, R`0.022`, R`1.2`], [R`Glycerol`, R`0.063`, R`1490`], [R`Mercury`, R`0.487`, R`1.55`]] } },
      { ex: { q: R`How high does water rise in a clean glass capillary of radius 0.5 mm? (γ = 0.073 N/m, contact angle 0°)`,
        steps: [R`\(h = \dfrac{2\gamma\cos\theta}{r\rho g} = \dfrac{2\times0.073}{0.0005\times1000\times9.8}\).`], ans: R`≈ 3.0 cm` } },
      { ex: { q: R`Why is glycerol about 1500 times as viscous as water?`,
        steps: [R`Each glycerol molecule has three –OH groups, so it forms many hydrogen bonds with its neighbours. Its chains of molecules tangle and hold together strongly, resisting flow.`], ans: R`Extensive hydrogen bonding between large molecules` } },
      { tip: R`Both surface tension and viscosity fall as temperature rises, because faster-moving molecules escape each other's attractions more easily.` },
      { check: { q: R`Why are falling raindrops nearly spherical?`, ans: R`Surface tension minimises the surface area, and a sphere has the smallest area for a given volume.` } },
      { fig: D.svg(380, 200, [
          D.rect(40, 120, 200, 66, { color: 'b', fill: 'soft', w: 0.01 }), D.line(36, 100, 36, 188, { color: 'k', w: 1.6 }), D.line(244, 100, 244, 188, { color: 'k', w: 1.6 }), D.line(36, 188, 244, 188, { color: 'k', w: 1.6 }),
          D.rect(131, 62, 18, 60, { color: 'b', fill: 'soft', w: 0.01 }),
          D.line(130, 24, 130, 170, { color: 'k', w: 1.6 }), D.line(150, 24, 150, 170, { color: 'k', w: 1.6 }),
          D.path('M131 58 Q140 72 149 58', { color: 'b', w: 1.6 }),
          D.arrow(134, 66, 134, 40, { color: 'r', w: 1.6, head: 5 }), D.arrow(146, 66, 146, 40, { color: 'r', w: 1.6, head: 5 }), D.text(140, 34, 'γ', { size: 13, color: 'r', bold: true }),
          D.arrow(140, 86, 140, 112, { color: 'g', w: 1.6, head: 5 }), D.text(124, 104, 'mg', { size: 11, color: 'g', anchor: 'end' }),
          D.arrow(172, 120, 172, 62, { color: 'm', w: 1.2, head: 5, both: true }), D.text(180, 94, 'h', { size: 13, color: 'm', anchor: 'start' }),
          D.text(258, 60, 'upward pull of the surface:', { size: 11, color: 'r', anchor: 'start' }), D.text(258, 76, '2πr γ cos θ', { size: 11, color: 'r', anchor: 'start' }),
          D.text(258, 110, 'weight of the column:', { size: 11, color: 'g', anchor: 'start' }), D.text(258, 126, 'πr²h ρ g', { size: 11, color: 'g', anchor: 'start' })
        ], 'Capillary rise'), cap: R`Water wets glass, so its surface curves up at the walls and the surface tension along the circle of contact pulls the liquid upwards. The column rises until the weight of the raised liquid balances this pull.` },
      { derive: R`Height of capillary rise`, steps: [R`The surface meets the tube wall along a circle of length \(2\pi r\). The surface tension acts along the surface at the contact angle θ to the wall, so the upward force is \(2\pi r\gamma\cos\theta\).`, R`The raised column has volume \(\pi r^2h\) and weight \(\pi r^2h\rho g\).`, R`At equilibrium: \(2\pi r\gamma\cos\theta = \pi r^2h\rho g\), so \(h = \dfrac{2\gamma\cos\theta}{r\rho g}\). A narrower tube gives a higher rise; for mercury θ is greater than 90°, cos θ is negative, and the level is depressed.`] }
    ] }
  ],
  summary: [
    R`Boyle PV = const; Charles V ∝ T; Gay-Lussac P ∝ T; Avogadro V ∝ n; absolute zero −273.15 °C.`,
    R`PV = nRT (R = 8.314 J K⁻¹ mol⁻¹ = 0.0821 L atm K⁻¹ mol⁻¹); d = PM/RT.`,
    R`Dalton: P = Σpᵢ, pᵢ = xᵢP; dry gas = total − aqueous tension.`,
    R`Graham: r₁/r₂ = √(M₂/M₁).`,
    R`Kinetic theory: PV = ⅓mNu²_rms; KE = (3/2)RT per mole; u_mp : u_av : u_rms = 1 : 1.128 : 1.224.`,
    R`Real gases: Z = PV/nRT; Z < 1 attractions, Z > 1 size; ideal at low P, high T.`,
    R`van der Waals: (P + an²/V²)(V − nb) = nRT; T_B = a/Rb, T_c = 8a/27Rb.`,
    R`Intermolecular forces: London, dipole–dipole, dipole–induced dipole, H-bonding; stronger forces raise b.p., viscosity and surface tension.`,
    R`Liquids: vapour pressure rises with T; boils when VP = external P; surface tension and viscosity fall with T.`,
    R`Graham: the NH₄Cl ring forms where the distances travelled are in the ratio √(M_HCl/M_NH₃); u_rms is equal for gases with equal T/M.`
  ],
  refs: [
    { t: R`OpenStax Chemistry 2e, §9.2 Relating Pressure, Volume, Amount, and Temperature: The Ideal Gas Law`, url: 'https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law' },
    { t: R`OpenStax Chemistry 2e, §9.4 Effusion and Diffusion of Gases`, url: 'https://openstax.org/books/chemistry-2e/pages/9-4-effusion-and-diffusion-of-gases' },
    { t: R`OpenStax Chemistry 2e, §9.5 The Kinetic-Molecular Theory`, url: 'https://openstax.org/books/chemistry-2e/pages/9-5-the-kinetic-molecular-theory' },
    { t: R`OpenStax Chemistry 2e, §9.6 Non-Ideal Gas Behavior`, url: 'https://openstax.org/books/chemistry-2e/pages/9-6-non-ideal-gas-behavior' },
    { t: R`OpenStax Chemistry 2e, §10.1 Intermolecular Forces`, url: 'https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces' },
    { t: R`OpenStax Chemistry 2e, §10.2 Properties of Liquids`, url: 'https://openstax.org/books/chemistry-2e/pages/10-2-properties-of-liquids' }
  ]
});
})();
