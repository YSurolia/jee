// Book chapter: Equilibrium (chemical and ionic). Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- figures ----------
var figApproach = D.row([
  [D.plot({ w: 230, h: 180, x: [0, 5], y: [0, 1.1], xlabel: 't', ylabel: 'conc.', mathLabels: false, xticks: [[2.2, 't_{eq}']], yticks: [],
    fns: [{ f: function (t) { return 0.3 + 0.7 * Math.exp(-1.2 * t); }, color: 'b', label: 'reactants', lx: 3, ly: 0.4, math: false }, { f: function (t) { return 0.7 * (1 - Math.exp(-1.2 * t)); }, color: 'r', label: 'products', lx: 3, ly: 0.76, math: false }],
    segs: [{ x1: 2.2, y1: 0, x2: 2.2, y2: 1.05, color: 'm', dash: '3 3', w: 1 }], label: 'concentrations approach equilibrium' }), 'concentrations become constant'],
  [D.plot({ w: 230, h: 180, x: [0, 5], y: [0, 1.1], xlabel: 't', ylabel: 'rate', mathLabels: false, xticks: [[2.2, 't_{eq}']], yticks: [],
    fns: [{ f: function (t) { return 0.35 + 0.65 * Math.exp(-1.3 * t); }, color: 'b', label: 'forward', lx: 0.25, ly: 0.95, math: false }, { f: function (t) { return 0.35 * (1 - Math.exp(-1.3 * t)); }, color: 'r', label: 'backward', lx: 0.6, ly: 0.12, math: false }],
    segs: [{ x1: 2.2, y1: 0, x2: 2.2, y2: 1.05, color: 'm', dash: '3 3', w: 1 }], label: 'rates become equal' }), 'forward rate = backward rate']
]);

var figQK = D.svg(420, 110, [
  D.line(30, 55, 390, 55, { w: 2 }), D.line(210, 40, 210, 70, { color: 'k', w: 2.4 }), D.text(210, 86, 'Q = K: equilibrium', { size: 11, math: false }),
  D.arrow(60, 30, 190, 30, { color: 'g', w: 1.6, head: 7 }), D.text(115, 16, 'Q < K: forward reaction raises Q', { size: 11, math: false, color: 'g' }),
  D.arrow(360, 30, 230, 30, { color: 'r', w: 1.6, head: 7 }), D.text(305, 16, 'Q > K: backward reaction lowers Q', { size: 11, math: false, color: 'r' }),
  D.text(40, 72, 'Q smaller', { size: 10, math: false, color: 'm', anchor: 'start' }), D.text(380, 72, 'Q larger', { size: 10, math: false, color: 'm', anchor: 'end' })
], 'Comparing Q with K predicts the direction of reaction');

var figLeChat = D.plot({
  w: 420, h: 210, x: [0, 10], y: [0, 1.2], xlabel: 't', ylabel: 'conc.', mathLabels: false, xticks: [[4, 'H₂ added']], yticks: [],
  fns: [{ f: function (t) { return t < 4 ? 0.4 : 0.4 + 0.35 * Math.exp(-0.9 * (t - 4)) + 0.15; }, from: 0, to: 10, color: 'b', label: 'H₂', lx: 8.5, ly: 0.64, math: false, steps: 500 },
    { f: function (t) { return t < 4 ? 0.4 : 0.4 - 0.15 * (1 - Math.exp(-0.9 * (t - 4))); }, from: 0, to: 10, color: 'p', label: 'I₂', lx: 8.5, ly: 0.2, math: false, steps: 500 },
    { f: function (t) { return t < 4 ? 0.8 : 0.8 + 0.3 * (1 - Math.exp(-0.9 * (t - 4))); }, from: 0, to: 10, color: 'r', label: 'HI', lx: 8.5, ly: 1.15, math: false, steps: 500 }],
  label: "Adding H2 to H2 + I2 = 2HI: the equilibrium shifts to use up some of it"
});

var figPH = D.svg(440, 90, [
  '<defs><linearGradient id="ph-grad" x1="0" x2="1"><stop offset="0" stop-color="#d33"/><stop offset="0.3" stop-color="#f90"/><stop offset="0.5" stop-color="#3b3"/><stop offset="0.75" stop-color="#36c"/><stop offset="1" stop-color="#639"/></linearGradient></defs>',
  '<rect x="20" y="20" width="400" height="24" rx="4" fill="url(#ph-grad)"/>',
  [0, 2, 4, 6, 7, 8, 10, 12, 14].map(function (v) { var x = 20 + v / 14 * 400; return D.line(x, 44, x, 50, { w: 1.2 }) + D.text(x, 60, String(v), { size: 10, math: false }); }).join(''),
  D.text(60, 80, 'acidic', { size: 11, math: false, color: 'r' }), D.text(220, 80, 'neutral (7 at 298 K)', { size: 11, math: false, color: 'g' }), D.text(380, 80, 'basic', { size: 11, math: false, color: 'b' })
], 'The pH scale');

var figTitr = D.plot({
  w: 400, h: 220, x: [0, 50], y: [0, 14], xlabel: 'volume of NaOH added (mL)', ylabel: 'pH', mathLabels: false, xticks: [[25, '25']], yticks: [[7, '7']],
  fns: [{ f: function (v) { var a = 0.1 * 25, b = 0.1 * v, tot = (25 + v) / 1000 * 1000; if (Math.abs(a - b) < 1e-9) return 7; if (b < a) return -Math.log10((a - b) / (25 + v) * 1000 / 1000); return 14 + Math.log10((b - a) / (25 + v)); }, from: 0, to: 50, color: 'r', steps: 600, label: 'strong acid + strong base', lx: 28, ly: 4, math: false },
    { f: function (v) { var Ka = 1.8e-5, a = 2.5, b = 0.1 * v; if (v < 0.05) return 2.87; if (b < a - 1e-6) return -Math.log10(Ka) + Math.log10(b / (a - b)); if (Math.abs(b - a) < 1e-6) return 8.72; return 14 + Math.log10((b - a) / (25 + v)); }, from: 0, to: 50, color: 'b', steps: 600, dash: '6 4', label: 'weak acid', lx: 3, ly: 6.6, math: false }],
  label: 'Titration curves of 25 mL of 0.1 M acid with 0.1 M NaOH'
});

var figSpecies = D.plot({ w: 340, h: 210, x: [1.5, 8], y: [0, 1.1], noOrigin: true, xlabel: 'pH', mathLabels: false, xticks: [[2, '2'], [4.74, '4.74'], [7, '7']], yticks: [[0.5, '0.5'], [1, '1']],
  fns: [{ f: function (p) { return 1 / (1 + Math.pow(10, p - 4.74)); }, color: 'b', w: 2, label: 'CH₃COOH', lx: 2.0, ly: 0.9, math: false }, { f: function (p) { return 1 / (1 + Math.pow(10, 4.74 - p)); }, color: 'o', w: 2, label: 'CH₃COO⁻', lx: 6.2, ly: 0.9, math: false }],
  segs: [{ x1: 4.74, y1: 0, x2: 4.74, y2: 0.5, color: 'm', w: 1, dash: '3 3' }, { x1: 3.74, y1: 0, x2: 3.74, y2: 1.05, color: 'g', w: 1, dash: '2 4' }, { x1: 5.74, y1: 0, x2: 5.74, y2: 1.05, color: 'g', w: 1, dash: '2 4' }],
  texts: [{ x: 4.74, y: 1.04, s: 'buffer range pKₐ ± 1', color: 'g', size: 10 }], label: 'Fractions of acetic acid and acetate against pH' });

// ---------- chapter text ----------
JEE.book('chemistry', 'equilibrium', {
  intro: [
    R`Many processes stop before they are complete, not because they stop happening but because the reverse process catches up. In a sealed bottle of soda, CO₂ keeps escaping from the liquid and dissolving back at equal rates. This balanced state is <b>equilibrium</b>.`,
    R`This chapter treats equilibrium in physical and chemical processes, the law of mass action with K_c and K_p, the reaction quotient, Le Chatelier's principle, and then ionic equilibria: acids and bases, ionisation constants, pH, the common-ion effect, salt hydrolysis, buffers and the solubility product.`
  ],
  sections: [
    { h: R`Equilibrium in physical processes`, t: [0], blocks: [
      R`Equilibrium is <b>dynamic</b>: the forward and backward processes keep going at equal rates, so no net change is seen. Examples of physical equilibria:`,
      { points: [R`<b>Solid ⇌ liquid:</b> ice and water at 0 °C and 1 atm (the normal melting point); the amounts stay constant.`, R`<b>Liquid ⇌ vapour:</b> water in a closed vessel reaches a constant vapour pressure.`, R`<b>Solid ⇌ vapour:</b> iodine or camphor in a closed vessel (sublimation).`, R`<b>Solid ⇌ solution:</b> a saturated sugar solution with excess sugar; radioactive sugar added to it spreads into both phases, proving the exchange continues.`, R`<b>Gas ⇌ solution:</b> CO₂ dissolved in soda under pressure (Henry's law).`] },
      R`<b>General features:</b> equilibrium is possible only in a closed system at a given temperature; both opposing processes occur at the same rate; all measurable properties are constant; and at equilibrium some quantity has a fixed value at a given temperature (vapour pressure, solubility, the ratio [gas in solution]/[gas above]).`,
      R`Other physical equilibria work the same way. At 0 °C and 1 atm, ice and water coexist: melting and freezing happen at equal rates. In a saturated sugar solution, sugar dissolves and crystallises at equal rates. A soda bottle holds CO₂ in equilibrium between the gas above and the solution below; opening it upsets the balance and the gas escapes.`,
      { check: { q: R`Why does the level of water in a sealed bottle stay constant though evaporation never stops?`, ans: R`Condensation occurs at the same rate as evaporation: a dynamic equilibrium.` } },
      { fig: D.plot({ w: 360, h: 200, x: [0, 10], y: [0, 1.25], xlabel: 'time', ylabel: 'rate', mathLabels: false, xticks: [], yticks: [],
          fns: [{ f: function () { return 1; }, color: 'b', w: 2, label: 'evaporation', lx: 1.6, ly: 1.1, math: false }, { f: function (t) { return 1 - Math.exp(-0.8 * t); }, color: 'o', w: 2, label: 'condensation', lx: 2.8, ly: 0.5, math: false }],
          segs: [{ x1: 5.5, y1: 0, x2: 5.5, y2: 1.18, color: 'm', w: 1, dash: '4 3' }],
          texts: [{ x: 7.8, y: 0.72, s: 'rates equal:', size: 11, color: 'm' }, { x: 7.8, y: 0.6, s: 'dynamic equilibrium', size: 11, color: 'm' }],
          label: 'Evaporation and condensation rates in a closed vessel' }), cap: R`Water is placed in a closed, evacuated flask. Evaporation starts at a steady rate; condensation starts at zero and grows as vapour builds up. When the two rates become equal, the amount of vapour stops changing: the vapour pressure has reached its equilibrium value, although molecules are still passing both ways.` },
      R`The equilibrium is <b>dynamic</b>, not static. This can be shown with isotopes: if a little D₂O is added to H₂O in equilibrium with its vapour, deuterium soon appears in the vapour as well, even though the total amounts in each phase stay the same. The same holds for a saturated solution in contact with undissolved solid: radioactive solid added to the mixture soon makes the solution radioactive.`,
      { ex: { q: R`A saturated solution of sugar in water is in contact with excess solid sugar. A few crystals of sugar containing radioactive ¹⁴C are added. What will be observed after some time, and what does it show?`,
        steps: [R`The concentration of the solution does not change, because it is already saturated.`, R`But radioactivity appears in the solution, and the radioactive crystals change shape.`], ans: R`Dissolution and crystallisation continue at equal rates: the equilibrium is dynamic` } }
    ] },

    { h: R`The law of chemical equilibrium`, t: [1], blocks: [
      R`For a reversible reaction in a closed vessel, the forward reaction slows as reactants are used up and the backward reaction speeds up as products build up, until the two rates are equal.`,
      { fig: figApproach, cap: R`At equilibrium, concentrations stop changing because the forward and backward rates have become equal.` },
      R`<b>Law of chemical equilibrium</b> (Guldberg and Waage's law of mass action): for \(aA + bB\rightleftharpoons cC + dD\) at equilibrium at a given temperature, \[K_c = \frac{[C]^c[D]^d}{[A]^a[B]^b}\] is a constant, the <b>equilibrium constant</b>. Its value depends only on temperature, not on the starting amounts.`,
      { points: [R`For the reverse reaction, K′ = 1/K.`, R`If the equation is multiplied by n, K′ = Kⁿ; for adding equations, multiply their K values.`, R`K is written with products on top; pure solids and liquids are left out (their "concentrations" are constant).`] },
      { ex: { q: R`1 mol each of H₂ and I₂ are heated in a 1 L flask; K_c = 50 for H₂ + I₂ ⇌ 2HI. Find the equilibrium amount of HI.`,
        steps: [R`At equilibrium: H₂ = I₂ = 1 − x, HI = 2x: \(\dfrac{(2x)^2}{(1 - x)^2} = 50\).`, R`Square root: \(\dfrac{2x}{1 - x} = 7.07\), so x = 0.78.`], ans: R`≈ 1.56 mol of HI` } },
      { points: [R`Reversing a reaction inverts K: K′ = 1/K.`, R`Multiplying the equation by n raises K to the power n: halving it gives √K.`, R`Adding two reactions multiplies their constants: K = K₁K₂.`, R`K depends only on temperature, not on starting amounts, pressure or catalysts.`] },
      { check: { q: R`For N₂ + 3H₂ ⇌ 2NH₃, K = 0.5. What is K for 2NH₃ ⇌ N₂ + 3H₂?`, ans: R`1/0.5 = 2.` } },
      { derive: R`Equilibrium constants of related reactions`, steps: [R`Reverse the reaction: products and reactants swap places in the expression, so \(K' = \dfrac1K\).`, R`Multiply every coefficient by n: every concentration term is raised to the power n, so \(K' = K^n\). For example, halving the equation gives \(\sqrt K\).`, R`Add two reactions: the expressions multiply, so \(K = K_1K_2\). (Subtracting reactions divides the constants.)`] },
      { ex: { q: R`For N₂ + 3H₂ ⇌ 2NH₃, K_c = K. Write K_c for (a) 2NH₃ ⇌ N₂ + 3H₂ (b) ½N₂ + 3/2 H₂ ⇌ NH₃ (c) NH₃ ⇌ ½N₂ + 3/2 H₂.`,
        steps: [R`(a) reversed: \(1/K\). (b) halved: \(K^{1/2}\). (c) halved and reversed: \(K^{-1/2}\).`], ans: R`(a) 1/K (b) √K (c) 1/√K` } }
    ] },

    { h: R`Kp and Kc`, t: [1], blocks: [
      R`For gaseous reactions it is convenient to use partial pressures: \(K_p = \dfrac{p_C^c\,p_D^d}{p_A^a\,p_B^b}\). Since p = (n/V)RT = [X]RT, \[K_p = K_c(RT)^{\Delta n_g}\] where \(\Delta n_g\) = moles of gaseous products − moles of gaseous reactants. Use R = 0.0821 L atm K⁻¹ mol⁻¹ (pressures in atm) or 0.0831 L bar K⁻¹ mol⁻¹ (bar).`,
      { ex: { q: R`For N₂O₄(g) ⇌ 2NO₂(g), K_c = 4.6 × 10⁻³ at 298 K. Find K_p.`,
        steps: [R`Δn_g = 2 − 1 = 1: K_p = 4.6 × 10⁻³ × 0.0821 × 298.`], ans: R`K_p ≈ 0.113` } },
      { derive: R`Relation between Kp and Kc`, steps: [R`For an ideal gas, p = (n/V)RT = [X]RT.`, R`Substitute each partial pressure into Kp: every concentration term brings a factor RT, raised to its coefficient.`, R`The factors collect to \((RT)^{\Delta n_g}\), where Δn_g = moles of gaseous products − moles of gaseous reactants: \(K_p = K_c(RT)^{\Delta n_g}\).`] },
      { check: { q: R`For which of these is K_p = K_c: H₂ + I₂ ⇌ 2HI, or PCl₅ ⇌ PCl₃ + Cl₂?`, ans: R`H₂ + I₂ ⇌ 2HI (Δn_g = 0).` } },
      R`Since \(\Delta n_g\) is the change in the number of moles of gas (products minus reactants), \(K_p = K_c\) whenever the number of gas molecules does not change, as in H₂ + I₂ ⇌ 2HI. When Δn_g is positive, K_p is larger than K_c (at temperatures where RT > 1 in the chosen units), and when it is negative, smaller. Always use R = 0.0821 L atm mol⁻¹ K⁻¹ when K_p is in atm and K_c in mol/L.`
    ] },

    { h: R`Homogeneous and heterogeneous equilibria`, t: [1], blocks: [
      R`In a <b>homogeneous</b> equilibrium all species are in the same phase (all gases: N₂ + 3H₂ ⇌ 2NH₃; all in solution: esterification). In a <b>heterogeneous</b> equilibrium more than one phase is present; pure solids and liquids are omitted from K:`,
      { points: [R`CaCO₃(s) ⇌ CaO(s) + CO₂(g): \(K_p = p_{CO_2}\).`, R`H₂O(l) ⇌ H₂O(g): \(K_p = p_{H_2O}\) (the vapour pressure).`, R`Ni(s) + 4CO(g) ⇌ Ni(CO)₄(g): \(K_c = \dfrac{[Ni(CO)_4]}{[CO]^4}\).`] },
      { ex: { q: R`Write K_p for CaCO₃(s) ⇌ CaO(s) + CO₂(g). What does it tell you?`,
        steps: [R`Pure solids are left out of the expression.`], ans: R`K_p = p(CO₂): at a given temperature the CO₂ pressure over the mixture has one fixed value, whatever the amounts of the solids` } },
      { check: { q: R`Write K_c for Ag₂O(s) + 2HNO₃(aq) ⇌ 2AgNO₃(aq) + H₂O(l).`, ans: R`\(K_c = [AgNO_3]^2/[HNO_3]^2\).` } },
      { ex: { q: R`Write K_p for 3Fe(s) + 4H₂O(g) ⇌ Fe₃O₄(s) + 4H₂(g) and for NH₄HS(s) ⇌ NH₃(g) + H₂S(g).`,
        steps: [R`Pure solids have constant "concentration" and are left out of the expression.`], ans: R`\(K_p = \dfrac{p_{H_2}^4}{p_{H_2O}^4}\); \(K_p = p_{NH_3}\,p_{H_2S}\)` } },
      R`The second case is a useful one: if solid NH₄HS alone decomposes, NH₃ and H₂S are formed in equal amounts, so each has half the total pressure P and \(K_p = (P/2)^2 = P^2/4\).`
    ] },

    { h: R`Applications of equilibrium constants`, t: [1], blocks: [
      { points: [R`<b>Extent of reaction:</b> K > 10³: products predominate (nearly complete); K < 10⁻³: reactants predominate (hardly proceeds); in between: appreciable amounts of both.`, R`<b>Direction of reaction</b> (using Q, next section).`, R`<b>Equilibrium concentrations</b> from initial amounts, using an ICE (initial–change–equilibrium) table.`] },
      { tip: R`ICE tables: write the initial amounts, the changes in the ratio of the coefficients (−x, −x, +2x…), and the equilibrium amounts; then substitute into K. If K is very small, x ≪ initial amounts and the algebra simplifies.` },
      { ex: { q: R`PCl₅ ⇌ PCl₃ + Cl₂ is 50% dissociated at a total pressure of 1 atm. Find K_p.`,
        steps: [R`Start with 1 mol PCl₅: at equilibrium 1 − α, α, α; total 1 + α.`, R`\(K_p = \dfrac{\left(\frac{\alpha}{1+\alpha}P\right)^2}{\frac{1-\alpha}{1+\alpha}P} = \dfrac{\alpha^2P}{1 - \alpha^2} = \dfrac{0.25}{0.75}\).`], ans: R`K_p = 1/3 atm` } },
      { check: { q: R`K for a reaction is 10⁻³⁰. Will you get much product?`, ans: R`No: the reaction hardly proceeds.` } },
      R`The size of K tells us how far a reaction goes but nothing about how fast. A very large K (above about 10³) means the mixture at equilibrium is mostly products; a very small K (below about 10⁻³) means mostly reactants; values in between give appreciable amounts of both. The reaction of H₂ and O₂ has an enormous K at room temperature, yet a mixture of the two gases can be kept for years without reacting, because the rate is negligible without a spark or catalyst.`,
      { ex: { q: R`For 2SO₂ + O₂ ⇌ 2SO₃, K_c = 1.7 × 10²⁶ at 300 K. For N₂ + O₂ ⇌ 2NO, K_c = 4.8 × 10⁻³¹ at 298 K. What do these values tell us?`,
        steps: [R`The first K is huge: at equilibrium, SO₂ is almost completely converted to SO₃.`, R`The second is tiny: N₂ and O₂ in air hardly form any NO at room temperature.`], ans: R`The first lies far to the right, the second far to the left (though neither value says how fast equilibrium is reached)` } }
    ] },

    { h: R`The reaction quotient`, t: [2], blocks: [
      R`The <b>reaction quotient</b> Q has the same form as K but uses the concentrations at any moment (not necessarily at equilibrium). Comparing Q with K predicts the direction of change:`,
      { fig: figQK, cap: R`If Q < K, the reaction proceeds forward to make more products; if Q > K, it proceeds backward; if Q = K, it is at equilibrium.` },
      { ex: { q: R`For N₂ + 3H₂ ⇌ 2NH₃, K_c = 0.061 at 500 K. A mixture has [N₂] = 2, [H₂] = 1 and [NH₃] = 1 mol/L. Which way will it react?`,
        steps: [R`\(Q = \dfrac{1^2}{2\times1^3} = 0.5\).`, R`Q > K.`], ans: R`Backward: some NH₃ decomposes` } },
      R`Think of Q as a snapshot and K as the destination. Comparing them tells you which way the system must travel: if Q is smaller than K, there are too few products, so the forward reaction runs until Q grows to K; if Q is larger, the reverse reaction runs.`,
      { check: { q: R`If Q < K, which way does the reaction go?`, ans: R`Forward (towards products).` } },
      R`The reaction quotient Q has exactly the same form as K, but it uses the concentrations at any moment, not just at equilibrium. As a reaction proceeds, Q changes and approaches K. Comparing Q with K therefore predicts the direction: if Q < K there are too few products and the reaction moves forward; if Q > K there are too many and it moves backward; if Q = K nothing changes.`
    ] },

    { h: R`ΔG, ΔG° and equilibrium`, t: [2], blocks: [
      R`The Gibbs energy links thermodynamics with equilibrium: \[\Delta G = \Delta G^\circ + RT\ln Q\] At equilibrium ΔG = 0 and Q = K, so \[\Delta G^\circ = -RT\ln K = -2.303RT\log K\]`,
      { points: [R`ΔG° < 0 ⇒ K > 1 (products favoured).`, R`ΔG° > 0 ⇒ K < 1 (reactants favoured).`, R`At any moment, ΔG < 0 (Q < K) means the forward reaction is spontaneous.`] },
      { ex: { q: R`For a reaction at 300 K, ΔG° = −5.74 kJ/mol. Find K.`,
        steps: [R`\(\log K = \dfrac{5740}{2.303\times8.314\times300} = 1.0\).`], ans: R`K = 10` } },
      { ex: { q: R`A reaction has K = 10 at 298 K. Find ΔG°.`,
        steps: [R`ΔG° = −2.303RT log K = −2.303 × 8.314 × 298 × 1 J/mol.`], ans: R`≈ −5.7 kJ/mol (K > 1 means ΔG° < 0)` } },
      { check: { q: R`At equilibrium, what is ΔG?`, ans: R`Zero.` } },
      { fig: D.plot({ w: 360, h: 220, x: [0, 1], y: [0.3, 1.02], xlabel: 'extent of reaction', ylabel: 'G', mathLabels: false, noOrigin: true, xticks: [], yticks: [],
          fns: [{ f: function (x) { return 0.9 * (1 - x) + 0.6 * x + 0.25 * (x * Math.log(x) + (1 - x) * Math.log(1 - x)); }, from: 0.003, to: 0.997, color: 'b', w: 2.2 }],
          pts: [{ x: 0.769, y: 0.534, color: 'r' }],
          segs: [{ x1: 0.769, y1: 0.3, x2: 0.769, y2: 0.534, color: 'r', w: 1, dash: '3 3' }],
          texts: [{ x: 0.02, y: 0.95, s: 'pure reactants', size: 11, anchor: 'start' }, { x: 0.99, y: 0.66, s: 'pure products', size: 11, anchor: 'end' }, { x: 0.36, y: 0.47, s: 'Q < K: G falls going forward', size: 11, color: 'g' }, { x: 0.76, y: 0.43, s: 'minimum G', size: 11, color: 'r', anchor: 'end' }],
          label: 'Gibbs energy of a reaction mixture against extent of reaction' }), cap: R`The Gibbs energy of the mixture is lowest at an intermediate composition, the equilibrium point. From either side the mixture moves downhill in G towards it. The minimum is not at pure products because mixing reactants with products itself lowers G.` },
      { derive: R`ΔG = ΔG° + RT ln Q and ΔG° = −RT ln K`, steps: [R`For an ideal gas the Gibbs energy depends on pressure as \(G = G° + RT\ln p\) (p in bar). Applying this to every reactant and product of a reaction gives \(\Delta G = \Delta G° + RT\ln Q\).`, R`At equilibrium the reaction has no tendency to go either way, so ΔG = 0, and Q = K.`, R`Hence \(0 = \Delta G° + RT\ln K\), that is \(\Delta G° = -RT\ln K = -2.303RT\log K\). Combining the two: \(\Delta G = RT\ln\dfrac QK\), negative when Q < K (forward) and positive when Q > K (backward).`] },
      R`So ΔG° and ΔG mean different things. ΔG° is a fixed number for the reaction at a given temperature, telling us where the equilibrium lies (it fixes K). ΔG depends on the actual composition and tells us which way the mixture will move from where it is now. A reaction with positive ΔG° still goes forward a little from pure reactants, because at the start Q = 0 and ΔG is very negative.`,
      { ex: { q: R`For a reaction at 298 K, K = 100. Find ΔG when Q = 10 and when Q = 1000.`,
        steps: [R`\(\Delta G = 2.303RT\log\dfrac QK\), with 2.303RT = 2.303 × 8.314 × 298 = 5.71 kJ/mol.`, R`Q = 10: log(0.1) = −1, ΔG = −5.71 kJ/mol. Q = 1000: log 10 = 1, ΔG = +5.71 kJ/mol.`], ans: R`−5.7 kJ/mol (goes forward); +5.7 kJ/mol (goes backward)` } }
    ] },

    { h: R`Le Chatelier's principle`, t: [3], blocks: [
      R`<b>Le Chatelier's principle:</b> if a system at equilibrium is disturbed by a change in concentration, pressure or temperature, the equilibrium shifts in the direction that tends to undo the change.`,
      { fig: figLeChat, cap: R`After extra H₂ is added, some of it reacts with I₂ to form more HI, and a new equilibrium is established with the same K.` },
      { table: { head: [R`Change`, R`Shift`, R`Does K change?`], rows: [
        [R`Add a reactant (or remove a product)`, R`forward`, R`no`], [R`Increase pressure (decrease volume)`, R`towards fewer gas moles`, R`no`], [R`Add an inert gas at constant volume`, R`no shift`, R`no`], [R`Add an inert gas at constant pressure`, R`towards more gas moles (like lowering pressure)`, R`no`],
        [R`Raise temperature`, R`in the endothermic direction`, R`yes: K rises for endothermic, falls for exothermic reactions`], [R`Add a catalyst`, R`no shift; equilibrium reached faster`, R`no`]] } },
      R`<b>Haber process</b> (N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92 kJ): high pressure (about 200 atm) favours ammonia (fewer moles); low temperature would too, but the rate would be too slow, so a compromise of about 700 K with an iron catalyst is used, and NH₃ is removed as it forms.`,
      { ex: { q: R`For N₂ + 3H₂ ⇌ 2NH₃ (ΔH = −92 kJ/mol), predict the effect on the amount of NH₃ of (a) raising the temperature (b) raising the pressure (c) adding argon at constant volume (d) adding argon at constant pressure (e) adding a catalyst.`,
        steps: [R`(a) The forward reaction is exothermic: heating favours the backward reaction. (b) 4 mol of gas become 2: pressure favours the forward reaction.`, R`(c) At constant volume the partial pressures do not change, so nothing shifts. (d) At constant pressure the volume grows, lowering the partial pressures: the side with more moles (reactants) is favoured. (e) A catalyst only speeds up reaching equilibrium.`], ans: R`(a) less (b) more (c) no change (d) less (e) no change` } },
      { check: { q: R`How does increasing pressure affect H₂ + I₂ ⇌ 2HI?`, ans: R`No shift: both sides have 2 mol of gas.` } },
      R`Adding an inert gas (one that does not react) has different effects depending on the conditions. At constant volume, the partial pressures of the reacting gases are unchanged, so the equilibrium does not shift. At constant total pressure, the vessel must expand, the partial pressures of all reacting gases fall, and the equilibrium shifts towards the side with more moles of gas, just as if the pressure had been lowered.`,
      { ex: { q: R`Argon is added to an equilibrium mixture of PCl₅, PCl₃ and Cl₂ (PCl₅ ⇌ PCl₃ + Cl₂). What happens (a) at constant volume (b) at constant pressure?`,
        steps: [R`(a) Partial pressures of the three gases do not change: no shift.`, R`(b) The volume increases and their partial pressures drop: the reaction shifts towards more gas moles.`], ans: R`(a) No change (b) more PCl₅ dissociates` } }
    ] },

    { h: R`Acids and bases`, t: [4], blocks: [
      R`Substances that conduct electricity in solution are <b>electrolytes</b>. <b>Strong electrolytes</b> (strong acids and bases, most salts) ionise completely; <b>weak electrolytes</b> (acetic acid, ammonia) ionise only partly, setting up an ionic equilibrium.`,
      { table: { head: [R`Theory`, R`Acid`, R`Base`, R`Example`], rows: [
        [R`Arrhenius`, R`gives H⁺ (H₃O⁺) in water`, R`gives OH⁻ in water`, R`HCl, NaOH (limited to water)`],
        [R`Brønsted–Lowry`, R`proton donor`, R`proton acceptor`, R`NH₃ + H₂O ⇌ NH₄⁺ + OH⁻`],
        [R`Lewis`, R`electron-pair acceptor`, R`electron-pair donor`, R`BF₃ + :NH₃ → F₃B←NH₃`]] } },
      R`<b>Conjugate pairs</b> (Brønsted): an acid and the base formed from it by losing a proton (HCl/Cl⁻, NH₄⁺/NH₃, H₂O/OH⁻). The stronger the acid, the weaker its conjugate base. Water is <b>amphoteric</b>: it acts as an acid with NH₃ and as a base with HCl.`,
      { check: { q: R`What is the conjugate base of HSO₄⁻, and the conjugate acid of HSO₄⁻?`, ans: R`SO₄²⁻; H₂SO₄.` } },
      { fig: D.svg(440, 134, [
          D.text(60, 60, 'CH₃COOH', { size: 14, math: false, bold: true, color: 'b' }), D.text(118, 60, '+', { size: 14, math: false }), D.text(165, 60, 'H₂O', { size: 14, math: false, bold: true, color: 'o' }), D.text(215, 60, '⇌', { size: 16, math: false }),
          D.text(265, 60, 'H₃O⁺', { size: 14, math: false, bold: true, color: 'o' }), D.text(312, 60, '+', { size: 14, math: false }), D.text(375, 60, 'CH₃COO⁻', { size: 14, math: false, bold: true, color: 'b' }),
          D.text(60, 82, 'acid', { size: 11, math: false, color: 'b' }), D.text(165, 82, 'base', { size: 11, math: false, color: 'o' }), D.text(265, 82, 'conjugate acid', { size: 11, math: false, color: 'o' }), D.text(375, 82, 'conjugate base', { size: 11, math: false, color: 'b' }),
          D.path('M60,44 L60,26 L375,26 L375,44', { color: 'b', w: 1.4 }), D.text(217, 16, 'conjugate pair: differ by one H⁺', { size: 11, math: false, color: 'b' }),
          D.path('M165,94 L165,110 L265,110 L265,94', { color: 'o', w: 1.4 }), D.text(215, 126, 'conjugate pair', { size: 11, math: false, color: 'o' })
        ], 'Conjugate acid–base pairs'), cap: R`In a Brønsted–Lowry reaction a proton passes from the acid to the base. Each acid becomes its conjugate base by losing H⁺, and each base becomes its conjugate acid by gaining H⁺. The stronger an acid, the weaker its conjugate base.` },
      { ex: { q: R`Give the conjugate base of H₂SO₄, HCO₃⁻ and H₂O, and the conjugate acid of NH₃, HCO₃⁻ and H₂O.`,
        steps: [R`Conjugate base: remove one H⁺. Conjugate acid: add one H⁺.`], ans: R`Bases: HSO₄⁻, CO₃²⁻, OH⁻. Acids: NH₄⁺, H₂CO₃, H₃O⁺. HCO₃⁻ and H₂O can do both: they are amphiprotic` } },
      R`The Lewis definition is wider still: an acid is an electron-pair acceptor and a base an electron-pair donor. It includes substances with no proton at all: BF₃, AlCl₃ and metal ions such as Co³⁺ are Lewis acids, and NH₃, H₂O and F⁻ are Lewis bases that donate lone pairs to them.`
    ] },

    { h: R`Ionisation constants of weak acids and bases`, t: [4], blocks: [
      R`A weak acid HA ionises partly: HA + H₂O ⇌ H₃O⁺ + A⁻, \(K_a = \dfrac{[H^+][A^-]}{[HA]}\). With initial concentration c and degree of ionisation α (Ostwald's dilution law): \[K_a = \frac{c\alpha^2}{1 - \alpha}\approx c\alpha^2,\qquad\alpha = \sqrt{K_a/c},\qquad[H^+] = \sqrt{K_ac}\]`,
      R`Similarly for a weak base, \(K_b\) and \([OH^-] = \sqrt{K_bc}\). We often use \(pK_a = -\log K_a\); a smaller pK_a means a stronger acid. For a conjugate pair, \(K_aK_b = K_w\) (= 10⁻¹⁴ at 298 K).`,
      { ex: { q: R`Find the pH and degree of ionisation of 0.1 M acetic acid (K_a = 1.8 × 10⁻⁵).`,
        steps: [R`\([H^+] = \sqrt{1.8\times10^{-5}\times0.1} = 1.34\times10^{-3}\) M.`, R`pH = −log[H⁺]; α = [H⁺]/c.`], ans: R`pH ≈ 2.87; α ≈ 0.013 (1.3%)` } },
      { h3: R`Multistage ionisation` },
      R`Polyprotic acids ionise in steps, each with its own constant: H₂S ⇌ H⁺ + HS⁻ (K_{a1} = 9.1 × 10⁻⁸), HS⁻ ⇌ H⁺ + S²⁻ (K_{a2} = 1.2 × 10⁻¹³). Always \(K_{a1} > K_{a2} > K_{a3}\) (it is harder to remove H⁺ from a negative ion), so [H⁺] comes almost entirely from the first step.`,
      { ex: { q: R`Find the pH of 0.01 M NH₄OH (K_b = 1.8 × 10⁻⁵).`,
        steps: [R`\([OH^-] = \sqrt{K_bc} = \sqrt{1.8\times10^{-7}} = 4.24\times10^{-4}\) M; pOH = 3.37.`], ans: R`pH ≈ 10.63` } },
      { check: { q: R`Diluting a weak acid: does α increase or decrease?`, ans: R`Increases (α = √(K_a/c)), though [H⁺] decreases.` } },
      { derive: R`Ostwald's dilution law: α = √(K/C) and [H⁺] = √(KₐC)`, steps: [R`For HA ⇌ H⁺ + A⁻ with initial concentration C and degree of ionisation α, the equilibrium concentrations are C(1 − α), Cα, Cα.`, R`\(K_a = \dfrac{(C\alpha)(C\alpha)}{C(1-\alpha)} = \dfrac{C\alpha^2}{1-\alpha}\).`, R`For a weak acid α is small, so 1 − α ≈ 1: \(K_a \approx C\alpha^2\), giving \(\alpha = \sqrt{K_a/C}\) and \([\text{H}^+] = C\alpha = \sqrt{K_aC}\). The same steps for a weak base give \([\text{OH}^-] = \sqrt{K_bC}\).`] },
      { fig: D.plot({ w: 340, h: 210, x: [0, 0.1], y: [0, 0.22], xlabel: 'C (mol/L)', ylabel: 'α', mathLabels: false, noOrigin: true,
          xticks: [[0.02, '0.02'], [0.05, '0.05'], [0.08, '0.08']], yticks: [[0.05, '0.05'], [0.1, '0.10'], [0.2, '0.20']],
          fns: [{ f: function (c) { var K = 1.8e-5; return (-K + Math.sqrt(K * K + 4 * K * c)) / (2 * c); }, from: 0.0004, to: 0.1, color: 'b', w: 2.2, steps: 300 }],
          pts: [{ x: 0.001, y: 0.1255, color: 'o', label: '0.001 M: 12.5%', pos: 'e', math: false }, { x: 0.1, y: 0.0134, color: 'g', label: '0.1 M: 1.3%', pos: 'n', math: false }],
          label: 'Degree of ionisation of acetic acid against concentration' }), cap: R`The degree of ionisation of acetic acid (Kₐ = 1.8 × 10⁻⁵) rises steeply on dilution: about 1.3% at 0.1 M but 12.5% at 0.001 M. Diluting a weak acid lowers [H⁺], but less than in proportion, because a larger fraction of the acid ionises.` },
      { ex: { q: R`Find the degree of ionisation of 0.001 M acetic acid (Kₐ = 1.8 × 10⁻⁵). Is the approximation 1 − α ≈ 1 reliable here?`,
        steps: [R`Approximate: \(\alpha = \sqrt{1.8 \times 10^{-5}/10^{-3}} = \sqrt{0.018} = 0.134\).`, R`Exact, from Cα² + Kₐα − Kₐ = 0: α = 0.125. The approximation is 7% too high.`], ans: R`About 12.5%; the shortcut is only rough when α exceeds about 5%` } }
    ] },

    { h: R`The ionic product of water and the pH scale`, t: [5], blocks: [
      R`Water ionises slightly: H₂O + H₂O ⇌ H₃O⁺ + OH⁻. The <b>ionic product of water</b> is \[K_w = [H^+][OH^-] = 1.0\times10^{-14}\ \text{at 298 K}\] In pure water [H⁺] = [OH⁻] = 10⁻⁷ M. K_w increases with temperature (ionisation is endothermic).`,
      R`<b>pH</b> = −log[H⁺] (Sørensen). Similarly pOH = −log[OH⁻], and pH + pOH = pK_w = 14 at 298 K.`,
      { fig: figPH, cap: R`pH below 7 is acidic, above 7 basic, at 298 K. Each unit is a tenfold change in [H⁺].` },
      { ex: { q: R`Find the pH of (a) 0.01 M HCl (b) 0.001 M NaOH (c) 10⁻⁸ M HCl.`,
        steps: [R`(a) [H⁺] = 10⁻²: pH 2. (b) [OH⁻] = 10⁻³: pOH 3, pH 11.`, R`(c) Not pH 8! Water's own 10⁻⁷ M H⁺ dominates: [H⁺] ≈ 1.05 × 10⁻⁷.`], ans: R`(a) 2 (b) 11 (c) ≈ 6.98 (slightly acidic)` } },
      { ex: { q: R`50 mL of 0.1 M HCl is mixed with 50 mL of 0.2 M NaOH. Find the pH.`,
        steps: [R`H⁺: 0.005 mol; OH⁻: 0.010 mol; excess OH⁻ = 0.005 mol in 0.100 L = 0.05 M.`, R`pOH = 1.30.`], ans: R`pH ≈ 12.7` } },
      { check: { q: R`Is pure water at 80 °C acidic, since its pH is about 6.3?`, ans: R`No: [H⁺] = [OH⁻], so it is neutral; K_w is larger at higher temperature.` } },
      { derive: R`pH + pOH = 14 at 25 °C`, steps: [R`Water ionises slightly: H₂O ⇌ H⁺ + OH⁻, with \(K_w = [\text{H}^+][\text{OH}^-] = 1.0 \times 10^{-14}\) at 25 °C.`, R`Take −log of both sides: \(-\log[\text{H}^+] - \log[\text{OH}^-] = -\log K_w\).`, R`So pH + pOH = pK_w = 14. At other temperatures pK_w is different (K_w grows with temperature, since ionisation is endothermic), and neutral water has pH = pK_w/2.`] },
      { ex: { q: R`At 60 °C, K_w = 9.6 × 10⁻¹⁴. Find the pH of pure water at this temperature. Is it acidic?`,
        steps: [R`In pure water [H⁺] = [OH⁻] = √(9.6 × 10⁻¹⁴) = 3.1 × 10⁻⁷ M.`, R`pH = −log(3.1 × 10⁻⁷).`], ans: R`pH ≈ 6.51, but the water is still neutral, since [H⁺] = [OH⁻]` } }
    ] },

    { h: R`The common-ion effect`, t: [6], blocks: [
      R`Adding an ion that is already present in an equilibrium shifts the equilibrium to use it up (Le Chatelier). For weak electrolytes, this <b>suppresses ionisation</b>: adding sodium acetate to acetic acid lowers [H⁺]; adding NH₄Cl to NH₄OH lowers [OH⁻]. This is the <b>common-ion effect</b>.`,
      { ex: { q: R`Find [H⁺] in a solution 0.1 M in acetic acid and 0.1 M in sodium acetate (K_a = 1.8 × 10⁻⁵).`,
        steps: [R`The acetate from the salt suppresses ionisation, so [A⁻] ≈ 0.1 and [HA] ≈ 0.1.`, R`[H⁺] = K_a[HA]/[A⁻] = K_a.`], ans: R`1.8 × 10⁻⁵ M (pH 4.74), much lower than 1.34 × 10⁻³ M without acetate` } },
      R`It is used in qualitative analysis: H₂S is passed in acidic solution (HCl provides H⁺, which suppresses S²⁻), so only the very insoluble sulphides of group II precipitate.`,
      { check: { q: R`Why is NH₄Cl added along with NH₄OH in group III analysis?`, ans: R`The common ion NH₄⁺ suppresses the ionisation of NH₄OH, keeping [OH⁻] low so only the group III hydroxides precipitate.` } },
      R`The common-ion effect is Le Chatelier's principle applied to ionisation. Adding acetate ions to acetic acid increases a product of HA ⇌ H⁺ + A⁻, so the equilibrium shifts left and the acid ionises even less. A strong acid added to a weak acid suppresses the weak acid's ionisation in the same way.`,
      { ex: { q: R`Find [CH₃COO⁻] in a solution that is 0.1 M in acetic acid and 0.1 M in HCl (Kₐ = 1.8 × 10⁻⁵).`,
        steps: [R`HCl is fully ionised, so [H⁺] ≈ 0.1 M; acetic acid adds almost nothing.`, R`\([\text{A}^-] = \dfrac{K_a[\text{HA}]}{[\text{H}^+]} = \dfrac{1.8 \times 10^{-5} \times 0.1}{0.1}\).`], ans: R`1.8 × 10⁻⁵ M, compared with 1.34 × 10⁻³ M without HCl: about 75 times smaller` } }
    ] },

    { h: R`Hydrolysis of salts`, t: [7], blocks: [
      R`Ions of a salt from a weak acid or a weak base react with water (<b>hydrolysis</b>), changing the pH:`,
      { table: { head: [R`Salt of`, R`Example`, R`Solution`, R`pH (298 K)`], rows: [
        [R`strong acid + strong base`, R`NaCl, KNO₃`, R`neutral`, R`7`],
        [R`weak acid + strong base`, R`CH₃COONa, Na₂CO₃`, R`basic (anion hydrolyses)`, R`\(7 + \frac12pK_a + \frac12\log c\)`],
        [R`strong acid + weak base`, R`NH₄Cl, CuSO₄`, R`acidic (cation hydrolyses)`, R`\(7 - \frac12pK_b - \frac12\log c\)`],
        [R`weak acid + weak base`, R`CH₃COONH₄`, R`depends on K_a vs K_b`, R`\(7 + \frac12(pK_a - pK_b)\)`]] } },
      { ex: { q: R`Find the pH of 0.1 M sodium acetate (pK_a = 4.74) and 0.1 M NH₄Cl (pK_b = 4.74).`,
        steps: [R`Acetate: pH = 7 + 2.37 + ½(−1) = 8.87.`, R`NH₄Cl: pH = 7 − 2.37 − ½(−1) = 5.13.`], ans: R`≈ 8.87 (basic); ≈ 5.13 (acidic)` } },
      { ex: { q: R`Find the pH of 0.1 M ammonium acetate (pK_a of acetic acid = pK_b of ammonia = 4.74).`,
        steps: [R`For a salt of a weak acid and a weak base: \(pH = 7 + \frac12(pK_a - pK_b)\), independent of concentration.`], ans: R`pH = 7 (both ions hydrolyse equally)` } },
      { check: { q: R`Is a solution of sodium carbonate acidic or basic?`, ans: R`Basic: CO₃²⁻ (from the weak acid H₂CO₃) hydrolyses to give OH⁻.` } },
      { derive: R`Hydrolysis constant and pH of a salt of a weak acid and a strong base`, steps: [R`The anion reacts with water: A⁻ + H₂O ⇌ HA + OH⁻, with \(K_h = \dfrac{[\text{HA}][\text{OH}^-]}{[\text{A}^-]}\).`, R`Multiply top and bottom by [H⁺]: \(K_h = \dfrac{[\text{HA}]}{[\text{H}^+][\text{A}^-]} \cdot [\text{H}^+][\text{OH}^-] = \dfrac{K_w}{K_a}\).`, R`As for a weak base, \([\text{OH}^-] = \sqrt{K_hC}\). Taking logs: \(\text{pH} = 7 + \tfrac12\text{p}K_a + \tfrac12\log C\) at 25 °C. For a salt of a weak base and a strong acid, \(\text{pH} = 7 - \tfrac12\text{p}K_b - \tfrac12\log C\).`] },
      R`The rule of thumb follows directly: a salt is acidic or basic according to the stronger of its parent acid and base. Sodium acetate (weak acid, strong base) is basic; ammonium chloride (weak base, strong acid) is acidic; sodium chloride is neutral; and for a salt of a weak acid and a weak base the pH depends only on pKₐ − pK_b: \(\text{pH} = 7 + \tfrac12(\text{p}K_a - \text{p}K_b)\).`
    ] },

    { h: R`Buffer solutions`, t: [8], blocks: [
      R`A <b>buffer</b> resists changes in pH when small amounts of acid or base are added or when it is diluted. Blood is buffered at pH 7.4 by H₂CO₃/HCO₃⁻.`,
      { points: [R`<b>Acidic buffer:</b> a weak acid and its salt with a strong base (CH₃COOH + CH₃COONa). Added H⁺ is taken up by acetate; added OH⁻ is neutralised by acetic acid.`, R`<b>Basic buffer:</b> a weak base and its salt with a strong acid (NH₄OH + NH₄Cl).`] },
      R`<b>Henderson–Hasselbalch equation:</b> \[\text{pH} = pK_a + \log\frac{[\text{salt}]}{[\text{acid}]},\qquad\text{pOH} = pK_b + \log\frac{[\text{salt}]}{[\text{base}]}\] A buffer works best when [salt] ≈ [acid], i.e. pH ≈ pK_a (buffer range pK_a ± 1).`,
      { fig: figTitr, cap: R`Titrating a weak acid gives a flat buffer region (\(\text{pH}\approx pK_a\) at half-neutralisation, 12.5 mL) and a basic equivalence point at 25 mL; a strong acid stays low and jumps sharply through pH 7.` },
      { ex: { q: R`Find the pH of a buffer with 0.2 M sodium acetate and 0.1 M acetic acid (pK_a = 4.74).`,
        steps: [R`pH = 4.74 + log(0.2/0.1) = 4.74 + 0.30.`], ans: R`≈ 5.04` } },
      { fig: figSpecies, cap: R`At pH = pKₐ (4.74), acetic acid and acetate are present in equal amounts. Within about one pH unit either side, both forms are present in large amounts: this is where the mixture works as a buffer.` },
      { ex: { q: R`What mass of NH₄Cl must be added to 1 L of 0.1 M NH₃ to make a buffer of pH 9.0 (pK_b = 4.74)?`,
        steps: [R`pOH = 5.0 = 4.74 + log([NH₄⁺]/[NH₃]), so [NH₄⁺]/[NH₃] = 10^{0.26} = 1.82.`, R`[NH₄⁺] = 0.182 M; mass = 0.182 × 53.5 g.`], ans: R`≈ 9.7 g` } },
      { check: { q: R`Does diluting a buffer change its pH?`, ans: R`Practically no: the ratio [salt]/[acid] stays the same.` } },
      { derive: R`The Henderson–Hasselbalch equation`, steps: [R`For HA ⇌ H⁺ + A⁻: \([\text{H}^+] = K_a\,\dfrac{[\text{HA}]}{[\text{A}^-]}\).`, R`In a buffer of a weak acid and its salt, the salt is fully ionised and suppresses the acid's ionisation, so \([\text{A}^-] \approx [\text{salt}]\) and \([\text{HA}] \approx [\text{acid}]\).`, R`Taking −log: \[\text{pH} = \text{p}K_a + \log\frac{[\text{salt}]}{[\text{acid}]}\] When [salt] = [acid], pH = pKₐ. For a basic buffer: \(\text{pOH} = \text{p}K_b + \log\dfrac{[\text{salt}]}{[\text{base}]}\).`] },
      { ex: { q: R`A buffer is 0.10 M in acetic acid and 0.10 M in sodium acetate (pKₐ = 4.74). Find its pH before and after adding 0.01 mol of HCl to 1 L of it.`,
        steps: [R`Before: pH = 4.74 + log 1 = 4.74.`, R`HCl converts acetate to acetic acid: salt 0.09 M, acid 0.11 M. pH = 4.74 + log(0.09/0.11) = 4.74 − 0.09.`], ans: R`4.74 before, 4.65 after (the same HCl in pure water would give pH 2)` } }
    ] },

    { h: R`Solubility product`, t: [9], blocks: [
      R`For a sparingly soluble salt in equilibrium with its saturated solution, e.g. AgCl(s) ⇌ Ag⁺ + Cl⁻, \[K_{sp} = [Ag^+][Cl^-]\] the <b>solubility product</b>. In general for \(M_xA_y\): \(K_{sp} = [M^{y+}]^x[A^{x-}]^y = x^xy^y\,s^{x+y}\), where s is the molar solubility.`,
      { table: { head: [R`Type`, R`Example`, R`K_sp in terms of s`], rows: [[R`AB`, R`AgCl, BaSO₄`, R`s²`], [R`AB₂ or A₂B`, R`CaF₂, Ag₂CrO₄`, R`4s³`], [R`AB₃`, R`Fe(OH)₃`, R`27s⁴`], [R`A₃B₂`, R`Ca₃(PO₄)₂`, R`108s⁵`]] } },
      { ex: { q: R`K_sp of AgCl is 1.8 × 10⁻¹⁰. Find its solubility in water and in 0.1 M NaCl.`,
        steps: [R`Water: s = √(1.8 × 10⁻¹⁰).`, R`In 0.1 M Cl⁻ (common ion): s = K_sp/0.1.`], ans: R`≈ 1.34 × 10⁻⁵ M; 1.8 × 10⁻⁹ M (ten thousand times less)` } },
      { h3: R`Applications` },
      { points: [R`<b>Predicting precipitation:</b> if the ionic product Q_sp > K_sp, a precipitate forms; if Q_sp < K_sp, the solution is unsaturated.`, R`<b>Common-ion effect</b> lowers solubility (salting out of soap with NaCl; purifying NaCl by passing HCl gas into its saturated solution).`, R`<b>Qualitative analysis:</b> separating cations by selective precipitation of sulphides and hydroxides.`] },
      { ex: { q: R`Find the solubility of CaF₂ (K_sp = 3.9 × 10⁻¹¹).`,
        steps: [R`K_sp = 4s³: s = (3.9 × 10⁻¹¹/4)^{1/3}.`], ans: R`≈ 2.1 × 10⁻⁴ M` } },
      { ex: { q: R`Find the solubility of Mg(OH)₂ (K_sp = 1.2 × 10⁻¹¹), and the pH at which it starts to precipitate from 0.1 M Mg²⁺ solution.`,
        steps: [R`K_sp = s(2s)² = 4s³, so s = (3 × 10⁻¹²)^{1/3} ≈ 1.44 × 10⁻⁴ M.`, R`Precipitation begins when [Mg²⁺][OH⁻]² = K_sp: [OH⁻] = √(1.2 × 10⁻¹⁰) ≈ 1.1 × 10⁻⁵ M, pOH ≈ 4.96.`], ans: R`s ≈ 1.4 × 10⁻⁴ mol/L; pH ≈ 9.0` } },
      { check: { q: R`Equal volumes of 10⁻⁴ M AgNO₃ and 10⁻⁴ M NaCl are mixed. Does AgCl precipitate (K_sp = 1.8 × 10⁻¹⁰)?`, ans: R`After mixing each is 5 × 10⁻⁵ M; Q = 2.5 × 10⁻⁹ > K_sp, so yes.` } },
      { derive: R`Kₛₚ in terms of the solubility s`, steps: [R`AB ⇌ A⁺ + B⁻: a solubility of s mol/L gives [A⁺] = [B⁻] = s, so \(K_{sp} = s^2\).`, R`AB₂ ⇌ A²⁺ + 2B⁻: [A²⁺] = s, [B⁻] = 2s, so \(K_{sp} = s(2s)^2 = 4s^3\).`, R`In general, \(A_xB_y \rightleftharpoons xA^{y+} + yB^{x-}\) gives \(K_{sp} = (xs)^x(ys)^y = x^xy^y\,s^{x+y}\). For example, A₂B₃ gives \(108\,s^5\).`] },
      { fig: D.svg(420, 116, [
          D.rect(30, 40, 185, 32, { color: 'b', fill: 'soft', w: 1 }), D.rect(215, 40, 180, 32, { color: 'r', fill: 'soft', w: 1 }),
          D.arrow(30, 56, 405, 56, { color: 'k', w: 1.4 }), D.line(215, 34, 215, 78, { color: 'g', w: 2.4 }),
          D.text(122, 30, 'Q < Kₛₚ: unsaturated', { size: 11, color: 'b', math: false, bold: true }), D.text(122, 90, 'more solid can dissolve', { size: 11, color: 'b', math: false }),
          D.text(305, 30, 'Q > Kₛₚ: supersaturated', { size: 11, color: 'r', math: false, bold: true }), D.text(305, 90, 'precipitate forms', { size: 11, color: 'r', math: false }),
          D.text(215, 108, 'Q = Kₛₚ: saturated, in equilibrium', { size: 11, color: 'g', math: false })
        ], 'Ionic product compared with the solubility product'), cap: R`The ionic product Q is calculated like Kₛₚ but from the actual ion concentrations. Precipitation happens only when Q exceeds Kₛₚ; it then continues until Q has fallen back to Kₛₚ.` },
      { ex: { q: R`Equal volumes of 2 × 10⁻⁴ M AgNO₃ and 2 × 10⁻⁴ M NaCl are mixed. Will AgCl precipitate? (Kₛₚ = 1.8 × 10⁻¹⁰)`,
        steps: [R`Mixing halves each concentration: [Ag⁺] = [Cl⁻] = 1 × 10⁻⁴ M.`, R`Q = (10⁻⁴)(10⁻⁴) = 10⁻⁸, which is greater than 1.8 × 10⁻¹⁰.`], ans: R`Yes, AgCl precipitates` } },
      { ex: { q: R`Find the solubility of Ag₂CrO₄ (Kₛₚ = 1.1 × 10⁻¹²) in mol/L.`,
        steps: [R`Ag₂CrO₄ ⇌ 2Ag⁺ + CrO₄²⁻: Kₛₚ = (2s)²s = 4s³.`, R`s³ = 2.75 × 10⁻¹³, so s = 6.5 × 10⁻⁵ M.`], ans: R`6.5 × 10⁻⁵ mol/L (more soluble in mol/L than AgCl, 1.3 × 10⁻⁵, despite its smaller Kₛₚ)` } }
    ] }
  ],
  summary: [
    R`Equilibrium is dynamic; physical equilibria (melting, vaporisation, sublimation, dissolution, Henry's law).`,
    R`Law of mass action: K_c = [C]^c[D]^d/[A]^a[B]^b; K_p = K_c(RT)^{Δn_g}; omit pure solids and liquids; K depends only on T.`,
    R`Q vs K: Q < K forward, Q > K backward. ΔG° = −RT ln K; ΔG = ΔG° + RT ln Q.`,
    R`Le Chatelier: concentration, pressure (fewer gas moles at high P), temperature (changes K), catalyst (no shift).`,
    R`Arrhenius, Brønsted–Lowry (conjugate pairs), Lewis acids and bases.`,
    R`Weak acid: α = √(K_a/c), [H⁺] = √(K_ac); K_aK_b = K_w; K_a1 > K_a2.`,
    R`K_w = 10⁻¹⁴ (298 K); pH = −log[H⁺]; pH + pOH = 14.`,
    R`Common-ion effect suppresses ionisation and solubility.`,
    R`Salt hydrolysis: WA+SB basic, SA+WB acidic, WA+WB pH = 7 + ½(pK_a − pK_b).`,
    R`Buffers: pH = pK_a + log([salt]/[acid]).`,
    R`K_sp: AB s², AB₂ 4s³, AB₃ 27s⁴; precipitation when Q_sp > K_sp.`,
    R`K for a reversed reaction is 1/K; for n × the equation Kⁿ; for added reactions K₁K₂. Inert gas at constant V: no shift; at constant P: shifts to more moles of gas.`
  ],
  refs: [
    { t: R`OpenStax Chemistry 2e, §13.2 Equilibrium Constants`, url: 'https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants' },
    { t: R`OpenStax Chemistry 2e, §13.3 Shifting Equilibria: Le Châtelier's Principle`, url: 'https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle' },
    { t: R`OpenStax Chemistry 2e, §14.2 pH and pOH`, url: 'https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh' },
    { t: R`OpenStax Chemistry 2e, §14.3 Relative Strengths of Acids and Bases`, url: 'https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases' },
    { t: R`OpenStax Chemistry 2e, §14.6 Buffers`, url: 'https://openstax.org/books/chemistry-2e/pages/14-6-buffers' },
    { t: R`OpenStax Chemistry 2e, §15.1 Precipitation and Dissolution`, url: 'https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution' }
  ]
});
})();
