// Book chapter: Binomial Theorem. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- figures ----------
var figPascal = D.svg(420, 242, (function () {
  var out = [], rows = 7, C = function (n, r) { var v = 1; for (var k = 1; k <= r; k++) v = v * (n - k + 1) / k; return v; };
  for (var n = 0; n < rows; n++) {
    out.push(D.text(20, 22 + n * 30, 'n = ' + n, { size: 10, math: false, color: 'm', anchor: 'start' }));
    for (var r = 0; r <= n; r++) {
      var x = 230 + (r - n / 2) * 44, y = 22 + n * 30;
      out.push(D.circle(x, y, 13, { color: r === 0 || r === n ? 'b' : 'o', fill: 'soft', w: 1.2 }));
      out.push(D.text(x, y + 1, String(C(n, r)), { size: 11, math: false, bold: true }));
    }
  }
  out.push(D.line(208, 22 + 5 * 30 + 13, 228, 22 + 6 * 30 - 13, { color: 'g', w: 1.8 }), D.line(252, 22 + 5 * 30 + 13, 232, 22 + 6 * 30 - 13, { color: 'g', w: 1.8 }));
  out.push(D.text(230, 232, 'each number = sum of the two above it (10 + 10 = 20)', { size: 10, math: false, color: 'g' }));
  return out;
})(), 'Pascal triangle');

var figCoeffs = D.plot({ w: 360, h: 200, x: [-0.8, 10.8], y: [0, 280], noOrigin: true, xlabel: 'r', ylabel: '¹⁰Cᵣ', mathLabels: false, xticks: [0, 2, 4, 5, 6, 8, 10].map(function (v) { return [v, String(v)]; }), yticks: [[120, '120'], [252, '252']],
  segs: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (r) { var c = [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1][r]; return { x1: r, y1: 0, x2: r, y2: c, color: r === 5 ? 'r' : 'b', w: 9 }; }),
  label: 'Binomial coefficients for n = 10' });

var figArea = D.svg(300, 230, [
  D.rect(70, 30, 120, 120, { color: 'b', fill: 'soft', w: 1.4 }), D.rect(190, 30, 70, 120, { color: 'o', fill: 'soft', w: 1.4 }),
  D.rect(70, 150, 120, 70, { color: 'o', fill: 'soft', w: 1.4 }), D.rect(190, 150, 70, 70, { color: 'g', fill: 'soft', w: 1.4 }),
  D.text(130, 90, 'a²', { size: 16, bold: true }), D.text(225, 90, 'ab', { size: 15 }), D.text(130, 185, 'ab', { size: 15 }), D.text(225, 185, 'b²', { size: 16, bold: true }),
  D.text(130, 18, 'a', { size: 13, color: 'm' }), D.text(225, 18, 'b', { size: 13, color: 'm' }), D.text(56, 90, 'a', { size: 13, color: 'm' }), D.text(56, 185, 'b', { size: 13, color: 'm' })
], 'A square of side a plus b split into a squared, two ab rectangles and b squared');

var figHockey = D.svg(460, 230, (function () {
  var out = [], C = function (n, r) { var v = 1; for (var k = 1; k <= r; k++) v = v * (n - k + 1) / k; return v; };
  for (var n = 0; n <= 6; n++) {
    var y = 20 + n * 30;
    for (var r = 0; r <= n; r++) {
      var x = 210 + (r - n / 2) * 42, hot = (r === 2 && n >= 2 && n <= 5), sum = (n === 6 && r === 3);
      out.push(D.circle(x, y, 13, { color: sum ? 'r' : hot ? 'g' : 'm', fill: 'soft', w: hot || sum ? 1.8 : 1 }));
      out.push(D.text(x, y + 1, String(C(n, r)), { size: 11, bold: hot || sum }));
    }
    out.push(D.text(430, y, 'sum ' + Math.pow(2, n), { size: 10, color: 'b' }));
  }
  out.push(D.text(60, 140, '1 + 3 + 6 + 10', { size: 11, color: 'g', bold: true }), D.text(60, 156, '= 20', { size: 11, color: 'r', bold: true }));
  return out;
})(), 'Pascal triangle showing the hockey-stick pattern and the row sums');

var figPow = D.plot({ w: 340, h: 220, x: [-0.6, 9.8], y: [-11, 20], noOrigin: true, xlabel: 'r', mathLabels: false,
  xticks: [0, 3, 6, 9].map(function (v) { return [v, String(v)]; }), yticks: [[18, '18'], [9, '9'], [-9, '−9']],
  fns: [{ f: function (r) { return 18 - 3 * r; }, from: 0, to: 9, color: 'm', w: 1.2, dash: '4 3' }],
  pts: [0, 1, 2, 3, 4, 5, 7, 8, 9].map(function (r) { return { x: r, y: 18 - 3 * r, color: 'b' }; }).concat([{ x: 6, y: 0, color: 'r', label: 'r = 6: no x', pos: 'ne', math: false, lcolor: 'r' }]),
  texts: [{ x: 0.4, y: -6, s: 'power of x in Tᵣ₊₁ = 18 − 3r', color: 'b', size: 11, anchor: 'start' }],
  label: 'Power of x in each term of (x squared plus 1 over x) to the 9' });

var figApprox = D.plot({ w: 340, h: 230, x: [0, 0.32], y: [0, 14], xlabel: 'x', mathLabels: false,
  xticks: [[0.1, '0.1'], [0.2, '0.2'], [0.3, '0.3']], yticks: [[1, '1'], [5, '5'], [10, '10']],
  fns: [{ f: function (x) { return Math.pow(1 + x, 10); }, color: 'b', label: '(1 + x)¹⁰', lx: 0.205, ly: 11.5, math: false },
    { f: function (x) { return 1 + 10 * x + 45 * x * x; }, color: 'o', label: '1 + 10x + 45x²', lx: 0.232, ly: 4.9, math: false },
    { f: function (x) { return 1 + 10 * x; }, color: 'g', label: '1 + 10x', lx: 0.25, ly: 2.6, math: false }],
  label: 'Binomial approximations of (1 + x) to the 10' });

// ---------- chapter text ----------
JEE.book('maths', 'binomial-theorem', {
  intro: [
    R`Expanding \((a + b)^2\) and \((a + b)^3\) is easy, but \((a + b)^{20}\) by repeated multiplication is not. The <b>binomial theorem</b> gives the expansion of \((a + b)^n\) directly, with coefficients that count combinations. It is used for approximations, divisibility and remainder problems, and appears throughout probability.`,
    R`This chapter covers the statement and proof, Pascal's triangle, the general and middle terms, finding particular coefficients, properties and sums of binomial coefficients, and applications.`
  ],
  sections: [
    { h: R`Statement and proof`, t: [0], blocks: [
      R`Start small. Multiplying out gives \((a + b)^2 = a^2 + 2ab + b^2\) and \((a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3\). Look at the pattern: the power of a goes down by one in each term, the power of b goes up by one, and the coefficients (1, 2, 1 and 1, 3, 3, 1) count the number of ways each term can be formed. The binomial theorem says that this pattern continues for every positive integer power.`,
      { fig: figArea, cap: R`Why \((a + b)^2 = a^2 + 2ab + b^2\): a square of side a + b splits into one a × a square, one b × b square and <b>two</b> a × b rectangles. The 2 is the number of ways to pick one a and one b.` },
      R`For any positive integer n: \[(a + b)^n = \sum_{r=0}^{n} {}^nC_r\,a^{n-r}b^r = {}^nC_0a^n + {}^nC_1a^{n-1}b + {}^nC_2a^{n-2}b^2 + \dots + {}^nC_nb^n.\]`,
      { points: [R`There are n + 1 terms.`, R`The power of a falls from n to 0 while the power of b rises from 0 to n; in each term the powers add to n.`, R`Coefficients equidistant from the ends are equal: \({}^nC_r = {}^nC_{n-r}\).`, R`\((a - b)^n\): the signs alternate, \(\sum (-1)^r\,{}^nC_r a^{n-r}b^r\).`, R`\((1 + x)^n = \sum_{r=0}^{n} {}^nC_r x^r\).`] },
      { derive: R`Proof by mathematical induction`, steps: [R`For n = 1: \((a + b)^1 = a + b\) ✓.`, R`Assume true for n = k. Then \((a + b)^{k+1} = (a + b)\sum_r {}^kC_r a^{k-r}b^r\).`, R`Collecting the coefficient of \(a^{k+1-r}b^r\): \({}^kC_r + {}^kC_{r-1} = {}^{k+1}C_r\) (Pascal's rule).`, R`So the formula holds for k + 1, and by induction for all positive integers n.`] },
      R`Combinatorial view: in \((a + b)(a + b)\cdots(a + b)\) (n factors), a term \(a^{n-r}b^r\) arises by choosing b from r of the n factors, which can be done in \({}^nC_r\) ways.`,
      { ex: { q: R`Expand \((2x - 3)^4\).`,
        steps: [R`\({}^4C_0(2x)^4 - {}^4C_1(2x)^3(3) + {}^4C_2(2x)^2(9) - {}^4C_3(2x)(27) + {}^4C_4(81)\).`], ans: R`\(16x^4 - 96x^3 + 216x^2 - 216x + 81\)` } },
      { mistake: R`Writing \((2x)^4\) as \(2x^4\). The whole of each part of the binomial is raised to the power: \((2x)^4 = 16x^4\), and \((-3)^3 = -27\) keeps its sign.` },
      { ex: { q: R`Expand \(\left(x + \dfrac1x\right)^4\).`,
        steps: [R`Coefficients from the n = 4 row: 1, 4, 6, 4, 1.`, R`\(x^4 + 4x^3\cdot\frac1x + 6x^2\cdot\frac1{x^2} + 4x\cdot\frac1{x^3} + \frac1{x^4}\).`], ans: R`\(x^4 + 4x^2 + 6 + \dfrac{4}{x^2} + \dfrac{1}{x^4}\)` } },
      { tip: R`\((a + b)^n + (a - b)^n = 2[{}^nC_0a^n + {}^nC_2a^{n-2}b^2 + \dots]\) keeps only the terms with <b>even</b> powers of b, and \((a + b)^n - (a - b)^n\) keeps only the <b>odd</b> powers of b. Surds often cancel this way.` },
      { ex: { q: R`Evaluate \((\sqrt2 + 1)^5 + (\sqrt2 - 1)^5\).`,
        steps: [R`Only the even powers of 1 survive: \(2[{}^5C_0(\sqrt2)^5 + {}^5C_2(\sqrt2)^3 + {}^5C_4\sqrt2]\).`, R`\((\sqrt2)^5 = 4\sqrt2\) and \((\sqrt2)^3 = 2\sqrt2\): \(2[4\sqrt2 + 10\cdot2\sqrt2 + 5\sqrt2] = 2 \times 29\sqrt2\).`], ans: R`\(58\sqrt2\)` } },
      { check: { q: R`How many terms are in the expansion of (x + y)¹²?`, ans: R`13.` } },
      { fig: D.svg(420, 252, (function () {
          var out = [], L1 = [80, 190], L2 = [52, 108, 162, 218], L3 = [38, 66, 94, 122, 150, 178, 206, 234], cols = ['k', 'b', 'o', 'r'];
          out.push(D.text(130, 14, '1st (a + b)', { size: 11, color: 'm' }), D.text(230, 14, '2nd (a + b)', { size: 11, color: 'm' }), D.text(330, 14, '3rd (a + b)', { size: 11, color: 'm' }));
          out.push(D.dot(30, 135, { color: 'k' }));
          function edge(x1, y1, x2, y2) { out.push(D.line(x1 + 6, y1, x2 - 10, y2, { color: 'm', w: 1.2 })); }
          L1.forEach(function (y, i) { edge(30, 135, 130, y); out.push(D.text(130, y, i ? 'b' : 'a', { bold: true, size: 13 })); });
          L2.forEach(function (y, i) { edge(130, L1[i >> 1], 230, y); out.push(D.text(230, y, i % 2 ? 'b' : 'a', { bold: true, size: 13 })); });
          L3.forEach(function (y, i) {
            edge(230, L2[i >> 1], 330, y); out.push(D.text(330, y, i % 2 ? 'b' : 'a', { bold: true, size: 13 }));
            var w = ((i >> 2) ? 'b' : 'a') + (((i >> 1) % 2) ? 'b' : 'a') + ((i % 2) ? 'b' : 'a'), nb = w.split('b').length - 1;
            out.push(D.text(358, y, w, { anchor: 'start', size: 12, color: cols[nb] }));
          });
          return out;
        })(), 'Tree of choices in (a + b) cubed'), cap: R`Expanding (a + b)(a + b)(a + b) means choosing a or b from each bracket: 2³ = 8 paths. Colour shows the number of b's: 1 path with none, 3 with one, 3 with two, 1 with three. Hence a³ + 3a²b + 3ab² + b³.` },
      R`The tree makes the combinatorial view concrete. Every path picks one letter from each of the n brackets, so there are \(2^n\) paths in all, and the paths that give \(a^{n-r}b^r\) are exactly those that pick b at r of the n levels. Choosing those r levels can be done in \({}^nC_r\) ways, which is the coefficient. This argument proves the theorem without induction, and it is the idea behind every counting interpretation in this chapter.`,
      { adv: R`<b>Multinomial expansion.</b> The same counting gives the coefficient of \(x^py^qz^s\) (with p + q + s = n) in \((x + y + z)^n\): choose which p brackets give x, then which q of the rest give y. The number of ways is \(\dfrac{n!}{p!\,q!\,s!}\).` },
      { ex: { q: R`Find the coefficient of \(x^2y^3z\) in \((x + y + z)^6\).`,
        steps: [R`Here p = 2, q = 3, s = 1, and 2 + 3 + 1 = 6.`, R`Coefficient \(= \dfrac{6!}{2!\,3!\,1!} = \dfrac{720}{12}\).`], ans: R`60` } },
      R`Two practical habits help with expansions. First, it is often easier to take out a factor and expand \((1 + x)^n\): for example \((2 + 3x)^5 = 2^5\left(1 + \frac{3x}{2}\right)^5\). Second, when a binomial has a negative part, keep the sign inside the bracket and let the powers decide it: \((a - b)^n = \sum {}^nC_r\,a^{n-r}(-b)^r\), so the terms alternate in sign.`,
      { ex: { q: R`How many terms are there in the expansion of \((a + b + c)^{10}\)?`,
        steps: [R`Each term is \(a^pb^qc^s\) with p + q + s = 10 and p, q, s ≥ 0, so we count such triples.`, R`By the "stars and bars" count from permutations and combinations, the number is \({}^{10+2}C_2 = {}^{12}C_2\).`], ans: R`66` } }
    ] },

    { h: R`Pascal's triangle`, t: [0], blocks: [
      R`Writing the coefficients of \((a + b)^n\) for n = 0, 1, 2, … in rows gives <b>Pascal's triangle</b>: each row starts and ends with 1, and every inner number is the sum of the two numbers just above it, which is Pascal's rule \({}^nC_{r-1} + {}^nC_r = {}^{n+1}C_r\).`,
      { fig: figPascal, cap: R`Pascal's triangle up to n = 6; for example 10 + 10 = 20 in the last row.` },
      { derive: R`Proof of Pascal's rule`, steps: [R`\({}^nC_{r-1} + {}^nC_r = \dfrac{n!}{(r-1)!\,(n-r+1)!} + \dfrac{n!}{r!\,(n-r)!}\).`, R`Take the common denominator \(r!\,(n-r+1)!\): the numerator is \(n!\,[r + (n - r + 1)] = n!\,(n + 1) = (n + 1)!\).`, R`So the sum is \(\dfrac{(n+1)!}{r!\,(n+1-r)!} = {}^{n+1}C_r\).`, R`In words: to choose r things from n + 1, either the last thing is chosen (\({}^nC_{r-1}\) ways) or it is not (\({}^nC_r\) ways).`] },
      { analogy: R`Imagine walking down a grid of streets from the top of the triangle, always going down-left or down-right. The number in each place is the number of different routes that reach it: every route arrives from one of the two places just above, so you add their counts. Reaching place r of row n needs r right-steps out of n, which is \({}^nC_r\) routes.` },
      { h3: R`Patterns hidden in the triangle` },
      { points: [R`Each row reads the same forwards and backwards (\({}^nC_r = {}^nC_{n-r}\)).`, R`The numbers in row n add up to \(2^n\).`, R`<b>Hockey-stick rule:</b> going down a diagonal and adding, \({}^rC_r + {}^{r+1}C_r + \dots + {}^nC_r = {}^{n+1}C_{r+1}\); the total sits just below and to the side of the last number.`, R`The first rows read as powers of 11: 1, 11, 121, 1331, 14641.`] },
      { fig: figHockey, cap: R`Green: going down a diagonal, 1 + 3 + 6 + 10 = 20 (red), so \({}^2C_2 + {}^3C_2 + {}^4C_2 + {}^5C_2 = {}^6C_3\). Blue: the row sums are 1, 2, 4, 8, … = \(2^n\).` },
      { ex: { q: R`Use Pascal's triangle to expand \((1 + x)^6\).`,
        steps: [R`Row 6 is 1, 6, 15, 20, 15, 6, 1 (each number is the sum of the two above it in row 5: 1, 5, 10, 10, 5, 1).`], ans: R`\(1 + 6x + 15x^2 + 20x^3 + 15x^4 + 6x^5 + x^6\)` } },
      { ex: { q: R`Find \({}^3C_3 + {}^4C_3 + {}^5C_3 + {}^6C_3 + {}^7C_3\).`,
        steps: [R`By the hockey-stick rule the sum is \({}^8C_4\).`, R`Check: 1 + 4 + 10 + 20 + 35 = 70.`], ans: R`70` } },
      { check: { q: R`Write the row of Pascal's triangle for n = 4.`, ans: R`1, 4, 6, 4, 1.` } },
      R`A small curiosity: the first rows of the triangle appear as powers of 11. \(11^2 = 121\), \(11^3 = 1331\) and \(11^4 = 14641\), because \(11^n = (10 + 1)^n\) and the coefficients become the digits. From row 5 onwards the coefficients exceed 9 and carry into the next digit, so the pattern hides: \(11^5 = 161051\) rather than "1 5 10 10 5 1".`,
      R`Pascal's triangle is the fastest tool for small powers: for n up to about 8 it is quicker to write down the row than to compute factorials, and each new row needs only additions. For larger n, or for a single coefficient, the formula \({}^nC_r = \dfrac{n!}{r!\,(n - r)!}\) is better, and for neighbouring coefficients the ratio \(\dfrac{n - r + 1}{r}\) is quickest of all.`
    ] },

    { h: R`Binomial coefficients`, t: [0], blocks: [
      R`The numbers \({}^nC_0, {}^nC_1, \dots, {}^nC_n\) (often written \(C_0, C_1, \dots, C_n\)) are the <b>binomial coefficients</b>. They increase up to the middle and then decrease symmetrically.`,
      { fig: figCoeffs, cap: R`For n = 10 the coefficients rise to the greatest value ¹⁰C₅ = 252 in the middle.` },
      R`The <b>greatest binomial coefficient</b> is \({}^nC_{n/2}\) if n is even, and \({}^nC_{(n-1)/2} = {}^nC_{(n+1)/2}\) if n is odd. Distinguish the binomial coefficient \({}^nC_r\) from the <b>numerical coefficient</b> of a term, which also includes the powers of the numbers in a and b.`,
      { ex: { q: R`In \((2x + 3)^5\), find the binomial coefficient and the numerical coefficient of the term in \(x^3\).`,
        steps: [R`The term is \({}^5C_2(2x)^3(3)^2\), so the binomial coefficient is \({}^5C_2 = 10\).`, R`The numerical coefficient is \(10 \times 8 \times 9 = 720\).`], ans: R`10 and 720` } },
      R`<b>Why they rise and then fall.</b> The ratio of neighbours is \[\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}.\] This is more than 1 while r < (n + 1)/2, so the coefficients grow up to the middle and then shrink. The same ratio is the key to many "coefficients in AP or GP" questions.`,
      { ex: { q: R`The coefficients of the 2nd, 3rd and 4th terms of \((1 + x)^n\) are in arithmetic progression. Find n.`,
        steps: [R`The coefficients are \({}^nC_1, {}^nC_2, {}^nC_3\). AP means \(2\,{}^nC_2 = {}^nC_1 + {}^nC_3\).`, R`\(n(n - 1) = n + \dfrac{n(n-1)(n-2)}{6}\). Divide by n and multiply by 6: \(6n - 6 = 6 + n^2 - 3n + 2\).`, R`\(n^2 - 9n + 14 = 0\), so n = 2 or 7. n = 2 gives only 3 terms, so it is rejected.`], ans: R`n = 7 (coefficients 7, 21, 35)` } },
      { check: { q: R`What is the greatest binomial coefficient in (1 + x)⁷?`, ans: R`⁷C₃ = ⁷C₄ = 35.` } },
      { derive: R`The greatest binomial coefficient`, steps: [R`From \(\dfrac{{}^nC_r}{{}^nC_{r-1}} = \dfrac{n - r + 1}{r}\), the coefficients increase while \(n - r + 1 > r\), that is while \(r < \dfrac{n + 1}{2}\), and decrease after that.`, R`If n is even, the increase stops at \(r = \dfrac n2\), which gives a single greatest coefficient \({}^nC_{n/2}\).`, R`If n is odd, the ratio equals 1 at \(r = \dfrac{n + 1}{2}\), so the two middle coefficients \({}^nC_{(n-1)/2}\) and \({}^nC_{(n+1)/2}\) are equal and greatest.`], open: false },
      R`Two facts about the coefficients are used constantly: \({}^nC_r = {}^nC_{n-r}\) (choosing r items to take is the same as choosing n − r to leave), and \({}^nC_x = {}^nC_y\) implies x = y or x + y = n. The second turns many coefficient questions into a one-line equation.`,
      { ex: { q: R`If \({}^{18}C_r = {}^{18}C_{r+2}\), find \({}^rC_5\).`,
        steps: [R`r ≠ r + 2, so the other possibility must hold: r + (r + 2) = 18, giving r = 8.`, R`\({}^8C_5 = {}^8C_3 = \dfrac{8\cdot7\cdot6}{6}\).`], ans: R`56` } },
      R`Keep the two kinds of coefficient apart in every answer: the binomial coefficient is just the number of ways of choosing, while the numerical coefficient also absorbs every constant that is raised to a power inside the brackets.`
    ] },

    { h: R`The general term`, t: [1], blocks: [
      R`The <b>(r + 1)th term</b> of \((a + b)^n\) is \[T_{r+1} = {}^nC_r\,a^{n-r}\,b^r, \qquad r = 0, 1, \dots, n.\] Most questions about a particular term start by writing \(T_{r+1}\) and simplifying the power of x.`,
      R`Think of the general term as a template for every term at once. Once it is written down, any question about "the term containing \(x^5\)", "the 7th term", "the term free of x" or "the rational terms" becomes a question about which value of r fits. Simplify the powers of each letter first, collecting them into a single power of x that depends on r, and only then substitute.`,
      { ex: { q: R`Find the 4th term of \((x + 2y)^7\).`,
        steps: [R`r = 3: \(T_4 = {}^7C_3\,x^4(2y)^3 = 35 \times 8\,x^4y^3\).`], ans: R`\(280x^4y^3\)` } },
      { mistake: R`Using r for the rth term. The formula \({}^nC_r a^{n-r}b^r\) gives the <b>(r + 1)th</b> term, so the 4th term needs r = 3.` },
      R`<b>Counting from the end.</b> The rth term from the end of \((a + b)^n\) is the \((n - r + 2)\)th term from the beginning. Equivalently, it is the rth term from the beginning of \((b + a)^n\).`,
      { ex: { q: R`Find the 5th term from the end of \(\left(x - \dfrac{2}{x^2}\right)^9\).`,
        steps: [R`There are 10 terms, so the 5th from the end is the (9 − 5 + 2) = 6th from the start: r = 5.`, R`\(T_6 = {}^9C_5\,x^4\left(-\dfrac{2}{x^2}\right)^5 = 126 \times (-32)\,x^{4-10}\).`], ans: R`\(-\dfrac{4032}{x^6}\)` } },
      { ex: { q: R`Find the ratio of the 5th term to the 4th term of \((1 + 2x)^{8}\).`,
        steps: [R`\(\dfrac{T_{r+1}}{T_r} = \dfrac{n - r + 1}{r}\cdot\dfrac{b}{a}\) with r = 4: \(\dfrac{5}{4}\cdot 2x\).`], ans: R`\(\dfrac{5x}{2}\)` } },
      { check: { q: R`Which term of \((x + 2)^{10}\) contains \(x^7\)?`, ans: R`The power of x is 10 − r = 7, so r = 3: the 4th term, \({}^{10}C_3\,2^3x^7 = 960x^7\).` } },
      { check: { q: R`Write the general term of (1 − x)ⁿ.`, ans: R`\(T_{r+1} = (-1)^r\,{}^nC_r\,x^r\).` } },
      R`Almost every question about a single term starts from \(T_{r+1} = {}^nC_r\,a^{n-r}b^r\). Write it with all the powers of x collected into one exponent, set that exponent to what the question asks for, and solve for r. Remember that r starts at 0, so the term number is one more than r: the 4th term has r = 3.`,
      { ex: { q: R`Find the coefficient of \(x^5\) in \((x + 3)^8\).`,
        steps: [R`\(T_{r+1} = {}^8C_r\,x^{8-r}\,3^r\).`, R`For \(x^5\): 8 − r = 5, so r = 3 (the 4th term).`, R`Coefficient \(= {}^8C_3 \cdot 3^3 = 56 \times 27\).`], ans: R`1512` } },
      R`<b>Terms counted from the end.</b> The k-th term from the end of \((a + b)^n\) is the (n − k + 2)-th term from the start. Equivalently, it is the k-th term from the start of \((b + a)^n\), with the two parts swapped. The second form avoids arithmetic slips with the term number.`,
      { ex: { q: R`Find the 3rd term from the end of \(\left(2x - \dfrac1x\right)^{7}\).`,
        steps: [R`Swap the parts: it is the 3rd term from the start of \(\left(-\dfrac1x + 2x\right)^7\), so r = 2.`, R`\(T_3 = {}^7C_2\left(-\dfrac1x\right)^5(2x)^2 = 21\cdot(-1)\cdot4\cdot x^{-5}x^2\).`], ans: R`\(-\dfrac{84}{x^3}\)` } }
    ] },

    { h: R`Middle term(s)`, t: [1], blocks: [
      R`\((a + b)^n\) has n + 1 terms. If n is <b>even</b>, there is one middle term, \(T_{n/2 + 1}\). If n is <b>odd</b>, there are two middle terms, \(T_{(n+1)/2}\) and \(T_{(n+3)/2}\).`,
      { ex: { q: R`Find the middle term of \(\left(x + \dfrac1x\right)^{10}\).`,
        steps: [R`n = 10, middle term \(T_6\) (r = 5): \({}^{10}C_5\,x^5\,x^{-5}\).`], ans: R`252` } },
      { ex: { q: R`Find the middle terms of \(\left(2x - \dfrac{x^2}{4}\right)^9\).`,
        steps: [R`n = 9 is odd: the middle terms are \(T_5\) (r = 4) and \(T_6\) (r = 5).`, R`\(T_5 = {}^9C_4(2x)^5\left(\dfrac{x^2}{4}\right)^4 = 126\cdot\dfrac{32}{256}x^{13} = \dfrac{63}{4}x^{13}\).`, R`\(T_6 = -{}^9C_5(2x)^4\left(\dfrac{x^2}{4}\right)^5 = -126\cdot\dfrac{16}{1024}x^{14} = -\dfrac{63}{32}x^{14}\).`], ans: R`\(\dfrac{63}{4}x^{13}\) and \(-\dfrac{63}{32}x^{14}\)` } },
      { mistake: R`Taking the "middle term" of \((a + b)^9\) to be \(T_5\) alone. With 10 terms there is no single middle, so both \(T_5\) and \(T_6\) are middle terms.` },
      { note: R`The middle term always carries the <b>greatest binomial coefficient</b>, but it need not be the numerically greatest term, because the powers of the numbers in a and b also matter.`, title: 'Middle term and greatest coefficient' },
      { adv: R`<b>A classic result.</b> The middle term of \((1 + x)^{2n}\) is \({}^{2n}C_n x^n = \dfrac{1\cdot3\cdot5\cdots(2n - 1)}{n!}\,2^n x^n\). Proof: split \((2n)!\) into its odd factors and its even factors, \(2\cdot4\cdots2n = 2^n\,n!\), and cancel one n!. For n = 3: \(\frac{1\cdot3\cdot5}{6}\cdot 8 = 20 = {}^6C_3\).` },
      { check: { q: R`Which terms are the middle terms of (a + b)⁹?`, ans: R`T₅ and T₆.` } },
      { fig: D.row((function () {
          function bars(cs, mids, lab) {
            var n = cs.length - 1;
            return D.plot({ w: 200, h: 170, x: [-0.8, n + 0.8], y: [0, 80], noOrigin: true, xticks: [[0, '0'], [n, String(n)]], yticks: [],
              segs: cs.map(function (c, r) { return { x1: r, y1: 0, x2: r, y2: c, color: mids.indexOf(r) >= 0 ? 'r' : 'b', w: 7 }; }),
              texts: [{ x: (mids[0] + mids[mids.length - 1]) / 2, y: cs[mids[0]] + 7, s: lab, color: 'r', size: 11 }],
              label: 'Binomial coefficients for n = ' + n });
          }
          return [[bars([1, 7, 21, 35, 35, 21, 7, 1], [3, 4], '35, 35'), R`n = 7: 8 terms, two middle terms T₄ and T₅`], [bars([1, 8, 28, 56, 70, 56, 28, 8, 1], [4], '70'), R`n = 8: 9 terms, one middle term T₅`]];
        })()), cap: R`An odd power has an even number of terms and so two middle terms with equal (greatest) coefficients; an even power has one middle term.` },
      R`To find the middle term quickly, count the terms first: there are n + 1. If n + 1 is odd, the middle is term number \(\frac n2 + 1\); if n + 1 is even, the two middle terms are numbers \(\frac{n+1}{2}\) and \(\frac{n+3}{2}\). Then use the general term with r one less than the term number.`,
      { ex: { q: R`Find the middle term of \(\left(\dfrac x3 + 9y\right)^{10}\).`,
        steps: [R`n = 10, so there are 11 terms and the middle one is \(T_6\) (r = 5).`, R`\(T_6 = {}^{10}C_5\left(\dfrac x3\right)^5(9y)^5 = 252\cdot\dfrac{9^5}{3^5}\,x^5y^5 = 252 \times 3^5\,x^5y^5\).`], ans: R`\(61\,236\,x^5y^5\)` } }
    ] },

    { h: R`Coefficient of a given power; term independent of x`, t: [1], blocks: [
      R`Write \(T_{r+1}\), collect the power of x as a function of r, set it equal to the required power (0 for the term independent of x), and solve for r. If r is not a whole number between 0 and n, no such term exists.`,
      { ex: { q: R`Find the coefficient of \(x^3\) in \((2x + 3)^5\).`,
        steps: [R`\(T_{r+1} = {}^5C_r(2x)^{5-r}3^r\); power of x: 5 − r = 3 ⟹ r = 2.`, R`Coefficient = \({}^5C_2 \cdot 2^3 \cdot 3^2 = 10 \times 8 \times 9\).`], ans: R`720` } },
      { ex: { q: R`Find the term independent of x in \(\left(x^2 + \dfrac1x\right)^9\).`,
        steps: [R`\(T_{r+1} = {}^9C_r\,x^{2(9-r)}x^{-r} = {}^9C_r\,x^{18-3r}\).`, R`18 − 3r = 0 ⟹ r = 6: \({}^9C_6\).`], ans: R`84 (the 7th term)` } },
      { tip: R`For \(\left(x^p + \dfrac{1}{x^q}\right)^n\) the power of x in \(T_{r+1}\) is \(p(n - r) - qr\). Set it equal to what you want and solve for r.` },
      { fig: figPow, cap: R`For \(\left(x^2 + \frac1x\right)^9\) the power of x drops by 3 from each term to the next: 18, 15, 12, …, −9. It is zero only at r = 6, which gives the term independent of x.` },
      { ex: { q: R`Find the coefficient of \(x^7\) in \(\left(ax^2 + \dfrac{1}{bx}\right)^{11}\).`,
        steps: [R`\(T_{r+1} = {}^{11}C_r\,a^{11-r}x^{22-2r}\,b^{-r}x^{-r}\); power of x: 22 − 3r = 7 ⟹ r = 5.`, R`Coefficient = \({}^{11}C_5\,a^6b^{-5}\).`], ans: R`\(\dfrac{462\,a^6}{b^5}\)` } },
      { ex: { q: R`Find the coefficient of \(x^2\) in \((1 + x)^5(1 - x)^4\).`,
        steps: [R`Pair up the factors: \((1 + x)^5(1 - x)^4 = (1 + x)(1 - x^2)^4\).`, R`\((1 - x^2)^4 = 1 - 4x^2 + 6x^4 - \dots\). Multiplying by (1 + x), the only \(x^2\) term is \(1 \times (-4x^2)\).`], ans: R`−4` } },
      { ex: { q: R`How many rational terms are there in the expansion of \((\sqrt2 + \sqrt[3]{3})^{12}\)?`,
        steps: [R`\(T_{r+1} = {}^{12}C_r\,2^{(12-r)/2}\,3^{r/3}\). It is rational when (12 − r)/2 and r/3 are both whole numbers.`, R`So r must be even and a multiple of 3: r = 0, 6 or 12.`], ans: R`3 rational terms (T₁, T₇ and T₁₃)` } },
      { mistake: R`Multiplying out two long expansions term by term. First look for a way to combine the factors, as above, or pick only the pairs of terms whose powers add up to the one you need.` },
      { check: { q: R`Is there a term independent of x in (x + 1/x)⁵?`, ans: R`No: 5 − 2r = 0 gives r = 2.5, not an integer.` } },
      { ex: { q: R`Find the term independent of x in \(\left(2x - \dfrac1x\right)^{10}\).`,
        steps: [R`\(T_{r+1} = {}^{10}C_r\,(2x)^{10-r}\left(-\dfrac1x\right)^r = (-1)^r\,{}^{10}C_r\,2^{10-r}\,x^{10-2r}\).`, R`Independent of x: 10 − 2r = 0, so r = 5.`, R`\(T_6 = (-1)^5\,{}^{10}C_5\,2^5 = -252 \times 32\).`], ans: R`−8064` } },
      R`If solving for r gives a fraction or a negative number, the requested power does not occur and its coefficient is 0. For instance, in \(\left(x + \frac1x\right)^5\) the powers are \(x^{5-2r}\), which are always odd, so there is no constant term.`,
      R`<b>Products of two binomials.</b> To find a coefficient in a product such as \((1 - x)^2(1 + x)^6\), first look for a simplification. Here \((1 - x)^2(1 + x)^2 = (1 - x^2)^2\), so the product is \((1 - 2x^2 + x^4)(1 + x)^4\), which is much easier to handle. If nothing simplifies, multiply the general terms of both factors and add up every pair whose powers give the one you want.`,
      { ex: { q: R`Find the coefficient of \(x^4\) in \((1 - x)^2(1 + x)^6\).`,
        steps: [R`Rewrite as \((1 - 2x^2 + x^4)(1 + x)^4\).`, R`An \(x^4\) term comes from 1 × (x⁴ term), −2x² × (x² term) or x⁴ × (constant): \({}^4C_4 - 2\cdot{}^4C_2 + {}^4C_0 = 1 - 12 + 1\).`, R`Check directly: \((1 - 2x + x^2)(1 + x)^6\) gives \({}^6C_4 - 2\cdot{}^6C_3 + {}^6C_2 = 15 - 40 + 15 = -10\).`], ans: R`−10` } }
    ] },

    { h: R`Sums of binomial coefficients`, t: [0], blocks: [
      
      R`The identity \((1 + x)^n = C_0 + C_1x + \dots + C_nx^n\) is true for <b>every</b> value of x, so we are free to choose x to make the right-hand side into the sum we want. Choosing x = 1 makes every power equal to 1, which leaves the plain sum of the coefficients; choosing x = −1 makes the signs alternate.`,
      { points: [R`x = 1: \(C_0 + C_1 + C_2 + \dots + C_n = 2^n\).`, R`x = −1: \(C_0 - C_1 + C_2 - \dots + (-1)^nC_n = 0\).`, R`Adding and subtracting: \(C_0 + C_2 + C_4 + \dots = C_1 + C_3 + C_5 + \dots = 2^{n-1}\).`] },
      { ex: { q: R`Find the sum of the coefficients in \((3x - 2y)^7\).`,
        steps: [R`Put x = y = 1: \((3 - 2)^7\).`], ans: R`1` } },
      R`<b>Any polynomial.</b> If \(f(x) = a_0 + a_1x + a_2x^2 + \dots\), the sum of all its coefficients is f(1); the sum of the coefficients of the even powers is \(\frac{f(1) + f(-1)}{2}\), and of the odd powers \(\frac{f(1) - f(-1)}{2}\).`,
      { ex: { q: R`For \((1 + x - 2x^2)^6\), find the sum of all the coefficients and the sum of the coefficients of the even powers of x.`,
        steps: [R`f(1) = (1 + 1 − 2)⁶ = 0; f(−1) = (1 − 1 − 2)⁶ = 64.`, R`Even powers: (0 + 64)/2.`], ans: R`0 and 32` } },
      { ex: { q: R`Show that \(C_0 + 2C_1 + 3C_2 + \dots + (n + 1)C_n = (n + 2)\,2^{n-1}\).`,
        steps: [R`Split \((r + 1)C_r = rC_r + C_r\).`, R`\(\sum rC_r = n2^{n-1}\) and \(\sum C_r = 2^n\), so the total is \(n2^{n-1} + 2\cdot2^{n-1}\).`, R`Check for n = 3: 1 + 6 + 9 + 4 = 20 = 5 × 4.`], ans: R`\((n + 2)\,2^{n-1}\)` } },
      { check: { q: R`Find C₀ + C₁ + … + C₁₀ for n = 10.`, ans: R`2¹⁰ = 1024.` } },
      { fig: D.svg(420, 160, (function () {
          var out = [], cols = [['∅'], ['{a}', '{b}', '{c}'], ['{a, b}', '{a, c}', '{b, c}'], ['{a, b, c}']], xs = [55, 150, 260, 370], ws = [36, 44, 60, 76], cs = ['k', 'b', 'o', 'r'], heads = ['³C₀ = 1', '³C₁ = 3', '³C₂ = 3', '³C₃ = 1'];
          cols.forEach(function (col, i) {
            out.push(D.text(xs[i], 18, heads[i], { size: 12, color: cs[i], bold: true }));
            col.forEach(function (s, j) { var y = 34 + 32 * j; out.push(D.rect(xs[i] - ws[i] / 2, y, ws[i], 24, { color: cs[i], fill: 'soft', r: 6 }), D.text(xs[i], y + 12, s, { size: 12 })); });
          });
          out.push(D.text(210, 148, 'total: 1 + 3 + 3 + 1 = 2³ = 8 subsets of {a, b, c}', { size: 12, color: 'm' }));
          return out;
        })(), 'Subsets of a three-element set grouped by size'), cap: R`The subsets of {a, b, c} grouped by size. There are ³Cᵣ subsets of size r, and every element is either in or out of a subset (2 × 2 × 2 choices), so the coefficients add up to 2³.` },
      { derive: R`Two proofs that \(\sum {}^nC_r = 2^n\)`, steps: [R`<b>Algebra:</b> put x = 1 in \((1 + x)^n = \sum {}^nC_rx^r\).`, R`<b>Counting:</b> a set of n elements has \({}^nC_r\) subsets of size r, so \(\sum_r {}^nC_r\) counts all its subsets. But a subset is built by deciding, for each element, "in" or "out": \(2^n\) ways. The two counts must agree.`, R`Putting x = −1 instead gives \(\sum (-1)^r\,{}^nC_r = 0\): a non-empty set has as many subsets of even size as of odd size, each \(2^{n-1}\).`], open: false },
      { ex: { q: R`A set has 10 elements. How many of its subsets have an odd number of elements, and how many have at least 2 elements?`,
        steps: [R`Odd-sized subsets: \(C_1 + C_3 + \dots + C_9 = 2^{9} = 512\).`, R`At least 2 elements: all subsets minus those of size 0 and 1, \(2^{10} - 1 - 10\).`], ans: R`512; 1013` } },
      R`The trick of substituting special values works for any identity in x. Besides x = 1 and x = −1, the value x = i (with \(i^2 = -1\)) separates the coefficients into four classes by r mod 4, and the cube roots of unity separate them by r mod 3. These are beyond the main syllabus but show how far one idea can go.`
    ] },

    { h: R`Identities involving binomial coefficients`, t: [0], blocks: [
      { points: [R`\(r\,{}^nC_r = n\,{}^{n-1}C_{r-1}\), so \(\sum_{r=1}^{n} r\,C_r = n\,2^{n-1}\) (also by differentiating \((1 + x)^n\) and putting x = 1).`, R`\(\dfrac{{}^nC_r}{r+1} = \dfrac{{}^{n+1}C_{r+1}}{n+1}\), so \(\sum_{r=0}^{n} \dfrac{C_r}{r+1} = \dfrac{2^{n+1} - 1}{n+1}\) (also by integrating from 0 to 1).`, R`<b>Vandermonde:</b> \(\sum_{r=0}^{n} C_r^2 = {}^{2n}C_n\) (coefficient of xⁿ in \((1 + x)^n(1 + x)^n\)).`, R`\(\sum_r {}^mC_r\,{}^nC_{k-r} = {}^{m+n}C_k\).`] },
      { derive: R`Sums by calculus`, steps: [R`Differentiate \((1 + x)^n = \sum C_rx^r\): \(n(1 + x)^{n-1} = \sum rC_rx^{r-1}\). Put x = 1: \(\sum rC_r = n2^{n-1}\).`, R`Integrate from 0 to 1: \(\dfrac{(1 + x)^{n+1}}{n + 1}\Big|_0^1 = \sum \dfrac{C_r}{r + 1}\), so \(\sum\dfrac{C_r}{r + 1} = \dfrac{2^{n+1} - 1}{n + 1}\).`, R`Compare coefficients of \(x^n\) on both sides of \((1 + x)^n(x + 1)^n = (1 + x)^{2n}\): the left side gives \(C_0C_n + C_1C_{n-1} + \dots = \sum C_r^2\), so \(\sum C_r^2 = {}^{2n}C_n\).`] },
      { ex: { q: R`Evaluate \(C_0^2 + C_1^2 + \dots + C_5^2\) for n = 5.`,
        steps: [R`= ¹⁰C₅.`], ans: R`252` } },
      { ex: { q: R`Find \(C_0C_1 + C_1C_2 + \dots + C_{n-1}C_n\).`,
        steps: [R`In \((1 + x)^n(x + 1)^n\), pair \(C_r\) from the first factor with the coefficient of \(x^{n-1-r}\) in the second, which is \(C_{r+1}\) (taking the second factor as \(\sum C_kx^{n-k}\)).`, R`So the sum is the coefficient of \(x^{n-1}\) in \((1 + x)^{2n}\). Check n = 3: 3 + 9 + 3 = 15 = ⁶C₂.`], ans: R`\({}^{2n}C_{n-1}\)` } },
      { ex: { q: R`Evaluate \(C_0 + \dfrac{C_1}{2} + \dfrac{C_2}{3} + \dfrac{C_3}{4} + \dfrac{C_4}{5}\) for n = 4.`,
        steps: [R`By the integration result: \(\dfrac{2^5 - 1}{5}\).`, R`Check: 1 + 2 + 2 + 1 + 0.2 = 6.2.`], ans: R`31/5` } },
      { adv: R`The <b>greatest term</b> (numerically) in \((1 + x)^n\) for x > 0: compute \(\dfrac{T_{r+1}}{T_r} = \dfrac{n - r + 1}{r}\,x\); the terms increase while this ratio exceeds 1.` },
      { ex: { q: R`Find the numerically greatest term in the expansion of \((3 + 2x)^9\) when x = 1.`,
        steps: [R`\(\dfrac{T_{r+1}}{T_r} = \dfrac{10 - r}{r}\cdot\dfrac{2}{3} \ge 1\) ⟺ 20 − 2r ≥ 3r ⟺ r ≤ 4.`, R`At r = 4 the ratio is exactly 1, so \(T_5 = T_4\). Both equal \({}^9C_3\,3^6\,2^3 = 84 \times 729 \times 8\).`], ans: R`\(T_4 = T_5 = 489\,888\)` } },
      { check: { q: R`Find Σ r·¹⁰Cᵣ (r = 1 to 10).`, ans: R`10 × 2⁹ = 5120.` } },
      { fig: D.plot({ w: 340, h: 210, x: [-0.8, 9.8], y: [0, 560], noOrigin: true, xticks: [[0, 'T₁'], [3, 'T₄'], [4, 'T₅'], [9, 'T₁₀']], yticks: [],
          segs: [19.683, 118.098, 314.928, 489.888, 489.888, 326.592, 145.152, 41.472, 6.912, 0.512].map(function (v, r) { return { x1: r, y1: 0, x2: r, y2: v, color: r === 3 || r === 4 ? 'r' : 'b', w: 12 }; }),
          texts: [{ x: 3.5, y: 525, s: 'T₄ = T₅ = 489 888', color: 'r', size: 11 }],
          label: 'Terms of (3 + 2x) to the 9 at x = 1' }), cap: R`The ten terms of (3 + 2)⁹, drawn to scale. They grow while T₍ᵣ₊₁₎/Tᵣ > 1 and shrink after; here the ratio is exactly 1 between T₄ and T₅, so there are two equal greatest terms. Compare the middle terms T₅ and T₆, which have the greatest binomial coefficient but are not the greatest terms.` },
      { derive: R`Why \(C_0^2 + C_1^2 + \dots + C_n^2 = {}^{2n}C_n\)`, steps: [R`Counting: from n men and n women, choose a committee of n people. Directly, there are \({}^{2n}C_n\) ways.`, R`Alternatively, choose r men and n − r women for each r: \({}^nC_r\cdot{}^nC_{n-r} = ({}^nC_r)^2\) ways. Add over r.`, R`Algebra gives the same: \(C_r^2 = C_r\,C_{n-r}\) is the product of the coefficient of \(x^r\) in one factor and of \(x^{n-r}\) in the other, so the sum is the coefficient of \(x^n\) in \((1 + x)^n(1 + x)^n = (1 + x)^{2n}\).`], open: false },
      R`When a sum involves products of coefficients such as \(C_rC_{r+k}\), think of it as the coefficient of a single power in a product of two expansions, exactly as in the derivation above. When the coefficients are multiplied by r or divided by r + 1, differentiate or integrate \((1 + x)^n\) first. Recognising which of these two tools a sum needs is most of the work.`
    ] },

    { h: R`Applications: approximations, divisibility and remainders`, t: [2], blocks: [
      R`The binomial theorem is a workhorse well beyond algebra. Because the terms of \((1 + x)^n\) get smaller and smaller when x is small, the first few terms give excellent approximations, which is how many physics formulas are simplified. And because every term except the last contains a chosen number as a factor, the expansion answers "what is the remainder?" questions about huge powers without a calculator.`,
      { h3: R`Approximations` },
      R`For small x, \((1 + x)^n \approx 1 + nx + \frac{n(n-1)}{2}x^2\). Example: \((1.01)^{10} = 1 + 10(0.01) + 45(0.0001) + 120(0.000001) + \dots \approx 1.1046\).`,
      { fig: figApprox, cap: R`For small x the first two or three terms are already very close to \((1 + x)^{10}\). For larger x the neglected terms grow, and the straight line 1 + 10x falls far below the curve.` },
      { mistake: R`Using \((1 + x)^n \approx 1 + nx\) when nx is not small. For \((1.3)^{10}\) the true value is about 13.8, but 1 + 10(0.3) = 4.` },
      { ex: { q: R`Evaluate 99⁵ using the binomial theorem.`,
        steps: [R`\((100 - 1)^5 = 100^5 - 5\cdot100^4 + 10\cdot100^3 - 10\cdot100^2 + 5\cdot100 - 1\).`, R`= 10 000 000 000 − 500 000 000 + 10 000 000 − 100 000 + 500 − 1.`], ans: R`9 509 900 499` } },
      { h3: R`Divisibility and remainders` },
      R`Write the base as (multiple of the divisor) ± small number, then expand: all terms except the last few are divisible.`,
      { ex: { q: R`Find the remainder when \(2^{100}\) is divided by 7.`,
        steps: [R`\(2^{100} = 2 \cdot (2^3)^{33} = 2(7 + 1)^{33}\).`, R`\((7 + 1)^{33} = 7k + 1\), so \(2^{100} = 14k + 2\).`], ans: R`2` } },
      { ex: { q: R`Show that \(6^n - 5n - 1\) is divisible by 25 for all natural n.`,
        steps: [R`\(6^n = (1 + 5)^n = 1 + 5n + {}^nC_2\,5^2 + {}^nC_3\,5^3 + \dots\)`, R`So \(6^n - 5n - 1 = 25({}^nC_2 + {}^nC_3\cdot5 + \dots)\).`], ans: R`divisible by 25` } },
      { ex: { q: R`Find the remainder when \(7^{103}\) is divided by 25.`,
        steps: [R`\(7^2 = 49 = 50 - 1\), so \(7^{103} = 7\cdot(50 - 1)^{51}\).`, R`\((50 - 1)^{51} = 50k - 1\) (every term but the last contains 50), so \(7^{103} = 350k - 7\).`, R`−7 ≡ 18 (mod 25).`], ans: R`18` } },
      { ex: { q: R`Find the last two digits of \(3^{40}\).`,
        steps: [R`\(3^{40} = 9^{20} = (10 - 1)^{20} = 1 - 20\cdot10 + {}^{20}C_2\cdot100 - \dots\)`, R`Every term after the second is a multiple of 100, and −200 is too. So \(3^{40} \equiv 1\) (mod 100).`], ans: R`01` } },
      { tip: R`For a remainder, aim for a base that is (multiple of the divisor) ± 1. Then all but the last term of the expansion vanish, and the last term is just ±1.` },
      { ex: { q: R`Find \((0.99)^5\) correct to three decimal places.`,
        steps: [R`\((1 - 0.01)^5 = 1 - 5(0.01) + 10(0.0001) - 10(0.000001) + \dots\)`, R`= 1 − 0.05 + 0.001 − 0.00001 ≈ 0.95099.`], ans: R`0.951` } },
      { h3: R`The binomial theorem for any index` },
      { adv: [R`For any real n (negative or a fraction) and |x| < 1, \[(1 + x)^n = 1 + nx + \frac{n(n-1)}{2!}x^2 + \frac{n(n-1)(n-2)}{3!}x^3 + \dots\] This is an <b>infinite</b> series: the coefficients never become zero, because n − r never reaches 0. The condition |x| < 1 is needed for the series to add up to a finite value.`,
        R`Useful special cases: \((1 - x)^{-1} = 1 + x + x^2 + x^3 + \dots\); \((1 + x)^{-1} = 1 - x + x^2 - \dots\); \((1 - x)^{-2} = 1 + 2x + 3x^2 + 4x^3 + \dots\); in general the coefficient of \(x^r\) in \((1 - x)^{-n}\) is \({}^{n+r-1}C_r\).`] },
      { ex: { q: R`Use the binomial series to find \(\sqrt{1.02}\) approximately.`,
        steps: [R`\((1 + 0.02)^{1/2} \approx 1 + \frac12(0.02) + \dfrac{\frac12\left(-\frac12\right)}{2}(0.02)^2\).`, R`= 1 + 0.01 − 0.00005.`], ans: R`≈ 1.00995 (calculator: 1.009950)` } },
      { ex: { q: R`Find the coefficient of \(x^3\) in \(\dfrac{1}{(1 - 2x)^2}\).`,
        steps: [R`\((1 - y)^{-2} = \sum (r + 1)y^r\) with y = 2x.`, R`r = 3: \(4 \times 2^3\).`], ans: R`32 (valid for |x| < ½)` } },
      { check: { q: R`Which is larger: 1.01¹⁰⁰⁰⁰⁰⁰ or 10 000?`, ans: R`1.01¹⁰⁰⁰⁰⁰⁰ > 1 + 10⁶ × 0.01 = 10 001 > 10 000.` } },
      R`<b>Comparing huge numbers.</b> The binomial theorem also settles comparisons that a calculator cannot. The trick is to expand both numbers around a common middle value and compare term by term.`,
      { ex: { q: R`Which is larger, \(101^{50}\) or \(100^{50} + 99^{50}\)?`,
        steps: [R`Expand around 100: \(101^{50} - 99^{50} = (100 + 1)^{50} - (100 - 1)^{50} = 2\left[{}^{50}C_1\,100^{49} + {}^{50}C_3\,100^{47} + \dots\right]\).`, R`The first term alone is \(2 \times 50 \times 100^{49} = 100^{50}\), and all other terms are positive.`, R`So \(101^{50} - 99^{50} > 100^{50}\).`], ans: R`\(101^{50}\) is larger` } },
      R`<b>A link to probability.</b> If a trial succeeds with probability p and fails with probability q = 1 − p, the probability of exactly r successes in n independent trials is \({}^nC_r\,p^rq^{n-r}\), which is a term of \((q + p)^n\). Since \(q + p = 1\), all these probabilities add up to \(1^n = 1\), as they must. This binomial distribution is studied in the probability chapter.`,
      R`The binomial theorem is also how calculators and computers evaluate powers and roots in practice: for numbers close to 1, a few terms of \((1 + x)^n\) give many correct decimal places, and the size of the first omitted term tells you how accurate the answer is.`
    ] }
  ],
  summary: [
    R`(a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ: n + 1 terms; coefficients symmetric; proof by induction using Pascal's rule.`,
    R`General term Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ; middle term T_{n/2+1} (n even), T_{(n+1)/2} and T_{(n+3)/2} (n odd).`,
    R`Coefficient of xᵏ / term independent of x: write Tᵣ₊₁, equate the power of x, solve for integer r.`,
    R`ΣCᵣ = 2ⁿ; alternating sum 0; even = odd = 2ⁿ⁻¹; Σ rCᵣ = n2ⁿ⁻¹; ΣCᵣ² = ²ⁿCₙ.`,
    R`Approximations (1 + x)ⁿ ≈ 1 + nx; remainders by writing the base as (multiple ± 1).`,
    R`Pascal's rule ⁿCᵣ₋₁ + ⁿCᵣ = ⁿ⁺¹Cᵣ; hockey stick ʳCᵣ + … + ⁿCᵣ = ⁿ⁺¹Cᵣ₊₁; rth term from the end = (n − r + 2)th from the start.`,
    R`Tᵣ₊₁/Tᵣ = (n − r + 1)/r · (b/a): use it for coefficients in AP and for the numerically greatest term.`,
    R`Any index (|x| < 1): (1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + …, an infinite series; (1 − x)⁻¹ = 1 + x + x² + …`
  ],
  refs: [
    { t: R`OpenStax College Algebra 2e, §9.6 Binomial Theorem`, url: 'https://openstax.org/books/college-algebra-2e/pages/9-6-binomial-theorem' },
    { t: R`Wikipedia: Binomial theorem`, url: 'https://en.wikipedia.org/wiki/Binomial_theorem' },
    { t: R`Wikipedia: Pascal's triangle`, url: 'https://en.wikipedia.org/wiki/Pascal%27s_triangle' },
    { t: R`Wikipedia: Vandermonde's identity`, url: 'https://en.wikipedia.org/wiki/Vandermonde%27s_identity' }
  ]
});
})();
