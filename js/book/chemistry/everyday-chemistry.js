// Book chapter: Chemistry in Everyday Life. Full theory with structures and diagrams (rendered on the Theory tab).
(function () {
var R = String.raw, D = JEE.D;

// ---------- helpers ----------
function lab(x, y, t, c, size, o) { o = o || {}; return D.text(x, y, t, { size: size || 10, math: false, color: c || 'k', anchor: o.anchor, bold: o.bold }); }

// ---------- figures ----------
var figLock = D.svg(460, 140, [
  D.path('M40,40 L150,40 L150,70 L120,70 L110,85 L100,70 L80,70 L80,90 L40,90 Z', { color: 'b', fill: 'soft', w: 1.8 }), lab(95, 108, 'enzyme with active site', 'b', 10),
  D.path('M110,20 L110,35 L100,35 L110,50 L120,35 L120,20 Z', { color: 'g', fill: 'soft', w: 1.6 }), lab(160, 22, 'substrate fits the site', 'g', 10, { anchor: 'start' }),
  D.path('M280,40 L390,40 L390,70 L360,70 L350,85 L340,70 L320,70 L320,90 L280,90 Z', { color: 'b', fill: 'soft', w: 1.8 }),
  D.path('M340,52 L340,64 L350,82 L360,64 L360,52 Z', { color: 'r', fill: 'soft', w: 1.6 }), lab(335, 108, 'competitive inhibitor (drug) blocks the site', 'r', 10),
  lab(350, 125, '→ substrate cannot bind', 'm', 9)
], 'Enzyme inhibition by a drug');

var tails = [], heads = [];
for (var k = 0; k < 14; k++) { var a = k * 2 * Math.PI / 14, cx = 150, cy = 90, r1 = 62, r2 = 22; tails.push(D.line(cx + r2 * Math.cos(a), cy + r2 * Math.sin(a), cx + (r1 - 8) * Math.cos(a), cy + (r1 - 8) * Math.sin(a), { color: 'o', w: 2 })); heads.push(D.circle(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), 7, { color: 'b', fill: 'soft', w: 1.4 })); heads.push(lab(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a) + 1, '−', 'b', 10, { bold: true })); }
var figMicelle = D.svg(440, 180, tails.concat(heads).concat([
  D.ellipse(150, 90, 18, 14, { color: 'k', fill: 'soft', w: 1.4 }), lab(150, 91, 'grease', 'k', 8),
  lab(300, 50, 'polar –COO⁻ heads face the water', 'b', 10, { anchor: 'start' }), lab(300, 80, 'hydrocarbon tails dissolve', 'o', 10, { anchor: 'start' }), lab(300, 94, 'the oily dirt in the centre', 'o', 10, { anchor: 'start' }),
  lab(300, 126, 'Na⁺ ions in the water around;', 'm', 9, { anchor: 'start' }), lab(300, 140, 'micelles repel each other and', 'm', 9, { anchor: 'start' }), lab(300, 154, 'are rinsed away', 'm', 9, { anchor: 'start' })
]), 'Soap micelle trapping grease');

// ---------- chapter text ----------
JEE.book('chemistry', 'everyday-chemistry', {
  intro: [
    R`Chemistry touches daily life in medicines, food and cleaning. This chapter looks at how drugs act on their targets in the body, the main classes of drugs (antacids, antihistamines, tranquilizers, analgesics, antimicrobials, antifertility drugs), chemicals added to food (sweeteners, preservatives), and soaps and detergents, including how they remove dirt. Each section ends with worked questions of the kind JEE asks: classify, explain why, and simple calculations.`
  ],
  sections: [
    { h: R`Drugs and their classification`, t: [0], blocks: [
      R`<b>Drugs</b> are low-molecular-mass chemicals (about 100–500 u) that interact with macromolecular targets in the body and produce a biological response. A drug that is useful in treatment is a <b>medicine</b>; chemotherapy is the use of chemicals for treatment. Most drugs are harmful in doses higher than recommended.`,
      { table: { head: [R`Basis`, R`Description`, R`Example`], rows: [
        [R`Pharmacological effect`, R`what the drug does; useful to doctors`, R`analgesics (pain relief), antiseptics (kill microbes)`],
        [R`Drug action`, R`action on a particular biochemical process`, R`antihistamines inhibit histamine`],
        [R`Chemical structure`, R`common structural features, often similar action`, R`sulphonamides`],
        [R`Molecular targets`, R`the biomolecule the drug interacts with; most useful to medicinal chemists`, R`enzyme inhibitors, receptor blockers`]] } },
      R`One drug can be described in all four ways. Aspirin is an <b>analgesic</b> and antipyretic (pharmacological effect); it works by blocking prostaglandin synthesis (drug action); it is an acetylated salicylic acid (chemical structure); and its molecular target is the enzyme cyclo-oxygenase. Doctors care most about the first, chemists designing new drugs about the last.`,
      { ex: { q: R`Why should medicines not be taken without a doctor's advice?`,
        steps: [R`Most drugs bind to more than one target, so they have side effects, and the safe dose depends on the patient's weight, age and other medicines being taken.`, R`Above the recommended dose almost every drug becomes harmful, and some (narcotics, tranquilizers) are habit-forming.`], ans: R`Wrong drug, wrong dose or a harmful combination can damage health; a doctor matches the drug and dose to the patient` } },
      { check: { q: R`Which classification of drugs is most useful to medicinal chemists?`, ans: R`Classification by molecular targets.` } },
      R`Chemists classify drugs in four ways, each useful for a different purpose. A doctor thinks in terms of <b>pharmacological effect</b> (an analgesic relieves pain, an antiseptic kills microbes). A pharmacologist studying how a drug works groups it by <b>action on a drug target</b> (all antihistamines block the same receptor). A synthetic chemist groups drugs by <b>chemical structure</b> (sulfonamides share the –SO₂NH– unit), and a biochemist by <b>molecular target</b> (enzyme inhibitors versus receptor blockers). One drug can therefore appear in several classes at once.`,
      { ex: { q: R`Classify aspirin in two different ways.`,
        steps: [R`By pharmacological effect: it is an analgesic (relieves pain) and antipyretic (lowers fever), and it also prevents blood clotting.`, R`By chemical structure: it is an ester of salicylic acid (acetylsalicylic acid). By target: it inhibits the enzyme cyclooxygenase, which makes prostaglandins.`],
        ans: R`analgesic/antipyretic by effect; a salicylate ester by structure; an enzyme inhibitor by target` } }
    ] },

    { h: R`Enzymes as drug targets`, t: [0], blocks: [
      R`Enzymes catalyse reactions in two steps: they <b>hold the substrate</b> in the active site (by ionic bonds, H-bonds, van der Waals and dipole–dipole forces) and provide <b>functional groups</b> that attack the substrate. Drugs that block either step are <b>enzyme inhibitors</b>:`,
      { fig: figLock, cap: R`A competitive inhibitor resembles the substrate and occupies the active site.` },
      { points: [R`<b>Competitive inhibitors</b> compete with the natural substrate for the active site.`, R`<b>Allosteric (non-competitive) inhibitors</b> bind to a different site (allosteric site) and change the shape of the active site so the substrate cannot fit.`, R`If the inhibitor binds by a strong covalent bond, the enzyme is blocked permanently, and the body must make new enzyme molecules.`] },
      { analogy: R`An enzyme's active site is like a lock and the substrate is the key. A competitive inhibitor is a "wrong key" that fits the lock but does not turn it, so the real key cannot get in. An allosteric inhibitor is like someone bending the lock from the side, so the real key no longer fits at all.` },
      { ex: { q: R`Adding more substrate can overcome competitive inhibition but not allosteric inhibition. Explain.`,
        steps: [R`In competitive inhibition, substrate and inhibitor compete for the same site; flooding the enzyme with substrate makes the substrate win most of the time.`, R`An allosteric inhibitor binds elsewhere and changes the shape of the active site, so extra substrate still cannot bind.`], ans: R`Only competitive inhibitors compete for the active site` } },
      { check: { q: R`How does an allosteric inhibitor work?`, ans: R`It binds at a site other than the active site and changes the active site's shape, so the substrate cannot bind.` } }
    ] },

    { h: R`Receptors as drug targets: agonists and antagonists`, t: [0], blocks: [
      R`<b>Receptors</b> are proteins embedded in cell membranes, important for communication in the body. A chemical messenger (neurotransmitter or hormone) binds to the receptor's site outside the cell; this changes the receptor's shape and transfers the message into the cell without the messenger entering. The messenger then leaves and the receptor returns to its original shape.`,
      { points: [R`<b>Antagonists</b> bind to the receptor site and block it, preventing the natural messenger from acting. Useful when the message must be blocked.`, R`<b>Agonists</b> mimic the natural messenger and switch on the receptor. Useful when there is a lack of the natural chemical messenger.`] },
      R`Receptors are very selective: each has a binding site with a particular shape and arrangement of charges and hydrogen-bonding groups, so only messengers (or drugs) with a matching shape bind strongly. This selectivity lets medicinal chemists design drugs that act on one type of receptor while leaving others alone, which reduces side effects.`,
      { ex: { q: R`Classify as agonist or antagonist: (a) an antihistamine that blocks histamine receptors (b) a drug that mimics a missing natural messenger to switch on its receptor.`,
        steps: [R`Blocking a receptor so the natural messenger cannot act is antagonism; imitating the messenger is agonism.`], ans: R`(a) antagonist (b) agonist` } },
      { check: { q: R`What is an agonist?`, ans: R`A drug that mimics the natural messenger and activates the receptor.` } },
      { fig: D.svg(450, 150, [
          D.path('M20 120 L20 70 L60 70 L60 92 L90 92 L90 70 L130 70 L130 120 Z', { color: 'b', fill: 'soft', w: 1.6 }), D.text(75, 138, 'empty receptor', { size: 10, color: 'b' }),
          D.path('M170 120 L170 70 L210 70 L210 92 L240 92 L240 70 L280 70 L280 120 Z', { color: 'b', fill: 'soft', w: 1.6 }), D.rect(212, 64, 26, 26, { color: 'g', fill: 'soft', w: 1.6, r: 4 }), D.text(225, 58, 'agonist', { size: 10, color: 'g' }), D.text(225, 138, 'fits and switches on', { size: 10, color: 'g' }),
          D.path('M320 120 L320 70 L360 70 L360 92 L390 92 L390 70 L430 70 L430 120 Z', { color: 'b', fill: 'soft', w: 1.6 }), D.path('M362 90 L362 70 L388 70 L388 90 Z M354 70 L396 70 L396 56 L354 56 Z', { color: 'r', fill: 'soft', w: 1.6 }), D.text(375, 48, 'antagonist', { size: 10, color: 'r' }), D.text(375, 138, 'fits but blocks the site', { size: 10, color: 'r' }),
          D.text(75, 30, 'natural messenger', { size: 10, color: 'k' }), D.text(75, 44, 'fits this site', { size: 10, color: 'k' })
        ], 'Agonists and antagonists at a receptor'), cap: R`A receptor protein has a binding site shaped for its natural chemical messenger. An agonist is shaped closely enough to bind and trigger the same response, so it is used when the body makes too little of the messenger. An antagonist binds but cannot trigger the response; sitting in the site, it stops the real messenger from acting, so it is used when there is too much messenger.` },
      { derive: R`Why the right shape and the right groups both matter`, steps: [R`Binding to a receptor relies on several weak interactions at once: ionic bonds, hydrogen bonds, dipole–dipole and van der Waals forces. Each is weak, but several acting together hold the drug firmly in place.`, R`For all of them to act, the drug's charged groups, hydrogen-bonding groups and non-polar regions must line up with matching groups in the site. A molecule with the same atoms but the wrong shape (for example the mirror-image isomer) may bind poorly or not at all.`, R`Changing a group that triggers the response while keeping the shape that binds is how many antagonists are designed from the structure of the natural messenger.`] }
    ] },

    { h: R`Antacids`, t: [1], blocks: [
      R`Excess acid in the stomach causes irritation, pain and, in severe cases, ulcers. <b>Antacids</b> neutralise the excess acid: sodium hydrogencarbonate, or a mixture of aluminium and magnesium hydroxides (insoluble, so they do not make the stomach too alkaline). However, metal hydroxides treat only the symptoms, not the cause.`,
      R`A major advance came when it was found that <b>histamine</b> stimulates secretion of HCl and pepsin. <b>Cimetidine</b> (Tagamet) and later <b>ranitidine</b> (Zantac) prevent histamine from binding to the receptors in the stomach wall, so less acid is released. Modern drugs like <b>omeprazole and lansoprazole</b> block the proton pump directly.`,
      { ex: { q: R`What mass of magnesium hydroxide neutralises 0.10 mol of excess HCl in the stomach?`,
        steps: [R`Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O, so 0.05 mol Mg(OH)₂ is needed.`, R`Molar mass 58.3 g/mol: 0.05 × 58.3.`], ans: R`≈ 2.9 g` } },
      { check: { q: R`Why are Mg(OH)₂ and Al(OH)₃ preferred to NaHCO₃ as antacids?`, ans: R`They are insoluble, so they do not raise the pH of the stomach above 7; excess NaHCO₃ makes the stomach alkaline and triggers more acid.` } },
      { fig: D.plot({ w: 400, h: 220, x: [0.3, 4.7], y: [0, 0.045], noOrigin: true, mathLabels: false, ylabel: 'mol HCl per gram', xticks: [], yticks: [[0.01, '0.01'], [0.02, '0.02'], [0.03, '0.03'], [0.04, '0.04']],
          extra: function (X, Y) {
            return [['NaHCO₃', 1 / 84, 'o'], ['CaCO₃', 2 / 100, 'm'], ['Mg(OH)₂', 2 / 58.3, 'g'], ['Al(OH)₃', 3 / 78, 'c']].map(function (d, i) {
              return D.rect(X(i + 1 - 0.3), Y(d[1]), X(0.6) - X(0), Y(0) - Y(d[1]), { color: d[2], fill: 'soft', w: 1.4 }) + D.text(X(i + 1), Y(d[1]) - 8, d[1].toFixed(4), { size: 10 }) + D.text(X(i + 1), Y(0) + 14, d[0], { size: 11, color: d[2], bold: true });
            });
          }, label: 'Acid neutralised per gram of antacid' }), cap: R`Moles of HCl neutralised by one gram of each antacid. Gram for gram, the hydroxides of magnesium and aluminium neutralise about three times as much acid as sodium hydrogencarbonate, and being insoluble they do not make the stomach alkaline or release a burst of carbon dioxide.` },
      { derive: R`Neutralising capacity of an antacid`, steps: [R`Write the neutralisation: \(\text{NaHCO}_3 + \text{HCl} \rightarrow \text{NaCl} + \text{H}_2\text{O} + \text{CO}_2\) (1 mol HCl per mol); \(\text{Mg(OH)}_2 + 2\text{HCl} \rightarrow \text{MgCl}_2 + 2\text{H}_2\text{O}\) (2 mol); \(\text{Al(OH)}_3 + 3\text{HCl} \rightarrow \text{AlCl}_3 + 3\text{H}_2\text{O}\) (3 mol).`, R`Moles of HCl per gram \(= \dfrac{\text{mol HCl per mol antacid}}{M}\): NaHCO₃ 1/84 = 0.012; Mg(OH)₂ 2/58.3 = 0.034; Al(OH)₃ 3/78 = 0.038.`, R`A soluble antacid such as NaHCO₃ also leaves excess base in solution if overdosed, which can trigger the stomach to make even more acid. The insoluble hydroxides react only as fast as acid reaches them.`] },
      { ex: { q: R`An antacid tablet contains 0.50 g of Mg(OH)₂. What volume of stomach acid (0.10 M HCl) can it neutralise?`,
        steps: [R`0.50 g ÷ 58.3 g/mol = 8.6 × 10⁻³ mol Mg(OH)₂, which neutralises twice as many moles of HCl: 1.7 × 10⁻² mol.`, R`Volume = 1.7 × 10⁻² mol ÷ 0.10 mol/L = 0.17 L.`],
        ans: R`about 170 mL` } }
    ] },

    { h: R`Antihistamines`, t: [1], blocks: [
      R`Histamine is a potent vasodilator; it contracts the smooth muscles of the bronchi and gut and relaxes other muscles such as those in blood vessel walls. It is responsible for nasal congestion during colds and for allergic responses to pollen. <b>Antihistamines</b> (synthetic drugs such as <b>brompheniramine</b> (Dimetapp) and <b>terfenadine</b> (Seldane)) compete with histamine for its receptor sites.`,
      R`Antihistamines do not affect acid secretion, because they and the antacids interact with <b>different receptors</b>.`,
      { ex: { q: R`Match each drug to its use: (a) ranitidine (b) brompheniramine (c) omeprazole. Uses: hay-fever allergy; blocking the stomach's proton pump; blocking histamine receptors in the stomach wall.`,
        steps: [R`Ranitidine is an H₂-receptor blocker in the stomach; brompheniramine is an antihistamine for allergies; omeprazole is a proton-pump inhibitor.`], ans: R`(a) stomach histamine receptors (b) allergy (c) proton pump` } },
      { check: { q: R`Why don't antihistamines like terfenadine reduce stomach acid?`, ans: R`They bind to different histamine receptors from those in the stomach wall.` } },
      { derive: R`Why an antihistamine does not cure acidity`, steps: [R`Histamine acts on two different receptors. At H₁ receptors it causes allergic effects (sneezing, itching, swelling); at H₂ receptors in the stomach wall it stimulates acid secretion.`, R`Common antihistamines (brompheniramine, terfenadine) are shaped to block H₁ receptors. They do not fit the H₂ receptor, so they leave acid secretion unchanged.`, R`Drugs designed for the H₂ receptor (cimetidine, ranitidine) cut acid secretion but do not relieve allergy. Same messenger, different receptors, different drugs.`] }
    ] },

    { h: R`Tranquilizers`, t: [2], blocks: [
      R`<b>Tranquilizers</b> are neurologically active drugs that treat stress and mild or severe mental diseases. They relieve anxiety, stress, irritability or excitement and are an essential part of sleeping pills.`,
      { points: [R`<b>Noradrenaline</b> is a neurotransmitter that affects mood; low levels cause depression. <b>Antidepressants</b> such as iproniazid and phenelzine inhibit the enzymes that degrade noradrenaline, so its level stays up.`, R`Chlordiazepoxide and meprobamate are mild tranquilizers for relieving tension; <b>equanil</b> is used for depression and hypertension.`, R`<b>Barbiturates</b> (derivatives of barbituric acid) are hypnotics (sleep-producing): veronal, amytal, nembutal, luminal, seconal. Valium and serotonin are also tranquilizers.`] },
      R`Tranquilizers and sleeping pills act on the brain, so they must be used under medical supervision. Taken regularly, many produce tolerance (larger doses are needed for the same effect) and dependence; mixing them with alcohol is especially dangerous because both depress the nervous system.`,
      { check: { q: R`How do iproniazid and phenelzine act as antidepressants?`, ans: R`They inhibit the enzymes that break down noradrenaline, keeping its level high.` } }
    ] },

    { h: R`Non-narcotic and narcotic analgesics`, t: [2], blocks: [
      R`<b>Analgesics</b> reduce or abolish pain without causing impairment of consciousness, mental confusion, paralysis or other disturbances of the nervous system.`,
      { points: [R`<b>Non-narcotic (non-addictive)</b>: <b>aspirin</b> and <b>paracetamol</b>. Aspirin inhibits the synthesis of <b>prostaglandins</b>, which cause inflammation and pain; it is also antipyretic (reduces fever) and prevents blood clotting (used against heart attacks), but it can cause stomach bleeding.`, R`<b>Narcotic</b> analgesics: <b>morphine</b> and its derivatives (codeine, heroin), the opiates. In medicinal doses they relieve severe pain and produce sleep; in higher doses they cause stupor, coma, convulsions and death. They are used for post-operative pain, cardiac pain, terminal cancer pain and in childbirth. They are addictive.`] },
      { mol: [['CC(=O)OC1=CC=CC=C1C(O)=O', 'aspirin'], ['CC(=O)NC1=CC=C(O)C=C1', 'paracetamol']], w: 160, h: 120, cap: R`Two common non-narcotic analgesics.` },
      { ex: { q: R`Aspirin is made by acetylating salicylic acid (M = 138) with ethanoic anhydride. What mass of aspirin (M = 180) can be made from 1.38 g of salicylic acid?`,
        steps: [R`1 mol salicylic acid gives 1 mol aspirin: 1.38/138 = 0.010 mol.`, R`0.010 × 180.`], ans: R`1.80 g (at 100% yield)` } },
      { mistake: R`Taking aspirin on an empty stomach for routine pain. In the acidic stomach it is un-ionised and can damage the lining and cause bleeding; paracetamol is gentler on the stomach.` },
      { check: { q: R`Why is aspirin used to prevent heart attacks?`, ans: R`It has an anti-blood-clotting action.` } },
      { derive: R`How aspirin relieves pain and fever`, steps: [R`Injured tissue makes prostaglandins, which cause inflammation, pain and fever. They are made by the enzyme cyclooxygenase.`, R`Aspirin transfers its acetyl group to a serine residue in the active site of the enzyme, blocking it permanently. Prostaglandin production falls, and with it the pain and fever.`, R`The same blocking also reduces the formation of thromboxane, which makes platelets stick together; this is why low-dose aspirin is used to prevent heart attacks, and why it can cause bleeding in the stomach.`] }
    ] },

    { h: R`Antibiotics`, t: [3], blocks: [
      R`<b>Antimicrobials</b> destroy or prevent the growth of microorganisms (bacteria, fungi, viruses, parasites). <b>Antibiotics</b> were originally defined as substances produced by microorganisms that inhibit other microorganisms; today the term includes synthetic compounds. Paul Ehrlich's <b>salvarsan</b> (an arsenic compound) was the first effective treatment for syphilis. Prontosil led to the sulphonamides (sulphapyridine). Alexander Fleming discovered <b>penicillin</b> (1929).`,
      { table: { head: [R`Type`, R`Action`, R`Examples`], rows: [
        [R`Bactericidal`, R`kill bacteria`, R`penicillin, aminoglycosides, ofloxacin`],
        [R`Bacteriostatic`, R`inhibit growth of bacteria`, R`erythromycin, tetracycline, chloramphenicol`]] } },
      R`The <b>spectrum</b> is the range of microorganisms affected. <b>Broad-spectrum</b> antibiotics kill or inhibit a wide range of Gram-positive and Gram-negative bacteria: ampicillin, amoxycillin, chloramphenicol (also used for typhoid, meningitis, pneumonia), vancomycin, ofloxacin. <b>Narrow-spectrum</b> antibiotics act mainly on one group: penicillin G. A limited-spectrum antibiotic acts on a single organism or disease.`,
      { ex: { q: R`Classify penicillin G and tetracycline by their action and spectrum.`,
        steps: [R`Penicillin G kills bacteria (bactericidal) and acts mainly on Gram-positive bacteria (narrow spectrum).`, R`Tetracycline stops bacteria multiplying (bacteriostatic) and acts on many types (broad spectrum).`], ans: R`Penicillin G: bactericidal, narrow; tetracycline: bacteriostatic, broad` } },
      { mistake: R`Taking antibiotics for a cold or flu. These illnesses are caused by viruses, which antibiotics do not affect; needless use only helps bacteria become resistant.` },
      { check: { q: R`Classify chloramphenicol by action and spectrum.`, ans: R`Bacteriostatic; broad-spectrum.` } }
    ] },

    { h: R`Antiseptics and disinfectants`, t: [3], blocks: [
      R`Both kill or prevent the growth of microorganisms, but <b>antiseptics</b> are applied to living tissues (wounds, cuts, skin), while <b>disinfectants</b> are applied to inanimate objects (floors, drains, instruments), being harmful to living tissue.`,
      { points: [R`<b>Antiseptics:</b> Dettol (a mixture of chloroxylenol and terpineol), bithionol (added to soaps), tincture of iodine (2–3% I₂ in alcohol–water), iodoform, boric acid (weak antiseptic for eyes), soframicin, furacin.`, R`<b>Disinfectants:</b> chlorine (0.2–0.4 ppm in drinking water), SO₂ in very low concentration.`, R`The same substance can be both, depending on concentration: <b>0.2% phenol</b> is an antiseptic, <b>1% phenol</b> is a disinfectant.`] },
      { mol: [['CC1=CC(O)=CC(C)=C1Cl', 'chloroxylenol (in Dettol)']], w: 180, h: 120, cap: R`Chloroxylenol is the main antiseptic in Dettol.` },
      { ex: { q: R`Chlorine is added to drinking water at 0.3 ppm. What mass of chlorine is needed for 1000 L of water?`,
        steps: [R`1000 L of water has a mass of about 10⁶ g; 0.3 ppm means 0.3 g per 10⁶ g.`], ans: R`About 0.3 g` } },
      { check: { q: R`What is the difference between an antiseptic and a disinfectant?`, ans: R`Antiseptics are safe for living tissue; disinfectants are used on non-living objects.` } },
      { ex: { q: R`A 0.2 % phenol solution is an antiseptic, while a 1 % solution is a disinfectant. What mass of phenol is in 500 mL of each? (Assume the percentages are mass per volume.)`,
        steps: [R`0.2 % w/v = 0.2 g per 100 mL, so 500 mL contains 1.0 g.`, R`1 % w/v = 1 g per 100 mL, so 500 mL contains 5.0 g.`],
        ans: R`1.0 g (antiseptic) and 5.0 g (disinfectant)` } }
    ] },

    { h: R`Antifertility drugs`, t: [4], blocks: [
      R`Birth control pills contain a mixture of synthetic <b>oestrogen</b> and <b>progesterone</b> derivatives, which are more potent than the natural hormones. Progesterone suppresses ovulation. <b>Norethindrone</b> is a synthetic progesterone derivative widely used in antifertility drugs, and <b>ethynylestradiol (novestrol)</b> is the oestrogen derivative used in combination with it.`,
      R`The synthetic hormones are designed to survive digestion and act longer than the natural ones, so a small daily dose is enough. By keeping hormone levels like those of pregnancy, they signal the body not to release an egg. Like all drugs, they have side effects and are taken under medical advice.`,
      { tip: R`For JEE, remember the pairs: norethindrone (progesterone type) and ethynylestradiol, or novestrol (oestrogen type).` },
      { check: { q: R`Name a synthetic progesterone derivative used in birth control pills.`, ans: R`Norethindrone.` } }
    ] },

    { h: R`Artificial sweeteners and other food additives`, t: [5], blocks: [
      R`Food additives include preservatives, flavours, colours, sweeteners, antioxidants, nutritional supplements and emulsifiers. <b>Artificial sweeteners</b> are non-nutritive substitutes for sugar, useful for diabetic people and calorie control:`,
      { table: { head: [R`Sweetener`, R`Sweetness relative to sucrose`, R`Notes`], rows: [
        [R`Aspartame`, R`100`, R`unstable at cooking temperature: used only in cold foods and drinks`],
        [R`Saccharin`, R`550`, R`first popular sweetener; excreted unchanged in urine, inert and harmless`],
        [R`Sucralose`, R`600`, R`trichloro derivative of sucrose; stable at cooking temperature, no calories`],
        [R`Alitame`, R`2000`, R`high-potency; sweetness control is difficult`]] } },
      { mol: [['O=C1NS(=O)(=O)C2=CC=CC=C12', 'saccharin']], w: 160, h: 120, cap: R`Saccharin (ortho-sulphobenzimide).` },
      R`<b>Preservatives</b> prevent spoilage by microbial growth: table salt, sugar, vegetable oils, <b>sodium benzoate</b> (C₆H₅COONa), salts of sorbic and propanoic acids. <b>Antioxidants</b> like BHT (butylated hydroxytoluene) and BHA (butylated hydroxyanisole) slow down oxidation of food.`,
      { ex: { q: R`Saccharin is 550 times as sweet as sucrose. What mass of saccharin gives the sweetness of 1.1 kg of sugar?`,
        steps: [R`1100 g ÷ 550 = 2 g.`], ans: R`2 g` } },
      { ex: { q: R`Which sweetener would you choose for (a) a cake to be baked (b) a cold soft drink for a diabetic? Give a reason.`,
        steps: [R`Baking needs a sweetener that is stable to heat; sucralose is stable at cooking temperatures. Aspartame breaks down on heating but is fine in cold drinks; saccharin also works.`], ans: R`(a) sucralose (b) aspartame (or saccharin)` } },
      { check: { q: R`Why is aspartame used only in cold foods?`, ans: R`It is unstable at cooking temperature.` } },
      { fig: D.plot({ w: 420, h: 220, x: [0.3, 5.7], y: [0, 3.6], noOrigin: true, mathLabels: false, ylabel: 'sweetness (× sucrose, log scale)', xticks: [], yticks: [[0, '1'], [1, '10'], [2, '100'], [3, '1000']],
          extra: function (X, Y) {
            return [['sucrose', 1, 'k'], ['aspartame', 100, 'o'], ['saccharin', 550, 'r'], ['sucralose', 600, 'g'], ['alitame', 2000, 'b']].map(function (d, i) {
              var v = Math.log(d[1]) / Math.LN10;
              return D.rect(X(i + 1 - 0.3), Y(v), X(0.6) - X(0), Y(0) - Y(v) + 0.01, { color: d[2], fill: 'soft', w: 1.4 }) + D.text(X(i + 1), Y(v) - 8, String(d[1]), { size: 10 }) + D.text(X(i + 1), Y(0) + 14, d[0], { size: 11, color: d[2], bold: true });
            });
          }, label: 'Relative sweetness of artificial sweeteners' }), cap: R`Sweetness relative to cane sugar (sucrose = 1), on a logarithmic scale. Only a tiny mass of an intense sweetener is needed, so it adds almost no calories even when, like aspartame, it is digested.` },
      { derive: R`Which sweetener suits which use`, steps: [R`<b>Aspartame</b> is the methyl ester of a dipeptide (aspartic acid + phenylalanine). Heat hydrolyses the ester and peptide bonds, so it breaks down in cooking; it is used only in cold drinks and foods.`, R`<b>Saccharin</b> passes through the body unchanged and gives no energy at all, which made it the first sweetener for diabetics. <b>Sucralose</b> (a chlorinated sucrose) is stable to heat and is not digested, so it can be used in baking.`, R`<b>Alitame</b> is the most intense but is harder to control in recipes: a slight excess makes food unpleasantly sweet.`] }
    ] },

    { h: R`Soaps: saponification`, t: [6], blocks: [
      R`<b>Soaps</b> are sodium or potassium salts of long-chain fatty acids (stearic, oleic, palmitic). They are made by heating fats or oils (glyceryl esters of fatty acids) with aqueous NaOH: <b>saponification</b>. Common salt is added to precipitate the soap (it is less soluble in brine), and glycerol is recovered from the solution.`,
      { mol: [['CCCCCCCCCCCCCCCCCC(=O)[O-]', 'stearate ion (sodium stearate is a soap)']], w: 300, h: 90, cap: R`A long hydrophobic tail with a hydrophilic carboxylate head.` },
      { points: [R`Toilet soaps use better-grade fats and oils, with colour and perfume. Floating soaps have air bubbles beaten in. Transparent soaps are made by dissolving soap in ethanol and evaporating. Medicated soaps contain antiseptics; shaving soaps contain glycerol (to prevent rapid drying) and a gum (rosin) for lather; laundry soaps contain fillers such as sodium rosinate, sodium silicate, borax and sodium carbonate.`, R`<b>Soaps do not work in hard water</b>: Ca²⁺ and Mg²⁺ form insoluble scum (2C₁₇H₃₅COONa + CaCl₂ → (C₁₇H₃₅COO)₂Ca↓ + 2NaCl), wasting soap and sticking to fabrics.`] },
      { ex: { q: R`What mass of NaOH is needed to saponify 89.1 g of glyceryl tristearate (M = 891.5), and what mass of sodium stearate (M = 306.5) forms?`,
        steps: [R`(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa + C₃H₅(OH)₃; 89.1/891.5 = 0.1 mol fat.`, R`NaOH: 0.3 × 40 = 12.0 g. Sodium stearate: 0.3 × 306.5 = 91.9 g.`], ans: R`12.0 g NaOH; ≈ 91.9 g soap (and 9.2 g glycerol)` } },
      { ex: { q: R`1 L of hard water contains 0.002 mol of Ca²⁺. What mass of sodium stearate (M = 306.5) is wasted as scum before the soap starts to lather?`,
        steps: [R`Each Ca²⁺ removes 2 stearate ions: 0.004 mol of soap.`, R`0.004 × 306.5.`], ans: R`≈ 1.2 g per litre` } },
      { check: { q: R`Why is common salt added during soap making?`, ans: R`To precipitate the soap from solution (salting out).` } },
      { fig: D.svg(450, 160, (function () {
          var out = [], k, x = 150, y = 70;
          for (k = 0; k < 12; k++) { out.push(D.line(x + k * 20, k % 2 ? y - 10 : y, x + (k + 1) * 20, k % 2 ? y : y - 10, { color: 'k', w: 1.6 })); }
          out.push(D.circle(392, 65, 26, { color: 'r', fill: 'soft', w: 1.6 }), D.text(392, 69, 'COO⁻', { size: 11, color: 'r', bold: true }), D.text(424, 40, 'Na⁺', { size: 11, color: 'b', anchor: 'start' }));
          out.push(D.arrow(150, 100, 380, 100, { color: 'k', w: 1, head: 5, both: true }), D.text(255, 116, 'C₁₇H₃₅ tail: water-hating, grease-loving', { size: 10, color: 'k' }));
          out.push(D.text(392, 112, 'ionic head:', { size: 10, color: 'r' }), D.text(392, 125, 'water-loving', { size: 10, color: 'r' }));
          out.push(D.text(70, 50, 'sodium stearate', { size: 12, color: 'k', bold: true }), D.text(70, 68, '(a typical soap)', { size: 10, color: 'm' }));
          return out;
        })(), 'Anatomy of a soap molecule'), cap: R`A soap molecule has two incompatible ends: a long non-polar hydrocarbon tail, which mixes with oils and grease, and an ionic carboxylate head, which is attracted to water. This double nature is what lets soap bridge oil and water.` },
      { derive: R`Mechanism of saponification`, steps: [R`Hydroxide attacks the carbonyl carbon of an ester group in the fat, giving a tetrahedral intermediate: \(\text{RCOOR}' + \text{OH}^- \rightarrow \text{RC(O}^-\text{)(OH)OR}'\).`, R`The intermediate collapses, pushing out the alkoxide (here part of glycerol): \(\rightarrow \text{RCOOH} + \text{R}'\text{O}^-\).`, R`The carboxylic acid immediately gives its proton to the strongly basic alkoxide: \(\text{RCOOH} + \text{R}'\text{O}^- \rightarrow \text{RCOO}^- + \text{R}'\text{OH}\). This last step is effectively irreversible, which is why alkaline hydrolysis goes to completion. Each fat molecule has three ester groups, so it needs three OH⁻ and gives three soap anions and one glycerol.`] },
      { derive: R`Saponification value`, steps: [R`The saponification value of a fat is the mass of KOH, in mg, needed to saponify 1 g of it.`, R`A triglyceride of molar mass M needs 3 mol KOH (3 × 56 g) per mole, so per gram it needs \(\dfrac{3 \times 56}{M}\) g, that is \(\dfrac{168\,000}{M}\) mg.`, R`A small saponification value therefore means long fatty-acid chains (large M); a large value means short chains. Butter, rich in short chains, has a higher value than most vegetable oils.`] },
      { ex: { q: R`Find the saponification value of glyceryl tristearate (M = 891.5).`,
        steps: [R`\(\dfrac{168\,000}{891.5} = 188\) mg KOH per gram.`],
        ans: R`about 188` } }
    ] },

    { h: R`Synthetic detergents`, t: [6], blocks: [
      R`<b>Synthetic detergents</b> have the cleansing properties of soaps but contain no soap. They <b>work in hard water and even in ice-cold water</b>, because their calcium and magnesium salts are soluble. Three types:`,
      { table: { head: [R`Type`, R`Hydrophilic head`, R`Example`, R`Uses`], rows: [
        [R`Anionic`, R`–SO₃⁻ or –OSO₃⁻ (negative)`, R`sodium dodecylbenzenesulphonate; sodium lauryl sulphate`, R`household detergents, toothpastes`],
        [R`Cationic`, R`quaternary ammonium (positive)`, R`cetyltrimethylammonium bromide`, R`hair conditioners; germicidal; expensive`],
        [R`Non-ionic`, R`polyether chain (no charge)`, R`ester of stearic acid with polyethylene glycol`, R`liquid dishwashing detergents`]] } },
      { mol: [['CCCCCCCCCCCCC1=CC=C(C=C1)S(=O)(=O)[O-]', 'dodecylbenzenesulphonate (anionic)']], w: 320, h: 110, cap: R`An anionic detergent ion.` },
      R`<b>Biodegradability:</b> detergents with highly <b>branched</b> hydrocarbon chains are not easily degraded by bacteria and cause foaming in rivers and sewage. Modern detergents use <b>unbranched</b> chains, which are biodegradable.`,
      { ex: { q: R`Why are cationic detergents used in hair conditioners, and why are they also germicidal?`,
        steps: [R`Hair (and the surface of bacteria) carries a negative charge; the positively charged heads of cationic detergents stick to it, leaving a smooth, soft coating.`, R`The same attraction lets them disrupt the cell membranes of bacteria.`], ans: R`Their positive heads bind to negatively charged hair and microbes` } },
      { check: { q: R`Why do detergents work in hard water but soaps do not?`, ans: R`The Ca and Mg salts of detergent anions (sulphonates) are soluble, while those of fatty acids form insoluble scum.` } },
      { derive: R`Why detergents work in hard water and soaps do not`, steps: [R`Soap anions form insoluble calcium and magnesium salts: \(2\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Ca}^{2+} \rightarrow (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow\). This scum wastes soap and sticks to cloth.`, R`Detergent anions are sulfonates (\(\text{R–SO}_3^-\)) or sulfates (\(\text{R–OSO}_3^-\)). These are anions of strong acids, much less strongly bound by Ca²⁺, and their calcium salts are soluble.`, R`So the detergent stays in solution and keeps cleaning in hard water. For the same reason it works in acidic water, where soap anions would be protonated to insoluble fatty acids.`] },
      { ex: { q: R`Classify as anionic, cationic or non-ionic detergents: (a) sodium dodecylbenzenesulfonate (b) cetyltrimethylammonium bromide (c) a polyethylene glycol stearate.`,
        steps: [R`(a) The active part is the sulfonate anion: anionic (used in washing powders).`, R`(b) The active part is a quaternary ammonium cation: cationic (hair conditioners, germicides). (c) No charged group, only many –OH/ether oxygens: non-ionic (dishwashing liquids).`],
        ans: R`(a) anionic (b) cationic (c) non-ionic` } },
      { tip: R`Detergents with straight (unbranched) hydrocarbon chains are broken down by bacteria; heavily branched chains resist breakdown and once caused foam on rivers. Modern detergents use linear chains for this reason.` }
    ] },

    { h: R`Cleansing action`, t: [6], blocks: [
      R`Soap and detergent molecules have a long non-polar hydrocarbon <b>tail</b> (hydrophobic, dissolves in grease) and a polar <b>head</b> (hydrophilic, dissolves in water). In water, above the critical micelle concentration, they cluster into <b>micelles</b>: tails point inward and heads outward.`,
      { fig: figMicelle, cap: R`Oily dirt dissolves in the hydrocarbon core of the micelle and is carried away with the water.` },
      R`When fabric with greasy dirt is washed, the tails dissolve in the grease and the heads stay in the water. Each grease drop becomes surrounded by negative heads, forming an emulsion. Rubbing helps break up the dirt; the negatively charged droplets repel each other, do not recombine, and are washed away.`,
      R`Micelles form only above a certain concentration, the <b>critical micelle concentration</b> (CMC), and above a certain temperature (the Krafft temperature). Below the CMC, soap molecules sit at the surface of the water with their tails sticking out; this lowers the surface tension, which helps the water wet the fabric.`,
      { ex: { q: R`Why does soap not wash well in acidic water?`,
        steps: [R`In acid, the carboxylate head picks up a proton: RCOO⁻ + H⁺ → RCOOH.`, R`The free fatty acid is insoluble and has no charged head, so it cannot form micelles.`], ans: R`The soap is converted into an insoluble fatty acid` } },
      { check: { q: R`Which part of a soap molecule dissolves the grease?`, ans: R`The long hydrocarbon (hydrophobic) tail.` } },
      { derive: R`Why soap forms micelles only above a certain concentration`, steps: [R`At very low concentration soap anions spread out as single ions, many gathering at the water surface with their tails sticking out of the water. This lowers the surface tension.`, R`Once the surface is crowded, more soap cannot go there. Above the <b>critical micelle concentration</b> (CMC), the tails cluster together inside spheres of about 50–100 ions, hiding from water, with the ionic heads on the outside.`, R`Grease dissolves in the oily interior of a micelle. The charged outer surfaces of neighbouring micelles repel, so the oil-filled micelles stay dispersed and are rinsed away.`] }
    ] }
  ],
  summary: [
    R`Drugs: classified by pharmacological effect, drug action, structure, molecular target. Enzyme inhibitors: competitive (active site) or allosteric. Receptors: agonists mimic, antagonists block.`,
    R`Antacids: Mg(OH)₂, Al(OH)₃, NaHCO₃; cimetidine, ranitidine block histamine; omeprazole blocks the proton pump. Antihistamines: brompheniramine, terfenadine.`,
    R`Tranquilizers: iproniazid, phenelzine (noradrenaline), equanil, barbiturates (veronal, luminal…), valium. Analgesics: non-narcotic (aspirin, paracetamol), narcotic (morphine, codeine, heroin).`,
    R`Antibiotics: bactericidal (penicillin, ofloxacin, aminoglycosides) vs bacteriostatic (erythromycin, tetracycline, chloramphenicol); broad vs narrow spectrum. Antiseptics (Dettol, bithionol, tincture of iodine; 0.2% phenol) vs disinfectants (Cl₂, SO₂; 1% phenol).`,
    R`Antifertility: norethindrone, ethynylestradiol. Sweeteners: aspartame 100, saccharin 550, sucralose 600, alitame 2000 × sucrose. Preservative: sodium benzoate; antioxidants BHT, BHA.`,
    R`Soap: saponification of fats with NaOH; scum in hard water. Detergents: anionic, cationic, non-ionic; work in hard water; unbranched = biodegradable. Micelles: tails inward around grease, heads outward.`,
    R`Competitive inhibition can be overcome by more substrate; allosteric cannot. Antibiotics do not act on viruses.`
  ],
  refs: [
    { t: R`Wikipedia: Enzyme inhibitor`, url: 'https://en.wikipedia.org/wiki/Enzyme_inhibitor' },
    { t: R`Wikipedia: Antacid`, url: 'https://en.wikipedia.org/wiki/Antacid' },
    { t: R`Wikipedia: Antibiotic`, url: 'https://en.wikipedia.org/wiki/Antibiotic' },
    { t: R`Wikipedia: Sugar substitute`, url: 'https://en.wikipedia.org/wiki/Sugar_substitute' },
    { t: R`Wikipedia: Soap`, url: 'https://en.wikipedia.org/wiki/Soap' },
    { t: R`Wikipedia: Detergent`, url: 'https://en.wikipedia.org/wiki/Detergent' }
  ]
});
})();
