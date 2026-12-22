// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('chemistry', 'equilibrium', [
  { y: 2020, p: 2, n: 36, t: 6, type: 'num',
    q: R`An acidified solution of \(0.05 \mathrm{M} \mathrm{Zn}^{2+}\) is saturated with \(0.1 \mathrm{M} \mathrm{H}_{2} \mathrm{~S}\). What is the minimum molar concentration (M) of \(\mathrm{H}^{+}\)required to prevent the precipitation of \(\mathrm{ZnS}\) ?<br>Use \(K_{\mathrm{sp}}(\mathrm{ZnS})=1.25 \times 10^{-22}\) and<br>overall dissociation constant of \(\mathrm{H}_{2} \mathrm{~S}, K_{\mathrm{NET}}=K_{1} K_{2}=1 \times 10^{-21}\).`,
    answer: 0.2, tol: 0.005, unit: R`M`,
    solution: R`To avoid precipitation \([S^{2-}]\le\frac{1.25\times10^{-22}}{0.05}=2.5\times10^{-21}\). \([H^+]^2=\frac{K_{NET}[H_2S]}{[S^{2-}]}=\frac{10^{-21}\times0.1}{2.5\times10^{-21}}=0.04\), so \([H^+]=0.2\) M.` },
  { y: 2022, p: 1, n: 39, t: 8, type: 'num',
    q: R`A solution is prepared by mixing \(0.01 \mathrm{~mol}\) each of \(\mathrm{H}_{2} \mathrm{CO}_{3}, \mathrm{NaHCO}_{3}, \mathrm{Na}_{2} \mathrm{CO}_{3}\), and \(\mathrm{NaOH}\) in \(100 \mathrm{~mL}\) of water. What is the \(p \mathrm{H}\) of the resulting solution?<br>[Given: \(p \mathrm{~K}_{\mathrm{a} 1}\) and \(p \mathrm{~K}_{\mathrm{a} 2}\) of \(\mathrm{H}_{2} \mathrm{CO}_{3}\) are 6.37 and 10.32, respectively; \(\log 2=0.30\) ]`,
    answer: 10.02, tol: 0.02, unit: '',
    solution: R`NaOH turns the H₂CO₃ into HCO₃⁻. Now there is 0.02 mol HCO₃⁻ and 0.01 mol CO₃²⁻, a buffer: \(pH=10.32+\log\frac{0.01}{0.02}=10.32-0.30=10.02\).` },
  { y: 2023, p: 1, n: 40, t: 9, type: 'mcq',
    q: R`On decreasing the \(p \mathrm{H}\) from 7 to 2, the solubility of a sparingly soluble salt (MX) of a weak acid (HX) increased from \(10^{-4} \mathrm{~mol} \mathrm{~L}^{-1}\) to \(10^{-3} \mathrm{~mol} \mathrm{~L}^{-1}\). The \(p\mathrm{~K}_{\mathrm{a}}\) of \(\mathrm{HX}\) is`,
    options: [R`3`, R`4`, R`5`, R`2`], correct: 1,
    solution: R`\(S^2=K_{sp}\left(1+\frac{[H^+]}{K_a}\right)\). The solubility rises 10 times, so \(\frac{1+10^{-2}/K_a}{1+10^{-7}/K_a}=100\). This gives \(\frac{10^{-2}}{K_a}\approx100\), \(K_a\approx10^{-4}\) and \(pK_a=4\).` },
  { y: 2022, p: 2, n: 37, t: 9, type: 'num',
    q: R`Concentration of \(\mathrm{H}_{2} \mathrm{SO}_{4}\) and \(\mathrm{Na}_{2} \mathrm{SO}_{4}\) in a solution is \(1 \mathrm{M}\) and \(1.8 \times 10^{-2} \mathrm{M}\), respectively. Molar solubility of \(\mathrm{PbSO}_{4}\) in the same solution is \(\mathrm{X} \times 10^{-\mathrm{Y}} \mathrm{M}\) (expressed in scientific notation). What is the value of \(\mathrm{Y}\)?<br>[Given: Solubility product of \(\mathrm{PbSO}_{4}\left(K_{s p}\right)=1.6 \times 10^{-8}\). For \(\mathrm{H}_{2} \mathrm{SO}_{4}, K_{a l}\) is very large and \(\left.K_{a 2}=1.2 \times 10^{-2}\right]\)`,
    answer: 6, tol: 0, unit: '',
    solution: R`H₂SO₄ gives 1 M H⁺ and 1 M HSO₄⁻. For \(\mathrm{HSO_4^-}\rightleftharpoons \mathrm{H^+}+\mathrm{SO_4^{2-}}\), \(Q=0.018&gt;K_{a2}=0.012\), so a little SO₄²⁻ is used up until \([SO_4^{2-}]\approx0.012\) M.<br>Solubility \(=\frac{1.6\times10^{-8}}{0.012}\approx1.3\times10^{-6}\) M, so \(Y=6\).` },
  { y: 2018, p: 1, n: 31, t: 9, type: 'num',
    q: R`The solubility of a salt of weak acid (AB) at \(\mathrm{pH} 3\) is \(\mathbf{Y} \times 10^{-3} \mathrm{~mol} \mathrm{~L}^{-1}\). The value of \(\mathbf{Y}\) is (Given that the value of solubility product of \(\mathbf{A B}\left(K_{s p}\right)=2 \times 10^{-10}\) and the value of ionization constant of \(\left.\mathbf{H B}\left(K_{a}\right)=1 \times 10^{-8}\right)\)`,
    answer: 4.47, tol: 0.02, unit: '',
    solution: R`B⁻ is partly turned into HB: \(S=\sqrt{K_{sp}\left(1+\frac{[H^+]}{K_a}\right)}=\sqrt{2\times10^{-10}\left(1+\frac{10^{-3}}{10^{-8}}\right)}=\sqrt{2\times10^{-5}}=4.47\times10^{-3}\) mol/L.` }
]);
})(String.raw);
