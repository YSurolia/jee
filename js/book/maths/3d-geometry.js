// Book chapter: Three-Dimensional Geometry. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- helpers ----------
function lab(x, y, t, c, size, o) { o = o || {}; return D.text(x, y, t, { size: size || 11, math: false, color: c || 'k', anchor: o.anchor, bold: o.bold }); }
function P3(x, y, z) { return [140 + 40 * y - 22 * x, 150 - 40 * z + 14 * x]; }

// ---------- figures ----------
var figOctants = D.svg(320, 230, (function () {
  var out = [], O = P3(0, 0, 0);
  [[3, 0, 0, 'X'], [-2.2, 0, 0, 'X′'], [0, 3.2, 0, 'Y'], [0, -2.6, 0, 'Y′'], [0, 0, 2.8, 'Z'], [0, 0, -1.8, 'Z′']].forEach(function (a) {
    var e = P3(a[0], a[1], a[2]); out.push(D.line(O[0], O[1], e[0], e[1], { color: 'm', w: 1.4, dash: a[3].length > 1 ? '4 3' : false }), lab(e[0] + (a[1] > 0 ? 10 : a[1] < 0 ? -10 : 0), e[1] + (a[2] > 0 ? -8 : a[2] < 0 ? 12 : 10), a[3], 'm', 11, { bold: true }));
  });
  var q = [P3(0, 0, 0), P3(0, 2, 0), P3(0, 2, 1.8), P3(0, 0, 1.8)];
  out.push(D.poly(q, { closed: true, color: 'b', fill: 'soft', w: 0.8 }), lab(P3(0, 1.2, 1.5)[0], P3(0, 1.2, 1.5)[1], 'YZ-plane', 'b', 9));
  var r = [P3(0, 0, 0), P3(2, 0, 0), P3(2, 2, 0), P3(0, 2, 0)];
  out.push(D.poly(r, { closed: true, color: 'g', fill: 'soft', w: 0.8 }), lab(P3(1.2, 1.2, 0)[0], P3(1.2, 1.2, 0)[1] + 6, 'XY-plane', 'g', 9));
  out.push(lab(250, 210, 'three planes → eight octants', 'm', 10));
  return out;
})(), 'Coordinate axes, planes and octants');

var figSkew = D.svg(340, 220, (function () {
  var out = [];
  out.push(D.poly([[30, 170], [230, 170], [310, 120], [110, 120]], { closed: true, color: 'm', fill: 'soft', w: 0.8 }));
  out.push(D.line(50, 160, 290, 128, { color: 'b', w: 2.4 }), lab(296, 124, 'L₁', 'b', 12, { bold: true, anchor: 'start' }));
  out.push(D.line(120, 20, 220, 100, { color: 'o', w: 2.4 }), lab(124, 16, 'L₂', 'o', 12, { bold: true, anchor: 'start' }));
  out.push(D.line(200, 84, 200, 140, { color: 'g', w: 2, dash: '5 4' }), D.dot(200, 84, { color: 'g' }), D.dot(200, 140, { color: 'g' }), lab(192, 104, 'shortest distance', 'g', 10, { anchor: 'end' }), lab(192, 118, '(perpendicular to both)', 'g', 9, { anchor: 'end' }));
  out.push(lab(170, 200, 'skew lines: not parallel and do not meet', 'm', 10));
  return out;
})(), 'Skew lines and their shortest distance');

var figPlane = D.svg(320, 210, (function () {
  var out = [];
  out.push(D.poly([[30, 160], [220, 160], [300, 100], [110, 100]], { closed: true, color: 'b', fill: 'soft', w: 1.4 }));
  out.push(D.arrow(165, 130, 165, 30, { color: 'r', w: 2.2 }), lab(172, 34, 'normal n = (a, b, c)', 'r', 10, { anchor: 'start' }));
  out.push(D.dot(165, 130, { color: 'k' }), lab(150, 146, 'A (on plane)', 'k', 9), D.dot(235, 120, { color: 'k' }), D.line(165, 130, 235, 120, { color: 'g', w: 1.6 }), lab(250, 116, 'P', 'k', 10));
  out.push(lab(160, 196, '(r − a) · n = 0  ⟺  ax + by + cz + d = 0', 'm', 10));
  return out;
})(), 'Plane through a point perpendicular to a normal');

var figBox = D.svg(320, 220, (function () {
  var o = [70, 170], ax = [150, 0], ay = [60, -40], az = [0, -90], out = [];
  function pt(i, j, k) { return [o[0] + i * ax[0] + j * ay[0] + k * az[0], o[1] + i * ax[1] + j * ay[1] + k * az[1]]; }
  var E = [[[0,0,0],[1,0,0]],[[0,0,0],[0,1,0]],[[0,0,0],[0,0,1]],[[1,0,0],[1,1,0]],[[1,0,0],[1,0,1]],[[0,1,0],[1,1,0]],[[0,1,0],[0,1,1]],[[0,0,1],[1,0,1]],[[0,0,1],[0,1,1]],[[1,1,0],[1,1,1]],[[1,0,1],[1,1,1]],[[0,1,1],[1,1,1]]];
  E.forEach(function (e) { var a = pt.apply(null, e[0]), b = pt.apply(null, e[1]); out.push(D.line(a[0], a[1], b[0], b[1], { color: 'm', w: 1, dash: '4 3' })); });
  var Pp = pt(0, 0, 0), Q = pt(1, 1, 1), M = pt(1, 1, 0);
  out.push(D.line(Pp[0], Pp[1], M[0], M[1], { color: 'o', w: 2 }), D.line(M[0], M[1], Q[0], Q[1], { color: 'g', w: 2 }), D.line(Pp[0], Pp[1], Q[0], Q[1], { color: 'b', w: 2.4 }));
  out.push(D.dot(Pp[0], Pp[1], { color: 'b' }), D.dot(Q[0], Q[1], { color: 'b' }), lab(Pp[0] - 10, Pp[1] + 12, 'P', 'b', 13, { bold: true }), lab(Q[0] + 10, Q[1] - 4, 'Q', 'b', 13, { bold: true }));
  var A = pt(0.5, 0, 0), B = pt(1, 0.5, 0), C = pt(1, 1, 0.5);
  out.push(lab(A[0], A[1] + 14, 'x₂ − x₁', 'm', 10), lab(B[0] + 26, B[1] + 6, 'y₂ − y₁', 'm', 10), lab(C[0] + 30, C[1], 'z₂ − z₁', 'g', 10));
  return out;
})(), 'Distance in space as the diagonal of a cuboid');

var figFoot = D.svg(320, 220, [
  D.poly([[20, 170], [230, 170], [300, 110], [90, 110]], { closed: true, color: 'b', fill: 'soft', w: 1.2 }),
  D.dot(180, 40, { color: 'r' }), D.line(180, 40, 180, 140, { color: 'r', w: 1.8 }), D.dot(180, 140, { color: 'k' }), D.line(180, 140, 180, 200, { color: 'r', w: 1.4, dash: '4 3' }), D.dot(180, 200, { color: 'o' }),
  lab(192, 40, 'P(x₁, y₁, z₁)', 'r', 11, { anchor: 'start' }), lab(192, 140, 'N (foot)', 'k', 11, { anchor: 'start' }), lab(192, 205, "P′ (image)", 'o', 11, { anchor: 'start' }), lab(40, 160, 'ax + by + cz + d = 0', 'b', 10, { anchor: 'start' })
], 'Foot of the perpendicular and image of a point in a plane');

var figLinePlane = D.svg(320, 210, [
  D.poly([[20, 170], [220, 170], [300, 120], [100, 120]], { closed: true, color: 'b', fill: 'soft', w: 1.2 }),
  D.arrow(150, 145, 150, 30, { color: 'g', w: 2, head: 8 }), lab(160, 34, 'normal n', 'g', 11, { anchor: 'start' }),
  D.arrow(150, 145, 260, 60, { color: 'o', w: 2.2, head: 8 }), lab(264, 56, 'line b', 'o', 11, { anchor: 'start' }),
  D.line(150, 145, 280, 145, { color: 'm', w: 1.2, dash: '4 3' }), lab(282, 150, 'projection', 'm', 10, { anchor: 'start' }),
  D.path('M190,145 A40,40 0 0 0 182,121', { color: 'o', w: 1.4 }), lab(200, 134, 'φ', 'o', 12),
  D.path('M150,105 A40,40 0 0 1 172,111', { color: 'g', w: 1.4 }), lab(166, 98, '90° − φ', 'g', 10, { anchor: 'start' })
], 'Angle between a line and a plane');

// ---------- chapter text ----------
JEE.book('maths', '3d-geometry', {
  intro: [
    R`Three-dimensional geometry extends coordinate geometry into space: a point needs three coordinates, a line is described by a point and a direction, and a plane by a point and a normal. Vectors make these descriptions short and natural.`,
    R`This chapter covers coordinates in space, distance and section formulae, direction cosines and ratios, equations of lines, angles between lines, skew lines and shortest distance, and the equation of a plane with distances and angles, including the foot of a perpendicular and the image of a point.`
  ],
  sections: [
    { h: R`Coordinate axes, coordinate planes and octants`, t: [0], blocks: [
      R`Three mutually perpendicular lines through the origin O are the x-, y- and z-axes. They determine three <b>coordinate planes</b>: the XY-plane (z = 0), YZ-plane (x = 0) and ZX-plane (y = 0), which divide space into eight <b>octants</b>. A point P has coordinates (x, y, z): its signed distances from the YZ, ZX and XY planes.`,
      { fig: figOctants, cap: R`The coordinate axes and two of the coordinate planes.` },
      { points: [R`A point on the x-axis is (x, 0, 0); on the XY-plane, (x, y, 0).`, R`The octant with all coordinates positive is the first octant (X O Y Z).`] },
      R`Think of a room. The corner where two walls meet the floor is the origin; the edges along the floor are the x- and y-axes, and the vertical edge is the z-axis. The floor is the XY-plane and the two walls are the other coordinate planes. A light bulb hanging in the room has three coordinates: how far it is from each wall, and how high it is above the floor.`,
      { check: { q: R`In which octant is (−2, 3, −4)?`, ans: R`The octant X′OYZ′ (x < 0, y > 0, z < 0).` } }
    ] },

    { h: R`Distance formula in three dimensions`, t: [1], blocks: [
      R`\[PQ = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}.\] The distance of P from the origin is \(\sqrt{x^2 + y^2 + z^2}\), and from the x-axis \(\sqrt{y^2 + z^2}\).`,
      { fig: figBox, cap: R`Draw the box with P and Q at opposite corners and edges parallel to the axes. Pythagoras on the floor gives the orange diagonal, and Pythagoras again in the vertical triangle gives PQ.` },
      { derive: R`Distance formula from Pythagoras`, steps: [R`On the base of the box, the diagonal from P to the point below Q has length² \((x_2 - x_1)^2 + (y_2 - y_1)^2\).`, R`This diagonal and the vertical edge \(z_2 - z_1\) form a right angle, so \(PQ^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2\).`] },
      { ex: { q: R`Find the distance between (1, 2, 3) and (4, 6, 15).`,
        steps: [R`\(\sqrt{9 + 16 + 144} = \sqrt{169}\).`], ans: R`13` } },
      { ex: { q: R`Find the point on the y-axis that is equidistant from (3, 1, 2) and (5, 5, 2).`,
        steps: [R`Let it be (0, y, 0): \(9 + (1 - y)^2 + 4 = 25 + (5 - y)^2 + 4\).`, R`\(14 - 2y = 54 - 10y\), so y = 5.`], ans: R`(0, 5, 0)` } },
      { check: { q: R`Find the distance of (3, 4, 12) from the origin.`, ans: R`13.` } }
    ] },

    { h: R`Section formula; midpoint and centroid`, t: [2], blocks: [
      R`The point dividing the join of \((x_1, y_1, z_1)\) and \((x_2, y_2, z_2)\) internally in the ratio m : n is \[\left(\frac{mx_2 + nx_1}{m + n}, \frac{my_2 + ny_1}{m + n}, \frac{mz_2 + nz_1}{m + n}\right);\] externally, replace n by −n. Midpoint: averages of the coordinates. Centroid of a triangle: \(\left(\frac{x_1 + x_2 + x_3}{3}, \dots\right)\); of a tetrahedron: averages of four vertices.`,
      { ex: { q: R`Find the point dividing (1, 2, 3) and (4, 5, 6) internally in the ratio 1 : 2, and the centroid of (1, 2, 3), (3, 0, 1), (−1, 1, −4).`,
        steps: [R`((4 + 2)/3, (5 + 4)/3, (6 + 6)/3) = (2, 3, 4).`, R`Centroid ((1 + 3 − 1)/3, (2 + 0 + 1)/3, (3 + 1 − 4)/3) = (1, 1, 0).`], ans: R`(2, 3, 4); (1, 1, 0)` } },
      { tip: R`The ratio in which the XY-plane divides the join of two points is −z₁ : z₂ (similarly for the other planes).` },
      { ex: { q: R`In what ratio does the XY-plane divide the join of (1, 2, 3) and (4, 2, −1)? Find the point of division.`,
        steps: [R`On the XY-plane z = 0: \(\dfrac{k(-1) + 3}{k + 1} = 0\), so k = 3 (ratio 3 : 1, internal since positive).`, R`x = (3 × 4 + 1)/4, y = 2.`], ans: R`3 : 1; (13/4, 2, 0)` } },
      { check: { q: R`Find the midpoint of (2, −1, 4) and (0, 3, −2).`, ans: R`(1, 1, 1).` } },
      R`The section formula works coordinate by coordinate, exactly as in two dimensions, because each coordinate of the dividing point depends only on the same coordinate of the end points. Two consequences are worth remembering. The <b>centroid of a tetrahedron</b> with vertices A, B, C, D is the average of the four vertices, \(\left(\tfrac{x_1 + x_2 + x_3 + x_4}{4}, \dots\right)\). And a coordinate plane divides a segment in the ratio found by setting that coordinate to zero: the yz-plane (x = 0) divides the join of \((x_1, \dots)\) and \((x_2, \dots)\) in the ratio \(-x_1 : x_2\).`,
      { ex: { q: R`Find the ratio in which the xy-plane divides the segment joining A(1, 2, 3) and B(−3, 4, −5), and the point of division.`,
        steps: [R`Let the ratio be k : 1. On the xy-plane z = 0: \(\dfrac{-5k + 3}{k + 1} = 0\), so \(k = \tfrac35\). The ratio is 3 : 5, internal since k > 0.`, R`Point: \(\left(\dfrac{3(-3) + 5(1)}{8}, \dfrac{3(4) + 5(2)}{8}, 0\right) = \left(-\tfrac12, \tfrac{11}{4}, 0\right)\).`], ans: R`3 : 5 internally, at (−1/2, 11/4, 0)` } }
    ] },

    { h: R`Direction cosines and direction ratios of a line`, t: [3], blocks: [
      R`If a directed line makes angles α, β, γ with the positive x-, y-, z-axes, its <b>direction cosines</b> (DCs) are l = cos α, m = cos β, n = cos γ, with \(l^2 + m^2 + n^2 = 1\). Any three numbers a, b, c proportional to l, m, n are <b>direction ratios</b> (DRs), and \[l = \pm\frac{a}{\sqrt{a^2 + b^2 + c^2}},\ m = \pm\frac{b}{\sqrt{a^2 + b^2 + c^2}},\ n = \pm\frac{c}{\sqrt{a^2 + b^2 + c^2}}.\]`,
      { ex: { q: R`Find the DCs of a line with DRs 2, −1, 2.`,
        steps: [R`√(4 + 1 + 4) = 3.`], ans: R`±(2/3, −1/3, 2/3)` } },
      { ex: { q: R`A line makes angles 90°, 135° and 45° with the x-, y- and z-axes. Find its direction cosines and check them.`,
        steps: [R`cos 90° = 0, cos 135° = −1/√2, cos 45° = 1/√2.`, R`0 + ½ + ½ = 1 ✓.`], ans: R`0, −1/√2, 1/√2` } },
      { check: { q: R`What are the DCs of the z-axis?`, ans: R`0, 0, 1.` } },
      { fig: D.svg(300, 220, (function () {
          var ox = 140, oy = 150, out = [];
          function P(x, y, z) { return [ox + y * 34 - x * 18, oy - z * 34 + x * 12]; }
          function unit(v) { var L = Math.hypot(v[0], v[1], v[2]); return [v[0] / L, v[1] / L, v[2] / L]; }
          function arc3(u, v, r, color, label) {
            u = unit(u); v = unit(v);
            var c = u[0] * v[0] + u[1] * v[1] + u[2] * v[2], th = Math.acos(c), w = unit([v[0] - c * u[0], v[1] - c * u[1], v[2] - c * u[2]]), pts = [], k, t, q;
            for (k = 0; k <= 24; k++) { t = th * k / 24; q = [0, 1, 2].map(function (i) { return r * (Math.cos(t) * u[i] + Math.sin(t) * w[i]); }); pts.push(P(q[0], q[1], q[2])); }
            out.push(D.poly(pts, { color: color, w: 1.7 }));
            q = [0, 1, 2].map(function (i) { return (r + 0.4) * (Math.cos(th / 2) * u[i] + Math.sin(th / 2) * w[i]); }); q = P(q[0], q[1], q[2]);
            out.push(D.text(q[0], q[1], label, { size: 12, color: color }));
          }
          var X = P(4.2, 0, 0), Y = P(0, 4.2, 0), Z = P(0, 0, 3.6), dir = [2, 2.6, 2.4], Q = P(dir[0], dir[1], dir[2]);
          out.push(D.arrow(ox, oy, X[0], X[1], { color: 'm', w: 1.3 }), D.arrow(ox, oy, Y[0], Y[1], { color: 'm', w: 1.3 }), D.arrow(ox, oy, Z[0], Z[1], { color: 'm', w: 1.3 }));
          out.push(D.text(X[0] - 8, X[1] + 4, 'x', { size: 12, color: 'm' }), D.text(Y[0] + 8, Y[1], 'y', { size: 12, color: 'm' }), D.text(Z[0], Z[1] - 10, 'z', { size: 12, color: 'm' }));
          out.push(D.arrow(ox, oy, Q[0], Q[1], { color: 'c', w: 2.4 }), D.text(Q[0] + 10, Q[1] - 6, 'line', { size: 11, color: 'c', anchor: 'start' }));
          arc3([1, 0, 0], dir, 1.5, 'r', 'α'); arc3([0, 1, 0], dir, 1.1, 'g', 'β'); arc3([0, 0, 1], dir, 1.0, 'b', 'γ');
          out.push(D.dot(ox, oy, { color: 'k' }), D.text(ox - 4, oy + 14, 'O', { size: 11, anchor: 'end' }));
          return out;
        })(), 'Direction angles of a line'), cap: R`A line through O makes angles α, β, γ with the positive x-, y- and z-axes. Their cosines l, m, n are its direction cosines.` },
      { derive: R`Why \(l^2 + m^2 + n^2 = 1\)`, steps: [R`Take the point P on the line at distance r from O, with coordinates (x, y, z).`, R`The projection of OP on the x-axis is \(x = r\cos\alpha = lr\); similarly \(y = mr\) and \(z = nr\).`, R`Since \(x^2 + y^2 + z^2 = r^2\), we get \((l^2 + m^2 + n^2)r^2 = r^2\), so \(l^2 + m^2 + n^2 = 1\). In vector language, \(l\hat i + m\hat j + n\hat k\) is a unit vector.`], open: false },
      R`A useful consequence: \(\sin^2\alpha + \sin^2\beta + \sin^2\gamma = 3 - (l^2 + m^2 + n^2) = 2\), and \(\cos2\alpha + \cos2\beta + \cos2\gamma = 2(l^2 + m^2 + n^2) - 3 = -1\). A line cannot make 45° with all three axes, since that would need \(3 \times \tfrac12 = 1\).`
    ] },

    { h: R`Direction ratios of the line through two points`, t: [3], blocks: [
      R`The line through \((x_1, y_1, z_1)\) and \((x_2, y_2, z_2)\) has DRs \(x_2 - x_1,\ y_2 - y_1,\ z_2 - z_1\). Three points are collinear if the DRs of AB and BC are proportional.`,
      { ex: { q: R`Show that A(2, 3, 4), B(−1, −2, 1) and C(5, 8, 7) are collinear.`,
        steps: [R`DRs of AB: −3, −5, −3; of BC: 6, 10, 6 = −2 × (−3, −5, −3).`], ans: R`proportional, so collinear` } },
      { check: { q: R`Find DRs of the line through (1, 0, 2) and (3, 4, −1).`, ans: R`2, 4, −3.` } },
      R`A line has two opposite directions, so its direction cosines are fixed only up to sign: (l, m, n) and (−l, −m, −n) describe the same line. Direction ratios are even less fixed, since any non-zero multiple will do. To get direction cosines from ratios a, b, c, divide by \(\sqrt{a^2 + b^2 + c^2}\) and choose a sign.`,
      { ex: { q: R`Find the direction cosines of the line through A(2, 3, −1) and B(4, 1, 0).`,
        steps: [R`Direction ratios: (4 − 2, 1 − 3, 0 + 1) = (2, −2, 1), with \(\sqrt{4 + 4 + 1} = 3\).`, R`Direction cosines: \(\left(\tfrac23, -\tfrac23, \tfrac13\right)\), or all three with the opposite sign.`], ans: R`±(2/3, −2/3, 1/3)` } }
    ] },

    { h: R`Equation of a line through a point in a given direction`, t: [6], blocks: [
      R`<b>Vector form:</b> the line through the point with position vector \(\vec a\) parallel to \(\vec b\) is \(\vec r = \vec a + \lambda\vec b\) (λ a real parameter). <b>Cartesian form</b> (through \((x_1, y_1, z_1)\) with DRs a, b, c): \[\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}\ (= \lambda).\] Any point of the line is \((x_1 + a\lambda, y_1 + b\lambda, z_1 + c\lambda)\).`,
      { ex: { q: R`Find the line through (1, 2, 3) parallel to 3î + 2ĵ − 2k̂.`,
        steps: [R`Vector: r = (î + 2ĵ + 3k̂) + λ(3î + 2ĵ − 2k̂).`], ans: R`\(\dfrac{x - 1}{3} = \dfrac{y - 2}{2} = \dfrac{z - 3}{-2}\)` } },
      { ex: { q: R`Write the line \(\dfrac{x - 5}{3} = \dfrac{y + 4}{7} = \dfrac{z - 6}{2}\) in vector form.`,
        steps: [R`It passes through (5, −4, 6) with direction ratios 3, 7, 2.`], ans: R`\(\vec r = 5\hat i - 4\hat j + 6\hat k + \lambda(3\hat i + 7\hat j + 2\hat k)\)` } },
      { mistake: R`Reading direction ratios from an equation that is not in standard form. In \(\dfrac{3 - x}{2} = \dfrac{y}{1} = \dfrac{z + 1}{4}\), the x-term is \(\dfrac{x - 3}{-2}\), so the direction ratios are −2, 1, 4, not 2, 1, 4.` },
      { check: { q: R`Write the general point of (x − 2)/1 = (y + 1)/3 = z/2.`, ans: R`(2 + λ, −1 + 3λ, 2λ).` } },
      { fig: D.svg(360, 200, (function () {
          var O = [40, 175], A = [130, 120], b = [62, -26], out = [];
          out.push(D.line(A[0] - 1.6 * b[0], A[1] - 1.6 * b[1], A[0] + 3.3 * b[0], A[1] + 3.3 * b[1], { color: 'c', w: 1.6 }));
          out.push(D.dot(O[0], O[1], { color: 'k' }), D.text(O[0] - 4, O[1] + 14, 'O', { size: 12, bold: true, anchor: 'end' }));
          out.push(D.arrow(O[0], O[1], A[0], A[1], { color: 'b', w: 2 }), D.text(76, 140, 'a', { size: 13, color: 'b', bold: true }));
          out.push(D.arrow(A[0], A[1], A[0] + b[0], A[1] + b[1], { color: 'o', w: 2.4 }), D.text(A[0] + b[0] / 2 - 4, A[1] + b[1] / 2 - 14, 'b', { size: 13, color: 'o', bold: true }));
          [-1, 0, 1, 2, 3].forEach(function (l) { var x = A[0] + l * b[0], y = A[1] + l * b[1]; out.push(D.dot(x, y, { color: l === 0 ? 'b' : 'c', r: 3.2 }), D.text(x + 4, y + 16, 'λ = ' + l, { size: 10, color: 'm' })); });
          out.push(D.text(340, 24, 'r = a + λb', { size: 13, color: 'c', bold: true, anchor: 'end' }));
          return out;
        })(), 'Points of the line r = a + λb'), cap: R`Each real λ gives one point of the line \(\vec r = \vec a + \lambda\vec b\): start at A and move λ steps of \(\vec b\). Negative λ goes the other way.` },
      R`To change the vector form into Cartesian form, write \(\vec r = x\hat i + y\hat j + z\hat k\) and compare components: \(x = x_1 + \lambda a\), \(y = y_1 + \lambda b\), \(z = z_1 + \lambda c\). Eliminating λ gives \(\dfrac{x - x_1}{a} = \dfrac{y - y_1}{b} = \dfrac{z - z_1}{c}\). Going the other way, setting each fraction equal to λ gives the <b>general point</b> \((x_1 + \lambda a, y_1 + \lambda b, z_1 + \lambda c)\), the most useful tool for problems about lines.`,
      { ex: { q: R`Find where the line \(\dfrac{x - 1}{2} = \dfrac{y + 2}{3} = \dfrac{z - 3}{-1}\) meets the xy-plane, and check whether (5, 4, 1) lies on the line.`,
        steps: [R`General point: \((1 + 2\lambda, -2 + 3\lambda, 3 - \lambda)\). On the xy-plane z = 0, so λ = 3, giving (7, 7, 0).`, R`For (5, 4, 1): from x, λ = 2; then y = −2 + 6 = 4 ✓ and z = 3 − 2 = 1 ✓. So the point is on the line.`], ans: R`(7, 7, 0); yes, (5, 4, 1) is on the line (λ = 2)` } }
    ] },

    { h: R`Line through two points`, t: [6], blocks: [
      R`Through points with position vectors \(\vec a\) and \(\vec b\): \(\vec r = \vec a + \lambda(\vec b - \vec a)\). Cartesian: \[\frac{x - x_1}{x_2 - x_1} = \frac{y - y_1}{y_2 - y_1} = \frac{z - z_1}{z_2 - z_1}.\]`,
      { ex: { q: R`Find the line through (−1, 0, 2) and (3, 4, 6).`,
        steps: [R`DRs 4, 4, 4 ∝ 1, 1, 1.`], ans: R`\(\dfrac{x + 1}{1} = \dfrac{y}{1} = \dfrac{z - 2}{1}\)` } },
      { ex: { q: R`Find where the line through (2, −3, 1) and (3, −4, −5) crosses the ZX-plane.`,
        steps: [R`General point (2 + λ, −3 − λ, 1 − 6λ). On the ZX-plane y = 0, so λ = −3.`], ans: R`(−1, 0, 19)` } },
      { check: { q: R`Does (1, 2, 4) lie on the line above?`, ans: R`x + 1 = 2, y = 2, z − 2 = 2: yes (λ = 2).` } },
      { ex: { q: R`Find the equation of the line through A(3, 4, −7) and B(1, −1, 6) in vector and Cartesian forms.`,
        steps: [R`Direction: \(\vec b - \vec a = -2\hat i - 5\hat j + 13\hat k\).`, R`Vector form: \(\vec r = 3\hat i + 4\hat j - 7\hat k + \lambda(-2\hat i - 5\hat j + 13\hat k)\).`, R`Cartesian form: \(\dfrac{x - 3}{-2} = \dfrac{y - 4}{-5} = \dfrac{z + 7}{13}\).`], ans: R`r = (3, 4, −7) + λ(−2, −5, 13)` } }
    ] },

    { h: R`Angle between two lines`, t: [4], blocks: [
      R`If lines have DRs \(a_1, b_1, c_1\) and \(a_2, b_2, c_2\) (or direction vectors \(\vec b_1, \vec b_2\)), the angle θ between them is given by \[\cos\theta = \left|\frac{a_1a_2 + b_1b_2 + c_1c_2}{\sqrt{a_1^2 + b_1^2 + c_1^2}\sqrt{a_2^2 + b_2^2 + c_2^2}}\right| = \frac{|\vec b_1\cdot\vec b_2|}{|\vec b_1||\vec b_2|}.\] They are <b>perpendicular</b> if \(a_1a_2 + b_1b_2 + c_1c_2 = 0\) and <b>parallel</b> if \(\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}\). With DCs: \(\cos\theta = |l_1l_2 + m_1m_2 + n_1n_2|\).`,
      { ex: { q: R`Find the angle between lines with DRs (1, 1, 2) and (√3 − 1, −√3 − 1, 4).`,
        steps: [R`Dot = (√3 − 1) − (√3 + 1) + 8 = 6.`, R`Magnitudes √6 and √((√3 − 1)² + (√3 + 1)² + 16) = √24. cos θ = 6/√144 = 1/2.`], ans: R`60°` } },
      { ex: { q: R`Find k so that the lines \(\dfrac{x - 1}{-3} = \dfrac{y - 2}{2k} = \dfrac{z - 3}{2}\) and \(\dfrac{x - 1}{3k} = \dfrac{y - 1}{1} = \dfrac{z - 6}{-5}\) are perpendicular.`,
        steps: [R`\((-3)(3k) + (2k)(1) + (2)(-5) = 0\), so \(-7k = 10\).`], ans: R`k = −10/7` } },
      { check: { q: R`Are lines with DRs (1, 2, 3) and (3, 0, −1) perpendicular?`, ans: R`Yes: 3 + 0 − 3 = 0.` } },
      { fig: D.svg(320, 190, (function () {
          var c = [160, 100], out = [];
          out.push(D.line(30, 160, 290, 40, { color: 'b', w: 2 }), D.line(40, 40, 280, 160, { color: 'o', w: 2 }));
          out.push(D.arrow(c[0], c[1], 250, 58.5, { color: 'b', w: 2.4 }), D.text(256, 50, 'b₁', { size: 12, color: 'b', bold: true }));
          out.push(D.arrow(c[0], c[1], 250, 145, { color: 'o', w: 2.4 }), D.text(258, 150, 'b₂', { size: 12, color: 'o', bold: true }));
          out.push(D.angle(c[0], c[1], 34, -26.6, 24.8, 'θ', { color: 'r', size: 12 }), D.angle(c[0], c[1], 26, 24.8, 153.4, '180° − θ', { color: 'm', size: 10, lr: 14 }));
          return out;
        })(), 'Angle between two lines'), cap: R`Two lines through a point make angles θ and 180° − θ. Taking |cos θ| in the formula always gives the acute angle.` },
      { derive: R`The angle between two lines`, steps: [R`The angle between two lines is the angle between their direction vectors \(\vec b_1 = (a_1, b_1, c_1)\) and \(\vec b_2 = (a_2, b_2, c_2)\). If the lines are skew, it is the angle between parallel copies drawn through one point.`, R`From the dot product, \(\cos\theta = \dfrac{\vec b_1\cdot\vec b_2}{|\vec b_1||\vec b_2|} = \dfrac{a_1a_2 + b_1b_2 + c_1c_2}{\sqrt{a_1^2 + b_1^2 + c_1^2}\sqrt{a_2^2 + b_2^2 + c_2^2}}\).`, R`Reversing one direction vector changes the sign of cos θ and turns θ into 180° − θ, the other angle between the same lines. Taking the absolute value picks the acute angle.`], open: false },
      R`Two special cases follow at once. The lines are <b>perpendicular</b> when \(a_1a_2 + b_1b_2 + c_1c_2 = 0\), and <b>parallel</b> when \(\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}\). In terms of direction cosines, \(\cos\theta = |l_1l_2 + m_1m_2 + n_1n_2|\), since the denominators are 1.`
    ] },

    { h: R`Skew lines`, t: [5], blocks: [
      R`In space, two lines may intersect, be parallel, or be <b>skew</b>: neither parallel nor intersecting (they lie in different planes). The angle between skew lines is the angle between their directions.`,
      { fig: figSkew, cap: R`Skew lines never meet; the shortest distance between them is along their common perpendicular.` },
      R`Skew lines are common in the real world: a road on a flyover and a road passing underneath it at an angle are skew. They never meet and are not parallel, yet there is one shortest bridge between them, perpendicular to both, which is exactly what the shortest-distance formula measures.`,
      { check: { q: R`Can two lines in a plane be skew?`, ans: R`No: coplanar lines either meet or are parallel.` } },
      R`Given two lines \(\vec r = \vec a_1 + \lambda\vec b_1\) and \(\vec r = \vec a_2 + \mu\vec b_2\), a three-step test sorts them. First, if \(\vec b_1 \parallel \vec b_2\) the lines are parallel (or the same line). Otherwise they either meet or are skew, and the scalar triple product decides which: they meet exactly when \((\vec a_2 - \vec a_1)\cdot(\vec b_1\times\vec b_2) = 0\), because then the join of the two base points lies in the plane spanned by the two directions. If the triple product is not zero, the lines are skew, and the same number divided by \(|\vec b_1\times\vec b_2|\) is the shortest distance between them.`,
      { ex: { q: R`Decide whether the lines \(\dfrac{x}{1} = \dfrac{y}{2} = \dfrac{z}{3}\) and \(\dfrac{x - 1}{2} = \dfrac{y - 1}{1} = \dfrac{z - 2}{1}\) are parallel, intersecting or skew.`,
        steps: [R`\(\vec a_1 = (0, 0, 0)\), \(\vec b_1 = (1, 2, 3)\); \(\vec a_2 = (1, 1, 2)\), \(\vec b_2 = (2, 1, 1)\). The directions are not proportional, so the lines are not parallel.`, R`\(\vec b_1\times\vec b_2 = (2 - 3,\ 6 - 1,\ 1 - 4) = (-1, 5, -3)\).`, R`\((\vec a_2 - \vec a_1)\cdot(\vec b_1\times\vec b_2) = (1, 1, 2)\cdot(-1, 5, -3) = -1 + 5 - 6 = -2 \ne 0\), so the lines do not meet.`, R`Shortest distance \(= \dfrac{|-2|}{\sqrt{1 + 25 + 9}} = \dfrac{2}{\sqrt{35}}\).`], ans: R`Skew, at distance 2/√35` } }
    ] },

    { h: R`Shortest distance between two lines`, t: [5], blocks: [
      R`For \(\vec r = \vec a_1 + \lambda\vec b_1\) and \(\vec r = \vec a_2 + \mu\vec b_2\), the shortest distance (along the common perpendicular, which has direction \(\vec b_1 \times \vec b_2\)) is \[d = \left|\frac{(\vec a_2 - \vec a_1)\cdot(\vec b_1 \times \vec b_2)}{|\vec b_1 \times \vec b_2|}\right|.\] The lines intersect ⟺ d = 0.`,
      { derive: R`Why the formula works`, steps: [R`The common perpendicular has direction \(\vec b_1 \times \vec b_2\), perpendicular to both lines; its unit vector is \(\hat n = \dfrac{\vec b_1 \times \vec b_2}{|\vec b_1 \times \vec b_2|}\).`, R`Join any point \(\vec a_1\) of the first line to any point \(\vec a_2\) of the second. The shortest distance is the length of the projection of \(\vec a_2 - \vec a_1\) on \(\hat n\).`, R`So \(d = |(\vec a_2 - \vec a_1)\cdot\hat n|\), which is the formula.`] },
      { ex: { q: R`Find the shortest distance between \(\vec r = (\hat i + 2\hat j + 3\hat k) + \lambda(\hat i - 3\hat j + 2\hat k)\) and \(\vec r = (4\hat i + 5\hat j + 6\hat k) + \mu(2\hat i + 3\hat j + \hat k)\).`,
        steps: [R`\(\vec b_1 \times \vec b_2 = -9\hat i + 3\hat j + 9\hat k\), magnitude √171 = 3√19.`, R`\(\vec a_2 - \vec a_1 = 3\hat i + 3\hat j + 3\hat k\); dot = −27 + 9 + 27 = 9.`], ans: R`\(d = \dfrac{9}{3\sqrt{19}} = \dfrac{3}{\sqrt{19}}\)` } },
      { adv: R`The equation of the line of shortest distance is found by taking general points P(λ) and Q(μ) on the two lines and requiring \(\overrightarrow{PQ}\) to be perpendicular to both directions; solve the two equations for λ and μ.` },
      { ex: { q: R`Find the shortest distance between \(\dfrac{x + 1}{7} = \dfrac{y + 1}{-6} = \dfrac{z + 1}{1}\) and \(\dfrac{x - 3}{1} = \dfrac{y - 5}{-2} = \dfrac{z - 7}{1}\).`,
        steps: [R`\(\vec b_1 \times \vec b_2 = (7, -6, 1)\times(1, -2, 1) = (-4, -6, -8)\), magnitude \(\sqrt{116} = 2\sqrt{29}\).`, R`\(\vec a_2 - \vec a_1 = (4, 6, 8)\); dot = −16 − 36 − 64 = −116.`], ans: R`\(d = \dfrac{116}{2\sqrt{29}} = 2\sqrt{29}\)` } },
      { check: { q: R`What is the shortest distance between two intersecting lines?`, ans: R`Zero.` } },
      R`Before using the shortest-distance formula, it pays to recognise the easy cases. If the direction vectors are parallel, the lines are parallel and the formula breaks down (\(\vec b_1\times\vec b_2 = \vec 0\)); use the parallel-lines formula instead. If the triple product \((\vec a_2 - \vec a_1)\cdot(\vec b_1\times\vec b_2)\) is zero, the shortest distance is 0 and the lines <b>intersect</b>. Otherwise they are skew.`,
      { ex: { q: R`Show that the lines \(\vec r = (\hat i + \hat j - \hat k) + \lambda(3\hat i - \hat j)\) and \(\vec r = (4\hat i - \hat k) + \mu(2\hat i + 3\hat k)\) intersect, and find the point.`,
        steps: [R`\(\vec a_2 - \vec a_1 = 3\hat i - \hat j\) and \(\vec b_1\times\vec b_2 = (3, -1, 0)\times(2, 0, 3) = (-3, -9, 2)\).`, R`Triple product: \((3)(-3) + (-1)(-9) + 0 = 0\), so the lines meet.`, R`Equate the general points: \(1 + 3\lambda = 4 + 2\mu\), \(1 - \lambda = 0\), \(-1 = -1 + 3\mu\). So λ = 1, μ = 0, and the point is (4, 0, −1).`], ans: R`They meet at (4, 0, −1)` } }
    ] },

    { h: R`Distance between parallel lines`, t: [5], blocks: [
      R`For parallel lines \(\vec r = \vec a_1 + \lambda\vec b\) and \(\vec r = \vec a_2 + \mu\vec b\): \[d = \frac{|\vec b \times (\vec a_2 - \vec a_1)|}{|\vec b|}.\]`,
      { ex: { q: R`Find the distance between r = î + 2ĵ − 4k̂ + λ(2î + 3ĵ + 6k̂) and r = 3î + 3ĵ − 5k̂ + μ(2î + 3ĵ + 6k̂).`,
        steps: [R`a₂ − a₁ = 2î + ĵ − k̂; b × (a₂ − a₁) = |î ĵ k̂; 2 3 6; 2 1 −1| = −9î + 14ĵ − 4k̂.`, R`Magnitude √(81 + 196 + 16) = √293; |b| = 7.`], ans: R`√293/7` } },
      { check: { q: R`How do you recognise that two lines are parallel?`, ans: R`Their direction vectors are proportional.` } },
      { fig: D.svg(340, 190, (function () {
          var out = [], d = [1, -0.3];
          function L(y0) { return D.line(30, y0, 310, y0 - 280 * 0.3, { color: 'c', w: 2 }); }
          out.push(L(170), L(100), D.text(322, 86, 'L₁', { size: 12, color: 'c' }), D.text(322, 16, 'L₂', { size: 12, color: 'c' }));
          var A1 = [90, 152], A2 = [200, 49];
          out.push(D.dot(A1[0], A1[1], { color: 'b' }), D.text(A1[0] - 4, A1[1] + 15, 'A₁', { size: 11, color: 'b' }), D.dot(A2[0], A2[1], { color: 'o' }), D.text(A2[0] - 2, A2[1] - 13, 'A₂', { size: 11, color: 'o' }));
          out.push(D.arrow(A1[0], A1[1], A2[0], A2[1], { color: 'p', w: 1.8, dash: '5 4' }), D.text(136, 92, 'a₂ − a₁', { size: 11, color: 'p', anchor: 'end' }));
          var t = ((A2[0] - 30) * d[0] + (A2[1] - 170) * d[1]) / (d[0] * d[0] + d[1] * d[1]), F = [30 + t * d[0], 170 + t * d[1]];
          out.push(D.line(A2[0], A2[1], F[0], F[1], { color: 'g', w: 2 }), D.square(F[0], F[1], [-d[0], -d[1]], [-0.3, -1], 8), D.text((A2[0] + F[0]) / 2 + 8, (A2[1] + F[1]) / 2, 'd', { size: 13, color: 'g', bold: true, anchor: 'start' }));
          out.push(D.arrow(220, 176, 280, 158, { color: 'o', w: 2 }), D.text(300, 172, 'b', { size: 12, color: 'o', bold: true }));
          return out;
        })(), 'Distance between parallel lines'), cap: R`For parallel lines with common direction \(\vec b\), the distance d is the height of the parallelogram with sides \(\vec a_2 - \vec a_1\) and \(\vec b\).` },
      { derive: R`Distance between parallel lines`, steps: [R`Let the lines be \(\vec r = \vec a_1 + \lambda\vec b\) and \(\vec r = \vec a_2 + \mu\vec b\). The parallelogram with sides \(\vec b\) and \(\vec a_2 - \vec a_1\) has area \(|\vec b\times(\vec a_2 - \vec a_1)|\).`, R`Its base is \(|\vec b|\) and its height is the distance d between the lines (Fig. above).`, R`So \(d = \dfrac{|\vec b\times(\vec a_2 - \vec a_1)|}{|\vec b|}\).`], open: false }
    ] },

    { h: R`Coplanar lines`, t: [5], blocks: [
      R`Two lines \(\vec r = \vec a_1 + \lambda\vec b_1\) and \(\vec r = \vec a_2 + \mu\vec b_2\) are <b>coplanar</b> ⟺ \((\vec a_2 - \vec a_1)\cdot(\vec b_1 \times \vec b_2) = 0\). In Cartesian form: \[\begin{vmatrix} x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix} = 0.\] The plane containing them is then \(\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix} = 0\).`,
      { ex: { q: R`Show that the lines \(\dfrac{x + 3}{-3} = \dfrac{y - 1}{1} = \dfrac{z - 5}{5}\) and \(\dfrac{x + 1}{-1} = \dfrac{y - 2}{2} = \dfrac{z - 5}{5}\) are coplanar, and find the plane containing them.`,
        steps: [R`\(\begin{vmatrix} 2 & 1 & 0 \\ -3 & 1 & 5 \\ -1 & 2 & 5 \end{vmatrix} = 2(5 - 10) - 1(-15 + 5) + 0 = 0\): coplanar.`, R`Plane: \(\begin{vmatrix} x + 3 & y - 1 & z - 5 \\ -3 & 1 & 5 \\ -1 & 2 & 5 \end{vmatrix} = -5(x + 3) + 10(y - 1) - 5(z - 5) = 0\).`], ans: R`x − 2y + z = 0` } },
      { check: { q: R`What does coplanarity mean for the shortest distance?`, ans: R`For non-parallel lines it is zero: they intersect.` } },
      R`Two lines lie in one plane exactly when they are parallel or they intersect, so the condition for coplanar lines is that the triple product \((\vec a_2 - \vec a_1)\cdot(\vec b_1\times\vec b_2)\) is zero. In Cartesian form this is the determinant with rows \(x_2 - x_1, y_2 - y_1, z_2 - z_1\); \(a_1, b_1, c_1\); \(a_2, b_2, c_2\) set equal to zero. The plane containing both lines then has normal \(\vec b_1\times\vec b_2\) and passes through \(\vec a_1\).`,
      R`Once two lines are known to be coplanar, the plane containing them is easy to write down: its normal is \(\vec b_1\times\vec b_2\) (perpendicular to both directions) and it passes through \(\vec a_1\). So the plane is \((\vec r - \vec a_1)\cdot(\vec b_1\times\vec b_2) = 0\). If the lines happen to be parallel, the cross product is zero and you use \(\vec b_1\times(\vec a_2 - \vec a_1)\) as the normal instead.`,
      { ex: { q: R`Show that the lines \(\dfrac{x - 1}{2} = \dfrac{y - 2}{3} = \dfrac{z - 3}{4}\) and \(\dfrac{x - 2}{3} = \dfrac{y - 3}{4} = \dfrac{z - 4}{5}\) are coplanar, and find the plane containing them.`,
        steps: [R`\(\vec a_2 - \vec a_1 = (1, 1, 1)\). The coplanarity determinant is \(\begin{vmatrix} 1 & 1 & 1 \\ 2 & 3 & 4 \\ 3 & 4 & 5 \end{vmatrix} = 1(15 - 16) - 1(10 - 12) + 1(8 - 9) = -1 + 2 - 1 = 0\), so the lines are coplanar.`, R`Normal: \((2, 3, 4)\times(3, 4, 5) = (15 - 16,\ 12 - 10,\ 8 - 9) = (-1, 2, -1)\).`, R`Through (1, 2, 3): \(-(x - 1) + 2(y - 2) - (z - 3) = 0\), that is \(x - 2y + z = 0\). Check with (2, 3, 4): \(2 - 6 + 4 = 0\).`], ans: R`Coplanar; the plane is x − 2y + z = 0` } }
    ] },

    { h: R`Equation of a plane in various forms`, t: [6], blocks: [
      R`A plane is fixed by a point A (position vector \(\vec a\)) on it and a normal vector \(\vec n = a\hat i + b\hat j + c\hat k\): for every point P, \(\overrightarrow{AP}\perp\vec n\).`,
      { fig: figPlane, cap: R`Every line in the plane is perpendicular to the normal.` },
      { table: { head: [R`Form`, R`Equation`], rows: [
        [R`Point and normal`, R`\((\vec r - \vec a)\cdot\vec n = 0\); \(a(x - x_1) + b(y - y_1) + c(z - z_1) = 0\)`],
        [R`General`, R`ax + by + cz + d = 0 (normal DRs a, b, c)`],
        [R`Normal form`, R`\(\vec r\cdot\hat n = p\); lx + my + nz = p (p = distance from O)`],
        [R`Intercept form`, R`\(\dfrac xa + \dfrac yb + \dfrac zc = 1\)`],
        [R`Through three points`, R`\(\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\ x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\ x_3 - x_1 & y_3 - y_1 & z_3 - z_1 \end{vmatrix} = 0\)`]] } },
      { ex: { q: R`Find the plane through (1, 0, 0), (0, 1, 0) and (0, 0, 1).`,
        steps: [R`Intercepts 1, 1, 1.`], ans: R`x + y + z = 1` } },
      { ex: { q: R`Find the plane through A(2, 5, −3), B(−2, −3, 5) and C(5, 3, −3).`,
        steps: [R`Normal \(= \overrightarrow{AB}\times\overrightarrow{AC} = (-4, -8, 8)\times(3, -2, 0) = (16, 24, 32) \propto (2, 3, 4)\).`, R`2(x − 2) + 3(y − 5) + 4(z + 3) = 0. Check with B: −4 − 9 + 20 = 7 ✓.`], ans: R`2x + 3y + 4z = 7` } },
      { ex: { q: R`Write 2x − 3y + 6z = 14 in normal form and find its distance from the origin.`,
        steps: [R`Divide by \(\sqrt{4 + 9 + 36} = 7\): \(\frac27x - \frac37y + \frac67z = 2\).`], ans: R`Direction cosines of the normal 2/7, −3/7, 6/7; distance 2` } },
      { check: { q: R`Find the plane through (2, 1, −1) with normal 3î − ĵ + 2k̂.`, ans: R`3(x − 2) − (y − 1) + 2(z + 1) = 0, i.e. 3x − y + 2z − 3 = 0.` } },
      { derive: R`Intercept form of a plane`, steps: [R`Start from \(ax + by + cz + d = 0\) with \(d \ne 0\), so the plane does not pass through the origin.`, R`It meets the x-axis where y = z = 0: \(x = -d/a\). Call this intercept p; similarly \(q = -d/b\) and \(r = -d/c\).`, R`Divide the equation by \(-d\): \(\dfrac{x}{-d/a} + \dfrac{y}{-d/b} + \dfrac{z}{-d/c} = 1\), that is \(\dfrac{x}{p} + \dfrac{y}{q} + \dfrac{z}{r} = 1\).`], open: false },
      R`The intercept form is the quickest way to sketch a plane: mark the three intercepts on the axes and join them into a triangle. For example, \(2x + 3y - z = 6\) becomes \(\tfrac{x}{3} + \tfrac{y}{2} + \tfrac{z}{-6} = 1\), with intercepts 3, 2 and −6. A plane through the origin has no intercept form, and a plane parallel to an axis has no intercept on that axis (its equation is missing that variable).`
    ] },

    { h: R`Plane through the intersection of two planes`, t: [6], blocks: [
      R`Every plane through the line of intersection of \(P_1 \equiv a_1x + b_1y + c_1z + d_1 = 0\) and \(P_2 = 0\) has the form \(P_1 + \lambda P_2 = 0\); λ is fixed by one more condition.`,
      { ex: { q: R`Find the plane through the intersection of x + y + z = 1 and 2x + 3y + 4z = 5 passing through (1, 1, 1).`,
        steps: [R`(x + y + z − 1) + λ(2x + 3y + 4z − 5) = 0; at (1, 1, 1): 2 + 4λ = 0 ⟹ λ = −½.`, R`2(x + y + z − 1) − (2x + 3y + 4z − 5) = 0 ⟹ −y − 2z + 3 = 0.`], ans: R`y + 2z = 3` } },
      R`Why does this work? Any point on both planes makes P₁ = 0 and P₂ = 0, so it also makes P₁ + λP₂ = 0. The equation is still linear, so it is a plane, and it contains the whole line of intersection. Changing λ rotates the plane about that line like the pages of a book about its spine.`,
      { check: { q: R`Which plane of the family P₁ + λP₂ = 0 is P₂ itself?`, ans: R`None for finite λ (it corresponds to λ → ∞); P₁ is λ = 0.` } },
      { ex: { q: R`Find the plane through the line of intersection of x + 2y + 3z = 4 and 2x + y − z + 5 = 0 that is perpendicular to the plane 5x + 3y + 6z + 8 = 0.`,
        steps: [R`The family is \((x + 2y + 3z - 4) + \lambda(2x + y - z + 5) = 0\), with normal \((1 + 2\lambda,\ 2 + \lambda,\ 3 - \lambda)\).`, R`Perpendicular to (5, 3, 6): \(5(1 + 2\lambda) + 3(2 + \lambda) + 6(3 - \lambda) = 29 + 7\lambda = 0\), so \(\lambda = -\tfrac{29}{7}\).`, R`Substitute and multiply by −7: \(51x + 15y - 50z + 173 = 0\). Check: \(51(5) + 15(3) - 50(6) = 255 + 45 - 300 = 0\).`], ans: R`51x + 15y − 50z + 173 = 0` } },
      R`Notice the pattern: the family \(P_1 + \lambda P_2 = 0\) has one free number, so one extra condition (a point, a perpendicularity, a parallel direction or a given distance) fixes the plane.`
    ] },

    { h: R`Distance of a point from a plane`, t: [6], blocks: [
      R`The distance of \((x_1, y_1, z_1)\) from ax + by + cz + d = 0 is \[\frac{|ax_1 + by_1 + cz_1 + d|}{\sqrt{a^2 + b^2 + c^2}};\] in vector form, the distance of \(\vec a\) from \(\vec r\cdot\vec n = d\) is \(\dfrac{|\vec a\cdot\vec n - d|}{|\vec n|}\). The distance between parallel planes ax + by + cz + d₁ = 0 and ax + by + cz + d₂ = 0 is \(\dfrac{|d_1 - d_2|}{\sqrt{a^2 + b^2 + c^2}}\).`,
      { ex: { q: R`Find the distance of (2, 5, −3) from the plane \(\vec r\cdot(6\hat i - 3\hat j + 2\hat k) = 4\).`,
        steps: [R`|12 − 15 − 6 − 4| / √(36 + 9 + 4) = 13/7.`], ans: R`13/7` } },
      R`<b>Foot of the perpendicular and image.</b> From P(x₁, y₁, z₁) go along the normal (a, b, c) to the plane. The foot N and the image P′ satisfy \[\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c} = -\frac{ax_1 + by_1 + cz_1 + d}{a^2 + b^2 + c^2}\quad(\text{foot}),\] and twice that value for the image (since N is the midpoint of PP′).`,
      { fig: figFoot, cap: R`The perpendicular from P meets the plane at its foot N; continuing the same distance on the other side gives the mirror image P′.` },
      { ex: { q: R`Find the foot of the perpendicular and the image of (1, 2, 3) in the plane x + 2y + 2z = 1.`,
        steps: [R`\(ax_1 + by_1 + cz_1 + d = 1 + 4 + 6 - 1 = 10\) and \(a^2 + b^2 + c^2 = 9\), so the ratio is −10/9.`, R`Foot: (1 − 10/9, 2 − 20/9, 3 − 20/9). Image: use −20/9 instead.`], ans: R`Foot (−1/9, −2/9, 7/9); image (−11/9, −22/9, −13/9)` } },
      { ex: { q: R`Find the distance between the planes 2x − y + 2z + 3 = 0 and 4x − 2y + 4z + 5 = 0.`,
        steps: [R`Make the coefficients equal: the second is 2x − y + 2z + 2.5 = 0.`, R`\(d = \dfrac{|3 - 2.5|}{\sqrt{4 + 1 + 4}}\).`], ans: R`1/6` } },
      { mistake: R`Using the parallel-planes formula without first making the x, y, z coefficients identical. Divide or multiply one equation until they match.` },
      { check: { q: R`Find the distance of the origin from 2x − y + 2z = 9.`, ans: R`9/3 = 3.` } },
      { derive: R`Distance from a point to a plane`, steps: [R`Let the plane be ax + by + cz + d = 0 with normal \(\vec n = (a, b, c)\), and let Q be any point of the plane. The distance from P(\(x_1, y_1, z_1\)) is the length of the projection of \(\overrightarrow{QP}\) on \(\vec n\).`, R`That projection is \(\dfrac{|\overrightarrow{QP}\cdot\vec n|}{|\vec n|} = \dfrac{|a(x_1 - x_0) + b(y_1 - y_0) + c(z_1 - z_0)|}{\sqrt{a^2 + b^2 + c^2}}\), where Q = (\(x_0, y_0, z_0\)).`, R`Since Q is on the plane, \(ax_0 + by_0 + cz_0 = -d\). The numerator becomes \(|ax_1 + by_1 + cz_1 + d|\), giving the formula.`], open: false },
      R`The same idea gives the distance between two <b>parallel planes</b> \(ax + by + cz + d_1 = 0\) and \(ax + by + cz + d_2 = 0\): take any point of one and find its distance from the other, which simplifies to \(\dfrac{|d_1 - d_2|}{\sqrt{a^2 + b^2 + c^2}}\). The coefficients a, b, c must be made identical first; for example, multiply 2x − y + 2z = 3 by 2 before comparing it with 4x − 2y + 4z + 1 = 0.`
    ] },

    { h: R`Angle between two planes`, t: [6], blocks: [
      R`The angle between two planes is the angle between their normals: \[\cos\theta = \frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\sqrt{a_1^2 + b_1^2 + c_1^2}\sqrt{a_2^2 + b_2^2 + c_2^2}}.\] Perpendicular planes: \(a_1a_2 + b_1b_2 + c_1c_2 = 0\); parallel planes: \(a_1/a_2 = b_1/b_2 = c_1/c_2\).`,
      { ex: { q: R`Find the angle between 2x − y + z = 6 and x + y + 2z = 7.`,
        steps: [R`cos θ = |2 − 1 + 2|/(√6 · √6) = 1/2.`], ans: R`60°` } },
      R`Taking the absolute value gives the acute angle between the planes. Two planes meeting along a line actually form two pairs of angles, θ and 180° − θ; by convention we quote the acute one, just as for two lines.`,
      { check: { q: R`Are x + 2y − z = 1 and 3x − y + z = 4 perpendicular?`, ans: R`3 − 2 − 1 = 0: yes.` } },
      { ex: { q: R`Find the plane through (−1, 3, 2) that is perpendicular to both planes x + 2y + 2z = 5 and 3x + y + 2z = 8.`,
        steps: [R`A plane perpendicular to both has a normal perpendicular to both given normals (1, 2, 2) and (3, 1, 2), so take their cross product: \((1, 2, 2)\times(3, 1, 2) = (4 - 2,\ 6 - 2,\ 1 - 6) = (2, 4, -5)\).`, R`Through (−1, 3, 2): \(2(x + 1) + 4(y - 3) - 5(z - 2) = 0\), which simplifies to \(2x + 4y - 5z = 0\).`, R`Check: \((2, 4, -5)\cdot(1, 2, 2) = 2 + 8 - 10 = 0\) and \((2, 4, -5)\cdot(3, 1, 2) = 6 + 4 - 10 = 0\).`], ans: R`2x + 4y − 5z = 0` } }
    ] },

    { h: R`Angle between a line and a plane`, t: [6], blocks: [
      { fig: figLinePlane, cap: R`The angle φ between a line and a plane is measured between the line and its projection on the plane. The line makes the angle 90° − φ with the normal, which is why the formula uses sin φ.` },
      R`If a line has direction \(\vec b\) and a plane has normal \(\vec n\), the angle φ between the line and the plane is the complement of the angle between \(\vec b\) and \(\vec n\): \[\sin\varphi = \frac{|\vec b\cdot\vec n|}{|\vec b||\vec n|}.\] The line is parallel to the plane if \(\vec b\cdot\vec n = 0\), and perpendicular to it if \(\vec b \parallel \vec n\).`,
      { ex: { q: R`Find the angle between the line with direction 2î + 3ĵ + 6k̂ and the plane 10x + 2y − 11z = 3.`,
        steps: [R`b·n = 20 + 6 − 66 = −40; |b| = 7, |n| = 15.`], ans: R`sin φ = 40/105 = 8/21, φ = sin⁻¹(8/21)` } },
      { check: { q: R`When is a line parallel to a plane?`, ans: R`When its direction is perpendicular to the plane's normal (b·n = 0).` } },
      R`A line can stand in three relations to a plane. It <b>meets</b> the plane at one point when \(\vec b\cdot\vec n \ne 0\). It is <b>parallel</b> to the plane when \(\vec b\cdot\vec n = 0\) and a point of the line is off the plane. It <b>lies in</b> the plane when \(\vec b\cdot\vec n = 0\) and one point of the line satisfies the plane's equation. To find the meeting point, substitute the general point of the line into the plane and solve for the parameter.`,
      { ex: { q: R`Find the distance of the point (−1, −5, −10) from the point where the line \(\dfrac{x - 2}{3} = \dfrac{y + 1}{4} = \dfrac{z - 2}{12}\) meets the plane x − y + z = 5.`,
        steps: [R`General point of the line: \((2 + 3t,\ -1 + 4t,\ 2 + 12t)\).`, R`On the plane: \((2 + 3t) - (-1 + 4t) + (2 + 12t) = 5 + 11t = 5\), so t = 0 and the point is (2, −1, 2).`, R`Distance from (−1, −5, −10): \(\sqrt{3^2 + 4^2 + 12^2} = \sqrt{169} = 13\).`], ans: R`13` } },
      { ex: { q: R`Find the angle between the line \(\vec r = (\hat i + 2\hat j - \hat k) + \lambda(\hat i - \hat j + 2\hat k)\) and the plane \(\vec r\cdot(2\hat i - \hat j + \hat k) = 4\).`,
        steps: [R`\(\vec b = (1, -1, 2)\), \(\vec n = (2, -1, 1)\), so \(\vec b\cdot\vec n = 2 + 1 + 2 = 5\) and \(|\vec b| = |\vec n| = \sqrt6\).`, R`\(\sin\varphi = \dfrac{5}{\sqrt6\sqrt6} = \dfrac56\).`], ans: R`φ = sin⁻¹(5/6)` } }
    ] }
  ],
  summary: [
    R`Point (x, y, z); eight octants; distance √(Δx² + Δy² + Δz²); section formula as in 2-D with z added; centroid average.`,
    R`DCs l² + m² + n² = 1; DRs proportional; through two points: (x₂ − x₁, y₂ − y₁, z₂ − z₁).`,
    R`Line: r = a + λb; (x − x₁)/a = (y − y₁)/b = (z − z₁)/c. Angle cos θ = |b₁·b₂|/(|b₁||b₂|).`,
    R`Skew lines: SD = |(a₂ − a₁)·(b₁ × b₂)|/|b₁ × b₂|; parallel lines |b × (a₂ − a₁)|/|b|; coplanar ⟺ (a₂ − a₁)·(b₁ × b₂) = 0.`,
    R`Plane: (r − a)·n = 0; ax + by + cz + d = 0; intercept form; through three points (determinant); family P₁ + λP₂ = 0.`,
    R`Point–plane distance |ax₁ + by₁ + cz₁ + d|/√(a² + b² + c²); angle between planes via normals; line–plane sin φ = |b·n|/(|b||n|).`,
    R`Foot of the perpendicular from (x₁, y₁, z₁) to ax + by + cz + d = 0: ratio −(ax₁ + by₁ + cz₁ + d)/(a² + b² + c²) along (a, b, c); image: twice that ratio.`
  ],
  refs: [
    { t: R`OpenStax Calculus Vol. 3, §2.2 Vectors in Three Dimensions`, url: 'https://openstax.org/books/calculus-volume-3/pages/2-2-vectors-in-three-dimensions' },
    { t: R`OpenStax Calculus Vol. 3, §2.5 Equations of Lines and Planes in Space`, url: 'https://openstax.org/books/calculus-volume-3/pages/2-5-equations-of-lines-and-planes-in-space' },
    { t: R`Wikipedia: Skew lines`, url: 'https://en.wikipedia.org/wiki/Skew_lines' },
    { t: R`Wikipedia: Plane (mathematics)`, url: 'https://en.wikipedia.org/wiki/Plane_(mathematics)' }
  ]
});
})();
