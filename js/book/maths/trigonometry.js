// Book chapter: Trigonometry. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D, PI = Math.PI;

// ---------- figures ----------
var figRadian = D.svg(300, 210, (function () {
  var cx = 120, cy = 110, r = 80, out = [D.circle(cx, cy, r, { color: 'm', w: 1.2 })];
  out.push(D.line(cx, cy, cx + r, cy, { color: 'b', w: 2 }), D.line(cx, cy, cx + r * Math.cos(1), cy - r * Math.sin(1), { color: 'b', w: 2 }));
  out.push(D.path('M' + (cx + r) + ',' + cy + ' A' + r + ',' + r + ' 0 0 0 ' + (cx + r * Math.cos(1)) + ',' + (cy - r * Math.sin(1)), { color: 'o', w: 3.5 }));
  out.push(D.path('M' + (cx + 22) + ',' + cy + ' A22,22 0 0 0 ' + (cx + 22 * Math.cos(1)) + ',' + (cy - 22 * Math.sin(1)), { color: 'g', w: 1.6 }));
  out.push(D.text(cx + 34, cy - 14, '1 rad', { size: 11, math: false, color: 'g' }), D.text(cx + 40, cy + 14, 'r', { size: 12, color: 'b' }), D.text(cx + 98, cy - 56, 'arc = r', { size: 11, math: false, color: 'o', anchor: 'start' }));
  out.push(D.text(150, 204, 's = rθ (θ in radians); π rad = 180°', { size: 11, math: false, color: 'm' }));
  return out;
})(), 'Definition of a radian');

var figUnit = D.plot({ w: 300, h: 300, x: [-1.5, 1.5], y: [-1.5, 0], eq: true, xticks: [[1, '1'], [-1, '−1']], yticks: [[1, '1'], [-1, '−1']],
  param: [{ fx: Math.cos, fy: Math.sin, t: [0, 2 * PI], color: 'm', w: 1.2 }],
  segs: [{ x1: 0, y1: 0, x2: Math.cos(0.9), y2: Math.sin(0.9), color: 'b', w: 2 }, { x1: Math.cos(0.9), y1: 0, x2: Math.cos(0.9), y2: Math.sin(0.9), color: 'o', w: 2, dash: '4 3' }],
  pts: [{ x: Math.cos(0.9), y: Math.sin(0.9), color: 'b', label: 'P(cos θ, sin θ)', pos: 'ne', math: false }],
  texts: [{ x: 0.85, y: 1.25, s: 'I: all +', color: 'g', size: 11 }, { x: -0.85, y: 1.25, s: 'II: sin +', color: 'g', size: 11 }, { x: -0.85, y: -1.25, s: 'III: tan +', color: 'g', size: 11 }, { x: 0.85, y: -1.25, s: 'IV: cos +', color: 'g', size: 11 }, { x: 0.25, y: 0.12, s: 'θ', color: 'g', size: 12 }],
  label: 'Unit circle and signs in the four quadrants' });

var figGraphs = D.row([
  [D.plot({ w: 300, h: 170, x: [-0.4, 6.8], y: [-1.5, 1.5], xticks: [[PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2'], [2 * PI, '2π']], yticks: [[1, '1'], [-1, '−1']],
    fns: [{ f: Math.sin, color: 'b', label: 'sin x', lx: 0.5, ly: 1.25, math: false }, { f: Math.cos, color: 'o', label: 'cos x', lx: 5.4, ly: 1.25, math: false }], label: 'sine and cosine' }), R`sin x and cos x: period 2π, range [−1, 1]`],
  [D.plot({ w: 240, h: 170, x: [-2.2, 4.8], y: [-4, 4], xticks: [[-PI / 2, '−π/2'], [PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2']], yticks: [],
    fns: [{ f: Math.tan, color: 'g', steps: 600 }], segs: [-PI / 2, PI / 2, 3 * PI / 2].map(function (a) { return { x1: a, y1: -4, x2: a, y2: 4, color: 'm', dash: '4 4', w: 1 }; }), label: 'tangent' }), R`tan x: period π, asymptotes at odd multiples of π/2`]
]);

var figInverse = D.row([
  [D.plot({ w: 170, h: 200, x: [-1.4, 1.4], y: [-1.8, 1.8], xticks: [[1, '1'], [-1, '−1']], yticks: [[PI / 2, 'π/2'], [-PI / 2, '−π/2']], fns: [{ f: Math.asin, from: -1, to: 1, color: 'b', steps: 400 }], label: 'arcsine' }), R`y = sin⁻¹x: [−1, 1] → [−π/2, π/2]`],
  [D.plot({ w: 170, h: 200, x: [-1.4, 1.4], y: [-0.3, 3.4], xticks: [[1, '1'], [-1, '−1']], yticks: [[PI / 2, 'π/2'], [PI, 'π']], fns: [{ f: Math.acos, from: -1, to: 1, color: 'o', steps: 400 }], label: 'arccosine' }), R`y = cos⁻¹x: [−1, 1] → [0, π]`],
  [D.plot({ w: 220, h: 200, x: [-5, 5], y: [-1.9, 1.9], xticks: [[1, '1'], [-1, '−1']], yticks: [[PI / 2, 'π/2'], [-PI / 2, '−π/2']], fns: [{ f: Math.atan, color: 'g' }, { f: function () { return PI / 2; }, color: 'm', dash: '4 4', w: 1 }, { f: function () { return -PI / 2; }, color: 'm', dash: '4 4', w: 1 }], label: 'arctangent' }), R`y = tan⁻¹x: ℝ → (−π/2, π/2)`]
]);

var figAllied = (function () {
  var t = 35 * Math.PI / 180, c = Math.cos(t), s = Math.sin(t);
  var P = [[c, s, 'θ', 'ne', 'b'], [-c, s, 'π − θ', 'nw', 'g'], [-c, -s, 'π + θ', 'sw', 'o'], [c, -s, '2π − θ', 'se', 'r']];
  return D.plot({ w: 300, h: 300, x: [-1.6, 1.6], y: [-1.6, 0], eq: true, xticks: [], yticks: [],
    param: [{ fx: Math.cos, fy: Math.sin, t: [0, 2 * Math.PI], color: 'm', w: 1.2 }],
    segs: P.map(function (p) { return { x1: 0, y1: 0, x2: p[0], y2: p[1], color: p[4], w: 2 }; }).concat([{ x1: c, y1: s, x2: -c, y2: s, color: 'm', w: 1, dash: '3 3' }, { x1: -c, y1: s, x2: -c, y2: -s, color: 'm', w: 1, dash: '3 3' }, { x1: -c, y1: -s, x2: c, y2: -s, color: 'm', w: 1, dash: '3 3' }, { x1: c, y1: -s, x2: c, y2: s, color: 'm', w: 1, dash: '3 3' }]),
    pts: P.map(function (p) { return { x: p[0], y: p[1], label: p[2], pos: p[3], math: false, color: p[4], lcolor: p[4] }; }),
    label: 'Allied angles on the unit circle' });
})();

var figSolve = D.plot({ w: 400, h: 190, x: [-0.3, 4 * Math.PI + 0.4], y: [-1.3, 1.4], xticks: [[Math.PI / 6, 'π/6'], [5 * Math.PI / 6, '5π/6'], [13 * Math.PI / 6, '13π/6'], [17 * Math.PI / 6, '17π/6'], [4 * Math.PI, '4π']], yticks: [[0.5, '½'], [1, '1']],
  fns: [{ f: Math.sin, from: 0, to: 4 * Math.PI, color: 'b', w: 2 }, { f: function () { return 0.5; }, from: 0, to: 4 * Math.PI, color: 'o', w: 1.4, dash: '5 4' }],
  pts: [Math.PI / 6, 5 * Math.PI / 6, 13 * Math.PI / 6, 17 * Math.PI / 6].map(function (x) { return { x: x, y: 0.5, color: 'r' }; }),
  label: 'Solutions of sin x = one half' });

// ---------- chapter text ----------
JEE.book('maths', 'trigonometry', {
  intro: [
    R`Trigonometry began as the study of triangles, but its functions (sine, cosine, tangent…) describe anything periodic: waves, oscillations, rotations, alternating current. JEE uses trigonometry everywhere, from calculus to coordinate geometry.`,
    R`This chapter covers angle measurement, the trigonometric functions of any angle and their graphs, the identities (sum, multiple-angle, sum-to-product), trigonometric equations, and the inverse trigonometric functions.`
  ],
  sections: [
    { h: R`Degree and radian measure; length of an arc`, t: [1], blocks: [
      R`An angle is the amount of rotation of a ray about its initial point. One <b>degree</b> is 1/360 of a full turn (1° = 60′, 1′ = 60″). One <b>radian</b> is the angle subtended at the centre of a circle by an arc equal in length to the radius.`,
      { fig: figRadian, cap: R`1 radian is the angle at the centre when the arc equals the radius.` },
      R`A full turn is the circumference 2πr divided by r, i.e. 2π radians, so \[\pi\ \text{rad} = 180^\circ, \qquad 1\ \text{rad} = \frac{180^\circ}{\pi} \approx 57^\circ 16', \qquad 1^\circ = \frac{\pi}{180}\ \text{rad}.\] An arc of a circle of radius r subtending angle θ (radians) at the centre has length \(s = r\theta\); the sector has area \(\frac12 r^2\theta\).`,
      { ex: { q: R`Find the length of an arc of a circle of radius 10 cm that subtends 60° at the centre.`,
        steps: [R`60° = π/3 rad.`, R`s = 10 × π/3 = 10.47 cm.`], ans: R`≈ 10.47 cm` } },
      R`<b>Why radians?</b> Degrees are a human choice (360 parts in a circle), but radians come from the circle itself: an angle in radians is simply arc length ÷ radius. This makes formulas cleaner, \(s = r\theta\) has no conversion factor, and in calculus \(\dfrac{d}{dx}\sin x = \cos x\) is true only when x is in radians. So in JEE, an angle with no unit is in radians.`,
      { ex: { q: R`Convert 1.2 radians to degrees and minutes. A wheel turns at 360 revolutions per minute; find its angular speed in radians per second.`,
        steps: [R`\(1.2\times\dfrac{180°}{\pi} = 68.755°\), and 0.755° × 60 ≈ 45′.`, R`360 rev/min = 6 rev/s, and each revolution is 2π rad.`], ans: R`≈ 68° 45′; 12π rad/s` } },
      { ex: { q: R`Find the area of a sector of radius 6 cm with angle 2π/3 at the centre.`,
        steps: [R`\(\frac12r^2\theta = \frac12\times36\times\frac{2\pi}{3}\).`], ans: R`12π ≈ 37.7 cm²` } },
      { check: { q: R`Convert 225° to radians.`, ans: R`225 × π/180 = 5π/4.` } },
      R`<b>Why radians?</b> Degrees are an arbitrary choice (360 parts to a turn), while a radian is defined by the circle itself: the angle whose arc equals the radius. With radians, arc length is simply s = rθ and sector area is ½r²θ, with no conversion factors. Calculus depends on this too: the limit \(\dfrac{\sin x}{x} \to 1\) and the derivative \(\dfrac{d}{dx}\sin x = \cos x\) hold only when x is in radians. In JEE, an angle written without a degree sign is in radians.`,
      { ex: { q: R`The minute hand of a watch is 1.5 cm long. How far does its tip move in 40 minutes?`,
        steps: [R`In 60 minutes the hand turns 360°, so in 40 minutes it turns 240°, which is \(240 \times \dfrac{\pi}{180} = \dfrac{4\pi}{3}\) radians.`, R`Arc length \(s = r\theta = 1.5 \times \dfrac{4\pi}{3} = 2\pi\) cm.`], ans: R`2π ≈ 6.28 cm` } }
    ] },

    { h: R`Trigonometric functions of any angle; signs`, t: [1], blocks: [
      R`Place the angle θ at the centre of a <b>unit circle</b>, starting from the positive x-axis. If its terminal side meets the circle at P(x, y), then \(\cos\theta = x\), \(\sin\theta = y\), and \(\tan\theta = y/x\), \(\cot\theta = x/y\), \(\sec\theta = 1/x\), \(\csc\theta = 1/y\) (where defined).`,
      { fig: figUnit, cap: R`On the unit circle, cos θ and sin θ are the coordinates of P. "All Students Take Coffee" gives the positive functions in quadrants I–IV.` },
      { table: { head: [R`θ`, R`0`, R`π/6`, R`π/4`, R`π/3`, R`π/2`], rows: [
        [R`sin θ`, R`0`, R`1/2`, R`1/√2`, R`√3/2`, R`1`], [R`cos θ`, R`1`, R`√3/2`, R`1/√2`, R`1/2`, R`0`], [R`tan θ`, R`0`, R`1/√3`, R`1`, R`√3`, R`not defined`]] } },
      R`<b>Allied angles:</b> sin(−θ) = −sin θ, cos(−θ) = cos θ; for angles \(\frac{n\pi}{2} \pm \theta\): if n is odd, sin ↔ cos (tan ↔ cot); if n is even, the function stays the same; the sign is that of the original function in the quadrant where the angle lies (θ treated as acute). For example \(\sin(\pi - \theta) = \sin\theta\), \(\cos(\frac{\pi}{2} + \theta) = -\sin\theta\), \(\tan(\pi + \theta) = \tan\theta\).`,
      { fig: figAllied, cap: R`The points for θ, π − θ, π + θ and 2π − θ are mirror images of one another, so they share the same |sin| and |cos|; only the signs change. For example sin(π − θ) = sin θ but cos(π − θ) = −cos θ.` },
      R`<b>Reference angle method.</b> To find a trigonometric value of any angle: (1) subtract whole turns of 360° (2π); (2) find the acute angle the terminal side makes with the x-axis; (3) take the value for that acute angle; (4) attach the sign for the quadrant using ASTC.`,
      { ex: { q: R`Find sin 765° and cos(−1710°).`,
        steps: [R`765° = 2 × 360° + 45°, so sin 765° = sin 45° = 1/√2.`, R`cos(−1710°) = cos 1710° = cos(4 × 360° + 270°) = cos 270° = 0.`], ans: R`1/√2; 0` } },
      { ex: { q: R`If sin θ = 3/5 and θ lies in the second quadrant, find cos θ and tan θ. Also find \(\sin\left(-\frac{11\pi}{3}\right)\).`,
        steps: [R`cos²θ = 1 − 9/25 = 16/25; cos is negative in quadrant II, so cos θ = −4/5 and tan θ = −3/4.`, R`\(-\frac{11\pi}{3} + 2\cdot2\pi = \frac\pi3\), so the value is sin(π/3).`], ans: R`−4/5, −3/4; √3/2` } },
      { check: { q: R`In which quadrant are both sin θ and cos θ negative?`, ans: R`The third quadrant.` } },
      R`<b>Reducing any angle to an acute one.</b> To evaluate a ratio of a large or negative angle, first remove whole turns (multiples of 360° or 2π), then write what is left as 180° ± θ or 360° − θ with θ acute. The ratio of θ gives the size, and the quadrant of the original angle gives the sign. With 90° ± θ or 270° ± θ, the function also changes to its co-function: sin becomes cos, tan becomes cot and sec becomes csc.`
    ] },

    { h: R`Domain and range of trigonometric functions`, t: [1], blocks: [
      { table: { head: [R`Function`, R`Domain`, R`Range`], rows: [
        [R`sin x, cos x`, R`ℝ`, R`[−1, 1]`],
        [R`tan x, sec x`, R`ℝ − {(2n + 1)π/2}`, R`ℝ; (−∞, −1] ∪ [1, ∞)`],
        [R`cot x, csc x`, R`ℝ − {nπ}`, R`ℝ; (−∞, −1] ∪ [1, ∞)`]] } },
      R`<b>Range of a sin x + b cos x:</b> writing \(a\sin x + b\cos x = \sqrt{a^2 + b^2}\,\sin(x + \alpha)\) with \(\tan\alpha = b/a\), the range is \([-\sqrt{a^2 + b^2}, \sqrt{a^2 + b^2}]\).`,
      { ex: { q: R`Find the maximum and minimum values of 3 sin x + 4 cos x.`,
        steps: [R`√(9 + 16) = 5.`], ans: R`maximum 5, minimum −5` } },
      { ex: { q: R`Find the range of \(\sin^2x - \sin x + 1\).`,
        steps: [R`Put t = sin x, so t ∈ [−1, 1] and f = t² − t + 1 = (t − ½)² + ¾.`, R`Least value ¾ at t = ½; greatest value at the end farther from ½, t = −1: 1 + 1 + 1 = 3.`], ans: R`[3/4, 3]` } },
      { mistake: R`Treating sin x as if it could take any real value when finding a range. Substituting t = sin x is fine, but t is restricted to [−1, 1]; the minimum of the quadratic may lie outside that interval.` },
      { check: { q: R`What is the range of sec x?`, ans: R`(−∞, −1] ∪ [1, ∞).` } },
      { derive: R`Why \(a\sin x + b\cos x\) lies between \(\pm\sqrt{a^2 + b^2}\)`, steps: [R`Let \(r = \sqrt{a^2 + b^2}\) and choose α with \(\cos\alpha = a/r\), \(\sin\alpha = b/r\). This is possible because \((a/r)^2 + (b/r)^2 = 1\).`, R`Then \(a\sin x + b\cos x = r(\sin x\cos\alpha + \cos x\sin\alpha) = r\sin(x + \alpha)\).`, R`As x varies, \(\sin(x + \alpha)\) takes every value in [−1, 1], so the expression takes every value in [−r, r].`], open: false },
      R`The same trick handles expressions with a constant added, such as \(3\sin x + 4\cos x + 7\), whose range is [2, 12]. For quotients or squares, substitute t = sin x (or t = tan x) and remember the allowed values of t.`
    ] },

    { h: R`Periodicity and graphs`, t: [1], blocks: [
      R`A function is <b>periodic</b> with period T if f(x + T) = f(x) for all x, T being the least positive such number. sin, cos, sec, csc have period 2π; tan and cot have period π. The period of \(\sin(ax + b)\) is \(2\pi/|a|\); of \(\tan(ax + b)\) is \(\pi/|a|\); \(|\sin x|\) and \(\sin^2 x\) have period π.`,
      { fig: figGraphs, cap: R`Graphs of the main trigonometric functions over one or two periods.` },
      { ex: { q: R`Find the periods of (a) sin 2x + cos 3x (b) |sin x| + |cos x|.`,
        steps: [R`(a) sin 2x has period π and cos 3x has period 2π/3. The sum repeats when both do: the least common multiple of π and 2π/3 is 2π.`, R`(b) Shifting x by π/2 swaps |sin x| and |cos x|, leaving the sum unchanged, and no smaller shift works.`], ans: R`(a) 2π (b) π/2` } },
      R`Reading the graphs: sin x starts at 0 and rises to 1 at π/2; cos x is the same wave shifted left by π/2 (\(\cos x = \sin(x + \frac\pi2)\)); tan x rises through every multiple of π and has vertical asymptotes where cos x = 0. Multiplying x by a squeezes the wave and divides the period by |a|; multiplying the function by A stretches it vertically and changes the range to [−|A|, |A|].`,
      { check: { q: R`What is the period of sin 3x?`, ans: R`2π/3.` } },
      { fig: D.plot({ w: 400, h: 210, x: [-0.3, 2 * Math.PI + 0.4], y: [-2.6, 2.4], xticks: [[Math.PI / 2, 'π/2'], [Math.PI, 'π'], [3 * Math.PI / 2, '3π/2'], [2 * Math.PI, '2π']], yticks: [[1, '1'], [2, '2'], [-2, '−2']],
          fns: [{ f: Math.sin, color: 'm', w: 1.4, dash: '5 4' }, { f: function (x) { return 2 * Math.sin(2 * x); }, color: 'b', w: 2.4 }],
          texts: [{ x: 1.05, y: 2.25, s: 'y = 2 sin 2x', color: 'b', size: 11, anchor: 'start' }, { x: 3.25, y: -1.45, s: 'y = sin x', color: 'm', size: 11, anchor: 'start' }, { x: Math.PI / 2, y: -1.95, s: 'period π', color: 'g', size: 11 }],
          extra: function (X, Y) { return [D.arrow(X(0), Y(-2.35), X(Math.PI), Y(-2.35), { color: 'g', w: 1.4, head: 7, both: true })]; },
          label: 'Graph of y = 2 sin 2x compared with y = sin x' }), cap: R`y = 2 sin 2x (blue) against y = sin x (dashed). The factor 2 outside doubles the height (amplitude 2); the 2 inside squeezes the wave so that a full cycle takes only π.` },
      R`In general \(y = a\sin(bx + c) + d\) has <b>amplitude</b> |a|, <b>period</b> \(2\pi/|b|\), a horizontal shift of \(-c/b\) and a vertical shift of d, so its range is \([d - |a|,\ d + |a|]\). Reading these four numbers off an equation is often all a graph question needs.`,
      { ex: { q: R`Find the amplitude, period and range of \(y = 3\sin\left(2x - \dfrac\pi3\right) + 1\), and where its graph starts its first cycle.`,
        steps: [R`Amplitude 3; period \(2\pi/2 = \pi\).`, R`\(2x - \frac\pi3 = 2\left(x - \frac\pi6\right)\), so the basic wave is shifted π/6 to the right: the cycle starts at x = π/6.`, R`Range: 1 − 3 to 1 + 3.`], ans: R`Amplitude 3, period π, range [−2, 4], starts at x = π/6` } }
    ] },

    { h: R`Fundamental identities`, t: [0], blocks: [
      R`From \(x^2 + y^2 = 1\) on the unit circle: \[\sin^2\theta + \cos^2\theta = 1, \qquad 1 + \tan^2\theta = \sec^2\theta, \qquad 1 + \cot^2\theta = \csc^2\theta.\] Also \(\tan\theta = \sin\theta/\cos\theta\) and the reciprocal relations.`,
      { ex: { q: R`If \(\sec\theta + \tan\theta = 3\), find \(\sec\theta - \tan\theta\) and \(\sin\theta\).`,
        steps: [R`\((\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = 1\), so \(\sec\theta - \tan\theta = 1/3\).`, R`Adding: \(2\sec\theta = 10/3 \Rightarrow \sec\theta = 5/3\); subtracting: \(\tan\theta = 4/3\). So \(\sin\theta = \tan\theta/\sec\theta = 4/5\).`], ans: R`1/3; 4/5` } },
      { ex: { q: R`Prove that \((\sin\theta + \csc\theta)^2 + (\cos\theta + \sec\theta)^2 = 7 + \tan^2\theta + \cot^2\theta\).`,
        steps: [R`Expand: \(\sin^2\theta + \cos^2\theta + 2 + 2 + \csc^2\theta + \sec^2\theta\).`, R`\(= 1 + 4 + (1 + \cot^2\theta) + (1 + \tan^2\theta)\).`], ans: R`\(7 + \tan^2\theta + \cot^2\theta\)` } },
      { ex: { q: R`Eliminate θ from x = a cos θ, y = b sin θ.`,
        steps: [R`cos θ = x/a and sin θ = y/b; use sin²θ + cos²θ = 1.`], ans: R`\(\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1\) (an ellipse)` } },
      { check: { q: R`Simplify (1 − cos²θ)(1 + cot²θ).`, ans: R`sin²θ · csc²θ = 1.` } },
      { fig: D.plot({ w: 300, h: 260, x: [-1.3, 1.9], y: [-1.0, 0], eq: true, xticks: [], yticks: [], noOrigin: true,
          param: [{ fx: Math.cos, fy: Math.sin, t: [0, 2 * Math.PI], color: 'm', w: 1.2 }],
          segs: [{ x1: 1, y1: -0.6, x2: 1, y2: 1.55, color: 'm', w: 1, dash: '4 3' }, { x1: 0, y1: 0, x2: 1, y2: Math.tan(50 * Math.PI / 180), color: 'b', w: 2 }, { x1: Math.cos(50 * Math.PI / 180), y1: 0, x2: Math.cos(50 * Math.PI / 180), y2: Math.sin(50 * Math.PI / 180), color: 'o', w: 1.8 }, { x1: 0, y1: 0, x2: Math.cos(50 * Math.PI / 180), y2: 0, color: 'g', w: 2.4 }, { x1: 1, y1: 0, x2: 1, y2: Math.tan(50 * Math.PI / 180), color: 'r', w: 2.6 }],
          pts: [{ x: 0, y: 0, label: 'O', pos: 'sw', math: false }, { x: Math.cos(50 * Math.PI / 180), y: Math.sin(50 * Math.PI / 180), color: 'b', label: 'P', pos: 'nw', math: false }, { x: 1, y: 0, label: 'A', pos: 'se', math: false }, { x: 1, y: Math.tan(50 * Math.PI / 180), color: 'r', label: 'T', pos: 'e', math: false }],
          texts: [{ x: 0.32, y: -0.13, s: 'cos θ', color: 'g', size: 10 }, { x: 0.67, y: 0.25, s: 'sin θ', color: 'o', size: 10, anchor: 'start' }, { x: 1.07, y: 0.6, s: 'tan θ', color: 'r', size: 11, anchor: 'start' }, { x: 0.74, y: 1.1, s: 'sec θ', color: 'b', size: 11, anchor: 'end' }, { x: 0.22, y: 0.42, s: '1', size: 11, anchor: 'end' }, { x: 0.3, y: 0.11, s: 'θ', color: 'k', size: 11 }],
          extra: function (X, Y) { var r = X(0.2) - X(0), t = 50 * Math.PI / 180; return [D.path('M' + X(0.2) + ',' + Y(0) + ' A' + r + ',' + r + ' 0 0 0 ' + X(0.2 * Math.cos(t)) + ',' + Y(0.2 * Math.sin(t)), { color: 'k', w: 1.3 })]; },
          label: 'tan and sec on the unit circle' }), cap: R`On the unit circle, OP = 1 has legs cos θ and sin θ. The tangent at A meets OP extended at T, with AT = tan θ and OT = sec θ. Pythagoras in the two right triangles gives sin²θ + cos²θ = 1 and 1 + tan²θ = sec²θ.` },
      R`The three Pythagorean identities are really one identity. Dividing \(\sin^2\theta + \cos^2\theta = 1\) by \(\cos^2\theta\) gives \(\tan^2\theta + 1 = \sec^2\theta\); dividing by \(\sin^2\theta\) gives \(1 + \cot^2\theta = \csc^2\theta\). The figure shows the second one directly as a right triangle with legs 1 and tan θ.`,
      R`<b>Strategy for proving identities.</b> Start from the more complicated side and work towards the simpler one; if stuck, write everything in terms of sin and cos; and look for a factor such as \(1 - \sin\theta\) that can be completed to \(1 - \sin^2\theta = \cos^2\theta\) by multiplying top and bottom by its partner. Never treat the identity as an equation and "do the same to both sides": that assumes what you are trying to prove.`,
      { ex: { q: R`Prove that \(\dfrac{1 + \sin\theta}{\cos\theta} = \dfrac{\cos\theta}{1 - \sin\theta}\).`,
        steps: [R`Multiply the top and bottom of the left side by \(1 - \sin\theta\): \(\dfrac{(1 + \sin\theta)(1 - \sin\theta)}{\cos\theta(1 - \sin\theta)} = \dfrac{1 - \sin^2\theta}{\cos\theta(1 - \sin\theta)}\).`, R`The numerator is \(\cos^2\theta\); cancel one factor of \(\cos\theta\).`], ans: R`Both sides equal \(\dfrac{\cos\theta}{1 - \sin\theta}\)` } },
      { ex: { q: R`If \(\sin\theta + \sin^2\theta = 1\), find \(\cos^2\theta + \cos^4\theta\).`,
        steps: [R`From the given relation, \(\sin\theta = 1 - \sin^2\theta = \cos^2\theta\).`, R`So \(\cos^2\theta + \cos^4\theta = \sin\theta + \sin^2\theta = 1\).`], ans: R`1` } }
    ] },

    { h: R`Addition and subtraction formulae`, t: [0], blocks: [
      R`\[\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B, \qquad \cos(A \pm B) = \cos A\cos B \mp \sin A\sin B,\] \[\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}.\]`,
      { derive: R`Proof of cos(A − B)`, steps: [R`Take points P(cos A, sin A) and Q(cos B, sin B) on the unit circle; the angle POQ is A − B.`, R`Distance² PQ² = (cos A − cos B)² + (sin A − sin B)² = 2 − 2(cos A cos B + sin A sin B).`, R`By the cosine rule in triangle POQ, PQ² = 1 + 1 − 2cos(A − B). Comparing gives cos(A − B) = cos A cos B + sin A sin B; the others follow.`] },
      R`Useful results: \(\sin(A + B)\sin(A - B) = \sin^2A - \sin^2B\); \(\cos(A + B)\cos(A - B) = \cos^2A - \sin^2B\); \(\tan(\frac\pi4 + A) = \frac{1 + \tan A}{1 - \tan A}\).`,
      { ex: { q: R`Find sin 75° and tan 15°.`,
        steps: [R`sin 75° = sin(45° + 30°) = (1/√2)(√3/2) + (1/√2)(1/2) = (√6 + √2)/4 ≈ 0.966.`, R`tan 15° = tan(45° − 30°) = (1 − 1/√3)/(1 + 1/√3) = 2 − √3.`], ans: R`(√6 + √2)/4; 2 − √3` } },
      { ex: { q: R`Prove that tan 3A tan 2A tan A = tan 3A − tan 2A − tan A.`,
        steps: [R`3A = 2A + A, so \(\tan3A = \dfrac{\tan2A + \tan A}{1 - \tan2A\tan A}\).`, R`Cross-multiply: \(\tan3A - \tan3A\tan2A\tan A = \tan2A + \tan A\), and rearrange.`], ans: R`Proved` } },
      { tip: R`When an angle is the sum of two others (3A = 2A + A, 45° = A + B), write the addition formula for it and cross-multiply. Many "prove that" questions are just that one step.` },
      { check: { q: R`If A + B = 45°, find (1 + tan A)(1 + tan B).`, ans: R`2 (since tan A + tan B + tan A tan B = 1).` } },
      { derive: R`sin(A + B) from cos(A − B)`, steps: [R`Use \(\sin x = \cos(90° - x)\): \(\sin(A + B) = \cos\big((90° - A) - B\big)\).`, R`Apply the cos(A − B) formula: \(= \cos(90° - A)\cos B + \sin(90° - A)\sin B = \sin A\cos B + \cos A\sin B\).`, R`Replace B by −B (cos is even, sin is odd) to get \(\sin(A - B) = \sin A\cos B - \cos A\sin B\).`], open: false },
      { derive: R`tan(A + B)`, steps: [R`\(\tan(A + B) = \dfrac{\sin A\cos B + \cos A\sin B}{\cos A\cos B - \sin A\sin B}\).`, R`Divide the numerator and denominator by \(\cos A\cos B\): \(= \dfrac{\tan A + \tan B}{1 - \tan A\tan B}\).`, R`This needs \(\cos A\), \(\cos B\) and \(\cos(A + B)\) to be non-zero; when \(\tan A\tan B = 1\), A + B is an odd multiple of 90° and tan(A + B) is undefined.`], open: false },
      { h3: R`Sine and cosine rules` },
      R`The addition formulae have a natural partner in the geometry of triangles. In triangle ABC, write a, b, c for the sides opposite the angles A, B, C.`,
      { fig: D.svg(320, 200, [
          D.poly([[40, 170], [280, 170], [110, 40]], { closed: true, color: 'b', w: 2 }),
          D.line(110, 40, 110, 170, { color: 'o', w: 1.4, dash: '4 3' }),
          D.poly([[110, 160], [120, 160], [120, 170]], { color: 'o', w: 1.2 }),
          D.text(30, 182, 'A', { bold: true }), D.text(290, 182, 'B', { bold: true }), D.text(110, 26, 'C', { bold: true }),
          D.text(195, 186, 'c', { color: 'b', size: 13 }), D.text(64, 98, 'b', { color: 'b', size: 13, anchor: 'end' }), D.text(204, 98, 'a', { color: 'b', size: 13, anchor: 'start' }),
          D.text(115, 118, 'h', { color: 'o', size: 13, anchor: 'start' }), D.text(110, 186, 'D', { color: 'o', size: 11 })
        ], 'Triangle with altitude for the sine and cosine rules'), cap: R`The altitude h from C can be computed from either side: h = b sin A = a sin B. That single observation is the sine rule.` },
      { derive: R`Sine rule and cosine rule`, steps: [R`<b>Sine rule.</b> In the figure, \(h = b\sin A\) (triangle ADC) and \(h = a\sin B\) (triangle BDC). So \(\dfrac{a}{\sin A} = \dfrac{b}{\sin B}\); using the altitude from A in the same way brings in \(\dfrac{c}{\sin C}\).`, R`<b>Cosine rule.</b> Place A at the origin with AB along the x-axis, so B = (c, 0) and C = (b cos A, b sin A).`, R`Then \(a^2 = BC^2 = (b\cos A - c)^2 + b^2\sin^2A = b^2(\cos^2A + \sin^2A) - 2bc\cos A + c^2\).`, R`So \(a^2 = b^2 + c^2 - 2bc\cos A\), and similarly for the other sides. (This proof uses only coordinates, so it is fair to use the cosine rule in the proof of cos(A − B) above.)`], open: false },
      { ex: { q: R`In triangle ABC, b = 3, c = 5 and A = 60°. Find a. In another triangle, a = 4, A = 30° and B = 45°; find b.`,
        steps: [R`Cosine rule: \(a^2 = 9 + 25 - 2\cdot3\cdot5\cdot\tfrac12 = 19\), so \(a = \sqrt{19}\).`, R`Sine rule: \(b = \dfrac{a\sin B}{\sin A} = \dfrac{4\cdot\frac{1}{\sqrt2}}{\frac12} = 4\sqrt2\).`], ans: R`\(a = \sqrt{19}\); \(b = 4\sqrt2\)` } }
    ] },

    { h: R`Multiple and sub-multiple angle formulae`, t: [0], blocks: [
      { points: [R`\(\sin 2A = 2\sin A\cos A = \dfrac{2\tan A}{1 + \tan^2A}\)`, R`\(\cos 2A = \cos^2A - \sin^2A = 2\cos^2A - 1 = 1 - 2\sin^2A = \dfrac{1 - \tan^2A}{1 + \tan^2A}\)`, R`\(\tan 2A = \dfrac{2\tan A}{1 - \tan^2A}\)`, R`\(\sin 3A = 3\sin A - 4\sin^3A\), \(\cos 3A = 4\cos^3A - 3\cos A\), \(\tan 3A = \dfrac{3\tan A - \tan^3A}{1 - 3\tan^2A}\)`, R`Half angles: \(\sin^2\frac A2 = \frac{1 - \cos A}{2}\), \(\cos^2\frac A2 = \frac{1 + \cos A}{2}\), \(\tan\frac A2 = \frac{\sin A}{1 + \cos A} = \frac{1 - \cos A}{\sin A}\)`] },
      { ex: { q: R`Find sin 18°.`,
        steps: [R`Let θ = 18°: 5θ = 90° ⟹ 2θ = 90° − 3θ ⟹ sin 2θ = cos 3θ.`, R`2 sin θ cos θ = 4cos³θ − 3 cos θ ⟹ 2 sin θ = 4(1 − sin²θ) − 3 ⟹ 4sin²θ + 2 sin θ − 1 = 0.`, R`sin θ = (−2 + √20)/8 (positive root).`], ans: R`sin 18° = (√5 − 1)/4; similarly cos 36° = (√5 + 1)/4` } },
      { tip: R`\(\cos A\cos 2A\cos 4A \cdots \cos 2^{n-1}A = \dfrac{\sin 2^nA}{2^n\sin A}\); e.g. cos 20° cos 40° cos 80° = 1/8.` },
      { ex: { q: R`If cos A = 3/5 and A is acute, find sin 2A, cos 2A and tan(A/2).`,
        steps: [R`sin A = 4/5. sin 2A = 2 · (4/5)(3/5) = 24/25.`, R`cos 2A = 2cos²A − 1 = 18/25 − 1 = −7/25.`, R`\(\tan\frac A2 = \dfrac{1 - \cos A}{\sin A} = \dfrac{2/5}{4/5}\).`], ans: R`24/25, −7/25, 1/2` } },
      { ex: { q: R`Show that cos 20° cos 40° cos 80° = 1/8.`,
        steps: [R`Multiply and divide by 2 sin 20°: 2 sin 20° cos 20° = sin 40°.`, R`Then 2 sin 40° cos 40° = sin 80°, and 2 sin 80° cos 80° = sin 160° = sin 20°. So the product is \(\dfrac{\sin 20°}{8\sin20°}\).`], ans: R`1/8` } },
      { check: { q: R`If tan A = 1/2, find tan 2A.`, ans: R`(1)/(1 − 1/4) = 4/3.` } },
      { derive: R`The three forms of cos 2A`, steps: [R`Put B = A in \(\cos(A + B) = \cos A\cos B - \sin A\sin B\): \(\cos2A = \cos^2A - \sin^2A\).`, R`Replace \(\sin^2A\) by \(1 - \cos^2A\): \(\cos2A = 2\cos^2A - 1\). Replace \(\cos^2A\) by \(1 - \sin^2A\) instead: \(\cos2A = 1 - 2\sin^2A\).`, R`Read backwards, these give the <b>half-angle</b> (power-reducing) forms \(\cos^2A = \dfrac{1 + \cos2A}{2}\) and \(\sin^2A = \dfrac{1 - \cos2A}{2}\), which are essential in integration.`], open: false },
      R`Choosing the right form of cos 2A is half of many problems. If the expression contains only cos A, use \(2\cos^2A - 1\); if only sin A, use \(1 - 2\sin^2A\); and in a fraction such as \(\dfrac{1 - \cos2A}{\sin2A}\), the 1 cancels against the 1 in \(1 - 2\sin^2A\), leaving \(\dfrac{2\sin^2A}{2\sin A\cos A} = \tan A\).`,
      { ex: { q: R`Prove that \(\dfrac{\sin2A}{1 + \cos2A} = \tan A\), and hence find tan 15°.`,
        steps: [R`\(\dfrac{2\sin A\cos A}{1 + (2\cos^2A - 1)} = \dfrac{2\sin A\cos A}{2\cos^2A} = \tan A\).`, R`With A = 15°: \(\tan15° = \dfrac{\sin30°}{1 + \cos30°} = \dfrac{1/2}{1 + \sqrt3/2} = \dfrac{1}{2 + \sqrt3} = 2 - \sqrt3\).`], ans: R`Proved; tan 15° = 2 − √3 (as found earlier by the subtraction formula)` } }
    ] },

    { h: R`Sum-to-product and product-to-sum formulae`, t: [0], blocks: [
      R`<b>Product to sum:</b> \(2\sin A\cos B = \sin(A + B) + \sin(A - B)\); \(2\cos A\cos B = \cos(A + B) + \cos(A - B)\); \(2\sin A\sin B = \cos(A - B) - \cos(A + B)\).`,
      R`<b>Sum to product:</b> \[\sin C + \sin D = 2\sin\tfrac{C + D}{2}\cos\tfrac{C - D}{2}, \qquad \sin C - \sin D = 2\cos\tfrac{C + D}{2}\sin\tfrac{C - D}{2},\] \[\cos C + \cos D = 2\cos\tfrac{C + D}{2}\cos\tfrac{C - D}{2}, \qquad \cos C - \cos D = -2\sin\tfrac{C + D}{2}\sin\tfrac{C - D}{2}.\]`,
      { ex: { q: R`Prove that \(\dfrac{\sin 5x + \sin 3x}{\cos 5x + \cos 3x} = \tan 4x\).`,
        steps: [R`Numerator = 2 sin 4x cos x; denominator = 2 cos 4x cos x.`], ans: R`ratio = tan 4x` } },
      { ex: { q: R`Show that cos 20° + cos 100° + cos 140° = 0.`,
        steps: [R`cos 100° + cos 140° = 2 cos 120° cos 20° = 2(−½) cos 20° = −cos 20°.`], ans: R`The sum is 0` } },
      { ex: { q: R`Show that sin 10° sin 50° sin 70° = 1/8.`,
        steps: [R`sin 50° sin 70° = ½[cos 20° − cos 120°] = ½ cos 20° + ¼.`, R`Multiply by sin 10°: ½ sin 10° cos 20° + ¼ sin 10° = ¼[sin 30° − sin 10°] + ¼ sin 10° = ¼ sin 30°.`], ans: R`1/8` } },
      { tip: R`Products like sin θ sin(60° − θ) sin(60° + θ) = ¼ sin 3θ and cos θ cos(60° − θ) cos(60° + θ) = ¼ cos 3θ make such questions one-liners: with θ = 10°, ¼ sin 30° = 1/8.` },
      { check: { q: R`Write 2 sin 3x cos x as a sum.`, ans: R`sin 4x + sin 2x.` } },
      { derive: R`Where the sum-to-product formulae come from`, steps: [R`Add the expansions of sin(A + B) and sin(A − B): the cos A sin B terms cancel, leaving \(\sin(A + B) + \sin(A - B) = 2\sin A\cos B\). The other product-to-sum formulae come the same way.`, R`Now put A + B = C and A − B = D, so \(A = \dfrac{C + D}{2}\) and \(B = \dfrac{C - D}{2}\).`, R`The first formula becomes \(\sin C + \sin D = 2\sin\dfrac{C + D}{2}\cos\dfrac{C - D}{2}\); the others follow in the same way.`], open: false },
      R`Use sum-to-product when a sum or difference must be <b>factorised</b> (to solve an equation or simplify a fraction), and product-to-sum when a product must be <b>integrated</b> or added term by term. Pair the terms so that the half-sums and half-differences come out as convenient angles.`,
      { ex: { q: R`Prove that \(\sin A + \sin3A + \sin5A = \sin3A\,(1 + 2\cos2A)\).`,
        steps: [R`Pair the outer terms: \(\sin5A + \sin A = 2\sin3A\cos2A\).`, R`Add the middle term: \(\sin3A + 2\sin3A\cos2A = \sin3A(1 + 2\cos2A)\).`], ans: R`Proved` } }
    ] },

    { h: R`Principal and general solutions`, t: [3], blocks: [
      R`Solutions of a trigonometric equation in [0, 2π) are <b>principal solutions</b>; the expression giving all solutions (with an integer n) is the <b>general solution</b>:`,
      { table: { head: [R`Equation`, R`General solution (n ∈ ℤ)`], rows: [
        [R`sin x = 0`, R`x = nπ`], [R`cos x = 0`, R`x = (2n + 1)π/2`], [R`tan x = 0`, R`x = nπ`],
        [R`sin x = sin α`, R`x = nπ + (−1)ⁿα`], [R`cos x = cos α`, R`x = 2nπ ± α`], [R`tan x = tan α`, R`x = nπ + α`],
        [R`sin²x = sin²α (or cos², tan²)`, R`x = nπ ± α`]] } },
      { ex: { q: R`Find the principal and general solutions of sin x = √3/2.`,
        steps: [R`sin x = sin(π/3): principal solutions π/3 and 2π/3.`], ans: R`x = nπ + (−1)ⁿπ/3` } },
      { fig: figSolve, cap: R`The line y = ½ cuts the sine curve twice in every period of 2π: at π/6 and 5π/6, then again 2π later, and so on. The general solution x = nπ + (−1)ⁿπ/6 lists all of them.` },
      { ex: { q: R`Find the general solutions of cos x = −1/2 and of sin 2x = sin x.`,
        steps: [R`cos x = cos(2π/3), so x = 2nπ ± 2π/3.`, R`sin 2x − sin x = sin x(2 cos x − 1) = 0: sin x = 0 or cos x = ½.`], ans: R`2nπ ± 2π/3; x = nπ or x = 2nπ ± π/3` } },
      { check: { q: R`Find the general solution of tan x = −1.`, ans: R`x = nπ − π/4.` } },
      { derive: R`Why sin x = sin α gives x = nπ + (−1)ⁿα`, steps: [R`\(\sin x - \sin\alpha = 2\cos\dfrac{x + \alpha}{2}\sin\dfrac{x - \alpha}{2} = 0\).`, R`Either \(\sin\frac{x - \alpha}{2} = 0\), giving \(x = 2k\pi + \alpha\), or \(\cos\frac{x + \alpha}{2} = 0\), giving \(x = (2k + 1)\pi - \alpha\).`, R`Even multiples of π come with +α and odd multiples with −α; both cases are captured by \(x = n\pi + (-1)^n\alpha\).`], open: false },
      R`Similarly \(\cos x - \cos\alpha = -2\sin\frac{x + \alpha}{2}\sin\frac{x - \alpha}{2}\) gives \(x = 2n\pi \pm \alpha\), and tan x = tan α gives \(x = n\pi + \alpha\) because tan has period π. Any value of α that works may be used; the general solution describes the same set of angles.`
    ] },

    { h: R`Solving trigonometric equations`, t: [3], blocks: [
      { points: [R`Reduce to a single function (often a quadratic in sin x or cos x) and solve.`, R`Factorise: if f(x)g(x) = 0, solve f = 0 and g = 0 separately.`, R`For a sin x + b cos x = c, divide by √(a² + b²) to get sin(x + α) = c/√(a² + b²) (solutions only if |c| ≤ √(a² + b²)).`, R`Check that solutions do not make any term undefined, and do not cancel factors (you may lose roots).`] },
      { ex: { q: R`Solve 2cos²x + 3 sin x = 0.`,
        steps: [R`2(1 − sin²x) + 3 sin x = 0 ⟹ 2sin²x − 3 sin x − 2 = 0 ⟹ (2 sin x + 1)(sin x − 2) = 0.`, R`sin x = 2 is impossible; sin x = −1/2 = sin(−π/6).`], ans: R`x = nπ + (−1)ⁿ(−π/6), i.e. nπ − (−1)ⁿπ/6` } },
      { ex: { q: R`Solve sin x + cos x = 1.`,
        steps: [R`Divide by √2: sin(x + π/4) = 1/√2 = sin(π/4).`, R`x + π/4 = nπ + (−1)ⁿπ/4.`], ans: R`x = 2nπ or x = 2nπ + π/2` } },
      { ex: { q: R`Solve sin 2x + cos x = 0.`,
        steps: [R`2 sin x cos x + cos x = cos x(2 sin x + 1) = 0.`, R`cos x = 0 gives x = (2n + 1)π/2; sin x = −½ gives x = nπ + (−1)ⁿ(−π/6).`], ans: R`x = (2n + 1)π/2 or x = nπ − (−1)ⁿπ/6` } },
      { ex: { q: R`Solve √3 cos x + sin x = √2.`,
        steps: [R`Divide by √(3 + 1) = 2: \(\sin\left(x + \frac\pi3\right) = \frac{1}{\sqrt2}\).`, R`\(x + \frac\pi3 = n\pi + (-1)^n\frac\pi4\).`], ans: R`\(x = n\pi + (-1)^n\dfrac\pi4 - \dfrac\pi3\)` } },
      { mistake: R`Dividing both sides by cos x (or sin x) to simplify. In sin 2x + cos x = 0, dividing by cos x throws away all the solutions with cos x = 0. Factorise instead.` },
      { check: { q: R`How many solutions does sin x = 1/2 have in [0, 2π]?`, ans: R`Two: π/6 and 5π/6.` } },
      R`<b>Squaring creates extra roots.</b> If you square an equation such as \(\sin x + \cos x = 1\) to get \(1 + \sin2x = 1\), you also pick up the solutions of \(\sin x + \cos x = -1\). Either avoid squaring (as in the method above) or check each family of answers in the original equation.`,
      { ex: { q: R`Solve \(\tan x + \sec x = \sqrt3\) for \(0 \le x < 2\pi\).`,
        steps: [R`Write in sin and cos: \(\dfrac{\sin x + 1}{\cos x} = \sqrt3\), so \(\sqrt3\cos x - \sin x = 1\), i.e. \(\cos\left(x + \frac\pi6\right) = \frac12\).`, R`\(x + \frac\pi6 = \frac\pi3\) or \(\frac{5\pi}{3}\) (within range), so \(x = \frac\pi6\) or \(x = \frac{3\pi}{2}\).`, R`At \(x = \frac{3\pi}{2}\), tan x and sec x are undefined, so reject it.`], ans: R`x = π/6 only` } },
      R`After solving, always check that each answer keeps every term of the original equation defined. Answers that make a denominator zero, or put tan x or sec x at an odd multiple of π/2, must be removed, as in the example above.`
    ] },

    { h: R`Inverse trigonometric functions: domains and principal branches`, t: [2], blocks: [
      R`Trigonometric functions are not one-one on ℝ, so we restrict them to an interval where they are bijective (the <b>principal value branch</b>) and invert:`,
      { table: { head: [R`Function`, R`Domain`, R`Range (principal value branch)`], rows: [
        [R`sin⁻¹x`, R`[−1, 1]`, R`[−π/2, π/2]`], [R`cos⁻¹x`, R`[−1, 1]`, R`[0, π]`], [R`tan⁻¹x`, R`ℝ`, R`(−π/2, π/2)`],
        [R`cot⁻¹x`, R`ℝ`, R`(0, π)`], [R`sec⁻¹x`, R`ℝ − (−1, 1)`, R`[0, π] − {π/2}`], [R`csc⁻¹x`, R`ℝ − (−1, 1)`, R`[−π/2, π/2] − {0}`]] } },
      { mistake: R`Confusing sin⁻¹x with 1/sin x. The inverse function sin⁻¹x is an angle; (sin x)⁻¹ = csc x.` },
      R`Why these particular branches? Each one is the longest interval containing the acute angles [0, π/2] on which the function takes every value of its range exactly once. sin x does this on [−π/2, π/2]; cos x cannot (it repeats values there), so it uses [0, π] instead.`,
      { ex: { q: R`Find the domain of \(\sin^{-1}(2x - 1)\), and the principal values of \(\tan^{-1}(-\sqrt3)\) and \(\sec^{-1}(-2)\).`,
        steps: [R`−1 ≤ 2x − 1 ≤ 1 gives 0 ≤ x ≤ 1.`, R`tan(−π/3) = −√3, and −π/3 lies in (−π/2, π/2).`, R`sec θ = −2 means cos θ = −½, and in [0, π] that is θ = 2π/3.`], ans: R`[0, 1]; −π/3; 2π/3` } },
      { check: { q: R`Find the principal value of cos⁻¹(−1/2).`, ans: R`2π/3.` } },
      R`<b>Compositions such as cos(sin⁻¹x).</b> Draw a right triangle for the inner angle. If θ = sin⁻¹x with 0 < x < 1, take the opposite side x and hypotenuse 1; the adjacent side is \(\sqrt{1 - x^2}\). Every other ratio of θ can now be read off, and the signs extend the result to negative x because θ lies in \([-\frac\pi2, \frac\pi2]\), where cos θ ≥ 0.`,
      { ex: { q: R`Simplify \(\cos(\sin^{-1}x)\) and \(\tan(\sin^{-1}x)\) for −1 < x < 1.`,
        steps: [R`Let θ = sin⁻¹x, so sin θ = x and θ lies in \((-\frac\pi2, \frac\pi2)\), where cos θ > 0.`, R`\(\cos\theta = \sqrt{1 - \sin^2\theta} = \sqrt{1 - x^2}\) (positive root).`, R`\(\tan\theta = \dfrac{\sin\theta}{\cos\theta} = \dfrac{x}{\sqrt{1 - x^2}}\).`], ans: R`\(\sqrt{1 - x^2}\); \(\dfrac{x}{\sqrt{1 - x^2}}\)` } }
    ] },

    { h: R`Graphs of inverse trigonometric functions`, t: [2], blocks: [
      R`The graph of each inverse function is the reflection in the line y = x of the principal branch of the original function.`,
      { fig: figInverse, cap: R`sin⁻¹x and tan⁻¹x are increasing; cos⁻¹x is decreasing. tan⁻¹x approaches ±π/2 asymptotically.` },
      R`The graph of \(\sin^{-1}x\) starts at (−1, −π/2), passes through the origin and ends at (1, π/2): it exists only for |x| ≤ 1. \(\cos^{-1}x\) falls from (−1, π) to (1, 0), crossing the y-axis at π/2. \(\tan^{-1}x\) is defined for all x and flattens out towards the horizontal asymptotes y = ±π/2. Reading values off these graphs is a quick way to check principal values.`,
      { check: { q: R`Is sin⁻¹x an odd function?`, ans: R`Yes: sin⁻¹(−x) = −sin⁻¹x.` } },
      R`Reading the graphs gives the properties quickly: sin⁻¹x and tan⁻¹x are odd (symmetric about O), cos⁻¹x and cot⁻¹x are not, and the graphs of sin⁻¹x and cos⁻¹x are reflections of each other in the horizontal line y = π/4, which is another way of seeing that they add up to π/2.`
    ] },

    { h: R`Properties of inverse trigonometric functions`, t: [2], blocks: [
      { points: [
        R`\(\sin(\sin^{-1}x) = x\) for x ∈ [−1, 1]; \(\sin^{-1}(\sin x) = x\) only for x ∈ [−π/2, π/2] (similarly for others in their branches).`,
        R`\(\sin^{-1}(-x) = -\sin^{-1}x\), \(\tan^{-1}(-x) = -\tan^{-1}x\), but \(\cos^{-1}(-x) = \pi - \cos^{-1}x\), \(\cot^{-1}(-x) = \pi - \cot^{-1}x\).`,
        R`\(\sin^{-1}x + \cos^{-1}x = \dfrac{\pi}{2}\), \(\tan^{-1}x + \cot^{-1}x = \dfrac{\pi}{2}\), \(\sec^{-1}x + \csc^{-1}x = \dfrac{\pi}{2}\).`,
        R`\(\sin^{-1}\frac1x = \csc^{-1}x\), \(\cos^{-1}\frac1x = \sec^{-1}x\), \(\tan^{-1}\frac1x = \cot^{-1}x\) (x > 0).`,
        R`\(\tan^{-1}x + \tan^{-1}y = \tan^{-1}\dfrac{x + y}{1 - xy}\) (xy < 1); \(\tan^{-1}x - \tan^{-1}y = \tan^{-1}\dfrac{x - y}{1 + xy}\).`,
        R`\(2\tan^{-1}x = \sin^{-1}\dfrac{2x}{1 + x^2} = \cos^{-1}\dfrac{1 - x^2}{1 + x^2} = \tan^{-1}\dfrac{2x}{1 - x^2}\) (for |x| < 1).`
      ] },
      { ex: { q: R`Show that \(\tan^{-1}\frac12 + \tan^{-1}\frac13 = \frac\pi4\).`,
        steps: [R`xy = 1/6 < 1: \(\tan^{-1}\dfrac{1/2 + 1/3}{1 - 1/6} = \tan^{-1}1\).`], ans: R`π/4` } },
      { ex: { q: R`Evaluate \(\sin^{-1}(\sin\frac{2\pi}{3})\).`,
        steps: [R`2π/3 is not in [−π/2, π/2]; sin(2π/3) = sin(π/3), and π/3 is in the branch.`], ans: R`π/3 (not 2π/3)` } },
      { ex: { q: R`Evaluate \(\tan^{-1}2 + \tan^{-1}3\).`,
        steps: [R`Here xy = 6 > 1, so the formula needs a correction: \(\tan^{-1}x + \tan^{-1}y = \pi + \tan^{-1}\dfrac{x + y}{1 - xy}\) for x, y > 0.`, R`\(\pi + \tan^{-1}\dfrac{5}{-5} = \pi - \dfrac\pi4\).`], ans: R`3π/4 (both angles are between π/4 and π/2, so the sum must exceed π/2)` } },
      { ex: { q: R`Solve \(\tan^{-1}2x + \tan^{-1}3x = \dfrac\pi4\).`,
        steps: [R`\(\dfrac{5x}{1 - 6x^2} = 1 \Rightarrow 6x^2 + 5x - 1 = 0 \Rightarrow x = \frac16\) or x = −1.`, R`x = −1 makes the left side negative (−3π/4), so it is rejected.`], ans: R`x = 1/6` } },
      { ex: { q: R`Express \(\sin^{-1}\frac35 + \sin^{-1}\frac{8}{17}\) as a single inverse sine.`,
        steps: [R`sin(A + B) = sin A cos B + cos A sin B with cos A = 4/5, cos B = 15/17.`, R`\(\frac35\cdot\frac{15}{17} + \frac45\cdot\frac{8}{17} = \frac{77}{85}\).`], ans: R`\(\sin^{-1}\dfrac{77}{85}\)` } },
      { check: { q: R`Find cos(sin⁻¹(3/5)).`, ans: R`4/5.` } },
      { derive: R`Why \(\sin^{-1}x + \cos^{-1}x = \dfrac\pi2\)`, steps: [R`Let \(\theta = \sin^{-1}x\), so \(x = \sin\theta\) with \(\theta \in [-\frac\pi2, \frac\pi2]\).`, R`Then \(x = \cos\left(\frac\pi2 - \theta\right)\), and \(\frac\pi2 - \theta\) lies in [0, π], the principal branch of cos⁻¹.`, R`So \(\cos^{-1}x = \frac\pi2 - \theta\), which is the identity.`], open: false },
      { derive: R`The tan⁻¹ addition formula and its condition`, steps: [R`Let \(A = \tan^{-1}x\) and \(B = \tan^{-1}y\), both in \((-\frac\pi2, \frac\pi2)\). Then \(\tan(A + B) = \dfrac{x + y}{1 - xy}\).`, R`If xy < 1, then A + B also lies in \((-\frac\pi2, \frac\pi2)\) (for x, y > 0 this is because tan A < cot B = tan(π/2 − B)), so \(A + B = \tan^{-1}\dfrac{x + y}{1 - xy}\).`, R`If xy > 1 with x, y > 0, then A + B > π/2 and the principal value is off by π: \(A + B = \pi + \tan^{-1}\dfrac{x + y}{1 - xy}\).`], open: false },
      { fig: D.plot({ w: 400, h: 210, x: [-2 * Math.PI - 0.3, 2 * Math.PI + 0.5], y: [-2.0, 2.3], xticks: [[-2 * Math.PI, '−2π'], [-Math.PI, '−π'], [Math.PI / 2, 'π/2'], [Math.PI, 'π'], [2 * Math.PI, '2π']], yticks: [[Math.PI / 2, 'π/2'], [-Math.PI / 2, '−π/2']],
          fns: [{ f: function (x) { return Math.asin(Math.sin(x)); }, color: 'b', w: 2, steps: 800 }, { f: function (x) { return x; }, from: -Math.PI / 2, to: Math.PI / 2, color: 'o', w: 3.2 }],
          segs: [{ x1: 2 * Math.PI / 3, y1: 0, x2: 2 * Math.PI / 3, y2: Math.PI / 3, color: 'r', w: 1, dash: '3 3' }],
          pts: [{ x: 2 * Math.PI / 3, y: Math.PI / 3, color: 'r' }],
          texts: [{ x: -6.1, y: 2.05, s: 'y = sin⁻¹(sin x)', color: 'b', size: 11, anchor: 'start' }, { x: 1.0, y: 0.35, s: 'y = x', color: 'o', size: 11, anchor: 'start' }, { x: 2.35, y: 1.35, s: '(2π/3, π/3)', color: 'r', size: 10, anchor: 'start' }],
          label: 'Graph of y = arcsin(sin x)' }), cap: R`y = sin⁻¹(sin x) agrees with y = x only on [−π/2, π/2] (orange). Elsewhere it zigzags between −π/2 and π/2, so for example sin⁻¹(sin 2π/3) = π/3, not 2π/3.` },
      R`To simplify \(\sin^{-1}(\sin x)\) for x outside the principal branch, find the angle in \([-\frac\pi2, \frac\pi2]\) with the same sine. On \([\frac\pi2, \frac{3\pi}{2}]\) the graph above is the line \(y = \pi - x\); on \([-\frac{3\pi}{2}, -\frac\pi2]\) it is \(y = -\pi - x\).`,
      { ex: { q: R`Evaluate \(\sin^{-1}(\sin 3)\) and \(\cos^{-1}(\cos 5)\) (angles in radians).`,
        steps: [R`3 lies in \([\frac\pi2, \frac{3\pi}{2}]\), where \(\sin^{-1}(\sin x) = \pi - x\): the value is \(\pi - 3 \approx 0.14\).`, R`5 lies in \([\pi, 2\pi]\), and \(\cos5 = \cos(2\pi - 5)\) with \(2\pi - 5 \approx 1.28\) in [0, π]: the value is \(2\pi - 5\).`], ans: R`π − 3; 2π − 5` } }
    ] }
  ],
  summary: [
    R`π rad = 180°; arc s = rθ; sector area ½r²θ.`,
    R`Unit circle: cos θ = x, sin θ = y; ASTC signs; allied-angle rule; standard values at 0, π/6, π/4, π/3, π/2.`,
    R`Ranges: sin, cos ∈ [−1, 1]; a sin x + b cos x ∈ [−√(a² + b²), √(a² + b²)]. Periods 2π (sin, cos), π (tan); sin(ax + b) has period 2π/|a|.`,
    R`sin² + cos² = 1; sin(A ± B), cos(A ± B), tan(A ± B); sin 2A, cos 2A (three forms), tan 2A, sin 3A, cos 3A; half-angle; sum-to-product and product-to-sum.`,
    R`General solutions: sin x = sin α → nπ + (−1)ⁿα; cos x = cos α → 2nπ ± α; tan x = tan α → nπ + α.`,
    R`Principal branches: sin⁻¹ [−π/2, π/2], cos⁻¹ [0, π], tan⁻¹ (−π/2, π/2); sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + tan⁻¹y = tan⁻¹((x + y)/(1 − xy)).`,
    R`tan⁻¹x + tan⁻¹y = π + tan⁻¹((x + y)/(1 − xy)) when x, y > 0 and xy > 1.`,
    R`Products: cos 20° cos 40° cos 80° = sin 10° sin 50° sin 70° = 1/8.`
  ],
  refs: [
    { t: R`OpenStax Precalculus 2e, §5.1 Angles`, url: 'https://openstax.org/books/precalculus-2e/pages/5-1-angles' },
    { t: R`OpenStax Precalculus 2e, §7.2 Sum and Difference Identities`, url: 'https://openstax.org/books/precalculus-2e/pages/7-2-sum-and-difference-identities' },
    { t: R`OpenStax Precalculus 2e, §7.5 Solving Trigonometric Equations`, url: 'https://openstax.org/books/precalculus-2e/pages/7-5-solving-trigonometric-equations' },
    { t: R`OpenStax Precalculus 2e, §6.3 Inverse Trigonometric Functions`, url: 'https://openstax.org/books/precalculus-2e/pages/6-3-inverse-trigonometric-functions' },
    { t: R`Wikipedia: List of trigonometric identities`, url: 'https://en.wikipedia.org/wiki/List_of_trigonometric_identities' }
  ]
});
})();
