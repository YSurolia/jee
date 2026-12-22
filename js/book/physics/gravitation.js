// Book chapter: Gravitation. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- figures ----------
var figLaw = D.svg(420, 120, [
  D.circle(90, 60, 26, { color: 'c', fill: 'soft' }), D.text(90, 61, 'm₁', { size: 13 }),
  D.circle(330, 60, 18, { color: 'o', fill: 'soft' }), D.text(330, 61, 'm₂', { size: 13 }),
  D.arrow(118, 60, 190, 60, { color: 'r', label: 'F', ly: -12 }), D.arrow(310, 60, 238, 60, { color: 'r', label: 'F', ly: -12 }),
  D.arrow(90, 100, 330, 100, { color: 'm', w: 1.2, head: 6, both: true }), D.text(210, 112, 'r', { math: true, color: 'm' })
], 'Two masses attract each other with equal and opposite forces');

var figField = (function () {
  var p = [D.circle(150, 110, 44, { color: 'b', fill: 'soft', w: 2 }), D.text(150, 111, 'Earth', { size: 12, color: 'b' })];
  for (var k = 0; k < 12; k++) {
    var a = k * Math.PI / 6, c = Math.cos(a), s = Math.sin(a);
    p.push(D.arrow(150 + 96 * c, 110 + 96 * s, 150 + 52 * c, 110 + 52 * s, { color: 'm', w: 1.4, head: 6 }));
  }
  return D.svg(300, 220, p, 'Gravitational field lines point radially into the Earth');
})();

var figGr = D.plot({
  w: 420, h: 230, x: [0, 4.2], y: [0, 1.25], xlabel: 'r', ylabel: 'g (or field E)', xticks: [[1, 'R'], [2, '2R'], [3, '3R'], [4, '4R']], yticks: [[1, 'g'], [0.25, 'g/4']],
  fns: [{ f: function (r) { return r <= 1 ? r : 1 / (r * r); }, from: 0, to: 4.2 }],
  guides: [[1, 1], [2, 0.25]],
  texts: [{ x: 0.5, y: 0.75, s: 'inside: g ∝ r', color: 'c', size: 12 }, { x: 2.6, y: 0.5, s: 'outside: g ∝ 1/r²', color: 'c', size: 12 }],
  label: 'Acceleration due to gravity against distance from the Earth centre'
});

var figKepler = (function () {
  var a = 150, b = 100, cx = 200, cy = 120, c = Math.sqrt(a * a - b * b), fx = cx + c, p = [];
  function pt(t) { return [cx + a * Math.cos(t), cy - b * Math.sin(t)]; }
  function sector(t1, t2, color) {
    var pts = [[fx, cy]]; for (var k = 0; k <= 30; k++) pts.push(pt(t1 + (t2 - t1) * k / 30));
    return D.poly(pts, { closed: true, color: color, fill: 'soft', w: 1 });
  }
  p.push(sector(-0.42, 0.42, 'o'), sector(2.82, 3.46, 'g'));
  p.push(D.ellipse(cx, cy, a, b, { color: 'k', w: 1.8 }));
  p.push(D.circle(fx, cy, 12, { color: 'o', fill: 'o' }), D.text(fx, cy + 26, 'Sun (at a focus)', { size: 11, color: 'o' }));
  p.push(D.dot(cx - c, cy, { r: 3, color: 'm' }), D.text(cx - c, cy + 16, 'empty focus', { size: 10, color: 'm' }));
  p.push(D.text(cx + a + 6, cy - 46, 'near the Sun: fast', { size: 11, color: 'o', anchor: 'start' }), D.text(cx - a - 6, cy - 46, 'far: slow', { size: 11, color: 'g', anchor: 'end' }));
  p.push(D.text(cx, cy - b - 10, 'equal areas in equal times', { size: 12, color: 'm' }));
  return D.svg(420, 240, p, 'An elliptical orbit with the Sun at one focus and equal areas swept in equal times');
})();

var figV = D.plot({
  w: 420, h: 230, x: [0, 4.2], y: [-1.7, 0.3], xlabel: 'r', ylabel: 'V', xticks: [[1, 'R'], [2, '2R'], [3, '3R'], [4, '4R']], yticks: [[-1, '−GM/R'], [-1.5, '−3GM/2R']],
  fns: [{ f: function (r) { return r <= 1 ? -(3 - r * r) / 2 : -1 / r; }, from: 0, to: 4.2 }],
  texts: [{ x: 0.5, y: -1.1, s: 'inside', color: 'c', size: 12 }, { x: 2.8, y: -0.55, s: 'outside: V = −GM/r', color: 'c', size: 12 }],
  label: 'Gravitational potential of a uniform solid sphere'
});

var figOrbit = D.svg(320, 240, [
  D.circle(160, 125, 50, { color: 'b', fill: 'soft', w: 2 }), D.text(160, 126, 'Earth', { size: 12, color: 'b' }),
  D.circle(160, 125, 100, { color: 'm', dash: '5 4', w: 1.4 }),
  D.rect(250, 116, 20, 18, { color: 'c', fill: 'soft', w: 1.6, r: 3 }),
  D.arrow(260, 116, 260, 50, { color: 'g', label: 'v₀', lx: 14, ly: 0 }), D.arrow(250, 125, 212, 125, { color: 'r' }), D.text(258, 152, 'F = GMm/r²', { color: 'r', size: 12, anchor: 'start', math: true }),
  D.line(160, 125, 160, 25, { color: 'm', w: 1 }), D.text(150, 70, 'r = R + h', { size: 12, anchor: 'end' })
], 'A satellite in a circular orbit around the Earth');

var figSatE = D.plot({
  w: 420, h: 230, x: [0.8, 4.5], y: [-1.15, 0.65], xlabel: 'r', ylabel: 'energy', noOrigin: true,
  xticks: [[1, 'R'], [2, '2R']],
  fns: [{ f: function (r) { return 0.5 / r; }, from: 1, color: 'g', label: 'K = GMm/2r', lx: 1.3, ly: 0.52 },
    { f: function (r) { return -1 / r; }, from: 1, color: 'r', label: 'U = −GMm/r', lx: 2.0, ly: -0.78 },
    { f: function (r) { return -0.5 / r; }, from: 1, color: 'b', label: 'E = −GMm/2r', lx: 3.3, ly: -0.07 }],
  label: 'Kinetic, potential and total energy of a satellite against orbit radius'
});

var figGeo = D.svg(340, 200, [
  D.circle(170, 100, 40, { color: 'b', fill: 'soft', w: 2 }), D.line(120, 100, 220, 100, { color: 'b', dash: '3 3', w: 1 }), D.text(170, 140, 'equator', { size: 10, color: 'b' }),
  D.ellipse(170, 100, 150, 26, { color: 'o', w: 1.6, dash: '6 4' }), D.rect(311, 92, 16, 16, { color: 'o', fill: 'soft', r: 3 }), D.text(300, 70, 'geostationary', { size: 11, color: 'o', anchor: 'end' }),
  D.ellipse(170, 100, 22, 80, { color: 'g', w: 1.6, dash: '3 4' }), D.rect(162, 12, 16, 16, { color: 'g', fill: 'soft', r: 3 }), D.text(190, 22, 'polar', { size: 11, color: 'g', anchor: 'start' })
], 'Geostationary and polar orbits');

// ---------- chapter text ----------
JEE.book('physics', 'gravitation', {
  intro: [
    R`An apple falls to the ground, the Moon circles the Earth, the Earth circles the Sun. Newton's great insight was that one and the same force is behind all of these: <b>gravitation</b>, a pull between every pair of masses in the universe.`,
    R`This chapter covers Newton's law of gravitation, the gravitational field, how the acceleration due to gravity changes with height and depth, Kepler's laws of planetary motion, gravitational potential energy and potential, escape velocity, and the motion and energy of satellites, including geostationary ones.`
  ],
  sections: [
    { h: R`Newton's law of universal gravitation`, t: [0], blocks: [
      R`Every particle in the universe attracts every other particle with a force that is proportional to the product of their masses and inversely proportional to the square of the distance between them: \[F = \frac{Gm_1m_2}{r^2}\] The force acts along the line joining them, on both bodies, in opposite directions (an action–reaction pair).`,
      { fig: figLaw, cap: R`Two masses pull each other with equal and opposite forces, whatever their sizes.` },
      R`G is the <b>universal gravitational constant</b>: \(G = 6.67\times10^{-11}\) N m² kg⁻². Its tiny value is why we don't feel the pull of everyday objects. Henry Cavendish first measured G (1798) with a torsion balance, which also let him "weigh the Earth". In vector form, the force on \(m_2\) due to \(m_1\) is \(\vec F_{21} = -\dfrac{Gm_1m_2}{r^2}\hat r_{12}\), and forces from several masses add as vectors (superposition).`,
      { ex: { q: R`Find the gravitational force between two 100 kg spheres whose centres are 1 m apart.`,
        steps: [R`\(F = \dfrac{6.67\times10^{-11}\times100\times100}{1^2}\).`], ans: R`\(6.67\times10^{-7}\) N, about the weight of a small grain of sand` } },
      { mistake: R`Thinking that the Earth pulls an apple harder than the apple pulls the Earth. The forces are equal (third law); the apple accelerates far more because its mass is tiny.` },
      { check: { q: R`If the distance between two masses is halved, how does the force change?`, ans: R`It becomes 4 times larger (inverse square law).` } },
      { derive: R`Why the force must fall off as 1/r² (Newton's argument from Kepler's third law)`, steps: [R`For a planet of mass m on a circular orbit of radius r and period T, the force towards the Sun supplies the centripetal force: \(F = m\omega^2 r = m\dfrac{4\pi^2 r}{T^2}\).`, R`Kepler's third law says \(T^2 = k r^3\) with the same k for every planet. Substitute: \(F = m\dfrac{4\pi^2 r}{k r^3} = \dfrac{4\pi^2}{k}\cdot\dfrac{m}{r^2}\).`, R`So the pull on each planet is proportional to its own mass and to \(1/r^2\). By Newton's third law the planet pulls the Sun with an equal force, so the force must also be proportional to the Sun's mass. Both together give \(F = \dfrac{GMm}{r^2}\).`, R`The same law explains the Moon: its centripetal acceleration \(4\pi^2 r/T^2 \approx 2.7 \times 10^{-3}\) m/s² is \(g/3600\), and the Moon is 60 Earth radii away, and \(60^2 = 3600\). This was Newton's famous "Moon test".`] },
      R`Gravitational forces obey the <b>principle of superposition</b>: the force on a mass due to several others is the vector sum of the forces each would exert alone. The presence of a third body does not change the pull between the first two. This is what lets us find the force from any shape: split it into small pieces, find the pull of each, and add the vectors.`,
      { ex: { q: R`Four equal masses m sit at the corners of a square of side a. Find the net gravitational force on a fifth mass m₀ at the centre. What happens if one corner mass is removed?`,
        steps: [R`Each corner is at distance \(a/\sqrt{2}\) from the centre. Opposite corners pull with equal and opposite forces, so with all four present the net force is <b>zero</b>.`, R`Removing one mass is the same as adding a mass −m at that corner on top of the full, balanced set. So the net force equals the pull of the diagonally opposite mass alone: \(F = \dfrac{Gmm_0}{(a/\sqrt{2})^2} = \dfrac{2Gmm_0}{a^2}\), directed towards the corner opposite the missing one.`],
        ans: R`zero with all four; \(2Gmm_0/a^2\) towards the corner opposite the removed mass` } },
      { ex: { q: R`Three point masses, each m, sit at the corners of an equilateral triangle of side a. Find the net force on any one of them.`,
        steps: [R`Each of the other two pulls with \(F = Gm^2/a^2\), and the two forces are 60° apart.`, R`Resultant: \(\sqrt{F^2 + F^2 + 2F^2\cos 60^\circ} = \sqrt{3}\,F\).`],
        ans: R`\(\sqrt{3}\,Gm^2/a^2\), directed towards the centroid of the triangle` } }
    ] },

    { h: R`The gravitational field`, t: [0], blocks: [
      R`A mass creates a <b>gravitational field</b> around itself: a region in which any other mass feels a force. The <b>field intensity</b> at a point is the force per unit mass placed there: \[\vec E = \frac{\vec F}{m},\qquad E = \frac{GM}{r^2}\ \text{(for a point mass M)}\] It is directed towards the mass. Its unit is N/kg, the same as m/s²: near the Earth the field intensity is just g.`,
      { fig: figField, cap: R`Gravitational field lines around the Earth point radially inward. They are closer together where the field is stronger.` },
      { ex: { q: R`Two bodies of masses M and 4M are a distance d apart. Where, on the line joining them, is the gravitational field zero?`,
        steps: [R`At distance x from M: \(\dfrac{GM}{x^2} = \dfrac{G(4M)}{(d - x)^2}\), so d − x = 2x.`], ans: R`x = d/3 from the smaller mass` } },
      { check: { q: R`What is the gravitational field intensity at the Earth's surface?`, ans: R`About 9.8 N/kg, which equals g.` } },
      { derive: R`Field on the axis of a uniform ring`, steps: [R`Take a ring of mass M and radius a, and a point P on its axis at distance x from the centre. Every small piece dm of the ring is at the same distance \(\sqrt{a^2 + x^2}\) from P.`, R`Each piece produces a field \(dE = \dfrac{G\,dm}{a^2 + x^2}\) along the line to the piece. The components perpendicular to the axis cancel in pairs (pieces on opposite sides of the ring), so only the axial components add.`, R`The axial component is \(dE\cos\theta\) with \(\cos\theta = \dfrac{x}{\sqrt{a^2 + x^2}}\). Adding over the ring: \(E = \dfrac{GMx}{(a^2 + x^2)^{3/2}}\), directed towards the centre of the ring.`, R`At the centre (x = 0) the field is zero; far away (x ≫ a) it becomes \(GM/x^2\), as for a point mass. Setting \(dE/dx = 0\) gives the maximum at \(x = a/\sqrt{2}\).`] },
      { ex: { q: R`A ring of mass M and radius a is fixed. Find the maximum value of the gravitational field on its axis.`,
        steps: [R`The maximum is at \(x = a/\sqrt{2}\), where \(a^2 + x^2 = \tfrac{3}{2}a^2\).`, R`\(E_{max} = \dfrac{GM(a/\sqrt{2})}{(3a^2/2)^{3/2}} = \dfrac{GM a/\sqrt{2}}{(3\sqrt{3}/(2\sqrt{2}))a^3} = \dfrac{2GM}{3\sqrt{3}\,a^2}\).`],
        ans: R`\(E_{max} = \dfrac{2GM}{3\sqrt{3}\,a^2} \approx 0.385\,GM/a^2\), at a distance \(a/\sqrt{2}\) from the centre` } },
      { tip: R`The field at the centre of any symmetric arrangement (a ring, a regular polygon of equal masses, a uniform spherical shell) is zero, because every piece is balanced by an equal piece on the opposite side. Look for this symmetry before you start any integration.` }
    ] },

    { h: R`Gravity of spherical shells and spheres`, t: [0], blocks: [
      R`Newton proved two remarkable results (the <b>shell theorem</b>) for a uniform thin spherical shell:`,
      { points: [R`Outside the shell, it attracts as if all its mass were at its centre.`, R`Inside the shell, the net gravitational force is <b>zero</b> everywhere.`] },
      R`A solid sphere is a set of nested shells. So outside a uniform sphere of mass M and radius R, \(E = GM/r^2\). Inside, at distance r from the centre, only the mass within radius r pulls (the outer shells give zero): \[E_{inside} = \frac{G}{r^2}\left(M\frac{r^3}{R^3}\right) = \frac{GMr}{R^3}\] which grows linearly from zero at the centre to its maximum at the surface.`,
      { fig: figGr, cap: R`Field (or g) of a uniform solid sphere: proportional to r inside, and to 1/r² outside. It is largest at the surface.` },
      { adv: R`JEE Advanced uses these results for spherical shells and spheres, including cavities: a sphere with a spherical cavity can be treated as the full sphere minus a smaller sphere of negative mass. Inside such a cavity the field turns out to be uniform.` },
      { ex: { q: R`Find the gravitational field at a distance R/2 from the centre of the Earth and at a height R above its surface, in terms of g.`,
        steps: [R`Inside: \(E = \dfrac{GMr}{R^3} = g\dfrac rR = \dfrac g2\) at r = R/2.`, R`Outside at r = 2R: \(E = \dfrac{GM}{4R^2} = \dfrac g4\).`], ans: R`g/2 and g/4` } },
      { check: { q: R`What is the gravitational force on a body at the centre of the Earth?`, ans: R`Zero.` } },
      { derive: R`Field inside a uniform solid sphere`, steps: [R`Take a point at distance r < R from the centre of a uniform sphere of mass M. Divide the sphere into thin concentric shells.`, R`The shells outside radius r enclose the point, so by the shell theorem their net pull is zero. Only the inner sphere of radius r pulls, and it acts as if its mass were at the centre.`, R`Its mass is \(M' = M\dfrac{r^3}{R^3}\) (mass is proportional to volume). So \(E = \dfrac{GM'}{r^2} = \dfrac{GM r}{R^3}\).`, R`The field grows linearly from zero at the centre to \(GM/R^2\) at the surface, and then falls as \(1/r^2\) outside. The maximum is at the surface.`] },
      { ex: { q: R`At what two distances from the centre of the Earth is the gravitational field equal to g/2?`,
        steps: [R`Inside: \(g\,r/R = g/2\), so \(r = R/2\).`, R`Outside: \(gR^2/r^2 = g/2\), so \(r = \sqrt{2}\,R\).`],
        ans: R`r = R/2 (inside) and r = √2 R ≈ 1.41R (outside, at height 0.41R)` } }
    ] },

    { h: R`Acceleration due to gravity at the surface`, t: [1], blocks: [
      R`A body of mass m at the Earth's surface feels \(\dfrac{GMm}{R^2} = mg\), so \[g = \frac{GM}{R^2} = \frac43\pi G\rho R\] where ρ is the Earth's mean density. g does not depend on the mass of the falling body, which is why all bodies fall with the same acceleration (ignoring air).`,
      { ex: { q: R`Estimate the mass of the Earth from g = 9.8 m/s², R = 6.37 × 10⁶ m and G = 6.67 × 10⁻¹¹ N m² kg⁻².`,
        steps: [R`\(M = \dfrac{gR^2}{G} = \dfrac{9.8\times(6.37\times10^6)^2}{6.67\times10^{-11}}\).`], ans: R`≈ 6.0 × 10²⁴ kg` } },
      { check: { q: R`On a planet with twice the Earth's mass and twice its radius, what is g?`, ans: R`\(g' = \dfrac{G(2M)}{(2R)^2} = \dfrac g2\).` } },
      { derive: R`g = GM/R² and its form in terms of density`, steps: [R`A body of mass m at the surface feels a pull \(F = \dfrac{GMm}{R^2}\), the Earth acting as a point mass at its centre. Its weight is also \(mg\).`, R`Equate the two: \(mg = \dfrac{GMm}{R^2}\), so \(g = \dfrac{GM}{R^2}\). The mass m cancels, which is why all bodies fall with the same acceleration.`, R`Write \(M = \tfrac{4}{3}\pi R^3 \rho\) for a planet of mean density ρ: \(g = \tfrac{4}{3}\pi G\rho R\). For planets of equal density, g is proportional to the radius.`] },
      { fig: D.svg(360, 230, [
          D.line(180, 12, 180, 216, { color: 'm', w: 1, dash: '4 4' }), D.arrow(180, 30, 180, 12, { color: 'm', w: 1.2, head: 6 }), D.text(192, 20, 'ω (axis)', { size: 11, color: 'm', anchor: 'start' }),
          D.circle(180, 120, 85, { color: 'b', fill: 'soft', w: 2 }),
          D.line(85, 120, 275, 120, { color: 'b', w: 1, dash: '3 3' }), D.text(295, 124, 'equator', { size: 11, color: 'b', anchor: 'start' }),
          D.line(180, 120, 245.1, 65.4, { color: 'k', w: 1.2 }), D.text(206, 112, 'λ', { size: 13, color: 'k' }),
          D.line(180, 65.4, 245.1, 65.4, { color: 'o', w: 1.4, dash: '5 3' }), D.text(212, 58, 'R cos λ', { size: 11, color: 'o' }),
          D.dot(245.1, 65.4, { r: 4, color: 'k' }),
          D.arrow(245.1, 65.4, 214.5, 91.1, { color: 'r', w: 1.8, head: 7 }), D.text(222, 100, 'g', { size: 13, color: 'r', bold: true }),
          D.arrow(245.1, 65.4, 300, 65.4, { color: 'g', w: 1.8, head: 7 }), D.text(304, 60, 'ω²R cos λ', { size: 11, color: 'g', anchor: 'start' })
        ], 'Effect of the Earth\'s rotation at latitude λ'), cap: R`A point at latitude λ moves in a circle of radius R cos λ about the Earth's axis. Part of the true pull mg is used up in providing the centripetal force mω²R cos λ, so a spring balance reads less than mg. The reduction is largest at the equator (cos λ = 1) and zero at the poles.` },
      { derive: R`Effective g at latitude λ`, steps: [R`In the rotating frame of the Earth a body at latitude λ feels the true gravity g (towards the centre) and a centrifugal acceleration \(\omega^2 R\cos\lambda\) (outwards, perpendicular to the axis).`, R`The angle between them is λ, so the component of the centrifugal term along the radius is \(\omega^2 R\cos\lambda\cdot\cos\lambda\). To first order in the small quantity \(\omega^2 R\): \(g' = g - \omega^2 R\cos^2\lambda\).`, R`At the equator \(g' = g - \omega^2 R\); at the poles \(g' = g\). With \(\omega = 7.27 \times 10^{-5}\) rad/s and \(R = 6.4 \times 10^6\) m, \(\omega^2 R = 0.034\) m/s², about 0.35 per cent of g.`] },
      { ex: { q: R`A planet has the same mean density as the Earth but twice its radius. What is g on its surface? What would a 60 kg person weigh there?`,
        steps: [R`\(g = \tfrac{4}{3}\pi G\rho R\), so with ρ fixed, g is proportional to R: \(g' = 2g = 19.6\) m/s².`, R`Weight \(= 60 \times 19.6 = 1176\) N, twice the weight on the Earth.`],
        ans: R`g' = 2g = 19.6 m/s²; weight ≈ 1176 N` } },
      { ex: { q: R`How fast would the Earth have to spin for g' at latitude 60° to be zero? (g = 10 m/s², R = 6.4 × 10⁶ m)`,
        steps: [R`\(g' = g - \omega^2 R\cos^2 60^\circ = 0\), so \(\omega^2 = \dfrac{g}{R/4} = \dfrac{4g}{R}\).`, R`\(\omega = \sqrt{\dfrac{40}{6.4 \times 10^{6}}} = 2.5 \times 10^{-3}\) rad/s, which is about 2.0 times the speed needed to make bodies at the equator weightless (\(\sqrt{g/R} = 1.25 \times 10^{-3}\) rad/s).`],
        ans: R`ω = 2√(g/R) = 2.5 × 10⁻³ rad/s, a day of about 42 minutes` } }
    ] },

    { h: R`Variation of g with altitude`, t: [1], blocks: [
      R`At a height h above the surface, the distance from the centre is R + h: \[g_h = \frac{GM}{(R + h)^2} = \frac{g}{(1 + h/R)^2}\] For heights much smaller than R, the binomial approximation gives \(g_h \approx g\left(1 - \dfrac{2h}{R}\right)\).`,
      { ex: { q: R`By what percentage does g decrease at a height of 64 km? At what height is g one quarter of its surface value? (R = 6400 km)`,
        steps: [R`\(\dfrac{2h}{R} = \dfrac{128}{6400} = 0.02\), a 2% decrease.`, R`\(\dfrac{g}{(1 + h/R)^2} = \dfrac g4\) gives \(1 + h/R = 2\), so h = R.`], ans: R`About 2%; at h = R = 6400 km` } },
      { check: { q: R`Why do astronauts in orbit 400 km up feel weightless, even though g there is about 89% of g at the surface?`, ans: R`Because they and their spacecraft are in free fall together (see the last section), not because gravity is absent.` } },
      { derive: R`g at height h, exact and approximate`, steps: [R`At height h the distance from the centre is R + h, so \(g_h = \dfrac{GM}{(R + h)^2}\). Divide by \(g = GM/R^2\): \(\dfrac{g_h}{g} = \dfrac{R^2}{(R + h)^2} = \left(1 + \dfrac{h}{R}\right)^{-2}\).`, R`For h ≪ R use the binomial expansion \((1 + x)^{-2} \approx 1 - 2x\): \(g_h \approx g\left(1 - \dfrac{2h}{R}\right)\).`, R`The fractional decrease is \(\dfrac{\Delta g}{g} \approx \dfrac{2h}{R}\). The approximate form is good only while h is a few per cent of R; beyond that, use the exact form.`] },
      { ex: { q: R`A body weighs 72 N on the surface of the Earth. What does it weigh at a height equal to half the radius of the Earth?`,
        steps: [R`\(\dfrac{W_h}{W} = \dfrac{R^2}{(R + R/2)^2} = \dfrac{1}{(3/2)^2} = \dfrac{4}{9}\).`, R`\(W_h = 72 \times \dfrac{4}{9} = 32\) N. The approximate formula would give \(72(1 - 1) = 0\), which is badly wrong: h here is not small compared with R.`],
        ans: R`32 N` } },
      { mistake: R`Using g(1 − 2h/R) when h is comparable with R. At h = R the approximation gives −g, which is meaningless; the exact answer is g/4. Check whether h/R is below about 0.05 before using the short form.` }
    ] },

    { h: R`Variation of g with depth`, t: [1], blocks: [
      R`At a depth d, the body is at distance R − d from the centre, and only the inner sphere of radius R − d attracts it. Using the inside formula: \[g_d = \frac{GM(R - d)}{R^3} = g\left(1 - \frac dR\right)\] So g decreases linearly with depth and becomes zero at the centre.`,
      { ex: { q: R`Find g at a depth of half the Earth's radius. At what depth does g equal its value at a small height h?`,
        steps: [R`\(g_d = g(1 - \tfrac12) = \tfrac g2\).`, R`Set \(g(1 - d/R) = g(1 - 2h/R)\): \(d = 2h\).`], ans: R`g/2; at a depth d = 2h (for small h)` } },
      { note: R`The Earth's rotation also reduces the effective g slightly, most at the equator and not at all at the poles. The Earth's slightly flattened shape adds to this effect, so g is a little larger at the poles.`, title: 'Latitude also matters' },
      R`<b>Effect of the Earth's rotation.</b> A body at latitude λ moves in a circle of radius R cos λ, and part of gravity supplies the centripetal force. The effective value is \(g' = g - \omega^2R\cos^2\lambda\). At the poles (λ = 90°) there is no change; at the equator g is smaller by ω²R ≈ 0.034 m/s². The Earth's bulge at the equator lowers g there a little more.`,
      { ex: { q: R`How short would a day have to be for objects at the equator to feel weightless? (g = 9.8 m/s², R = 6.4 × 10⁶ m)`,
        steps: [R`Weightless when ω²R = g: \(\omega = \sqrt{g/R} = 1.24\times10^{-3}\) rad/s.`, R`T = 2π/ω ≈ 5080 s.`], ans: R`About 1.4 hours instead of 24` } },
      { check: { q: R`Is g larger at the bottom of a mine or at the top of a mountain of the same "height"?`, ans: R`At the bottom of the mine (g falls more slowly with depth than with height).` } },
      { fig: D.svg(420, 230, [
          D.circle(150, 118, 96, { color: 'b', fill: 'soft', w: 2 }),
          D.circle(150, 118, 62, { color: 'c', fill: 'soft', w: 1.6 }),
          D.arrow(150, 118, 54, 118, { color: 'b', w: 1.2, head: 6, label: 'R', ly: -9 }),
          D.arrow(150, 118, 106.2, 161.8, { color: 'c', w: 1.2, head: 6 }), D.text(112, 140, 'R − d', { size: 11, color: 'c', anchor: 'end' }),
          D.arrow(162, 22, 162, 56, { color: 'o', w: 1.2, head: 5, both: true }), D.text(170, 42, 'd', { size: 13, color: 'o', anchor: 'start' }),
          D.dot(150, 56, { r: 4.5, color: 'r' }), D.arrow(150, 60, 150, 96, { color: 'r', w: 1.8, head: 6 }), D.text(141, 84, 'g_d', { size: 11, color: 'r', anchor: 'end', math: true }),
          D.line(205, 128, 262, 110, { color: 'c', w: 0.8 }), D.text(266, 106, 'inner sphere, radius R − d:', { size: 11, color: 'c', anchor: 'start' }), D.text(266, 122, 'pulls like a point mass', { size: 11, color: 'c', anchor: 'start' }),
          D.line(225, 180, 262, 186, { color: 'b', w: 0.8 }), D.text(266, 184, 'outer shell, thickness d:', { size: 11, color: 'b', anchor: 'start' }), D.text(266, 200, 'no net pull inside it', { size: 11, color: 'b', anchor: 'start' })
        ], 'Only the sphere below you pulls you at depth d'), cap: R`At depth d you are inside the outer shell of thickness d, which exerts no net force on you. Only the inner sphere of radius R − d pulls, and its mass is the fraction (1 − d/R)³ of the whole. Less mass and a shorter distance compete, and the mass effect wins, so g falls linearly to zero at the centre.` },
      { derive: R`g at depth d`, steps: [R`At depth d the distance from the centre is R − d. Only the inner sphere of radius R − d pulls; its mass is \(M' = M\dfrac{(R - d)^3}{R^3}\) for a uniform Earth.`, R`\(g_d = \dfrac{GM'}{(R - d)^2} = \dfrac{GM(R - d)}{R^3} = \dfrac{GM}{R^2}\cdot\dfrac{R - d}{R}\).`, R`So \(g_d = g\left(1 - \dfrac{d}{R}\right)\), exact for a uniform Earth at any depth. At the centre (d = R), \(g_d = 0\).`] },
      { ex: { q: R`At what depth below the surface is g reduced by 25 per cent? Compare with the height at which g is reduced by the same amount. (R = 6400 km)`,
        steps: [R`Depth: \(1 - d/R = 0.75\), so \(d = R/4 = 1600\) km.`, R`Height (exact): \((1 + h/R)^{-2} = 0.75\), so \(1 + h/R = 1/\sqrt{0.75} = 1.155\) and \(h = 0.155R \approx 990\) km.`],
        ans: R`d = 1600 km; h ≈ 990 km (going up reduces g faster than going down)` } }
    ] },

    { h: R`Kepler's laws of planetary motion`, t: [2], blocks: [
      R`Johannes Kepler studied Tycho Brahe's careful observations of the planets and found three laws, later explained by Newton's gravitation:`,
      { points: [R`<b>Law of orbits:</b> every planet moves in an ellipse with the Sun at one focus.`, R`<b>Law of areas:</b> the line joining a planet to the Sun sweeps out equal areas in equal intervals of time.`, R`<b>Law of periods:</b> the square of the period is proportional to the cube of the semi-major axis: \(T^2 \propto a^3\).`] },
      { fig: figKepler, cap: R`An elliptical orbit with the Sun at a focus. The two shaded regions have equal areas, swept in equal times, so the planet moves faster when it is near the Sun.` },
      { derive: R`Why the law of areas holds`, steps: [
        R`In a short time dt, the line to the planet sweeps a thin triangle of area \(dA = \frac12r^2\,d\theta\), so \(\dfrac{dA}{dt} = \frac12r^2\omega = \dfrac{L}{2m}\), where \(L = mr^2\omega\) is the angular momentum.`,
        R`Gravity points towards the Sun, so its torque about the Sun is zero and L is constant. Hence \(dA/dt\) is constant: equal areas in equal times.`
      ] },
      { ex: { q: R`Mars orbits the Sun at about 1.52 times the Earth–Sun distance. Estimate the length of a Martian year.`,
        steps: [R`\(T_{Mars} = T_E\left(\dfrac{a_{Mars}}{a_E}\right)^{3/2} = 1\times(1.52)^{1.5}\).`], ans: R`≈ 1.87 Earth years` } },
      { derive: R`Kepler's second law from angular momentum`, steps: [R`In a short time dt, the line from the Sun to the planet sweeps a thin triangle of area \(dA = \frac12r\cdot v\,dt\sin\theta = \frac12|\vec r\times\vec v|\,dt\).`, R`So the areal speed is \(\dfrac{dA}{dt} = \dfrac{L}{2m}\), where L = m|r × v| is the planet's angular momentum.`, R`Gravity points along r (a central force), so it exerts no torque about the Sun: L is constant, and so is the areal speed.`] },
      { check: { q: R`If a planet's orbit radius were 4 times larger, how would its period change?`, ans: R`\(T \propto a^{3/2}\): 8 times longer.` } },
      { derive: R`Kepler's third law for a circular orbit`, steps: [R`For a planet of mass m on a circular orbit of radius r about the Sun (mass M), gravity supplies the centripetal force: \(\dfrac{GMm}{r^2} = m\omega^2 r = m\dfrac{4\pi^2}{T^2}r\).`, R`Rearrange: \(T^2 = \dfrac{4\pi^2}{GM}\,r^3\). The constant \(4\pi^2/GM\) depends only on the central body, so \(T^2/r^3\) is the same for every planet of the Sun (and, with M = mass of Earth, the same for every satellite of the Earth).`, R`For an elliptical orbit the same law holds with r replaced by the semi-major axis a, the average of the nearest and farthest distances.`] },
      { ex: { q: R`The Moon goes round the Earth once in 27.3 days at a distance of 3.84 × 10⁵ km. Estimate the mass of the Earth. (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`,
        steps: [R`\(T = 27.3 \times 86\,400 = 2.36 \times 10^{6}\) s; \(r = 3.84 \times 10^{8}\) m, so \(r^3 = 5.66 \times 10^{25}\) m³.`, R`\(M = \dfrac{4\pi^2 r^3}{GT^2} = \dfrac{39.5 \times 5.66 \times 10^{25}}{6.67 \times 10^{-11} \times 5.56 \times 10^{12}} = 6.0 \times 10^{24}\) kg.`],
        ans: R`about 6.0 × 10²⁴ kg, in agreement with the value from g` } },
      { ex: { q: R`A planet's distance from the Sun varies between 1.0 × 10¹¹ m (perihelion) and 1.5 × 10¹¹ m (aphelion). Its speed at perihelion is 3.0 × 10⁴ m/s. Find its speed at aphelion.`,
        steps: [R`At these two points the velocity is perpendicular to the radius, so angular momentum conservation gives \(m v_1 r_1 = m v_2 r_2\).`, R`\(v_2 = \dfrac{v_1 r_1}{r_2} = \dfrac{3.0 \times 10^4 \times 1.0}{1.5} = 2.0 \times 10^{4}\) m/s.`],
        ans: R`2.0 × 10⁴ m/s` } }
    ] },

    { h: R`Gravitational potential energy`, t: [3], blocks: [
      R`The formula mgh works only near the surface, where g is constant. For large distances we need the general form. Choosing the potential energy to be zero when the masses are infinitely far apart: \[U = -\frac{GMm}{r}\]`,
      { derive: R`Deriving U = −GMm/r`, steps: [
        R`Bring m from infinity to distance r. The gravitational force on it is \(\dfrac{GMm}{x^2}\) towards M, and gravity does positive work as m comes in.`,
        R`Work done by gravity \(= \int_\infty^r\left(-\dfrac{GMm}{x^2}\right)dx = \dfrac{GMm}{r}\) (taking outward as positive, the force is \(-GMm/x^2\) and dx is negative).`,
        R`\(U(r) - U(\infty) = -W_{gravity} = -\dfrac{GMm}{r}\). With \(U(\infty) = 0\), \(U = -GMm/r\).`
      ] },
      R`The negative sign means the bodies are bound: energy must be supplied to separate them. Near the surface, \(U(R + h) - U(R) = GMm\left(\dfrac1R - \dfrac1{R + h}\right) \approx \dfrac{GMm}{R^2}h = mgh\), recovering the familiar formula.`,
      R`For a system of several particles, add the potential energy of every pair: \(U = -\sum_{pairs}\dfrac{Gm_im_j}{r_{ij}}\).`,
      { ex: { q: R`How much energy is needed to lift a 1000 kg satellite from the Earth's surface to a height equal to R? (g = 9.8 m/s², R = 6.4 × 10⁶ m)`,
        steps: [R`\(\Delta U = -\dfrac{GMm}{2R} - \left(-\dfrac{GMm}{R}\right) = \dfrac{GMm}{2R} = \dfrac{mgR}{2}\).`, R`\(= \dfrac{1000\times9.8\times6.4\times10^6}{2}\).`], ans: R`≈ 3.1 × 10¹⁰ J (only half of mgR, because g weakens with height)` } },
      { check: { q: R`Three equal masses m sit at the corners of an equilateral triangle of side a. What is the potential energy of the system?`, ans: R`Three pairs: \(U = -\dfrac{3Gm^2}{a}\).` } },
      { derive: R`Why mgh is a special case of −GMm/r`, steps: [R`Raise a body from the surface (r = R) to height h. The change in potential energy is \(\Delta U = -\dfrac{GMm}{R + h} - \left(-\dfrac{GMm}{R}\right) = GMm\left(\dfrac{1}{R} - \dfrac{1}{R + h}\right)\).`, R`Simplify: \(\Delta U = \dfrac{GMm\,h}{R(R + h)} = \dfrac{mgh}{1 + h/R}\), using \(GM = gR^2\).`, R`For h ≪ R the denominator is almost 1, and \(\Delta U \approx mgh\). The familiar formula is the near-surface limit; it overestimates the work when h is a sizeable fraction of R.`] },
      { ex: { q: R`Three particles, each of mass m, sit at the corners of an equilateral triangle of side a. Find the gravitational potential energy of the system and the work needed to pull them apart to infinite separation.`,
        steps: [R`Potential energy is a sum over pairs. There are three pairs, each at separation a: \(U = 3 \times \left(-\dfrac{Gm^2}{a}\right) = -\dfrac{3Gm^2}{a}\).`, R`The work needed to separate them completely is \(0 - U = \dfrac{3Gm^2}{a}\).`],
        ans: R`\(U = -3Gm^2/a\); work needed \(= 3Gm^2/a\)` } }
    ] },

    { h: R`Gravitational potential`, t: [3], blocks: [
      R`<b>Gravitational potential</b> at a point is the potential energy per unit mass there: \(V = U/m\). For a point mass, \(V = -\dfrac{GM}{r}\) (J/kg). Field and potential are linked by \(E = -\dfrac{dV}{dr}\).`,
      { table: { head: [R`Source`, R`Potential outside (r ≥ R)`, R`Potential inside (r < R)`], rows: [
        [R`Thin spherical shell`, R`\(-\dfrac{GM}{r}\)`, R`\(-\dfrac{GM}{R}\) (constant, so E = 0)`],
        [R`Uniform solid sphere`, R`\(-\dfrac{GM}{r}\)`, R`\(-\dfrac{GM}{2R^3}(3R^2 - r^2)\)`]] } },
      { fig: figV, cap: R`Potential of a uniform solid sphere. It is most negative (−3GM/2R) at the centre, equals −GM/R at the surface and rises towards zero far away.` },
      { adv: R`Inside a shell the potential is constant, so the field \(-dV/dr\) is zero, consistent with the shell theorem. At the centre of a solid sphere the potential is 1.5 times its surface value.` },
      { ex: { q: R`Find the gravitational potential at a height h = R above the Earth's surface, and the work needed to move 1 kg from the surface to that height.`,
        steps: [R`At r = 2R: V = −GM/2R; at the surface V = −GM/R.`, R`Work per kg = ΔV = GM/R − GM/2R = GM/2R = gR/2.`], ans: R`V = −GM/2R; work = gR/2 ≈ 3.1 × 10⁷ J/kg` } },
      { check: { q: R`Where is the gravitational potential of the Earth lowest?`, ans: R`At its centre (−3GM/2R).` } },
      { derive: R`V = −GM/r and the link E = −dV/dr`, steps: [R`Potential is the work done per unit mass in bringing a test mass from infinity to the point. The field pulls inwards, so the external agent does negative work: \(V = -\displaystyle\int_\infty^r \dfrac{GM}{x^2}\,dx = -\dfrac{GM}{r}\).`, R`Differentiate: \(-\dfrac{dV}{dr} = -\dfrac{GM}{r^2}\). The minus sign says the field points towards decreasing r, that is, towards the mass, with magnitude \(GM/r^2\).`, R`So the field is the negative slope of the potential. Where V is flat (the centre of a ring, the inside of a shell), the field is zero.`] },
      { ex: { q: R`Find the gravitational potential at the centre of a uniform ring of mass M and radius a, and at a point on its axis at distance x.`,
        steps: [R`Potential is a scalar, so add contributions without worrying about direction. Every piece dm is at the same distance from the point.`, R`At the centre: \(V = -\dfrac{GM}{a}\). On the axis: \(V = -\dfrac{GM}{\sqrt{a^2 + x^2}}\).`, R`Check: \(-dV/dx = -\dfrac{GMx}{(a^2 + x^2)^{3/2}}\), matching the axial field found earlier (minus sign: towards the ring).`],
        ans: R`\(-GM/a\) at the centre; \(-GM/\sqrt{a^2 + x^2}\) on the axis` } }
    ] },

    { h: R`Escape velocity`, t: [4], blocks: [
      R`Throw a ball up and it comes back. Throw it fast enough, and it never returns. The <b>escape velocity</b> is the minimum launch speed from the surface needed to escape the planet's gravity completely (reaching infinity with zero speed).`,
      { derive: R`Deriving the escape velocity`, steps: [
        R`Total energy at launch: \(\frac12mv_e^2 - \dfrac{GMm}{R}\). Total energy just escaping (at infinity, at rest): 0.`,
        R`Energy conservation: \(\frac12mv_e^2 = \dfrac{GMm}{R}\), so \(v_e = \sqrt{\dfrac{2GM}{R}} = \sqrt{2gR}\).`
      ] },
      { ex: { q: R`Calculate the escape velocity from the Earth (g = 9.8 m/s², R = 6.4 × 10⁶ m) and from the Moon (g = 1.62 m/s², R = 1.74 × 10⁶ m).`,
        steps: [R`Earth: \(\sqrt{2\times9.8\times6.4\times10^6} \approx 1.12\times10^4\) m/s.`, R`Moon: \(\sqrt{2\times1.62\times1.74\times10^6} \approx 2.4\times10^3\) m/s.`], ans: R`11.2 km/s; 2.4 km/s` } },
      R`The escape velocity does not depend on the direction of launch or on the mass of the body. The Moon has no atmosphere because many gas molecules, warmed by the Sun, move fast enough to escape its weak gravity.`,
      R`<b>Why the Moon has no atmosphere.</b> At the Moon's surface temperature, the rms speeds of gas molecules (about 0.5–2 km/s) are a sizeable fraction of its escape velocity (2.4 km/s). Over millions of years enough molecules in the fast tail of the speed distribution escape that the atmosphere is lost. On the Earth (v_e = 11.2 km/s) only the lightest gases, hydrogen and helium, leak away.`,
      { tip: R`Escape velocity is √2 times the orbital speed just above the surface: v_e = √(2gR), v_o = √(gR). So a satellite skimming the surface needs only about 41% more speed to escape.` },
      { check: { q: R`If the radius of a planet is doubled at the same density, what happens to its escape velocity?`, ans: R`\(v_e = \sqrt{2gR}\) with \(g \propto \rho R\), so \(v_e \propto R\): it doubles.` } },
      { fig: D.svg(420, 300, [
          D.text(12, 20, 'v < v₀ : falls back', { size: 11, color: 'r', anchor: 'start' }),
          D.text(12, 37, 'v = v₀ : circular orbit', { size: 11, color: 'g', anchor: 'start' }),
          D.text(12, 54, 'v₀ < v < vₑ : ellipse', { size: 11, color: 'o', anchor: 'start' }),
          D.text(12, 71, 'v ≥ vₑ : escapes', { size: 11, color: 'm', anchor: 'start' }),
          D.ellipse(210, 180, 95.4, 100, { color: 'o', w: 1.6, dash: '6 4' }),
          D.circle(210, 150, 70, { color: 'g', w: 1.6 }),
          D.path('M210 80 C 300 80, 370 118, 414 200', { color: 'm', w: 1.8 }),
          D.circle(210, 150, 60, { color: 'b', fill: 'soft', w: 2 }), D.text(210, 154, 'Earth', { size: 12, color: 'b' }),
          D.path('M210 80 Q 236 80 248 104', { color: 'r', w: 1.8 }),
          D.poly([[202, 92], [210, 79], [218, 92]], { closed: true, color: 'k', fill: 'soft', w: 1 }),
          D.dot(210, 80, { r: 3, color: 'k' })
        ], 'Launching horizontally from a high mountain at increasing speeds'), cap: R`Newton's thought experiment. A slow projectile curves down and hits the ground. At exactly the orbital speed v₀ the ground curves away as fast as the body falls, and it circles for ever. Faster still, it swings out on an ellipse with the launch point as the nearest point. At the escape speed vₑ = √2 v₀ the ellipse opens into a parabola and the body never returns.` },
      { ex: { q: R`A planet has twice the radius of the Earth and the same mean density. Find its escape velocity. (vₑ for the Earth = 11.2 km/s)`,
        steps: [R`\(v_e = \sqrt{\dfrac{2GM}{R}}\) with \(M = \tfrac{4}{3}\pi R^3\rho\) gives \(v_e = R\sqrt{\tfrac{8}{3}\pi G\rho}\), proportional to R at fixed density.`, R`So \(v_e' = 2 \times 11.2 = 22.4\) km/s.`],
        ans: R`22.4 km/s` } },
      { ex: { q: R`A body is projected upwards from the Earth's surface with speed 2vₑ. What is its speed far away from the Earth?`,
        steps: [R`Energy conservation: \(\tfrac{1}{2}mv^2 - \dfrac{GMm}{R} = \tfrac{1}{2}mv_\infty^2\). Since \(\dfrac{GMm}{R} = \tfrac{1}{2}mv_e^2\), this gives \(v_\infty^2 = v^2 - v_e^2\).`, R`\(v_\infty^2 = 4v_e^2 - v_e^2 = 3v_e^2\), so \(v_\infty = \sqrt{3}\,v_e \approx 19.4\) km/s.`],
        ans: R`√3 vₑ ≈ 19.4 km/s` } }
    ] },

    { h: R`Satellites: orbital velocity and period`, t: [5, 6], blocks: [
      R`A <b>satellite</b> is a body orbiting a planet: the Moon is a natural satellite of the Earth; there are thousands of artificial ones. Gravity supplies the centripetal force for a circular orbit of radius r = R + h: \[\frac{mv_0^2}{r} = \frac{GMm}{r^2}\ \Rightarrow\ v_0 = \sqrt{\frac{GM}{r}} = \sqrt{\frac{gR^2}{R + h}}\]`,
      { fig: figOrbit, cap: R`A satellite in a circular orbit of radius r = R + h. Gravity always points to the Earth's centre and provides the centripetal force.` },
      R`The period is the time for one revolution: \[T = \frac{2\pi r}{v_0} = 2\pi\sqrt{\frac{r^3}{GM}}\] which is exactly Kepler's third law, \(T^2 \propto r^3\). Notice that \(v_0\) and T do not depend on the satellite's mass.`,
      { ex: { q: R`Find the orbital speed and period of a satellite orbiting just above the Earth's surface (h ≪ R).`,
        steps: [R`\(v_0 = \sqrt{gR} = \sqrt{9.8\times6.4\times10^6} \approx 7.9\) km/s.`, R`\(T = 2\pi\sqrt{R/g} = 2\pi\sqrt{6.4\times10^6/9.8} \approx 5080\) s.`], ans: R`≈ 7.9 km/s; ≈ 85 minutes` } },
      { ex: { q: R`Two satellites orbit the Earth at radii r and 4r. Compare their speeds and periods.`,
        steps: [R`\(v_0 \propto r^{-1/2}\): the outer one is \(\sqrt4 = 2\) times slower.`, R`\(T \propto r^{3/2}\): the outer one takes \(4^{3/2} = 8\) times longer.`], ans: R`Speeds 2 : 1; periods 1 : 8` } },
      { tip: R`Useful link: \(v_e = \sqrt2\,v_0\) for an orbit near the surface. A satellite already orbiting needs its speed multiplied by \(\sqrt2\) (an increase of about 41%) to escape.` },
      { check: { q: R`Do heavier satellites need to move faster to stay in the same orbit?`, ans: R`No. Orbital speed depends only on M and r, not on the satellite's mass.` } },
      { derive: R`Orbital speed and period of a satellite`, steps: [R`For a satellite of mass m on a circular orbit of radius r = R + h, gravity supplies the centripetal force: \(\dfrac{GMm}{r^2} = \dfrac{mv_o^2}{r}\).`, R`So \(v_o = \sqrt{\dfrac{GM}{r}} = \sqrt{\dfrac{gR^2}{R + h}}\). The mass of the satellite cancels: a feather and a space station at the same height move at the same speed.`, R`The period is circumference over speed: \(T = \dfrac{2\pi r}{v_o} = 2\pi\sqrt{\dfrac{r^3}{GM}}\). Close to the surface (h ≪ R): \(v_o = \sqrt{gR} \approx 7.9\) km/s and \(T = 2\pi\sqrt{R/g} \approx 85\) min.`] },
      { ex: { q: R`Find the speed and period of a satellite orbiting at a height equal to the Earth's radius. (g = 9.8 m/s², R = 6.4 × 10⁶ m)`,
        steps: [R`r = 2R, so \(v_o = \sqrt{\dfrac{gR^2}{2R}} = \sqrt{\dfrac{gR}{2}} = \sqrt{\dfrac{9.8 \times 6.4 \times 10^{6}}{2}} = 5.6 \times 10^{3}\) m/s.`, R`\(T = \dfrac{2\pi r}{v_o} = \dfrac{2\pi \times 1.28 \times 10^{7}}{5.6 \times 10^{3}} = 1.44 \times 10^{4}\) s, about 4 hours.`],
        ans: R`5.6 km/s and about 4.0 h` } },
      { check: { q: R`Why does a satellite in a lower orbit overtake one in a higher orbit?`, ans: R`Orbital speed falls as \(1/\sqrt{r}\) and the path is shorter, so the lower satellite has both a smaller circle and a higher speed: its period is shorter, as T² ∝ r³ requires.` } }
    ] },

    { h: R`Energy of an orbiting satellite`, t: [5, 6], blocks: [
      R`For a satellite of mass m in a circular orbit of radius r:`,
      { points: [R`Kinetic energy: \(K = \frac12mv_0^2 = \dfrac{GMm}{2r}\).`, R`Potential energy: \(U = -\dfrac{GMm}{r}\).`, R`Total energy: \(E = K + U = -\dfrac{GMm}{2r}\). Notice \(K = -E\) and \(U = 2E\).`] },
      { fig: figSatE, cap: R`Energies of a satellite against orbit radius. The total energy is negative: the satellite is bound to the Earth.` },
      R`The <b>binding energy</b> of the satellite is the energy that must be supplied to free it completely: \(+\dfrac{GMm}{2r}\). Moving to a higher orbit raises the total energy (it becomes less negative), even though the speed decreases.`,
      { ex: { q: R`A 1000 kg satellite orbits at a height equal to the Earth's radius. Find its total energy and binding energy. (g = 9.8 m/s², R = 6.4 × 10⁶ m)`,
        steps: [R`r = 2R. \(E = -\dfrac{GMm}{2(2R)} = -\dfrac{gR^2m}{4R} = -\dfrac{mgR}{4}\).`, R`\(= -\dfrac{1000\times9.8\times6.4\times10^6}{4}\).`], ans: R`E ≈ −1.57 × 10¹⁰ J; binding energy ≈ 1.57 × 10¹⁰ J` } },
      { ex: { q: R`How much extra energy must be given to a satellite of mass m orbiting at radius r so that it escapes the Earth completely?`,
        steps: [R`Its total energy is \(-\dfrac{GMm}{2r}\); to escape it needs total energy 0.`], ans: R`\(\dfrac{GMm}{2r}\), its binding energy` } },
      { check: { q: R`A satellite loses energy because of air drag. Does it speed up or slow down?`, ans: R`It speeds up: losing energy moves it to a lower orbit, where \(v_0 = \sqrt{GM/r}\) is larger.` } },
      { derive: R`Energy of a satellite on a circular orbit`, steps: [R`From \(\dfrac{mv^2}{r} = \dfrac{GMm}{r^2}\): \(K = \tfrac{1}{2}mv^2 = \dfrac{GMm}{2r}\).`, R`The potential energy is \(U = -\dfrac{GMm}{r}\). So \(K = -\tfrac{1}{2}U\), and the total is \(E = K + U = -\dfrac{GMm}{2r}\).`, R`Three handy facts follow: \(E = -K\), \(U = 2E\), and the binding energy (the energy needed to free the satellite) is \(\dfrac{GMm}{2r}\). Lowering the orbit makes E more negative while K increases: a satellite that loses energy to air drag speeds up.`] },
      { ex: { q: R`How much work is needed to move a satellite of mass m from a circular orbit of radius 2R to one of radius 3R about the Earth? (Write the answer in terms of m, g and R.)`,
        steps: [R`\(E = -\dfrac{GMm}{2r}\), so \(W = E_{3R} - E_{2R} = -\dfrac{GMm}{6R} + \dfrac{GMm}{4R} = \dfrac{GMm}{12R}\).`, R`With \(GM = gR^2\): \(W = \dfrac{mgR}{12}\).`],
        ans: R`mgR/12` } }
    ] },

    { h: R`Geostationary and polar satellites`, t: [5], blocks: [
      R`A <b>geostationary</b> satellite orbits above the equator, in the same direction as the Earth's rotation, with a period of exactly one day. It therefore appears fixed in the sky, so a dish antenna can point at it permanently. Communication and TV satellites use such orbits.`,
      { fig: figGeo, cap: R`A geostationary orbit lies in the equatorial plane, about 36 000 km above the surface. A polar orbit passes over the poles while the Earth turns beneath it.` },
      { derive: R`Height of a geostationary orbit`, steps: [
        R`\(T^2 = \dfrac{4\pi^2r^3}{GM}\) with \(GM = gR^2\): \(r^3 = \dfrac{gR^2T^2}{4\pi^2}\).`,
        R`With T = 24 h = 86 400 s, g = 9.8 m/s² and R = 6.4 × 10⁶ m, \(r \approx 4.23\times10^7\) m.`,
        R`Height \(h = r - R \approx 3.6\times10^7\) m, about 36 000 km (nearly 5.6 Earth radii).`
      ] },
      R`<b>Polar satellites</b> fly in low orbits (about 500–800 km) passing over the poles. As the Earth spins beneath them, they scan the whole surface strip by strip, which is ideal for weather monitoring, mapping and remote sensing (for example India's remote-sensing satellites).`,
      { ex: { q: R`Find the radius and height of a geostationary orbit. (GM = 3.98 × 10¹⁴ N m² kg⁻¹, sidereal day T = 86 164 s, R = 6.37 × 10⁶ m)`,
        steps: [R`\(\dfrac{GMm}{r^2} = m\omega^2r\) with ω = 2π/T, so \(r = \left(\dfrac{GMT^2}{4\pi^2}\right)^{1/3}\).`, R`r ≈ 4.22 × 10⁷ m; h = r − R.`], ans: R`r ≈ 42 200 km; h ≈ 35 800 km` } },
      { check: { q: R`Can a geostationary satellite stay above New Delhi?`, ans: R`No. A geostationary orbit must lie in the equatorial plane, so the satellite can only stay fixed above a point on the equator.` } }
    ] },

    { h: R`Weightlessness`, t: [5], blocks: [
      R`What we feel as weight is the push of the floor (the normal force) on us. Inside an orbiting satellite, both the astronaut and the spacecraft are falling freely towards the Earth with the same acceleration (the local g). The floor does not need to push the astronaut at all, so the normal force is zero: the astronaut feels <b>weightless</b>.`,
      R`Gravity has not disappeared; it is exactly what keeps them in orbit. The same feeling happens in a freely falling lift, as we saw in Laws of Motion. In this state a pendulum does not swing and water does not pour from a tilted glass.`,
      { check: { q: R`Would a simple pendulum keep time inside an orbiting spacecraft?`, ans: R`No: with zero effective g, it would not oscillate at all.` } },
      R`Weightlessness is not the absence of gravity. At the height of the International Space Station (about 400 km) gravity is still about 89 per cent of its surface value. The crew feel weightless because they and the station fall together, with the same acceleration; the floor never has to push on them, so no reaction force (which is what a weighing scale reads) appears.`,
      { ex: { q: R`Find g at a height of 400 km, where the International Space Station orbits. (R = 6400 km)`,
        steps: [R`\(\dfrac{g_h}{g} = \left(\dfrac{6400}{6800}\right)^2 = 0.886\).`, R`\(g_h = 0.886 \times 9.8 = 8.7\) m/s².`],
        ans: R`about 8.7 m/s², 89 per cent of the surface value: gravity is far from zero` } },
      { ex: { q: R`A person of mass 60 kg stands on a weighing scale in a lift. What does the scale read when the lift (a) accelerates up at 2 m/s², (b) falls freely? (g = 10 m/s²)`,
        steps: [R`The scale reads the normal force N. (a) \(N - mg = ma\), so \(N = 60(10 + 2) = 720\) N.`, R`(b) In free fall a = g downwards: \(mg - N = mg\), so N = 0. The person is weightless, just like an astronaut.`],
        ans: R`(a) 720 N (72 kg on the dial); (b) zero` } }
    ] }
  ],
  summary: [
    R`\(F = Gm_1m_2/r^2\), \(G = 6.67\times10^{-11}\) N m² kg⁻²; gravitational forces add as vectors.`,
    R`Field \(E = F/m = GM/r^2\). Shell: zero field inside, point-mass field outside. Solid sphere: \(E = GMr/R^3\) inside.`,
    R`\(g = GM/R^2 = \frac43\pi G\rho R\); height: \(g_h = \frac{g}{(1 + h/R)^2} \approx g(1 - \frac{2h}R)\); depth: \(g_d = g(1 - \frac dR)\), zero at the centre.`,
    R`Kepler: elliptical orbits, equal areas in equal times (angular momentum conserved), \(T^2 \propto a^3\).`,
    R`\(U = -GMm/r\) (mgh near the surface); for a system add all pairs. \(V = -GM/r\); \(E = -dV/dr\).`,
    R`Shell potential: −GM/R inside (constant); solid sphere centre: −3GM/2R.`,
    R`Escape velocity \(v_e = \sqrt{2GM/R} = \sqrt{2gR}\) ≈ 11.2 km/s for Earth; independent of mass and direction.`,
    R`Orbit: \(v_0 = \sqrt{GM/r}\), \(T = 2\pi\sqrt{r^3/GM}\); near the surface \(v_0 \approx 7.9\) km/s, \(T \approx 85\) min, and \(v_e = \sqrt2\,v_0\).`,
    R`Satellite energies: \(K = \frac{GMm}{2r}\), \(U = -\frac{GMm}{r}\), \(E = -\frac{GMm}{2r}\); binding energy \(\frac{GMm}{2r}\).`,
    R`Geostationary: equatorial, T = 24 h, height ≈ 36 000 km. Polar: low orbit over the poles for mapping and weather.`,
    R`Weightlessness in orbit is free fall: the normal force is zero, not gravity.`,
    R`Rotation: g′ = g − ω²R cos²λ (least at the equator). Kepler's second law ⟺ conservation of angular momentum under a central force.`
  ],
  refs: [
    { t: R`OpenStax University Physics Vol. 1, §13.1 Newton's Law of Universal Gravitation`, url: 'https://openstax.org/books/university-physics-volume-1/pages/13-1-newtons-law-of-universal-gravitation' },
    { t: R`OpenStax University Physics Vol. 1, §13.2 Gravitation Near Earth's Surface`, url: 'https://openstax.org/books/university-physics-volume-1/pages/13-2-gravitation-near-earths-surface' },
    { t: R`OpenStax University Physics Vol. 1, §13.3 Gravitational Potential Energy and Total Energy`, url: 'https://openstax.org/books/university-physics-volume-1/pages/13-3-gravitational-potential-energy-and-total-energy' },
    { t: R`OpenStax University Physics Vol. 1, §13.4 Satellite Orbits and Energy`, url: 'https://openstax.org/books/university-physics-volume-1/pages/13-4-satellite-orbits-and-energy' },
    { t: R`OpenStax University Physics Vol. 1, §13.5 Kepler's Laws of Planetary Motion`, url: 'https://openstax.org/books/university-physics-volume-1/pages/13-5-keplers-laws-of-planetary-motion' },
    { t: R`Wikipedia: Shell theorem`, url: 'https://en.wikipedia.org/wiki/Shell_theorem' },
    { t: R`Wikipedia: Escape velocity`, url: 'https://en.wikipedia.org/wiki/Escape_velocity' },
    { t: R`Wikipedia: Geostationary orbit`, url: 'https://en.wikipedia.org/wiki/Geostationary_orbit' }
  ]
});
})();
