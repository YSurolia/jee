// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('chemistry', 'periodicity', [
  { y: 2016, p: 1, n: 21, t: 2, type: 'mcq',
    q: R`The increasing order of atomic radii of the following Group 13 elements is`,
    options: [R`\(\mathrm{Al}&lt;\mathrm{Ga}&lt;\mathrm{In}&lt;\mathrm{Tl}\)`, R`\(\mathrm{Ga}&lt;\mathrm{Al}&lt;\mathrm{In}&lt;\mathrm{Tl}\)`, R`\(\mathrm{Al}&lt;\mathrm{In}&lt;\mathrm{Ga}&lt;\mathrm{Tl}\)`, R`\(\mathrm{Al}&lt;\mathrm{Ga}&lt;\mathrm{Tl}&lt;\mathrm{In}\)`], correct: 1,
    solution: R`Radii: Ga 135 pm, Al 143 pm, In 167 pm, Tl 170 pm. Ga is slightly smaller than Al because its ten 3d electrons shield the nuclear charge poorly.` },
  { y: 2020, p: 2, n: 19, t: 3, type: 'num',
    q: R`The \(1^{\text{st}}\), \(2^{\text{nd}}\), and the \(3^{\text{rd}}\) ionization enthalpies, \(I_1\), \(I_2\), and \(I_3\), of four atoms with atomic numbers \(n\), \(n+1\), \(n+2\), and \(n+3\), where \(n&lt;10\), are tabulated below in kJ/mol. What is the value of \(n\)?<table><tr><td>Atomic number</td><td>\(I_1\)</td><td>\(I_2\)</td><td>\(I_3\)</td></tr><tr><td>\(n\)</td><td>1681</td><td>3374</td><td>6050</td></tr><tr><td>\(n+1\)</td><td>2081</td><td>3952</td><td>6122</td></tr><tr><td>\(n+2\)</td><td>496</td><td>4562</td><td>6910</td></tr><tr><td>\(n+3\)</td><td>738</td><td>1451</td><td>7733</td></tr></table>`,
    answer: 9, tol: 0, unit: '',
    solution: R`Element \(n+2\) has a very low \(\mathrm{I_1}\) and a huge jump to \(\mathrm{I_2}\): an alkali metal. Element \(n+3\) jumps after the second electron: group 2. Element \(n+1\) has the highest \(\mathrm{I_1}\): a noble gas. With \(n&lt;10\) these are F, Ne, Na and Mg, so \(n=9\).` },
  { y: 2017, p: 2, n: 31, t: 7, type: 'multi',
    q: R`The option(s) with only amphoteric oxides is(are)`,
    options: [R`\(\mathrm{Cr}_{2} \mathrm{O}_{3}, \mathrm{BeO}, \mathrm{SnO}, \mathrm{SnO}_{2}\)`, R`\(\mathrm{Cr}_{2} \mathrm{O}_{3}, \mathrm{CrO}, \mathrm{SnO}, \mathrm{PbO}\)`, R`\(\mathrm{NO}, \mathrm{B}_{2} \mathrm{O}_{3}, \mathrm{PbO}, \mathrm{SnO}_{2}\)`, R`\(\mathrm{ZnO}, \mathrm{Al}_{2} \mathrm{O}_{3}, \mathrm{PbO}, \mathrm{PbO}_{2}\)`], correct: [0, 3],
    solution: R`(A) Cr₂O₃, BeO, SnO and SnO₂ are all amphoteric. (D) ZnO, Al₂O₃, PbO and PbO₂ are all amphoteric. In (B) CrO is basic. In (C) NO is neutral and B₂O₃ is acidic.` }
]);
})(String.raw);
