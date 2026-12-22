// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('chemistry', 'd-f-block', [
  { y: 2018, p: 1, n: 25, t: 2, type: 'num',
    q: R`Among the species given below, what is the total number of diamagnetic species?<br>\(\mathrm{H}\) atom, \(\mathrm{NO}_{2}\) monomer, \(\mathrm{O}_{2}^{-}\)(superoxide), dimeric sulphur in vapour phase,<br>\(\mathrm{Mn}_{3} \mathrm{O}_{4},\left(\mathrm{NH}_{4}\right)_{2}\left[\mathrm{FeCl}_{4}\right],\left(\mathrm{NH}_{4}\right)_{2}\left[\mathrm{NiCl}_{4}\right], \mathrm{K}_{2} \mathrm{MnO}_{4}, \mathrm{~K}_{2} \mathrm{CrO}_{4}\)`,
    answer: 1, tol: 0.01, unit: '',
    solution: R`Only K₂CrO₄ is diamagnetic (Cr⁶⁺, d⁰).<br>Paramagnetic: H atom, NO₂ and O₂⁻ (1 unpaired electron each), S₂ (like O₂, two), Mn₃O₄, \(\mathrm{[FeCl_4]^{2-}}\) (d⁶), \(\mathrm{[NiCl_4]^{2-}}\) (d⁸, tetrahedral) and K₂MnO₄ (d¹).` },
  { y: 2020, p: 2, n: 21, t: 3, type: 'num',
    q: R`In the chemical reaction between stoichiometric quantities of \(\mathrm{KMnO}_{4}\) and \(\mathrm{KI}\) in weakly basic solution, what is the number of moles of \(\mathrm{I}_{2}\) released for 4 moles of \(\mathrm{KMnO}_{4}\) consumed?`,
    answer: 6, tol: 0, unit: '',
    solution: R`\(\mathrm{2KMnO_4}+\mathrm{6KI}+\mathrm{4H_2O}\to \mathrm{2MnO_2}+\mathrm{3I_2}+\mathrm{8KOH}\). So 4 mol of KMnO₄ gives 6 mol of I₂.` },
  { y: 2020, p: 2, n: 22, t: 3, type: 'num',
    q: R`An acidified solution of potassium chromate was layered with an equal volume of amyl alcohol. When it was shaken after the addition of \(1 \mathrm{~mL}\) of \(3 \% \mathrm{H}_{2} \mathrm{O}_{2}\), a blue alcohol layer was obtained. The blue color is due to the formation of a chromium (VI) compound ' \(\mathbf{X}\) '. What is the number of oxygen atoms bonded to chromium through only single bonds in a molecule of \(\mathbf{X}\) ?`,
    answer: 4, tol: 0, unit: '',
    solution: R`X is CrO₅, CrO(O₂)₂, blue in the alcohol layer. Chromium has one double-bonded oxygen and two peroxide (O–O) groups, so 4 oxygen atoms are held only by single bonds.` },
  { y: 2019, p: 1, n: 24, t: 3, type: 'multi',
    q: R`Fusion of \(\mathrm{MnO}_{2}\) with \(\mathrm{KOH}\) in presence of \(\mathrm{O}_{2}\) produces a salt W. Alkaline solution of \(\mathbf{W}\) upon electrolytic oxidation yields another salt \(\mathrm{X}\). The manganese containing ions present in \(\mathbf{W}\) and \(\mathbf{X}\), respectively, are \(\mathbf{Y}\) and \(\mathbf{Z}\). Correct statement(s) is(are)`,
    options: [R`In aqueous acidic solution, \(\mathrm{Y}\) undergoes disproportionation reaction to give \(\mathrm{Z}\) and \(\mathrm{MnO}_{2}\)`, R`Both \(\mathrm{Y}\) and \(\mathrm{Z}\) are coloured and have tetrahedral shape`, R`\(\mathrm{Y}\) is diamagnetic in nature while \(\mathrm{Z}\) is paramagnetic`, R`In both \(\mathrm{Y}\) and \(\mathrm{Z}, \pi\)-bonding occurs between \(p\)-orbitals of oxygen and \(d\)-orbitals of manganese`], correct: [0, 1, 3],
    solution: R`W is K₂MnO₄ and X is KMnO₄, so Y is \(\mathrm{MnO_4^{2-}}\) (green) and Z is \(\mathrm{MnO_4^-}\) (purple).<br>In acid \(\mathrm{3MnO_4^{2-}}+\mathrm{4H^+}\to \mathrm{2MnO_4^-}+\mathrm{MnO_2}+\mathrm{2H_2O}\) (A true). Both are tetrahedral and coloured (B true), with π bonding from oxygen p to manganese d orbitals (D true). Manganate is d¹, paramagnetic; permanganate is d⁰, diamagnetic (C false).` },
  { y: 2016, p: 1, n: 34, t: 3, type: 'num',
    q: R`In neutral or faintly alkaline solution, 8 moles of permanganate anion quantitatively oxidize thiosulphate anions to produce \(\mathbf{X}\) moles of a sulphur containing product. What is the magnitude of \(\mathbf{X}\)?`,
    answer: 6, tol: 0, unit: '',
    solution: R`\(\mathrm{8MnO_4^-}+\mathrm{3S_2O_3^{2-}}+\mathrm{H_2O}\to \mathrm{8MnO_2}+\mathrm{6SO_4^{2-}}+\mathrm{2OH^-}\). So 6 moles of sulphate form.` }
]);
})(String.raw);
