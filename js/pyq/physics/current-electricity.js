// Previous-year questions. Format is described in README.md ("PYQs"). Question text: official papers; solutions written for this site.
(function (R) {
JEE.pyq('physics', 'current-electricity', [
  { y: 2016, p: 1, n: 8, t: 4, type: 'multi',
    q: R`An incandescent bulb has a thin filament of tungsten that is heated to high temperature by passing an electric current. The hot filament emits black-body radiation. The filament is observed to break up at random locations after a sufficiently long time of operation due to non-uniform evaporation of tungsten from the filament. If the bulb is powered at constant voltage, which of the following statement(s) is(are) true?`,
    options: [R`The temperature distribution over the filament is uniform`, R`The resistance over small sections of the filament decreases with time`, R`The filament emits more light at higher band of frequencies before it breaks up`, R`The filament consumes less electrical power towards the end of the life of the bulb`], correct: [2, 3],
    solution: R`Evaporation is uneven, so some sections become thinner. They have more resistance and get hotter, so the temperature is not uniform (A false) and the resistance of sections rises with time (B false).<br>The hottest section emits more light at higher frequencies just before it breaks (C true).<br>At constant voltage \(P=V^2/R\), and \(R\) has increased, so the bulb uses less power near the end (D true).` }
]);
})(String.raw);
