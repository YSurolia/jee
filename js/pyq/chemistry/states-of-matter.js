// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('chemistry', 'states-of-matter', [
  { y: 2019, p: 1, n: 26, t: 4, type: 'multi',
    q: R`Which of the following statement(s) is(are) correct regarding the root mean square speed ( \(\left.u_{rms}\right)\) and average translational kinetic energy ( \(\left.\varepsilon_{\text {av }}\right)\) of a molecule in a gas at equilibrium?`,
    options: [R`\(u_{rms}\) is doubled when its temperature is increased four times`, R`\(\varepsilon_{av}\) is doubled when its temperature is increased four times`, R`\(\varepsilon_{av}\) at a given temperature does not depend on its molecular mass`, R`\(u_{rms}\) is inversely proportional to the square root of its molecular mass`], correct: [0, 2, 3],
    solution: R`\(u_{rms}=\sqrt{\frac{3RT}M}\): four times the temperature doubles it (A true), and it varies as \(\frac1{\sqrt M}\) (D true). \(\varepsilon_{av}=\frac32kT\): it becomes four times (B false) and does not depend on the mass (C true).` },
  { y: 2016, p: 1, n: 33, t: 4, type: 'num',
    q: R`The diffusion coefficient of an ideal gas is proportional to its mean free path and mean speed. The absolute temperature of an ideal gas is increased 4 times and its pressure is increased 2 times. As a result, the diffusion coefficient of this gas increases \(x\) times. What is the value of \(x\)?`,
    answer: 4, tol: 0, unit: '',
    solution: R`Mean free path \(\propto\frac TP\) and mean speed \(\propto\sqrt T\), so \(D\propto\frac{T^{3/2}}P\). The factor is \(\frac{4^{3/2}}2=4\).` },
  { y: 2023, p: 1, n: 43, t: 5, type: 'num',
    q: R`A gas has a compressibility factor of 0.5 and a molar volume of \(0.4 \mathrm{dm}^{3} \mathrm{~mol}^{-1}\) at a temperature of \(800 \mathrm{~K}\) and pressure \(\mathbf{x}\) atm. If it shows ideal gas behaviour at the same temperature and pressure, the molar volume will be \(\mathbf{y} \mathrm{dm}^{3} \mathrm{~mol}^{-1}\). What is the value of \(\mathbf{x} / \mathbf{y}\)?<br>[Use: Gas constant, \(\mathrm{R}=8 \times 10^{-2} \mathrm{~L} \mathrm{~atm} \mathrm{~K}^{-1} \mathrm{~mol}^{-1}\) ]`,
    answer: 100, tol: 0, unit: '',
    solution: R`\(P=\frac{ZRT}{V_m}=\frac{0.5\times0.08\times800}{0.4}=80\) atm, so \(x=80\). Ideal volume: \(y=\frac{0.08\times800}{80}=0.8\). \(\frac xy=100\).` }
]);
})(String.raw);
