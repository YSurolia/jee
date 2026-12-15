// Book chapter: Statistics and Probability. Full theory with diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- helpers ----------
function lab(x, y, t, c, size, o) { o = o || {}; return D.text(x, y, t, { size: size || 11, math: false, color: c || 'k', anchor: o.anchor, bold: o.bold }); }
function normal(mu, s) { return function (x) { return Math.exp(-Math.pow(x - mu, 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI)); }; }

// ---------- figures ----------
var freq = [5, 8, 15, 16, 6];
var figHist = D.plot({ w: 360, h: 230, x: [-2, 54], y: [0, 19], noOrigin: true, ylabel: 'frequency', mathLabels: false, xticks: [0, 10, 20, 30, 40, 50].map(function (v) { return [v, String(v)]; }), yticks: [[5, '5'], [10, '10'], [15, '15']],
  extra: function (X, Y) {
    var o = [];
    freq.forEach(function (f, i) { o.push(D.rect(X(i * 10), Y(f), X(10) - X(0), Y(0) - Y(f), { color: i === 3 ? 'o' : 'b', fill: 'soft', w: 1.2 })); o.push(D.text(X(i * 10 + 5), Y(f) - 8, String(f), { size: 10, math: false })); });
    o.push(D.line(X(27), Y(0), X(27), Y(18), { color: 'r', w: 1.6, dash: '5 4' }), D.text(X(27), Y(18.6), 'mean 27', { size: 10, math: false, color: 'r' }));
    return o;
  }, label: 'Histogram of a grouped frequency distribution' });

var figSpread = D.plot({ w: 360, h: 210, x: [-6, 6], y: [0, 0.45], noOrigin: true, xticks: [[0, 'mean']], yticks: [],
  fns: [{ f: normal(0, 1), color: 'b', label: 'σ small', lx: 1.1, ly: 0.36, math: false }, { f: normal(0, 2.2), color: 'o', label: 'σ large', lx: 3.4, ly: 0.12, math: false }],
  label: 'Same mean, different spread' });

var figTree = D.svg(440, 200, [
  lab(20, 100, 'start', 'm', 10), D.line(45, 100, 130, 50, { color: 'b', w: 1.6 }), D.line(45, 100, 130, 150, { color: 'o', w: 1.6 }),
  lab(80, 64, '½', 'm', 11), lab(80, 138, '½', 'm', 11), lab(150, 50, 'Bag I', 'b', 12, { bold: true }), lab(150, 150, 'Bag II', 'o', 12, { bold: true }),
  D.line(180, 50, 280, 25, { color: 'r', w: 1.4 }), D.line(180, 50, 280, 75, { color: 'k', w: 1.4 }), D.line(185, 150, 280, 125, { color: 'r', w: 1.4 }), D.line(185, 150, 280, 175, { color: 'k', w: 1.4 }),
  lab(228, 28, '3/5', 'm', 10), lab(228, 72, '2/5', 'm', 10), lab(228, 128, '1/3', 'm', 10), lab(228, 172, '2/3', 'm', 10),
  lab(300, 25, 'red: ½ × 3/5 = 3/10', 'r', 10, { anchor: 'start' }), lab(300, 75, 'black', 'k', 10, { anchor: 'start' }), lab(300, 125, 'red: ½ × 1/3 = 1/6', 'r', 10, { anchor: 'start' }), lab(300, 175, 'black', 'k', 10, { anchor: 'start' })
], 'Probability tree for two bags');

var figRV = D.plot({ w: 300, h: 200, x: [0, 4.7], y: [0, 0.48], noOrigin: true, xlabel: 'x', ylabel: 'P(X = x)', mathLabels: false, xticks: [0, 1, 2, 3].map(function (v) { return [v + 1, String(v)]; }), yticks: [[0.125, '1/8'], [0.375, '3/8']],
  extra: function (X, Y) { return [0, 1, 2, 3].map(function (x) { var p = [1, 3, 3, 1][x] / 8; return D.rect(X(x + 0.85), Y(p), X(0.3) - X(0), Y(0) - Y(p), { color: 'b', fill: 'soft', w: 1.4 }); }).concat([D.line(X(2.5), Y(0), X(2.5), Y(0.44), { color: 'r', w: 1.6, dash: '5 4' }), D.text(X(2.5), Y(0.465), 'mean 1.5', { size: 10, color: 'r' })]); }, label: 'Distribution of the number of heads in 3 tosses' });

var figOgive = D.plot({ w: 340, h: 230, x: [-2, 54], y: [0, 55], noOrigin: true, ylabel: 'cumulative frequency', mathLabels: false,
  xticks: [0, 10, 20, 28, 40, 50].map(function (v) { return [v, String(v)]; }), yticks: [[25, '25'], [50, '50']],
  fns: [], segs: [[0, 0, 10, 5], [10, 5, 20, 13], [20, 13, 30, 28], [30, 28, 40, 44], [40, 44, 50, 50]].map(function (s) { return { x1: s[0], y1: s[1], x2: s[2], y2: s[3], color: 'b', w: 2 }; }).concat([{ x1: 0, y1: 25, x2: 28, y2: 25, color: 'r', w: 1.2, dash: '4 3' }, { x1: 28, y1: 0, x2: 28, y2: 25, color: 'r', w: 1.2, dash: '4 3' }]),
  pts: [[0, 0], [10, 5], [20, 13], [30, 28], [40, 44], [50, 50]].map(function (p) { return { x: p[0], y: p[1], color: 'b' }; }),
  label: 'Ogive (cumulative frequency curve) giving the median' });

var figVenn = D.svg(300, 190, [
  D.rect(15, 15, 270, 160, { color: 'm', w: 1.2 }), lab(28, 30, 'S', 'm', 12, { bold: true }),
  D.circle(115, 95, 62, { color: 'b', fill: 'soft', w: 1.6 }), D.circle(185, 95, 62, { color: 'o', fill: 'soft', w: 1.6 }),
  lab(85, 95, 'A only', 'b', 11), lab(215, 95, 'B only', 'o', 11), lab(150, 95, 'A ∩ B', 'g', 11, { bold: true }),
  lab(62, 42, 'A', 'b', 13, { bold: true }), lab(238, 42, 'B', 'o', 13, { bold: true })
], 'Venn diagram for the addition theorem');

// ---------- chapter text ----------
JEE.book('maths', 'statistics-probability', {
  intro: [
    R`Statistics summarises data: where it is centred and how spread out it is. Probability measures how likely an event is, from coin tosses to quality control. Together they are the mathematics of uncertainty.`,
    R`This chapter covers mean, median and mode (for raw and grouped data), measures of dispersion (range, mean deviation, variance, standard deviation), probability with sample spaces and counting, the addition and multiplication theorems, conditional probability, total probability and Bayes' theorem, and random variables with their mean and variance.`
  ],
  sections: [
    { h: R`Mean, median and mode of ungrouped data`, t: [0], blocks: [
      { points: [R`<b>Mean:</b> \(\bar x = \dfrac{\sum x_i}{n}\); for a frequency table \(\bar x = \dfrac{\sum f_ix_i}{\sum f_i}\).`, R`<b>Median:</b> the middle value of the ordered data: the \(\frac{n + 1}{2}\)th value if n is odd; the average of the \(\frac n2\)th and \((\frac n2 + 1)\)th values if n is even.`, R`<b>Mode:</b> the most frequent value.`, R`For moderately skewed data: mode ≈ 3 median − 2 mean.`] },
      { ex: { q: R`Find the mean, median and mode of 2, 4, 4, 5, 7, 8.`,
        steps: [R`Mean = 30/6 = 5.`, R`n = 6: median = (4 + 5)/2 = 4.5.`, R`4 occurs twice: mode 4.`], ans: R`5, 4.5, 4` } },
      { tip: R`If every observation is multiplied by k and increased by c, the mean, median and mode become k(·) + c; the standard deviation becomes |k| times (unaffected by c).` },
      { ex: { q: R`Find the mean, median and mode of the frequency table x: 1, 2, 3, 4, 5 with f: 3, 5, 8, 4, 2.`,
        steps: [R`N = 22; Σfx = 3 + 10 + 24 + 16 + 10 = 63, so mean = 63/22 ≈ 2.86.`, R`Median: average of the 11th and 12th values. Cumulative frequencies 3, 8, 16: both lie in x = 3.`, R`Mode: the value with the highest frequency (8).`], ans: R`2.86, 3, 3` } },
      R`Each average has its use. The mean uses every value but is pulled by extreme values (one billionaire raises the mean income of a town a lot). The median is not affected by extremes, so it is preferred for incomes and house prices. The mode is the only average for non-numerical data, such as the most popular shoe size or colour.`,
      { check: { q: R`Find the median of 3, 9, 1, 7, 5.`, ans: R`Ordered 1, 3, 5, 7, 9: median 5.` } },
      { fig: D.svg(400, 150, (function () {
          var out = [], px = function (v) { return 40 + (v - 1) * 40; }, v;
          out.push(D.line(px(1) - 10, 100, px(9) + 10, 100, { color: 'k', w: 3 }));
          for (v = 1; v <= 9; v++) { out.push(D.line(px(v), 100, px(v), 105, { color: 'k', w: 1 })); if (v !== 5) out.push(lab(px(v), 117, String(v), 'k', 10)); }
          [[2, 0], [4, 0], [4, 1], [5, 0], [7, 0], [8, 0]].forEach(function (d) { out.push(D.circle(px(d[0]), 89 - d[1] * 19, 9, { color: 'b', fill: 'soft', w: 1.4 })); });
          out.push(D.poly([[px(5), 102], [px(5) - 12, 126], [px(5) + 12, 126]], { closed: true, color: 'r', fill: 'soft', w: 1.6 }), lab(px(5), 140, 'mean = 5', 'r', 11, { bold: true }));
          out.push(lab(200, 20, 'data 2, 4, 4, 5, 7, 8 as equal weights on a beam', 'm', 11));
          return out;
        })(), 'The mean as the balance point'), cap: R`Put an equal weight at each data value. The beam balances exactly at the mean, 5: the deviations −3, −1, −1, 0, +2, +3 add up to zero, so the "turning effects" on the two sides cancel.` },
      { derive: R`The deviations from the mean add up to zero`, steps: [R`\(\sum (x_i - \bar x) = \sum x_i - n\bar x\).`, R`Since \(\bar x = \dfrac{\sum x_i}{n}\), we have \(n\bar x = \sum x_i\), so the sum is 0.`, R`Consequence: if every value is replaced by \(x_i - a\), the mean becomes \(\bar x - a\); this is why a convenient "assumed mean" A can be subtracted before averaging and added back afterwards.`] },
      R`Each measure of centre has its own strength. The mean uses every value and is the natural choice for further algebra (variance, combined groups), but a single extreme value can drag it far away. The median depends only on the order of the data, so it resists outliers; it is the better summary for incomes or house prices. The mode is the only measure that makes sense for non-numerical data, such as the most common shoe size sold or the most popular colour.`,
      { ex: { q: R`Class A has 30 students with mean mark 60 and class B has 20 students with mean mark 70. Find the mean mark of the two classes together.`,
        steps: [R`Total marks: 30 × 60 + 20 × 70 = 1800 + 1400 = 3200.`, R`Total students 50. (Do not simply average 60 and 70: the classes have different sizes.)`], ans: R`3200/50 = 64` } },
      { ex: { q: R`The monthly incomes (in thousands) of five people are 20, 22, 25, 25, 28. A sixth person earning 200 joins. Compare the mean and median before and after.`,
        steps: [R`Before: mean 120/5 = 24, median 25.`, R`After: mean 320/6 ≈ 53.3; sorted data 20, 22, 25, 25, 28, 200, median (25 + 25)/2 = 25.`], ans: R`The mean jumps from 24 to about 53; the median stays 25` } }
    ] },

    { h: R`Mean, median and mode of grouped data`, t: [0], blocks: [
      R`For a grouped distribution with class marks (midpoints) \(x_i\) and frequencies \(f_i\), N = Σfᵢ, class width h:`,
      { points: [R`<b>Mean:</b> \(\bar x = \dfrac{\sum f_ix_i}{N}\), or with step deviation \(u_i = \frac{x_i - A}{h}\): \(\bar x = A + h\,\dfrac{\sum f_iu_i}{N}\).`, R`<b>Median:</b> \(l + \dfrac{\frac N2 - C}{f}\,h\), where l is the lower limit of the median class (the class containing the N/2th value), C the cumulative frequency before it, f its frequency.`, R`<b>Mode:</b> \(l + \dfrac{f_1 - f_0}{2f_1 - f_0 - f_2}\,h\), where f₁ is the frequency of the modal class and f₀, f₂ those of the classes before and after.`] },
      { fig: figHist, cap: R`Frequencies 5, 8, 15, 16, 6 in classes 0–10, …, 40–50; the modal class (30–40) is highlighted.` },
      { ex: { q: R`For the distribution in the figure, find the mean, median and mode.`,
        steps: [R`Σfx = 5·5 + 8·15 + 15·25 + 16·35 + 6·45 = 1350; N = 50: mean = 27.`, R`N/2 = 25; cumulative 5, 13, 28 → median class 20–30: 20 + (25 − 13)/15 × 10 = 28.`, R`Modal class 30–40 (f₁ = 16, f₀ = 15, f₂ = 6): 30 + 1/(32 − 21) × 10 = 30.9.`], ans: R`mean 27, median 28, mode ≈ 30.9` } },
      { fig: figOgive, cap: R`The "less than" ogive joins (upper class limit, cumulative frequency). Reading across from N/2 = 25 and down to the axis gives the median, 28, the same as the formula.` },
      { tip: R`When classes are large numbers, use the step-deviation form of the mean: subtract an assumed mean A from each class mark and divide by the width h. The arithmetic shrinks to small whole numbers.` },
      { check: { q: R`What is the class mark of the class 20–30?`, ans: R`25.` } },
      { derive: R`The step-deviation formula for the mean`, steps: [R`Choose an assumed mean A (a central class mark) and the class width h, and put \(u_i = \dfrac{x_i - A}{h}\), so \(x_i = A + h\,u_i\).`, R`Then \(\sum f_ix_i = A\sum f_i + h\sum f_iu_i = AN + h\sum f_iu_i\).`, R`Dividing by N: \[\bar x = A + h\,\frac{\sum f_iu_i}{N}\] The \(u_i\) are small integers such as −2, −1, 0, 1, 2, which keeps the arithmetic easy.`] },
      { derive: R`Where the median formula comes from`, steps: [R`The median is the value with N/2 observations below it. Let the median class start at l, contain f observations, have width h, and let C observations lie before it (the cumulative frequency of the previous class).`, R`We still need \(\frac N2 - C\) observations from inside the median class. Assume its f observations are spread evenly over its width.`, R`Then we must go a fraction \(\dfrac{\frac N2 - C}{f}\) of the way through the class, a distance \(\dfrac{\frac N2 - C}{f}\,h\) from l: \[\text{median} = l + \frac{\frac N2 - C}{f}\,h\] This is linear interpolation on the ogive.`] },
      { ex: { q: R`Find the mean of the distribution with classes 0–10, 10–20, 20–30, 30–40, 40–50 and frequencies 2, 3, 5, 6, 4, using step deviations.`,
        steps: [R`Class marks 5, 15, 25, 35, 45; take A = 25, h = 10, so u = −2, −1, 0, 1, 2.`, R`Σfu = −4 − 3 + 0 + 6 + 8 = 7; N = 20.`, R`\(\bar x = 25 + 10 \times \dfrac{7}{20}\).`], ans: R`28.5` } },
      R`For moderately skewed distributions there is a useful empirical relation between the three averages: \[\text{mode} \approx 3\,\text{median} - 2\,\text{mean}.\] It is not a theorem, only an approximation that works well for data that are close to symmetric. For a perfectly symmetric distribution the three coincide.`,
      { ex: { q: R`For a moderately skewed distribution, the mean is 35 and the median is 34. Estimate the mode.`,
        steps: [R`mode ≈ 3 × 34 − 2 × 35 = 102 − 70.`], ans: R`about 32` } }
    ] },

    { h: R`Range and mean deviation`, t: [1], blocks: [
      R`<b>Range</b> = largest − smallest value (simple, but depends only on two values). The <b>mean deviation</b> about a central value a (mean or median) is \[\text{MD}(a) = \frac{\sum |x_i - a|}{n} \quad\text{or}\quad \frac{\sum f_i|x_i - a|}{N}.\] The mean deviation is least when taken about the median.`,
      { ex: { q: R`Find the mean deviation about the mean of 2, 4, 4, 5, 7, 8.`,
        steps: [R`Mean 5; |deviations| 3, 1, 1, 0, 2, 3; sum 10.`], ans: R`10/6 ≈ 1.67` } },
      { ex: { q: R`Find the mean deviation about the median of 3, 9, 5, 3, 12, 10, 18, 4, 7, 19, 21.`,
        steps: [R`Sorted: 3, 3, 4, 5, 7, 9, 10, 12, 18, 19, 21; median (6th value) = 9.`, R`|deviations|: 6, 6, 5, 4, 2, 0, 1, 3, 9, 10, 12; sum 58.`], ans: R`58/11 ≈ 5.27` } },
      R`Why absolute values? The plain deviations from the mean always add up to zero (the positives and negatives cancel), so they say nothing about spread. Taking absolute values (mean deviation) or squares (variance) stops the cancellation.`,
      { check: { q: R`Find the range of 12, 7, 19, 3, 10.`, ans: R`19 − 3 = 16.` } },
      { fig: D.svg(400, 200, (function () {
          var out = [], px = function (v) { return 40 + (v - 1) * 40; }, data = [2, 4, 4, 5, 7, 8], v;
          out.push(D.line(px(1) - 10, 172, px(9) + 10, 172, { color: 'k', w: 1.4 }));
          for (v = 1; v <= 9; v++) out.push(D.line(px(v), 172, px(v), 177, { color: 'k', w: 1 }), lab(px(v), 189, String(v), 'k', 10));
          out.push(D.line(px(5), 24, px(5), 172, { color: 'r', w: 1.4, dash: '5 4' }), lab(px(5), 14, 'mean 5', 'r', 11, { bold: true }));
          data.forEach(function (x, i) {
            var y = 36 + i * 24, d = x - 5;
            if (d === 0) { out.push(D.dot(px(5), y, { r: 4, color: 'g' }), lab(px(5) + 10, y, '0', 'g', 11, { anchor: 'start' })); return; }
            out.push(D.arrow(px(5), y, px(x), y, { color: d < 0 ? 'o' : 'b', w: 1.8 }));
            out.push(lab(px(x) + (d < 0 ? -8 : 8), y, (d > 0 ? '+' : '−') + Math.abs(d), d < 0 ? 'o' : 'b', 11, { anchor: d < 0 ? 'end' : 'start', bold: true }));
          });
          return out;
        })(), 'Deviations of the data from the mean'), cap: R`The deviations of 2, 4, 4, 5, 7, 8 from their mean 5. The orange (negative) ones total −5 and the blue (positive) ones +5, so the plain deviations cancel. Their lengths, ignoring sign, total 10, giving a mean deviation of 10/6.` },
      { derive: R`Why the mean deviation is least about the median`, steps: [R`Let L values lie to the left of a point a and R values to its right. Move a a small distance δ to the right (not passing any data value).`, R`Each of the L distances grows by δ and each of the R distances shrinks by δ, so \(\sum |x_i - a|\) changes by \(\delta(L - R)\).`, R`While more values lie to the right (R > L), moving right reduces the sum; while more lie to the left, moving left reduces it. The sum is smallest where L = R, which is the median.`] },
      { ex: { q: R`Find the mean deviation about the mean for x: 2, 5, 6, 8, 10, 12 with frequencies 2, 8, 10, 7, 8, 5.`,
        steps: [R`N = 40, Σfx = 4 + 40 + 60 + 56 + 80 + 60 = 300, so the mean is 7.5.`, R`|x − 7.5| = 5.5, 2.5, 1.5, 0.5, 2.5, 4.5; multiplied by f: 11, 20, 15, 3.5, 20, 22.5; total 92.`], ans: R`92/40 = 2.3` } },
      R`The range is quick to find but crude: two data sets with the same smallest and largest values can be spread very differently in between. The mean deviation uses every value, but absolute values are awkward to handle algebraically (for instance, there is no neat formula for combining two groups). That is the main reason the variance, built from squares, is the standard measure of spread.`
    ] },

    { h: R`Variance and standard deviation`, t: [1], blocks: [
      R`<b>Variance</b> is the mean of the squared deviations from the mean, and the <b>standard deviation</b> σ is its square root: \[\sigma^2 = \frac{\sum (x_i - \bar x)^2}{n} = \frac{\sum x_i^2}{n} - \bar x^2, \qquad \sigma^2 = \frac{\sum f_i x_i^2}{N} - \bar x^2.\] With step deviations: \(\sigma^2 = h^2\left[\dfrac{\sum f_iu_i^2}{N} - \left(\dfrac{\sum f_iu_i}{N}\right)^2\right]\).`,
      { ex: { q: R`Find the variance and standard deviation of 2, 4, 4, 5, 7, 8.`,
        steps: [R`Squared deviations from 5: 9, 1, 1, 0, 4, 9; sum 24.`, R`σ² = 24/6 = 4.`], ans: R`variance 4, σ = 2` } },
      { points: [R`Adding a constant to every value does not change σ; multiplying by k multiplies σ by |k| and σ² by k².`, R`Variance of the first n natural numbers is \(\dfrac{n^2 - 1}{12}\).`, R`For two groups combined: \(\sigma^2 = \dfrac{n_1(\sigma_1^2 + d_1^2) + n_2(\sigma_2^2 + d_2^2)}{n_1 + n_2}\), where \(d_i = \bar x_i - \bar x\).`] },
      { ex: { q: R`The mean and SD of 20 observations are 10 and 2. Later it was found that one observation, 8, had been wrongly read as 12. Find the correct mean and SD.`,
        steps: [R`Σx = 200; corrected Σx = 200 − 12 + 8 = 196, so the mean is 9.8.`, R`Σx² = n(σ² + x̄²) = 20(4 + 100) = 2080; corrected Σx² = 2080 − 144 + 64 = 2000.`, R`σ² = 2000/20 − 9.8² = 100 − 96.04 = 3.96.`], ans: R`Mean 9.8, SD ≈ 1.99` } },
      { ex: { q: R`Find the variance of the first 10 natural numbers.`,
        steps: [R`\(\dfrac{n^2 - 1}{12} = \dfrac{99}{12}\).`], ans: R`8.25` } },
      { check: { q: R`If the SD of a set is 3, what is the SD after multiplying every value by −2?`, ans: R`6.` } },
      { derive: R`The shortcut σ² = Σx²/n − x̄²`, steps: [R`Expand: \(\sum (x_i - \bar x)^2 = \sum x_i^2 - 2\bar x\sum x_i + n\bar x^2\).`, R`Use \(\sum x_i = n\bar x\): this is \(\sum x_i^2 - 2n\bar x^2 + n\bar x^2 = \sum x_i^2 - n\bar x^2\).`, R`Divide by n: \[\sigma^2 = \frac{\sum x_i^2}{n} - \bar x^2\] "the mean of the squares minus the square of the mean". The same steps with weights \(f_i\) give the frequency form.`] },
      { derive: R`Effect of y = a + bx on the mean and the SD`, steps: [R`Mean: \(\bar y = \dfrac{\sum (a + bx_i)}{n} = a + b\bar x\).`, R`Deviations: \(y_i - \bar y = b(x_i - \bar x)\). The shift a cancels out completely.`, R`So \(\sigma_y^2 = \dfrac{\sum b^2(x_i - \bar x)^2}{n} = b^2\sigma_x^2\) and \(\sigma_y = |b|\,\sigma_x\). Changing the origin does not change the spread; changing the scale multiplies it.`] },
      { derive: R`Variance of the first n natural numbers`, steps: [R`\(\dfrac{\sum x^2}{n} = \dfrac{(n+1)(2n+1)}{6}\) and \(\bar x = \dfrac{n+1}{2}\).`, R`\(\sigma^2 = \dfrac{(n+1)(2n+1)}{6} - \dfrac{(n+1)^2}{4} = \dfrac{(n+1)\,[2(2n+1) - 3(n+1)]}{12} = \dfrac{(n+1)(n-1)}{12}\).`, R`So \(\sigma^2 = \dfrac{n^2 - 1}{12}\); for 1, 2, …, 10 this is 99/12 = 8.25.`] },
      { ex: { q: R`Group 1 has 10 values with mean 20 and variance 4; group 2 has 15 values with mean 25 and variance 9. Find the mean and variance of all 25 values.`,
        steps: [R`Mean: (10 × 20 + 15 × 25)/25 = 575/25 = 23. So d₁ = 20 − 23 = −3 and d₂ = 25 − 23 = 2.`, R`\(\sigma^2 = \dfrac{10(4 + 9) + 15(9 + 4)}{25} = \dfrac{130 + 195}{25}\).`], ans: R`mean 23, variance 13` } },
      { ex: { q: R`The mean and variance of five observations are 4.4 and 8.24. Three of them are 1, 2 and 6. Find the other two.`,
        steps: [R`Σx = 5 × 4.4 = 22, so a + b = 22 − 9 = 13.`, R`Σx² = n(σ² + x̄²) = 5(8.24 + 19.36) = 138, so a² + b² = 138 − 41 = 97.`, R`Then 2ab = 13² − 97 = 72, ab = 36: a and b are the roots of t² − 13t + 36 = 0.`], ans: R`4 and 9` } },
      R`Why square the deviations rather than take absolute values? Squares are smooth to work with: the variance of combined groups, of a + bx, and of sums of independent quantities all have clean formulas. The price is the unit: the variance of lengths in cm is in cm², so we take the square root, the standard deviation, to return to the original unit.`
    ] },

    { h: R`Distributions with the same mean but different variances`, t: [1], blocks: [
      R`Two data sets may have the same mean but very different spreads. To compare variability, especially when means differ, use the <b>coefficient of variation</b>: \[\text{CV} = \frac{\sigma}{\bar x}\times 100.\] The series with the larger CV is more variable (less consistent).`,
      { fig: figSpread, cap: R`Both distributions have the same mean; the orange one is more spread out (larger σ).` },
      { ex: { q: R`Batsman A: mean 50, σ = 15; batsman B: mean 40, σ = 10. Who is more consistent?`,
        steps: [R`CV(A) = 30%; CV(B) = 25%.`], ans: R`B (smaller CV)` } },
      { check: { q: R`What is the CV of a set with mean 20 and SD 4?`, ans: R`20%.` } },
      R`The coefficient of variation is a ratio of two quantities in the same unit, so it has no unit at all. That is what makes it the right tool for comparing spreads of data measured on different scales, or with very different means: the heights of children against the heights of adults, or the weights of mice against the weights of elephants.`,
      { ex: { q: R`Series A has mean 50 and SD 10; series B has mean 80 and SD 12. Which is more variable?`,
        steps: [R`CV(A) = 10/50 × 100 = 20%; CV(B) = 12/80 × 100 = 15%.`], ans: R`A is more variable, even though B has the larger SD` } },
      { ex: { q: R`The CV of a distribution is 5% and its SD is 2. Find its mean.`,
        steps: [R`\(5 = \dfrac{2}{\bar x} \times 100\).`], ans: R`40` } }
    ] },

    { h: R`Random experiments, outcomes and sample space`, t: [2], blocks: [
      R`A <b>random experiment</b> has more than one possible outcome, and the outcome cannot be predicted in advance (tossing a coin, rolling a die). The set of all possible outcomes is the <b>sample space</b> S. Tossing two coins: S = {HH, HT, TH, TT}; rolling two dice: 36 ordered pairs.`,
      { ex: { q: R`A coin is tossed and then a die is rolled. Write the sample space and the event A: "a head and an even number".`,
        steps: [R`S = {H1, H2, …, H6, T1, …, T6}: 2 × 6 = 12 outcomes.`, R`A = {H2, H4, H6}.`], ans: R`n(S) = 12; P(A) = 3/12 = 1/4` } },
      { check: { q: R`How many outcomes are in the sample space of tossing 3 coins?`, ans: R`2³ = 8.` } },
      { fig: D.svg(300, 268, (function () {
          var out = [], x0 = 76, y0 = 42, c = 32, i, j;
          for (i = 1; i <= 6; i++) for (j = 1; j <= 6; j++) {
            var hit = i + j === 7;
            out.push(D.rect(x0 + (i - 1) * c, y0 + (j - 1) * c, c, c, { color: hit ? 'o' : 'm', fill: hit ? 'soft' : undefined, w: hit ? 1.4 : 0.8 }));
            out.push(lab(x0 + (i - 0.5) * c, y0 + (j - 0.5) * c + 1, String(i + j), hit ? 'o' : 'k', 11, { bold: hit }));
          }
          for (i = 1; i <= 6; i++) out.push(lab(x0 + (i - 0.5) * c, y0 - 9, String(i), 'b', 11, { bold: true }), lab(x0 - 10, y0 + (i - 0.5) * c + 1, String(i), 'g', 11, { bold: true }));
          out.push(lab(x0 + 3 * c, 13, 'first die', 'b', 11), D.text(28, y0 + 3 * c, 'second die', { size: 11, color: 'g', rot: -90, math: false }));
          out.push(lab(x0 + 3 * c, 256, '36 equally likely outcomes; 6 give sum 7', 'm', 11));
          return out;
        })(), 'Sample space of two dice'), cap: R`Each cell is one outcome (first die, second die), and the number in it is the sum. The six orange cells on the diagonal have sum 7, so P(sum 7) = 6/36 = 1/6. Sums near 7 are the most likely because more cells carry them.` },
      R`The classical formula P(A) = n(A)/n(S) is valid only when the outcomes in S are <b>equally likely</b>. For two dice, the 36 ordered pairs are equally likely, but the 11 possible sums 2 to 12 are not: there is only one way to get 2 but six ways to get 7. Always choose a sample space whose outcomes are symmetric (ordered pairs, labelled objects) before counting.`,
      R`The size of a sample space follows from the counting principles of the previous chapter: n coins give \(2^n\) outcomes, n dice give \(6^n\), and drawing r cards from 52 gives \({}^{52}C_r\) equally likely hands.`,
      { ex: { q: R`Three fair coins are tossed. Find the probability of getting at least two heads.`,
        steps: [R`S has 2³ = 8 outcomes. At least two heads: HHT, HTH, THH, HHH, that is 4 outcomes.`], ans: R`4/8 = 1/2` } }
    ] },

    { h: R`Types of events`, t: [2], blocks: [
      R`An <b>event</b> is a subset of S.`,
      { points: [R`<b>Impossible event</b> ∅; <b>sure event</b> S.`, R`<b>Simple (elementary)</b> event: one outcome; <b>compound</b> event: more than one.`, R`<b>Complement</b> A′ (not A): \(P(A') = 1 - P(A)\).`, R`<b>Mutually exclusive</b> events cannot happen together: A ∩ B = ∅.`, R`<b>Exhaustive</b> events: their union is S. Events that are both mutually exclusive and exhaustive partition S.`] },
      { ex: { q: R`A die is rolled. A = {1, 2, 3}, B = {3, 4}, C = {5, 6}. Which pairs are mutually exclusive? Are A, B, C exhaustive?`,
        steps: [R`A ∩ B = {3} ≠ ∅; A ∩ C = ∅; B ∩ C = ∅.`, R`A ∪ B ∪ C = {1, …, 6} = S.`], ans: R`A, C and B, C are mutually exclusive; the three are exhaustive (but not mutually exclusive)` } },
      { check: { q: R`When a die is rolled, are "even" and "odd" mutually exclusive and exhaustive?`, ans: R`Yes, both.` } },
      R`Events are sets, so set operations translate directly into words: A ∪ B is "A or B (or both)", A ∩ B is "both A and B", A′ is "not A", A − B = A ∩ B′ is "A but not B", and (A ∪ B)′ = A′ ∩ B′ is "neither A nor B" (De Morgan's law). Translating the wording of a question into this notation first is often the hardest, and most important, step.`,
      { ex: { q: R`A die is rolled. A: "the number is even", B: "the number is a multiple of 3". List A ∩ B, A ∪ B and "neither A nor B".`,
        steps: [R`A = {2, 4, 6}, B = {3, 6}.`, R`A ∩ B = {6}; A ∪ B = {2, 3, 4, 6}; neither = (A ∪ B)′ = {1, 5}.`], ans: R`{6}, {2, 3, 4, 6}, {1, 5}` } },
      { mistake: R`Confusing mutually exclusive with independent. Mutually exclusive events cannot happen together, so P(A ∩ B) = 0; if one occurs, the other certainly does not, which is the strongest possible dependence. Two events with non-zero probabilities can never be both mutually exclusive and independent.` }
    ] },

    { h: R`Probability of an event; counting methods`, t: [2], blocks: [
      R`For a sample space of equally likely outcomes, \[P(A) = \frac{n(A)}{n(S)}.\] Axioms: 0 ≤ P(A) ≤ 1, P(S) = 1, and P(A ∪ B) = P(A) + P(B) for mutually exclusive A and B. For larger problems, count n(A) and n(S) with permutations and combinations.`,
      { ex: { q: R`Two dice are thrown. Find the probability that the sum is 7.`,
        steps: [R`Favourable: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 of 36.`], ans: R`1/6` } },
      { ex: { q: R`3 people are chosen at random from 5 boys and 4 girls. Find the probability that exactly 2 are girls.`,
        steps: [R`n(S) = ⁹C₃ = 84; n(A) = ⁴C₂ × ⁵C₁ = 30.`], ans: R`30/84 = 5/14` } },
      { ex: { q: R`A die is thrown 4 times. Find the probability of getting at least one six.`,
        steps: [R`"At least one" is easiest through the complement: P(no six) = (5/6)⁴.`], ans: R`1 − (5/6)⁴ ≈ 0.518` } },
      { ex: { q: R`The digits 1, 2, 3, 4 are arranged at random to form a 4-digit number (no repetition). Find the probability that it is divisible by 4.`,
        steps: [R`n(S) = 4! = 24. Divisible by 4 ⟺ the last two digits form a multiple of 4: 12, 24 or 32.`, R`For each ending, the first two digits can be arranged in 2 ways: 3 × 2 = 6.`], ans: R`6/24 = 1/4` } },
      { check: { q: R`A card is drawn from a pack of 52. What is the probability that it is an ace?`, ans: R`4/52 = 1/13.` } },
      { derive: R`P(A′) = 1 − P(A)`, steps: [R`A and A′ are mutually exclusive (no outcome is in both) and exhaustive (together they make S).`, R`So P(A) + P(A′) = P(S) = 1.`, R`This is why "at least one" problems are best done through the complement: "at least one" is the complement of "none", which is usually a single simple product.`] },
      { ex: { q: R`Four cards are drawn at random from a pack of 52. Find the probability that they are of four different suits.`,
        steps: [R`n(S) = ⁵²C₄ = 270 725.`, R`Favourable: one card from each suit, 13 × 13 × 13 × 13 = 28 561.`], ans: R`28 561/270 725 ≈ 0.105` } },
      { ex: { q: R`Three people are chosen at random. Assuming each is equally likely to be born in any of the 12 months, find the probability that no two of them share a birth month.`,
        steps: [R`n(S) = 12³ = 1728. All different: 12 × 11 × 10 = 1320.`], ans: R`1320/1728 = 55/72 ≈ 0.76` } },
      R`Probabilities are sometimes stated as <b>odds</b>. "Odds in favour of A are a : b" means a favourable outcomes for every b unfavourable ones, so \(P(A) = \dfrac{a}{a+b}\); "odds against A are a : b" means \(P(A) = \dfrac{b}{a+b}\).`,
      { ex: { q: R`The odds in favour of an event are 3 : 5. Find its probability and the probability that it does not occur.`,
        steps: [R`P(A) = 3/(3 + 5).`], ans: R`P(A) = 3/8, P(A′) = 5/8` } }
    ] },

    { h: R`Addition theorem of probability`, t: [3], blocks: [
      R`\[P(A \cup B) = P(A) + P(B) - P(A \cap B).\] For three events: \(P(A\cup B\cup C) = \sum P(A) - \sum P(A\cap B) + P(A\cap B\cap C)\). If A and B are mutually exclusive, P(A ∪ B) = P(A) + P(B).`,
      { ex: { q: R`A card is drawn from a pack. Find the probability that it is a king or a heart.`,
        steps: [R`P(K) = 4/52, P(H) = 13/52, P(K ∩ H) = 1/52.`], ans: R`16/52 = 4/13` } },
      { fig: figVenn, cap: R`Adding P(A) and P(B) counts the overlap A ∩ B twice, so it is subtracted once: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).` },
      { ex: { q: R`P(A) = 0.42, P(B) = 0.48 and P(A and B) = 0.16. Find P(not A), P(A or B) and P(neither A nor B).`,
        steps: [R`P(A′) = 1 − 0.42 = 0.58.`, R`P(A ∪ B) = 0.42 + 0.48 − 0.16 = 0.74; neither = 1 − 0.74.`], ans: R`0.58, 0.74, 0.26` } },
      { check: { q: R`If P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2, find P(A ∪ B).`, ans: R`0.7.` } },
      { derive: R`Proof of the addition theorem`, steps: [R`Split A ∪ B into two pieces with nothing in common: A, and the part of B outside A, which is \(B - (A \cap B)\). So \(P(A \cup B) = P(A) + P(B - A\cap B)\).`, R`Similarly B is the union of the disjoint pieces \(A \cap B\) and \(B - A\cap B\), so \(P(B - A\cap B) = P(B) - P(A \cap B)\).`, R`Substituting: \(P(A \cup B) = P(A) + P(B) - P(A \cap B)\). In the Venn diagram, adding P(A) and P(B) counts the lens A ∩ B twice, so it is subtracted once.`] },
      R`A related result often needed: the probability that <b>exactly one</b> of A and B occurs is \(P(A) + P(B) - 2P(A \cap B)\), because the lens has to be removed from both circles.`,
      { ex: { q: R`With P(A) = 0.42, P(B) = 0.48 and P(A ∩ B) = 0.16, find the probability that exactly one of A and B occurs.`,
        steps: [R`0.42 + 0.48 − 2 × 0.16.`], ans: R`0.58` } },
      { ex: { q: R`A number is chosen at random from 1 to 100. Find the probability that it is divisible by 2, 3 or 5.`,
        steps: [R`Counts: by 2: 50, by 3: 33, by 5: 20; by 6: 16, by 10: 10, by 15: 6; by 30: 3.`, R`By the three-event formula: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74.`], ans: R`74/100 = 0.74` } }
    ] },

    { h: R`Conditional probability`, t: [3], blocks: [
      R`The probability of A given that B has occurred (P(B) > 0) is \[P(A \mid B) = \frac{P(A \cap B)}{P(B)}.\] B becomes the new (reduced) sample space. Properties: P(S|B) = P(B|B) = 1; P(A′|B) = 1 − P(A|B).`,
      { ex: { q: R`Two dice are thrown. Find the probability that the sum is 8, given that the first die shows 3.`,
        steps: [R`B: first die 3 (6 outcomes). A ∩ B: (3, 5) only.`], ans: R`1/6` } },
      { mistake: R`Confusing P(A|B) with P(B|A). "The probability of a positive test given disease" is not the same as "the probability of disease given a positive test" (Bayes' theorem connects them).` },
      { ex: { q: R`A family has two children. Given that at least one is a boy, find the probability that both are boys.`,
        steps: [R`S = {BB, BG, GB, GG}; the condition removes GG, leaving 3 equally likely cases.`, R`Only BB has both boys.`], ans: R`1/3 (not 1/2: the condition does not say which child is the boy)` } },
      { check: { q: R`If P(A ∩ B) = 0.2 and P(B) = 0.5, find P(A|B).`, ans: R`0.4.` } },
      { fig: D.svg(300, 205, [
          D.rect(15, 15, 270, 160, { color: 'm', w: 1.2, dash: '4 3' }), lab(28, 30, 'S', 'm', 12, { bold: true }),
          D.circle(185, 95, 62, { color: 'o', fill: 'soft', w: 2.2 }), D.circle(115, 95, 62, { color: 'b', w: 1.4, dash: '5 4' }),
          D.path('M150,43.8 A62,62 0 0 1 150,146.2 A62,62 0 0 1 150,43.8 Z', { color: 'g', fill: 'soft', w: 1.6 }),
          lab(150, 96, 'A ∩ B', 'g', 11, { bold: true }), lab(80, 96, 'A only', 'b', 11), lab(62, 42, 'A', 'b', 13, { bold: true }), lab(238, 42, 'B', 'o', 13, { bold: true }), lab(212, 96, 'rest of B', 'o', 10),
          lab(150, 193, 'given B: B is the new sample space, so P(A | B) = P(A ∩ B) / P(B)', 'm', 10)
        ], 'Conditional probability restricts the sample space'), cap: R`Once we know that B has happened, outcomes outside B are impossible. B (orange) becomes the whole sample space, and the only part of A still possible is A ∩ B (green). P(A | B) is the share of B taken up by A ∩ B.` },
      { derive: R`Why P(A | B) = P(A ∩ B)/P(B)`, steps: [R`Take a sample space of N equally likely outcomes. Told that B has occurred, only the n(B) outcomes of B remain possible, and they are still equally likely.`, R`Of these, the ones in which A also happens are the n(A ∩ B) outcomes of A ∩ B. So \(P(A \mid B) = \dfrac{n(A \cap B)}{n(B)}\).`, R`Divide the top and bottom by N: \(P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}\), valid whenever P(B) > 0. This form is taken as the definition in general.`] },
      { ex: { q: R`A class has 25 boys and 15 girls; 10 of the boys and 9 of the girls wear glasses. A student is chosen at random. Find P(girl | wears glasses) and P(wears glasses | girl).`,
        steps: [R`19 students wear glasses, of whom 9 are girls: P(girl | glasses) = 9/19.`, R`Of the 15 girls, 9 wear glasses: P(glasses | girl) = 9/15 = 3/5.`], ans: R`9/19 and 3/5: P(A | B) and P(B | A) are different numbers` } }
    ] },

    { h: R`Multiplication theorem; independent events`, t: [3], blocks: [
      R`\[P(A \cap B) = P(A)\,P(B \mid A) = P(B)\,P(A \mid B).\] A and B are <b>independent</b> if the occurrence of one does not affect the other: P(A|B) = P(A), equivalently \[P(A \cap B) = P(A)\,P(B).\] If A and B are independent, so are A and B′, A′ and B, A′ and B′. (Independent ≠ mutually exclusive: mutually exclusive events with non-zero probabilities are always dependent.)`,
      { ex: { q: R`A and B are independent with P(A) = 0.3 and P(B) = 0.4. Find P(A ∪ B) and P(neither).`,
        steps: [R`P(A ∩ B) = 0.12; P(A ∪ B) = 0.3 + 0.4 − 0.12 = 0.58.`, R`P(neither) = 0.7 × 0.6 = 0.42 (= 1 − 0.58).`], ans: R`0.58; 0.42` } },
      { ex: { q: R`Two cards are drawn without replacement from a pack. Find the probability that both are aces.`,
        steps: [R`(4/52)(3/51) = 12/2652.`], ans: R`1/221` } },
      { ex: { q: R`The probabilities that A and B solve a problem are ½ and ⅓, independently. Find the probability that the problem is solved.`,
        steps: [R`Solved ⟺ at least one solves it. P(neither) = (1 − ½)(1 − ⅓) = ⅓.`], ans: R`1 − ⅓ = 2/3` } },
      { mistake: R`Adding the probabilities of independent events to find "at least one": ½ + ⅓ = 5/6 counts the case where both succeed twice. Use 1 − P(none), or the addition theorem with P(A ∩ B) = P(A)P(B).` },
      { check: { q: R`A coin is tossed and a die is rolled. Find P(head and a 6).`, ans: R`½ × 1/6 = 1/12.` } },
      { derive: R`If A and B are independent, so are A and B′, and A′ and B′`, steps: [R`A is the disjoint union of A ∩ B and A ∩ B′, so \(P(A \cap B') = P(A) - P(A \cap B)\).`, R`Using independence, \(P(A \cap B') = P(A) - P(A)P(B) = P(A)\,[1 - P(B)] = P(A)P(B')\). So A and B′ are independent.`, R`Applying the same argument to the pair (B′, A) shows that B′ and A′ are independent. Hence \(P(A' \cap B') = P(A')P(B')\), which gives the useful formula \(P(A \cup B) = 1 - P(A')P(B')\) for independent events.`] },
      { ex: { q: R`A and B take turns throwing a die, A first. The first to throw a six wins. Find the probability that A wins.`,
        steps: [R`A wins on the 1st, 3rd, 5th, … throw: \(P = \frac16 + \left(\frac56\right)^2\frac16 + \left(\frac56\right)^4\frac16 + \cdots\).`, R`This is a geometric series with first term 1/6 and ratio 25/36: \(P = \dfrac{1/6}{1 - 25/36} = \dfrac{1/6}{11/36}\).`], ans: R`6/11 (so B wins with probability 5/11)` } },
      { ex: { q: R`Three shooters hit a target independently with probabilities 1/2, 1/3 and 1/4. Find the probability that (a) the target is hit (b) exactly one of them hits it.`,
        steps: [R`(a) All miss: (1/2)(2/3)(3/4) = 1/4. So P(hit) = 1 − 1/4.`, R`(b) Only the first: (1/2)(2/3)(3/4) = 6/24; only the second: (1/2)(1/3)(3/4) = 3/24; only the third: (1/2)(2/3)(1/4) = 2/24.`], ans: R`(a) 3/4 (b) 11/24` } }
    ] },

    { h: R`Theorem of total probability`, t: [4], blocks: [
      R`If \(E_1, E_2, \dots, E_n\) partition the sample space (mutually exclusive and exhaustive, each with P > 0), then for any event A: \[P(A) = \sum_{i=1}^{n} P(E_i)\,P(A \mid E_i).\] A probability tree makes this easy: multiply along each branch and add the branches ending in A.`,
      { fig: figTree, cap: R`Choose a bag at random, then draw a ball: P(red) = 3/10 + 1/6 = 7/15.` },
      { ex: { q: R`Bag I has 3 red and 2 black balls; bag II has 2 red and 4 black. A bag is chosen at random and a ball drawn. Find P(red).`,
        steps: [R`P(R) = ½ × 3/5 + ½ × 2/6 = 3/10 + 1/6.`], ans: R`7/15` } },
      { check: { q: R`What two conditions must the events Eᵢ satisfy?`, ans: R`They must be mutually exclusive and exhaustive.` } },
      { derive: R`Proof of the theorem of total probability`, steps: [R`Since the \(E_i\) are mutually exclusive and exhaustive, A splits into the disjoint pieces \(A \cap E_1, A \cap E_2, \dots, A \cap E_n\).`, R`By the addition theorem for disjoint events, \(P(A) = \sum P(A \cap E_i)\).`, R`By the multiplication theorem, \(P(A \cap E_i) = P(E_i)\,P(A \mid E_i)\). Substituting gives \(P(A) = \sum P(E_i)\,P(A \mid E_i)\): exactly the "multiply along the branches, add the branches" rule of the tree.`] },
      { ex: { q: R`A bag has 5 white and 3 black balls. One ball is drawn and set aside without being looked at. Find the probability that a second ball drawn is white.`,
        steps: [R`Partition by the first ball. First white (5/8): then 4 white of 7 remain. First black (3/8): then 5 white of 7.`, R`P(second white) = (5/8)(4/7) + (3/8)(5/7) = 20/56 + 15/56 = 35/56.`], ans: R`5/8, the same as for the first draw: a ball removed unseen gives no information` } }
    ] },

    { h: R`Bayes' theorem`, t: [4], blocks: [
      R`Bayes' theorem "reverses" the conditioning: given that A has occurred, the probability that it came from \(E_i\) is \[P(E_i \mid A) = \frac{P(E_i)\,P(A \mid E_i)}{\sum_j P(E_j)\,P(A \mid E_j)}.\] P(Eᵢ) are the <b>prior</b> probabilities and P(Eᵢ|A) the <b>posterior</b> probabilities.`,
      { ex: { q: R`In the two-bag example, a red ball is drawn. What is the probability it came from bag I?`,
        steps: [R`P(I | R) = (3/10)/(7/15) = 45/70.`], ans: R`9/14` } },
      { ex: { q: R`A test detects a disease in 99% of patients who have it, but also gives a positive result for 2% of healthy people. If 1% of the population has the disease, what is the probability that a person who tests positive has it?`,
        steps: [R`P(+) = 0.01 × 0.99 + 0.99 × 0.02 = 0.0099 + 0.0198 = 0.0297.`, R`P(D | +) = 0.0099/0.0297.`], ans: R`1/3 ≈ 33%` } },
      { ex: { q: R`Machines A, B and C make 50%, 30% and 20% of a factory's bolts, with 3%, 4% and 5% defective respectively. A bolt chosen at random is defective. Find the probability that it was made by A.`,
        steps: [R`P(D) = 0.5(0.03) + 0.3(0.04) + 0.2(0.05) = 0.015 + 0.012 + 0.010 = 0.037.`, R`P(A | D) = 0.015/0.037.`], ans: R`15/37 ≈ 0.41` } },
      R`Bayes' theorem is a rule for updating beliefs with evidence. Before the test, machine A makes half the bolts (prior 0.5); knowing that the bolt is defective, the chance falls a little to 0.41, because A has the lowest defect rate. The disease example shows the same idea more dramatically: a rare condition stays fairly unlikely even after a positive test.`,
      { check: { q: R`What does the denominator of Bayes' formula represent?`, ans: R`The total probability P(A).` } },
      { derive: R`Proof of Bayes' theorem`, steps: [R`Write P(Eᵢ ∩ A) in two ways using the multiplication theorem: \(P(E_i)\,P(A \mid E_i) = P(A)\,P(E_i \mid A)\).`, R`Solve for the reversed conditional: \(P(E_i \mid A) = \dfrac{P(E_i)\,P(A \mid E_i)}{P(A)}\).`, R`Replace P(A) by the theorem of total probability, \(\sum_j P(E_j)\,P(A \mid E_j)\), to get Bayes' formula. In tree language: the branch through Eᵢ to A, divided by the total of all branches that end in A.`] },
      { ex: { q: R`A speaks the truth 3 times out of 4. A die is thrown and A reports that it shows a six. Find the probability that it really is a six.`,
        steps: [R`E₁: a six is thrown (1/6); E₂: not a six (5/6). The event: A reports a six.`, R`P(report | six) = 3/4 (A tells the truth). P(report | not six) = 1/4 (A lies; take the lie to be "six").`, R`\(P(E_1 \mid \text{report}) = \dfrac{\frac16 \cdot \frac34}{\frac16 \cdot \frac34 + \frac56 \cdot \frac14} = \dfrac{3/24}{8/24}\).`], ans: R`3/8` } },
      R`The disease-test example shows the most important lesson of Bayes' theorem: a posterior probability depends heavily on the prior. When the condition is rare, even an accurate test produces more false positives (from the large healthy group) than true positives (from the small ill group). Forgetting the prior, the "base rate", is a very common error in reasoning about evidence.`
    ] },

    { h: R`Random variable and its probability distribution`, t: [5], blocks: [
      R`A <b>random variable</b> X is a real-valued function on the sample space (e.g. the number of heads in 3 tosses). Its <b>probability distribution</b> lists the values xᵢ with probabilities pᵢ, where each pᵢ ≥ 0 and Σpᵢ = 1.`,
      { fig: figRV, cap: R`X = number of heads in three tosses: P(X = 0, 1, 2, 3) = 1/8, 3/8, 3/8, 1/8.` },
      { ex: { q: R`Find the probability distribution of X, the number of heads in 3 tosses of a fair coin.`,
        steps: [R`8 equally likely outcomes; heads counts 0, 1, 2, 3 occur 1, 3, 3, 1 times.`], ans: R`1/8, 3/8, 3/8, 1/8` } },
      { ex: { q: R`Two cards are drawn without replacement from a pack. Find the probability distribution of X, the number of aces drawn.`,
        steps: [R`P(0) = (48/52)(47/51) = 188/221.`, R`P(1) = 2 × (4/52)(48/51) = 32/221; P(2) = (4/52)(3/51) = 1/221.`], ans: R`X: 0, 1, 2 with P = 188/221, 32/221, 1/221 (total 1 ✓)` } },
      { check: { q: R`If P(X = 0) = k, P(X = 1) = 2k, P(X = 2) = 3k, find k.`, ans: R`6k = 1 ⟹ k = 1/6.` } },
      R`Formally, a random variable is a function that assigns a real number to each outcome of the sample space. "The number of heads" assigns 2 to HHT and 0 to TTT. Its probability distribution lists each possible value with its probability, and must satisfy two conditions: every \(p_i \ge 0\), and \(\sum p_i = 1\).`,
      { ex: { q: R`A random variable X takes the values 1, 2, 3, 4 with P(X = x) = kx. Find k and P(X ≥ 3).`,
        steps: [R`k(1 + 2 + 3 + 4) = 1, so k = 1/10.`, R`P(X ≥ 3) = 3k + 4k = 7k.`], ans: R`k = 0.1; P(X ≥ 3) = 0.7` } },
      { ex: { q: R`Two dice are thrown and X is the larger of the two numbers. Find the probability distribution of X.`,
        steps: [R`The larger number is at most k when both dice show at most k: k² of the 36 outcomes.`, R`So P(X = k) = (k² − (k − 1)²)/36 = (2k − 1)/36 for k = 1, …, 6.`], ans: R`1/36, 3/36, 5/36, 7/36, 9/36, 11/36 (they add to 36/36 = 1)` } }
    ] },

    { h: R`Mean and variance of a random variable`, t: [5], blocks: [
      R`The <b>mean (expectation)</b> and <b>variance</b> of X are \[E(X) = \mu = \sum x_ip_i, \qquad \text{Var}(X) = \sum x_i^2p_i - \mu^2 = E(X^2) - [E(X)]^2.\]`,
      { ex: { q: R`Find the mean and variance of the number of heads in 3 tosses.`,
        steps: [R`E(X) = 0 + 3/8 + 6/8 + 3/8 = 12/8 = 1.5.`, R`E(X²) = 0 + 3/8 + 12/8 + 9/8 = 3; Var = 3 − 2.25 = 0.75.`], ans: R`mean 1.5, variance 0.75` } },
      { adv: R`<b>Binomial distribution:</b> for n independent trials each with success probability p, \(P(X = r) = {}^nC_r\,p^rq^{n-r}\) (q = 1 − p), with mean np and variance npq. For example, the probability of exactly 5 heads in 10 tosses is \({}^{10}C_5/2^{10} = 252/1024 \approx 0.246\).` },
      { ex: { q: R`Find the mean number of aces in the two-card draw above, and the variance of the number shown by a fair die.`,
        steps: [R`E(X) = 0 + 32/221 + 2/221 = 34/221 = 2/13.`, R`Die: E(X) = 3.5, E(X²) = (1 + 4 + … + 36)/6 = 91/6, so Var = 91/6 − 12.25.`], ans: R`2/13; 35/12 ≈ 2.92` } },
      R`The mean of a random variable is the long-run average: roll a die thousands of times and the average score settles near 3.5, even though no single roll can show 3.5. The variance measures how far the results typically stray from that average.`,
      { check: { q: R`A fair die is rolled. Find E(X).`, ans: R`(1 + 2 + … + 6)/6 = 3.5.` } },
      { derive: R`Var(X) = E(X²) − [E(X)]²`, steps: [R`By definition \(\text{Var}(X) = \sum (x_i - \mu)^2 p_i\).`, R`Expand: \(\sum x_i^2p_i - 2\mu\sum x_ip_i + \mu^2\sum p_i\).`, R`Use \(\sum x_ip_i = \mu\) and \(\sum p_i = 1\): \(\text{Var}(X) = E(X^2) - 2\mu^2 + \mu^2 = E(X^2) - \mu^2\).`] },
      { derive: R`The binomial probabilities`, steps: [R`In n independent trials with success probability p (and q = 1 − p), any one particular sequence with r successes and n − r failures, such as SS…SFF…F, has probability \(p^r q^{n-r}\) by the multiplication theorem.`, R`The number of such sequences is the number of ways to choose which r of the n trials are successes: \({}^nC_r\). Different sequences are mutually exclusive.`, R`So \(P(X = r) = {}^nC_r\,p^r q^{n-r}\), r = 0, 1, …, n. These are the terms of \((q + p)^n\), which add to \(1^n = 1\): hence the name "binomial".`] },
      { derive: R`Mean np and variance npq`, steps: [R`Use \(r\,{}^nC_r = n\,{}^{n-1}C_{r-1}\): \(E(X) = \sum_r r\,{}^nC_r p^rq^{n-r} = np\sum_r {}^{n-1}C_{r-1}p^{r-1}q^{n-r} = np(q + p)^{n-1} = np\).`, R`Similarly \(r(r-1)\,{}^nC_r = n(n-1)\,{}^{n-2}C_{r-2}\) gives \(E[X(X-1)] = n(n-1)p^2\).`, R`So \(E(X^2) = n(n-1)p^2 + np\) and \(\text{Var}(X) = n(n-1)p^2 + np - n^2p^2 = np - np^2 = npq\).`] },
      { fig: D.plot({ w: 320, h: 210, x: [-0.8, 5.8], y: [0, 0.4], noOrigin: true, xlabel: 'r', ylabel: 'P(X = r)', mathLabels: false,
          xticks: [0, 1, 2, 3, 4, 5].map(function (v) { return [v, String(v)]; }), yticks: [[0.1, '0.1'], [0.2, '0.2'], [0.3, '0.3']],
          extra: function (X, Y) {
            var P = [0.07776, 0.2592, 0.3456, 0.2304, 0.0768, 0.01024], o = [];
            P.forEach(function (p, r) { o.push(D.rect(X(r - 0.25), Y(p), X(0.5) - X(0), Y(0) - Y(p), { color: r === 2 ? 'o' : 'b', fill: 'soft', w: 1.4 })); });
            o.push(D.text(X(2), Y(0.3456) - 8, '0.346', { size: 10, math: false, color: 'o' }), D.text(X(4.3), Y(0.33), 'n = 5, p = 0.4', { size: 11, math: false, color: 'm' }), D.text(X(4.3), Y(0.29), 'mean np = 2', { size: 11, math: false, color: 'm' }));
            return o;
          }, label: 'Binomial distribution with n = 5 and p = 0.4' }), cap: R`The binomial distribution for n = 5, p = 0.4. The most likely number of successes is 2, which here equals the mean np = 2; the variance is npq = 5 × 0.4 × 0.6 = 1.2. With p < 1/2 the bars lean to the left.` },
      { ex: { q: R`The mean and variance of a binomial distribution are 4 and 3. Find n and p.`,
        steps: [R`np = 4 and npq = 3, so q = 3/4 and p = 1/4.`, R`n = 4/p.`], ans: R`n = 16, p = 1/4` } },
      { ex: { q: R`A fair coin is tossed 5 times. Find the probability of (a) exactly 2 heads (b) at least 4 heads.`,
        steps: [R`(a) \({}^5C_2/2^5 = 10/32\).`, R`(b) \(({}^5C_4 + {}^5C_5)/2^5 = 6/32\).`], ans: R`(a) 5/16 (b) 3/16` } }
    ] }
  ],
  summary: [
    R`Mean Σx/n (Σfx/N); median middle value / l + (N/2 − C)h/f; mode l + (f₁ − f₀)h/(2f₁ − f₀ − f₂).`,
    R`Range; mean deviation Σ|x − a|/n (least about the median); σ² = Σx²/n − x̄²; CV = σ/x̄ × 100.`,
    R`P(A) = n(A)/n(S); P(A′) = 1 − P(A); P(A ∪ B) = P(A) + P(B) − P(A ∩ B).`,
    R`P(A|B) = P(A ∩ B)/P(B); P(A ∩ B) = P(A)P(B|A); independent ⟺ P(A ∩ B) = P(A)P(B).`,
    R`Total probability P(A) = Σ P(Eᵢ)P(A|Eᵢ); Bayes P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ)/ΣP(Eⱼ)P(A|Eⱼ).`,
    R`Random variable: Σpᵢ = 1; E(X) = Σxᵢpᵢ; Var(X) = E(X²) − [E(X)]²; binomial mean np, variance npq.`,
    R`Correcting a wrong observation: fix Σx and Σx² = n(σ² + x̄²), then recompute; 'at least one' = 1 − P(none).`
  ],
  refs: [
    { t: R`OpenStax Introductory Statistics, §2.5 Measures of the Center of the Data`, url: 'https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data' },
    { t: R`OpenStax Introductory Statistics, §2.7 Measures of the Spread of the Data`, url: 'https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data' },
    { t: R`OpenStax Introductory Statistics, §3.2 Independent and Mutually Exclusive Events`, url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events' },
    { t: R`Wikipedia: Bayes' theorem`, url: 'https://en.wikipedia.org/wiki/Bayes%27_theorem' },
    { t: R`Wikipedia: Law of total probability`, url: 'https://en.wikipedia.org/wiki/Law_of_total_probability' }
  ]
});
})();
