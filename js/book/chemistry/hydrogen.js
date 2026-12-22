// Book chapter: Hydrogen. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- helpers ----------
function box(x, y, w, h, t, c) { return D.rect(x, y, w, h, { color: c || 'c', fill: 'soft', w: 1.6, r: 6 }) + D.text(x + w / 2, y + h / 2, t, { size: 11, math: false, bold: true }); }

// ---------- figures ----------
var figPosition = D.svg(420, 150, [
  box(165, 55, 90, 40, 'H  (1s¹)', 'k'),
  box(10, 20, 130, 110, '', 'r'), D.text(75, 36, 'like alkali metals', { size: 11, math: false, color: 'r', bold: true }), D.text(75, 60, 'one valence electron', { size: 10, math: false }), D.text(75, 78, 'forms H⁺ (in water)', { size: 10, math: false }), D.text(75, 96, '+1 oxidation state', { size: 10, math: false }), D.text(75, 114, 'reducing agent', { size: 10, math: false }),
  box(280, 20, 130, 110, '', 'b'), D.text(345, 36, 'like halogens', { size: 11, math: false, color: 'b', bold: true }), D.text(345, 60, 'one short of a noble gas', { size: 10, math: false }), D.text(345, 78, 'forms H⁻ (hydrides)', { size: 10, math: false }), D.text(345, 96, 'diatomic, covalent H₂', { size: 10, math: false }), D.text(345, 114, 'high ionisation enthalpy', { size: 10, math: false }),
  D.line(140, 75, 165, 75, { color: 'm', w: 1.2 }), D.line(255, 75, 280, 75, { color: 'm', w: 1.2 })
], 'Hydrogen resembles both the alkali metals and the halogens');

var figHydrides = D.svg(440, 170, [
  box(170, 10, 100, 30, 'Hydrides', 'k'), D.line(220, 40, 70, 65, { color: 'm' }), D.line(220, 40, 220, 65, { color: 'm' }), D.line(220, 40, 370, 65, { color: 'm' }),
  box(15, 65, 110, 30, 'Ionic (saline)', 'r'), box(165, 65, 110, 30, 'Covalent', 'b'), box(315, 65, 115, 30, 'Interstitial', 'o'),
  D.text(70, 112, 's-block metals', { size: 10, math: false }), D.text(70, 126, 'LiH, NaH, CaH₂', { size: 10, math: false }), D.text(70, 140, 'crystalline, H⁻', { size: 10, math: false }),
  D.text(220, 112, 'p-block elements', { size: 10, math: false }), D.text(220, 126, 'B₂H₆ (deficient), CH₄ (precise),', { size: 10, math: false }), D.text(220, 140, 'NH₃, H₂O, HF (rich)', { size: 10, math: false }),
  D.text(372, 112, 'd- and f-block', { size: 10, math: false }), D.text(372, 126, 'non-stoichiometric', { size: 10, math: false }), D.text(372, 140, 'LaH₂.₈₇, TiH₁.₅–₁.₈', { size: 10, math: false })
], 'Classification of hydrides');

var figWater = D.molecule({ w: 220, h: 140, atoms: [{ x: 110, y: 60, s: 'O', lp: [40, 140] }, { x: 55, y: 105, s: 'H' }, { x: 165, y: 105, s: 'H' }], bonds: [[0, 1], [0, 2]], texts: [{ x: 110, y: 98, s: '104.5°', size: 12, color: 'm', math: false }], label: 'Water molecule' });

var figH2O2 = D.svg(320, 190, [
  D.line(120, 95, 200, 95, { color: 'r', w: 3 }), D.circle(120, 95, 14, { color: 'r', fill: 'soft', w: 1.6 }), D.text(120, 96, 'O', { size: 12, math: false, bold: true }), D.circle(200, 95, 14, { color: 'r', fill: 'soft', w: 1.6 }), D.text(200, 96, 'O', { size: 12, math: false, bold: true }),
  D.line(110, 85, 70, 40, { w: 2 }), D.circle(66, 35, 10, { color: 'b', fill: 'soft', w: 1.4 }), D.text(66, 36, 'H', { size: 10, math: false }),
  D.line(210, 105, 255, 150, { w: 2 }), D.circle(259, 154, 10, { color: 'b', fill: 'soft', w: 1.4 }), D.text(259, 155, 'H', { size: 10, math: false }),
  D.text(160, 80, '147.5 pm', { size: 10, math: false, color: 'm' }), D.text(250, 40, 'open-book shape', { size: 11, math: false, color: 'm' }), D.text(250, 56, 'dihedral angle 111.5° (gas)', { size: 10, math: false, color: 'm' }),
  D.text(80, 140, 'H–O–O angle 94.8°', { size: 10, math: false, color: 'm' })
], 'Structure of hydrogen peroxide (gas phase)');


var figIndustrial = D.svg(460, 130, [
  box(5, 45, 90, 40, 'CH₄ + H₂O', 'k'), D.arrow(95, 65, 150, 65, { color: 'm' }), D.text(122, 50, 'Ni, 1270 K', { size: 9, math: false, color: 'm' }),
  box(150, 45, 90, 40, 'CO + 3H₂', 'b'), D.text(195, 100, 'syngas', { size: 10, math: false, color: 'b' }), D.arrow(240, 65, 300, 65, { color: 'm' }), D.text(270, 38, '+ H₂O', { size: 9, math: false, color: 'm' }), D.text(270, 50, 'Fe–Cr, 673 K', { size: 9, math: false, color: 'm' }),
  box(300, 45, 90, 40, 'CO₂ + 4H₂', 'o'), D.arrow(390, 65, 420, 65, { color: 'm' }), D.text(440, 65, 'H₂', { size: 13, math: false, bold: true, color: 'g' }),
  D.text(345, 105, 'CO₂ washed out', { size: 9, math: false, color: 'm' }), D.text(345, 117, '(sodium arsenite)', { size: 9, math: false, color: 'm' })
], 'Industrial hydrogen from methane: steam reforming then the water-gas shift');

var figBP16 = D.plot({ w: 340, h: 220, x: [0.4, 4.6], y: [-90, 120], noOrigin: true, ylabel: 'boiling point (°C)', mathLabels: false,
  xticks: [[1, 'H₂O'], [2, 'H₂S'], [3, 'H₂Se'], [4, 'H₂Te']], yticks: [[100, '100'], [0, '0'], [-60, '−60']],
  segs: [{ x1: 1, y1: 100, x2: 2, y2: -60, color: 'b', w: 1.6 }, { x1: 2, y1: -60, x2: 3, y2: -41, color: 'b', w: 1.6 }, { x1: 3, y1: -41, x2: 4, y2: -2, color: 'b', w: 1.6 }, { x1: 2, y1: -60, x2: 1, y2: -80, color: 'm', w: 1.2, dash: '4 3' }],
  pts: [{ x: 1, y: 100, color: 'r', label: '100 (H-bonding)', pos: 'e', math: false, lcolor: 'r' }, { x: 2, y: -60, color: 'b' }, { x: 3, y: -41, color: 'b' }, { x: 4, y: -2, color: 'b' }, { x: 1, y: -80, color: 'm', label: 'expected ≈ −80', pos: 'e', math: false, lcolor: 'm' }],
  label: 'Boiling points of the group 16 hydrides' });

// ---------- chapter text ----------
JEE.book('chemistry', 'hydrogen', {
  intro: [
    R`Hydrogen is the simplest and most abundant element in the universe: about 70% of the mass of the Sun and stars. On Earth it is found mostly combined, in water and in organic compounds. It may become the clean fuel of the future.`,
    R`This chapter covers hydrogen's unusual position in the periodic table, its isotopes, the preparation, properties and uses of dihydrogen, the three classes of hydrides, water and heavy water, hydrogen peroxide, and hydrogen as a fuel.`
  ],
  sections: [
    { h: R`Position of hydrogen in the periodic table`, t: [0], blocks: [
      R`Hydrogen (1s¹) has only one electron, so it fits awkwardly in the periodic table. It resembles both groups at the two ends:`,
      { fig: figPosition, cap: R`Hydrogen is placed above the alkali metals in group 1 but is a unique element.` },
      R`It differs from alkali metals because its ionisation enthalpy (1312 kJ/mol) is far higher and it is a non-metal; and from halogens because H⁻ is much less stable than halide ions. The bare proton H⁺ is extremely small (about 10⁻¹⁵ m) and never exists free in water: it is always H₃O⁺. Hence hydrogen is usually placed separately at the top of the table.`,
      { points: [R`<b>Like the alkali metals:</b> one electron in its outer shell (ns¹); forms a positive ion H⁺ (as H₃O⁺); shows +1 oxidation state; combines with electronegative elements (oxides, halides, sulphides like Na₂O and H₂O, NaCl and HCl).`, R`<b>Like the halogens:</b> needs one electron to complete its shell (like ns²np⁵); forms H⁻ (hydride) with very reactive metals, as halogens form X⁻; exists as a diatomic molecule H₂; has a fairly high ionisation enthalpy.`] },
      { check: { q: R`Why does H⁺ not exist freely in solution?`, ans: R`Its tiny size gives it an enormous charge density, so it immediately attaches to a water molecule (H₃O⁺).` } },
      R`Hydrogen fits awkwardly in the periodic table because it has only one electron. Like the alkali metals it can lose that electron (H⁺) and has the configuration ns¹; like the halogens it can gain one electron to reach a noble-gas configuration (H⁻, isoelectronic with He), forms a diatomic molecule and is a non-metal. Its ionisation enthalpy (1312 kJ/mol) is far higher than that of any alkali metal and close to that of the halogens, and a bare H⁺ ion is so tiny that it never exists free in chemistry: it is always attached to something, as in H₃O⁺.`,
      { ex: { q: R`Molten sodium hydride is electrolysed. At which electrode does hydrogen appear, and what does this show?`,
        steps: [R`NaH is ionic, Na⁺H⁻. In the melt, H⁻ ions move to the anode and are oxidised: 2H⁻ → H₂ + 2e⁻.`, R`Sodium is deposited at the cathode.`], ans: R`H₂ is liberated at the anode, proving that hydrogen is present as the anion H⁻, as a halogen would be` } }
    ] },

    { h: R`Occurrence and isotopes`, t: [0], blocks: [
      R`Hydrogen is the most abundant element in the universe (about 70% of its mass), but it makes up only about 0.15% of the Earth's crust by mass, almost all of it combined in water, minerals, hydrocarbons and living matter. Hydrogen has three isotopes:`,
      { table: { head: [R`Isotope`, R`Symbol`, R`Neutrons`, R`Abundance`, R`Stability`], rows: [[R`Protium`, R`¹H (H)`, R`0`, R`99.985%`, R`stable`], [R`Deuterium`, R`²H (D)`, R`1`, R`0.0156%`, R`stable`], [R`Tritium`, R`³H (T)`, R`2`, R`~1 in 10¹⁸`, R`radioactive (β⁻, t½ 12.33 y)`]] } },
      R`Isotopes have the same chemical properties but react at different rates (the <b>isotope effect</b>): bonds to D are stronger than to H, so reactions of deuterium compounds are slower. This is used to study reaction mechanisms.`,
      { ex: { q: R`How many neutrons are there in one molecule of T₂O? What fraction of a tritium sample remains after 24.66 years?`,
        steps: [R`Each T has 2 neutrons; ¹⁶O has 8: 2 × 2 + 8.`, R`24.66 years = 2 half-lives: (½)².`], ans: R`12 neutrons; one-quarter` } },
      { check: { q: R`Which isotope of hydrogen is radioactive?`, ans: R`Tritium.` } },
      { fig: D.svg(420, 150, (function () {
          var out = [], data = [['protium ¹H', 0, 'b'], ['deuterium ²H (D)', 1, 'g'], ['tritium ³H (T)', 2, 'o']], i;
          data.forEach(function (d, k) {
            var cx = 70 + k * 140, cy = 64;
            out.push(D.circle(cx, cy, 38, { color: 'm', w: 1, dash: '4 3' }), D.dot(cx + 38, cy, { r: 4, color: 'b' }));
            var parts = [['p', 'r']]; for (i = 0; i < d[1]; i++) parts.push(['n', 'k']);
            parts.forEach(function (p, j) { var a = 2 * Math.PI * j / parts.length, r = parts.length > 1 ? 7 : 0; out.push(D.circle(cx + r * Math.cos(a), cy + r * Math.sin(a), 7, { color: p[1], fill: 'soft', w: 1.2 }), D.text(cx + r * Math.cos(a), cy + r * Math.sin(a) + 0.5, p[0], { size: 9, math: false, bold: true, color: p[1] })); });
            out.push(D.text(cx, 122, d[0], { size: 11, color: d[2], math: false, bold: true }), D.text(cx, 139, '1 p, ' + d[1] + ' n, 1 e', { size: 10, math: false }));
          });
          return out;
        })(), 'The three isotopes of hydrogen'), cap: R`All three isotopes have one proton and one electron, so their chemistry is almost the same. Deuterium has one neutron and tritium two. Doubling or tripling the mass of the atom changes reaction rates and physical properties noticeably, more than for the isotopes of any other element.` },
      R`Because the relative mass difference is so large, the isotopes of hydrogen differ more than isotopes usually do. D₂ boils at 23.6 K against 20.4 K for H₂, and bonds to deuterium break more slowly than bonds to protium (the kinetic isotope effect), a fact used to find which bond breaks in the slow step of a reaction. Tritium is radioactive (a β-emitter with a half-life of 12.33 years) and is made in nuclear reactors.`,
      { ex: { q: R`Find the molar masses of H₂O, D₂O and T₂O, and the percentage by mass of hydrogen in D₂O.`,
        steps: [R`H₂O: 2 + 16 = 18; D₂O: 4 + 16 = 20; T₂O: 6 + 16 = 22 g/mol.`, R`In D₂O: 4/20 × 100.`], ans: R`18, 20, 22 g/mol; 20% deuterium by mass` } }
    ] },

    { h: R`Preparation of dihydrogen`, t: [1], blocks: [
      { points: [
        R`<b>Laboratory:</b> granulated zinc with dilute HCl or H₂SO₄: Zn + 2H⁺ → Zn²⁺ + H₂. Or zinc with aqueous alkali: Zn + 2NaOH → Na₂ZnO₂ + H₂.`,
        R`<b>Electrolysis</b> of acidified water (Pt electrodes): very pure H₂ at the cathode. Also a by-product of brine electrolysis (chlor-alkali process).`,
        R`<b>Steam reforming</b> of hydrocarbons: CH₄ + H₂O → CO + 3H₂ (1270 K, Ni catalyst). The mixture of CO and H₂ is <b>water gas</b> or <b>synthesis gas (syngas)</b>; from coal it is coal gasification.`,
        R`<b>Water-gas shift reaction:</b> CO + H₂O → CO₂ + H₂ (673 K, iron chromate catalyst). CO₂ is removed by washing with sodium arsenite solution. About 77% of industrial H₂ comes from petrochemicals.`
      ] },
      { fig: figIndustrial, cap: R`Steam reforming makes syngas; the shift reaction converts its CO into more H₂.` },
      { ex: { q: R`What volume of hydrogen at STP is produced when 6.54 g of zinc reacts with excess dilute HCl?`,
        steps: [R`Zn + 2HCl → ZnCl₂ + H₂: 6.54/65.4 = 0.1 mol Zn gives 0.1 mol H₂.`], ans: R`2.24 L` } },
      { check: { q: R`Why can't pure zinc be used for preparing hydrogen in the lab?`, ans: R`Pure zinc reacts slowly; impurities in granulated zinc set up tiny cells that speed up the reaction.` } },
      { ex: { q: R`Water is electrolysed with a current of 2.0 A for 965 s. Find the volume of hydrogen at STP and the volume of oxygen formed at the same time.`,
        steps: [R`Charge = 2.0 × 965 = 1930 C = 0.02 F. Cathode: 2H₂O + 2e⁻ → H₂ + 2OH⁻, so 2 F give 1 mol H₂.`, R`n(H₂) = 0.01 mol, volume 0.01 × 22.4 L. Oxygen needs 4 F per mole, so half as many moles.`], ans: R`224 mL of H₂ and 112 mL of O₂ (the 2 : 1 ratio of the formula H₂O)` } },
      R`The laboratory and industrial methods differ because their aims differ. In the laboratory a small, steady supply is wanted, so granulated zinc and dilute acid are used (pure zinc reacts slowly; traces of copper speed it up). Industry needs huge quantities cheaply, so it uses steam and natural gas or coke, and then the water-gas shift reaction to turn the CO into more hydrogen. Electrolysis gives the purest hydrogen, but it is costly unless electricity is cheap.`
    ] },

    { h: R`Properties of dihydrogen`, t: [1], blocks: [
      R`<b>Physical:</b> colourless, odourless, tasteless, combustible gas; lighter than air (density 0.09 g/L); almost insoluble in water. Its H–H bond enthalpy is very high, 435.9 kJ/mol, which makes it fairly unreactive at room temperature.`,
      R`<b>Chemical:</b>`,
      { points: [R`With halogens: H₂ + X₂ → 2HX (reactivity F₂ > Cl₂ > Br₂ > I₂; with F₂ even in the dark).`, R`With oxygen: 2H₂ + O₂ → 2H₂O (highly exothermic).`, R`With nitrogen: N₂ + 3H₂ ⇌ 2NH₃ (Haber process, Fe catalyst, 673 K, 200 atm).`, R`With metals: forms hydrides (2Na + H₂ → 2NaH).`, R`Reduces metal oxides: CuO + H₂ → Cu + H₂O.`, R`Hydrogenation of unsaturated organic compounds: vegetable oils + H₂ → vanaspati ghee (Ni catalyst); CO + 2H₂ → CH₃OH (cobalt catalyst).`] },
      { ex: { q: R`What mass and volume (STP) of hydrogen are needed to reduce 7.95 g of CuO to copper?`,
        steps: [R`CuO + H₂ → Cu + H₂O: 7.95/79.5 = 0.1 mol, so 0.1 mol H₂.`], ans: R`0.2 g; 2.24 L` } },
      { adv: R`<b>Ortho and para hydrogen.</b> The two nuclear spins in H₂ can be parallel (ortho) or opposite (para). At room temperature normal hydrogen is about 75% ortho and 25% para; on cooling, the more stable para form increases until it is almost 100% at very low temperature. The two forms have the same chemical properties but slightly different thermal properties, such as heat capacity.` },
      { check: { q: R`Why is dihydrogen relatively unreactive at room temperature?`, ans: R`Its H–H bond enthalpy is very high (436 kJ/mol).` } },
      { fig: D.plot({ w: 360, h: 220, x: [30, 260], y: [-480, 300], xlabel: 'r (pm)', ylabel: 'energy (kJ/mol)', mathLabels: false, noOrigin: true,
          xticks: [[74, '74'], [150, '150']], yticks: [[0, '0'], [-436, '−436']],
          fns: [{ f: function (r) { var a = 0.019; return 436 * (Math.pow(1 - Math.exp(-a * (r - 74)), 2) - 1); }, from: 42, to: 258, color: 'b', w: 2.2 }],
          segs: [{ x1: 30, y1: 0, x2: 258, y2: 0, color: 'm', dash: '4 3', w: 1 }, { x1: 74, y1: -436, x2: 74, y2: 0, color: 'r', w: 1.4, arrow: true }],
          pts: [{ x: 74, y: -436, color: 'r' }],
          texts: [{ x: 205, y: 60, s: 'separate atoms', size: 11, color: 'm' }, { x: 125, y: -300, s: 'bond enthalpy 436 kJ/mol', size: 11, color: 'r', anchor: 'start' }],
          label: 'Energy of two hydrogen atoms against their distance' }), cap: R`Two H atoms attract as they approach until the energy is lowest at 74 pm, the H–H bond length. Pushing them closer makes the nuclei repel sharply. The depth of the well, 436 kJ/mol, is the bond enthalpy, one of the largest for any single bond, which is why H₂ is rather unreactive at room temperature.` },
      { ex: { q: R`The H–H bond enthalpy is 436 kJ/mol. Find the energy needed to break one molecule (in eV) and the longest wavelength of light that could split it.`,
        steps: [R`Per molecule: 436 000/6.022 × 10²³ = 7.24 × 10⁻¹⁹ J = 4.52 eV.`, R`λ = 1240/4.52 nm.`], ans: R`4.52 eV; about 274 nm, in the ultraviolet` } },
      R`The large bond enthalpy explains why reactions of hydrogen usually need heat, a catalyst or a spark to get going, even when they are strongly exothermic. A mixture of H₂ and O₂ can sit unchanged for years, then explode when a spark breaks the first few bonds and starts a chain reaction.`
    ] },

    { h: R`Uses of dihydrogen`, t: [1], blocks: [
      { points: [R`Synthesis of ammonia (fertilisers) and methanol.`, R`Hydrogenation of vegetable oils into solid fats.`, R`Making metal hydrides and HCl.`, R`Metallurgy: reducing metal oxides (W, Mo).`, R`Rocket fuel (liquid H₂ with liquid O₂) and fuel cells.`, R`Atomic hydrogen and oxy-hydrogen torches for welding (up to about 4000 K).`] },
      { check: { q: R`Name the largest single use of hydrogen.`, ans: R`Making ammonia (Haber process).` } },
      R`Most of the world's hydrogen goes into two products: ammonia (Haber process, mainly for fertilisers) and methanol (CO + 2H₂ → CH₃OH over a catalyst). Large amounts are also used to harden vegetable oils into fats (catalytic hydrogenation over nickel), in oil refining to remove sulphur, and to reduce metal oxides such as those of tungsten and molybdenum to the metals.`,
      { ex: { q: R`What mass of hydrogen is needed to make 1 tonne of methanol by CO + 2H₂ → CH₃OH?`,
        steps: [R`32 g of CH₃OH need 4 g of H₂.`, R`10⁶ g × 4/32.`], ans: R`125 kg` } }
    ] },

    { h: R`Ionic (saline) hydrides`, t: [2], blocks: [
      R`Compounds of hydrogen with other elements are <b>hydrides</b>, of three types.`,
      { fig: figHydrides, cap: R`Ionic, covalent and interstitial hydrides.` },
      R`<b>Ionic hydrides</b> are formed by most s-block metals (the most electropositive). They are crystalline, non-volatile, non-conducting solids containing H⁻, and they react violently with water: NaH + H₂O → NaOH + H₂. On electrolysis of the melt, H₂ is liberated at the <b>anode</b>, which proves the presence of H⁻. LiH reacts with Al₂Cl₆ to give LiAlH₄, a strong reducing agent.`,
      { ex: { q: R`Calcium hydride (hydrolith) is used as a portable source of hydrogen. What mass of H₂ does 4.2 g of CaH₂ give with water?`,
        steps: [R`CaH₂ + 2H₂O → Ca(OH)₂ + 2H₂: 4.2/42 = 0.1 mol CaH₂ gives 0.2 mol H₂.`], ans: R`≈ 0.4 g` } },
      { check: { q: R`At which electrode is hydrogen liberated when molten NaH is electrolysed?`, ans: R`The anode (H⁻ is oxidised).` } },
      R`Ionic hydrides are formed by the most electropositive metals (groups 1 and 2, except Be and Mg, whose hydrides are partly covalent). They are white crystalline solids that conduct electricity when molten. With water they react vigorously, the H⁻ ion acting as a strong base and a reducing agent: \(\text{H}^- + \text{H}_2\text{O} \to \text{OH}^- + \text{H}_2\). For this reason they are useful drying agents for organic solvents and convenient sources of hydrogen.`,
      { ex: { q: R`Complete: (a) NaH + H₂O → (b) 8LiH + Al₂Cl₆ → .`,
        steps: [R`(a) The hydride ion takes a proton from water.`, R`(b) Lithium aluminium hydride, a key reducing agent in organic chemistry, is formed.`], ans: R`(a) NaOH + H₂ (b) 2LiAlH₄ + 6LiCl` } }
    ] },

    { h: R`Covalent (molecular) hydrides`, t: [2], blocks: [
      R`p-block elements form <b>covalent hydrides</b>, mostly volatile molecules, classified by the electrons around the central atom:`,
      { points: [R`<b>Electron-deficient:</b> too few electrons for normal covalent bonds: group 13 hydrides like diborane B₂H₆ (with three-centre bonds). They act as Lewis acids.`, R`<b>Electron-precise:</b> the exact number of electrons for normal bonds: group 14 (CH₄, SiH₄); tetrahedral.`, R`<b>Electron-rich:</b> lone pairs on the central atom: groups 15–17 (NH₃ with 1 lone pair, H₂O 2, HF 3). They act as Lewis bases; strong H-bonding raises the boiling points of NH₃, H₂O and HF.`] },
      { ex: { q: R`Explain the order of boiling points H₂O (373 K) > HF (293 K) > NH₃ (240 K).`,
        steps: [R`All three form hydrogen bonds. F is the most electronegative, so each H–F···H bond is the strongest, but each HF molecule has only one H, so it forms chains (about 2 H-bonds per molecule).`, R`Water has two H atoms and two lone pairs, so each molecule can form up to four hydrogen bonds, a 3-D network that is hardest to break. NH₃ has only one lone pair and N is less electronegative, giving the weakest network.`], ans: R`The number and strength of hydrogen bonds per molecule` } },
      { check: { q: R`Classify B₂H₆, CH₄ and NH₃ as electron-deficient, -precise or -rich.`, ans: R`Deficient, precise and rich respectively.` } },
      R`Covalent hydrides of the p-block are classified by how many electrons they have for bonding. <b>Electron-deficient</b> hydrides (group 13, such as B₂H₆) have too few electrons for ordinary two-electron bonds and act as Lewis acids. <b>Electron-precise</b> hydrides (group 14, such as CH₄) have exactly enough and are tetrahedral. <b>Electron-rich</b> hydrides (groups 15 to 17: NH₃, H₂O, HF) have lone pairs, act as Lewis bases, and form hydrogen bonds.`,
      { ex: { q: R`How many lone pairs are there on the central atom in NH₃, H₂O and HF? How does this affect the shapes?`,
        steps: [R`N has 5 valence electrons, 3 used in bonds: 1 lone pair. O: 6 − 2 = 4 electrons, 2 lone pairs. F: 7 − 1 = 6 electrons, 3 lone pairs.`, R`All have four electron pairs (tetrahedral arrangement), but the lone pairs are not part of the shape.`], ans: R`1, 2, 3 lone pairs: NH₃ pyramidal (107°), H₂O bent (104.5°), HF linear` } }
    ] },

    { h: R`Interstitial (metallic) hydrides`, t: [2], blocks: [
      R`Many d- and f-block metals absorb hydrogen into the gaps of their lattices, forming <b>interstitial hydrides</b>. They are often <b>non-stoichiometric</b> (LaH₂.₈₇, YbH₂.₅₅, TiH₁.₅–₁.₈) and keep their metallic properties. Metals of groups 7–9 do not form hydrides (the <b>hydride gap</b>), and in group 6 only chromium forms one (CrH).`,
      R`Palladium and platinum absorb very large volumes of hydrogen (Pd up to 900 times its own volume), so they can be used to store, purify and transport hydrogen.`,
      { check: { q: R`Why are interstitial hydrides useful for hydrogen storage?`, ans: R`The metal absorbs a large volume of H₂ and releases it on heating.` } },
      R`Interstitial hydrides are often <b>non-stoichiometric</b>: their composition varies and does not match a simple whole-number ratio, as in LaH₂.₈₇, YbH₂.₅₅ and TiH₁.₅–₁.₈. Hydrogen atoms occupy some of the holes between the metal atoms, slightly expanding the lattice but keeping the metallic character. Palladium can take up about 900 times its own volume of hydrogen, and releases it on heating, which is how palladium membranes purify hydrogen.`,
      { ex: { q: R`A piece of palladium of volume 1 cm³ absorbs 900 cm³ of H₂ at STP. How many moles of H atoms is this, and roughly how many per Pd atom? (Pd: density 12.0 g/cm³, M = 106.4.)`,
        steps: [R`n(H₂) = 0.900/22.4 = 0.0402 mol, so n(H) = 0.0804 mol.`, R`n(Pd) = 12.0/106.4 = 0.113 mol.`], ans: R`0.080 mol of H, about 0.7 H per Pd atom (roughly PdH₀.₇)` } }
    ] },

    { h: R`Water`, t: [3], blocks: [
      R`Water is the most common compound on Earth and in our bodies (about 65% of body mass). Its unusual properties come from <b>hydrogen bonding</b>.`,
      { fig: figWater, cap: R`Water is bent (104.5°) with two lone pairs on oxygen; it is highly polar.` },
      { points: [R`High boiling point, specific heat, surface tension and heat of vaporisation (compared with H₂S).`, R`Excellent solvent for ionic and polar substances (high dielectric constant ≈ 78).`, R`Ice has an open hexagonal hydrogen-bonded structure, so it is less dense than water and floats; water is densest at 4 °C.`] },
      R`<b>Chemical properties:</b> water is <b>amphoteric</b> (acts as an acid with NH₃ and as a base with H₂S); it takes part in redox reactions (2Na + 2H₂O → 2NaOH + H₂ reduces water; 2F₂ + 2H₂O → 4HF + O₂ oxidises water); it <b>hydrolyses</b> many compounds (P₄O₁₀ + 6H₂O → 4H₃PO₄, SiCl₄ + 2H₂O → SiO₂ + 4HCl); and it forms <b>hydrates</b> (coordinated, interstitial or H-bonded water, as in CuSO₄·5H₂O).`,
      { fig: figBP16, cap: R`From H₂Te down to H₂S the boiling points fall with molecular size, and the trend would put H₂O near −80 °C. Its actual boiling point is 100 °C because of extensive hydrogen bonding.` },
      { h3: R`Hard and soft water` },
      R`Water with dissolved calcium and magnesium salts is <b>hard</b>; it does not lather well with soap and forms scale in boilers. <b>Temporary hardness</b> (bicarbonates) is removed by boiling (Ca(HCO₃)₂ → CaCO₃ + H₂O + CO₂) or by Clark's method (adding slaked lime). <b>Permanent hardness</b> (chlorides and sulphates) is removed by washing soda (Na₂CO₃), Calgon (sodium hexametaphosphate), or ion exchange (zeolites, synthetic resins).`,
      R`In an <b>ion-exchange</b> softener, the hard water flows through a column of sodium zeolite (or a synthetic resin): Ca²⁺ and Mg²⁺ ions stick to the resin and Na⁺ ions are released in their place. When the resin is exhausted, it is regenerated by washing with concentrated brine. Mixed cation and anion resins remove all ions and give <b>deionised</b> water, as pure as distilled water.`,
      R`Hardness is expressed in <b>ppm of CaCO₃</b>: milligrams of CaCO₃ equivalent per litre (10⁶ mg) of water.`,
      { ex: { q: R`A water sample contains 0.162 g of Ca(HCO₃)₂ and 0.12 g of MgSO₄ per litre. Find its hardness in ppm of CaCO₃.`,
        steps: [R`Ca(HCO₃)₂: 0.162/162 = 0.001 mol; MgSO₄: 0.12/120 = 0.001 mol.`, R`Each mole is equivalent to 1 mol (100 g) of CaCO₃: 0.002 × 100 = 0.2 g = 200 mg per litre.`], ans: R`200 ppm (100 temporary + 100 permanent)` } },
      { ex: { q: R`Write equations showing water acting (a) as an acid (b) as a base (c) as an oxidising agent.`,
        steps: [R`(a) H₂O + NH₃ ⇌ NH₄⁺ + OH⁻ (water donates a proton).`, R`(b) H₂O + H₂S ⇌ H₃O⁺ + HS⁻ (water accepts a proton).`, R`(c) 2Na + 2H₂O → 2NaOH + H₂ (H is reduced from +1 to 0).`], ans: R`Water is amphoteric and can be reduced or oxidised` } },
      { check: { q: R`Why does ice float on water?`, ans: R`Its open hydrogen-bonded structure makes it less dense than liquid water.` } },
      { fig: D.plot({ w: 340, h: 210, x: [0, 12], y: [0.99955, 1.0001], xlabel: 'T (°C)', ylabel: 'density (g/cm³)', mathLabels: false, noOrigin: true,
          xticks: [[0, '0'], [4, '4'], [8, '8']], yticks: [[0.9997, '0.9997'], [0.9999, '0.9999'], [1.0, '1.0000']],
          fns: [{ f: function (t) { return 1 - 0.0000075 * (t - 4) * (t - 4); }, from: 0, to: 12, color: 'b', w: 2.2 }],
          pts: [{ x: 4, y: 1.0, color: 'r' }], texts: [{ x: 4.6, y: 1.00006, s: 'maximum at 4 °C', size: 11, color: 'r', anchor: 'start' }],
          label: 'Density of water near its freezing point' }), cap: R`Water is densest at 4 °C. Below 4 °C, hydrogen bonds begin to lock molecules into the open, ice-like arrangement and the liquid expands. So in winter the coldest water floats: lakes freeze from the top down, and the water at the bottom stays near 4 °C, keeping aquatic life alive.` },
      { derive: R`Hardness in ppm of CaCO₃`, steps: [R`Every hardness-causing salt is converted to the mass of CaCO₃ that has the same number of moles of Ca²⁺ or Mg²⁺ (one mole of salt for one mole of CaCO₃, M = 100).`, R`For a salt of molar mass M present at w mg per litre: equivalent CaCO₃ = \(w \times \dfrac{100}{M}\) mg per litre.`, R`Since 1 L of water has a mass of 10⁶ mg, mg per litre is the same as parts per million: hardness (ppm) = \(\sum w \times \dfrac{100}{M}\).`] },
      { ex: { q: R`A water sample contains 136 mg of CaSO₄ per litre. Find its hardness, and say whether it is temporary or permanent.`,
        steps: [R`M(CaSO₄) = 136, so 136 mg corresponds to 136 × 100/136 = 100 mg of CaCO₃ per litre.`, R`Sulphates are not removed by boiling.`], ans: R`100 ppm of permanent hardness` } }
    ] },

    { h: R`Heavy water`, t: [3], blocks: [
      R`<b>Heavy water</b>, D₂O, is made by prolonged electrolysis of water (H₂O is electrolysed faster, so D₂O is concentrated) or as a by-product in fertiliser plants. It has a higher melting point (276.8 K), boiling point (374.4 K) and density (1.106 g/cm³ at 298 K) than ordinary water.`,
      { points: [R`Used as a <b>moderator</b> in nuclear reactors (slows neutrons without absorbing many).`, R`Used to prepare deuterium compounds (CaC₂ + 2D₂O → C₂D₂ + Ca(OD)₂) and as a tracer to study reaction mechanisms.`, R`It is harmful to living things in large amounts (reactions slow down).`] },
      { ex: { q: R`Why does D₂O boil at a higher temperature than H₂O?`,
        steps: [R`D₂O molecules are heavier (molar mass 20 vs 18), and the O–D···O hydrogen bond is slightly stronger than O–H···O, because the heavier D vibrates less.`], ans: R`Greater mass and stronger deuterium bonding` } },
      { check: { q: R`Why is heavy water used in nuclear reactors?`, ans: R`It is an effective moderator: it slows down fast neutrons while absorbing very few of them.` } },
      R`Heavy water is used to make deuterated compounds, because deuterium in D₂O exchanges with or replaces hydrogen in other molecules. Reactions of D₂O mirror those of H₂O, giving products labelled with deuterium that can be traced by spectroscopy.`,
      { ex: { q: R`Complete: (a) CaC₂ + D₂O → (b) Al₄C₃ + D₂O → (c) SO₃ + D₂O → .`,
        steps: [R`Replace H by D in the familiar reactions with water.`], ans: R`(a) C₂D₂ + Ca(OD)₂ (b) 3CD₄ + 4Al(OD)₃ (using 12D₂O) (c) D₂SO₄` } }
    ] },

    { h: R`Hydrogen peroxide: preparation`, t: [4], blocks: [
      { points: [R`Acidifying barium peroxide and removing the precipitate: BaO₂·8H₂O + H₂SO₄ → BaSO₄ + H₂O₂ + 8H₂O.`, R`Electrolysis of acidified sulphate solutions at high current density gives peroxodisulphate, which is hydrolysed to H₂O₂.`, R`<b>Industrially</b>, by auto-oxidation of 2-ethylanthraquinol: it is oxidised by air to the anthraquinone and H₂O₂, and the quinone is reduced back with H₂/Pd and reused.`] },
      R`H₂O₂ is concentrated by distillation under reduced pressure (it decomposes on heating). Its strength is often given as <b>volume strength</b>: "10 volume" means 1 mL of the solution gives 10 mL of O₂ at STP on decomposition (2H₂O₂ → 2H₂O + O₂). Since 2 mol H₂O₂ give 22.4 L of O₂, molarity = volume strength/11.2.`,
      { ex: { q: R`Find the molarity and the percentage strength (w/v) of 10-volume H₂O₂.`,
        steps: [R`M = 10/11.2 ≈ 0.893 mol/L.`, R`× 34 g/mol = 30.4 g/L = 3.04 g per 100 mL.`], ans: R`≈ 0.89 M; ≈ 3% w/v` } },
      { ex: { q: R`A bottle of H₂O₂ is labelled 6% (w/v). Find its volume strength.`,
        steps: [R`60 g/L ÷ 34 g/mol = 1.765 M.`, R`Volume strength = 11.2 × M.`], ans: R`≈ 20 volume` } },
      { check: { q: R`What is the molarity of "20 volume" H₂O₂?`, ans: R`20/11.2 ≈ 1.79 M.` } },
      { fig: D.svg(420, 150, [
          D.rect(40, 50, 70, 80, { color: 'b', fill: 'soft', w: 1.6, r: 6 }), D.rect(62, 34, 26, 16, { color: 'b', w: 1.4 }), D.text(75, 92, '1 L', { size: 13, bold: true, color: 'b', math: false }), D.text(75, 144, '"10 volume" H₂O₂', { size: 11, color: 'b', math: false }),
          D.arrow(125, 90, 195, 90, { color: 'g', w: 1.6 }), D.text(160, 78, 'heat or MnO₂', { size: 10, color: 'g', math: false }),
          D.rect(210, 20, 170, 110, { color: 'o', fill: 'soft', w: 1.6, r: 4 }), D.text(295, 70, '10 L of O₂', { size: 14, bold: true, color: 'o', math: false }), D.text(295, 92, 'at STP', { size: 11, color: 'o', math: false }),
          D.text(295, 144, '2H₂O₂ → 2H₂O + O₂', { size: 11, color: 'm', math: false })
        ], 'Meaning of the volume strength of hydrogen peroxide'), cap: R`"10 volume" hydrogen peroxide means that 1 L of the solution gives 10 L of oxygen at STP when it decomposes completely. The volume strength is a practical measure of how much oxygen (and so how much oxidising power) the solution holds.` },
      { derive: R`Volume strength, molarity and percentage strength`, steps: [R`2H₂O₂ → 2H₂O + O₂: 2 mol of H₂O₂ give 22.4 L of O₂ at STP, so 1 mol gives 11.2 L.`, R`A solution of molarity M has M mol in 1 L, giving 11.2M litres of O₂. So volume strength = 11.2 × molarity.`, R`Percentage (w/v) is grams per 100 mL: \(\dfrac{34M}{10} = \dfrac{34}{10} \cdot \dfrac{V}{11.2} = \dfrac{17V}{56}\). For example, 10-volume H₂O₂ is 0.893 M and about 3.04% (w/v).`] },
      { ex: { q: R`Find the volume strength of a 1.5 M solution of H₂O₂ and the volume of O₂ at STP from 200 mL of it.`,
        steps: [R`Volume strength = 11.2 × 1.5 = 16.8.`, R`200 mL gives 0.200 × 16.8 L.`], ans: R`16.8 volume; 3.36 L of O₂` } }
    ] },

    { h: R`Hydrogen peroxide: reactions, structure and uses`, t: [4], blocks: [
      R`H₂O₂ (oxygen in the −1 state) can be either reduced (to −2) or oxidised (to 0), so it acts as an <b>oxidising and a reducing agent</b>, in both acidic and basic media:`,
      { table: { head: [R`Behaviour`, R`Acidic medium`, R`Basic medium`], rows: [
        [R`Oxidising`, R`2Fe²⁺ + 2H⁺ + H₂O₂ → 2Fe³⁺ + 2H₂O; PbS + 4H₂O₂ → PbSO₄ + 4H₂O`, R`2Fe²⁺ + H₂O₂ → 2Fe³⁺ + 2OH⁻; Mn²⁺ → Mn⁴⁺`],
        [R`Reducing`, R`2MnO₄⁻ + 6H⁺ + 5H₂O₂ → 2Mn²⁺ + 8H₂O + 5O₂`, R`I₂ + H₂O₂ + 2OH⁻ → 2I⁻ + 2H₂O + O₂`]] } },
      { ex: { q: R`25 mL of an H₂O₂ solution needs 20 mL of 0.02 M KMnO₄ in acid. Find its molarity.`,
        steps: [R`2MnO₄⁻ + 5H₂O₂ + 6H⁺ → 2Mn²⁺ + 5O₂ + 8H₂O`, R`mol MnO₄⁻ = 0.02 × 0.020 = 4 × 10⁻⁴; mol H₂O₂ = (5/2) × 4 × 10⁻⁴ = 10⁻³.`, R`M = 10⁻³ / 0.025 = 0.04 M (volume strength 0.448).`], ans: R`0.04 M` } },
      { tip: R`To decide oxidant or reductant: if H₂O₂ gives O₂, it was oxidised (it acted as a reducing agent); if it gives H₂O or OH⁻, it acted as an oxidising agent.` },
      { fig: figH2O2, cap: R`H₂O₂ is non-planar, with an open-book structure: the two O–H bonds lie in different planes.` },
      R`It decomposes slowly in light (2H₂O₂ → 2H₂O + O₂), so it is stored in wax-lined, coloured plastic bottles in the dark, with a little urea as a stabiliser. <b>Uses:</b> bleaching (hair, textiles, paper pulp), antiseptic (perhydrol), pollution control (treating industrial effluent), making sodium perborate and percarbonate for detergents, and as a rocket propellant. It also restores the colour of old oil paintings, by oxidising black PbS to white PbSO₄.`,
      { ex: { q: R`State whether H₂O₂ acts as an oxidant or a reductant: (a) Ag₂O + H₂O₂ → 2Ag + H₂O + O₂ (b) 2KI + H₂SO₄ + H₂O₂ → K₂SO₄ + I₂ + 2H₂O.`,
        steps: [R`(a) O₂ is formed, so H₂O₂ (O at −1) was oxidised: it reduced Ag₂O.`, R`(b) I⁻ is oxidised to I₂ and H₂O₂ becomes water (O from −1 to −2).`], ans: R`(a) reductant (b) oxidant` } },
      R`The open-book shape comes from repulsion between the lone pairs on the two oxygen atoms: twisting the O–H bonds out of one plane keeps them apart. The dihedral angle is about 111° in the gas phase and about 90° in the crystal, where hydrogen bonding pulls the molecules into a different shape.`,
      { check: { q: R`Why is H₂O₂ kept away from light and in plastic bottles?`, ans: R`Light, dust and metal surfaces (including traces in glass) catalyse its decomposition.` } },
      R`H₂O₂ has a non-planar "open book" structure: the two O–H bonds lie in different planes, with a dihedral angle of 111.5° in the gas phase that closes to about 90° in the crystal because of hydrogen bonding. The O–O bond is weak (about 146 kJ/mol), which is why H₂O₂ decomposes readily and why it is a good source of reactive oxygen.`,
      R`Decomposition, \(2\text{H}_2\text{O}_2 \to 2\text{H}_2\text{O} + \text{O}_2\), is speeded up by light, by rough surfaces and by traces of metal ions or alkali. So H₂O₂ is stored in wax-lined glass or plastic bottles in the dark, and small amounts of urea or phosphoric acid are added as negative catalysts (stabilisers). Its uses follow from its oxidising power: bleaching hair, wool, silk and paper pulp, as a mild antiseptic, in treating effluents, and in making sodium perborate for detergents.`,
      { ex: { q: R`In alkaline solution H₂O₂ converts Cr³⁺ salts to chromate. Write the half-reaction for H₂O₂ and say whether it is acting as an oxidant or a reductant.`,
        steps: [R`In base: H₂O₂ + 2e⁻ → 2OH⁻. Oxygen goes from −1 to −2, so H₂O₂ gains electrons.`, R`Chromium goes from +3 to +6 (CrO₄²⁻), so it is oxidised.`], ans: R`H₂O₂ + 2e⁻ → 2OH⁻; H₂O₂ is the oxidant` } }
    ] },

    { h: R`Hydrogen as a fuel`, t: [5], blocks: [
      R`Burning hydrogen releases more energy per gram than any other fuel (about 142 kJ/g, compared with 50 for natural gas and 47 for petrol), and its only product is water, so it is pollution-free. The <b>hydrogen economy</b> is the idea of storing and transporting energy as hydrogen instead of fossil fuels.`,
      R`<b>Challenges:</b> it must be made cheaply (electrolysis using renewable electricity); it is hard to store (very low density as a gas; liquefying needs about 20 K; metal hydride storage is heavy); and it is flammable and leaks easily. Hydrogen is already used in fuel cells for buses and cars, and India began using hydrogen-blended CNG (5% H₂) in vehicles.`,
      { ex: { q: R`How much energy is released by burning 1 kg of hydrogen, and how many kilograms of petrol (47 kJ/g) give the same energy?`,
        steps: [R`1000 g × 142 kJ/g = 1.42 × 10⁵ kJ.`, R`1.42 × 10⁵ / 47 ≈ 3000 g of petrol.`], ans: R`About 1.4 × 10⁵ kJ; about 3 kg of petrol` } },
      R`Fuel cells turn the energy of the hydrogen–oxygen reaction directly into electricity: H₂ is oxidised at one electrode and O₂ reduced at the other, with an efficiency of about 60%, far better than burning the fuel in an engine. The same cells powered the Apollo spacecraft, where the water they produced was drunk by the astronauts.`,
      { check: { q: R`Why is hydrogen called a clean fuel?`, ans: R`Its combustion product is only water; no CO₂ or particulates.` } },
      { fig: D.svg(440, 210, [
          box(150, 10, 140, 40, 'electrolysis of water', 'b'), box(300, 85, 130, 40, 'store H₂', 'o'),
          box(150, 160, 140, 40, 'fuel cell or burner', 'g'), box(10, 85, 130, 40, 'water (H₂O)', 'c'),
          D.arrow(290, 40, 340, 82, { color: 'm', w: 1.6 }), D.arrow(340, 128, 292, 168, { color: 'm', w: 1.6 }), D.arrow(150, 180, 92, 128, { color: 'm', w: 1.6 }), D.arrow(92, 82, 150, 38, { color: 'm', w: 1.6 }),
          D.text(375, 52, 'H₂ + O₂', { size: 10, color: 'm', math: false }), D.text(355, 165, 'H₂', { size: 10, color: 'm', math: false }), D.text(85, 165, 'H₂O only', { size: 10, color: 'm', math: false }), D.text(80, 52, 'solar or wind power', { size: 10, color: 'r', math: false }),
          D.text(220, 105, 'closed cycle', { size: 11, color: 'k', math: false, bold: true })
        ], 'The hydrogen economy as a cycle'), cap: R`In the hydrogen economy, renewable electricity splits water; the hydrogen is stored and moved to where energy is needed, then recombined with oxygen in a fuel cell or burner. The only product is water, which returns to the start of the cycle. Hydrogen is an energy carrier, not an energy source: the energy comes from the power used in the first step.` },
      R`The obstacle is storage. Hydrogen has the highest energy per kilogram of any fuel (about 142 kJ/g of heat on burning), but as a gas it has very little energy per litre. Compressing it needs strong, heavy tanks; liquefying it needs cooling to 20 K; and storing it in metal hydrides adds a great deal of metal. So, gram for gram, hydrogen beats petrol nearly three to one, but litre for litre at ordinary pressures it is far behind.`,
      { ex: { q: R`Hydrogen gas at STP releases 286 kJ per mole on burning, and petrol about 34 000 kJ per litre. What volume of H₂ at STP holds the same energy as 1 L of petrol?`,
        steps: [R`Moles of H₂ needed: 34 000/286 = 119 mol.`, R`Volume at STP: 119 × 22.4 L.`], ans: R`about 2660 L of gas, which is why hydrogen must be compressed, liquefied or stored in hydrides` } }
    ] }
  ],
  summary: [
    R`H (1s¹) resembles alkali metals (H⁺, +1) and halogens (H⁻, diatomic); placed separately.`,
    R`Isotopes: protium, deuterium, tritium (radioactive); isotope effect on reaction rates.`,
    R`Preparation: Zn + acid/alkali; electrolysis; steam reforming (syngas); water-gas shift.`,
    R`Properties: high H–H bond enthalpy; reacts with halogens, O₂, N₂ (Haber), metals; hydrogenation.`,
    R`Hydrides: ionic (s-block, H⁻), covalent (electron-deficient B₂H₆, -precise CH₄, -rich NH₃/H₂O/HF), interstitial (d/f-block, non-stoichiometric).`,
    R`Water: H-bonded, amphoteric, hydrolysis, hydrates; temporary vs permanent hardness. Heavy water D₂O: moderator.`,
    R`H₂O₂: prepared by anthraquinol auto-oxidation; volume strength = 11.2 × M; oxidant and reductant in acid and base; open-book structure; bleaching, antiseptic.`,
    R`Hydrogen economy: clean, high energy per gram; storage and production are the challenges.`,
    R`Volume strength = 11.2 × molarity; hardness in ppm = mg of CaCO₃ equivalent per litre; H₂O₂ that gives O₂ has acted as a reductant.`
  ],
  refs: [
    { t: R`OpenStax Chemistry 2e, §18.5 Occurrence, Preparation, and Compounds of Hydrogen`, url: 'https://openstax.org/books/chemistry-2e/pages/18-5-occurrence-preparation-and-compounds-of-hydrogen' },
    { t: R`Wikipedia: Hydrogen peroxide`, url: 'https://en.wikipedia.org/wiki/Hydrogen_peroxide' },
    { t: R`Wikipedia: Heavy water`, url: 'https://en.wikipedia.org/wiki/Heavy_water' },
    { t: R`Wikipedia: Hydrogen economy`, url: 'https://en.wikipedia.org/wiki/Hydrogen_economy' }
  ]
});
})();
