// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('physics', 'kinematics', [
  { y: 2023, p: 1, n: 29, t: 2, type: 'num',
    q: R`A person of height \(1.6 \mathrm{~m}\) is walking away from a lamp post of height \(4 \mathrm{~m}\) along a straight path on the flat ground. The lamp post and the person are always perpendicular to the ground. If the speed of the person is \(60 \mathrm{~cm} \mathrm{~s}^{-1}\), then what is the speed of the tip of the person's shadow on the ground with respect to the person in \(\mathrm{cm} \mathrm{s}^{-1}\)?`,
    answer: 40, tol: 0, unit: R`cm/s`,
    solution: R`If the person is \(x\) from the post and the shadow is \(s\) long, similar triangles give \(\frac s{1.6}=\frac{x+s}4\), so \(s=\frac23x\). The tip moves away from the person at \(\frac{ds}{dt}=\frac23\times60=40\) cm/s.` },
  { y: 2017, p: 2, n: 1, t: 3, type: 'mcq',
    q: R`Consider an expanding sphere of instantaneous radius \(R\) whose total mass remains constant. The expansion is such that the instantaneous density \(\rho\) remains uniform throughout the volume. The rate of fractional change in density \(\left(\frac{1}{\rho} \frac{d \rho}{d t}\right)\) is constant. The velocity \(v\) of any point on the surface of the expanding sphere is proportional to`,
    options: [R`\(R\)`, R`\(R^{3}\)`, R`\(\frac{1}{R}\)`, R`\(R^{2 / 3}\)`], correct: 0,
    solution: R`\(\rho R^3\) is constant, so \(\frac1\rho\frac{d\rho}{dt}=-\frac3R\frac{dR}{dt}=-\frac{3v}R\). This is constant only if \(v\propto R\).` },
  { y: 2018, p: 1, n: 7, t: 6, type: 'num',
    q: R`Two vectors \(\vec{A}\) and \(\vec{B}\) are defined as \(\vec{A}=a \hat{i}\) and \(\vec{B}=a(\cos \omega t \hat{i}+\sin \omega t \hat{j})\), where \(a\) is a constant and \(\omega=\pi / 6 \mathrm{rads}^{-1}\). If \(|\vec{A}+\vec{B}|=\sqrt{3}|\vec{A}-\vec{B}|\) at time \(t=\tau\) for the first time, what is the value of \(\tau\), in seconds?`,
    answer: 2, tol: 0.01, unit: R`s`,
    solution: R`\(|\vec A+\vec B|=2a\cos\frac{\omega t}2\) and \(|\vec A-\vec B|=2a\sin\frac{\omega t}2\), so \(\tan\frac{\omega\tau}2=\frac1{\sqrt3}\) and \(\omega\tau=\frac\pi3\). With \(\omega=\frac\pi6\), \(\tau=2\) s.` },
  { y: 2022, p: 1, n: 26, t: 8, type: 'num',
    q: R`A projectile is fired from horizontal ground with speed \(v\) and projection angle \(\theta\). When the acceleration due to gravity is \(g\), the range of the projectile is \(d\). If at the highest point in its trajectory, the projectile enters a different region where the effective acceleration due to gravity is \(g^{\prime}=\frac{g}{0.81}\), then the new range is \(d^{\prime}=n d\). What is the value of \(n\)?`,
    answer: 0.95, tol: 0.005, unit: '',
    solution: R`The first half of the range, \(\frac d2\), is unchanged. The fall from height \(H\) takes \(\sqrt{\frac{2H}{g'}}=0.9\) times as long, so the second half is \(0.9\cdot\frac d2\). Total: \(0.95d\).` },
  { y: 2018, p: 2, n: 8, t: 8, type: 'num',
    q: R`A ball is projected from the ground at an angle of \(45^{\circ}\) with the horizontal surface. It reaches a maximum height of \(120 \mathrm{~m}\) and returns to the ground. Upon hitting the ground for the first time, it loses half of its kinetic energy. Immediately after the bounce, the velocity of the ball makes an angle of \(30^{\circ}\) with the horizontal surface. What is the maximum height it reaches after the bounce, in metres?`,
    answer: 30, tol: 0.01, unit: R`m`,
    solution: R`Before: \(\frac{u^2\sin^245^\circ}{2g}=120\), so \(\frac{u^2}{2g}=240\) m. After losing half the kinetic energy, \(\frac{u'^2}{2g}=120\) m, and the new height is \(120\sin^230^\circ=30\) m.` }
]);
})(String.raw);
