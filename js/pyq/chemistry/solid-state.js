// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('chemistry', 'solid-state', [
  { y: 2022, p: 2, n: 51, t: 2, type: 'mcq',
    q: R`Atom \(\mathrm{X}\) occupies the fcc lattice sites as well as alternate tetrahedral voids of the same lattice. The packing efficiency (in %) of the resultant solid is closest to`,
    options: [R`25`, R`35`, R`55`, R`75`], correct: 1,
    solution: R`The cell has \(4+4=8\) atoms. Atoms touch along the body diagonal: \(2r=\frac{\sqrt3a}4\), so \(r=\frac{\sqrt3a}8\). Packing \(=\frac{8\times\frac43\pi r^3}{a^3}=\frac{\sqrt3\pi}{16}=34\%\), the diamond structure. The closest option is 35.` },
  { y: 2016, p: 2, n: 27, t: 2, type: 'multi',
    q: R`The CORRECT statement(s) for cubic close packed (ccp) three dimensional structure is(are)`,
    options: [R`The number of the nearest neighbours of an atom present in the topmost layer is 12`, R`The efficiency of atom packing is \(74 \%\)`, R`The number of octahedral and tetrahedral voids per atom are 1 and 2 , respectively`, R`The unit cell edge length is \(2 \sqrt{2}\) times the radius of the atom`], correct: [1, 2, 3],
    solution: R`An atom inside ccp has 12 neighbours, but one in the topmost layer has no layer above it, so it has only 9 (A false). Packing is 74% (B true), with 1 octahedral and 2 tetrahedral voids per atom (C true). The face diagonal is \(4r=\sqrt2a\), so \(a=2\sqrt2r\) (D true).` },
  { y: 2023, p: 2, n: 40, t: 3, type: 'multi',
    q: R`Atoms of metals \(\mathrm{x}, \mathrm{y}\), and \(\mathrm{z}\) form face-centred cubic (fcc) unit cell of edge length \(\mathrm{L}_{\mathrm{x}}\), body-centred cubic (bcc) unit cell of edge length \(\mathrm{L}_{\mathrm{y}}\), and simple cubic unit cell of edge length \(\mathrm{L}_{\mathrm{z}}\), respectively.<br>If \(\mathrm{r}_{\mathrm{z}}=\frac{\sqrt{3}}{2} \mathrm{r}_{\mathrm{y}} ; \mathrm{r}_{\mathrm{y}}=\frac{8}{\sqrt{3}} \mathrm{r}_{\mathrm{x}} ; \mathrm{M}_{\mathrm{z}}=\frac{3}{2} \mathrm{M}_{\mathrm{y}}\) and \(\mathrm{M}_{\mathrm{Z}}=3 \mathrm{M}_{\mathrm{x}}\), then the correct statement(s) is(are)<br>[Given: \(M_{x}, M_{y}\), and \(M_{z}\) are molar masses of metals \(x, y\), and \(z\), respectively.<br>\(r_{x}, r_{y}\), and \(r_{z}\) are atomic radii of metals \(x, y\), and \(z\), respectively.]`,
    options: [R`Packing efficiency of unit cell of \(x&gt;\) Packing efficiency of unit cell of \(y&gt;\) Packing efficiency of unit cell of \(z\)`, R`\(\mathrm{L}_{\mathrm{y}}&gt;\mathrm{L}_{\mathrm{z}}\)`, R`\(\mathrm{L}_{\mathrm{x}}&gt;\mathrm{L}_{\mathrm{y}}\)`, R`Density of \(x&gt;\) Density of \(y\)`], correct: [0, 1, 3],
    solution: R`Packing: fcc 74%, bcc 68%, simple cubic 52% (A true). In terms of \(r_x\): \(r_y=\frac8{\sqrt3}r_x\) and \(r_z=4r_x\).<br>\(L_x=2\sqrt2r_x=2.83r_x\), \(L_y=\frac{4r_y}{\sqrt3}=10.7r_x\), \(L_z=2r_z=8r_x\). So \(L_y&gt;L_z\) (B true) and \(L_x&lt;L_y\) (C false).<br>\(M_y=2M_x\). Density of x \(\propto\frac{4M_x}{22.6}\), of y \(\propto\frac{2\times2M_x}{1214}\), so x is denser (D true).` },
  { y: 2017, p: 1, n: 26, t: 3, type: 'num',
    q: R`A crystalline solid of a pure substance has a face-centred cubic structure with a cell edge of \(400 \mathrm{pm}\). If the density of the substance in the crystal is \(8 \mathrm{~g} \mathrm{~cm}^{-3}\), then the number of atoms present in \(256 \mathrm{~g}\) of the crystal is \(N \times 10^{24}\). What is the value of \(N\)?`,
    answer: 2, tol: 0, unit: '',
    solution: R`Mass of one unit cell: \(8\times(4\times10^{-8})^3=5.12\times10^{-22}\) g. It has 4 atoms, so each weighs \(1.28\times10^{-22}\) g. In 256 g: \(\frac{256}{1.28\times10^{-22}}=2\times10^{24}\) atoms, so \(N=2\).` },
  { y: 2018, p: 1, n: 27, t: 4, type: 'num',
    q: R`Consider an ionic solid \(\mathbf{M X}\) with \(\mathrm{NaCl}\) structure. Construct a new structure (Z) whose unit cell is constructed from the unit cell of \(\mathbf{M X}\) following the sequential instructions given below. Neglect the charge balance.<br>(i) Remove all the anions (X) except the central one<br>(ii) Replace all the face centered cations (M) by anions (X)<br>(iii) Remove all the corner cations (M)<br>(iv) Replace the central anion (X) with cation (M)<br>What is the value of \(\left(\frac{\text { number of anions }}{\text { number of cations }}\right)\) in \(\mathbf{Z}\)?`,
    answer: 3, tol: 0.01, unit: '',
    solution: R`In the NaCl cell M sits at corners and face centres, X at edge centres and the body centre. (i) Only the central X stays. (ii) The 6 face centres become X: \(6\times\frac12=3\) anions. (iii) No corner cations. (iv) The centre becomes M: 1 cation. Ratio \(=3\).` }
]);
})(String.raw);
