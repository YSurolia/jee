// Book chapter: Complex Numbers and Quadratic Equations. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- figures ----------
var figArgand = D.plot({ w: 320, h: 300, x: [-1.5, 4.5], y: [-3, 0], eq: true, xlabel: 'Re', ylabel: 'Im', mathLabels: false, xticks: [1, 2, 3], yticks: [1, 2, [-2, '−2']],
  segs: [{ x1: 0, y1: 0, x2: 3, y2: 2, color: 'b', w: 2.2, label: '|z| = r', lx: -18, ly: -10 }, { x1: 0, y1: 0, x2: 3, y2: -2, color: 'o', w: 1.6, dash: '5 4' }, { x1: 3, y1: 2, x2: 3, y2: -2, color: 'm', w: 1, dash: '3 3' }],
  pts: [{ x: 3, y: 2, color: 'b', label: 'z = 3 + 2i', pos: 'ne', math: false }, { x: 3, y: -2, color: 'o', label: 'z̄ = 3 − 2i', pos: 'se', math: false }],
  extra: function (X, Y) { var t = Math.atan2(2, 3); return [D.path('M' + X(0.9) + ',' + Y(0) + ' A' + (X(0.9) - X(0)) + ',' + (X(0.9) - X(0)) + ' 0 0 0 ' + X(0.9 * Math.cos(t)) + ',' + Y(0.9 * Math.sin(t)), { color: 'g', w: 1.6 }), D.text(X(1.15), Y(0.3), 'θ', { color: 'g', size: 13 })]; },
  label: 'Argand diagram' });

var figRotate = D.plot({ w: 300, h: 260, x: [-4.2, 3.8], y: [-1, 0], eq: true, xlabel: 'Re', ylabel: 'Im', mathLabels: false, xticks: [1, 2, 3], yticks: [1, 2, 3],
  segs: [{ x1: 0, y1: 0, x2: 3, y2: 1, color: 'b', w: 2 }, { x1: 0, y1: 0, x2: -1, y2: 3, color: 'o', w: 2 }],
  pts: [{ x: 3, y: 1, color: 'b', label: 'z = 3 + i', pos: 'e', math: false }, { x: -1, y: 3, color: 'o', label: 'iz = −1 + 3i', pos: 'w', math: false }],
  extra: function (X, Y) { return [D.path('M' + X(1.2) + ',' + Y(0.4) + ' A' + (X(1.26) - X(0)) + ',' + (X(1.26) - X(0)) + ' 0 0 0 ' + X(-0.4) + ',' + Y(1.2), { color: 'g', w: 1.6 }), D.text(X(0.7), Y(1.2), '90°', { color: 'g', size: 11, math: false })]; },
  label: 'Multiplication by i rotates by 90 degrees' });

var figOmega = D.plot({ w: 260, h: 250, x: [-1.6, 1.6], y: [-1.4, 0], eq: true, xlabel: 'Re', ylabel: 'Im', mathLabels: false, xticks: [[1, '1'], [-1, '−1']], yticks: [],
  param: [{ fx: Math.cos, fy: Math.sin, t: [0, 2 * Math.PI], color: 'm', w: 1.2 }],
  segs: [{ x1: 1, y1: 0, x2: -0.5, y2: 0.866, color: 'b', w: 1.4 }, { x1: -0.5, y1: 0.866, x2: -0.5, y2: -0.866, color: 'b', w: 1.4 }, { x1: -0.5, y1: -0.866, x2: 1, y2: 0, color: 'b', w: 1.4 }],
  pts: [{ x: 1, y: 0, color: 'r', label: '1', pos: 'ne', math: false }, { x: -0.5, y: 0.866, color: 'r', label: 'ω', pos: 'nw', math: false }, { x: -0.5, y: -0.866, color: 'r', label: 'ω²', pos: 'sw', math: false }],
  label: 'Cube roots of unity' });

function para(a, b, c, title) {
  return [D.plot({ w: 180, h: 160, x: [-1, 5], y: [-2.5, 4], noOrigin: true, xticks: [], yticks: [], fns: [{ f: function (x) { return a * x * x + b * x + c; }, color: 'b' }], label: title }), title];
}
var figNature = D.row([para(1, -4, 3, R`D > 0: two real roots`), para(1, -4, 4, R`D = 0: equal roots`), para(1, -4, 5.5, R`D < 0: no real roots`)]);

var figLocus = D.plot({ w: 300, h: 300, x: [-3, 7], y: [-1.6, 0], eq: true, xlabel: 'Re', ylabel: 'Im', mathLabels: false, xticks: [[2, '2'], [6, '6']], yticks: [[3, '3'], [7, '7']],
  param: [{ fx: function (t) { return 2 + 4 * Math.cos(t); }, fy: function (t) { return 3 + 4 * Math.sin(t); }, t: [0, 2 * Math.PI], color: 'b', w: 2 }],
  segs: [{ x1: 2, y1: 3, x2: 2 + 4 * Math.cos(0.6), y2: 3 + 4 * Math.sin(0.6), color: 'o', w: 1.6 }],
  pts: [{ x: 2, y: 3, label: '2 + 3i', pos: 'sw', math: false }, { x: 2 + 4 * Math.cos(0.6), y: 3 + 4 * Math.sin(0.6), color: 'o', label: 'z', pos: 'ne', math: false }],
  texts: [{ x: 4.3, y: 4.0, s: '4', color: 'o', size: 12 }], label: 'The circle with centre 2 + 3i and radius 4' });

var figLocate = D.plot({ w: 320, h: 220, x: [-0.5, 6.5], y: [-1.6, 3.4], noOrigin: true, xticks: [[1.5, 'k'], [2.3, 'α'], [4.7, 'β']], yticks: [],
  fns: [{ f: function (x) { return 0.6 * (x - 2.3) * (x - 4.7); }, from: 0.6, to: 6.4, color: 'b', w: 2 }],
  segs: [{ x1: 1.5, y1: 0, x2: 1.5, y2: 0.6 * (1.5 - 2.3) * (1.5 - 4.7), color: 'g', w: 1.6 }, { x1: 3.5, y1: 0, x2: 3.5, y2: -0.864, color: 'm', w: 1, dash: '3 3' }],
  texts: [{ x: 0.55, y: 0.6, s: 'f(k) > 0', color: 'g', size: 11, anchor: 'start' }, { x: 3.6, y: -1.3, s: 'vertex −b/2a > k', color: 'm', size: 10, anchor: 'start' }],
  label: 'Both roots greater than k' });

// ---------- chapter text ----------
JEE.book('maths', 'complex-quadratic', {
  intro: [
    R`The equation x² + 1 = 0 has no real solution, because the square of a real number is never negative. Mathematicians extended the number system by introducing \(i = \sqrt{-1}\), creating the <b>complex numbers</b>. With them, every polynomial equation has a solution.`,
    R`This chapter covers the algebra of complex numbers, their geometric picture on the Argand plane, modulus and argument, polar form, the cube roots of unity, and quadratic equations: their solutions, the relations between roots and coefficients, the nature of roots and forming equations with given roots.`
  ],
  sections: [
    { h: R`The need for complex numbers; powers of i`, t: [0], blocks: [
      R`We define the <b>imaginary unit</b> i by \(i^2 = -1\). Then \(\sqrt{-a} = i\sqrt{a}\) for a > 0. The powers of i repeat in a cycle of four:`,
      { table: { head: [R`\(i^1\)`, R`\(i^2\)`, R`\(i^3\)`, R`\(i^4\)`], rows: [[R`\(i\)`, R`\(-1\)`, R`\(-i\)`, R`\(1\)`]] } },
      R`So \(i^{4k} = 1,\ i^{4k+1} = i,\ i^{4k+2} = -1,\ i^{4k+3} = -i\). The sum of four consecutive powers of i is 0.`,
      { ex: { q: R`Find \(i^{101}\) and \(i + i^2 + i^3 + \dots + i^{100}\).`,
        steps: [R`101 = 4 × 25 + 1, so \(i^{101} = i\).`, R`100 terms make 25 complete cycles, each summing to 0.`], ans: R`\(i\); 0` } },
      { mistake: R`Writing \(\sqrt{-2}\cdot\sqrt{-3} = \sqrt{6}\). The rule \(\sqrt{a}\sqrt{b} = \sqrt{ab}\) needs a, b ≥ 0. Correctly, \(\sqrt{-2}\sqrt{-3} = (i\sqrt2)(i\sqrt3) = -\sqrt6\).` },
      { check: { q: R`Simplify \(i^{-35}\).`, ans: R`\(i^{-35} = i^{-36} \cdot i = i\).` } },
      { fig: D.plot({ w: 300, h: 260, x: [-2.1, 2.1], y: [-1.6, 0], eq: true, xlabel: 'Re', ylabel: 'Im', mathLabels: false, xticks: [], yticks: [], noOrigin: true,
          param: [{ fx: Math.cos, fy: Math.sin, t: [0, 2 * Math.PI], color: 'm', w: 1.2 }],
          pts: [{ x: 1, y: 0, color: 'b', label: 'i⁴ = 1', pos: 'ne', math: false }, { x: 0, y: 1, color: 'b', label: 'i', pos: 'ne', math: false }, { x: -1, y: 0, color: 'b', label: 'i² = −1', pos: 'nw', math: false }, { x: 0, y: -1, color: 'b', label: 'i³ = −i', pos: 'se', math: false }],
          extra: function (X, Y) {
            var out = [], k, t;
            for (k = 0; k < 4; k++) { t = k * Math.PI / 2 + Math.PI / 4; out.push(D.arrow(X(Math.cos(t - 0.3)), Y(Math.sin(t - 0.3)), X(Math.cos(t + 0.3)), Y(Math.sin(t + 0.3)), { color: 'o', w: 2, head: 8 })); }
            out.push(D.text(X(0.9), Y(0.93), '× i', { color: 'o', size: 12, anchor: 'start' }));
            return out;
          },
          label: 'Powers of i on the unit circle' }), cap: R`Each multiplication by i turns a point through 90° about O, so the powers of i walk round the four points 1, i, −1, −i and return to 1 after four steps.` },
      { derive: R`Why the powers of i repeat every four`, steps: [R`\(i^4 = (i^2)^2 = (-1)^2 = 1\).`, R`Write any integer n as n = 4k + r with r = 0, 1, 2 or 3. Then \(i^n = (i^4)^k\, i^r = 1^k\, i^r = i^r\).`, R`So only the remainder of n on division by 4 matters. This also works for negative n: \(i^{-1} = \dfrac1i = \dfrac{i}{i^2} = -i\), which matches \(i^3\) since \(-1 = 4(-1) + 3\).`], open: false },
      { ex: { q: R`Evaluate \(\displaystyle\sum_{n=1}^{13}\left(i^n + i^{n+1}\right)\).`,
        steps: [R`\(\sum_{n=1}^{13} i^n\): the first 12 terms are three full cycles, summing to 0, leaving \(i^{13} = i\).`, R`\(\sum_{n=1}^{13} i^{n+1} = i^2 + i^3 + \dots + i^{14}\): the first 12 terms (powers 2 to 13) sum to 0, leaving \(i^{14} = i^2 = -1\).`], ans: R`\(i - 1\)` } }
    ] },

    { h: R`Complex numbers as ordered pairs; equality`, t: [0], blocks: [
      R`A <b>complex number</b> is z = a + ib with real a and b: a = Re(z) is the real part, b = Im(z) the imaginary part. It can also be seen as the ordered pair (a, b) of reals, with the rules (a, b) + (c, d) = (a + c, b + d) and (a, b)(c, d) = (ac − bd, ad + bc); then i = (0, 1). If b = 0 the number is real; if a = 0, b ≠ 0 it is purely imaginary.`,
      R`<b>Equality:</b> a + ib = c + id if and only if a = c and b = d. Complex numbers cannot be ordered: statements like 2 + i > 1 + 3i have no meaning.`,
      { ex: { q: R`Find real x and y if (x + 2y) + i(2x − y) = 5 + 5i.`,
        steps: [R`x + 2y = 5 and 2x − y = 5.`, R`Solving: x = 3, y = 1.`], ans: R`x = 3, y = 1` } },
      { check: { q: R`Is 0 a real number, purely imaginary, or both?`, ans: R`It is real (and 0 = 0 + 0i is usually counted as both).` } },
      R`The ordered-pair view removes any mystery from i. With the multiplication rule above, \((0, 1)(0, 1) = (0\cdot0 - 1\cdot1,\ 0\cdot1 + 1\cdot0) = (-1, 0)\), and the pair (−1, 0) behaves exactly like the real number −1. So "a number whose square is −1" is simply the pair (0, 1). The real numbers sit inside the complex numbers as the pairs (a, 0), and the rules for these pairs are the ordinary rules for reals, so nothing already known is broken.`
    ] },

    { h: R`Addition, subtraction, multiplication and division`, t: [1], blocks: [
      { points: [R`\((a + ib) \pm (c + id) = (a \pm c) + i(b \pm d)\)`, R`\((a + ib)(c + id) = (ac - bd) + i(ad + bc)\)`, R`<b>Division:</b> multiply numerator and denominator by the conjugate of the denominator: \[\frac{a + ib}{c + id} = \frac{(a + ib)(c - id)}{c^2 + d^2}\]`] },
      R`These operations satisfy the usual laws (commutative, associative, distributive). Every non-zero z has a multiplicative inverse: \(z^{-1} = \dfrac{\bar z}{|z|^2}\).`,
      { ex: { q: R`Express \(\dfrac{3 + 4i}{1 - 2i}\) in the form a + ib.`,
        steps: [R`Multiply by (1 + 2i): numerator (3 + 4i)(1 + 2i) = 3 + 6i + 4i + 8i² = −5 + 10i.`, R`Denominator 1² + 2² = 5.`], ans: R`−1 + 2i` } },
      { tip: R`To divide, always multiply the numerator and the denominator by the conjugate of the denominator; this makes the denominator real.` },
      { check: { q: R`Find (2 + 3i)(2 − 3i).`, ans: R`4 + 9 = 13.` } },
      { fig: D.plot({ w: 320, h: 250, x: [-2.6, 4.4], y: [-0.7, 0], eq: true, xlabel: 'Re', ylabel: 'Im', mathLabels: false, xticks: [[-1, '−1'], 1, 2, 3], yticks: [1, 2, 3],
          segs: [{ x1: 0, y1: 0, x2: 3, y2: 1, color: 'b', w: 2.2, arrow: true }, { x1: 0, y1: 0, x2: -1, y2: 2, color: 'o', w: 2.2, arrow: true }, { x1: 0, y1: 0, x2: 2, y2: 3, color: 'g', w: 2.6, arrow: true }, { x1: 3, y1: 1, x2: 2, y2: 3, color: 'o', w: 1.4, dash: '5 4' }, { x1: -1, y1: 2, x2: 2, y2: 3, color: 'b', w: 1.4, dash: '5 4' }],
          pts: [{ x: 3, y: 1, color: 'b', label: 'z₁ = 3 + i', pos: 'se', math: false }, { x: -1, y: 2, color: 'o', label: 'z₂ = −1 + 2i', pos: 'nw', math: false }, { x: 2, y: 3, color: 'g', label: 'z₁ + z₂ = 2 + 3i', pos: 'ne', math: false }],
          label: 'Addition by the parallelogram law' }), cap: R`Adding complex numbers adds their real parts and their imaginary parts separately, which is exactly vector addition: z₁ + z₂ is the far corner of the parallelogram on 0→z₁ and 0→z₂.` },
      R`Subtraction has a picture too: \(z_1 - z_2 = z_1 + (-z_2)\) is the vector that goes <b>from z₂ to z₁</b>. That is why \(|z_1 - z_2|\) is the distance between the two points, a fact used constantly in locus questions.`,
      { ex: { q: R`Find the multiplicative inverse of 2 − 3i, and express \((1 - i)^4\) in the form a + ib.`,
        steps: [R`\(\dfrac{1}{2 - 3i} = \dfrac{2 + 3i}{(2 - 3i)(2 + 3i)} = \dfrac{2 + 3i}{13}\).`, R`\((1 - i)^2 = 1 - 2i + i^2 = -2i\), so \((1 - i)^4 = (-2i)^2 = 4i^2 = -4\).`], ans: R`\(\tfrac{2}{13} + \tfrac{3}{13}i\); −4` } }
    ] },

    { h: R`The conjugate and its properties`, t: [1], blocks: [
      R`The <b>conjugate</b> of z = a + ib is \(\bar z = a - ib\) (reflection in the real axis).`,
      { points: [R`\(\overline{\bar z} = z\); \(z + \bar z = 2\,\text{Re}(z)\); \(z - \bar z = 2i\,\text{Im}(z)\).`, R`\(z\bar z = a^2 + b^2 = |z|^2\) (always real and ≥ 0).`, R`\(\overline{z_1 \pm z_2} = \bar z_1 \pm \bar z_2\), \(\overline{z_1 z_2} = \bar z_1 \bar z_2\), \(\overline{z_1/z_2} = \bar z_1 / \bar z_2\).`, R`z is real ⟺ \(z = \bar z\); z is purely imaginary ⟺ \(z = -\bar z\).`] },
      { ex: { q: R`If \(\dfrac{z - 1}{z + 1}\) is purely imaginary, show that |z| = 1.`,
        steps: [R`Purely imaginary w satisfies \(w + \bar w = 0\): \(\dfrac{z - 1}{z + 1} + \dfrac{\bar z - 1}{\bar z + 1} = 0\).`, R`Cross-multiplying: \((z - 1)(\bar z + 1) + (\bar z - 1)(z + 1) = 0 \Rightarrow 2z\bar z - 2 = 0\).`], ans: R`\(z\bar z = 1\), i.e. |z| = 1` } },
      { check: { q: R`What is \(z + \bar z\) for z = 4 − 7i?`, ans: R`8.` } },
      { derive: R`The conjugate of a product is the product of the conjugates`, steps: [R`Let \(z_1 = a + ib\) and \(z_2 = c + id\). Then \(z_1z_2 = (ac - bd) + i(ad + bc)\), so \(\overline{z_1z_2} = (ac - bd) - i(ad + bc)\).`, R`On the other hand \(\bar z_1\bar z_2 = (a - ib)(c - id) = (ac - bd) - i(ad + bc)\).`, R`The two agree. Sums are even easier, and quotients follow by writing \(z_1 = (z_1/z_2)\,z_2\).`], open: false },
      R`The conjugate is the standard tool for proving that a number is real: w is real exactly when \(w = \bar w\). For instance, \(z\bar w + \bar z w\) is real for all z and w, because its conjugate \(\bar z w + z\bar w\) is the same expression with the two terms swapped. In the same way \(z^2 + \bar z^2\) and \(z\bar z\) are always real.`
    ] },

    { h: R`Square root of a complex number`, t: [1], blocks: [
      R`To find \(\sqrt{a + ib}\), let \(\sqrt{a + ib} = x + iy\). Squaring: \(x^2 - y^2 = a\) and \(2xy = b\). Also \(x^2 + y^2 = \sqrt{a^2 + b^2} = |z|\). Hence \[x^2 = \frac{|z| + a}{2}, \qquad y^2 = \frac{|z| - a}{2},\] with the signs of x and y chosen so that xy has the same sign as b.`,
      { ex: { q: R`Find the square roots of −5 + 12i.`,
        steps: [R`|z| = 13. x² = (13 − 5)/2 = 4, y² = (13 + 5)/2 = 9.`, R`b = 12 > 0, so x and y have the same sign: x + iy = ±(2 + 3i). Check: (2 + 3i)² = 4 + 12i − 9 = −5 + 12i.`], ans: R`±(2 + 3i)` } },
      { check: { q: R`Find the square roots of 2i.`, ans: R`±(1 + i), since (1 + i)² = 2i.` } },
      R`The two square roots are always negatives of each other, so in the Argand plane they lie opposite each other through O. The sign rule (xy has the sign of b) is the step most often forgotten: without it you would get four candidates, ±x ± iy, and only two of them actually square to a + ib.`,
      { ex: { q: R`Find the square roots of 3 − 4i.`,
        steps: [R`|z| = 5. \(x^2 = \dfrac{5 + 3}{2} = 4\) and \(y^2 = \dfrac{5 - 3}{2} = 1\).`, R`b = −4 < 0, so x and y have opposite signs: \(x + iy = \pm(2 - i)\).`, R`Check: \((2 - i)^2 = 4 - 4i + i^2 = 3 - 4i\).`], ans: R`±(2 − i)` } }
    ] },

    { h: R`The Argand plane`, t: [2], blocks: [
      R`The complex number z = x + iy corresponds to the point P(x, y) in a plane, the <b>Argand plane</b> (or complex plane): the x-axis is the real axis and the y-axis is the imaginary axis. The distance OP is the modulus |z|, and the angle of OP with the positive real axis is the argument θ.`,
      { fig: figArgand, cap: R`z = 3 + 2i and its conjugate z̄ = 3 − 2i, the mirror image in the real axis.` },
      { check: { q: R`Where does −2i lie in the Argand plane?`, ans: R`On the negative imaginary axis, at (0, −2).` } },
      R`Simple operations become simple motions in the Argand plane. The point −z is the reflection of z through the origin; \(\bar z\) is its reflection in the real axis; \(-\bar z\) is its reflection in the imaginary axis; and iz is z turned through 90° anticlockwise. Keeping these pictures in mind makes many questions about conjugates and arguments almost visual.`
    ] },

    { h: R`Geometric interpretation of operations`, t: [2], blocks: [
      { points: [
        R`<b>Addition</b> follows the parallelogram law: z₁ + z₂ is the fourth vertex of the parallelogram with sides 0→z₁ and 0→z₂ (like vector addition).`,
        R`\(|z_1 - z_2|\) is the <b>distance</b> between the points z₁ and z₂.`,
        R`<b>Multiplication</b> by z multiplies moduli and adds arguments. In particular, multiplying by i rotates a point by 90° anticlockwise about the origin; multiplying by \(e^{i\alpha}\) rotates by α.`,
        R`<b>Rotation formula:</b> if z₁, z₂, z₃ are points with angle α at z₁ from z₂ to z₃, then \(\dfrac{z_3 - z_1}{z_2 - z_1} = \dfrac{|z_3 - z_1|}{|z_2 - z_1|} e^{i\alpha}\).`
      ] },
      { fig: figRotate, cap: R`Multiplication by i rotates z through 90° about the origin without changing |z|.` },
      R`<b>Loci:</b> |z − z₀| = r is a circle with centre z₀ and radius r; |z − a| = |z − b| is the perpendicular bisector of the segment joining a and b; |z − a| + |z − b| = 2k (2k > |a − b|) is an ellipse; arg(z − z₀) = θ is a ray from z₀.`,
      { ex: { q: R`Describe the locus of z with |z − 2 − 3i| = 4.`,
        steps: [R`|z − (2 + 3i)| = 4 means distance from (2, 3) is 4.`], ans: R`Circle with centre (2, 3) and radius 4` } },
      { fig: figLocus, cap: R`|z − z₀| = r says "the distance from z to z₀ is r": a circle with centre z₀ = 2 + 3i and radius 4. Similarly |z − z₀| < r is the inside of the circle.` },
      { check: { q: R`What is the locus of |z − 1| = |z + 1|?`, ans: R`The perpendicular bisector of the segment from −1 to 1: the imaginary axis (Re z = 0).` } },
      R`The rotation formula turns geometry into algebra. For example, z₁, z₂, z₃ form an equilateral triangle exactly when \(z_3 - z_1 = (z_2 - z_1)e^{\pm i\pi/3}\): one side, turned through 60° about a vertex, becomes the next side. Similarly, the angle at z₁ is a right angle when \(\dfrac{z_3 - z_1}{z_2 - z_1}\) is purely imaginary.`
    ] },

    { h: R`Modulus and its properties`, t: [3], blocks: [
      R`The <b>modulus</b> of z = a + ib is \(|z| = \sqrt{a^2 + b^2}\), its distance from the origin.`,
      { points: [R`\(|z| \ge 0\), and |z| = 0 ⟺ z = 0; \(|z| = |\bar z| = |-z|\).`, R`\(|z_1 z_2| = |z_1||z_2|\); \(|z_1/z_2| = |z_1|/|z_2|\); \(|z^n| = |z|^n\).`, R`\(|z_1 + z_2|^2 = |z_1|^2 + |z_2|^2 + 2\,\text{Re}(z_1\bar z_2)\).`, R`\(|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)\) (parallelogram law).`] },
      { ex: { q: R`Find \(\left|\dfrac{(3 + 4i)(1 - i)}{(1 + i\sqrt3)}\right|\).`,
        steps: [R`|3 + 4i| = 5, |1 − i| = √2, |1 + i√3| = 2.`, R`Modulus = 5√2/2.`], ans: R`\(\dfrac{5\sqrt2}{2}\)` } },
      { check: { q: R`Find |(1 + i)⁶|.`, ans: R`(√2)⁶ = 8.` } },
      { derive: R`Why \(|z_1z_2| = |z_1||z_2|\)`, steps: [R`Use \(|w|^2 = w\bar w\) with \(w = z_1z_2\): \(|z_1z_2|^2 = z_1z_2\,\overline{z_1z_2} = z_1z_2\,\bar z_1\bar z_2\).`, R`Regroup: \(= (z_1\bar z_1)(z_2\bar z_2) = |z_1|^2|z_2|^2\).`, R`Both sides are non-negative, so taking square roots gives \(|z_1z_2| = |z_1||z_2|\). Dividing, \(|z_1/z_2| = |z_1|/|z_2|\); repeating, \(|z^n| = |z|^n\).`], open: false },
      { derive: R`Expanding \(|z_1 + z_2|^2\)`, steps: [R`\(|z_1 + z_2|^2 = (z_1 + z_2)(\bar z_1 + \bar z_2) = z_1\bar z_1 + z_2\bar z_2 + z_1\bar z_2 + \bar z_1z_2\).`, R`The last two terms are conjugates of each other, so their sum is \(2\,\text{Re}(z_1\bar z_2)\).`, R`Hence \(|z_1 + z_2|^2 = |z_1|^2 + |z_2|^2 + 2\,\text{Re}(z_1\bar z_2)\). Replacing \(z_2\) by \(-z_2\) and adding the two results gives the parallelogram law.`], open: false },
      { ex: { q: R`If \(|z_1| = 3\), \(|z_2| = 4\) and \(|z_1 + z_2| = 5\), find \(|z_1 - z_2|\).`,
        steps: [R`Parallelogram law: \(|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2) = 2(9 + 16) = 50\).`, R`So \(|z_1 - z_2|^2 = 50 - 25 = 25\). (Here \(\text{Re}(z_1\bar z_2) = 0\): the two vectors are perpendicular, and the parallelogram is a rectangle with equal diagonals.)`], ans: R`5` } }
    ] },

    { h: R`Triangle inequality`, t: [3], blocks: [
      R`For any complex numbers: \[|z_1 + z_2| \le |z_1| + |z_2|, \qquad |z_1 - z_2| \ge \big||z_1| - |z_2|\big|.\] Geometrically, one side of a triangle is not longer than the sum of the other two. Equality in the first holds when z₁ and z₂ have the same argument (they lie on the same ray from O).`,
      { ex: { q: R`If |z| = 2, find the greatest and least values of |z + 3 − 4i|.`,
        steps: [R`|z + (3 − 4i)| ≤ |z| + 5 = 7.`, R`|z + (3 − 4i)| ≥ |5 − 2| = 3.`], ans: R`greatest 7, least 3` } },
      { check: { q: R`If |z − 1| ≤ 2, what is the largest possible |z|?`, ans: R`|z| ≤ |z − 1| + 1 ≤ 3.` } },
      { fig: D.plot({ w: 300, h: 240, x: [-0.6, 5.4], y: [-0.6, 0], eq: true, xlabel: 'Re', ylabel: 'Im', mathLabels: false, xticks: [], yticks: [],
          segs: [{ x1: 0, y1: 0, x2: 3, y2: 1, color: 'b', w: 2.2, arrow: true }, { x1: 3, y1: 1, x2: 4, y2: 3, color: 'o', w: 2.2, arrow: true }, { x1: 0, y1: 0, x2: 4, y2: 3, color: 'g', w: 2.6, arrow: true }],
          pts: [{ x: 3, y: 1, color: 'b', label: 'z₁', pos: 'se', math: false }, { x: 4, y: 3, color: 'g', label: 'z₁ + z₂', pos: 'ne', math: false }],
          texts: [{ x: 1.9, y: 0.3, s: '|z₁|', color: 'b', size: 13 }, { x: 3.75, y: 1.75, s: '|z₂|', color: 'o', size: 13, anchor: 'start' }, { x: 1.7, y: 1.75, s: '|z₁ + z₂|', color: 'g', size: 13, anchor: 'end' }],
          label: 'Triangle inequality' }), cap: R`Go from O to z₁, then add z₂. The direct route O → z₁ + z₂ is a side of a triangle whose other two sides are |z₁| and |z₂|, so it cannot be longer than their sum.` },
      { derive: R`Proof of \(|z_1 + z_2| \le |z_1| + |z_2|\)`, steps: [R`From the expansion in the previous section, \(|z_1 + z_2|^2 = |z_1|^2 + |z_2|^2 + 2\,\text{Re}(z_1\bar z_2)\).`, R`The real part of any number is at most its modulus, so \(\text{Re}(z_1\bar z_2) \le |z_1\bar z_2| = |z_1||z_2|\).`, R`Hence \(|z_1 + z_2|^2 \le (|z_1| + |z_2|)^2\); take square roots. Equality needs \(z_1\bar z_2\) to be real and non-negative, which means z₁ and z₂ point the same way.`], open: false },
      { ex: { q: R`Find the least value of \(|z - 1| + |z - 3i|\) and say where it occurs.`,
        steps: [R`By the triangle inequality, \(|z - 1| + |3i - z| \ge |(z - 1) + (3i - z)| = |3i - 1| = \sqrt{10}\).`, R`Geometrically, the sum of distances from z to the points 1 and 3i is least when z lies on the segment joining them.`], ans: R`\(\sqrt{10}\), for every z on the segment from 1 to 3i` } }
    ] },

    { h: R`Argument and principal argument`, t: [3], blocks: [
      R`The <b>argument</b> (amplitude) of z ≠ 0 is the angle θ that OP makes with the positive real axis, measured anticlockwise; it is defined up to multiples of 2π. The <b>principal argument</b> Arg z is the value in \((-\pi, \pi]\). With α = tan⁻¹|b/a| (acute):`,
      { table: { head: [R`Quadrant of z = a + ib`, R`Principal argument`], rows: [[R`I (a > 0, b > 0)`, R`α`], [R`II (a < 0, b > 0)`, R`π − α`], [R`III (a < 0, b < 0)`, R`−(π − α)`], [R`IV (a > 0, b < 0)`, R`−α`]] } },
      { points: [R`\(\arg(z_1 z_2) = \arg z_1 + \arg z_2\), \(\arg(z_1/z_2) = \arg z_1 - \arg z_2\), \(\arg z^n = n\arg z\) (up to multiples of 2π).`, R`\(\arg \bar z = -\arg z\). Real positive numbers have argument 0, negative reals π.`] },
      { ex: { q: R`Find the principal argument of \(-1 + i\sqrt3\).`,
        steps: [R`α = tan⁻¹√3 = π/3. Second quadrant: π − π/3.`], ans: R`\(2\pi/3\)` } },
      { check: { q: R`What is Arg(−1 − i)?`, ans: R`−3π/4.` } },
      { fig: D.row((function () {
          function one(px, py, t, y0, lab) {
            var r = 0.55;
            return D.plot({ w: 180, h: 180, x: [-2.2, 1.6], y: [y0, 0], eq: true, xlabel: 'Re', ylabel: 'Im', mathLabels: false, xticks: [], yticks: [],
              segs: [{ x1: 0, y1: 0, x2: px, y2: py, color: 'b', w: 2.2, arrow: true }],
              pts: [{ x: px, y: py, color: 'b', label: 'z', pos: 'w', math: false }],
              extra: function (X, Y) {
                var rp = X(r) - X(0);
                return [D.path('M' + X(r) + ',' + Y(0) + ' A' + rp + ',' + rp + ' 0 0 ' + (t > 0 ? 0 : 1) + ' ' + X(r * Math.cos(t)) + ',' + Y(r * Math.sin(t)), { color: 'g', w: 1.8 }),
                  D.text(X(1.0 * Math.cos(t / 3)), Y(1.0 * Math.sin(t / 3)), lab, { color: 'g', size: 12 })];
              },
              label: 'Principal argument' });
          }
          return [[one(-1, Math.sqrt(3), 2 * Math.PI / 3, -1.0, '2π/3'), R`z = −1 + i√3: Arg z = 2π/3`], [one(-1, -1, -3 * Math.PI / 4, -1.8, '−3π/4'), R`z = −1 − i: Arg z = −3π/4`]];
        })()), cap: R`The principal argument is measured from the positive real axis: anticlockwise (positive) for points above the axis, clockwise (negative) for points below it, so that it always lies in (−π, π].` },
      R`A common slip is to take \(\tan^{-1}(b/a)\) straight from the calculator. For −1 − i this gives \(\tan^{-1}1 = \pi/4\), which points into the first quadrant, while the number is in the third. Always locate the point first, then use the table.`,
      R`The rule \(\arg(z_1z_2) = \arg z_1 + \arg z_2\) holds for principal values only up to a multiple of 2π. For \(z_1 = z_2 = -1 + i\) (each with Arg 3π/4), the sum is 3π/2, but \(z_1z_2 = (-1 + i)^2 = -2i\) has Arg −π/2: subtract 2π to bring the answer back into (−π, π].`,
      { ex: { q: R`Find the principal argument of \(\dfrac{1 + i\sqrt3}{1 - i}\).`,
        steps: [R`Arg(1 + i√3) = π/3 (first quadrant, tan⁻¹√3) and Arg(1 − i) = −π/4 (fourth quadrant).`, R`Arg of the quotient = π/3 − (−π/4) = 7π/12, which already lies in (−π, π].`], ans: R`\(7\pi/12\)` } }
    ] },

    { h: R`Polar representation`, t: [4], blocks: [
      R`With r = |z| and θ = arg z: \[z = r(\cos\theta + i\sin\theta) = re^{i\theta}\] (Euler's formula \(e^{i\theta} = \cos\theta + i\sin\theta\)). This form makes multiplication and powers easy: \(z_1z_2 = r_1r_2e^{i(\theta_1 + \theta_2)}\).`,
      { derive: R`De Moivre's theorem`, steps: [R`\((\cos\theta + i\sin\theta)^n = (e^{i\theta})^n = e^{in\theta} = \cos n\theta + i\sin n\theta\) for every integer n.`, R`So \(z^n = r^n(\cos n\theta + i\sin n\theta)\).`] },
      { ex: { q: R`Write 1 + i in polar form and find (1 + i)⁸.`,
        steps: [R`r = √2, θ = π/4: \(1 + i = \sqrt2\,e^{i\pi/4}\).`, R`\((1 + i)^8 = (\sqrt2)^8 e^{i2\pi} = 16\).`], ans: R`\(\sqrt2(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4})\); 16` } },
      { ex: { q: R`Find the modulus and argument of (1 + i)(√3 + i).`,
        steps: [R`In polar form, moduli multiply and arguments add: |1 + i| = √2, arg π/4; |√3 + i| = 2, arg π/6.`], ans: R`Modulus 2√2, argument π/4 + π/6 = 5π/12` } },
      { ex: { q: R`Find the smallest positive integer n for which \(\left(\dfrac{1 + i}{1 - i}\right)^n = 1\).`,
        steps: [R`\(\dfrac{1 + i}{1 - i} = \dfrac{(1 + i)^2}{2} = \dfrac{2i}{2} = i\).`, R`\(i^n = 1\) first when n = 4.`], ans: R`n = 4` } },
      R`<b>De Moivre's theorem</b> follows: \((\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta\), because raising to the power n multiplies the argument by n. It turns powers of complex numbers into simple rotations, as in the calculation of (1 + i)⁸ above.`,
      R`Euler's formula \(e^{i\theta} = \cos\theta + i\sin\theta\) gives the compact <b>exponential form</b> \(z = re^{i\theta}\). Multiplying by i (that is, by \(e^{i\pi/2}\)) rotates any point through 90° anticlockwise about the origin without changing its distance from O.`,
      { check: { q: R`Write −4 in polar form.`, ans: R`4(cos π + i sin π) = 4e^{iπ}.` } },
      { fig: D.plot({ w: 280, h: 280, x: [-0.8, 3.0], y: [-0.6, 0], eq: true, xlabel: 'Re', ylabel: 'Im', mathLabels: false, xticks: [1, 2], yticks: [1, 2],
          segs: [{ x1: 0, y1: 0, x2: 1, y2: 1, color: 'b', w: 2.2, arrow: true }, { x1: 0, y1: 0, x2: Math.sqrt(3), y2: 1, color: 'o', w: 2.2, arrow: true }, { x1: 0, y1: 0, x2: Math.sqrt(3) - 1, y2: Math.sqrt(3) + 1, color: 'g', w: 2.6, arrow: true }],
          pts: [{ x: 1, y: 1, color: 'b', label: 'z₁', pos: 'nw', math: false }, { x: Math.sqrt(3), y: 1, color: 'o', label: 'z₂ = √3 + i', pos: 'e', math: false }, { x: Math.sqrt(3) - 1, y: Math.sqrt(3) + 1, color: 'g', label: 'z₁z₂', pos: 'e', math: false }],
          extra: function (X, Y) {
            function arc(r, a, b) { var rp = X(r) - X(0); return D.path('M' + X(r * Math.cos(a)) + ',' + Y(r * Math.sin(a)) + ' A' + rp + ',' + rp + ' 0 0 0 ' + X(r * Math.cos(b)) + ',' + Y(r * Math.sin(b)), { color: 'o', w: 1.7 }); }
            var d = Math.PI / 180;
            return [arc(0.5, 0, 30 * d), D.text(X(0.72 * Math.cos(15 * d)), Y(0.72 * Math.sin(15 * d)), '30°', { color: 'o', size: 11 }),
              D.line(X(1), Y(1), X(1.34), Y(1.34), { color: 'b', w: 1.2, dash: '4 3' }), arc(1.8, 45 * d, 75 * d), D.text(X(2.02 * Math.cos(60 * d)), Y(2.02 * Math.sin(60 * d)), '30°', { color: 'o', size: 11 })];
          },
          label: 'Multiplication in polar form' }), cap: R`z₂ = √3 + i has modulus 2 and argument 30°. Multiplying z₁ = 1 + i by z₂ turns it through 30° (from 45° to 75°) and doubles its length (from √2 to 2√2).` },
      R`To go back from polar to Cartesian form, just evaluate the cosine and sine: \(2\left(\cos\frac{5\pi}{6} + i\sin\frac{5\pi}{6}\right) = 2\left(-\frac{\sqrt3}{2} + \frac{i}{2}\right) = -\sqrt3 + i\). Polar form is best for multiplying, dividing and taking powers; Cartesian form is best for adding and subtracting.`,
      { ex: { q: R`Evaluate \((\sqrt3 + i)^6\).`,
        steps: [R`\(\sqrt3 + i\) has r = 2 and θ = π/6, so \(\sqrt3 + i = 2e^{i\pi/6}\).`, R`By De Moivre, \((\sqrt3 + i)^6 = 2^6 e^{i\pi} = 64(\cos\pi + i\sin\pi) = -64\).`], ans: R`−64` } }
    ] },

    { h: R`Cube roots of unity`, t: [5], blocks: [
      R`The equation z³ = 1, i.e. (z − 1)(z² + z + 1) = 0, has three roots: \[1, \quad \omega = \frac{-1 + i\sqrt3}{2} = e^{2\pi i/3}, \quad \omega^2 = \frac{-1 - i\sqrt3}{2} = e^{4\pi i/3}.\]`,
      { fig: figOmega, cap: R`The cube roots of unity lie on the unit circle at the vertices of an equilateral triangle.` },
      { points: [R`\(\omega^3 = 1\) and \(1 + \omega + \omega^2 = 0\).`, R`\(\bar\omega = \omega^2\), \(\omega^{-1} = \omega^2\), \(|\omega| = 1\).`, R`\(\omega^n\) = 1, ω or ω² as n ≡ 0, 1, 2 (mod 3).`, R`Factorisations: \(a^3 - b^3 = (a - b)(a - \omega b)(a - \omega^2 b)\); \(a^2 + b^2 + c^2 - ab - bc - ca = (a + b\omega + c\omega^2)(a + b\omega^2 + c\omega)\).`] },
      { ex: { q: R`Evaluate \((1 + \omega - \omega^2)^3\).`,
        steps: [R`1 + ω = −ω², so 1 + ω − ω² = −2ω².`, R`\((-2\omega^2)^3 = -8\omega^6 = -8\).`], ans: R`−8` } },
      { check: { q: R`Find \(\omega^{100} + \omega^{200} + 1\).`, ans: R`ω¹⁰⁰ = ω, ω²⁰⁰ = ω²: sum = 1 + ω + ω² = 0.` } },
      { derive: R`Why \(1 + \omega + \omega^2 = 0\)`, steps: [R`ω is a root of \(z^3 - 1 = (z - 1)(z^2 + z + 1) = 0\) other than 1, so \(z - 1 \ne 0\) and ω must satisfy \(\omega^2 + \omega + 1 = 0\).`, R`ω² is a cube root of unity too, since \((\omega^2)^3 = (\omega^3)^2 = 1\), and it is not 1; so the three roots are 1, ω and ω².`, R`Their sum is 0, which also matches the picture: three unit vectors at 120° to each other cancel.`], open: false },
      R`The same idea gives the <b>n-th roots of unity</b>: the solutions of \(z^n = 1\) are \(e^{2\pi ik/n}\) for k = 0, 1, …, n − 1. They sit at the corners of a regular n-gon inscribed in the unit circle, and their sum is 0 for every n ≥ 2.`,
      { ex: { q: R`Show that \((1 - \omega + \omega^2)(1 + \omega - \omega^2) = 4\).`,
        steps: [R`Since \(1 + \omega^2 = -\omega\), the first factor is \(-\omega - \omega = -2\omega\).`, R`Since \(1 + \omega = -\omega^2\), the second factor is \(-\omega^2 - \omega^2 = -2\omega^2\).`, R`Product: \((-2\omega)(-2\omega^2) = 4\omega^3 = 4\).`], ans: R`4` } }
    ] },

    { h: R`Quadratic equations in the real and complex systems`, t: [6], blocks: [
      R`A <b>quadratic equation</b> is \(ax^2 + bx + c = 0\) with a ≠ 0. Completing the square gives the quadratic formula:`,
      { derive: R`The quadratic formula`, open: true, steps: [R`\(x^2 + \frac{b}{a}x = -\frac{c}{a} \Rightarrow \left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}\)`, R`\[x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\]`, R`If \(D = b^2 - 4ac < 0\) the roots are complex: \(x = \dfrac{-b \pm i\sqrt{4ac - b^2}}{2a}\).`] },
      R`If a, b, c are real, complex roots occur in <b>conjugate pairs</b>. If a, b, c are rational and one root is \(p + \sqrt q\) (q not a perfect square), the other is \(p - \sqrt q\).`,
      { ex: { q: R`Solve \(x^2 + x + 1 = 0\).`,
        steps: [R`D = 1 − 4 = −3. \(x = \dfrac{-1 \pm i\sqrt3}{2}\).`], ans: R`ω and ω² (the non-real cube roots of unity)` } },
      { check: { q: R`Solve x² − 4x + 13 = 0.`, ans: R`x = (4 ± √(−36))/2 = 2 ± 3i.` } },
      R`The quadratic formula is pure algebra, so it works just as well when a, b, c are complex numbers; you then need the square root of a complex discriminant, found by the method of the earlier section. With non-real coefficients, the roots need <b>not</b> be conjugates of each other.`,
      { ex: { q: R`Solve \(x^2 + (1 - 2i)x - 2i = 0\).`,
        steps: [R`\(D = (1 - 2i)^2 + 8i = 1 - 4i - 4 + 8i = -3 + 4i\), and \(\sqrt D = \pm(1 + 2i)\) since \((1 + 2i)^2 = -3 + 4i\).`, R`\(x = \dfrac{-(1 - 2i) \pm (1 + 2i)}{2}\), which gives \(x = 2i\) or \(x = -1\).`, R`Check by factorising: \((x + 1)(x - 2i) = x^2 + (1 - 2i)x - 2i\).`], ans: R`x = −1 or x = 2i` } }
    ] },

    { h: R`The fundamental theorem of algebra`, t: [6], blocks: [
      R`<b>Every polynomial equation of degree n ≥ 1 with complex coefficients has at least one complex root.</b> It follows that it has exactly n roots, counting multiplicity: a polynomial of degree n factors as \(a(x - \alpha_1)(x - \alpha_2)\cdots(x - \alpha_n)\). A quadratic equation therefore has exactly two roots (equal, real or complex), and a quadratic cannot have three distinct roots unless it is identically zero.`,
      { tip: R`If \(ax^2 + bx + c = 0\) is satisfied by three distinct values of x, then a = b = c = 0 (it is an identity).` },
      R`If the coefficients are <b>real</b>, non-real roots always come in conjugate pairs a ± ib, because taking the conjugate of the whole equation leaves it unchanged. So a real cubic always has at least one real root, and a real quadratic with one root 2 + i must have 2 − i as the other.`,
      { ex: { q: R`If 2 + i is a root of x² + px + q = 0 with p, q real, find p and q.`,
        steps: [R`The other root is 2 − i. Sum = 4 = −p; product = (2 + i)(2 − i) = 5 = q.`], ans: R`p = −4, q = 5` } },
      { check: { q: R`How many roots does a polynomial equation of degree 5 have?`, ans: R`Exactly five (counting multiplicity) in the complex numbers.` } },
      { ex: { q: R`Find the quadratic equation with real coefficients that has 3 − 2i as one root.`,
        steps: [R`Real coefficients force the conjugate 3 + 2i to be the other root.`, R`Sum = 6 and product = (3 − 2i)(3 + 2i) = 9 + 4 = 13.`, R`So the equation is \(x^2 - 6x + 13 = 0\). Check with the formula: \(x = \dfrac{6 \pm \sqrt{36 - 52}}{2} = 3 \pm 2i\).`], ans: R`\(x^2 - 6x + 13 = 0\)` } }
    ] },

    { h: R`Sum and product of roots`, t: [7], blocks: [
      R`If α, β are the roots of \(ax^2 + bx + c = 0\), then \(ax^2 + bx + c = a(x - \alpha)(x - \beta)\); comparing coefficients: \[\alpha + \beta = -\frac{b}{a}, \qquad \alpha\beta = \frac{c}{a}.\]`,
      R`For a cubic \(ax^3 + bx^2 + cx + d = 0\) with roots α, β, γ: \(\sum\alpha = -b/a\), \(\sum\alpha\beta = c/a\), \(\alpha\beta\gamma = -d/a\).`,
      { ex: { q: R`If one root of x² − 7x + k = 0 is twice the other, find k.`,
        steps: [R`Roots α and 2α: 3α = 7 ⟹ α = 7/3.`, R`k = 2α² = 2 × 49/9 = 98/9.`], ans: R`k = 98/9` } },
      R`These relations let you answer questions about the roots without ever finding them, which is especially useful when the roots are messy surds or complex numbers.`,
      { check: { q: R`Find the sum and product of the roots of 3x² − 5x + 2 = 0.`, ans: R`Sum 5/3, product 2/3.` } },
      { derive: R`Sum and product straight from the formula`, steps: [R`Take \(\alpha = \dfrac{-b + \sqrt D}{2a}\) and \(\beta = \dfrac{-b - \sqrt D}{2a}\).`, R`Adding, the square roots cancel: \(\alpha + \beta = \dfrac{-2b}{2a} = -\dfrac ba\).`, R`Multiplying, \(\alpha\beta = \dfrac{b^2 - D}{4a^2} = \dfrac{b^2 - (b^2 - 4ac)}{4a^2} = \dfrac{c}{a}\). This works whether the roots are real or complex.`], open: false },
      { ex: { q: R`Find k if the roots of \(x^2 - 5x + k = 0\) differ by 1.`,
        steps: [R`\((\alpha - \beta)^2 = (\alpha + \beta)^2 - 4\alpha\beta = 25 - 4k\).`, R`Set this equal to 1: 25 − 4k = 1, so k = 6. Check: the roots of x² − 5x + 6 = 0 are 2 and 3.`], ans: R`k = 6` } }
    ] },

    { h: R`Symmetric functions of roots`, t: [7], blocks: [
      R`Expressions in α and β that do not change when α and β are swapped can be written using α + β and αβ:`,
      { points: [R`\(\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta\)`, R`\((\alpha - \beta)^2 = (\alpha + \beta)^2 - 4\alpha\beta\), so \(|\alpha - \beta| = \dfrac{\sqrt D}{|a|}\)`, R`\(\alpha^3 + \beta^3 = (\alpha + \beta)^3 - 3\alpha\beta(\alpha + \beta)\)`, R`\(\dfrac1\alpha + \dfrac1\beta = \dfrac{\alpha + \beta}{\alpha\beta}\)`] },
      { ex: { q: R`If α, β are the roots of 2x² − 3x + 5 = 0, find α² + β².`,
        steps: [R`α + β = 3/2, αβ = 5/2.`, R`α² + β² = 9/4 − 5 = −11/4 (negative, because the roots are complex).`], ans: R`−11/4` } },
      { adv: R`<b>Newton's sums:</b> if Sₙ = αⁿ + βⁿ for roots of ax² + bx + c = 0, then \(aS_{n+2} + bS_{n+1} + cS_n = 0\). This is a quick way to find high powers.` },
      { check: { q: R`For roots of x² − 5x + 6 = 0, find α³ + β³.`, ans: R`125 − 3 × 6 × 5 = 35 (indeed 8 + 27).` } },
      R`Every identity in the list comes from expanding a power of α + β and removing the unwanted terms. For example \((\alpha + \beta)^2 = \alpha^2 + 2\alpha\beta + \beta^2\), so subtracting 2αβ leaves \(\alpha^2 + \beta^2\); and \((\alpha + \beta)^3 = \alpha^3 + \beta^3 + 3\alpha\beta(\alpha + \beta)\) gives the cube formula. A deep theorem says every symmetric polynomial in α and β can be written in terms of α + β and αβ, so this method never fails.`,
      { ex: { q: R`If α, β are the roots of \(x^2 - 3x + 1 = 0\), find \(\dfrac{1}{\alpha^2} + \dfrac{1}{\beta^2}\).`,
        steps: [R`α + β = 3 and αβ = 1, so α² + β² = 9 − 2 = 7.`, R`\(\dfrac{1}{\alpha^2} + \dfrac{1}{\beta^2} = \dfrac{\alpha^2 + \beta^2}{(\alpha\beta)^2} = \dfrac{7}{1}\).`], ans: R`7` } }
    ] },

    { h: R`The discriminant and the nature of roots`, t: [8], blocks: [
      R`For real coefficients, the <b>discriminant</b> \(D = b^2 - 4ac\) decides the nature of the roots:`,
      { table: { head: [R`D`, R`Roots`, R`Graph of y = ax² + bx + c`], rows: [[R`D > 0`, R`real and distinct (rational if D is a perfect square and a, b, c rational)`, R`cuts the x-axis twice`], [R`D = 0`, R`real and equal, x = −b/2a`, R`touches the x-axis`], [R`D < 0`, R`complex conjugate pair`, R`does not meet the x-axis`]] } },
      { fig: figNature, cap: R`For a > 0 the parabola opens upward; D decides how many times it meets the x-axis.` },
      R`For a > 0, the expression \(ax^2 + bx + c\) has minimum value \(-\dfrac{D}{4a}\) at \(x = -\dfrac{b}{2a}\); it is positive for all real x if a > 0 and D < 0.`,
      { ex: { q: R`Find k so that kx² + 4x + 1 = 0 has equal roots.`,
        steps: [R`D = 16 − 4k = 0.`], ans: R`k = 4` } },
      { ex: { q: R`Find the minimum value of x² − 4x + 7.`,
        steps: [R`D = 16 − 28 = −12; minimum = −D/4a = 12/4 = 3 at x = 2.`], ans: R`3` } },
      R`<b>Sign of a quadratic expression.</b> For a > 0, ax² + bx + c is positive for all x when D < 0 (the parabola stays above the axis), and when D > 0 it is negative only between the roots. For a < 0 everything is reversed. Many inequality questions reduce to this picture.`,
      { fig: figLocate, cap: R`For both roots of f(x) = ax² + bx + c (a > 0) to exceed k, three things are needed: real roots (D ≥ 0), f(k) > 0 (k lies outside the roots), and the vertex −b/2a lying to the right of k.` },
      { ex: { q: R`Find the values of k for which both roots of x² − 2kx + k² − 1 = 0 lie between −2 and 4.`,
        steps: [R`The roots are k ± 1 (since x² − 2kx + k² = 1).`, R`Need −2 < k − 1 and k + 1 < 4.`], ans: R`−1 < k < 3` } },
      { check: { q: R`For which values of m is x² + mx + 9 > 0 for all real x?`, ans: R`D = m² − 36 < 0 ⟹ −6 < m < 6.` } },
      R`To show that an equation always has real roots, write D as a sum of squares. When the coefficients are rational, the roots are rational exactly when D is a perfect square; this is how to decide whether a quadratic factorises over the integers.`,
      { ex: { q: R`Show that the roots of \((x - a)(x - b) = k^2\) are real for all real a, b and k.`,
        steps: [R`Expand: \(x^2 - (a + b)x + ab - k^2 = 0\).`, R`\(D = (a + b)^2 - 4(ab - k^2) = (a - b)^2 + 4k^2\), a sum of squares, so D ≥ 0.`], ans: R`D = (a − b)² + 4k² ≥ 0, so the roots are always real` } }
    ] },

    { h: R`Forming a quadratic equation with given roots`, t: [9], blocks: [
      R`The quadratic equation whose roots are α and β is \[x^2 - (\alpha + \beta)x + \alpha\beta = 0.\] To find an equation whose roots are a function of the roots of a given equation (like 1/α, α², α + 1), express the new sum and product using α + β and αβ, or substitute directly (for roots 1/α, replace x by 1/x; for roots α + k, replace x by x − k).`,
      { ex: { q: R`Form the quadratic equation with roots \(2 + \sqrt3\) and \(2 - \sqrt3\).`,
        steps: [R`Sum = 4, product = 4 − 3 = 1.`], ans: R`\(x^2 - 4x + 1 = 0\)` } },
      { ex: { q: R`If α, β are the roots of x² − 3x + 1 = 0, form the equation with roots α², β².`,
        steps: [R`α + β = 3, αβ = 1. Sum α² + β² = 9 − 2 = 7; product (αβ)² = 1.`], ans: R`\(x^2 - 7x + 1 = 0\)` } },
      { adv: R`<b>Common roots:</b> \(a_1x^2 + b_1x + c_1 = 0\) and \(a_2x^2 + b_2x + c_2 = 0\) have a common root if \((c_1a_2 - c_2a_1)^2 = (b_1c_2 - b_2c_1)(a_1b_2 - a_2b_1)\); both roots are common if \(a_1/a_2 = b_1/b_2 = c_1/c_2\).` },
      { ex: { q: R`Find a if x² + ax + 1 = 0 and x² + x + a = 0 have a common root (a ≠ 1).`,
        steps: [R`Subtract the equations: (a − 1)x + (1 − a) = 0, so the common root is x = 1.`, R`Substitute in the first: 1 + a + 1 = 0.`], ans: R`a = −2` } },
      { tip: R`For two quadratics with a common root, subtract (or eliminate x²) to find the root first, then substitute. If both roots are common, the coefficients are proportional: \(\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}\).` },
      { check: { q: R`Form the equation whose roots are 3 and −5.`, ans: R`x² + 2x − 15 = 0.` } },
      R`Two substitutions cover most transformed-root questions. To get roots that are each increased by h, replace x by x − h in the equation. To get roots multiplied by k, replace x by x/k (and clear fractions). Both work because if α satisfies f(x) = 0, then α + h satisfies f(x − h) = 0 and kα satisfies f(x/k) = 0.`,
      { ex: { q: R`Form the equation whose roots are each 1 more than the roots of \(x^2 - 5x + 6 = 0\).`,
        steps: [R`Replace x by x − 1: \((x - 1)^2 - 5(x - 1) + 6 = x^2 - 2x + 1 - 5x + 5 + 6\).`, R`This simplifies to \(x^2 - 7x + 12 = 0\). Check: the old roots are 2 and 3, the new ones 3 and 4.`], ans: R`\(x^2 - 7x + 12 = 0\)` } },
      R`For the reciprocal roots 1/α and 1/β, replacing x by 1/x and multiplying through by x² simply reverses the coefficients: the equation with roots 1/α, 1/β is \(cx^2 + bx + a = 0\) (provided c ≠ 0). For example, the roots of \(6x^2 - 5x + 1 = 0\) are 1/2 and 1/3, the reciprocals of the roots 2 and 3 of \(x^2 - 5x + 6 = 0\).`
    ] }
  ],
  summary: [
    R`i² = −1; powers of i repeat with period 4. z = a + ib; equality ⟺ real and imaginary parts equal; no ordering.`,
    R`Division: multiply by the conjugate. z z̄ = |z|²; conjugate of sum/product = sum/product of conjugates. √(a + ib) from x² − y² = a, 2xy = b.`,
    R`Argand plane: |z| distance from O, |z₁ − z₂| distance; ×i rotates 90°; |z − z₀| = r circle; |z − a| = |z − b| perpendicular bisector.`,
    R`|z₁z₂| = |z₁||z₂|; triangle inequality |z₁ + z₂| ≤ |z₁| + |z₂|. Principal argument in (−π, π]; arg(z₁z₂) = arg z₁ + arg z₂.`,
    R`Polar form z = re^{iθ}; De Moivre: (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ. Cube roots of unity 1, ω, ω²: ω³ = 1, 1 + ω + ω² = 0.`,
    R`ax² + bx + c = 0: x = (−b ± √D)/2a; α + β = −b/a, αβ = c/a; D > 0, = 0, < 0. Min of ax² + bx + c (a > 0) is −D/4a. Equation with roots α, β: x² − (α + β)x + αβ = 0.`,
    R`De Moivre: (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ; both roots > k ⟺ D ≥ 0, af(k) > 0, −b/2a > k.`
  ],
  refs: [
    { t: R`OpenStax Precalculus 2e, §3.1 Complex Numbers`, url: 'https://openstax.org/books/precalculus-2e/pages/3-1-complex-numbers' },
    { t: R`OpenStax Precalculus 2e, §8.5 Polar Form of Complex Numbers`, url: 'https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers' },
    { t: R`OpenStax College Algebra 2e, §2.5 Quadratic Equations`, url: 'https://openstax.org/books/college-algebra-2e/pages/2-5-quadratic-equations' },
    { t: R`Wikipedia: Root of unity`, url: 'https://en.wikipedia.org/wiki/Root_of_unity' },
    { t: R`Wikipedia: Vieta's formulas`, url: 'https://en.wikipedia.org/wiki/Vieta%27s_formulas' }
  ]
});
})();
