// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('maths', 'binomial-theorem', [
  { x: 'M', y: 2024, s: '27 Jan Shift 2', k: 'jaoe38c1lscoeie7', t: 0, type: 'num',
    q: R`The coefficient of \(x^{2012}\) in the expansion of \((1-x)^{2008}\left(1+x+x^2\right)^{2007}\) is equal to _________.`,
    answer: 0, tol: 0, unit: '',
    solution: R`\((1-x)(1-x)^{2007}(1+x+x^2)^{2007}=(1-x)(1-x^3)^{2007}\).<br>The powers of \(x\) here are \(3k\) or \(3k+1\). \(2012=3(670)+2\) is neither, so the coefficient is 0.` },
  { x: 'M', y: 2024, s: '9 Apr Shift 2', k: 'luxwdx5b', t: 0, type: 'mcq',
    q: R`The sum of the coefficient of \(x^{2 / 3}\) and \(x^{-2 / 5}\) in the binomial expansion of \(\left(x^{2 / 3}+\frac{1}{2} x^{-2 / 5}\right)^9\) is`,
    options: [R`19/4`, R`69/16`, R`63/16`, R`21/4`], correct: 3,
    solution: R`\(T_{k+1}=\binom9k\dfrac1{2^k}x^{6-16k/15}\). Power \(\dfrac23\): \(k=5\), coefficient \(\dfrac{126}{32}=\dfrac{63}{16}\). Power \(-\dfrac25\): \(k=6\), coefficient \(\dfrac{84}{64}=\dfrac{21}{16}\).<br>Sum \(=\dfrac{84}{16}=\dfrac{21}4\).` },
  { y: 2023, p: 1, n: 13, t: 1, type: 'num',
    q: R`Let \(a\) and \(b\) be two nonzero real numbers. If the coefficient of \(x^{5}\) in the expansion of \(\left(a x^{2}+\frac{70}{27 b x}\right)^{4}\) is equal to the coefficient of \(x^{-5}\) in the expansion of \(\left(a x-\frac{1}{b x^{2}}\right)^{7}\), then the value of \(2 b\) is`,
    answer: 3, tol: 0, unit: '',
    solution: R`First expansion: powers \(x^{8-3r}\), so \(r=1\): coefficient \(4a^3\cdot\frac{70}{27b}\).<br>Second expansion: powers \(x^{7-3r}\), so \(r=4\): coefficient \(\binom74\frac{a^3}{b^4}=\frac{35a^3}{b^4}\).<br>Equal: \(b^3=\frac{27}8\), so \(b=\frac32\) and \(2b=3\).` },
  { y: 2016, p: 1, n: 51, t: 1, type: 'num',
    q: R`Let \(m\) be the smallest positive integer such that the coefficient of \(x^{2}\) in the expansion of \((1+x)^{2}+(1+x)^{3}+\cdots+(1+x)^{49}+(1+m x)^{50}\) is \((3 n+1){ }^{51} C_{3}\) for some positive integer \(n\). Then what is the value of \(n\)?`,
    answer: 5, tol: 0, unit: '',
    solution: R`The coefficient is \(\binom22+\binom32+\dots+\binom{49}2+m^2\binom{50}2=\binom{50}3+m^2\binom{50}2\).<br>Set it equal to \((3n+1)\binom{51}3\) and divide by \(\binom{50}2\): \(16+m^2=17(3n+1)\), so \(m^2=51n+1\).<br>\(n=1,2,3,4\) give 52, 103, 154, 205. \(n=5\) gives \(256=16^2\). So \(n=5\).` },
  { y: 2020, p: 2, n: 48, t: 2, type: 'multi',
    q: R`For nonnegative integers \(s\) and \(r\), let\[\left(\begin{array}{ll} s \\ r \end{array}\right)= \begin{cases}\frac{s !}{r !(s-r) !} &amp; \text { if } r \leq s \\ 0 &amp; \text { if } r&gt;s .\end{cases}\]For positive integers \(m\) and \(n\), let\[g(m, n)=\sum_{p=0}^{m+n} \frac{f(m, n, p)}{\left(\begin{array}{c} n+p \\ p \end{array}\right)}\]where for any nonnegative integer \(p\),\[f(m, n, p)=\sum_{i=0}^{p}\left(\begin{array}{c} m \\ i \end{array}\right)\left(\begin{array}{c} n+i \\ p \end{array}\right)\left(\begin{array}{c} p+n \\ p-i \end{array}\right) .\]Then which of the following statements is/are TRUE?`,
    options: [R`\(g(m, n)=g(n, m)\) for all positive integers \(m, n\)`, R`\(g(m, n+1)=g(m+1, n)\) for all positive integers \(m, n\)`, R`\(g(2 m, 2 n)=2 g(m, n)\) for all positive integers \(m, n\)`, R`\(g(2 m, 2 n)=(g(m, n))^{2}\) for all positive integers \(m, n\)`], correct: [0, 1, 3],
    solution: R`\(\binom{n+i}p\binom{p+n}{p-i}=\binom{n+p}p\binom n{p-i}\). (Write out the factorials: \((n+i)!\) cancels.)<br>So \(\frac{f(m,n,p)}{\binom{n+p}p}=\sum_i\binom mi\binom n{p-i}=\binom{m+n}p\), and \(g(m,n)=\sum_p\binom{m+n}p=2^{m+n}\).<br>A and B depend only on \(m+n\): true. \(g(2m,2n)=2^{2(m+n)}=(g(m,n))^2\): D true, C false.` },
  { y: 2019, p: 2, n: 45, t: 2, type: 'num',
    q: R`Suppose\[\operatorname{det}\left[\begin{array}{cc} \sum_{k=0}^{n} k &amp; \sum_{k=0}^{n}{ }^{n} C_{k} k^{2} \\ \sum_{k=0}^{n}{ }^{n} C_{k} k &amp; \sum_{k=0}^{n}{ }^{n} C_{k} 3^{k} \end{array}\right]=0\]holds for some positive integer \(n\). Then what does \(\sum_{k=0}^{n} \frac{{ }^{n} C_{k}}{k+1}\) equal?`,
    answer: 6.2, tol: 0.01, unit: '',
    solution: R`The entries are \(\frac{n(n+1)}2\), \(n(n+1)2^{n-2}\), \(n2^{n-1}\) and \(4^n\).<br>\(\frac{n(n+1)}24^n=n^2(n+1)2^{2n-3}\) gives \(n=4\).<br>\(\sum_{k=0}^4\frac{\binom4k}{k+1}=\frac{2^5-1}5=6.2\).` },
  { y: 2018, p: 2, n: 50, t: 2, type: 'num',
    q: R`Let\[X=\left({ }^{10} C_{1}\right)^{2}+2\left({ }^{10} C_{2}\right)^{2}+3\left({ }^{10} C_{3}\right)^{2}+\cdots+10\left({ }^{10} C_{10}\right)^{2}\]where \({ }^{10} C_{r}, r \in\{1,2, \cdots, 10\}\) denote binomial coefficients. Then, what is the value of \(\frac{1}{1430} X\)?`,
    answer: 646, tol: 0.5, unit: '',
    solution: R`\(r\binom{10}r=10\binom9{r-1}\), so \(X=10\sum\binom9{r-1}\binom{10}{10-r}=10\binom{19}9=923780\).<br>\(\frac{923780}{1430}=646\).` }
]);
})(String.raw);
