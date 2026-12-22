// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('chemistry', 'goc', [
  { y: 2019, p: 2, n: 32, t: 2, type: 'num',
    q: R`What is the total number of isomers, considering both structural and stereoisomers, of cyclic ethers with the molecular formula \(\mathrm{C}_{4} \mathrm{H}_{8} \mathrm{O}\)?`,
    answer: 10, tol: 0.01, unit: '',
    solution: R`Five-membered: tetrahydrofuran (1). Four-membered: 2-methyloxetane (R and S: 2), 3-methyloxetane (1). Three-membered: ethyloxirane (2), 2,2-dimethyloxirane (1), 2,3-dimethyloxirane (cis meso and a trans pair: 3). Total \(=10\).` },
  { y: 2021, p: 2, n: 31, t: 3, type: 'mcq',
    q: R`Correct match of the \(\mathbf{C}-\mathbf{H}\) bonds (shown in bold) in Column \(\mathbf{J}\) with their BDE in Column \(\mathbf{K}\) is<table><tr><td>Column J: molecule</td><td>Column K: BDE (kcal mol⁻¹)</td></tr><tr><td>(P) \(\mathbf{H}-\mathrm{CH(CH_3)_2}\)</td><td>(i) 132</td></tr><tr><td>(Q) \(\mathbf{H}-\mathrm{CH_2Ph}\)</td><td>(ii) 110</td></tr><tr><td>(R) \(\mathbf{H}-\mathrm{CH=CH_2}\)</td><td>(iii) 95</td></tr><tr><td>(S) \(\mathbf{H}-\mathrm{C\equiv CH}\)</td><td>(iv) 88</td></tr></table>`,
    options: [R`P – iii, Q – iv, R – ii, S – i`, R`P – i, Q – ii, R – iii, S – iv`, R`P – iii, Q – ii, R – i, S – iv`, R`P – ii, Q – i, R – iv, S – iii`], correct: 0,
    solution: R`The more s character carbon uses, the stronger its C–H bond: alkynyl (\(sp\)) 132, vinyl (\(sp^2\)) 110. Among the \(sp^3\) ones, the radical left behind decides: benzyl is stabilised by resonance, so its bond is the weakest (88), and the 2° isopropyl radical comes next (95).` }
]);
})(String.raw);
