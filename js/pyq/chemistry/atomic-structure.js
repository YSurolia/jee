// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('chemistry', 'atomic-structure', [
  { y: 2021, p: 2, n: 36, t: 1, type: 'num',
    q: R`Consider a helium (He) atom that absorbs a photon of wavelength \(330 \mathrm{~nm}\). What is the change in the velocity (in \(\mathrm{cm} \mathrm{s}^{-1}\) ) of He atom after the photon absorption?<br>(Assume: Momentum is conserved when photon is absorbed.<br>Use: Planck constant \(=6.6 \times 10^{-34} \mathrm{~J} \mathrm{~s}\), Avogadro number \(=6 \times 10^{23} \mathrm{~mol}^{-1}\), Molar mass of \(\mathrm{He}=4 \mathrm{~g} \mathrm{~mol}^{-1}\) )`,
    answer: 30, tol: 0, unit: R`cm/s`,
    solution: R`The photon's momentum is \(\frac h\lambda=\frac{6.6\times10^{-34}}{330\times10^{-9}}=2\times10^{-27}\) kg m/s. A He atom has mass \(\frac{4\times10^{-3}}{6\times10^{23}}=6.67\times10^{-27}\) kg. \(\Delta v=0.3\) m/s \(=30\) cm/s.` },
  { y: 2019, p: 2, n: 22, t: 8, type: 'multi',
    q: R`The ground state energy of hydrogen atom is \(-13.6 \mathrm{eV}\). Consider an electronic state \(\Psi\) of \(\mathrm{He}^{+}\) whose energy, azimuthal quantum number and magnetic quantum number are \(-3.4 \mathrm{eV}, 2\) and 0 , respectively. Which of the following statement(s) is(are) true for the state \(\Psi\) ?`,
    options: [R`It is a \(4 d\) state`, R`It has 2 angular nodes`, R`It has 3 radial nodes`, R`The nuclear charge experienced by the electron in this state is less than \(2 e\), where \(e\) is the magnitude of the electronic charge`], correct: [0, 1],
    solution: R`\(-3.4=-13.6\times\frac4{n^2}\), so \(n=4\); with \(l=2\) it is 4d (A true). Angular nodes \(=l=2\) (B true). Radial nodes \(=n-l-1=1\) (C false). He⁺ has a single electron and nothing to shield it, so it feels the full \(2e\) (D false).` }
]);
})(String.raw);
