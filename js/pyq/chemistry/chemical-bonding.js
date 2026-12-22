// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('chemistry', 'chemical-bonding', [
  { y: 2019, p: 1, n: 27, t: 3, type: 'multi',
    q: R`Each of the following options contains a set of four molecules. Identify the option(s) where all four molecules possess permanent dipole moment at room temperature.`,
    options: [R`\(\mathrm{BeCl}_{2}, \mathrm{CO}_{2}, \mathrm{BCl}_{3}, \mathrm{CHCl}_{3}\)`, R`\(\mathrm{NO}_{2}, \mathrm{NH}_{3}, \mathrm{POCl}_{3}, \mathrm{CH}_{3} \mathrm{Cl}\)`, R`\(\mathrm{BF}_{3}, \mathrm{O}_{3}, \mathrm{SF}_{6}, \mathrm{XeF}_{6}\)`, R`\(\mathrm{SO}_{2}, \mathrm{C}_{6} \mathrm{H}_{5} \mathrm{Cl}, \mathrm{H}_{2} \mathrm{Se}, \mathrm{BrF}_{5}\)`], correct: [1, 3],
    solution: R`(B) NO₂ (bent), NH₃, POCl₃ and CH₃Cl are all polar. (D) SO₂, C₆H₅Cl, H₂Se and BrF₅ (square pyramidal) are all polar. (A) has the non-polar BeCl₂, CO₂ and BCl₃; (C) has the non-polar BF₃ and SF₆.` },
  { y: 2017, p: 1, n: 28, t: 4, type: 'num',
    q: R`What is the sum of the number of lone pairs of electrons on each central atom in the following species?<br>\(\left[\mathrm{TeBr}_{6}\right]^{2-},\left[\mathrm{BrF}_{2}\right]^{+}, \mathrm{SNF}_{3}\), and \(\left[\mathrm{XeF}_{3}\right]^{-}\)<br>(Atomic numbers: \(\mathrm{N}=7, \mathrm{~F}=9, \mathrm{~S}=16, \mathrm{Br}=35, \mathrm{Te}=52, \mathrm{Xe}=54\) )`,
    answer: 6, tol: 0, unit: '',
    solution: R`\(\mathrm{[TeBr_6]^{2-}}\): 1. \(\mathrm{[BrF_2]^+}\): 2. SNF₃: 0 (sulphur uses all six electrons in bonds). \(\mathrm{[XeF_3]^-}\): 3. The sum is 6.` },
  { y: 2016, p: 1, n: 27, t: 4, type: 'multi',
    q: R`The compound(s) with TWO lone pairs of electrons on the central atom is(are)`,
    options: [R`\(\mathrm{BrF}_{5}\)`, R`\(\mathrm{ClF}_{3}\)`, R`\(\mathrm{XeF}_{4}\)`, R`\(\mathrm{SF}_{4}\)`], correct: [1, 2],
    solution: R`Lone pairs on the central atom: BrF₅ has \(\frac{7-5}2=1\); ClF₃ has \(\frac{7-3}2=2\); XeF₄ has \(\frac{8-4}2=2\); SF₄ has \(\frac{6-4}2=1\).` },
  { y: 2023, p: 2, n: 43, t: 5, type: 'num',
    q: R`Among \(\left[\mathrm{I}_{3}\right]^{+},\left[\mathrm{SiO}_{4}\right]^{4-}, \mathrm{SO}_{2} \mathrm{Cl}_{2}, \mathrm{XeF}_{2}, \mathrm{SF}_{4}, \mathrm{ClF}_{3}, \mathrm{Ni}(\mathrm{CO})_{4}, \mathrm{XeO}_{2} \mathrm{~F}_{2},\left[\mathrm{PtCl}_{4}\right]^{2-}, \mathrm{XeF}_{4}\), and \(\mathrm{SOCl}_{2}\), what is the total number of species having \(s p^{3}\) hybridised central atom?`,
    answer: 5, tol: 0, unit: '',
    solution: R`\(sp^3\): \(\mathrm{[I_3]^+}\) (2 bonds + 2 lone pairs), \(\mathrm{[SiO_4]^{4-}}\), SO₂Cl₂, Ni(CO)₄ and SOCl₂: 5. XeF₂, SF₄, ClF₃ and XeO₂F₂ are \(sp^3d\), \(\mathrm{[PtCl_4]^{2-}}\) is \(dsp^2\), and XeF₄ is \(sp^3d^2\).` },
  { y: 2022, p: 1, n: 45, t: 7, type: 'multi',
    q: R`For diatomic molecules, the correct statement(s) about the molecular orbitals formed by the overlap of two \(2 p_{z}\) orbitals is(are)`,
    options: [R`\(\sigma\) orbital has a total of two nodal planes.`, R`\(\sigma^{*}\) orbital has one node in the \(x z\)-plane containing the molecular axis.`, R`\(\pi\) orbital has one node in the plane which is perpendicular to the molecular axis and goes through the center of the molecule.`, R`\(\pi^{*}\) orbital has one node in the \(x y\)-plane containing the molecular axis.`], correct: [0, 3],
    solution: R`Taking the internuclear axis as z, the σ orbital from two \(2p_z\) orbitals keeps the nodal plane of each p orbital, at each nucleus: two in all (A true). The node of σ* lies perpendicular to the axis, not along it (B false). A π orbital has its node in the plane that contains the axis, not perpendicular to it (C false). For sideways overlap of \(p_z\) orbitals the axis lies in the xy-plane, and that plane is a node of π* too (D true).` },
  { y: 2022, p: 2, n: 41, t: 7, type: 'num',
    q: R`Thermal decomposition of \(\mathrm{AgNO}_{3}\) produces two paramagnetic gases. What is the total number of electrons present in the antibonding molecular orbitals of the gas that has the higher number of unpaired electrons?`,
    answer: 6, tol: 0, unit: '',
    solution: R`\(\mathrm{2AgNO_3}\to \mathrm{2Ag}+\mathrm{2NO_2}+\mathrm{O_2}\). O₂ has two unpaired electrons, NO₂ only one. In O₂ the antibonding electrons are \(\sigma_{1s}^{*2}\), \(\sigma_{2s}^{*2}\) and two in \(\pi^*\): 6 in all.` },
  { y: 2016, p: 2, n: 25, t: 7, type: 'multi',
    q: R`According to Molecular Orbital Theory,`,
    options: [R`\(\mathrm{C}_{2}^{2-}\) is expected to be diamagnetic`, R`\(\mathrm{O}_{2}^{2+}\) is expected to have a longer bond length than \(\mathrm{O}_{2}\)`, R`\(\mathrm{N}_{2}^{+}\)and \(\mathrm{N}_{2}^{-}\)have the same bond order`, R`\(\mathrm{He}_{2}^{+}\)has the same energy as two isolated He atoms`], correct: [0, 2],
    solution: R`C₂²⁻ has 14 electrons like N₂, all paired (A true). O₂²⁺ has bond order 3, so its bond is shorter than in O₂ (B false). N₂⁺ and N₂⁻ both have bond order 2.5 (C true). He₂⁺ has bond order 0.5, so it is lower in energy than separate atoms (D false).` }
]);
})(String.raw);
