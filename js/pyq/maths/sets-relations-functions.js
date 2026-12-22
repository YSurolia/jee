// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('maths', 'sets-relations-functions', [
  { y: 2022, p: 1, n: 3, t: 1, type: 'num',
    q: R`In a study about a pandemic, data of 900 persons was collected. It was found that<br>190 persons had symptom of fever,<br>220 persons had symptom of cough,<br>220 persons had symptom of breathing problem,<br>330 persons had symptom of fever or cough or both,<br>350 persons had symptom of cough or breathing problem or both,<br>340 persons had symptom of fever or breathing problem or both,<br>30 persons had all three symptoms (fever, cough and breathing problem).<br>If a person is chosen randomly from these 900 persons, then what the probability that the person has at most one symptom?`,
    answer: 0.8, tol: 0.01, unit: '',
    solution: R`\(n(F\cap C)=190+220-330=80\), \(n(C\cap B)=220+220-350=90\), \(n(F\cap B)=190+220-340=70\), and all three: 30.<br>At least two symptoms: \(80+90+70-2(30)=180\). At most one: \(900-180=720\). Probability 0.8.` },
  { y: 2023, p: 1, n: 1, t: 4, type: 'multi',
    q: R`Let \(S=(0,1) \cup(1,2) \cup(3,4)\) and \(T=\{0,1,2,3\}\). Then which of the following statements is(are) true?`,
    options: [R`There are infinitely many functions from \(S\) to \(T\)`, R`There are infinitely many strictly increasing functions from \(S\) to \(T\)`, R`The number of continuous functions from \(S\) to \(T\) is at most 120`, R`Every continuous function from \(S\) to \(T\) is differentiable`], correct: [0, 2, 3],
    solution: R`(A) \(S\) is infinite and \(T\) has 4 elements: infinitely many functions, true.<br>(B) A strictly increasing function on an infinite set needs infinitely many values: there is none, false.<br>(C) A continuous function with values in \(T\) is constant on each of the three intervals: \(4^3=64\le120\), true.<br>(D) Such a function has derivative 0 everywhere: true.` },
  { y: 2020, p: 1, n: 38, t: 4, type: 'mcq',
    q: R`If the function \(f: \mathbb{R} \rightarrow \mathbb{R}\) is defined by \(f(x)=|x|(x-\sin x)\), then which of the following statements is TRUE?`,
    options: [R`\(f\) is one-one, but NOT onto`, R`\(f\) is onto, but NOT one-one`, R`\(f\) is BOTH one-one and onto`, R`\(f\) is NEITHER one-one NOR onto`], correct: 2,
    solution: R`\(f\) is odd. For \(x\gt0\), \(f=x(x-\sin x)\) is a product of two increasing positive functions and tends to \(\infty\).<br>So \(f\) is strictly increasing on \(\mathbb R\) and covers every real value: one-one and onto.` },
  { y: 2018, p: 2, n: 45, t: 4, type: 'num',
    q: R`Let \(X\) be a set with exactly 5 elements and \(Y\) be a set with exactly 7 elements. If \(\alpha\) is the number of one-one functions from \(X\) to \(Y\) and \(\beta\) is the number of onto functions from \(Y\) to \(X\), then what is the value of \(\frac{1}{5 !}(\beta-\alpha)\)?`,
    answer: 119, tol: 0.5, unit: '',
    solution: R`\(\alpha={}^7P_5=2520\), so \(\frac{\alpha}{5!}=21\).<br>For onto functions, split 7 elements into 5 non-empty groups: sizes 3,1,1,1,1 give \(\binom73=35\), sizes 2,2,1,1,1 give \(\frac12\binom72\binom52=105\). So \(\frac{\beta}{5!}=140\).<br>\(140-21=119\).` },
  { y: 2020, p: 2, n: 41, t: 5, type: 'num',
    q: R`Let the functions \(f:(-1,1) \rightarrow \mathbb{R}\) and \(g:(-1,1) \rightarrow(-1,1)\) be defined by\[f(x)=|2 x-1|+|2 x+1| \text { and } g(x)=x-[x] .\]where \([x]\) denotes the greatest integer less than or equal to \(x\). Let \(f \circ g:(-1,1) \rightarrow \mathbb{R}\) be the composite function defined by \((f \circ g)(x)=f(g(x))\). Suppose \(c\) is the number of points in the interval \((-1,1)\) at which \(f \circ g\) is NOT continuous, and suppose \(d\) is the number of points in the interval \((-1,1)\) at which \(f \circ g\) is NOT differentiable. Then what is the value of \(c+d\)?`,
    answer: 4, tol: 0, unit: '',
    solution: R`\(g(x)=x+1\) on \((-1,0)\) and \(g(x)=x\) on \([0,1)\). For \(0\le y\lt1\), \(f(y)=2\) if \(y\lt\frac12\) and \(4y\) if \(y\ge\frac12\).<br>So \(f(g(x))\) is 2 on \(\left(-1,-\frac12\right)\), \(4x+4\) on \(\left[-\frac12,0\right)\), 2 on \(\left[0,\frac12\right)\) and \(4x\) on \(\left[\frac12,1\right)\).<br>It jumps from 4 to 2 at 0: \(c=1\). It is not differentiable at \(-\frac12,0,\frac12\): \(d=3\). \(c+d=4\).` },
  { y: 2016, p: 1, n: 47, t: 6, type: 'multi',
    q: R`Let \(f: \mathbb{R} \rightarrow \mathbb{R}, \quad g: \mathbb{R} \rightarrow \mathbb{R}\) and \(h: \mathbb{R} \rightarrow \mathbb{R}\) be differentiable functions such that \(f(x)=x^{3}+3 x+2, g(f(x))=x\) and \(h(g(g(x)))=x\) for all \(x \in \mathbb{R}\). Then`,
    options: [R`\(\quad g^{\prime}(2)=\frac{1}{15}\)`, R`\(h^{\prime}(1)=666\)`, R`\(h(0)=16\)`, R`\(h(g(3))=36\)`], correct: [1, 2],
    solution: R`\(g=f^{-1}\). \(f(0)=2\) and \(f'(0)=3\), so \(g'(2)=\frac13\) (A false).<br>Put \(x=f(f(t))\) in \(h(g(g(x)))=x\): \(h(t)=f(f(t))\).<br>(B) \(h'(1)=f'(f(1))f'(1)=f'(6)\cdot6=111\times6=666\): true. (C) \(h(0)=f(2)=16\): true.<br>(D) \(h(g(3))=f(f(g(3)))=f(3)=38\): false.` },
  { y: 2021, p: 1, n: 48, t: 7, type: 'multi',
    q: R`Let \(f: \mathbb{R} \rightarrow \mathbb{R}\) be defined by\[f(x)=\frac{x^{2}-3 x-6}{x^{2}+2 x+4}\]Then which of the following statements is (are) TRUE ?`,
    options: [R`\(f\) is decreasing in the interval \((-2,-1)\)`, R`\(f\) is increasing in the interval \((1,2)\)`, R`\(f\) is onto`, R`Range of \(f\) is \(\left[-\frac{3}{2}, 2\right]\)`], correct: [0, 1],
    solution: R`\(f'(x)=\frac{5x(x+4)}{(x^2+2x+4)^2}\): negative on \((-4,0)\), positive outside. So A and B are true.<br>\(f(-4)=\frac{11}6\) is the maximum, \(f(0)=-\frac32\) is the minimum, and \(f\to1\) at both ends. The range is \(\left[-\frac32,\frac{11}6\right]\) (C, D false).` }
]);
})(String.raw);
