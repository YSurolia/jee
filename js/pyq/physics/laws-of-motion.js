// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('physics', 'laws-of-motion', [
  { y: 2023, p: 2, n: 20, t: 1, type: 'mcq',
    q: R`A particle of mass \(m\) is moving in the \(x y\)-plane such that its velocity at a point \((x, y)\) is given as \(\overrightarrow{\mathrm{v}}=\alpha(y \hat{x}+2 x \hat{y})\), where \(\alpha\) is a non-zero constant. What is the force \(\vec{F}\) acting on the particle?`,
    options: [R`\(\vec{F}=2 m \alpha^{2}(x \hat{x}+y \hat{y})\)`, R`\(\vec{F}=m \alpha^{2}(y \hat{x}+2 x \hat{y})\)`, R`\(\vec{F}=2 m \alpha^{2}(y \hat{x}+x \hat{y})\)`, R`\(\vec{F}=m \alpha^{2}(x \hat{x}+2 y \hat{y})\)`], correct: 0,
    solution: R`\(v_x=\alpha y\) and \(v_y=2\alpha x\). Then \(a_x=\alpha v_y=2\alpha^2x\) and \(a_y=2\alpha v_x=2\alpha^2y\), so \(\vec F=2m\alpha^2(x\hat x+y\hat y)\).` },
  { y: 2018, p: 2, n: 7, t: 2, type: 'num',
    q: R`A solid horizontal surface is covered with a thin layer of oil. A rectangular block of mass \(m=0.4 \mathrm{~kg}\) is at rest on this surface. An impulse of \(1.0 \mathrm{~N} \mathrm{~s}\) is applied to the block at time \(t=0\) so that it starts moving along the \(x\)-axis with a velocity \(v(t)=v_{0} e^{-t / \tau}\), where \(v_{0}\) is a constant and \(\tau=4 \mathrm{~s}\). What is the displacement of the block, in metres, at \(t=\tau\)? Take \(e^{-1}=0.37\)`,
    answer: 6.3, tol: 0.05, unit: R`m`,
    solution: R`\(v_0=\frac Jm=\frac{1.0}{0.4}=2.5\) m/s. \(x=\int_0^\tau v_0e^{-t/\tau}dt=v_0\tau(1-e^{-1})=2.5\times4\times0.63=6.3\) m.` },
  { y: 2021, p: 1, n: 5, t: 3, type: 'num',
    q: R`A projectile is thrown from a point \(\mathrm{O}\) on the ground at an angle \(45^{\circ}\) from the vertical and with a speed \(5 \sqrt{2} \mathrm{~m} / \mathrm{s}\). The projectile at the highest point of its trajectory splits into two equal parts. One part falls vertically down to the ground, \(0.5 \mathrm{~s}\) after the splitting. The other part, \(t\) seconds after the splitting, falls to the ground at a distance \(x\) meters from the point \(\mathrm{O}\). The acceleration due to gravity \(g=10 \mathrm{~m} / \mathrm{s}^2\). What is the value of \(t\)?`,
    answer: 0.5, tol: 0.01, unit: R`s`,
    solution: R`\(u_x=u_y=5\) m/s, so the top is at height \(\frac{25}{20}=1.25\) m. The first part falls 1.25 m in 0.5 s, exactly free fall from rest, so it had no vertical velocity after the split. By momentum conservation the other part has none either, so it also takes \(t=0.5\) s.` },
  { y: 2021, p: 1, n: 6, t: 3, type: 'num',
    q: R`A projectile is thrown from a point \(\mathrm{O}\) on the ground at an angle \(45^{\circ}\) from the vertical and with a speed \(5 \sqrt{2} \mathrm{~m} / \mathrm{s}\). The projectile at the highest point of its trajectory splits into two equal parts. One part falls vertically down to the ground, \(0.5 \mathrm{~s}\) after the splitting. The other part, \(t\) seconds after the splitting, falls to the ground at a distance \(x\) meters from the point \(\mathrm{O}\). The acceleration due to gravity \(g=10 \mathrm{~m} / \mathrm{s}^2\). What is the value of \(x\)?`,
    answer: 7.5, tol: 0.01, unit: R`m`,
    solution: R`The top is \(5\times0.5=2.5\) m from O horizontally. One half stops moving horizontally, so the other half moves at \(2\times5=10\) m/s. It falls for 0.5 s: \(x=2.5+10\times0.5=7.5\) m.` },
  { y: 2020, p: 1, n: 13, t: 5, type: 'num',
    q: R`Put a uniform meter scale horizontally on your extended index fingers with the left one at \(0.00 \mathrm{~cm}\) and the right one at \(90.00 \mathrm{~cm}\). When you attempt to move both the fingers slowly towards the center, initially only the left finger slips with respect to the scale and the right finger does not. After some distance, the left finger stops and the right one starts slipping. Then the right finger stops at a distance \(x_{R}\) from the center \((50.00 \mathrm{~cm})\) of the scale and the left one starts slipping again. This happens because of the difference in the frictional forces on the two fingers. If the coefficients of static and dynamic friction between the fingers and the scale are 0.40 and 0.32 , respectively, what is the value of \(x_{R}\) (in \(\mathrm{cm})\)?`,
    answer: 25.6, tol: 0.05, unit: R`cm`,
    solution: R`Taking torques about the centre of the scale, \(N_Lx_L=N_Rx_R\), so the finger nearer the centre carries more load.<br>The left finger slips until its kinetic friction equals the limiting friction at the right: \(0.32N_L=0.40N_R\) with \(x_R=40\), so \(x_L=40\times\frac{0.32}{0.40}=32\) cm.<br>Then the right finger slips until \(0.32N_R=0.40N_L\): \(x_R=32\times\frac{0.32}{0.40}=25.6\) cm.` },
  { y: 2018, p: 1, n: 1, t: 7, type: 'multi',
    q: R`The potential energy of a particle of mass \(m\) at a distance \(r\) from a fixed point \(O\) is given by \(V(r)=k r^{2} / 2\), where \(k\) is a positive constant of appropriate dimensions. This particle is moving in a circular orbit of radius \(R\) about the point \(O\). If \(v\) is the speed of the particle and \(L\) is the magnitude of its angular momentum about \(O\), which of the following statements is (are) true?`,
    options: [R`\(v=\sqrt{\frac{k}{2 m}} R\)`, R`\(v=\sqrt{\frac{k}{m}} R\)`, R`\(L=\sqrt{m k} R^{2}\)`, R`\(L=\sqrt{\frac{m k}{2}} R^{2}\)`], correct: [1, 2],
    solution: R`The force is \(F=-\frac{dV}{dr}=-kr\), directed to O. For the circle \(kR=\frac{mv^2}R\), so \(v=\sqrt{\frac km}R\) and \(L=mvR=\sqrt{mk}\,R^2\).` }
]);
})(String.raw);
