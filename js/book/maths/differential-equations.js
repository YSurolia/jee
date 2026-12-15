// Book chapter: Differential Equations. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- figures ----------
var figFamily = D.plot({ w: 300, h: 230, x: [-2, 2], y: [-4, 4], xticks: [[1, '1'], [-1, '−1']], yticks: [[2, '2'], [-2, '−2']],
  fns: [-1, -0.5, 0.5, 1, 1.5].map(function (C, i) { return { f: function (x) { return C * Math.exp(x); }, color: ['r', 'o', 'g', 'b', 'p'][i], w: 1.8 }; }).concat([{ f: function () { return 0; }, color: 'm', w: 1 }]),
  texts: [{ x: 1.25, y: 3.6, s: 'y = Ceˣ', color: 'b', size: 11 }, { x: -1.6, y: -3.4, s: 'C < 0', color: 'r', size: 10 }],
  label: 'Family of solutions of dy/dx = y' });

var figSlope = D.plot({ w: 260, h: 260, x: [-2.4, 2.4], y: [-2.4, 0], eq: true, xticks: [], yticks: [],
  segs: (function () { var s = []; for (var x = -2; x <= 2.01; x += 0.5) for (var y = -2; y <= 2.01; y += 0.5) { if (Math.abs(y) < 0.01 && Math.abs(x) < 0.01) continue; var dx = y, dy = -x, L = Math.hypot(dx, dy) || 1; s.push({ x1: x - 0.17 * dx / L, y1: y - 0.17 * dy / L, x2: x + 0.17 * dx / L, y2: y + 0.17 * dy / L, color: 'm', w: 1.3 }); } return s; })(),
  param: [1, 1.8].map(function (r, i) { return { fx: function (t) { return r * Math.cos(t); }, fy: function (t) { return r * Math.sin(t); }, t: [0, 2 * Math.PI], color: i ? 'o' : 'b', w: 2 }; }),
  label: 'Slope field of dy/dx = -x/y with solution circles' });

var figParab = D.plot({ w: 300, h: 220, x: [-2.2, 2.2], y: [-3, 3], xticks: [[1, '1'], [-1, '−1']], yticks: [[2, '2'], [-2, '−2']],
  fns: [2, 1, 0.5, -0.5, -1].map(function (C, i) { return { f: function (x) { return C * x * x; }, color: ['p', 'b', 'g', 'o', 'r'][i], w: 1.7 }; }),
  label: 'Family of parabolas y = C x squared' });

var figGrowth = D.plot({ w: 320, h: 220, x: [0, 5.4], y: [0, 5], noOrigin: false, xlabel: 't', mathLabels: false, xticks: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], yticks: [[1, 'N₀']],
  fns: [{ f: function (t) { return Math.exp(0.4 * t); }, color: 'g', label: 'growth, k > 0', lx: 0.6, ly: 3.4, math: false },
    { f: function (t) { return Math.exp(-0.6 * t); }, color: 'r', label: 'decay, k < 0', lx: 2.2, ly: 0.55, math: false },
    { f: function () { return 1; }, color: 'm', w: 1, dash: '4 3' }],
  label: 'Exponential growth and decay N equals N zero e to the k t' });

var figCool = (function () {
  var k = Math.log(1.5) / 10, t40 = Math.log(3) / k;
  return D.plot({ w: 340, h: 230, x: [0, 62], y: [0, 90], xlabel: 't (min)', mathLabels: false, xticks: [[10, '10'], [27.1, '27.1'], [50, '50']], yticks: [[20, '20'], [40, '40'], [60, '60'], [80, '80']],
    fns: [{ f: function (t) { return 20 + 60 * Math.exp(-k * t); }, color: 'o', label: 'T (°C)', lx: 4, ly: 86, math: false }, { f: function () { return 20; }, color: 'b', w: 1.2, dash: '5 4', label: 'room 20 °C', lx: 40, ly: 13, math: false }],
    segs: [{ x1: 10, y1: 0, x2: 10, y2: 60, color: 'm', w: 1, dash: '2 3' }, { x1: t40, y1: 0, x2: t40, y2: 40, color: 'm', w: 1, dash: '2 3' }],
    pts: [{ x: 10, y: 60, color: 'o' }, { x: t40, y: 40, color: 'o' }], label: 'Newton cooling curve' });
})();

var figLinear = D.plot({ w: 320, h: 230, x: [-1.5, 2.5], y: [-2, 6], xticks: [[1, '1'], [2, '2']], yticks: [[2, '2'], [4, '4']],
  fns: [-1, 0, 1, 2].map(function (C, i) { return { f: function (x) { return 0.5 * Math.exp(x) + C * Math.exp(-x); }, color: ['r', 'b', 'g', 'p'][i], w: i === 1 ? 2.4 : 1.6 }; }),
  texts: [{ x: 1.55, y: 5.4, s: 'y = ½eˣ (C = 0)', color: 'b', size: 11 }, { x: -0.5, y: 5.4, s: 'C = 2', color: 'p', size: 10 }, { x: -1.05, y: -1.6, s: 'C = −1', color: 'r', size: 10 }],
  label: 'Solutions of dy/dx + y = e to the x' });

// ---------- chapter text ----------
JEE.book('maths', 'differential-equations', {
  intro: [
    R`A <b>differential equation</b> relates an unknown function to its derivatives. Many laws of nature are of this kind: the rate of growth of a population is proportional to its size, the rate of cooling to the temperature difference, the acceleration of a spring to its displacement. Solving the equation tells us the function itself.`,
    R`This chapter covers order and degree, general and particular solutions, forming a differential equation from a family of curves, and three methods of solution for first-order equations: variables separable, homogeneous equations and linear equations with an integrating factor.`,
    R`Solving a differential equation is the reverse of differentiating, so integration does most of the work. The art lies in recognising the <b>type</b> of equation and choosing the step that turns it into something you can integrate: separating the variables, a substitution such as y = vx, or multiplying by an integrating factor. Each illustration below names its type first, and a checklist at the end summarises how to choose.`
  ],
  sections: [
    { h: R`Ordinary differential equations; order and degree`, t: [0], blocks: [
      R`An equation involving an independent variable x, a dependent variable y and derivatives of y with respect to x is an <b>ordinary differential equation</b>, e.g. \(\dfrac{dy}{dx} = \cos x\) or \(\dfrac{d^2y}{dx^2} + y = 0\).`,
      R`Think of a derivative as a rate: dy/dx says how fast y changes as x changes. An ordinary algebraic equation like \(x^2 = 4\) asks for a <b>number</b>; a differential equation like \(\dfrac{dy}{dx} = 2x\) asks for a <b>function</b> whose rate of change obeys a rule. Here every \(y = x^2 + C\) works, so a differential equation usually has a whole family of solutions.`,
      R`Differential equations appear wherever something changes. Newton's second law for a mass on a spring, \(m\dfrac{d^2x}{dt^2} = -kx\), is a second-order equation; the charge on a discharging capacitor obeys \(\dfrac{dq}{dt} = -\dfrac{q}{RC}\), a first-order one. In JEE Main the focus is on first-order, first-degree equations and the three standard ways of solving them.`,
      { points: [R`The <b>order</b> is the order of the highest derivative present.`, R`The <b>degree</b> is the power of the highest-order derivative, after the equation is made free of radicals and fractions in the derivatives, <b>provided it is a polynomial in the derivatives</b>. If not (e.g. it contains \(\sin y'\) or \(e^{y''}\)), the degree is not defined.`] },
      { ex: { q: R`Find the order and degree of (a) \(\left(\dfrac{d^2y}{dx^2}\right)^3 + \left(\dfrac{dy}{dx}\right)^4 + y = 0\) (b) \(\sqrt{1 + (y')^2} = y''\) (c) \(y'' + \sin(y') = 0\).`,
        steps: [R`(a) Highest derivative y″, power 3.`, R`(b) Square: 1 + (y′)² = (y″)²: order 2, degree 2.`, R`(c) Not a polynomial in y′: degree not defined.`], ans: R`(a) order 2, degree 3 (b) order 2, degree 2 (c) order 2, degree not defined` } },
      { ex: { q: R`Find the order and degree of \(\left(\dfrac{d^3y}{dx^3}\right)^{2/3} = \dfrac{d^2y}{dx^2}\).`,
        steps: [R`Clear the fractional power by cubing both sides: \(\left(y^{\prime\prime\prime}\right)^2 = \left(y^{\prime\prime}\right)^3\).`, R`Highest derivative y‴, now raised to the power 2.`], ans: R`Order 3, degree 2` } },
      { ex: { q: R`Find the order and degree of \(y = x\dfrac{dy}{dx} + \sqrt{1 + \left(\dfrac{dy}{dx}\right)^2}\).`,
        steps: [R`Isolate the root and square: \((y - xy')^2 = 1 + (y')^2\).`, R`Expanding gives \((x^2 - 1)(y')^2 - 2xyy' + y^2 - 1 = 0\): highest derivative y′, power 2.`], ans: R`Order 1, degree 2` } },
      { mistake: R`Reading off the degree before clearing radicals and fractional powers. In \(\sqrt{y''} = y'\) the degree is not ½: squaring gives \(y'' = (y')^2\), degree 1.` },
      { tip: R`The order of the equation of a family of curves equals the number of independent arbitrary constants in the family, so order questions and formation questions are two sides of the same idea.` },
      { check: { q: R`What are the order and degree of \(\dfrac{dy}{dx} + y = e^x\)?`, ans: R`Order 1, degree 1.` } },
      { ex: { q: R`Find the order and degree of \(\dfrac{d^2y}{dx^2} = \left[1 + \left(\dfrac{dy}{dx}\right)^2\right]^{3/2}\).`,
        steps: [R`Clear the fractional power by squaring both sides: \(\left(y''\right)^2 = \left[1 + (y')^2\right]^3\).`, R`The highest derivative is y″, and it now appears to the power 2.`, R`(This equation says that the curvature \(\dfrac{|y''|}{[1 + (y')^2]^{3/2}}\) equals 1, so its solution curves are arcs of circles of radius 1.)`], ans: R`Order 2, degree 2` } },
      R`Order and degree are not just labels: the order tells you how many conditions are needed to pin down one solution, and first-order, first-degree equations \(\dfrac{dy}{dx} = f(x, y)\) are the ones with a slope defined at every point, which is what makes the three solution methods of this chapter work.`,
      R`Most word problems become differential equations through the phrase "rate of change". Translating the sentence correctly is half the work:`,
      { table: { head: [R`Statement`, R`Equation`], rows: [[R`N grows at a rate proportional to its size`, R`\(\dfrac{dN}{dt} = kN\)`], [R`A body cools at a rate proportional to its excess temperature over the surroundings`, R`\(\dfrac{dT}{dt} = -k(T - T_s)\)`], [R`The slope of the tangent at (x, y) equals x + y`, R`\(\dfrac{dy}{dx} = x + y\)`], [R`Velocity decreases at a rate proportional to the square of the velocity`, R`\(\dfrac{dv}{dt} = -kv^2\)`]] } }
    ] },

    { h: R`General and particular solutions`, t: [0], blocks: [
      R`A function that satisfies the equation is a <b>solution</b>. The <b>general solution</b> contains as many arbitrary constants as the order of the equation; a <b>particular solution</b> is obtained by giving the constants specific values, usually from initial conditions such as y(0) = 1.`,
      { fig: figFamily, cap: R`The general solution y = Ceˣ of dy/dx = y is a family of curves; an initial condition picks out one of them.` },
      { ex: { q: R`Verify that y = A cos x + B sin x is the general solution of y″ + y = 0, and find the particular solution with y(0) = 2, y′(0) = 3.`,
        steps: [R`y″ = −A cos x − B sin x = −y, so y″ + y = 0, with two constants (order 2).`, R`y(0) = A = 2; y′(0) = B = 3.`], ans: R`y = 2 cos x + 3 sin x` } },
      { ex: { q: R`Find the particular solution of \(\dfrac{dy}{dx} = 3x^2\) that passes through (1, 2).`,
        steps: [R`Integrate: the general solution is \(y = x^3 + C\).`, R`At x = 1, y = 2: 2 = 1 + C, so C = 1.`], ans: R`\(y = x^3 + 1\)` } },
      R`A solution may be <b>explicit</b> (y written as a formula in x, like \(y = x^3 + 1\)) or <b>implicit</b> (a relation such as \(x^2 + y^2 = C\)). Both are acceptable; JEE answers are often left in implicit form.`,
      { note: R`An equation together with a starting value, such as dy/dx = 3x², y(1) = 2, is called an <b>initial value problem</b>. The equation fixes the shape of the solution curves; the starting value picks out the one curve that passes through the given point.`, title: 'Initial value problems' },
      { ex: { q: R`Verify that \(y = e^{2x}\) and \(y = e^{-2x}\) are both solutions of \(y'' - 4y = 0\).`,
        steps: [R`For \(y = e^{2x}\): \(y'' = 4e^{2x} = 4y\) ✓. For \(y = e^{-2x}\): \(y'' = 4e^{-2x} = 4y\) ✓.`, R`So the general solution (two constants, order 2) is \(y = Ae^{2x} + Be^{-2x}\).`], ans: R`Both satisfy it` } },
      { check: { q: R`How many arbitrary constants does the general solution of a third-order equation have?`, ans: R`Three.` } },
      { fig: D.plot({ w: 300, h: 230, x: [-1.8, 1.8], y: [-4, 5], xticks: [[1, '1'], [-1, '−1']], yticks: [[2, '2']],
          fns: [-2, -1, 0, 2, 3].map(function (C) { return { f: function (x) { return x * x * x + C; }, color: 'm', w: 1.2 }; }).concat([{ f: function (x) { return x * x * x + 1; }, color: 'r', w: 2.6 }]),
          pts: [{ x: 1, y: 2, color: 'r' }],
          segs: [{ x1: 1, y1: 0, x2: 1, y2: 2, color: 'm', w: 1, dash: '3 3' }],
          texts: [{ x: -1.7, y: 4.4, s: 'y = x³ + C', color: 'm', size: 11, anchor: 'start' }, { x: -0.45, y: 1.42, s: 'C = 1', color: 'r', size: 11 }],
          label: 'Particular solution of dy/dx = 3x squared through (1, 2)' }), cap: R`All the curves y = x³ + C solve dy/dx = 3x²; they are vertical shifts of one another. The condition y(1) = 2 selects the single curve with C = 1.` },
      { derive: R`Why the number of arbitrary constants equals the order`, steps: [R`Going from a family to its equation: a family with n independent constants needs n differentiations before all n constants can be eliminated, so its differential equation has order n.`, R`Going the other way: solving an equation of order n means undoing n differentiations. Each integration brings in one new constant, so the general solution has n constants.`, R`Example: \(y'' = 6x\) gives \(y' = 3x^2 + A\) and then \(y = x^3 + Ax + B\): order 2, two constants.`], open: false },
      R`For the same reason an n-th order initial value problem needs n conditions, for example y(0) and y′(0) for a second-order equation: each condition fixes one constant.`,
      { ex: { q: R`Show that \(y = Cx + C^2\) is a solution of \(\left(\dfrac{dy}{dx}\right)^2 + x\dfrac{dy}{dx} - y = 0\) for every constant C.`,
        steps: [R`Here \(y' = C\).`, R`Substitute: \(C^2 + xC - (Cx + C^2) = 0\). ✓`, R`One constant for a first-order equation, as expected: this is the general solution, a family of straight lines.`], ans: R`It satisfies the equation for every C` } },
      { adv: R`The equation above also has the solution \(y = -\dfrac{x^2}{4}\), which is not a member of the family for any C: it is the curve that all the lines touch. Such a solution is called <b>singular</b>. Singular solutions are outside the JEE Main syllabus, but they show why "general solution" means "a family that contains the solutions you get by choosing constants", not necessarily every solution.` },
      R`An initial value problem with a reasonable right-hand side has exactly one solution, so two different solution curves of a first-order equation never cross: if they met at a point, both would solve the same initial value problem there.`
    ] },

    { h: R`Formation of differential equations`, t: [0], blocks: [
      R`To form the differential equation of a family of curves with n arbitrary constants, differentiate n times and eliminate the constants. The result has order n.`,
      { points: [R`Write the equation of the family and count its <b>essential</b> (independent) constants.`, R`Differentiate as many times as there are constants.`, R`Use the n + 1 equations (the original and its n derivatives) to eliminate every constant.`] },
      { fig: figParab, cap: R`The family y = Cx²: one constant, so one differentiation. Every parabola satisfies xy′ = 2y, the differential equation of the whole family.` },
      { ex: { q: R`Form the differential equation of the family of parabolas \(y = Cx^2\).`,
        steps: [R`\(y' = 2Cx\), so \(C = \dfrac{y'}{2x}\).`, R`Substitute: \(y = \dfrac{y'}{2x}x^2 = \dfrac{xy'}{2}\).`], ans: R`\(x\dfrac{dy}{dx} = 2y\)` } },
      { ex: { q: R`Form the differential equation of the family \(y = Ae^{2x} + Be^{-x}\).`,
        steps: [R`\(y' = 2Ae^{2x} - Be^{-x}\), \(y'' = 4Ae^{2x} + Be^{-x}\).`, R`\(y'' - y' = 2Ae^{2x} + 2Be^{-x} = 2y\).`], ans: R`\(y'' - y' - 2y = 0\)` } },
      { ex: { q: R`Form the differential equation of all circles centred at the origin.`,
        steps: [R`x² + y² = r² (one constant). Differentiate: 2x + 2yy′ = 0.`], ans: R`x + y dy/dx = 0` } },
      { ex: { q: R`Form the differential equation of all straight lines through the origin.`,
        steps: [R`y = mx (one constant). y′ = m, so y = xy′.`], ans: R`\(x\dfrac{dy}{dx} - y = 0\)` } },
      { ex: { q: R`Form the differential equation of \(y = a\sin(x + b)\), where a and b are constants.`,
        steps: [R`Two constants, so differentiate twice: \(y' = a\cos(x + b)\), \(y'' = -a\sin(x + b) = -y\).`], ans: R`\(y'' + y = 0\)` } },
      { ex: { q: R`Form the differential equation of all circles with their centres on the x-axis.`,
        steps: [R`\((x - a)^2 + y^2 = r^2\): two constants a and r.`, R`Differentiate: \((x - a) + yy' = 0\). Differentiate again: \(1 + (y')^2 + yy'' = 0\); both constants have gone.`], ans: R`\(yy'' + (y')^2 + 1 = 0\) (order 2)` } },
      { mistake: R`Counting constants that are not independent. \(y = (A + B)e^x\) looks like it has two constants, but A + B is really one constant, so its equation is y′ = y, of order 1.` },
      { check: { q: R`What is the order of the differential equation of the family y = mx + c (all straight lines)?`, ans: R`2 (two constants): y″ = 0.` } },
      { fig: D.plot({ w: 300, h: 200, x: [-3.2, 3.2], y: [-1.7, 0], eq: true, xticks: [], yticks: [],
          param: [[-1.6, 0.9, 'b'], [0, 1.5, 'o'], [1.7, 1.0, 'g'], [0.6, 0.55, 'p']].map(function (c) { return { fx: function (t) { return c[0] + c[1] * Math.cos(t); }, fy: function (t) { return c[1] * Math.sin(t); }, t: [0, 2 * Math.PI], color: c[2], w: 1.8 }; }),
          pts: [{ x: -1.6, y: 0, color: 'b' }, { x: 0, y: 0, color: 'o' }, { x: 1.7, y: 0, color: 'g' }, { x: 0.6, y: 0, color: 'p' }],
          texts: [{ x: -3.0, y: 2.05, s: '(x − a)² + y² = r²', color: 'm', size: 11, anchor: 'start' }],
          label: 'Circles with centres on the x-axis' }), cap: R`Circles with centres on the x-axis need two numbers each (the centre a and the radius r), so the family's differential equation is of second order: yy″ + (y′)² + 1 = 0.` },
      R`A good habit before differentiating is to arrange the family so that one constant stands alone. Then a single differentiation removes it immediately, and only the remaining constants need to be eliminated.`,
      { ex: { q: R`Form the differential equation of the family \(y = ae^{bx}\), where a and b are constants.`,
        steps: [R`Two constants, so differentiate twice: \(y' = abe^{bx} = by\) and \(y'' = b^2y\).`, R`From the first, \(b = y'/y\). Substitute in the second: \(y'' = \dfrac{(y')^2}{y^2}\,y\).`], ans: R`\(yy'' = (y')^2\)` } },
      R`The equation you obtain describes a property that every member of the family shares, with no reference to which member it is. For instance, xy′ = 2y says that at every point of every parabola y = Cx², the slope of the tangent is twice the slope of the line joining the point to the origin. Solving the differential equation reverses the process and gives back the whole family.`
    ] },

    { h: R`Variables separable method`, t: [1], blocks: [
      R`If the equation can be written as \(\dfrac{dy}{dx} = f(x)\,g(y)\), separate the variables and integrate both sides: \[\int\frac{dy}{g(y)} = \int f(x)\,dx + C.\]`,
      { fig: figSlope, cap: R`The slope field of dy/dx = −x/y: short lines show the slope at each point, and the solution curves x² + y² = C follow them.` },
      { ex: { q: R`Solve \(\dfrac{dy}{dx} = \dfrac{1 + y^2}{1 + x^2}\).`,
        steps: [R`\(\int\dfrac{dy}{1 + y^2} = \int\dfrac{dx}{1 + x^2}\).`], ans: R`\(\tan^{-1}y = \tan^{-1}x + C\)` } },
      { ex: { q: R`Solve \(\dfrac{dy}{dx} = 2xy\), y(0) = 1.`,
        steps: [R`\(\int\dfrac{dy}{y} = \int 2x\,dx \Rightarrow \ln|y| = x^2 + C\).`, R`y(0) = 1 ⟹ C = 0.`], ans: R`\(y = e^{x^2}\)` } },
      { ex: { q: R`Solve \((1 + e^{2x})\,dy + (1 + y^2)\,e^x\,dx = 0\) with y(0) = 1.`,
        steps: [R`Separate: \(\dfrac{dy}{1 + y^2} = -\dfrac{e^x\,dx}{1 + e^{2x}}\). Put \(t = e^x\) on the right: \(\tan^{-1}y = -\tan^{-1}e^x + C\).`, R`y(0) = 1: \(\frac\pi4 = -\frac\pi4 + C\), so \(C = \frac\pi2\).`], ans: R`\(\tan^{-1}y + \tan^{-1}e^x = \dfrac\pi2\)` } },
      { h3: R`Equations that become separable after a substitution` },
      R`If \(\dfrac{dy}{dx} = f(ax + by + c)\), put \(z = ax + by + c\). Then \(\dfrac{dz}{dx} = a + b\dfrac{dy}{dx} = a + bf(z)\), which is separable in z and x.`,
      { ex: { q: R`Solve \(\dfrac{dy}{dx} = (x + y)^2\).`,
        steps: [R`Put z = x + y: \(\dfrac{dz}{dx} = 1 + z^2\).`, R`\(\int\dfrac{dz}{1 + z^2} = \int dx \Rightarrow \tan^{-1}z = x + C\).`], ans: R`\(x + y = \tan(x + C)\)` } },
      { h3: R`Applications: growth, decay and cooling` },
      R`<b>Exponential growth and decay.</b> When a quantity changes at a rate proportional to itself, \(\dfrac{dN}{dt} = kN\). Separating, \(\int\dfrac{dN}{N} = \int k\,dt\), so \(\ln N = kt + c\) and \(N = N_0e^{kt}\), where \(N_0\) is the value at t = 0. With k > 0 this is growth (populations, compound interest); with k < 0 it is decay (radioactivity, drug levels in the blood).`,
      { fig: figGrowth, cap: R`Both curves start at \(N_0\). Growth gets faster and faster; decay slows down and never quite reaches zero.` },
      { ex: { q: R`A population doubles in 20 years. Assuming exponential growth, how long does it take to triple?`,
        steps: [R`\(2 = e^{20k}\), so \(k = \dfrac{\ln 2}{20}\).`, R`\(3 = e^{kt}\): \(t = \dfrac{\ln 3}{k} = \dfrac{20\ln3}{\ln2}\).`], ans: R`≈ 31.7 years` } },
      { ex: { q: R`Carbon-14 has a half-life of 5730 years. What fraction of it is left after 2000 years?`,
        steps: [R`\(N = N_0e^{-kt}\) with \(e^{-5730k} = \frac12\), so \(\dfrac{N}{N_0} = \left(\frac12\right)^{t/5730}\).`, R`\(\left(\frac12\right)^{2000/5730} = 2^{-0.349}\).`], ans: R`≈ 0.785 (about 78.5%)` } },
      R`<b>Newton's law of cooling.</b> A hot body cools at a rate proportional to how much hotter it is than its surroundings: \(\dfrac{dT}{dt} = -k(T - T_s)\). This is separable in \(T - T_s\), and gives \[T - T_s = (T_0 - T_s)\,e^{-kt}.\]`,
      { derive: R`Solving the cooling equation`, steps: [R`Let θ = T − T_s, the excess temperature. Since T_s is constant, \(\dfrac{d\theta}{dt} = \dfrac{dT}{dt} = -k\theta\).`, R`Separate: \(\int\dfrac{d\theta}{\theta} = -\int k\,dt\), so \(\ln\theta = -kt + c\) and \(\theta = \theta_0e^{-kt}\).`, R`At t = 0, \(\theta_0 = T_0 - T_s\). So \(T - T_s = (T_0 - T_s)e^{-kt}\): the excess temperature decays exponentially.`] },
      { fig: figCool, cap: R`A body at 80 °C in a 20 °C room: it cools fast at first, then more and more slowly, approaching the room temperature. It reaches 60 °C at 10 min and 40 °C at about 27.1 min.` },
      { ex: { q: R`A body cools from 80 °C to 60 °C in 10 minutes in a room at 20 °C. How long does it take to reach 40 °C (from 80 °C)?`,
        steps: [R`T − 20 = 60e^{−kt}. At t = 10: 40 = 60e^{−10k} ⟹ e^{−10k} = 2/3.`, R`40 °C: 20 = 60e^{−kt} ⟹ e^{−kt} = 1/3 ⟹ t = 10 ln 3/ln(3/2).`], ans: R`≈ 27.1 minutes` } },
      { ex: { q: R`The slope of the tangent at any point of a curve is twice the slope of the line joining that point to the origin. If the curve passes through (1, 2), find it.`,
        steps: [R`The line to the origin has slope y/x, so \(\dfrac{dy}{dx} = \dfrac{2y}{x}\).`, R`\(\int\dfrac{dy}{y} = \int\dfrac{2\,dx}{x} \Rightarrow \ln|y| = 2\ln|x| + c \Rightarrow y = Cx^2\).`, R`Through (1, 2): C = 2.`], ans: R`\(y = 2x^2\)` } },
      { tip: R`In word problems, translate "the rate of change of y" as dy/dt and "is proportional to" as "= k ×". Use the given data first to find k, then answer the question.` },
      { check: { q: R`Solve dy/dx = eˣ⁻ʸ.`, ans: R`eʸ dy = eˣ dx ⟹ eʸ = eˣ + C.` } },
      R`<b>Watch for lost solutions.</b> Separating \(\dfrac{dy}{dx} = f(x)g(y)\) means dividing by g(y), which is not allowed where g(y) = 0. Each value y = c with g(c) = 0 gives a constant solution that may be missing from the separated answer. For dy/dx = 2xy the constant solution y = 0 is recovered by putting C = 0 in \(y = Ce^{x^2}\), but this does not always happen, so check.`,
      { ex: { q: R`Solve \(\dfrac{dy}{dx} = y^2\) with y(0) = 1, and find where the solution exists.`,
        steps: [R`Separate: \(\dfrac{dy}{y^2} = dx\), so \(-\dfrac1y = x + C\).`, R`At x = 0, y = 1: −1 = C. So \(y = \dfrac{1}{1 - x}\).`, R`This blows up at x = 1, so the solution through (0, 1) exists only for x < 1, even though the equation itself looks harmless everywhere.`], ans: R`\(y = \dfrac{1}{1 - x}\), valid for x < 1` } },
      { ex: { q: R`A tank holds 100 L of brine containing 20 kg of dissolved salt. Fresh water flows in at 5 L/min and the well-mixed solution flows out at the same rate. Find the salt S(t) after t minutes and when it has halved.`,
        steps: [R`The volume stays 100 L, so the concentration is S/100 kg per litre and salt leaves at \(5\cdot\dfrac{S}{100} = \dfrac{S}{20}\) kg/min.`, R`\(\dfrac{dS}{dt} = -\dfrac{S}{20}\). Separate and integrate: \(S = 20e^{-t/20}\), using S(0) = 20.`, R`Half the salt: \(e^{-t/20} = \tfrac12\), so \(t = 20\ln2 \approx 13.9\) min.`], ans: R`\(S = 20e^{-t/20}\) kg; halved after 20 ln 2 ≈ 13.9 min` } },
      R`For decay \(\dfrac{dN}{dt} = -\lambda N\), the solution \(N = N_0e^{-\lambda t}\) halves in a fixed time \(T_{1/2} = \dfrac{\ln2}{\lambda}\), whatever the starting amount. That is why a radioactive sample is described by its half-life rather than by how long it takes to "run out". In the same way, exponential growth has a fixed doubling time \(\dfrac{\ln 2}{k}\).`
    ] },

    { h: R`Homogeneous differential equations`, t: [2], blocks: [
      R`A function F(x, y) is <b>homogeneous of degree n</b> if \(F(\lambda x, \lambda y) = \lambda^nF(x, y)\). The equation \(\dfrac{dy}{dx} = F(x, y)\) is <b>homogeneous</b> if F is homogeneous of degree 0, i.e. it can be written as a function of y/x alone: \(\dfrac{dy}{dx} = g\!\left(\dfrac yx\right)\).`,
      R`For example, \(x^2 + 3xy\) is homogeneous of degree 2 (every term has total degree 2), \(\sqrt{x^2 + y^2}\) has degree 1, and \(\dfrac{x^2 - y^2}{xy}\) has degree 0. But \(x^2 + y\) is not homogeneous, because its terms have different degrees. An equation dy/dx = f/g is homogeneous when f and g are homogeneous of the <b>same</b> degree.`,
      { derive: R`Method: substitute y = vx`, open: true, steps: [R`Then \(\dfrac{dy}{dx} = v + x\dfrac{dv}{dx}\).`, R`The equation becomes \(v + x\dfrac{dv}{dx} = g(v)\), i.e. \(\dfrac{dv}{g(v) - v} = \dfrac{dx}{x}\): variables separable.`, R`Integrate, then replace v by y/x. (For dx/dy = h(x/y), put x = vy instead.)`] },
      { ex: { q: R`Solve \(\dfrac{dy}{dx} = \dfrac{x + y}{x}\).`,
        steps: [R`y = vx: \(v + x\dfrac{dv}{dx} = 1 + v \Rightarrow dv = \dfrac{dx}{x}\).`, R`v = ln|x| + C.`], ans: R`\(y = x\ln|x| + Cx\)` } },
      { ex: { q: R`Solve \((x^2 + y^2)\,dx = 2xy\,dy\).`,
        steps: [R`\(\dfrac{dy}{dx} = \dfrac{x^2 + y^2}{2xy}\); y = vx: \(v + xv' = \dfrac{1 + v^2}{2v} \Rightarrow xv' = \dfrac{1 - v^2}{2v}\).`, R`\(\int\dfrac{2v\,dv}{1 - v^2} = \int\dfrac{dx}{x} \Rightarrow -\ln|1 - v^2| = \ln|x| + c \Rightarrow x(1 - v^2) = C\).`], ans: R`\(x^2 - y^2 = Cx\)` } },
      { ex: { q: R`Solve \(x\dfrac{dy}{dx} = y + x\tan\dfrac{y}{x}\).`,
        steps: [R`Divide by x: \(\dfrac{dy}{dx} = \dfrac yx + \tan\dfrac yx\), a function of y/x.`, R`y = vx: \(v + x\dfrac{dv}{dx} = v + \tan v \Rightarrow \cot v\,dv = \dfrac{dx}{x}\).`, R`\(\ln|\sin v| = \ln|x| + c\), so \(\sin v = Cx\).`], ans: R`\(\sin\dfrac yx = Cx\)` } },
      { ex: { q: R`Solve \(\dfrac{dy}{dx} = \dfrac yx + \dfrac xy\) with y(1) = 1.`,
        steps: [R`y = vx: \(v + xv' = v + \dfrac1v \Rightarrow v\,dv = \dfrac{dx}{x}\).`, R`\(\dfrac{v^2}{2} = \ln|x| + C\), i.e. \(y^2 = 2x^2\ln|x| + 2Cx^2\).`, R`y(1) = 1: 1 = 2C, so the constant term is \(x^2\).`], ans: R`\(y^2 = x^2(2\ln x + 1)\)` } },
      { mistake: R`Writing \(\dfrac{dy}{dx} = \dfrac{dv}{dx}\) after putting y = vx. By the product rule, \(\dfrac{dy}{dx} = v + x\dfrac{dv}{dx}\); dropping the v makes every answer wrong.` },
      { tip: R`Quick test for homogeneity: replace x by λx and y by λy. If λ cancels completely from the right-hand side, the equation is homogeneous. For example \(\dfrac{x^3 + y^3}{xy^2}\) gives \(\dfrac{\lambda^3}{\lambda^3}\), so it is.` },
      { adv: R`<b>Reducible to homogeneous.</b> For \(\dfrac{dy}{dx} = \dfrac{a_1x + b_1y + c_1}{a_2x + b_2y + c_2}\) (with \(a_1b_2 \ne a_2b_1\)), shift the origin: put x = X + h, y = Y + k, where (h, k) is the point where the two lines \(a_1x + b_1y + c_1 = 0\) and \(a_2x + b_2y + c_2 = 0\) meet. The constants disappear and the equation becomes homogeneous in X and Y. (If \(a_1/a_2 = b_1/b_2\), put z = a₁x + b₁y instead.)` },
      { ex: { q: R`Solve \(\dfrac{dy}{dx} = \dfrac{x + y - 2}{x - y}\).`,
        steps: [R`The lines x + y = 2 and x = y meet at (1, 1). Put x = X + 1, y = Y + 1: \(\dfrac{dY}{dX} = \dfrac{X + Y}{X - Y}\).`, R`Y = vX: \(X\dfrac{dv}{dX} = \dfrac{1 + v}{1 - v} - v = \dfrac{1 + v^2}{1 - v}\), so \(\int\dfrac{1 - v}{1 + v^2}\,dv = \int\dfrac{dX}{X}\).`, R`\(\tan^{-1}v - \frac12\ln(1 + v^2) = \ln|X| + C\), i.e. \(\tan^{-1}\dfrac YX = \frac12\ln(X^2 + Y^2) + C\).`], ans: R`\(\tan^{-1}\dfrac{y - 1}{x - 1} = \frac12\ln\left[(x - 1)^2 + (y - 1)^2\right] + C\)` } },
      { check: { q: R`Is dy/dx = (x² + y²)/(xy) homogeneous?`, ans: R`Yes: the right side is a function of y/x, namely (1 + v²)/v.` } },
      { fig: D.plot({ w: 260, h: 280, x: [-2.4, 2.4], y: [-2.4, 0], eq: true, xticks: [], yticks: [],
          segs: [{ x1: -2.3, y1: -2.3, x2: 2.3, y2: 2.3, color: 'o', w: 1.2, dash: '4 4' }, { x1: -2.3, y1: 2.3, x2: 2.3, y2: -2.3, color: 'g', w: 1.2, dash: '4 4' }].concat((function () {
            var s = [], x, y, m, L;
            for (x = -2; x <= 2.01; x += 0.5) for (y = -2; y <= 2.01; y += 0.5) {
              if (Math.abs(x) < 0.01) continue;
              m = 1 + y / x; L = Math.hypot(1, m);
              s.push({ x1: x - 0.17 / L, y1: y - 0.17 * m / L, x2: x + 0.17 / L, y2: y + 0.17 * m / L, color: 'b', w: 1.4 });
            }
            return s;
          })()),
          texts: [{ x: 2.35, y: 2.65, s: 'y = x', color: 'o', size: 11, anchor: 'end' }, { x: -2.35, y: 2.65, s: 'y = −x', color: 'g', size: 11, anchor: 'start' }],
          label: 'Slope field of dy/dx = 1 + y/x' }), cap: R`The slope field of the homogeneous equation dy/dx = 1 + y/x. Along any line through O the slope is the same: 2 on y = x, 0 on y = −x. The slope depends only on v = y/x, which is why the substitution y = vx works.` },
      R`The picture explains the method. A homogeneous equation can be written \(\dfrac{dy}{dx} = F\!\left(\dfrac yx\right)\), so the slope is constant along each ray y = vx. Putting y = vx gives \(v + x\dfrac{dv}{dx} = F(v)\), and the variables separate: \(\dfrac{dv}{F(v) - v} = \dfrac{dx}{x}\). A quick test for homogeneity: replace x by λx and y by λy; the right-hand side must not change.`,
      { ex: { q: R`Solve \(x\dfrac{dy}{dx} = y + \sqrt{x^2 + y^2}\) (x > 0).`,
        steps: [R`Divide by x: \(\dfrac{dy}{dx} = \dfrac yx + \sqrt{1 + \left(\dfrac yx\right)^2}\), which is homogeneous. Put y = vx.`, R`\(v + x\dfrac{dv}{dx} = v + \sqrt{1 + v^2}\), so \(\dfrac{dv}{\sqrt{1 + v^2}} = \dfrac{dx}{x}\).`, R`Integrate: \(\ln\left(v + \sqrt{1 + v^2}\right) = \ln x + \ln C\), so \(v + \sqrt{1 + v^2} = Cx\).`, R`With v = y/x: \(\dfrac{y + \sqrt{x^2 + y^2}}{x} = Cx\).`], ans: R`\(y + \sqrt{x^2 + y^2} = Cx^2\)` } },
      { ex: { q: R`Solve \((x^2 - y^2)\,dx + 2xy\,dy = 0\) and describe the solution curves.`,
        steps: [R`\(\dfrac{dy}{dx} = \dfrac{y^2 - x^2}{2xy}\), which is homogeneous. Put y = vx: \(v + x\dfrac{dv}{dx} = \dfrac{v^2 - 1}{2v}\).`, R`So \(x\dfrac{dv}{dx} = \dfrac{v^2 - 1 - 2v^2}{2v} = -\dfrac{1 + v^2}{2v}\), giving \(\dfrac{2v\,dv}{1 + v^2} = -\dfrac{dx}{x}\).`, R`Integrate: \(\ln(1 + v^2) = -\ln x + \ln C\), so \(1 + \dfrac{y^2}{x^2} = \dfrac Cx\).`, R`Multiply by x²: \(x^2 + y^2 = Cx\). These are circles through the origin with centres on the x-axis.`], ans: R`\(x^2 + y^2 = Cx\)` } },
      R`<b>Equations reducible to homogeneous form.</b> An equation such as \(\dfrac{dy}{dx} = \dfrac{x + y - 2}{x - y}\) is not homogeneous because of the constant term. Shift the origin to the point where the two lines x + y − 2 = 0 and x − y = 0 meet, here (1, 1), by putting x = X + 1 and y = Y + 1. The constants disappear and the equation becomes \(\dfrac{dY}{dX} = \dfrac{X + Y}{X - Y}\), which is homogeneous. If the two lines are parallel, substitute for the repeated combination of x and y instead.`
    ] },

    { h: R`Linear differential equations`, t: [3], blocks: [
      R`A first-order <b>linear</b> differential equation has the form \[\frac{dy}{dx} + P(x)\,y = Q(x),\] where P and Q are functions of x only (or constants); y and dy/dx appear only to the first power and are not multiplied together. Similarly \(\dfrac{dx}{dy} + P(y)x = Q(y)\) is linear in x.`,
      { mistake: R`Calling dy/dx + y² = x linear. The y² term makes it non-linear.` },
      R`<b>Linear in x instead of y.</b> Sometimes the equation is not linear in y but becomes linear if x is treated as the unknown function of y. Then use \(\dfrac{dx}{dy} + P(y)\,x = Q(y)\), with IF \(= e^{\int P\,dy}\) and solution \(x\cdot\text{IF} = \int Q\cdot\text{IF}\,dy + C\).`,
      { ex: { q: R`Solve \((x + 2y^2)\dfrac{dy}{dx} = y\) (y > 0).`,
        steps: [R`Flip it: \(\dfrac{dx}{dy} = \dfrac{x + 2y^2}{y}\), i.e. \(\dfrac{dx}{dy} - \dfrac{x}{y} = 2y\): linear in x.`, R`IF \(= e^{-\int dy/y} = \dfrac1y\). Then \(\dfrac xy = \int 2y\cdot\dfrac1y\,dy = 2y + C\).`], ans: R`\(x = 2y^2 + Cy\)` } },
      { check: { q: R`Is \(x\dfrac{dy}{dx} + 2y = x^2\) linear? What are P and Q?`, ans: R`Yes; dividing by x: P = 2/x, Q = x.` } },
      R`<b>Structure of the solution.</b> The solution of a linear equation always splits into two parts: one particular solution, plus C times a solution of the "unforced" equation \(\dfrac{dy}{dx} + Py = 0\), namely \(Ce^{-\int P\,dx}\). When P is a positive constant, the second part dies away and every solution settles onto the same long-term behaviour. In physics this is the familiar split into a <b>steady state</b> and a <b>transient</b>.`,
      { fig: D.plot({ w: 320, h: 220, x: [0, 3], y: [0, 4.4], xticks: [[1, '1'], [2, '2']], yticks: [[2, '2'], [4, '4']],
          fns: [1, 3, 4].map(function (y0) { return { f: function (x) { return 2 + (y0 - 2) * Math.exp(-2 * x); }, color: 'm', w: 1.3 }; }).concat([{ f: function () { return 2; }, color: 'g', w: 1.2, dash: '5 4' }, { f: function (x) { return 2 - 2 * Math.exp(-2 * x); }, color: 'b', w: 2.6 }]),
          texts: [{ x: 1.9, y: 2.4, s: 'steady state y = 2', color: 'g', size: 11, anchor: 'start' }, { x: 0.42, y: 0.5, s: 'y(0) = 0', color: 'b', size: 11, anchor: 'start' }],
          label: 'Solutions of dy/dx + 2y = 4' }), cap: R`Solutions of dy/dx + 2y = 4 are y = 2 + Ce⁻²ˣ. Whatever the starting value, the transient Ce⁻²ˣ dies out and every curve approaches the steady state y = 2. The thick curve is the solution with y(0) = 0.` },
      { ex: { q: R`Which of these are linear in y? (a) \(\dfrac{dy}{dx} + xy = \sin x\) (b) \(y\dfrac{dy}{dx} + x = 0\) (c) \(\dfrac{dy}{dx} = x + y\) (d) \(\dfrac{dy}{dx} + e^y = x\)`,
        steps: [R`(a) Linear: P = x, Q = sin x.`, R`(b) Not linear: y multiplies dy/dx. (It is separable instead: y dy = −x dx.)`, R`(c) Linear: rewrite as \(\dfrac{dy}{dx} - y = x\), with P = −1, Q = x.`, R`(d) Not linear: \(e^y\) is not a first power of y.`], ans: R`(a) and (c)` } },
      { ex: { q: R`Solve \(\dfrac{dy}{dx} + y\cot x = 2\cos x\) (0 < x < π).`,
        steps: [R`Linear with P = cot x, so IF \(= e^{\int\cot x\,dx} = e^{\ln\sin x} = \sin x\).`, R`\(y\sin x = \int 2\cos x\sin x\,dx = \sin^2x + C\).`, R`Divide by sin x. Check: \(y' + y\cot x = \cos x - C\csc x\cot x + \cos x + C\csc x\cot x = 2\cos x\). ✓`], ans: R`\(y = \sin x + C\csc x\)` } }
    ] },

    { h: R`The integrating factor`, t: [3], blocks: [
      { derive: R`Solution of dy/dx + Py = Q`, open: true, steps: [R`Multiply by the <b>integrating factor</b> \(\text{IF} = e^{\int P\,dx}\). Since \(\dfrac{d}{dx}(\text{IF}) = P\cdot\text{IF}\), the left side becomes \(\dfrac{d}{dx}(y\cdot\text{IF})\).`, R`Integrate: \[y \cdot \text{IF} = \int Q\cdot\text{IF}\,dx + C.\]`] },
      { ex: { q: R`Solve \(x\dfrac{dy}{dx} + 2y = x^2\) (x > 0).`,
        steps: [R`Divide by x: \(\dfrac{dy}{dx} + \dfrac2xy = x\). IF = \(e^{2\ln x} = x^2\).`, R`\(x^2y = \int x^3\,dx = \dfrac{x^4}{4} + C\).`], ans: R`\(y = \dfrac{x^2}{4} + \dfrac{C}{x^2}\)` } },
      { analogy: R`The integrating factor is like a key cut to fit one lock. The left side \(y' + Py\) is not the derivative of anything simple, but after multiplying by \(e^{\int P\,dx}\) it becomes exactly \((y\cdot\text{IF})'\) by the product rule. Then one integration finishes the job.` },
      { mistake: R`Forgetting the constant before dividing by the IF. From \(ye^x = \frac12e^{2x} + C\), dividing gives \(y = \frac12e^x + Ce^{-x}\); adding C only at the end (\(y = \frac12e^x + C\)) is wrong.` },
      { ex: { q: R`Solve \(\dfrac{dy}{dx} + y = e^x\).`,
        steps: [R`IF = \(e^{\int 1\,dx} = e^x\).`, R`\(ye^x = \int e^{2x}\,dx = \tfrac12e^{2x} + C\).`], ans: R`\(y = \tfrac12e^x + Ce^{-x}\)` } },
      { ex: { q: R`Solve \(\dfrac{dy}{dx} + \dfrac{y}{x} = x^2\) (x > 0).`,
        steps: [R`IF = \(e^{\int dx/x} = x\).`, R`\(xy = \int x^3\,dx = \frac{x^4}{4} + C\).`], ans: R`\(y = \dfrac{x^3}{4} + \dfrac Cx\)` } },
      { fig: figLinear, cap: R`Solutions \(y = \frac12e^x + Ce^{-x}\) of dy/dx + y = eˣ. The term \(Ce^{-x}\) dies away as x grows, so every solution approaches \(\frac12e^x\) (blue).` },
      { ex: { q: R`Solve \(\dfrac{dy}{dx} + 2y = 4\) with y(0) = 0.`,
        steps: [R`IF = \(e^{2x}\): \(ye^{2x} = \int 4e^{2x}\,dx = 2e^{2x} + C\), so \(y = 2 + Ce^{-2x}\).`, R`y(0) = 0 ⟹ C = −2.`], ans: R`\(y = 2(1 - e^{-2x})\): it rises towards 2, like a capacitor charging` } },
      { ex: { q: R`Solve \(\dfrac{dy}{dx} + y\tan x = \sec x\).`,
        steps: [R`IF = \(e^{\int\tan x\,dx} = \sec x\).`, R`\(y\sec x = \int\sec^2x\,dx = \tan x + C\); multiply by cos x.`], ans: R`\(y = \sin x + C\cos x\)` } },
      { adv: R`<b>Bernoulli equation</b> \(\dfrac{dy}{dx} + Py = Qy^n\): divide by yⁿ and put \(z = y^{1-n}\); it becomes linear in z: \(\dfrac{dz}{dx} + (1 - n)Pz = (1 - n)Q\).` },
      { ex: { q: R`Solve the Bernoulli equation \(\dfrac{dy}{dx} + y = xy^2\).`,
        steps: [R`n = 2: divide by y² and put \(z = \dfrac1y\), so \(\dfrac{dz}{dx} = -\dfrac{1}{y^2}\dfrac{dy}{dx}\). The equation becomes \(\dfrac{dz}{dx} - z = -x\).`, R`IF = \(e^{-x}\): \(ze^{-x} = -\int xe^{-x}\,dx = xe^{-x} + e^{-x} + C\).`, R`So z = x + 1 + Ceˣ.`], ans: R`\(y = \dfrac{1}{x + 1 + Ce^x}\)` } },
      { tip: R`Useful integrating factors: P = 1/x → IF = x; P = −1/x → IF = 1/x; P = tan x → IF = sec x; P = cot x → IF = sin x.` },
      { ex: { q: R`In an electric circuit with inductance L, resistance R and battery voltage E, the current obeys \(L\dfrac{di}{dt} + Ri = E\), with i = 0 at t = 0. Find i(t).`,
        steps: [R`Divide by L: \(\dfrac{di}{dt} + \dfrac RL i = \dfrac EL\), linear with IF = \(e^{Rt/L}\).`, R`\(ie^{Rt/L} = \dfrac EL\int e^{Rt/L}\,dt = \dfrac ER e^{Rt/L} + C\); i(0) = 0 gives C = −E/R.`], ans: R`\(i = \dfrac ER\left(1 - e^{-Rt/L}\right)\): the current grows towards E/R` } },
      { h3: R`Which method? A checklist` },
      { points: [R`Can you write dy/dx = f(x)·g(y)? → <b>separate the variables</b>.`, R`Is the right side of the form f(ax + by + c)? → put <b>z = ax + by + c</b>, then separate.`, R`Is the right side a function of y/x only (every term of the same degree)? → <b>homogeneous</b>, put y = vx.`, R`Do y and dy/dx appear only to the first power, with coefficients in x? → <b>linear</b>, use IF = \(e^{\int P\,dx}\). If it is linear in x instead, use dx/dy.`, R`Is it linear except for a \(y^n\) on the right? → <b>Bernoulli</b>, put \(z = y^{1-n}\).`, R`Spot an exact derivative such as \(x\,dy + y\,dx = d(xy)\) or \(\dfrac{x\,dy - y\,dx}{x^2} = d\!\left(\dfrac yx\right)\)? → integrate directly.`] },
      { check: { q: R`Find the integrating factor of dy/dx + y tan x = sec x.`, ans: R`e^{∫tan x dx} = sec x.` } },
      { ex: { q: R`Find the curve through (0, 1) whose slope at every point (x, y) equals x + y.`,
        steps: [R`\(\dfrac{dy}{dx} = x + y\), i.e. \(\dfrac{dy}{dx} - y = x\): linear with P = −1, so IF \(= e^{-x}\).`, R`\(ye^{-x} = \int xe^{-x}\,dx = -xe^{-x} - e^{-x} + C\) (by parts), so \(y = -x - 1 + Ce^x\).`, R`Through (0, 1): 1 = −1 + C, so C = 2.`, R`Check: \(y' = 2e^x - 1\) and \(x + y = 2e^x - 1\). ✓`], ans: R`\(y = 2e^x - x - 1\)` } },
      R`A useful check on any integrating-factor answer is to differentiate it and substitute back, as in the last step above. It takes a few seconds and catches sign slips in the IF, which are the most common error.`,
      R`<b>Choosing a method.</b> Faced with a first-order equation, run through these checks in order:`,
      { points: [R`Can the variables be separated, as f(x) dx = g(y) dy? If so, integrate both sides.`, R`Is the right side a function of y/x alone (homogeneous)? Put y = vx.`, R`Is it linear in y, of the form y′ + P(x)y = Q(x)? Use the integrating factor. If not, is it linear in x when x is treated as a function of y?`, R`Does it contain an expression like ax + by + c, or is it Bernoulli (y′ + Py = Qyⁿ)? A substitution reduces it to one of the types above.`] },
      R`Many equations fit more than one type. For example \(\dfrac{dy}{dx} + 2y = 4\) is both separable and linear, and either method gives \(y = 2 + Ce^{-2x}\). Choose whichever involves the easier integral.`,
      { ex: { q: R`A capacitor of capacitance C is charged through a resistance R from a battery of emf E. The charge obeys \(R\dfrac{dq}{dt} + \dfrac qC = E\), with q(0) = 0. Find q(t).`,
        steps: [R`Divide by R: \(\dfrac{dq}{dt} + \dfrac{q}{RC} = \dfrac ER\), linear with constant P = 1/RC. IF \(= e^{t/RC}\).`, R`\(qe^{t/RC} = \int \dfrac ER e^{t/RC}\,dt = CEe^{t/RC} + K\), so \(q = CE + Ke^{-t/RC}\).`, R`q(0) = 0 gives K = −CE.`, R`The product RC is the time constant: after one time constant the capacitor holds \(1 - e^{-1} \approx 63\%\) of its final charge CE.`], ans: R`\(q = CE\left(1 - e^{-t/RC}\right)\)` } }
    ] }
  ],
  summary: [
    R`Order = highest derivative; degree = its power when the equation is a polynomial in derivatives (otherwise undefined).`,
    R`General solution has n constants (order n); particular solution from initial conditions. Formation: differentiate n times and eliminate n constants.`,
    R`Variables separable: ∫dy/g(y) = ∫f(x)dx + C. Growth/decay N = N₀e^{kt}; cooling T − Tₛ = (T₀ − Tₛ)e^{−kt}.`,
    R`Homogeneous dy/dx = g(y/x): put y = vx, separate v and x.`,
    R`Linear dy/dx + Py = Q: IF = e^{∫P dx}; y·IF = ∫Q·IF dx + C. Bernoulli reduces to linear with z = y^{1−n}.`,
    R`Reducible to separable: dy/dx = f(ax + by + c) → put z = ax + by + c.`,
    R`Linear in x: dx/dy + P(y)x = Q(y), IF = e^{∫P dy}.`,
    R`Reducible to homogeneous: shift the origin to the meeting point of the two lines (x = X + h, y = Y + k).`
  ],
  refs: [
    { t: R`OpenStax Calculus Vol. 2, §4.1 Basics of Differential Equations`, url: 'https://openstax.org/books/calculus-volume-2/pages/4-1-basics-of-differential-equations' },
    { t: R`OpenStax Calculus Vol. 2, §4.3 Separable Equations`, url: 'https://openstax.org/books/calculus-volume-2/pages/4-3-separable-equations' },
    { t: R`OpenStax Calculus Vol. 2, §4.5 First-order Linear Equations`, url: 'https://openstax.org/books/calculus-volume-2/pages/4-5-first-order-linear-equations' },
    { t: R`Wikipedia: Integrating factor`, url: 'https://en.wikipedia.org/wiki/Integrating_factor' }
  ]
});
})();
