// Book chapter: Permutations and Combinations. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- helpers ----------
function lab(x, y, t, c, size, o) { o = o || {}; return D.text(x, y, t, { size: size || 11, math: false, color: c || 'k', anchor: o.anchor, bold: o.bold }); }

// ---------- figures ----------
var figTree = D.svg(460, 200, (function () {
  var out = [lab(30, 100, 'start', 'm', 10)], shirts = ['S₁', 'S₂', 'S₃'], pants = ['P₁', 'P₂'];
  shirts.forEach(function (s, i) {
    var y = 40 + i * 60;
    out.push(D.line(55, 100, 140, y, { color: 'b', w: 1.6 }), lab(155, y, s, 'b', 12, { bold: true }));
    pants.forEach(function (p, j) {
      var y2 = y - 15 + j * 30;
      out.push(D.line(170, y, 250, y2, { color: 'o', w: 1.4 }), lab(265, y2, p, 'o', 11, { bold: true }), lab(300, y2, '(' + s + ', ' + p + ')', 'm', 10, { anchor: 'start' }));
    });
  });
  out.push(lab(420, 100, '3 × 2 = 6', 'g', 13, { bold: true }), lab(420, 118, 'outfits', 'g', 10));
  return out;
})(), 'Tree diagram for the multiplication principle');

var figCircle = D.svg(220, 200, (function () {
  var out = [D.circle(110, 100, 60, { color: 'm', w: 1.2 })], names = ['A', 'B', 'C', 'D', 'E', 'F'];
  names.forEach(function (n, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 6, x = 110 + 60 * Math.cos(a), y = 100 + 60 * Math.sin(a); out.push(D.circle(x, y, 14, { color: 'b', fill: 'soft', w: 1.4 }), lab(x, y + 1, n, 'b', 12, { bold: true })); });
  out.push(lab(110, 100, 'table', 'm', 10), lab(110, 190, 'fix A; arrange the other 5: 5!', 'g', 10));
  return out;
})(), 'Circular arrangement');

var figPolygon = D.svg(240, 220, (function () {
  var out = [], n = 8, P = [];
  for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; P.push([120 + 80 * Math.cos(a), 105 + 80 * Math.sin(a)]); }
  for (var i2 = 0; i2 < n; i2++) for (var j = i2 + 2; j < n; j++) { if (i2 === 0 && j === n - 1) continue; out.push(D.line(P[i2][0], P[i2][1], P[j][0], P[j][1], { color: 'o', w: 0.9, dash: '3 3' })); }
  out.push(D.poly(P, { closed: true, color: 'b', w: 2 }));
  P.forEach(function (p) { out.push(D.dot(p[0], p[1], { r: 3.5, color: 'b' })); });
  out.push(lab(120, 210, 'octagon: ⁸C₂ − 8 = 20 diagonals', 'm', 10));
  return out;
})(), 'Diagonals of an octagon');

var figRoutes = D.svg(420, 170, (function () {
  var out = [], A = [40, 85], B = [210, 85], C = [380, 85];
  [-50, 0, 50].forEach(function (h, i) { out.push(D.path('M' + (A[0] + 13) + ',' + A[1] + ' Q125,' + (85 + h * 1.4) + ' ' + (B[0] - 13) + ',' + B[1], { color: 'b', w: 1.8 })); });
  [-60, -20, 20, 60].forEach(function (h) { out.push(D.path('M' + (B[0] + 13) + ',' + B[1] + ' Q295,' + (85 + h * 1.2) + ' ' + (C[0] - 13) + ',' + C[1], { color: 'o', w: 1.8 })); });
  [[A, 'A'], [B, 'B'], [C, 'C']].forEach(function (p) { out.push(D.circle(p[0][0], p[0][1], 13, { color: 'k', fill: 'soft', w: 1.4 }), lab(p[0][0], p[0][1] + 1, p[1], 'k', 12, { bold: true })); });
  out.push(lab(125, 160, '3 roads', 'b', 11), lab(295, 160, '4 roads', 'o', 11), lab(210, 14, 'A to C through B: 3 × 4 = 12 routes', 'g', 11));
  return out;
})(), 'Three roads from A to B and four from B to C');

var figGaps = D.svg(420, 110, (function () {
  var out = [];
  for (var i = 0; i < 5; i++) out.push(D.circle(70 + i * 70, 50, 18, { color: 'b', fill: 'soft', w: 1.4 }), lab(70 + i * 70, 51, 'B', 'b', 12, { bold: true }));
  for (var g = 0; g < 6; g++) out.push(D.rect(26 + g * 70, 36, 18, 28, { color: 'o', w: 1.4, dash: '3 3' }), lab(35 + g * 70, 84, '^', 'o', 12));
  out.push(lab(210, 104, '5 boys make 6 gaps; put each girl in a different gap', 'm', 11));
  return out;
})(), 'Gap method');

var figStars = D.svg(420, 110, (function () {
  var out = [], seq = '**|****|****', x = 40;
  seq.split('').forEach(function (ch) { if (ch === '*') out.push(D.circle(x, 45, 11, { color: 'o', fill: 'soft', w: 1.4 })); else out.push(D.line(x, 20, x, 70, { color: 'b', w: 3 })); x += 30; });
  out.push(lab(55, 92, 'box 1: 2', 'm', 11), lab(175, 92, 'box 2: 4', 'm', 11), lab(325, 92, 'box 3: 4', 'm', 11));
  return out;
})(), 'Stars and bars: 10 balls and 2 bars');

var figGrid = D.svg(240, 220, (function () {
  var out = [], s = 40, x0 = 40, y0 = 20;
  for (var i = 0; i <= 4; i++) { out.push(D.line(x0, y0 + i * s, x0 + 4 * s, y0 + i * s, { color: i === 1 || i === 3 ? 'o' : 'm', w: i === 1 || i === 3 ? 2.4 : 1 })); out.push(D.line(x0 + i * s, y0, x0 + i * s, y0 + 4 * s, { color: i === 0 || i === 2 ? 'b' : 'm', w: i === 0 || i === 2 ? 2.4 : 1 })); }
  out.push(D.rect(x0, y0 + s, 2 * s, 2 * s, { color: 'g', fill: 'soft', w: 0.5 }));
  out.push(lab(120, 205, 'pick 2 of 5 vertical and 2 of 5 horizontal lines', 'm', 10));
  return out;
})(), 'Choosing two horizontal and two vertical lines gives a rectangle');

// ---------- chapter text ----------
JEE.book('maths', 'permutations-combinations', {
  intro: [
    R`How many passwords, number plates, teams or seating plans are possible? Listing them is impossible when the numbers are large, so we need systematic ways to count. <b>Permutations</b> count arrangements (order matters) and <b>combinations</b> count selections (order does not matter).`,
    R`This chapter builds everything from the fundamental principle of counting, then develops formulas for permutations (with alike objects, repetition and restrictions), combinations and their properties, and applies them to arrangement, selection and geometry problems.`
  ],
  sections: [
    { h: R`Fundamental principle of counting`, t: [0], blocks: [
      R`<b>Multiplication principle:</b> if one job can be done in m ways, and after it a second job can be done in n ways, the two jobs <b>in succession</b> can be done in m × n ways. It extends to any number of jobs.`,
      R`<b>Addition principle:</b> if a job can be done in m ways <b>or</b> (exclusively) in n ways, it can be done in m + n ways.`,
      { fig: figTree, cap: R`With 3 shirts and 2 pairs of trousers there are 3 × 2 = 6 outfits.` },
      R`Why multiply? For <b>each</b> of the m ways of doing the first job there is a full set of n ways of doing the second, so the total is n + n + … + n (m times) = mn. The tree diagram makes this visible: every first branch splits into the same number of second branches.`,
      { fig: figRoutes, cap: R`Each of the 3 roads from A to B can be followed by any of the 4 roads from B to C.` },
      { ex: { q: R`How many 3-letter code words (letters may repeat) can be formed from the 26 letters? How many if no letter repeats?`,
        steps: [R`With repetition: 26 × 26 × 26 = 17 576.`, R`Without: 26 × 25 × 24 = 15 600.`], ans: R`17 576; 15 600` } },
      { ex: { q: R`A number plate has 2 different letters followed by 4 different digits. How many plates are possible?`,
        steps: [R`Letters: 26 × 25; digits: 10 × 9 × 8 × 7.`], ans: R`3 276 000` } },
      { ex: { q: R`From city A to city B there are 3 bus routes and 2 train routes. In how many ways can a person go from A to B and come back by a different mode of transport?`,
        steps: [R`Go by bus and return by train: 3 × 2 = 6. Go by train and return by bus: 2 × 3 = 6.`, R`The two cases cannot happen together, so add.`], ans: R`12` } },
      { tip: R`"AND" (do this and then that) means multiply; "OR" (either this or that) means add.` },
      { check: { q: R`A restaurant offers 4 starters and 6 main courses. How many two-course meals are possible?`, ans: R`4 × 6 = 24.` } },
      { fig: D.svg(300, 182, (function () {
          var out = [], A = [50, 85], B = [250, 85];
          [55, 25, -5].forEach(function (cy) { out.push(D.path('M' + (A[0] + 13) + ',' + A[1] + ' Q150,' + cy + ' ' + (B[0] - 13) + ',' + B[1], { color: 'b', w: 1.8 })); });
          [125, 155].forEach(function (cy) { out.push(D.path('M' + (A[0] + 13) + ',' + A[1] + ' Q150,' + cy + ' ' + (B[0] - 13) + ',' + B[1], { color: 'o', w: 1.8, dash: '6 4' })); });
          [[A, 'A'], [B, 'B']].forEach(function (p) { out.push(D.circle(p[0][0], p[0][1], 13, { color: 'k', fill: 'soft', w: 1.4 }), lab(p[0][0], p[0][1] + 1, p[1], 'k', 12, { bold: true })); });
          out.push(lab(150, 26, '3 trains', 'b', 11, { bold: true }), lab(150, 141, '2 buses', 'o', 11, { bold: true }), lab(150, 170, 'one journey: train OR bus, 3 + 2 = 5 ways', 'g', 11));
          return out;
        })(), 'Addition principle: one choice from either of two groups'), cap: R`The addition principle. A single journey uses a train <b>or</b> a bus, never both, so the two groups of choices are simply added: 3 + 2 = 5. Compare the routes figure above, where a journey A → B → C needs a road for the first leg <b>and</b> a road for the second, and the counts multiply.` },
      R`The two principles answer two different shapes of question. If a task is done in <b>one</b> step, and that step can be chosen from one of several non-overlapping groups, the counts <b>add</b>. If a task is done in <b>several</b> steps one after another, and the number of ways for each step does not depend on the choices made earlier, the counts <b>multiply</b>. The test in words: "or" between mutually exclusive cases means add; "and then" between successive stages means multiply.`,
      R`A good habit is to write the stages as a row of empty boxes, put the number of choices in each box, and multiply. Fill the box with the strongest restriction first (a digit that must be even, a first digit that cannot be 0), because a restriction placed late may depend on what was already used.`,
      { ex: { q: R`How many three-digit numbers have all their digits different?`,
        steps: [R`Hundreds digit: any of 1 to 9 (not 0): 9 ways.`, R`Tens digit: any digit except the one used, 0 now allowed: 9 ways. Units digit: 8 ways.`], ans: R`9 × 9 × 8 = 648` } },
      { ex: { q: R`How many three-digit even numbers can be formed from the digits 1, 2, 3, 4, 5 if repetition is not allowed?`,
        steps: [R`Restricted box first: the units digit must be 2 or 4: 2 ways.`, R`Then the hundreds digit: 4 remaining digits; the tens digit: 3.`], ans: R`2 × 4 × 3 = 24` } },
      { ex: { q: R`A person can travel from Delhi to Agra by 4 trains or 3 buses, and from Agra to Jaipur by 2 trains or 5 buses. In how many ways can the person go from Delhi to Jaipur through Agra?`,
        steps: [R`First leg (one vehicle, train or bus): 4 + 3 = 7 ways, by the addition principle.`, R`Second leg: 2 + 5 = 7 ways. The two legs are successive stages, so multiply.`], ans: R`7 × 7 = 49` } },
      { mistake: R`Using the multiplication principle when the stages are not independent of the order in which they are counted. "Choose 2 of 5 students" is not 5 × 4 = 20, because choosing Asha then Bina gives the same pair as Bina then Asha. Multiplication counts <b>ordered</b> outcomes; for unordered ones, divide by the number of orders (this is where combinations come from).` }
    ] },

    { h: R`Factorial notation`, t: [0], blocks: [
      R`\(n! = n(n-1)(n-2)\cdots 2 \cdot 1\) for natural n, and \(0! = 1\). Note that \(n! = n \cdot (n-1)!\).`,
      { ex: { q: R`Evaluate \(\dfrac{8!}{6!\,2!}\) and find n if \(\dfrac{1}{8!} + \dfrac{1}{9!} = \dfrac{n}{10!}\).`,
        steps: [R`\(8!/(6!\,2!) = (8 \times 7)/2 = 28\).`, R`Multiply by 10!: \(10 \times 9 + 10 = n\).`], ans: R`28; n = 100` } },
      { ex: { q: R`Find n if \(\dfrac{n!}{(n - 2)!} = 56\).`,
        steps: [R`\(\dfrac{n!}{(n - 2)!} = n(n - 1) = 56 = 8 \times 7\).`], ans: R`n = 8` } },
      R`Factorials grow astonishingly fast: 5! = 120, 10! = 3 628 800 and 20! is about 2.4 × 10¹⁸. That is why counting by formula, not by listing, is essential. Why is 0! = 1? Because there is exactly one way to arrange nothing, and because it keeps formulas like \({}^nP_n = \frac{n!}{0!}\) and \({}^nC_n = 1\) true.`,
      { adv: R`A useful identity: \(\dfrac{(2n)!}{n!} = 2^n\,[1\cdot3\cdot5\cdots(2n - 1)]\). Separate the even factors of (2n)! as \(2\cdot4\cdots2n = 2^n n!\). For n = 3: 720/6 = 120 = 8 × 15.` },
      { check: { q: R`What is the value of 0!?`, ans: R`1.` } },
      { derive: R`Why 0! = 1`, steps: [R`For n ≥ 1 the factorials satisfy \(n! = n \times (n-1)!\): each factorial is the previous one times the new number.`, R`Put n = 1: \(1! = 1 \times 0!\). Since 1! = 1, we must take \(0! = 1\) if the rule is to hold for n = 1 as well.`, R`Counting agrees: there is exactly one way to arrange nothing (do nothing), and the formula \({}^nP_n = \dfrac{n!}{0!}\) gives n! only if 0! = 1.`] },
      R`Factorials grow faster than any power: 10! is already 3 628 800, and 20! has 19 digits. In problems it is almost always better to cancel factorials than to multiply them out. Write the larger factorial in terms of the smaller: \(\dfrac{n!}{(n-2)!} = n(n-1)\), \(\dfrac{(n+1)!}{(n-1)!} = (n+1)n\).`,
      { ex: { q: R`Solve \(\dfrac{n!}{(n-2)!} = 56\).`,
        steps: [R`The left side is n(n − 1). So n² − n − 56 = 0, that is (n − 8)(n + 7) = 0.`, R`n must be a positive integer.`], ans: R`n = 8` } },
      { h3: R`Highest power of a prime in n!` },
      R`To find the highest power of a prime p dividing n!, count the multiples of p up to n, then the multiples of p² (each contributes one extra factor p), then of p³, and so on (Legendre's formula):`,
      R`\[E_p(n!) = \left[\frac{n}{p}\right] + \left[\frac{n}{p^2}\right] + \left[\frac{n}{p^3}\right] + \cdots\]`,
      R`Here [x] is the greatest integer not exceeding x. The sum stops as soon as \(p^k > n\).`,
      { ex: { q: R`Find the highest power of 2 that divides 20!.`,
        steps: [R`[20/2] = 10, [20/4] = 5, [20/8] = 2, [20/16] = 1.`], ans: R`10 + 5 + 2 + 1 = 18, so 2¹⁸` } },
      { ex: { q: R`How many zeros are there at the end of 100!?`,
        steps: [R`Each trailing zero needs a factor 10 = 2 × 5. Factors 2 are plentiful, so count the factors 5.`, R`[100/5] = 20, [100/25] = 4, [100/125] = 0.`], ans: R`24 zeros` } }
    ] },

    { h: R`Permutations: P(n, r)`, t: [1, 3], blocks: [
      R`A <b>permutation</b> is an arrangement of objects in a definite order. The number of arrangements of r objects chosen from n distinct objects (no repetition) is`,
      { derive: R`Formula for ⁿPᵣ`, open: true, steps: [R`The first place can be filled in n ways, the second in (n − 1), …, the r-th in (n − r + 1) ways.`, R`\[{}^nP_r = n(n-1)\cdots(n-r+1) = \frac{n!}{(n-r)!}, \qquad 0 \le r \le n\]`, R`In particular \({}^nP_n = n!\) and \({}^nP_0 = 1\).`] },
      { ex: { q: R`How many 4-digit numbers can be formed from the digits 1 to 9 if no digit repeats?`,
        steps: [R`\({}^9P_4 = 9 \times 8 \times 7 \times 6\).`], ans: R`3024` } },
      { ex: { q: R`How many 4-digit even numbers can be formed with the digits 0–9, without repetition?`,
        steps: [R`Last digit 0: the other three places 9 × 8 × 7 = 504.`, R`Last digit 2, 4, 6 or 8: first digit 8 choices (not 0, not the last digit), then 8 × 7: 4 × 8 × 8 × 7 = 1792.`], ans: R`2296` } },
      { ex: { q: R`If the letters of SACHIN are arranged in all possible ways and listed in dictionary order, what is the rank of the word SACHIN?`,
        steps: [R`Alphabetical order of the letters: A, C, H, I, N, S.`, R`Words beginning with A, C, H, I or N: 5 × 5! = 600.`, R`The first word beginning with S is S A C H I N itself.`], ans: R`601` } },
      { mistake: R`In "how many numbers" questions, forgetting that 0 cannot be the first digit. Fill the restricted place first (first digit, or last digit for even numbers), then the others.` },
      { check: { q: R`Find ⁵P₂.`, ans: R`5 × 4 = 20.` } },
      { derive: R`A useful recursion: ⁿPᵣ = ⁿ⁻¹Pᵣ + r · ⁿ⁻¹Pᵣ₋₁`, steps: [R`Fix one particular object A among the n and split the arrangements of r objects into two kinds.`, R`Arrangements without A use only the other n − 1 objects: \({}^{n-1}P_r\) of them.`, R`Arrangements with A: choose A's place (r ways), then fill the other r − 1 places from the remaining n − 1 objects: \(r \cdot {}^{n-1}P_{r-1}\).`, R`The two kinds do not overlap and together cover everything, so by the addition principle \({}^nP_r = {}^{n-1}P_r + r\,{}^{n-1}P_{r-1}\).`] },
      R`The formula ⁿPᵣ = n!/(n − r)! is the box method written compactly. Think of r boxes in a row; the first box can take any of the n objects, the second any of the n − 1 left over, and so on until the r-th box, which has n − r + 1 objects to choose from. The (n − r)! in the denominator cancels exactly the factors n − r, n − r − 1, …, 1 that would belong to boxes we do not have.`,
      { ex: { q: R`If \({}^nP_4 = 20 \times {}^nP_2\), find n.`,
        steps: [R`\(n(n-1)(n-2)(n-3) = 20\,n(n-1)\). Cancel n(n − 1) (non-zero since n ≥ 4).`, R`\((n-2)(n-3) = 20 = 5 \times 4\), so n − 2 = 5.`], ans: R`n = 7` } },
      { ex: { q: R`In how many ways can 3 prizes (first, second, third) be given to a class of 10 students if no student gets more than one prize?`,
        steps: [R`The prizes are different, so order matters: \({}^{10}P_3 = 10 \times 9 \times 8\).`], ans: R`720` } },
      { ex: { q: R`How many 4-letter words (with or without meaning) can be formed from the letters of the word LOGARITHMS if no letter is repeated? How many of them begin with L?`,
        steps: [R`LOGARITHMS has 10 different letters: \({}^{10}P_4 = 5040\).`, R`Beginning with L: the other 3 places from the remaining 9 letters: \({}^9P_3 = 504\).`], ans: R`5040; 504 begin with L` } }
    ] },

    { h: R`Permutations when some objects are alike`, t: [1], blocks: [
      R`The number of arrangements of n objects of which p are alike of one kind, q of another and r of a third (the rest distinct) is \[\frac{n!}{p!\,q!\,r!}.\] Swapping identical objects does not create a new arrangement, so we divide out those orderings.`,
      { ex: { q: R`How many arrangements are there of the letters of MISSISSIPPI?`,
        steps: [R`11 letters: M 1, I 4, S 4, P 2.`, R`\(\dfrac{11!}{4!\,4!\,2!}\).`], ans: R`34 650` } },
      { ex: { q: R`How many arrangements of ALLAHABAD are there? In how many of the arrangements of MISSISSIPPI are the four I's together?`,
        steps: [R`ALLAHABAD: 9 letters with A four times and L twice: \(\dfrac{9!}{4!\,2!}\).`, R`MISSISSIPPI with IIII as one block: 8 objects (M, block, S × 4, P × 2): \(\dfrac{8!}{4!\,2!}\).`], ans: R`7560; 840` } },
      { check: { q: R`How many distinct arrangements does BANANA have?`, ans: R`6!/(3! 2!) = 60.` } },
      { fig: D.svg(370, 172, (function () {
          var out = [], xs = [70, 185, 300], top = ['A₁A₂B', 'A₁BA₂', 'BA₁A₂'], bot = ['A₂A₁B', 'A₂BA₁', 'BA₂A₁'], fin = ['AAB', 'ABA', 'BAA'];
          out.push(lab(185, 14, 'label the two A’s, then erase the labels', 'm', 11));
          xs.forEach(function (x, i) {
            out.push(D.rect(x - 42, 26, 84, 58, { color: 'b', r: 6, w: 1.2 }), lab(x, 44, top[i], 'b', 12), lab(x, 68, bot[i], 'b', 12));
            out.push(D.arrow(x, 88, x, 108, { color: 'g', w: 1.4 }), lab(x, 124, fin[i], 'o', 13, { bold: true }));
          });
          out.push(lab(185, 156, '3! = 6 labelled orders ÷ 2! = 3 different words', 'g', 11));
          return out;
        })(), 'Why identical objects divide by the factorial'), cap: R`If the two A's were different (A₁, A₂) there would be 3! = 6 orders. Erasing the labels merges the orders in pairs (each box), because swapping A₁ and A₂ does not change the word. So the number of distinct words is 3!/2! = 3.` },
      { derive: R`Arrangements of n objects with p alike, q alike, r alike`, steps: [R`Let x be the number of distinct arrangements. In any one of them, label the p alike objects 1, 2, …, p: they can be labelled in p! ways, each giving a different arrangement of distinguishable objects.`, R`Do the same for the q and the r alike objects. Each distinct arrangement then gives \(p!\,q!\,r!\) arrangements of n different objects, and every arrangement of n different objects arises exactly once this way.`, R`So \(x \cdot p!\,q!\,r! = n!\), giving \[x = \frac{n!}{p!\,q!\,r!}\]`] },
      { ex: { q: R`How many different arrangements of the letters of BANANA are there?`,
        steps: [R`6 letters: A three times, N twice, B once.`, R`\(\dfrac{6!}{3!\,2!} = \dfrac{720}{12}\).`], ans: R`60` } },
      { ex: { q: R`Find the number of arrangements of the letters of INDEPENDENCE. In how many of them do all the vowels come together?`,
        steps: [R`12 letters: E 4 times, N 3, D 2, I, P, C once each. Total \(\dfrac{12!}{4!\,3!\,2!} = 1\,663\,200\).`, R`Vowels: E, E, E, E, I. Tie them into one block. The block arranges internally in \(\dfrac{5!}{4!} = 5\) ways.`, R`Units outside: the block plus N, N, N, D, D, P, C, that is 8 units: \(\dfrac{8!}{3!\,2!} = 3360\).`], ans: R`1 663 200 in all; 3360 × 5 = 16 800 with the vowels together` } },
      R`The same idea handles any "fixed relative order" condition. If the letters A, B, C must appear in that order (not necessarily together) in an arrangement of n different letters, treat A, B, C as three identical marks, arrange, and then write A, B, C into the marks in the only allowed order: the count is n!/3!.`
    ] },

    { h: R`Permutations with repetition allowed`, t: [1], blocks: [
      R`If each of r places can be filled by any of n distinct objects (repetition allowed), the number of arrangements is \(n^r\). Example: 4-digit PINs from 10 digits: \(10^4\) = 10 000.`,
      { ex: { q: R`In how many ways can 5 letters be posted in 3 letter boxes?`,
        steps: [R`Each letter has 3 choices, independently: \(3^5\).`], ans: R`243` } },
      { mistake: R`Writing 5³ for "5 letters in 3 boxes". Each letter (the object being placed) chooses a box, so it is (number of boxes)^(number of letters) = 3⁵.` },
      { ex: { q: R`How many functions are there from a set with 3 elements to a set with 4 elements?`,
        steps: [R`Each of the 3 elements independently chooses one of the 4 images.`], ans: R`4³ = 64` } },
      { check: { q: R`How many 4-digit numbers (repetition allowed) can be formed from the digits 1–9?`, ans: R`9⁴ = 6561.` } },
      R`With repetition allowed, every box has the full n choices, which is why the answer is a power: \(n^r\). Count carefully which objects go into which boxes: "r letters posted in n letter boxes" is \(n^r\) (each letter chooses a box), while "n boxes each get one of r colours" is \(r^n\). Always ask: who is choosing, and from how many?`,
      { ex: { q: R`How many four-digit numbers have at least one digit repeated?`,
        steps: [R`All four-digit numbers: 9000 (from 1000 to 9999).`, R`With all digits different: 9 × 9 × 8 × 7 = 4536.`, R`"At least one repeated" is the complement.`], ans: R`9000 − 4536 = 4464` } },
      { ex: { q: R`A set A has 3 elements and a set B has 4 elements. How many functions from A to B are there? How many of them are one-one?`,
        steps: [R`Each element of A chooses its image from 4 elements: \(4^3 = 64\) functions.`, R`One-one: the three images must be different: \({}^4P_3 = 24\).`], ans: R`64 functions; 24 one-one` } },
      { ex: { q: R`In how many ways can 5 letters be posted in 3 letter boxes?`,
        steps: [R`Each letter has 3 choices of box, independently.`], ans: R`3⁵ = 243 (not 5³)` } }
    ] },

    { h: R`Permutations with restrictions; circular permutations`, t: [1], blocks: [
      { points: [
        R`<b>Objects together:</b> treat the group as one unit, arrange the units, then arrange inside the group.`,
        R`<b>No two of some objects together:</b> arrange the others first, then place the restricted objects in the gaps between them (gap method).`,
        R`<b>Fixed positions:</b> place the restricted objects first.`
      ] },
      { ex: { q: R`In how many ways can 5 boys and 3 girls stand in a row if (a) the girls are together; (b) no two girls are together?`,
        steps: [R`(a) Girls as one block: 6 units → 6!; girls inside → 3!: 720 × 6 = 4320.`, R`(b) Boys first: 5! = 120; 6 gaps for 3 girls: ⁶P₃ = 120; total 14 400.`], ans: R`4320; 14 400` } },
      R`<b>Circular permutations:</b> n distinct objects around a circle can be arranged in \((n - 1)!\) ways (fix one object to remove identical rotations). If clockwise and anticlockwise arrangements are the same (necklace, garland), the number is \(\frac{(n - 1)!}{2}\).`,
      { fig: figCircle, cap: R`Rotating everyone one seat gives the same circular arrangement, so we fix one person.` },
      { fig: figGaps, cap: R`The gap method: once the 5 boys stand in a row there are 6 gaps (including both ends). Placing the girls in different gaps guarantees that no two are side by side.` },
      { ex: { q: R`In how many ways can 8 people sit at a round table if two particular people must sit together? And how many necklaces can be made from 6 different beads?`,
        steps: [R`Tie the two together: 7 units round a table, (7 − 1)! = 720, times 2 for the pair's order.`, R`Necklace: a flip gives the same necklace, so (6 − 1)!/2.`], ans: R`1440; 60` } },
      { ex: { q: R`In how many arrangements of the letters of ARTICLE do the vowels occupy only the even places?`,
        steps: [R`7 letters; even places 2, 4, 6 (three of them) for the vowels A, I, E: 3! ways.`, R`The 4 consonants fill the 4 odd places: 4! ways.`], ans: R`3! × 4! = 144` } },
      { tip: R`For round tables, fix one person first and arrange the rest in a line; then apply any other restriction exactly as you would for a row.` },
      { check: { q: R`In how many ways can 6 people sit at a round table?`, ans: R`5! = 120.` } },
      { fig: D.svg(440, 154, (function () {
          var out = [], L = ['A', 'B', 'C', 'D'], cx, k, i;
          for (k = 0; k < 4; k++) {
            cx = 60 + k * 107;
            out.push(D.circle(cx, 66, 19, { color: 'm', w: 1.2 }));
            for (i = 0; i < 4; i++) { var a = -Math.PI / 2 + (i + k) * Math.PI / 2; out.push(lab(cx + 30 * Math.cos(a), 66 + 30 * Math.sin(a) + 1, L[i], i === 0 ? 'o' : 'b', 13, { bold: true })); }
            if (k < 3) out.push(D.arrow(cx + 42, 66, cx + 65, 66, { color: 'g', w: 1.3 }));
          }
          out.push(lab(220, 140, 'each seat moves one place: same neighbours, same circular order', 'm', 11));
          return out;
        })(), 'The four rotations of one circular arrangement'), cap: R`In a row, ABCD, DABC, CDAB and BCDA are four different arrangements. Around a circle they are one arrangement turned through 90°, 180° and 270°: everyone keeps the same left and right neighbours. Each circular arrangement appears n times among the n! row arrangements, so there are n!/n = (n − 1)! circular ones.` },
      { derive: R`Circular arrangements: (n − 1)! and (n − 1)!/2`, steps: [R`Cut a circular arrangement of n distinct objects at any of its n gaps and read clockwise: you get a row arrangement. Different cuts give the n rotations, all distinct as rows.`, R`Every row arrangement arises from exactly one circular arrangement this way. So \(n \times (\text{number of circular arrangements}) = n!\), giving \((n-1)!\).`, R`Equivalently, fix one object's seat to remove the rotations, then arrange the rest: \((n-1)!\).`, R`For a necklace or garland, which can also be flipped over, clockwise and anticlockwise orders are the same arrangement. Each arrangement is then counted twice, so (for n ≥ 3) the count is \(\dfrac{(n-1)!}{2}\).`] },
      { ex: { q: R`In how many ways can 5 boys and 5 girls sit around a round table so that boys and girls alternate?`,
        steps: [R`Seat the 5 boys first around the table: (5 − 1)! = 24 ways.`, R`This fixes 5 gaps between them, which are now distinguishable seats. The girls fill them in 5! = 120 ways.`], ans: R`24 × 120 = 2880` } },
      { ex: { q: R`In how many ways can 8 people sit around a round table if two particular persons must not sit next to each other?`,
        steps: [R`All circular arrangements: 7! = 5040.`, R`The two together: treat them as one unit, giving 7 units around the table: 6! ways, times 2 for their internal order: 1440.`], ans: R`5040 − 1440 = 3600` } },
      { ex: { q: R`How many different necklaces can be made from 6 different beads?`,
        steps: [R`Circular arrangements (6 − 1)! = 120; a necklace can be turned over, so divide by 2.`], ans: R`60` } },
      { mistake: R`Dividing by 2 for people around a table. People sitting at a table are seen from above, and a clockwise order is different from the anticlockwise one (your left neighbour becomes your right neighbour). Only for objects that can be turned over, such as beads on a necklace or flowers on a garland, do the two directions coincide.` }
    ] },

    { h: R`Combinations: C(n, r) and its properties`, t: [2], blocks: [
      R`A <b>combination</b> is a selection in which order does not matter. The number of ways to choose r objects from n distinct objects is \[{}^nC_r = \binom{n}{r} = \frac{n!}{r!\,(n - r)!}.\]`,
      { points: [R`\({}^nC_0 = {}^nC_n = 1\); \({}^nC_1 = n\).`, R`\({}^nC_r = {}^nC_{n-r}\) (choosing r to take = choosing n − r to leave). So if \({}^nC_x = {}^nC_y\), then x = y or x + y = n.`, R`<b>Pascal's rule:</b> \({}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r\).`, R`\({}^nC_r = \dfrac{n}{r}\,{}^{n-1}C_{r-1}\); \(\sum_{r=0}^{n} {}^nC_r = 2^n\).`] },
      { ex: { q: R`If \({}^nC_9 = {}^nC_8\), find \({}^nC_{17}\).`,
        steps: [R`9 + 8 = n ⟹ n = 17.`], ans: R`¹⁷C₁₇ = 1` } },
      { ex: { q: R`If \({}^{2n}C_3 : {}^nC_3 = 11 : 1\), find n.`,
        steps: [R`\(\dfrac{2n(2n - 1)(2n - 2)}{n(n - 1)(n - 2)} = \dfrac{4(2n - 1)}{n - 2} = 11\).`, R`8n − 4 = 11n − 22, so 3n = 18.`], ans: R`n = 6` } },
      R`<b>Why \({}^nC_r = {}^nC_{n-r}\) and Pascal's rule are true without algebra.</b> Choosing 3 players for a team out of 10 is the same as choosing the 7 who stay out, so \({}^{10}C_3 = {}^{10}C_7\). For Pascal's rule, look at one particular object: a selection of r from n + 1 either includes it (choose the other r − 1 from n) or leaves it out (choose all r from n), so \({}^{n+1}C_r = {}^nC_{r-1} + {}^nC_r\).`,
      { check: { q: R`Find ¹⁰C₃.`, ans: R`120.` } },
      { fig: D.svg(400, 212, (function () {
          var out = [], rows = [], n, k, x, y;
          for (n = 0; n <= 6; n++) { rows[n] = [1]; for (k = 1; k <= n; k++) rows[n][k] = k === n ? 1 : rows[n - 1][k - 1] + rows[n - 1][k]; }
          function px(nn, kk) { return 210 + (kk - nn / 2) * 44; }
          function py(nn) { return 20 + nn * 26; }
          out.push(D.circle(px(5, 2), py(5), 13, { color: 'o', fill: 'soft', w: 1.4 }), D.circle(px(5, 3), py(5), 13, { color: 'o', fill: 'soft', w: 1.4 }), D.circle(px(6, 3), py(6), 13, { color: 'g', fill: 'soft', w: 1.6 }));
          for (n = 0; n <= 6; n++) { out.push(lab(24, py(n) + 1, 'n = ' + n, 'm', 10)); for (k = 0; k <= n; k++) out.push(lab(px(n, k), py(n) + 1, String(rows[n][k]), 'k', 12)); }
          out.push(lab(210, 204, 'Pascal’s rule: ⁵C₂ + ⁵C₃ = ⁶C₃, that is 10 + 10 = 20', 'g', 11));
          return out;
        })(), 'Pascal triangle built from Pascal rule'), cap: R`Row n lists ⁿC₀, ⁿC₁, …, ⁿCₙ. Every inner entry is the sum of the two entries just above it (Pascal's rule), and each row reads the same from both ends (ⁿCᵣ = ⁿCₙ₋ᵣ).` },
      { derive: R`Proof of ⁿCᵣ = ⁿCₙ₋ᵣ`, steps: [R`Algebra: \({}^nC_{n-r} = \dfrac{n!}{(n-r)!\,(n-(n-r))!} = \dfrac{n!}{(n-r)!\,r!} = {}^nC_r\).`, R`Counting: choosing the r objects to take is the same act as choosing the n − r objects to leave behind. Each selection of r corresponds to exactly one selection of n − r, so the two numbers are equal.`, R`Consequence: if \({}^nC_a = {}^nC_b\) with a ≠ b, then a + b = n.`] },
      { derive: R`Proof of Pascal's rule ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ`, steps: [R`Counting: take n + 1 objects, one of them special (call it S). Selections of r from the n + 1 either leave S out, \({}^nC_r\) ways, or include S and choose the other r − 1 from the n ordinary ones, \({}^nC_{r-1}\) ways. Adding gives \({}^{n+1}C_r\).`, R`Algebra: \({}^nC_r + {}^nC_{r-1} = \dfrac{n!}{r!\,(n-r)!} + \dfrac{n!}{(r-1)!\,(n-r+1)!}\).`, R`Take the common denominator \(r!\,(n-r+1)!\): the numerator is \(n!\,[(n-r+1) + r] = n!\,(n+1) = (n+1)!\).`, R`So the sum is \(\dfrac{(n+1)!}{r!\,(n+1-r)!} = {}^{n+1}C_r\).`] },
      { derive: R`The ratio of successive coefficients`, steps: [R`\(\dfrac{{}^nC_r}{{}^nC_{r-1}} = \dfrac{n!}{r!\,(n-r)!} \cdot \dfrac{(r-1)!\,(n-r+1)!}{n!} = \dfrac{n-r+1}{r}\).`, R`This ratio is greater than 1 while \(r < \dfrac{n+1}{2}\), so the coefficients increase up to the middle and then decrease. The largest is \({}^nC_{n/2}\) for even n, and \({}^nC_{(n-1)/2} = {}^nC_{(n+1)/2}\) for odd n.`] },
      { ex: { q: R`If \({}^nC_{r-1} = 36\), \({}^nC_r = 84\) and \({}^nC_{r+1} = 126\), find n and r.`,
        steps: [R`\(\dfrac{{}^nC_r}{{}^nC_{r-1}} = \dfrac{n-r+1}{r} = \dfrac{84}{36} = \dfrac73\), so \(3n + 3 = 10r\).`, R`\(\dfrac{{}^nC_{r+1}}{{}^nC_r} = \dfrac{n-r}{r+1} = \dfrac{126}{84} = \dfrac32\), so \(2n - 3 = 5r\).`, R`From these, \(\dfrac{3n+3}{2} = 2n - 3\), so n = 9 and then r = 3. Check: ⁹C₂ = 36, ⁹C₃ = 84, ⁹C₄ = 126.`], ans: R`n = 9, r = 3` } },
      { ex: { q: R`Evaluate \({}^{5}C_{2} + {}^{5}C_{3} + {}^{6}C_{4}\) using Pascal's rule.`,
        steps: [R`\({}^5C_2 + {}^5C_3 = {}^6C_3\). Then \({}^6C_3 + {}^6C_4 = {}^7C_4\).`], ans: R`⁷C₄ = 35` } }
    ] },

    { h: R`Relation between P(n, r) and C(n, r)`, t: [2], blocks: [
      R`Each selection of r objects can be arranged in r! ways, so \[{}^nP_r = r!\,{^nC_r}.\] Counting arrangements = counting selections × arranging each selection. This is the bridge between the two ideas.`,
      { ex: { q: R`If \({}^nP_r = 720\) and \({}^nC_r = 120\), find r.`,
        steps: [R`r! = 720/120 = 6 ⟹ r = 3.`], ans: R`r = 3 (and n = 10)` } },
      { ex: { q: R`List the selections and the arrangements of 2 letters from A, B, C.`,
        steps: [R`Selections: {A, B}, {A, C}, {B, C}: ³C₂ = 3.`, R`Each selection can be written in 2! = 2 orders: AB, BA, AC, CA, BC, CB: ³P₂ = 6 = 2! × 3.`], ans: R`3 selections, 6 arrangements` } },
      { tip: R`Ask "does changing the order give something new?" A committee, a hand of cards or a set of chosen questions: no, so use C. A president-and-secretary pair, a number, a word or a queue: yes, so use P.` },
      { check: { q: R`Which is larger for r ≥ 2: ⁿPᵣ or ⁿCᵣ?`, ans: R`ⁿPᵣ, since it equals r! × ⁿCᵣ.` } },
      { derive: R`Formula for ⁿCᵣ from ⁿPᵣ`, open: true, steps: [R`Count the arrangements of r objects chosen from n in two stages: first <b>select</b> the r objects (\({}^nC_r\) ways), then <b>arrange</b> the selected r in a row (r! ways).`, R`Every arrangement is produced exactly once, so by the multiplication principle \({}^nP_r = {}^nC_r \times r!\).`, R`Therefore \[{}^nC_r = \frac{{}^nP_r}{r!} = \frac{n!}{r!\,(n-r)!}\]`, R`Checks: \({}^nC_0 = {}^nC_n = 1\) (one way to take nothing, one way to take everything) and \({}^nC_1 = n\).`] },
      R`This relation is the cleanest way to decide between P and C. Ask whether swapping two chosen objects gives a new outcome. If it does (president and secretary, first and second prize, digits of a number), use permutations. If it does not (a committee, a hand of cards, a set of questions), use combinations. A mixed problem is "choose, then arrange": \({}^nC_r\) for the choice, times the number of ways to arrange what was chosen.`,
      { ex: { q: R`From 8 people, in how many ways can we choose (a) a committee of 3 (b) a president, a secretary and a treasurer?`,
        steps: [R`(a) Order does not matter: ⁸C₃ = 56.`, R`(b) The three posts are different: ⁸P₃ = 336 = 56 × 3!, since each committee can share out the three posts in 3! ways.`], ans: R`(a) 56 (b) 336` } },
      { ex: { q: R`Find r if \({}^{12}P_r = 1320\) and \({}^{12}C_r = 220\).`,
        steps: [R`\(r! = \dfrac{{}^{12}P_r}{{}^{12}C_r} = \dfrac{1320}{220} = 6\).`], ans: R`r = 3` } }
    ] },

    { h: R`Selections with restrictions`, t: [2], blocks: [
      { points: [
        R`<b>Particular objects always included:</b> choose the rest from the remaining: \({}^{n-k}C_{r-k}\). <b>Always excluded:</b> \({}^{n-k}C_r\).`,
        R`<b>"At least one":</b> total minus "none".`,
        R`<b>Total selections</b> (any number, at least one) from n distinct objects: \(2^n - 1\).`,
        R`<b>Identical objects:</b> from p alike of one kind, q of another, r of another, the number of selections (taking any number) is \((p+1)(q+1)(r+1) - 1\) (excluding the empty selection).`,
        R`The number of divisors of \(N = p_1^{a}p_2^{b}p_3^{c}\) is \((a+1)(b+1)(c+1)\).`
      ] },
      { ex: { q: R`A committee of 4 is to be chosen from 6 men and 4 women. In how many ways if it must contain at least one woman?`,
        steps: [R`Total ¹⁰C₄ = 210; all men ⁶C₄ = 15.`], ans: R`195` } },
      { ex: { q: R`In how many ways can a committee of 3 men and 2 women be formed from 7 men and 5 women?`,
        steps: [R`⁷C₃ × ⁵C₂ = 35 × 10.`], ans: R`350` } },
      { ex: { q: R`A student must answer 10 of 13 questions, including at least 4 of the first 5. In how many ways can the student choose?`,
        steps: [R`Exactly 4 of the first 5: ⁵C₄ × ⁸C₆ = 5 × 28 = 140.`, R`All 5 of the first 5: ⁵C₅ × ⁸C₅ = 56.`], ans: R`196` } },
      { ex: { q: R`A fruit basket has 3 apples, 4 oranges and 5 mangoes (fruits of one kind are identical). How many selections of at least one fruit are possible?`,
        steps: [R`Apples: take 0 to 3 (4 choices); oranges 5 choices; mangoes 6 choices.`, R`Subtract the empty selection.`], ans: R`4 × 5 × 6 − 1 = 119` } },
      { check: { q: R`How many divisors does 360 = 2³ · 3² · 5 have?`, ans: R`4 × 3 × 2 = 24.` } },
      { derive: R`Number of divisors of N = p₁ᵃ p₂ᵇ p₃ᶜ`, steps: [R`Every divisor of N has the form \(p_1^{x}p_2^{y}p_3^{z}\) with 0 ≤ x ≤ a, 0 ≤ y ≤ b, 0 ≤ z ≤ c, and different exponent choices give different divisors (unique factorisation).`, R`So choosing a divisor means choosing x (a + 1 ways), then y (b + 1 ways), then z (c + 1 ways).`, R`By the multiplication principle the count is \((a+1)(b+1)(c+1)\). This includes 1 and N itself; subtract 2 for the proper divisors other than 1 and N.`] },
      { ex: { q: R`How many divisors of 360 are even? How many are odd?`,
        steps: [R`360 = 2³ · 3² · 5. An even divisor needs the power of 2 to be at least 1: x ∈ {1, 2, 3}, 3 choices; y: 3 choices; z: 2 choices.`, R`Odd divisors have x = 0: 1 × 3 × 2.`], ans: R`18 even, 6 odd (total 24)` } },
      { ex: { q: R`How many selections of 4 letters can be made from the letters of EXAMINATION?`,
        steps: [R`Letters: A, I, N twice each; E, X, M, T, O once. So 8 different letters, three of which come in pairs.`, R`All four different: ⁸C₄ = 70. One pair and two different others: ³C₁ × ⁷C₂ = 3 × 21 = 63. Two pairs: ³C₂ = 3.`], ans: R`70 + 63 + 3 = 136` } },
      R`Problems on "at least" or "at most" are usually fastest by cases, listed in a small table, or by the complement. For "at least one", the complement (none at all) is almost always one simple term. For "at least two", the complement has two terms: none, and exactly one.`,
      { ex: { q: R`A box has 5 red and 4 blue balls (all different). In how many ways can 3 balls be drawn so that at least 2 are red?`,
        steps: [R`Exactly 2 red: ⁵C₂ × ⁴C₁ = 40. All 3 red: ⁵C₃ = 10.`], ans: R`50` } }
    ] },

    { h: R`Arrangement and selection problems`, t: [4], blocks: [
      R`Many problems need a selection followed by an arrangement: first choose (combinations), then arrange (multiply by the number of orders).`,
      { ex: { q: R`How many words (with or without meaning) of 3 consonants and 2 vowels can be formed from 7 consonants and 4 vowels?`,
        steps: [R`Choose: ⁷C₃ × ⁴C₂ = 35 × 6 = 210.`, R`Arrange the 5 letters: 5! = 120. Total 210 × 120.`], ans: R`25 200` } },
      R`<b>Distribution of identical objects:</b> the number of ways to put n identical objects into r distinct boxes (empty boxes allowed) is \({}^{n+r-1}C_{r-1}\) (stars and bars); with each box non-empty, \({}^{n-1}C_{r-1}\).`,
      { fig: figStars, cap: R`10 identical balls (circles) and 2 bars (dividers) in a row: every arrangement of the 12 symbols is one way of filling 3 boxes. Here the boxes get 2, 4 and 4 balls. Choosing which 2 of the 12 places hold the bars gives ¹²C₂ = 66 ways.` },
      { ex: { q: R`In how many ways can 10 identical balls be put into 3 distinct boxes?`,
        steps: [R`\({}^{10+3-1}C_{3-1} = {}^{12}C_2\).`], ans: R`66` } },
      { ex: { q: R`Find the number of solutions of x + y + z = 10 in (a) non-negative integers (b) positive integers.`,
        steps: [R`(a) This is the ball-and-box problem again: ¹²C₂ = 66.`, R`(b) Give each variable 1 first, leaving 7 to share freely: \({}^{7+2}C_2 = {}^9C_2\).`], ans: R`(a) 66 (b) 36` } },
      { ex: { q: R`In how many ways can 5 different balls be put into 3 different boxes so that no box is empty?`,
        steps: [R`All ways: 3⁵ = 243. Subtract those missing a particular box: 3 × 2⁵ = 96. Add back those missing two boxes (counted twice): 3 × 1 = 3.`], ans: R`243 − 96 + 3 = 150` } },
      { adv: R`<b>Dividing into groups:</b> 2n distinct objects into two equal unlabelled groups: \(\dfrac{(2n)!}{2!\,(n!)^2}\); into groups of sizes p, q, r (all different): \(\dfrac{(p+q+r)!}{p!\,q!\,r!}\). <b>Derangements</b> (no object in its own place): \(D_n = n!\left(1 - \frac1{1!} + \frac1{2!} - \dots + \frac{(-1)^n}{n!}\right)\); D₃ = 2, D₄ = 9.` },
      { ex: { q: R`In how many ways can 12 different books be divided into 3 unlabelled groups of 4?`,
        steps: [R`If the groups were labelled: \(\dfrac{12!}{4!\,4!\,4!}\). The 3 equal groups can be permuted among themselves in 3! ways without changing the division.`], ans: R`\(\dfrac{12!}{(4!)^3\,3!} = 5775\)` } },
      { check: { q: R`How many ways are there to choose 2 books from 5 and arrange them on a shelf?`, ans: R`⁵P₂ = 20.` } },
      { derive: R`Stars and bars: n identical objects into r distinct boxes`, steps: [R`Lay out the n objects as stars in a row and use r − 1 bars to separate the boxes: stars before the first bar go into box 1, stars between the first and second bars into box 2, and so on.`, R`Every distribution corresponds to exactly one row of n stars and r − 1 bars, and every such row gives a distribution (empty boxes appear as two adjacent bars, or a bar at an end).`, R`A row has n + r − 1 places, and it is fixed by choosing which r − 1 of them hold bars: \[{}^{n+r-1}C_{r-1}\]`, R`If every box must get at least one object, first put one object in each box; the remaining n − r are then shared freely: \({}^{(n-r)+r-1}C_{r-1} = {}^{n-1}C_{r-1}\).`] },
      R`The same count gives the number of non-negative integer solutions of \(x_1 + x_2 + \cdots + x_r = n\): each \(x_i\) is the number of stars in box i. Lower bounds are handled by substitution (if x ≥ 2, write x = x′ + 2 with x′ ≥ 0), and upper bounds by subtracting the cases that break them.`,
      { ex: { q: R`Find the number of non-negative integer solutions of x + y + z + w = 20 with x ≥ 2.`,
        steps: [R`Put x = x′ + 2. Then x′ + y + z + w = 18 with all variables ≥ 0.`, R`Stars and bars with n = 18, r = 4: \({}^{21}C_3\).`], ans: R`1330` } },
      { ex: { q: R`In how many ways can 8 identical sweets be given to 3 children so that each gets at least 1 and no one gets more than 4?`,
        steps: [R`Each at least 1: \({}^{7}C_{2} = 21\) ways.`, R`Write each share as 1 + y with y ≥ 0; then y₁ + y₂ + y₃ = 5 and "no more than 4" means each y ≤ 3.`, R`Break the cap: y₁ ≥ 4. Put y₁ = 4 + t; then t + y₂ + y₃ = 1, which has ³C₂ = 3 solutions. Any of the 3 children could be the one: 9 cases (two children cannot both exceed 4, since that needs 10 sweets).`], ans: R`21 − 9 = 12` } },
      { ex: { q: R`Four letters are placed at random in four addressed envelopes. In how many ways can every letter go into a wrong envelope?`,
        steps: [R`By inclusion–exclusion, the number of arrangements with no letter in its own envelope is \(4! - {}^4C_1\,3! + {}^4C_2\,2! - {}^4C_3\,1! + {}^4C_4\,0!\).`, R`24 − 24 + 12 − 4 + 1.`], ans: R`9 (the derangement number D₄)` } }
    ] },

    { h: R`Counting lines, triangles and diagonals`, t: [4], blocks: [
      R`From n points with no three collinear: lines \({}^nC_2\), triangles \({}^nC_3\). A polygon with n vertices has \({}^nC_2 - n = \dfrac{n(n-3)}{2}\) diagonals.`,
      { fig: figPolygon, cap: R`Every pair of vertices gives a side or a diagonal; subtracting the n sides leaves the diagonals.` },
      R`If m of the n points are collinear: lines \({}^nC_2 - {}^mC_2 + 1\); triangles \({}^nC_3 - {}^mC_3\).`,
      R`Why these corrections? Any two of the m collinear points would be counted as a different line, but they all give the <b>same</b> line: so remove the \({}^mC_2\) pairs and add that one line back. Three collinear points do not make a triangle at all, so the \({}^mC_3\) such choices are simply removed.`,
      { ex: { q: R`12 points lie in a plane, 5 of them on one line and no other three collinear. How many lines and triangles do they determine?`,
        steps: [R`Lines: ¹²C₂ − ⁵C₂ + 1 = 66 − 10 + 1 = 57.`, R`Triangles: ¹²C₃ − ⁵C₃ = 220 − 10 = 210.`], ans: R`57 lines; 210 triangles` } },
      { ex: { q: R`How many diagonals does a decagon have?`,
        steps: [R`¹⁰C₂ − 10 = 45 − 10.`], ans: R`35` } },
      { ex: { q: R`How many triangles can be formed from the vertices of an octagon if no side of the triangle is a side of the octagon?`,
        steps: [R`Total triangles ⁸C₃ = 56. A known formula for the "no common side" count is \(\dfrac{n(n - 4)(n - 5)}{6}\); for n = 8 it gives \(\dfrac{8\cdot4\cdot3}{6}\).`, R`Check by subtraction: triangles with exactly one side of the octagon: 8 × 4 = 32; with two sides: 8. 56 − 32 − 8 = 16.`], ans: R`16` } },
      { fig: figGrid, cap: R`Every rectangle on a grid is fixed by choosing 2 of the vertical lines (blue) and 2 of the horizontal lines (orange). A 4 × 4 grid has 5 lines each way, so ⁵C₂ × ⁵C₂ = 100 rectangles.` },
      { ex: { q: R`How many rectangles are there on an 8 × 8 chessboard?`,
        steps: [R`The board has 9 horizontal and 9 vertical lines: ⁹C₂ × ⁹C₂.`], ans: R`36 × 36 = 1296 (of which 1² + 2² + … + 8² = 204 are squares)` } },
      { check: { q: R`A polygon has 44 diagonals. How many sides does it have?`, ans: R`n(n − 3)/2 = 44 ⟹ n = 11.` } },
      { fig: D.svg(260, 232, (function () {
          var out = [], P = [], names = ['A', 'B', 'C', 'D', 'E', 'F'], i;
          for (i = 0; i < 6; i++) { var a = -Math.PI / 2 + i * Math.PI / 3; P.push([130 + 80 * Math.cos(a), 105 + 80 * Math.sin(a)]); }
          out.push(D.poly(P, { closed: true, color: 'b', w: 1.4 }));
          out.push(D.line(P[0][0], P[0][1], P[1][0], P[1][1], { color: 'b', w: 3 }), D.line(P[0][0], P[0][1], P[5][0], P[5][1], { color: 'b', w: 3 }));
          [2, 3, 4].forEach(function (j) { out.push(D.line(P[0][0], P[0][1], P[j][0], P[j][1], { color: 'r', w: 1.8, dash: '6 4' })); });
          P.forEach(function (p, j) { var a = -Math.PI / 2 + j * Math.PI / 3; out.push(D.dot(p[0], p[1], { r: 3.5, color: 'b' }), lab(130 + 95 * Math.cos(a), 105 + 95 * Math.sin(a) + 1, names[j], j === 0 ? 'r' : 'k', 12, { bold: true })); });
          out.push(lab(130, 222, 'A: 2 sides (blue) and 6 − 3 = 3 diagonals (red)', 'm', 11));
          return out;
        })(), 'Diagonals from one vertex of a hexagon'), cap: R`From any vertex of an n-gon there are n − 1 other vertices; two of them are its neighbours (joined by sides), so n − 3 are joined by diagonals. For the hexagon, A has 3 diagonals: AC, AD and AE.` },
      { derive: R`Number of diagonals n(n − 3)/2`, steps: [R`Method 1: any 2 of the n vertices determine a segment, \({}^nC_2\) segments in all. Exactly n of these are sides, so the diagonals number \({}^nC_2 - n = \dfrac{n(n-1)}{2} - n = \dfrac{n(n-3)}{2}\).`, R`Method 2: each vertex sends n − 3 diagonals (not to itself and not to its two neighbours). Over all n vertices that is n(n − 3) ends of diagonals, but each diagonal has two ends, so it was counted twice: \(\dfrac{n(n-3)}{2}\).`, R`Check: a hexagon has \(\dfrac{6 \times 3}{2} = 9\) diagonals, a quadrilateral 2 and a triangle 0.`] },
      { ex: { q: R`How many points of intersection do the diagonals of a convex octagon have inside it, if no three diagonals pass through one point?`,
        steps: [R`Any 4 vertices form a convex quadrilateral whose two diagonals cross at exactly one interior point; conversely, every interior crossing comes from the 4 endpoints of the two crossing diagonals.`, R`So the number of crossings equals the number of ways to choose 4 vertices: ⁸C₄.`], ans: R`70` } },
      { ex: { q: R`A set of 4 parallel lines is cut by another set of 3 parallel lines. How many parallelograms are formed?`,
        steps: [R`A parallelogram needs 2 lines from each family: ⁴C₂ × ³C₂ = 6 × 3.`], ans: R`18` } },
      R`Geometric counting always reduces to the question "what choice of points or lines fixes this figure?". A triangle is fixed by 3 non-collinear points, a line by 2 points, a parallelogram from two families of parallel lines by 2 lines from each, a crossing of diagonals by 4 vertices. Once the fixing choice is found, the count is a product of combinations, with corrections for any collinear or concurrent sets that break the one-to-one match.`
    ] }
  ],
  summary: [
    R`Multiplication principle (and) and addition principle (or). n! = n(n − 1)!, 0! = 1.`,
    R`ⁿPᵣ = n!/(n − r)!; alike objects n!/(p! q! r!); repetition nʳ; circular (n − 1)!, necklace (n − 1)!/2.`,
    R`Together: treat as a block; never together: gap method.`,
    R`ⁿCᵣ = n!/(r!(n − r)!); ⁿCᵣ = ⁿCₙ₋ᵣ; Pascal ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ; ⁿPᵣ = r! ⁿCᵣ; ΣⁿCᵣ = 2ⁿ.`,
    R`At least one = total − none; selections from identical groups (p + 1)(q + 1)… − 1; divisors (a + 1)(b + 1)…; n identical into r boxes ⁿ⁺ʳ⁻¹Cᵣ₋₁.`,
    R`Lines ⁿC₂, triangles ⁿC₃, diagonals n(n − 3)/2; with m collinear points subtract ᵐC₂ (add 1) and ᵐC₃.`,
    R`Rank in dictionary order: count the words that start with each smaller letter, then fix letters one by one.`,
    R`Distinct objects into r boxes, none empty: inclusion–exclusion rⁿ − ʳC₁(r − 1)ⁿ + …; rectangles on a grid: choose 2 lines each way.`
  ],
  refs: [
    { t: R`OpenStax College Algebra 2e, §9.5 Counting Principles`, url: 'https://openstax.org/books/college-algebra-2e/pages/9-5-counting-principles' },
    { t: R`Wikipedia: Permutation`, url: 'https://en.wikipedia.org/wiki/Permutation' },
    { t: R`Wikipedia: Combination`, url: 'https://en.wikipedia.org/wiki/Combination' },
    { t: R`Wikipedia: Stars and bars (combinatorics)`, url: 'https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics)' }
  ]
});
})();
