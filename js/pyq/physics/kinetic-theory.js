// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('physics', 'kinetic-theory', [
  { y: 2017, p: 1, n: 1, t: 3, type: 'multi',
    q: R`A flat plate is moving normal to its plane through a gas under the action of a constant force \(F\). The gas is kept at a very low pressure. The speed of the plate \(v\) is much less than the average speed \(u\) of the gas molecules. Which of the following options is/are true?`,
    options: [R`The pressure difference between the leading and trailing faces of the plate is proportional to \(u v\)`, R`The resistive force experienced by the plate is proportional to \(v\)`, R`The plate will continue to move with constant non-zero acceleration, at all times`, R`At a later time the external force \(F\) balances the resistive force`], correct: [0, 1, 3],
    solution: R`Relative to the plate, molecules hit the front with speed about \(u+v\) and the back with about \(u-v\). Pressure depends on the square of the relative speed, so \(\Delta P\propto(u+v)^2-(u-v)^2=4uv\) (A true).<br>The resistive force is proportional to \(\Delta P\), hence to \(v\) (B true). As \(v\) grows the resistance grows until it balances \(F\), so the acceleration falls to zero (C false, D true).` },
  { y: 2023, p: 1, n: 28, t: 7, type: 'num',
    q: R`A closed container contains a homogeneous mixture of two moles of an ideal monatomic gas \((\gamma=5 / 3)\) and one mole of an ideal diatomic gas \((\gamma=7 / 5)\). Here, \(\gamma\) is the ratio of the specific heats at constant pressure and constant volume of an ideal gas. The gas mixture does a work of 66 Joule when heated at constant pressure. What is the change in its internal energy in Joule.`,
    answer: 121, tol: 0, unit: R`J`,
    solution: R`Total \(nC_v=2\times\frac32R+\frac52R=\frac{11}2R\). At constant pressure \(W=nR\Delta T=3R\Delta T=66\) J, so \(R\Delta T=22\) J and \(\Delta U=\frac{11}2\times22=121\) J.` },
  { y: 2023, p: 2, n: 21, t: 7, type: 'mcq',
    q: R`An ideal gas is in thermodynamic equilibrium. The number of degrees of freedom of a molecule of the gas is \(n\). The internal energy of one mole of the gas is \(U_{n}\) and the speed of sound in the gas is \(\mathrm{v}_{n}\). At a fixed temperature and pressure, which of the following is the correct option?`,
    options: [R`\(v_{3}&lt;v_{6}\) and \(U_{3}&gt;U_{6}\)`, R`\(v_{5}&gt;v_{3}\) and \(U_{3}&gt;U_{5}\)`, R`\(v_{5}&gt;v_{7}\) and \(U_{5}&lt;U_{7}\)`, R`\(v_{6}&lt;v_{7}\) and \(U_{6}&lt;U_{7}\)`], correct: 2,
    solution: R`\(U_n=\frac n2RT\) grows with \(n\). \(v_n=\sqrt{\frac{\gamma RT}M}\) with \(\gamma=1+\frac2n\), which falls as \(n\) grows. So \(v_5&gt;v_7\) and \(U_5&lt;U_7\).` },
  { y: 2019, p: 2, n: 5, t: 7, type: 'multi',
    q: R`A mixture of ideal gas containing 5 moles of monatomic gas and 1 mole of rigid diatomic gas is initially at pressure \(P_{0}\), volume \(V_{0}\), and temperature \(T_{0}\). If the gas mixture is adiabatically compressed to a volume \(V_{0} / 4\), then the correct statement(s) is/are, (Given \(2^{1.2}=2.3 ; 2^{3.2}=9.2 ; R\) is gas constant)`,
    options: [R`The work \(|W|\) done during the process is \(13 R T_{0}\)`, R`The average kinetic energy of the gas mixture after compression is in between \(18 R T_{0}\) and \(19 R T_{0}\)`, R`The final pressure of the gas mixture after compression is in between \(9 P_{0}\) and \(10 P_{0}\)`, R`Adiabatic constant of the gas mixture is 1.6`], correct: [0, 2, 3],
    solution: R`\(C_v=\frac{5\times\frac32R+1\times\frac52R}6=\frac53R\), \(C_p=\frac83R\), \(\gamma=1.6\) (D true).<br>\(T=T_0\,4^{0.6}=2^{1.2}T_0=2.3T_0\), so \(|W|=\Delta U=6\times\frac53R\times1.3T_0=13RT_0\) (A true). The internal energy is \(10R\times2.3T_0=23RT_0\) (B false).<br>\(P=P_0\,4^{1.6}=2^{3.2}P_0=9.2P_0\) (C true).` }
]);
})(String.raw);
