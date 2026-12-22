// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('physics', 'em-waves', [
  { y: 2023, p: 2, n: 24, t: 1, type: 'multi',
    q: R`The electric field associated with an electromagnetic wave propagating in a dielectric medium is given by \(\vec{E}=30(2 \hat{x}+\hat{y}) \sin \left[2 \pi\left(5 \times 10^{14} t-\frac{10^{7}}{3} z\right)\right] \mathrm{Vm}^{-1}\). Which of the following option(s) is(are) correct?<br>[Given: The speed of light in vacuum, \(c=3 \times 10^{8} \mathrm{~m} \mathrm{~s}^{-1}\) ]`,
    options: [R`\(B_{x}=-2 \times 10^{-7} \sin \left[2 \pi\left(5 \times 10^{14} t-\frac{10^{7}}{3} z\right)\right] \mathrm{Wb} \mathrm{m}^{-2}\).`, R`\(B_{y}=2 \times 10^{-7} \sin \left[2 \pi\left(5 \times 10^{14} t-\frac{10^{7}}{3} z\right)\right] \mathrm{Wb} \mathrm{m}^{-2}\).`, R`The wave is polarized in the \(x y\)-plane with polarization<br>angle \(30^{\circ}\) with respect to the \(x\)-axis.`, R`The refractive index of the medium is 2 .`], correct: [0, 3],
    solution: R`Speed \(=\frac{\omega}{k}=\frac{5\times10^{14}}{10^7/3}=1.5\times10^8\) m/s, so \(n=2\) (D true).<br>\(\vec B=\frac{\hat z\times\vec E}v=\frac{30}{1.5\times10^8}(2\hat y-\hat x)\sin[\ldots]\), so \(B_x=-2\times10^{-7}\sin[\ldots]\) (A true) and \(B_y=4\times10^{-7}\sin[\ldots]\) (B false).<br>The polarisation angle has \(\tan\theta=\frac12\), so \(\theta\approx26.6^\circ\) (C false).` },
  { y: 2021, p: 2, n: 4, t: 1, type: 'multi',
    q: R`A physical quantity \(\vec{S}\) is defined as \(\vec{S}=(\vec{E} \times \vec{B}) / \mu_{0}\), where \(\vec{E}\) is electric field, \(\vec{B}\) is magnetic field and \(\mu_{0}\) is the permeability of free space. The dimensions of \(\vec{S}\) are the same as the dimensions of which of the following quantity(ies)?`,
    options: [R`\(\frac{\text { Energy }}{\text { Charge } \times \text { Current }}\)`, R`\(\frac{\text { Force }}{\text { Length } \times \text { Time }}\)`, R`\(\frac{\text { Energy }}{\text { Volume }}\)`, R`\(\frac{\text { Power }}{\text { Area }}\)`], correct: [1, 3],
    solution: R`\(\vec S\) is the energy flow per unit area per unit time, W/m². Power/area matches (D). Force/(length × time) is \(\frac{N}{m\,s}=\frac{J}{m^2\,s}\), the same (B). Energy/volume is J/m³ and energy/(charge × current) is different too.` }
]);
})(String.raw);
