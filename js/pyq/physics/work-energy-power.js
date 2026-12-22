// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('physics', 'work-energy-power', [
  { y: 2018, p: 2, n: 1, t: 2, type: 'multi',
    q: R`A particle of mass \(m\) is initially at rest at the origin. It is subjected to a force and starts moving along the \(x\)-axis. Its kinetic energy \(K\) changes with time as \(d K / d t=\gamma t\), where \(\gamma\) is a positive constant of appropriate dimensions. Which of the following statements is (are) true?`,
    options: [R`The force applied on the particle is constant`, R`The speed of the particle is proportional to time`, R`The distance of the particle from the origin increases linearly with time`, R`The force is conservative`], correct: [0, 1, 3],
    solution: R`\(K=\frac12\gamma t^2=\frac12mv^2\), so \(v=\sqrt{\frac\gamma m}\,t\), proportional to time (B true). The acceleration, and so the force, is constant (A true), and \(x\propto t^2\) (C false). A constant force is conservative (D true).` }
]);
})(String.raw);
