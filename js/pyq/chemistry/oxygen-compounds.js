// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('chemistry', 'oxygen-compounds', [
  { y: 2020, p: 2, n: 24, t: 1, type: 'num',
    q: R`An organic compound \(\left(\mathrm{C}_{8} \mathrm{H}_{10} \mathrm{O}_{2}\right)\) rotates plane-polarized light. It produces pink color with neutral \(\mathrm{FeCl}_{3}\) solution. What is the total number of all the possible isomers for this compound?`,
    answer: 6, tol: 0, unit: '',
    solution: R`Violet or pink with neutral FeCl₃ means a phenol. With 8 carbons, the remaining two must make a chiral side chain, –CH(OH)CH₃. It can be ortho, meta or para to the OH, and each has R and S forms: \(3\times2=6\).` },
  { y: 2023, p: 1, n: 51, t: 3, type: 'mcq',
    q: R`The major products obtained from the reactions in List-II are the reactants for the named reactions mentioned in List-I. Match List-I with List-II and choose the correct option.<br><b>List-I</b><br>(P) Etard reaction<br>(Q) Gattermann reaction<br>(R) Gattermann-Koch reaction<br>(S) Rosenmund reduction<br><b>List-II</b><br>(1) Acetophenone \(\stackrel{\mathrm{Zn}-\mathrm{Hg}, \mathrm{HCl}}{\longrightarrow}\)<br>(2) Toluene \(\underset{\text{(ii)}\mathrm{SOCl}_{2}}{\stackrel{\text { (i) } \mathrm{KMnO}_{4}, \mathrm{KOH}, \Delta}{\longrightarrow}}\)<br>(3) Benzene \(\underset{\text { anhyd. } \mathrm{AlCl}_{3}}{\stackrel{\mathrm{CH}_{3} \mathrm{Cl}}{\longrightarrow}}\)<br>(4) Aniline \(\underset{273-278 \mathrm{~K}}{\stackrel{\mathrm{NaNO}_{2} / \mathrm{HCl}}{\longrightarrow}}\)<br>(5) Phenol \(\stackrel{\mathrm{Zn}, \Delta}{\longrightarrow}\)`,
    options: [R`\(\mathrm{P} \rightarrow 2\); \(\mathrm{Q} \rightarrow 4 ; \mathrm{R} \rightarrow 1 ; \mathrm{S} \rightarrow 3\)`, R`\(\mathrm{P} \rightarrow 1\); \(\mathrm{Q} \rightarrow 3\); \(\mathrm{R} \rightarrow 5\); \(\mathrm{S} \rightarrow 2\)`, R`\(\mathrm{P} \rightarrow 3\); \(\mathrm{Q} \rightarrow 2 ; \mathrm{R} \rightarrow 1\); \(\mathrm{S} \rightarrow 4\)`, R`\(\mathrm{P} \rightarrow 3\); \(\mathrm{Q} \rightarrow 4\); R \(\rightarrow 5\); \(\mathrm{S} \rightarrow 2\)`], correct: 3,
    solution: R`(1) gives ethylbenzene, (2) benzoyl chloride, (3) toluene, (4) benzenediazonium chloride, (5) benzene.<br>Etard oxidises toluene (P → 3). Gattermann uses a diazonium salt (Q → 4). Gattermann–Koch uses benzene (R → 5). Rosenmund reduces an acid chloride (S → 2).` }
]);
})(String.raw);
