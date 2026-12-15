// Book chapter: Classification of Elements and Periodicity in Properties. Full theory with diagrams.
(function () {
var R = String.raw, D = JEE.D;

// ---------- figures ----------
var figTable = (function () {
  var p = [], cw = 23, ch = 21, x0 = 14, y0 = 26;
  function cell(col, row, c, t) { var x = x0 + (col - 1) * cw, y = y0 + (row - 1) * ch; p.push(D.rect(x, y, cw - 2, ch - 2, { color: c, fill: 'soft', w: 1 })); if (t) p.push(D.text(x + (cw - 2) / 2, y + (ch - 2) / 2 + 0.5, t, { size: 9, math: false })); }
  var sym = { '1,1': 'H', '18,1': 'He', '1,2': 'Li', '2,2': 'Be', '13,2': 'B', '14,2': 'C', '15,2': 'N', '16,2': 'O', '17,2': 'F', '18,2': 'Ne', '1,3': 'Na', '2,3': 'Mg', '13,3': 'Al', '14,3': 'Si', '15,3': 'P', '16,3': 'S', '17,3': 'Cl', '18,3': 'Ar', '1,4': 'K', '2,4': 'Ca', '3,4': 'Sc', '26,0': '', '8,4': 'Fe', '11,4': 'Cu', '12,4': 'Zn', '17,4': 'Br', '17,5': 'I', '1,7': 'Fr', '11,6': 'Au' };
  for (var row = 1; row <= 7; row++) for (var col = 1; col <= 18; col++) {
    if (row === 1 && col > 1 && col < 18) continue;
    if (row <= 3 && col > 2 && col < 13) continue;
    var c = col <= 2 ? 'r' : col >= 13 ? 'b' : 'o';
    if (row === 1 && col === 18) c = 'b';
    cell(col, row, c, sym[col + ',' + row] || '');
  }
  for (var k = 0; k < 14; k++) { cell(4 + k, 9.0, 'g', ''); cell(4 + k, 10.0, 'g', ''); }
  p.push(D.text(x0 + 3 * cw - 6, y0 + 8.45 * ch, 'Ln', { size: 9, math: false, anchor: 'end' }), D.text(x0 + 3 * cw - 6, y0 + 9.45 * ch, 'An', { size: 9, math: false, anchor: 'end' }));
  [1, 2, 13, 18].forEach(function (g) { p.push(D.text(x0 + (g - 1) * cw + (cw - 2) / 2, y0 - 8, String(g), { size: 9, math: false, color: 'm' })); });
  p.push(D.text(x0 + 6.5 * cw, y0 + 2.1 * ch, 'd-block (groups 3–12)', { size: 10, math: false, color: 'o' }), D.text(x0 + 1 * cw, y0 + 7.45 * ch, 's-block', { size: 10, math: false, color: 'r' }), D.text(x0 + 15 * cw, y0 + 7.45 * ch, 'p-block', { size: 10, math: false, color: 'b' }), D.text(x0 + 10.5 * cw, y0 + 10.4 * ch, 'f-block (lanthanoids, actinoids)', { size: 10, math: false, color: 'g' }));
  return D.svg(x0 * 2 + 18 * cw, y0 + 10.9 * ch, p, 'Blocks of the periodic table');
})();

var IE = [1312, 2372, 520, 899, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 787, 1012, 1000, 1251, 1521, 419, 590], SYM = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
var figIE = D.plot({
  w: 440, h: 240, x: [0, 21], y: [0, 2600], xlabel: 'Z', ylabel: 'IE₁ (kJ/mol)', mathLabels: false, xticks: [[2, '2'], [10, '10'], [18, '18']], yticks: [[1000, '1000'], [2000, '2000']],
  extra: function (X, Y) { var pts = IE.map(function (v, i) { return [X(i + 1), Y(v)]; }), out = [D.poly(pts, { color: 'c', w: 1.8 })]; IE.forEach(function (v, i) { out.push(D.dot(X(i + 1), Y(v), { color: [1, 9, 17].indexOf(i) >= 0 ? 'r' : 'c', r: 3 })); if ([0, 1, 2, 3, 4, 6, 7, 9, 10, 11, 12, 14, 15, 17, 18].indexOf(i) >= 0) out.push(D.text(X(i + 1), Y(v) - 10, SYM[i], { size: 9, math: false })); }); return out; },
  label: 'First ionisation enthalpy of the first 20 elements'
});

var figRadius = D.plot({
  w: 400, h: 220, x: [0, 8], y: [0, 200], xlabel: 'group (1, 2, 13–17)', ylabel: 'radius (pm)', mathLabels: false, xticks: [], yticks: [[100, '100'], [200, '200']],
  extra: function (X, Y) {
    var out = [], per2 = [152, 111, 88, 77, 74, 66, 64], per3 = [186, 160, 143, 117, 110, 104, 99], s2 = ['Li', 'Be', 'B', 'C', 'N', 'O', 'F'], s3 = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'];
    [[per2, s2, 'b'], [per3, s3, 'r']].forEach(function (d) { out.push(D.poly(d[0].map(function (v, i) { return [X(i + 1), Y(v)]; }), { color: d[2], w: 2 })); d[0].forEach(function (v, i) { out.push(D.dot(X(i + 1), Y(v), { color: d[2], r: 3 }), D.text(X(i + 1), Y(v) - 11, d[1][i], { size: 9, math: false, color: d[2] })); }); });
    out.push(D.text(X(7.2), Y(60), 'period 2', { size: 10, math: false, color: 'b', anchor: 'start' }), D.text(X(7.2), Y(115), 'period 3', { size: 10, math: false, color: 'r', anchor: 'start' }));
    return out;
  },
  label: 'Atomic radius across periods 2 and 3'
});

var figTrends = D.svg(420, 200, [
  D.rect(90, 40, 260, 130, { color: 'm', w: 1.4, r: 6 }), D.text(220, 105, 'periodic table', { size: 12, math: false, color: 'm' }),
  D.arrow(100, 25, 340, 25, { color: 'g', w: 2, head: 8 }), D.text(220, 14, 'across a period: IE, EA, electronegativity ↑; radius, metallic character ↓', { size: 10, math: false, color: 'g' }),
  D.arrow(365, 45, 365, 165, { color: 'r', w: 2, head: 8 }), D.text(372, 70, 'down', { size: 10, math: false, color: 'r', anchor: 'start' }), D.text(372, 84, 'a group:', { size: 10, math: false, color: 'r', anchor: 'start' }), D.text(372, 100, 'radius,', { size: 10, math: false, color: 'r', anchor: 'start' }), D.text(372, 114, 'metallic ↑', { size: 10, math: false, color: 'r', anchor: 'start' }), D.text(372, 130, 'IE, EN ↓', { size: 10, math: false, color: 'r', anchor: 'start' }),
  D.text(50, 60, 'most', { size: 10, math: false, color: 'o' }), D.text(50, 74, 'metallic', { size: 10, math: false, color: 'o' }), D.text(50, 150, '(Cs, Fr)', { size: 10, math: false, color: 'o' }), D.arrow(80, 160, 95, 165, { color: 'o', w: 1, head: 5 }),
  D.text(300, 190, 'most electronegative: F (top right)', { size: 10, math: false, color: 'b' })
], 'Summary of periodic trends');

var figSucc = D.plot({ w: 320, h: 220, x: [0.3, 4.7], y: [0, 13000], noOrigin: true, ylabel: 'kJ/mol', mathLabels: false, xticks: [[1, 'IE₁'], [2, 'IE₂'], [3, 'IE₃'], [4, 'IE₄']], yticks: [[5000, '5000'], [10000, '10 000']],
  extra: function (X, Y) { return [578, 1817, 2745, 11577].map(function (v, i) { return D.rect(X(i + 1 - 0.3), Y(v), X(0.6) - X(0), Y(0) - Y(v), { color: i === 3 ? 'r' : 'b', fill: 'soft', w: 1.4 }) + D.text(X(i + 1), Y(v) - 9, String(v), { size: 10 }); }); },
  label: 'Successive ionisation enthalpies of aluminium' });

var figEGE = D.plot({ w: 320, h: 210, x: [0.3, 4.7], y: [-400, 0], noOrigin: true, mathLabels: false, xticks: [], yticks: [[-100, '−100'], [-200, '−200'], [-300, '−300']],
  extra: function (X, Y) { return [['F', -328], ['Cl', -349], ['Br', -325], ['I', -295]].map(function (d, i) { return D.rect(X(i + 1 - 0.3), Y(0), X(0.6) - X(0), Y(d[1]) - Y(0), { color: i === 1 ? 'r' : 'g', fill: 'soft', w: 1.4 }) + D.text(X(i + 1), Y(d[1]) + 12, '−' + String(-d[1]), { size: 10 }) + D.text(X(i + 1), Y(0) + 16, d[0], { size: 12, bold: true }); }); },
  label: 'Electron gain enthalpies of the halogens' });

// ---------- chapter text ----------
JEE.book('chemistry', 'periodicity', {
  intro: [
    R`There are 118 known elements. Studying each separately would be impossible, but arranging them in the <b>periodic table</b> reveals patterns: elements in the same column behave alike, and properties change gradually along rows. These patterns come directly from electronic configurations.`,
    R`This chapter traces the history of classification, the modern periodic law and the long form of the table, the s, p, d and f blocks, and the periodic trends in atomic and ionic radii, ionisation enthalpy, electron gain enthalpy, electronegativity, valence, and chemical reactivity.`
  ],
  sections: [
    { h: R`Why classify? Early attempts`, t: [0], blocks: [
      R`By the mid-1800s, more than 60 elements were known. Chemists looked for patterns to organise this knowledge and predict new elements.`,
      { points: [
        R`<b>Döbereiner's triads</b> (1829): groups of three similar elements in which the middle element's atomic mass is about the average of the other two: Li, Na, K (7, 23, 39); Cl, Br, I. Only a few triads worked.`,
        R`<b>Newlands' law of octaves</b> (1865): arranged by atomic mass, every eighth element resembled the first, like notes in music. It worked only up to calcium.`,
        R`<b>Mendeleev's periodic law</b> (1869): the properties of elements are a periodic function of their <b>atomic masses</b>. He arranged elements in rows and columns by mass and similar properties, boldly <b>left gaps</b> for undiscovered elements and predicted their properties (eka-aluminium = gallium, eka-silicon = germanium), and corrected some atomic masses. Lothar Meyer independently found similar patterns.`
      ] },
      R`Mendeleev's table had anomalies: some elements had to be placed out of mass order (Ar 39.9 before K 39.1; Te 127.6 before I 126.9), and isotopes had no proper place.`,
      { ex: { q: R`Check whether Ca (40.1), Sr (87.6) and Ba (137.3) form a Döbereiner triad.`,
        steps: [R`Average of the outer two: (40.1 + 137.3)/2 = 88.7, close to Sr (87.6).`], ans: R`Yes, roughly a triad` } },
      { check: { q: R`What was the most remarkable feature of Mendeleev's table?`, ans: R`The gaps he left for undiscovered elements, whose properties he predicted correctly.` } },
      { fig: D.svg(440, 124, (function () {
          var els = ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'K'], out = [], i;
          function cx(k) { return 26 + k * 28; }
          for (i = 0; i < els.length; i++) {
            var c = [0, 7, 14].indexOf(i) >= 0 ? 'r' : [6, 13].indexOf(i) >= 0 ? 'g' : 'm';
            out.push(D.rect(cx(i) - 13, 50, 26, 26, { color: c, fill: c === 'm' ? undefined : 'soft', w: 1.2, r: 3 }), D.text(cx(i), 63, els[i], { size: 11, color: c === 'm' ? 'k' : c, bold: c !== 'm' }));
          }
          out.push(D.path('M' + cx(0) + ' 48 Q ' + (cx(0) + cx(7)) / 2 + ' 6 ' + cx(7) + ' 48', { color: 'r', w: 1.4 }), D.path('M' + cx(7) + ' 48 Q ' + (cx(7) + cx(14)) / 2 + ' 6 ' + cx(14) + ' 48', { color: 'r', w: 1.4 }));
          out.push(D.text((cx(0) + cx(7)) / 2, 22, '8th element', { size: 10, color: 'r' }), D.text((cx(7) + cx(14)) / 2, 22, '8th element', { size: 10, color: 'r' }));
          out.push(D.path('M' + cx(6) + ' 78 Q ' + (cx(6) + cx(13)) / 2 + ' 118 ' + cx(13) + ' 78', { color: 'g', w: 1.4 }), D.text((cx(6) + cx(13)) / 2, 112, 'F and Cl: alike', { size: 10, color: 'g' }));
          return out;
        })(), 'Newlands\' law of octaves'), cap: R`Newlands arranged the known elements by atomic mass and noticed that every eighth element repeated the properties of the first, like the notes of a musical scale: Li, Na and K are all soft reactive metals, and F and Cl are both reactive non-metals. The pattern broke down after calcium, because the heavier elements include the d-block, where the period is longer than eight.` },
      R`Mendeleev's boldest step was to leave gaps. He placed elements by properties first and atomic mass second, so when the next known element did not fit the next box, he left the box empty and predicted the missing element. For "eka-aluminium" (below aluminium) he predicted an atomic mass near 68, a density near 5.9 g/cm³, a low melting point and an oxide of formula E₂O₃. Gallium, found in 1875, has atomic mass 69.7, density 5.9 g/cm³, melts at 30 °C and forms Ga₂O₃. Successful predictions like this one, and eka-silicon (germanium), made the table accepted.`,
      { ex: { q: R`Mendeleev placed tellurium (127.6) before iodine (126.9) even though tellurium is heavier. Why, and how does the modern table justify him?`,
        steps: [R`Tellurium resembles sulfur and selenium (group 16, valency 2 with hydrogen), and iodine resembles chlorine and bromine (group 17). Placing them by mass would put each in the wrong family.`, R`Moseley showed that the true ordering quantity is the atomic number: Te has Z = 52 and I has Z = 53, so the order Te, I is correct. The mass anomaly comes from tellurium's heavier isotopes.`],
        ans: R`properties demanded the swap; atomic numbers (52 < 53) confirm it` } }
    ] },

    { h: R`The modern periodic law and the periodic table`, t: [0], blocks: [
      R`In 1913 Moseley showed (from X-ray spectra) that atomic number, not atomic mass, is the fundamental property. <b>Modern periodic law:</b> the physical and chemical properties of elements are periodic functions of their <b>atomic numbers</b>. This resolved Mendeleev's anomalies.`,
      { fig: figTable, cap: R`The long form of the periodic table: 18 groups and 7 periods, divided into s, p, d and f blocks.` },
      R`The <b>long form</b> of the periodic table has 7 horizontal rows (<b>periods</b>) and 18 vertical columns (<b>groups</b>, numbered 1–18 by IUPAC). The period number equals the principal quantum number of the outermost shell. Periods contain 2, 8, 8, 18, 18, 32 and 32 elements. The lanthanoids (Z = 58–71) and actinoids (Z = 90–103) are placed separately at the bottom.`,
      R`Why 2, 8, 8, 18, 18, 32, 32? Each period fills the subshells available at that stage in the order of increasing energy: period 1 only 1s (2); periods 2 and 3, ns and np (2 + 6 = 8); periods 4 and 5 add the (n − 1)d subshell (2 + 10 + 6 = 18); periods 6 and 7 add (n − 2)f as well (2 + 14 + 10 + 6 = 32).`,
      { check: { q: R`How many elements are in the 4th period, and why?`, ans: R`18: filling 4s (2), 3d (10) and 4p (6).` } },
      { derive: R`Why atomic number, not atomic mass, sets the order (Moseley's evidence)`, steps: [R`Moseley measured the frequency ν of the characteristic X-rays (the Kα line) emitted by many elements and found \(\sqrt{\nu} = a(Z - b)\): a straight line against a whole number Z, with a and b constants.`, R`A straight line against atomic mass did not work: the points scattered, and some pairs (Ar/K, Co/Ni, Te/I) were in the wrong order.`, R`Since X-ray frequency depends on the charge of the nucleus seen by the inner electrons, Z is the nuclear charge. The chemical properties depend on the electrons, whose number equals Z in a neutral atom. Hence properties are periodic functions of atomic number.`] },
      { ex: { q: R`Which pairs of elements would be in the wrong order if the periodic table were arranged strictly by atomic mass?`,
        steps: [R`Compare masses and atomic numbers: Ar (39.9, Z = 18) and K (39.1, Z = 19); Co (58.9, Z = 27) and Ni (58.7, Z = 28); Te (127.6, Z = 52) and I (126.9, Z = 53).`, R`In each pair the element with the smaller Z is the heavier one, so ordering by mass would swap them.`],
        ans: R`Ar/K, Co/Ni and Te/I (also Th/Pa and U/Np)` } }
    ] },

    { h: R`Nomenclature of elements with Z > 100`, t: [0], blocks: [
      R`Newly made elements get a temporary IUPAC name until a permanent one is approved. The name is built from the digits of the atomic number using roots, ending in -ium:`,
      { table: { head: [R`Digit`, R`0`, R`1`, R`2`, R`3`, R`4`, R`5`, R`6`, R`7`, R`8`, R`9`], rows: [[R`Root`, R`nil`, R`un`, R`bi`, R`tri`, R`quad`, R`pent`, R`hex`, R`sept`, R`oct`, R`enn`], [R`Symbol`, R`n`, R`u`, R`b`, R`t`, R`q`, R`p`, R`h`, R`s`, R`o`, R`e`]] } },
      { ex: { q: R`Give the IUPAC temporary name and symbol for Z = 109 and Z = 120.`,
        steps: [R`109: un-nil-enn-ium; 120: un-bi-nil-ium.`], ans: R`Unnilennium (Une, now meitnerium); Unbinilium (Ubn)` } },
      R`The rule exists because newly made superheavy elements are often claimed by more than one laboratory, and naming them can take years. The systematic name gives every element an unambiguous label from the moment it is reported, until IUPAC approves a permanent name (for example, element 109 is now meitnerium, after Lise Meitner).`,
      { check: { q: R`What is the temporary symbol for element 114?`, ans: R`Uuq (ununquadium, now flerovium, Fl).` } },
      { ex: { q: R`Write the IUPAC temporary name and symbol of the elements with Z = 104 and Z = 118, and give their permanent names.`,
        steps: [R`104 → un + nil + quad + ium = unnilquadium, Unq (permanent: rutherfordium, Rf).`, R`118 → un + un + oct + ium = ununoctium, Uuo (permanent: oganesson, Og).`],
        ans: R`Unnilquadium (Unq) = Rf; Ununoctium (Uuo) = Og` } }
    ] },

    { h: R`Electronic configurations: periods and groups`, t: [1], blocks: [
      R`The position of an element in the table follows from its electronic configuration. Each period starts with an element having one electron in a new shell (ns¹) and ends with a noble gas (ns²np⁶, except He 1s²). Elements in the same group have the same <b>outer (valence) configuration</b>, which is why they have similar properties: group 1 is ns¹, group 17 is ns²np⁵.`,
      { ex: { q: R`An element has configuration 1s² 2s² 2p⁶ 3s² 3p⁴. Find its period, group and block.`,
        steps: [R`Outermost shell n = 3: period 3.`, R`Last electron in a p subshell: p-block; group = 10 + (2 + 4) = 16.`], ans: R`Period 3, group 16, p-block (sulphur)` } },
      { ex: { q: R`Find the period, group and block of the elements with Z = 26 and Z = 37.`,
        steps: [R`Z = 26: [Ar] 3d⁶ 4s². Highest shell n = 4; last electron enters 3d: d-block; group = number of (n − 1)d + ns electrons = 6 + 2 = 8.`, R`Z = 37: [Kr] 5s¹: period 5, s-block, group 1.`], ans: R`Fe: period 4, group 8, d-block; Rb: period 5, group 1, s-block` } },
      { check: { q: R`How is the group number of a p-block element found from its configuration?`, ans: R`10 + number of electrons in the outermost s and p subshells.` } },
      { derive: R`Why the periods have 2, 8, 8, 18, 18 and 32 elements`, steps: [R`A new period starts each time an electron enters a new main shell: period n begins with the filling of the ns orbital.`, R`It ends when the np orbitals are full, so it includes every orbital whose energy lies between ns and np (Aufbau order). Period 1 has only 1s: 2 elements. Periods 2 and 3 have ns and np: 2 + 6 = 8.`, R`Period 4 has 4s, 3d and 4p: 2 + 10 + 6 = 18, and period 5 likewise (5s, 4d, 5p). Period 6 adds 4f: 2 + 14 + 10 + 6 = 32, and so does period 7.`] },
      { ex: { q: R`An element is in period 4 and group 16. Write its electronic configuration and name it.`,
        steps: [R`Period 4 means n = 4 is the outermost shell. Group 16 means six valence electrons in 4s and 4p, with the 3d filled: \([Ar]\,3d^{10}\,4s^2\,4p^4\).`, R`Z = 18 + 10 + 6 = 34, which is selenium.`],
        ans: R`[Ar] 3d¹⁰ 4s² 4p⁴, selenium (Z = 34)` } }
    ] },

    { h: R`The s, p, d and f blocks`, t: [1], blocks: [
      { table: { head: [R`Block`, R`Groups`, R`Outer configuration`, R`Features`], rows: [
        [R`s-block`, R`1, 2`, R`ns¹⁻²`, R`reactive metals (alkali, alkaline earth); low IE; mostly ionic compounds; +1, +2 states`],
        [R`p-block`, R`13–18`, R`ns²np¹⁻⁶`, R`metals, metalloids, non-metals and noble gases; most non-metals are here`],
        [R`d-block (transition)`, R`3–12`, R`(n−1)d¹⁻¹⁰ns⁰⁻²`, R`metals; variable oxidation states; coloured, paramagnetic ions; catalysts`],
        [R`f-block (inner transition)`, R`lanthanoids, actinoids`, R`(n−2)f¹⁻¹⁴(n−1)d⁰⁻¹ns²`, R`metals; actinoids radioactive; most beyond U are synthetic`]] } },
      R`Elements are also classified as <b>metals</b> (left and centre, about 78% of elements), <b>non-metals</b> (top right) and <b>metalloids</b> (along the zigzag line: B, Si, Ge, As, Sb, Te), with intermediate properties.`,
      { ex: { q: R`To which block do these belong: (a) [Rn] 5f³ 6d¹ 7s² (b) [Ne] 3s² 3p³ (c) [Kr] 4d¹⁰ 5s²?`,
        steps: [R`Look at the subshell that receives the last (differentiating) electron.`], ans: R`(a) f-block (uranium) (b) p-block (phosphorus) (c) d-block (cadmium)` } },
      R`Metallic character fades towards the top right because those atoms are small and hold their electrons tightly. Metalloids sit on the border: silicon and germanium look metallic and conduct a little, but behave chemically like non-metals, which is exactly what makes them useful as semiconductors.`,
      { check: { q: R`Which block contains elements with configuration (n−1)d¹⁰ns²?`, ans: R`The d-block (group 12: Zn, Cd, Hg).` } },
      { derive: R`Finding the group number from the configuration`, steps: [R`<b>s-block:</b> group = number of ns electrons (1 or 2).`, R`<b>p-block:</b> group = 10 + number of ns and np electrons (so ns² np³ is group 15).`, R`<b>d-block:</b> group = number of ns electrons + number of (n − 1)d electrons (so 3d⁶ 4s² is group 8).`, R`<b>f-block:</b> all lanthanoids and actinoids are placed in group 3.`] }
    ] },

    { h: R`Atomic and ionic radii`, t: [2], blocks: [
      R`The size of an atom is not exact (the electron cloud has no sharp edge), so radii are measured from bond distances: the <b>covalent radius</b> (half the distance between two bonded atoms of the same element) and the <b>metallic radius</b> (half the distance between neighbouring atoms in a metal).`,
      { points: [R`A <b>cation</b> is smaller than its atom (fewer electrons, same nuclear charge, often a lost shell): Na 186 pm, Na⁺ 95 pm.`, R`An <b>anion</b> is larger than its atom (more electrons repelling each other, same nuclear charge): F 64 pm, F⁻ 136 pm.`, R`<b>Isoelectronic species</b> have the same number of electrons; among them, the one with the larger nuclear charge is smaller: O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺ (all 10 electrons).`] },
      { ex: { q: R`Arrange N³⁻, O²⁻, F⁻, Na⁺ and Mg²⁺ in order of increasing size.`,
        steps: [R`All have 10 electrons; nuclear charges 7, 8, 9, 11, 12.`, R`More protons pull the same electrons closer.`], ans: R`Mg²⁺ < Na⁺ < F⁻ < O²⁻ < N³⁻` } },
      { check: { q: R`Which is larger, Fe²⁺ or Fe³⁺?`, ans: R`Fe²⁺ (more electrons for the same nuclear charge).` } },
      { fig: D.plot({ w: 420, h: 230, x: [0.3, 6.7], y: [0, 210], noOrigin: true, mathLabels: false, ylabel: 'radius (pm)', xticks: [], yticks: [[50, '50'], [100, '100'], [150, '150']],
          extra: function (X, Y) {
            var d = [['N³⁻', 171, 7], ['O²⁻', 140, 8], ['F⁻', 136, 9], ['Na⁺', 95, 11], ['Mg²⁺', 65, 12], ['Al³⁺', 50, 13]], out = [];
            d.forEach(function (q, i) { var c = i < 3 ? 'b' : 'r'; out.push(D.rect(X(i + 1 - 0.3), Y(q[1]), X(0.6) - X(0), Y(0) - Y(q[1]), { color: c, fill: 'soft', w: 1.4 }), D.text(X(i + 1), Y(q[1]) - 18, q[0], { size: 12, color: c, bold: true }), D.text(X(i + 1), Y(q[1]) - 5, String(q[1]), { size: 10 }), D.text(X(i + 1), Y(0) + 12, 'Z = ' + q[2], { size: 10, color: 'm' })); });
            out.push(D.text(X(4.8), Y(190), 'all have 10 electrons', { size: 11, color: 'k' }));
            return out;
          }, label: 'Radii of an isoelectronic series' }), cap: R`Every species here has the neon configuration, 1s² 2s² 2p⁶. The only thing that changes is the nuclear charge, from 7 to 13. Each extra proton pulls the same ten electrons in more tightly, so the radius falls steadily: anions with low Z are large, cations with high Z are small.` },
      { derive: R`Isoelectronic species: larger nuclear charge, smaller radius`, steps: [R`Species with the same number of electrons have the same configuration, so the screening of the outer electrons by the inner ones is about the same.`, R`The effective nuclear charge felt by the outer electrons is \(Z_{eff} = Z - S\), with S nearly constant across the series. So \(Z_{eff}\) rises by one with every step in Z.`, R`A larger effective pull draws the electron cloud closer: radius falls as Z rises. A rough guide is to compare the ratio Z/(number of electrons): N³⁻ 7/10, F⁻ 9/10, Na⁺ 11/10, Al³⁺ 13/10, in order of shrinking size.`] },
      { fig: D.svg(420, 190, [
          D.circle(70, 105, 56, { color: 'r', fill: 'soft', w: 1.6 }), D.text(70, 100, 'Na', { size: 13, color: 'r', bold: true }), D.text(70, 117, '186 pm', { size: 10 }),
          D.circle(170, 105, 28.5, { color: 'r', fill: 'soft', w: 1.6 }), D.text(170, 100, 'Na⁺', { size: 12, color: 'r', bold: true }), D.text(170, 115, '95', { size: 10 }),
          D.circle(260, 105, 30, { color: 'g', fill: 'soft', w: 1.6 }), D.text(260, 100, 'Cl', { size: 12, color: 'g', bold: true }), D.text(260, 115, '99', { size: 10 }),
          D.circle(356, 105, 54, { color: 'g', fill: 'soft', w: 1.6 }), D.text(356, 100, 'Cl⁻', { size: 13, color: 'g', bold: true }), D.text(356, 117, '181 pm', { size: 10 }),
          D.arrow(100, 34, 158, 34, { color: 'r', w: 1.4, head: 6 }), D.text(129, 22, 'loses 3s¹', { size: 10, color: 'r' }),
          D.arrow(272, 34, 330, 34, { color: 'g', w: 1.4, head: 6 }), D.text(301, 22, 'gains 1 e⁻', { size: 10, color: 'g' }),
          D.text(120, 180, 'cation smaller than atom', { size: 11, color: 'r' }), D.text(310, 180, 'anion larger than atom', { size: 11, color: 'g' })
        ], 'Sizes of atoms and their ions, drawn to scale'), cap: R`Sodium loses its single 3s electron, and with it the whole third shell: Na⁺ is about half the size of Na. Chlorine gains an electron into its third shell; the extra electron–electron repulsion, with no extra protons, swells Cl⁻ to nearly twice the size of Cl.` },
      { derive: R`Why cation < neutral atom < anion`, steps: [R`<b>Cation:</b> same nuclear charge, fewer electrons. Electron–electron repulsion falls and each remaining electron feels a larger share of the nuclear pull. If the last electron was the only one in its shell (as for Na → Na⁺), a whole shell disappears and the shrinkage is large.`, R`<b>Anion:</b> same nuclear charge, more electrons. Repulsion rises, the screening increases and \(Z_{eff}\) per electron falls, so the cloud expands.`, R`For the same element, the more positive the charge, the smaller the ion: \(\text{Fe}^{3+} < \text{Fe}^{2+} < \text{Fe}\).`] },
      { ex: { q: R`Arrange Fe, Fe²⁺ and Fe³⁺ in order of increasing radius, and S, S²⁻ and Cl⁻ in order of increasing radius.`,
        steps: [R`Same element: more positive charge, smaller ion. Fe³⁺ < Fe²⁺ < Fe.`, R`S²⁻ and Cl⁻ are isoelectronic (18 electrons); Cl⁻ has the larger Z, so Cl⁻ < S²⁻. The neutral S atom is smaller than both anions, because it has two fewer electrons than S²⁻ with the same Z. So S < Cl⁻ < S²⁻.`],
        ans: R`Fe³⁺ < Fe²⁺ < Fe; S < Cl⁻ < S²⁻` } }
    ] },

    { h: R`Trends in atomic radius`, t: [2], blocks: [
      { fig: figRadius, cap: R`Atomic radius decreases across a period and is larger in period 3 than period 2.` },
      { points: [R`<b>Across a period</b> (left to right), radius decreases: electrons enter the same shell while the nuclear charge increases, so the effective nuclear charge pulls them closer.`, R`<b>Down a group</b>, radius increases: a new shell is added each time, outweighing the increase in nuclear charge (inner electrons shield the outer ones).`, R`Noble gases are not compared, since their radii are van der Waals radii (larger).`] },
      R`Exceptions: in the d-block the radius decreases only slightly across (the added electrons enter an inner d subshell and shield well), and the 4d and 5d elements have nearly equal radii (Zr 160 pm, Hf 159 pm) because of the <b>lanthanoid contraction</b>.`,
      { ex: { q: R`Arrange Mg, Na, K and Cl in order of increasing atomic radius.`,
        steps: [R`Na, Mg and Cl are in period 3: radius decreases across, so Cl < Mg < Na.`, R`K is below Na (a new shell), so it is largest.`], ans: R`Cl < Mg < Na < K` } },
      { analogy: R`Think of the outer electrons as children at the back of a crowded hall, trying to see a speaker (the nucleus). The rows of people in front (inner electrons) block some of the pull; this is <b>shielding</b>. The pull the outer electrons actually feel is the <b>effective nuclear charge</b>, Z_eff. Across a period, the speaker gets louder (more protons) but no new rows are added, so Z_eff rises and the electrons move closer.` },
      { check: { q: R`Which is larger: Li or F?`, ans: R`Li (radius decreases across the period).` } },
      R`Two anomalies in the radius trend are worth knowing. Down group 13, gallium (135 pm) is slightly <i>smaller</i> than aluminium (143 pm), because the ten 3d electrons added before gallium shield the nucleus poorly. In the sixth period, the fourteen 4f electrons shield poorly too; the result, called the <b>lanthanoid contraction</b>, makes the 5d metals almost the same size as the 4d metals above them (Zr 160 pm, Hf 159 pm).`,
      { derive: R`Estimating the effective nuclear charge (Slater's rules, simplified)`, steps: [R`For an electron in an s or p orbital of shell n: each other electron in shell n screens 0.35; each electron in shell n − 1 screens 0.85; each electron in deeper shells screens 1.00.`, R`For the 3s electron of Na (1s² 2s² 2p⁶ 3s¹): \(S = 8 \times 0.85 + 2 \times 1.00 = 8.8\), so \(Z_{eff} = 11 - 8.8 = 2.2\).`, R`For a 3p electron of Cl (1s² 2s² 2p⁶ 3s² 3p⁵): \(S = 6 \times 0.35 + 8 \times 0.85 + 2 \times 1.00 = 10.9\), so \(Z_{eff} = 17 - 10.9 = 6.1\). The much larger pull explains why Cl is smaller than Na in the same period.`] }
    ] },

    { h: R`Ionisation enthalpy`, t: [3], blocks: [
      R`The <b>ionisation enthalpy</b> \(\Delta_iH\) is the energy needed to remove the most loosely held electron from an isolated gaseous atom in its ground state: X(g) → X⁺(g) + e⁻. Successive ionisation enthalpies always increase: \(\Delta_iH_1 < \Delta_iH_2 < \Delta_iH_3\) (removing an electron from a positive ion is harder). A huge jump marks the start of a new (inner) shell: for Mg, IE₃ ≫ IE₂.`,
      { fig: figIE, cap: R`First ionisation enthalpy peaks at the noble gases and falls sharply at each alkali metal. Note the dips at B, O, Al and S.` },
      { h3: R`Factors and trends` },
      { points: [R`Larger nuclear charge and smaller size increase IE; more shielding by inner electrons and larger size decrease it.`, R`<b>Across a period</b>, IE generally increases (Zeff increases, size decreases).`, R`<b>Down a group</b>, IE decreases (size and shielding increase).`] },
      { h3: R`Exceptions` },
      { points: [R`<b>Be > B</b> (and Mg > Al): B loses a 2p electron, which is higher in energy and better shielded than Be's 2s electron.`, R`<b>N > O</b> (and P > S): N has a stable half-filled 2p³; in O, the fourth p electron is paired and repelled by its partner, so it is easier to remove.`] },
      { ex: { q: R`The first four ionisation enthalpies of an element are 578, 1817, 2745 and 11 577 kJ/mol. Which group is it in?`,
        steps: [R`The big jump comes after the third electron.`], ans: R`Three valence electrons: group 13 (it is aluminium)` } },
      { fig: figSucc, cap: R`The first three electrons of aluminium come from the third shell (3s² 3p¹). The fourth must come from the inner, complete second shell, so IE₄ is about four times IE₃. A jump like this reveals the number of valence electrons.` },
      { ex: { q: R`Arrange B, C, N and O in order of increasing first ionisation enthalpy.`,
        steps: [R`The general rise across period 2 is broken at O (paired p electron) and B (p electron above a full 2s).`], ans: R`B < C < O < N` } },
      { ex: { q: R`Why is the first ionisation enthalpy of sodium low (496 kJ/mol) but its second very high (4562 kJ/mol)?`,
        steps: [R`The first electron is the lone 3s electron, far from the nucleus and well shielded.`, R`The second must come from the stable, complete 2p⁶ shell of Na⁺, much closer to the nucleus.`], ans: R`Na⁺ has a noble-gas configuration; breaking into it costs a lot of energy` } },
      { check: { q: R`Why does nitrogen have a higher first ionisation enthalpy than oxygen?`, ans: R`Nitrogen's half-filled 2p³ configuration is extra stable; oxygen's paired 2p electron is easier to remove.` } },
      { derive: R`Why successive ionisation enthalpies always increase`, steps: [R`After one electron leaves, the species is a positive ion. The remaining electrons are held by the same nuclear charge but repel each other less, so each is held more tightly.`, R`Pulling a negative electron away from an ion that is already positive also requires more work than pulling it from a neutral atom. Hence \(\text{IE}_1 < \text{IE}_2 < \text{IE}_3 < \dots\) for every element.`, R`The increase is gradual while electrons come from the same shell, and very large when the next electron must come from an inner, noble-gas core. The position of that big jump tells the number of valence electrons.`] },
      { ex: { q: R`The first ionisation enthalpy of sodium is 496 kJ/mol. Find (a) the energy needed to ionise all the atoms in 1.0 g of sodium vapour, (b) the longest wavelength of light that could ionise a single sodium atom.`,
        steps: [R`(a) 1.0 g = 1/23 mol, so energy \(= 496/23 = 21.6\) kJ.`, R`(b) Per atom: \(\dfrac{496 \times 10^3}{6.02 \times 10^{23}} = 8.24 \times 10^{-19}\) J. \(\lambda = \dfrac{hc}{E} = \dfrac{1.99 \times 10^{-25}}{8.24 \times 10^{-19}} = 2.41 \times 10^{-7}\) m.`],
        ans: R`(a) 21.6 kJ; (b) about 241 nm (ultraviolet)` } }
    ] },

    { h: R`Electron gain enthalpy`, t: [4], blocks: [
      R`The <b>electron gain enthalpy</b> \(\Delta_{eg}H\) is the enthalpy change when an electron is added to an isolated gaseous atom: X(g) + e⁻ → X⁻(g). It is negative (energy released) for most atoms, especially the halogens; it is positive for noble gases and for adding a second electron (O⁻ + e⁻ → O²⁻ requires energy, against repulsion).`,
      { points: [R`<b>Across a period</b>, it generally becomes more negative (halogens are the most negative in each period).`, R`<b>Down a group</b>, it generally becomes less negative (the added electron is farther from the nucleus).`] },
      { h3: R`Exceptions` },
      { points: [R`<b>Cl has a more negative electron gain enthalpy than F</b> (−349 vs −328 kJ/mol): fluorine's 2p subshell is so small that the incoming electron is strongly repelled by the electrons already there.`, R`Likewise O is less negative than S.`, R`Be, Mg (filled s²), N (half-filled p³) and the noble gases have positive or nearly zero values.`] },
      { fig: figEGE, cap: R`Electron gain enthalpies of the halogens (kJ/mol). The value becomes less negative down group 17, except that chlorine (red) beats fluorine: the incoming electron finds the tiny 2p shell of F too crowded.` },
      { ex: { q: R`Arrange F, Cl, O and S in order of decreasing (most negative first) electron gain enthalpy.`,
        steps: [R`Values: Cl −349, F −328, S −200, O −141 kJ/mol. Halogens are more negative than chalcogens, and in each pair the period-3 element beats the small period-2 element.`], ans: R`Cl > F > S > O` } },
      { check: { q: R`Which element has the most negative electron gain enthalpy?`, ans: R`Chlorine.` } },
      { derive: R`Why the electron gain enthalpy of chlorine is more negative than that of fluorine`, steps: [R`Down a group the added electron enters a larger shell, so it is attracted less: the trend is towards less negative values (Cl → Br → I).`, R`Fluorine breaks the trend. Its 2p shell is very small and already crowded with seven electrons, so an incoming electron feels strong repulsion. Part of the attraction is cancelled.`, R`Chlorine's 3p shell is larger and less crowded. The added electron is farther from the nucleus but suffers much less repulsion, so more energy is released overall: \(\Delta_{eg}H\) is −349 kJ/mol for Cl and −328 kJ/mol for F. The same effect makes O (−141) less negative than S (−200).`] },
      { ex: { q: R`How much energy is released when 1.0 g of gaseous chlorine atoms becomes chloride ions? (Electron gain enthalpy of Cl = −349 kJ/mol.). How does this compare with the energy needed to ionise 1.0 g of sodium?`,
        steps: [R`1.0 g Cl = 1/35.5 mol, so energy released \(= 349/35.5 = 9.8\) kJ.`, R`Ionising 1.0 g of Na needs 21.6 kJ. Even per mole, 496 kJ in exceeds 349 kJ out, so forming gaseous Na⁺ and Cl⁻ ions from atoms is uphill. NaCl is stable only because of the large lattice energy released when the ions pack into a crystal.`],
        ans: R`9.8 kJ released; less than the energy needed to form the cation` } }
    ] },

    { h: R`Electronegativity`, t: [6], blocks: [
      R`<b>Electronegativity</b> is the tendency of an atom <b>in a molecule</b> to attract the shared electron pair towards itself. It is not a measurable energy but a relative scale; on the <b>Pauling scale</b>, F = 4.0 (most electronegative), O 3.5, N 3.0, Cl 3.0, C 2.5, H 2.1, Na 0.9, Cs 0.7.`,
      { points: [R`It increases across a period and decreases down a group.`, R`It is linked to non-metallic character: high electronegativity means non-metal.`, R`The difference in electronegativity between bonded atoms decides bond polarity: a large difference (> 1.7) gives mainly ionic bonds.`] },
      { fig: figTrends, cap: R`Summary: across a period, ionisation enthalpy, electron gain enthalpy (more negative) and electronegativity increase while size decreases; down a group the reverse.` },
      { ex: { q: R`Using Pauling electronegativities (Na 0.9, H 2.1, Cl 3.0), predict the type of bond in NaCl and in HCl.`,
        steps: [R`NaCl: difference 2.1 (> 1.7): mainly ionic.`, R`HCl: difference 0.9: polar covalent, with the H end δ+.`], ans: R`NaCl ionic; HCl polar covalent` } },
      { adv: R`Other scales exist. Mulliken defined electronegativity as the average of the ionisation enthalpy and the electron affinity, \(\chi = \frac12(IE + EA)\), which links it to measurable energies: an atom that holds its own electrons tightly and also welcomes an extra one attracts bonding electrons strongly.` },
      { check: { q: R`How is electronegativity different from electron gain enthalpy?`, ans: R`Electronegativity refers to a bonded atom attracting a shared pair (a relative number); electron gain enthalpy is a measurable energy for an isolated gaseous atom gaining an electron.` } },
      { derive: R`Electronegativity from ionisation and electron gain (Mulliken's idea)`, steps: [R`An atom that holds its own electrons tightly (high IE) and also attracts an extra electron strongly (large negative \(\Delta_{eg}H\)) will pull shared electrons towards itself.`, R`Mulliken therefore defined electronegativity as the average \(\chi_M = \dfrac{\text{IE} + \text{EA}}{2}\), where EA is the energy released on gaining an electron.`, R`This explains the trends: both IE and EA rise across a period and fall down a group, so electronegativity follows the same pattern, highest at F and lowest at Cs/Fr.`] },
      { ex: { q: R`Arrange the bonds C–H, N–H, O–H and F–H in order of increasing polarity. (χ: H 2.1, C 2.5, N 3.0, O 3.5, F 4.0)`,
        steps: [R`Differences: C–H 0.4, N–H 0.9, O–H 1.4, F–H 1.9.`, R`Polarity rises with the electronegativity difference.`],
        ans: R`C–H < N–H < O–H < F–H` } }
    ] },

    { h: R`Periodicity of valence and oxidation states`, t: [5], blocks: [
      R`The <b>valence</b> of representative elements is usually equal to the number of valence electrons (groups 1, 2, 13, 14) or 8 minus that number (groups 15–17). The oxidation states follow suit: Na +1, Mg +2, Al +3, C ±4, N −3, O −2, F −1. In oxygen compounds, elements show their group valency: Na₂O, MgO, Al₂O₃, SiO₂, P₄O₁₀, SO₃, Cl₂O₇.`,
      R`Heavier p-block elements also show lower oxidation states (the <b>inert pair effect</b>: Tl⁺ and Pb²⁺ are more stable than Tl³⁺ and Pb⁴⁺), and transition metals show many variable oxidation states (Mn +2 to +7).`,
      { ex: { q: R`Predict the formula of the compound formed between Al and O, and between Si and Cl.`,
        steps: [R`Al +3, O −2: Al₂O₃. Si +4, Cl −1: SiCl₄.`], ans: R`Al₂O₃; SiCl₄` } },
      { ex: { q: R`Predict the formulas of the highest oxide and the hydride of the element with Z = 15.`,
        steps: [R`Z = 15 is phosphorus, [Ne] 3s² 3p³: five valence electrons.`, R`Highest oxidation state +5 with oxygen; −3 with hydrogen.`], ans: R`P₄O₁₀ (empirically P₂O₅) and PH₃` } },
      { check: { q: R`Why is the oxidation state of fluorine always −1 in compounds?`, ans: R`It is the most electronegative element and needs just one electron to complete its octet.` } },
      { derive: R`Valence from the group number`, steps: [R`For s- and p-block elements, the valence is either the number of valence electrons or eight minus that number.`, R`Groups 1, 2 and 13 lose their valence electrons: valence 1, 2, 3. Groups 15, 16 and 17 usually gain or share to reach an octet: valence 3, 2, 1 with hydrogen. Group 14 shares four.`, R`With oxygen, many p-block elements show the full group valence in their highest oxide: Cl₂O₇ (7), SO₃ (6), P₄O₁₀ (5), because oxygen is electronegative enough to pull all the valence electrons.`] }
    ] },

    { h: R`Chemical reactivity and metallic character`, t: [7], blocks: [
      R`<b>Metallic character</b> (tendency to lose electrons) increases down a group and decreases across a period, so the most reactive metals (Cs, Fr) are at the bottom left and the most reactive non-metal (F) at the top right. Reactivity of metals rises down a group (Li → Cs); that of non-metals falls down a group (F → I).`,
      { h3: R`Anomalous properties of second-period elements` },
      R`The first member of each group (Li, Be, B, C, N, O, F) differs from the rest of its group because of its very small size, high charge/radius ratio, high electronegativity, and absence of d orbitals (so maximum covalency is 4). For example, Li resembles Mg and Be resembles Al: <b>diagonal relationship</b>. Nitrogen and oxygen form strong pπ–pπ multiple bonds (N≡N, O=O) while their heavier congeners do not.`,
      { h3: R`Acidic and basic character of oxides` },
      R`Across a period, oxides change from strongly <b>basic</b> (Na₂O) through <b>amphoteric</b> (Al₂O₃) to strongly <b>acidic</b> (Cl₂O₇): Na₂O + H₂O → 2NaOH; Cl₂O₇ + H₂O → 2HClO₄. Down a group, basic character increases. Some oxides are <b>neutral</b>: CO, NO, N₂O.`,
      { ex: { q: R`Arrange in order of increasing acidic character: SO₃, Na₂O, Al₂O₃, P₄O₁₀, MgO, Cl₂O₇, SiO₂.`,
        steps: [R`Across period 3, the elements change from metals to non-metals, and their oxides change from basic to acidic.`], ans: R`Na₂O < MgO < Al₂O₃ < SiO₂ < P₄O₁₀ < SO₃ < Cl₂O₇` } },
      { ex: { q: R`Why does lithium resemble magnesium more than sodium in some properties?`,
        steps: [R`Moving right in the table makes atoms smaller and more charged per unit size; moving down makes them larger. Diagonal neighbours (Li and Mg) end up with similar size and charge density, hence similar polarising power.`], ans: R`Diagonal relationship: similar charge/radius ratio` } },
      { check: { q: R`Is Al₂O₃ acidic or basic?`, ans: R`Amphoteric: it reacts with both acids and bases.` } },
      { fig: D.svg(430, 128, (function () {
          var ox = ['Na₂O', 'MgO', 'Al₂O₃', 'SiO₂', 'P₄O₁₀', 'SO₃', 'Cl₂O₇'], ch = [['strongly', 'basic'], ['basic', ''], ['ampho-', 'teric'], ['weakly', 'acidic'], ['acidic', ''], ['strongly', 'acidic'], ['most', 'acidic']], cl = ['r', 'r', 'o', 'b', 'b', 'b', 'b'], out = [], i;
          for (i = 0; i < 7; i++) { var x = 14 + i * 58; out.push(D.rect(x, 26, 54, 64, { color: cl[i], fill: 'soft', w: 1.2, r: 4 }), D.text(x + 27, 44, ox[i], { size: 12, color: cl[i], bold: true }), D.text(x + 27, 64, ch[i][0], { size: 9 }), D.text(x + 27, 76, ch[i][1], { size: 9 })); }
          out.push(D.text(215, 14, 'oxides of period 3 (highest oxidation state)', { size: 11, color: 'k' }), D.arrow(30, 108, 400, 108, { color: 'm', w: 1.6, head: 7 }), D.text(215, 122, 'metallic character falls, acidic character rises →', { size: 10, color: 'm' }));
          return out;
        })(), 'Acid–base character of the period 3 oxides'), cap: R`Across period 3 the elements change from metals to non-metals, and their oxides change from ionic and basic (Na₂O + H₂O → 2NaOH) through amphoteric Al₂O₃ (dissolves in both acids and alkalis) to covalent and acidic (SO₃ + H₂O → H₂SO₄). The same pattern holds in every period.` },
      { derive: R`Why oxides become more acidic across a period`, steps: [R`Across the period the electronegativity of the element E rises. In an E–O–H unit, a low-electronegativity metal lets the E–O bond break, releasing OH⁻: the oxide is basic.`, R`A high-electronegativity non-metal holds the oxygen firmly and pulls electron density from the O–H bond, which then breaks to release H⁺: the oxide is acidic.`, R`Elements of intermediate electronegativity (Al, Be, Zn) can break either bond depending on the partner, so their oxides are amphoteric.`] },
      { ex: { q: R`Write equations to show that aluminium oxide is amphoteric.`,
        steps: [R`With an acid it acts as a base: \(\text{Al}_2\text{O}_3 + 6\text{HCl} \rightarrow 2\text{AlCl}_3 + 3\text{H}_2\text{O}\).`, R`With an alkali it acts as an acid: \(\text{Al}_2\text{O}_3 + 2\text{NaOH} + 3\text{H}_2\text{O} \rightarrow 2\text{Na}[\text{Al(OH)}_4]\).`],
        ans: R`it reacts with both HCl and NaOH, forming a salt and water (or an aluminate) in each case` } }
    ] }
  ],
  summary: [
    R`Döbereiner's triads, Newlands' octaves, Mendeleev's table (atomic mass, gaps, predictions); Moseley: atomic number.`,
    R`Modern law: properties are periodic functions of atomic number; 7 periods, 18 groups; IUPAC names for Z > 100 (nil, un, bi, …).`,
    R`Blocks: s (groups 1–2), p (13–18), d (3–12), f (lanthanoids, actinoids).`,
    R`Radius: decreases across, increases down; cation < atom < anion; isoelectronic: more protons, smaller.`,
    R`Ionisation enthalpy: increases across, decreases down; exceptions Be > B, N > O; jumps reveal valence electrons.`,
    R`Electron gain enthalpy: most negative for halogens; Cl more negative than F; positive for noble gases.`,
    R`Electronegativity (Pauling): F 4.0; increases across, decreases down.`,
    R`Valence and oxidation states periodic; inert pair effect.`,
    R`Metallic character down and left; second-period anomalies; diagonal relationship; oxides basic → amphoteric → acidic across a period.`,
    R`A large jump between successive ionisation enthalpies marks the start of an inner shell and reveals the number of valence electrons.`
  ],
  refs: [
    { t: R`OpenStax Chemistry 2e, §2.5 The Periodic Table`, url: 'https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table' },
    { t: R`OpenStax Chemistry 2e, §6.5 Periodic Variations in Element Properties`, url: 'https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties' },
    { t: R`Wikipedia: Periodic trends`, url: 'https://en.wikipedia.org/wiki/Periodic_trends' },
    { t: R`Wikipedia: Systematic element name`, url: 'https://en.wikipedia.org/wiki/Systematic_element_name' }
  ]
});
})();
