STUDY_CONTENT.add({
units: ['2f3d0befe6'],
title: 'Acid–base balance',
verified: '2026-11-30',
guidelines: ['Surviving Sepsis Campaign 2026', 'BICARICU-2 trial (JAMA 2025)', 'ADA/EASD consensus on hyperglycaemic crises 2024', 'BTS emergency oxygen guideline 2017; BTS/ICS hypercapnic respiratory failure guideline 2016'],
sources: [
  'Lecture: Lec. 2 - Acid-base balance.pdf (2014)',
  'Surviving Sepsis Campaign: International Guidelines 2026 (SCCM page)',
  'BICARICU-2: Sodium Bicarbonate for Severe Metabolic Acidemia and Acute Kidney Injury. JAMA 2025',
  'Hyperglycaemic crises in adults with diabetes: a consensus report. Diabetologia 2024;67:1455-1479',
  'BTS/ICS Guideline for the ventilatory management of acute hypercapnic respiratory failure in adults. Thorax 2016;71 Suppl 2'
],
lecture: [
 { h: '1. Definitions and normal values', html: `
  <p><b>pH</b> = −log[H⁺]. Pure water: [H⁺] 10⁻⁷ mol/L (100 nmol/L), pH 7. Blood <b>7.35–7.45</b> ([H⁺] 35–45 nmol/L). Range usually quoted as compatible with life: about 6.8–7.8 (lecture 7.0–7.8).</p>
  <ul><li><b>Acidosis/alkalosis</b> are processes; <b>acidaemia</b> (pH &lt; 7.35) and <b>alkalaemia</b> (&gt; 7.45) are the blood result. Mixed processes can leave pH normal.</li></ul>
  <table><tr><th>Value</th><th>Normal</th></tr><tr><td>PaCO₂</td><td>35–45 mmHg (4.7–6.0 kPa)</td></tr><tr><td>HCO₃⁻</td><td><b>22–26 mmol/L</b> (lecture 22 ± 2)</td></tr><tr><td>Standard bicarbonate</td><td>22–26: measured at PCO₂ 40 mmHg, 37 °C, fully oxygenated</td></tr><tr><td>Base excess</td><td>−2 to +2 (lecture ±3): acid or base needed to bring pH to 7.40 at PCO₂ 40</td></tr><tr><td>Anion gap</td><td>Na − (Cl + HCO₃) = about 8–12 (lecture 9–15; laboratory dependent)</td></tr><tr><td>Lactate</td><td>&lt; 2 mmol/L</td></tr></table>` },
 { h: '2. Buffers and compensation', html: `
  <p>Three lines of defence: <b>buffers (seconds)</b> → <b>lungs (minutes to hours)</b> → <b>kidneys (hours to days, strongest)</b>.</p>
  <ul><li><b>Bicarbonate/CO₂</b>: main ECF buffer; H⁺ + HCO₃⁻ ⇌ H₂CO₃ ⇌ CO₂ + H₂O, CO₂ leaves by the lungs. pH = 6.1 + log(HCO₃ / 0.03 × PaCO₂).</li>
  <li><b>Haemoglobin</b>: major blood buffer (deoxyHb binds H⁺ better). <b>Proteins</b>: main intracellular; <span class="tag new">NEW</span> amino groups accept H⁺ (NH₂ → NH₃⁺) and carboxyl groups release it (the lecture prints NH₃ and COOH loosely).</li>
  <li><b>Phosphate</b> and <b>ammonia</b> (NH₃ + H⁺ → NH₄⁺): main urinary buffers.</li>
  <li><b>Lungs</b>: low pH stimulates peripheral and central chemoreceptors → hyperventilation.</li>
  <li><b>Kidney</b>: reabsorbs filtered HCO₃⁻, makes new HCO₃⁻, excretes H⁺ as titratable acid and ammonium.</li>
  <li>Compensation <b>never overshoots</b> and seldom normalises pH (except sometimes chronic respiratory alkalosis).</li></ul>` },
 { h: '3. Reading a blood gas', html: `
  <ol><li><b>pH</b>: acidaemia or alkalaemia?</li><li><b>PaCO₂</b>: does it explain the pH (respiratory)?</li><li><b>HCO₃/BE</b>: does it explain the pH (metabolic)?</li><li><b>Compensation</b> as expected? If not, a second disorder.</li><li><b>Anion gap</b> in every metabolic acidosis. <span class="tag new">NEW</span> Correct for albumin: add 2.5 for each 10 g/L below 40.</li><li>Oxygenation (A–a gradient), lactate, K⁺.</li></ol>
  <table><tr><th>Disorder</th><th>Primary</th><th><span class="tag new">NEW</span> Expected compensation</th></tr>
  <tr><td>Metabolic acidosis</td><td>HCO₃ ↓</td><td><b>Winter: PaCO₂ = 1.5 × HCO₃ + 8 (± 2) mmHg</b></td></tr>
  <tr><td>Metabolic alkalosis</td><td>HCO₃ ↑</td><td>PaCO₂ rises about 0.7 per 1 HCO₃ (to about 55)</td></tr>
  <tr><td>Respiratory acidosis</td><td>PaCO₂ ↑</td><td>HCO₃ +1 (acute) or <b>+4 (chronic)</b> per 10 mmHg</td></tr>
  <tr><td>Respiratory alkalosis</td><td>PaCO₂ ↓</td><td>HCO₃ −2 (acute) or −4 to −5 (chronic) per 10 mmHg</td></tr></table>
  <table><tr><th>pH</th><th>PaCO₂</th><th>HCO₃</th><th>Diagnosis</th></tr>
  <tr><td>7.05</td><td>41</td><td>10.8</td><td>Metabolic acidosis without compensation (expected PaCO₂ about 24, so ventilation is failing too)</td></tr>
  <tr><td>7.59</td><td>42</td><td>38</td><td>Uncompensated metabolic alkalosis</td></tr>
  <tr><td>7.15</td><td>90</td><td>about 30</td><td>Acute respiratory acidosis (lecture prints 22, the <b>standard</b> bicarbonate; by the equation actual HCO₃ is about 30)</td></tr>
  <tr><td>7.58</td><td>21</td><td>about 19</td><td>Acute respiratory alkalosis (lecture 24 = standard value)</td></tr>
  <tr><td>7.27</td><td>23</td><td>about 10</td><td>Partly compensated metabolic acidosis (lecture 13.4 = standard value)</td></tr>
  <tr><td>7.55</td><td>55</td><td>about 46</td><td>Metabolic alkalosis with respiratory compensation</td></tr>
  <tr><td>7.30</td><td>85</td><td>about 40</td><td>Chronic respiratory acidosis with renal compensation</td></tr>
  <tr><td>7.46</td><td>20.5</td><td>about 14</td><td>Chronic respiratory alkalosis with renal compensation</td></tr></table>
  <p><span class="tag new">NEW</span> The lecture calls compensation “compensated by respiratory alkalosis”; correct wording is <i>with respiratory compensation</i>, since compensation is not a second disorder.</p>` },
 { h: '4. Physiological effects', html: `
  <table><tr><th>Acidaemia</th><th>Alkalaemia</th></tr>
  <tr><td>pH &lt; 7.2: myocardial depression, vasodilatation, catecholamine resistance, arrhythmia</td><td>Vasoconstriction, coronary spasm, arrhythmia</td></tr>
  <tr><td><b>O₂ dissociation curve shifts RIGHT</b> (easier release). <span class="tag new">NEW</span> The lecture says left; that is an error</td><td>Curve shifts <b>LEFT</b>: less O₂ released</td></tr>
  <tr><td>Hyperkalaemia (mainly mineral acidosis)</td><td>Hypokalaemia</td></tr>
  <tr><td>Higher ionised Ca</td><td>Lower <b>ionised</b> Ca: tetany</td></tr>
  <tr><td>CO₂ narcosis: cerebral vasodilatation, raised ICP</td><td>Hypocapnia: cerebral vasoconstriction</td></tr></table>` },
 { h: '5. Respiratory acidosis', html: `
  <p>Raised PaCO₂ from <b>alveolar hypoventilation</b> (the lecture heading “hyperventilation” is a misprint).</p>
  <ul><li><b>Central</b>: opioids, sedatives, head injury, stroke.</li><li><b>Neuromuscular</b>: Guillain–Barré, myasthenia, residual block.</li><li><b>Chest wall/pleura</b>: kyphoscoliosis, flail chest, pneumothorax, effusion, obesity.</li><li><b>Airway</b>: foreign body, tumour, COPD, severe asthma (normal or rising CO₂ is ominous).</li><li><b>Lung</b>: severe oedema, pneumonia, aspiration, massive PE.</li><li><b>More CO₂ made</b>: shivering, seizures, thyroid storm, burns, excess carbohydrate feeding, malignant hyperthermia.</li></ul>
  <p>Acute (&lt; 12–24 h) has little compensation; renal compensation begins at 12–24 h and peaks at 3–5 days.</p>
  <p><b>Treatment</b>: cause; naloxone for opioids; ventilate. <span class="tag new">NEW</span> <b>At risk of hypercapnia: target SpO₂ 88–92%</b>, recheck gas at 30–60 min. COPD with <b>pH &lt; 7.35 and PaCO₂ &gt; 6.5 kPa</b> despite medical therapy: <b>NIV</b>. Bicarbonate is not used. Lower chronic CO₂ slowly (post-hypercapnic alkalosis).</p>` },
 { h: '6. Metabolic acidosis', html: `
  <table><tr><th>Raised anion gap</th><th>Normal gap (hyperchloraemic)</th></tr>
  <tr><td><b>Lactate</b> (shock, sepsis, bowel ischaemia, metformin), <b>ketones</b> (diabetes, alcohol, starvation), <b>uraemia</b>, <b>toxins</b> (salicylate, methanol, ethylene glycol), rhabdomyolysis</td><td><b>Diarrhoea</b>, pancreatic, biliary or small-bowel fistula, ureterosigmoidostomy, RTA, hypoaldosteronism, <b>large volumes of 0.9% saline</b>, TPN, NH₄Cl, CaCl₂/MgCl₂</td></tr></table>
  <p><b>Surgical pearl</b>: unexplained high lactate with severe abdominal pain suggests mesenteric ischaemia.</p>
  <ul><li>Treat the cause: perfusion, source control, insulin in DKA, dialysis or antidote (fomepizole) in poisoning.</li>
  <li><span class="tag new">NEW</span> <b>Bicarbonate is not given simply because pH is below 7.2.</b>
   <ul><li><b>Septic shock lactic acidosis</b>: SSC 2026 suggests <b>against</b> it to improve haemodynamics; suggests it only if <b>pH ≤ 7.2 with AKI stage 2–3</b>.</li>
   <li><b>BICARICU-2 (2025)</b>: pH ≤ 7.20 with moderate–severe AKI: no survival benefit (62.1 v 61.7% at day 90) but less dialysis (35 v 50%).</li>
   <li><b>DKA</b>: only if <b>pH &lt; 7.0</b> (ADA/EASD 2024).</li>
   <li>Useful: bicarbonate loss (diarrhoea, RTA), tricyclic or salicylate poisoning.</li></ul></li>
  <li>Dose: deficit (mmol) = 0.3 × weight × base deficit; give <b>half</b> and recheck. Dangers: hypokalaemia, hypocalcaemia, hypernatraemia, CO₂ load, overshoot.</li>
  <li><span class="tag new">NEW</span> Prevent hyperchloraemic acidosis with balanced crystalloids.</li></ul>` },
 { h: '7. Respiratory alkalosis', html: `
  <p>Low PaCO₂ by hyperventilation: pain, anxiety, fever, <b>early sepsis</b>, stroke, pregnancy, liver failure, salicylates; hypoxia, altitude, PE, pneumonia, pulmonary oedema, asthma; ventilator.</p>
  <p>Symptoms: light-headedness, paraesthesia, tetany. <b>Treat the cause</b>; adjust the ventilator. <span class="tag new">NEW</span> Do <b>not</b> rebreathe from a paper bag (hypoxia). IV HCl or NH₄Cl is not used for it. Exclude PE and sepsis before calling it anxiety.</p>` },
 { h: '8. Metabolic alkalosis', html: `
  <table><tr><th>Chloride-responsive (urine Cl &lt; 20)</th><th>Chloride-resistant (urine Cl &gt; 20)</th></tr>
  <tr><td><b>Vomiting, gastric aspiration, pyloric stenosis</b>, previous diuretics, chloride diarrhoea, villous adenoma, cystic fibrosis sweat</td><td>Hyperaldosteronism, Cushing, Bartter/Gitelman, severe hypokalaemia, current diuretics</td></tr></table>
  <p>Others: massive transfusion (citrate), alkali with renal failure, milk–alkali, hypercalcaemia.</p>
  <div class="box"><b>Pyloric stenosis</b>: hypochloraemic, hypokalaemic metabolic alkalosis with <b>paradoxical aciduria</b>. The kidney saves Na⁺ by exchanging K⁺ and, when K⁺ is depleted, H⁺. Correct with <b>0.9% saline + KCl</b> before surgery.</div>
  <ul><li>Chloride-resistant: correct K⁺ and Mg²⁺, spironolactone, remove the cause.</li>
  <li>Overload: acetazolamide. <span class="tag new">NEW</span> IV HCl, ammonium chloride and vitamin C (lecture) are historical or exceptional; severe refractory cases go to dialysis.</li></ul>` }
],
summary: [
 { h: 'Read the gas', points: ['pH → PaCO₂ → HCO₃ → compensation → anion gap.', 'Winter: PaCO₂ = 1.5 × HCO₃ + 8 ± 2.', 'Respiratory acidosis: HCO₃ +1 acute, +4 chronic per 10 mmHg.', 'Acidosis: O₂ curve RIGHT; alkalosis: LEFT.'] },
 { h: 'Treatment', points: ['Bicarbonate: DKA pH < 7.0; septic shock pH ≤ 7.2 only with AKI 2–3.', 'COPD: SpO₂ 88–92%; NIV if pH < 7.35 and PaCO₂ > 6.5 kPa.', 'Pyloric stenosis: saline + KCl first.'] }
],
updates: [
 { text: 'Routine bicarbonate below pH 7.2 is no longer advised.', ref: 'SSC 2026; BICARICU-2 2025; ADA/EASD 2024' },
 { text: 'Acidosis shifts the oxygen curve to the right (lecture: left).', ref: 'Correction' },
 { text: 'Respiratory acidosis arises from alveolar HYPOventilation (lecture misprint).', ref: 'Correction' },
 { text: 'Controlled oxygen 88–92% and NIV added.', ref: 'BTS 2017; BTS/ICS 2016' },
 { text: 'Winter formula and albumin-corrected anion gap added; printed example HCO₃ values are standard, not actual, bicarbonate.', ref: 'Henderson–Hasselbalch calculation' }
],
flashcards: [
 { q: 'Normal blood pH?', a: '7.35–7.45.' }, { q: 'Normal PaCO₂?', a: '35–45 mmHg.' }, { q: 'Normal HCO₃?', a: '22–26 mmol/L.' }, { q: 'Main ECF buffer?', a: 'Bicarbonate/carbonic acid.' }, { q: 'Main urinary buffers?', a: 'Phosphate and ammonia.' }, { q: 'Fastest and strongest compensation?', a: 'Buffers; kidney.' }, { q: 'Winter formula?', a: 'PaCO₂ = 1.5 × HCO₃ + 8 ± 2 mmHg.' }, { q: 'HCO₃ rise per 10 mmHg CO₂ (acute, chronic)?', a: '1; 4.' }, { q: 'Anion gap formula?', a: 'Na − (Cl + HCO₃).' }, { q: 'Albumin correction of the anion gap?', a: 'Add 2.5 per 10 g/L below 40.' }, { q: 'Causes of raised-gap acidosis?', a: 'Lactate, ketones, uraemia, toxins.' }, { q: 'Commonest GI cause of normal-gap acidosis?', a: 'Diarrhoea.' }, { q: 'Fluid causing hyperchloraemic acidosis?', a: 'Large volumes of 0.9% saline.' }, { q: 'O₂ curve in acidosis?', a: 'Right shift.' }, { q: 'O₂ curve in alkalosis?', a: 'Left shift.' }, { q: 'Potassium in alkalosis?', a: 'Low.' }, { q: 'Why tetany in hyperventilation?', a: 'Ionised calcium falls.' }, { q: 'Bicarbonate in DKA?', a: 'Only if pH < 7.0.', ref: 'ADA/EASD 2024' }, { q: 'Bicarbonate in septic shock?', a: 'Only suggested if pH ≤ 7.2 with AKI stage 2–3.', ref: 'SSC 2026' }, { q: 'BICARICU-2 result?', a: 'No mortality benefit; less dialysis.', ref: 'JAMA 2025' }, { q: 'SpO₂ target at risk of hypercapnia?', a: '88–92%.', ref: 'BTS' }, { q: 'NIV criteria in COPD?', a: 'pH < 7.35 and PaCO₂ > 6.5 kPa after medical therapy.', ref: 'BTS/ICS 2016' }, { q: 'Pyloric stenosis acid–base picture?', a: 'Hypochloraemic hypokalaemic metabolic alkalosis.' }, { q: 'Paradoxical aciduria mechanism?', a: 'K depletion: kidney exchanges H⁺ to save Na⁺.' }, { q: 'Urine Cl in vomiting alkalosis?', a: '< 20 mmol/L.' }, { q: 'Early sepsis gas?', a: 'Respiratory alkalosis.' }
],
mcqs: [
 { q: 'pH 7.20, PaCO₂ 24, HCO₃ 9:', options: ['Metabolic acidosis with appropriate compensation', 'Respiratory acidosis', 'Mixed acidosis', 'Metabolic alkalosis'], answer: 0, explain: ['Correct: expected 21.5 ± 2 (about 20–24).', 'CO₂ is low.', 'CO₂ would be high.', 'HCO₃ is low.'] },
 { q: 'Infant with projectile vomiting. Expected:', options: ['Hyperchloraemic acidosis', 'High gap acidosis', 'Hypochloraemic hypokalaemic alkalosis', 'Respiratory alkalosis'], answer: 2, explain: ['Diarrhoea.', 'No.', 'Correct.', 'No.'] },
 { q: 'Best initial treatment in that infant:', options: ['Immediate surgery', 'Saline with KCl', 'Bicarbonate', 'HCl'], answer: 1, explain: ['Correct electrolytes first.', 'Correct.', 'Worsens alkalosis.', 'Not used.'] },
 { q: 'Na 140, Cl 104, HCO₃ 12. Anion gap:', options: ['12', '16', '24', '36'], answer: 2, explain: ['No.', 'No.', 'Correct: 140 − 116.', 'No.'] },
 { q: 'High-output pancreatic fistula gives:', options: ['Raised gap acidosis', 'Normal gap acidosis', 'Metabolic alkalosis', 'No change'], answer: 1, explain: ['No unmeasured acid.', 'Correct: bicarbonate loss.', 'Gastric loss.', 'No.'] },
 { q: 'Septic shock, pH 7.18, creatinine normal, good urine output. Bicarbonate:', options: ['Give to improve BP', 'Not suggested', 'Mandatory', 'Give until pH 7.4'], answer: 1, explain: ['Suggested against.', 'Correct.', 'No.', 'No.'], ref: 'SSC 2026' },
 { q: 'DKA pH 7.10. Bicarbonate:', options: ['Routinely', 'Not indicated', 'If glucose > 30', 'With each litre'], answer: 1, explain: ['No.', 'Correct: only below 7.0.', 'No.', 'No.'], ref: 'ADA/EASD 2024' },
 { q: 'COPD exacerbation, pH 7.28, PaCO₂ 8.5 kPa after treatment. Next:', options: ['15 L oxygen', 'Bicarbonate', 'NIV with SpO₂ 88–92%', 'Sedation'], answer: 2, explain: ['Worsens hypercapnia.', 'Not used.', 'Correct.', 'Dangerous.'], ref: 'BTS/ICS 2016' },
 { q: 'Acidosis shifts the oxygen dissociation curve:', options: ['Left', 'Right', 'Up', 'Not at all'], answer: 1, explain: ['Alkalosis.', 'Correct.', 'No.', 'No.'] },
 { q: 'Postoperative day 1: RR 8 after morphine, pH 7.22, PaCO₂ 68. Treatment:', options: ['Bicarbonate', 'Saline', 'Naloxone and airway support', 'Acetazolamide'], answer: 2, explain: ['No.', 'No.', 'Correct.', 'No.'] },
 { q: 'PaCO₂ 70 in stable chronic COPD. Expected HCO₃ about:', options: ['24', '27', '36', '50'], answer: 2, explain: ['No compensation.', 'Acute.', 'Correct: 24 + 4 × 3.', 'Too high.'] },
 { q: 'Severe abdominal pain, AF, lactate 8, few signs. Suspect:', options: ['Mesenteric ischaemia', 'Pyloric stenosis', 'Conn syndrome', 'Anxiety'], answer: 0, explain: ['Correct.', 'Alkalosis.', 'Alkalosis.', 'No.'] }
]
});
