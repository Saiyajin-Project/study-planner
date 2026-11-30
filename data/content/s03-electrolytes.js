STUDY_CONTENT.add({
units: ['2aedeccd10'],
title: 'Electrolyte disturbances (Na, K, Ca, Mg)',
verified: '2026-11-30',
guidelines: ['UK Kidney Association hyperkalaemia guideline (updated July 2026)', 'European hyponatraemia guideline 2014 (ESICM/ESE/ERA-EDTA)', 'Endocrine Society hypercalcaemia of malignancy 2023', 'NHS acute hypocalcaemia guidance (Gloucestershire; Scotland 2025)'],
sources: [
  'Lecture: Lec. 3 - Electrolytes balance.pdf (2014)',
  'UK Kidney Association: Clinical Practice Guideline, Management of Hyperkalaemia in Adults, July 2026',
  'Spasovski G et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol 2014;170:G1-47',
  'Treatment of Hypercalcemia of Malignancy in Adults: Endocrine Society Guideline (J Clin Endocrinol Metab, March 2023)',
  'Gloucestershire Hospitals: Emergency Guidance, Acute Hypocalcaemia in Adults; NHS Scotland Right Decisions: hypocalcaemia in secondary care (2025)'
],
lecture: [
 { h: '1. Sodium and water balance', html: `
  <ul><li>Total body sodium about 5000 mmol: 44% extracellular, 9% intracellular, 47% bone (about half of it exchangeable). Serum <b>135–145 mmol/L</b> (lecture 137–147).</li>
  <li>Need about 1 mmol/kg/day; excreted in urine. Sweat may lose up to 85 mmol/h in the heat: replacing it with water alone causes hyponatraemia.</li>
  <li>Sodium with its anions gives about 90% of plasma osmotic pressure. <b>Serum sodium is a measure of water balance; total sodium decides ECF volume.</b></li>
  <li>After trauma or surgery sodium excretion falls for up to 48 h (aldosterone) and water excretion falls (ADH). Avoid both salt overload and salt-free fluids.</li>
  <li><span class="tag new">NEW</span> <b>Salt and water overload</b> (puffy face, weight gain, sacral oedema when about 4.5 L in excess; in infants a tense fontanelle) from too much saline is ECF expansion, usually with a <b>normal</b> sodium. It is not the same as hypernatraemia, although the lecture joins them.</li></ul>` },
 { h: '2. Hypernatraemia', html: `
  <p>Na above 145. Cells shrink: thirst, restlessness, lethargy, hyperreflexia, fits, coma, intracranial bleeding.</p>
  <table><tr><th>Total Na</th><th>Causes</th><th>Treatment</th></tr>
  <tr><td><b>Low</b> (water &gt; Na loss)</td><td>Osmotic diuresis, osmotic diarrhoea, sweating</td><td>Restore volume with isotonic fluid, then water (enteral or 5% glucose)</td></tr>
  <tr><td><b>Normal</b> (water loss)</td><td>Diabetes insipidus, burns, respiratory loss</td><td>Water or 5% glucose; desmopressin in central DI</td></tr>
  <tr><td><b>High</b></td><td>Hypertonic saline, bicarbonate, salt ingestion, primary aldosteronism, Cushing</td><td>Stop the source; loop diuretic + 5% glucose; dialysis in renal failure</td></tr></table>
  <ul><li><b>Water deficit</b> = TBW × (Na/140 − 1), plus ongoing losses, over about 48 h.</li>
  <li>Fall no faster than <b>0.5 mmol/L/h (about 10–12 mmol/L per day)</b> when chronic or of unknown duration: faster risks cerebral oedema.</li></ul>` },
 { h: '3. Hyponatraemia', html: `
  <p>Na below 135. <span class="tag new">NEW</span> <b>Mild 130–134, moderate 125–129, profound below 125</b>; acute below 48 h, otherwise chronic. Check that it is hypotonic (exclude hyperglycaemia and pseudohyponatraemia), then urine osmolality, urine Na and volume.</p>
  <table><tr><th>Volume</th><th>Causes</th><th>Treatment</th></tr>
  <tr><td><b>Low</b> (urine Na &lt; 30 if extrarenal)</td><td>Vomiting, diarrhoea, small-bowel obstruction, fistulae, gastric aspiration with free drinking, diuretics, adrenal failure (high K), salt-losing kidney, RTA</td><td><b>0.9% saline or balanced crystalloid 0.5–1 mL/kg/h</b>; faster if unstable. Watch urine output &gt; 100 mL/h (overcorrection)</td></tr>
  <tr><td><b>Normal</b></td><td>SIADH (pneumonia, small-cell cancer, head injury, carbamazepine, cyclophosphamide, vincristine, chlorpropamide), glucocorticoid deficiency, hypothyroidism, post-operative</td><td>Cause; <b>fluid restriction</b>; second line <b>urea 0.25–0.5 g/kg/day</b> or loop diuretic + oral salt. <span class="tag new">NEW</span> European guideline advises against demeclocycline, lithium and vaptans</td></tr>
  <tr><td><b>High</b></td><td>Heart failure, cirrhosis, nephrotic syndrome, renal failure</td><td>Fluid restriction, treat cause, diuretics; not vaptans. Do not treat only to raise Na when mild or moderate</td></tr></table>
  <p>Depletion signs: sunken eyes, dry tongue, lax skin, collapsed veins, hypotension, scanty dark urine, raised haematocrit. Neurological: nausea, headache, confusion; vomiting, fits and coma when severe.</p>
  <div class="box"><span class="tag new">NEW</span> <b>Severe symptoms (vomiting, fits, coma), acute or chronic: 150 mL of 3% saline over 20 min</b>; check Na at 20 min and repeat, twice or until a <b>rise of 5 mmol/L</b>. Moderately severe symptoms: a single 150 mL. <b>Limit: 10 mmol/L in the first 24 h, 8 in every later 24 h</b> until 130. The lecture’s rates of 0.5, 1 and 1.5 mmol/L/h by severity, aiming at 130, are replaced.</div>
  <ul><li>Too fast → <b>osmotic demyelination</b> (pons): dysarthria, quadriparesis, locked-in, 2–6 days later. Risk: alcohol, malnutrition, liver disease, hypokalaemia.</li>
  <li><span class="tag new">NEW</span> <b>Overcorrection</b>: stop, give 10 mL/kg electrolyte-free water over 1 h and consider <b>desmopressin 2 µg IV</b> with expert help.</li>
  <li>Deficit estimate: TBW × (target − actual Na).</li></ul>` },
 { h: '4. Hypokalaemia', html: `
  <p>98% of body K⁺ (about 3500 mmol) is intracellular, three-quarters in muscle. Need 0.5–1 mmol/kg/day. Normal 3.5–5.0 mmol/L; symptoms usually below 2.5–3.0.</p>
  <ul><li><b>Causes</b>: poor intake; gut loss (vomiting, aspiration, diarrhoea, fistula, villous adenoma); renal loss (diuretics, osmotic diuresis, <b>hyper</b>aldosteronism, Cushing, RTA 1 and 2, low Mg, recovery from AKI); shift into cells (alkalosis, insulin, β₂-agonists, refeeding). <span class="tag new">NEW</span> The lecture lists “hypoaldosteronism”; that causes <b>hyper</b>kalaemia.</li>
  <li><b>Effects</b>: weakness, hypotonia, depressed reflexes, <b>paralytic ileus</b>, rhabdomyolysis, respiratory weakness, polyuria, metabolic alkalosis, digoxin toxicity.</li>
  <li><b>ECG</b>: flat or inverted T, <b>U wave</b>, ST depression, prolonged PR and QT(U), ectopics, VT/VF.</li></ul>
  <p><b>Treatment</b>: correct magnesium first or together. Mild: oral KCl 60–80 mmol/day up to 200 in divided doses. IV: usual concentration <b>≤ 40 mmol/L</b> and rate <b>≤ 10–20 mmol/h</b> with ECG monitoring at the higher rate; ensure urine output. <b>Never a bolus.</b> <span class="tag new">NEW</span> Use saline rather than glucose as carrier: glucose-induced insulin lowers K⁺ further.</p>` },
 { h: '5. Hyperkalaemia', html: `
  <p><span class="tag new">NEW</span> <b>K⁺ ≥ 5.5 mmol/L: mild 5.5–5.9, moderate 6.0–6.4, severe ≥ 6.5.</b> Exclude pseudohyperkalaemia (haemolysis, very high platelets) with a paired sample but do not delay ECG.</p>
  <ul><li><b>Causes</b>: renal failure, hypoaldosteronism/adrenal insufficiency, ACE inhibitor, ARB, K-sparing diuretic, trimethoprim, NSAID, heparin; acidosis, trauma, crush and rhabdomyolysis, burns, tumour lysis, suxamethonium; large transfusion, IV potassium.</li>
  <li><b>ECG</b>: tall tented T → PR prolonged, P flat or absent → wide QRS → sine wave → VF or asystole. May be normal despite danger. ECG at ≥ 6.0; continuous monitor at ≥ 6.5.</li></ul>
  <div class="box"><span class="tag new">NEW</span> <b>UKKA July 2026, 5 steps</b>
  <ol><li><b>Protect the heart</b> if ECG changes: <b>30 mL of 10% calcium gluconate over 10 min</b> (or 10 mL of 10% calcium chloride over 5 min, preferred in arrest). Both 6.8 mmol; repeat if changes persist. Lecture 5–10 mL is too little.</li>
  <li><b>Shift into cells</b>: <b>10 units soluble insulin in 25 g glucose</b> for ≥ 6.5 (consider 6.0–6.4); if glucose before treatment is below 7 mmol/L follow with 10% glucose 50 mL/h for 5 h. <b>Nebulised salbutamol 10–20 mg</b> as an addition (lecture 5 mg), never alone.</li>
  <li><b>Remove</b>: <b>sodium zirconium cyclosilicate</b> (patiromer an option); treat the cause, stop drugs. <b>Calcium resonium no longer routinely used.</b></li>
  <li><b>Monitor</b> K⁺ at 1, 2, 4, 6 and 24 h; glucose regularly for 6 h.</li>
  <li><b>Prevent</b> recurrence. Dialysis if refractory, and urgently in dialysis patients ≥ 6.5.</li></ol></div>
  <p><span class="tag new">NEW</span> IV <b>bicarbonate is not routine</b> for hyperkalaemia.</p>` },
 { h: '6. Hypocalcaemia', html: `
  <p>Normal total 2.2–2.6 mmol/L; use <b>albumin-adjusted</b> or ionised calcium (about 1.1–1.3). Alkalosis (hyperventilation) lowers ionised Ca and causes tetany with normal total Ca. <span class="tag new">NEW</span> Hypocalcaemia is adjusted Ca below <b>2.2</b>, and <b>below 1.9 or symptomatic is an emergency</b>.</p>
  <ul><li><b>Causes</b>: hypoparathyroidism (<b>after thyroidectomy/parathyroidectomy</b>, hungry bone), low Mg, vitamin D deficiency, malabsorption, renal failure, hyperphosphataemia, <b>acute pancreatitis</b>, rhabdomyolysis, citrate.</li>
  <li><b>Features</b>: perioral and finger tingling, cramps, <b>Chvostek</b> (facial twitch on tapping), <b>Trousseau</b> (carpopedal spasm with cuff above systolic for about 3 min), laryngospasm and stridor, fits, <b>long QT</b>.</li>
  <li><b>Treatment</b>: <b>10–20 mL of 10% calcium gluconate</b> in 50–100 mL 5% glucose or saline <b>over about 10 min</b> with ECG; then 100 mL of 10% gluconate in 1 L at 50–100 mL/h. Oral calcium ± alfacalcidol. <b>Correct Mg first or together.</b> Caution with digoxin. Chloride needs a central vein.</li></ul>` },
 { h: '7. Hypercalcaemia', html: `
  <ul><li><b>Causes</b>: primary hyperparathyroidism and malignancy (about 90% together); vitamin D or A excess, sarcoidosis, thiazides, lithium, thyrotoxicosis, adrenal insufficiency, immobilisation with Paget disease.</li>
  <li><b>Features</b>: “stones, bones, abdominal groans, psychic moans”; polyuria, dehydration, constipation, weakness, drowsiness, coma; <b>short QT</b>. First test: <b>PTH</b> (high or inappropriately normal in hyperparathyroidism).</li>
  <li><span class="tag new">NEW</span> Symptoms may occur from about 3.0; above 3.5 mmol/L (14 mg/dL) is an emergency.</li></ul>
  <ol><li><b>Rehydrate with 0.9% saline</b> generously, guided by volume status. <span class="tag new">NEW</span> <b>No routine loop diuretic</b>: furosemide only for overload.</li>
  <li><b>IV bisphosphonate</b> (zoledronic acid 4 mg or pamidronate 60–90 mg) <b>or denosumab</b>. <span class="tag new">NEW</span> In malignancy denosumab is suggested over bisphosphonate (useful in renal failure).</li>
  <li><b>Calcitonin</b> for rapid effect when above 3.5 mmol/L, <b>48–72 h only</b> (tachyphylaxis).</li>
  <li>Steroids for sarcoidosis, vitamin D excess, lymphoma; dialysis if refractory; parathyroidectomy for the adenoma.</li></ol>` },
 { h: '8. Magnesium', html: `
  <p>Mostly intracellular; normal about 0.7–1.0 mmol/L (lecture 0.7–0.9); need about 10 mmol/day.</p>
  <table><tr><th></th><th>Low (&lt; 0.7; lecture &lt; 0.75)</th><th>High (&gt; 1.05)</th></tr>
  <tr><td>Causes</td><td>Diarrhoea, fistula, short bowel, long IV fluids or PN without Mg, diuretics, alcohol, DM; <span class="tag new">NEW</span> <b>proton pump inhibitors</b></td><td>Renal failure with Mg antacids or laxatives, magnesium sulphate in pre-eclampsia, adrenal insufficiency, hypothyroidism</td></tr>
  <tr><td>Effects</td><td>Irritability, tremor, fits, AF and <b>torsades de pointes</b>; refractory low K and low Ca</td><td>Lost reflexes first, then hypotension, sedation, respiratory depression, heart block</td></tr>
  <tr><td>Treatment</td><td>Oral if mild. Severe: 10–20 mmol MgSO₄ over 1–2 h, up to 50 mmol/day; <b>2 g (8 mmol) over 10–15 min for torsades</b></td><td>Stop Mg, <b>calcium gluconate 10 mL of 10%</b>, fluids and diuresis, dialysis</td></tr></table>` }
],
summary: [
 { h: 'Sodium', points: ['Severe symptomatic hyponatraemia: 150 mL 3% saline over 20 min; aim +5.', 'Limits: 10 mmol/L first 24 h, then 8.', 'Chronic hypernatraemia: fall ≤ 0.5 mmol/L/h.'] },
 { h: 'Potassium', points: ['Severe ≥ 6.5. Ca gluconate 30 mL 10%; insulin 10 U + 25 g glucose; salbutamol 10–20 mg; SZC.', 'IV KCl: ≤ 40 mmol/L, ≤ 10–20 mmol/h; never bolus; fix Mg.'] },
 { h: 'Calcium and magnesium', points: ['Hypocalcaemia: long QT, 10–20 mL 10% Ca gluconate.', 'Hypercalcaemia: saline, bisphosphonate/denosumab, calcitonin; no routine furosemide.', 'Refractory low K or Ca: think Mg.'] }
],
updates: [
 { text: 'Hyperkalaemia: resonium and bicarbonate no longer routine; calcium gluconate 30 mL, salbutamol 10–20 mg, SZC added.', ref: 'UKKA July 2026' },
 { text: 'Hyperkalaemia starts at 5.5 (not 5.0) and severity is graded.', ref: 'UKKA July 2026' },
 { text: 'Hyponatraemia correction by fixed hypertonic boluses with 24 h limits.', ref: 'European guideline 2014' },
 { text: 'Forced saline–furosemide diuresis abandoned in hypercalcaemia; denosumab added.', ref: 'Endocrine Society 2023' },
 { text: 'Hypoaldosteronism is a cause of HYPERkalaemia.', ref: 'Correction' },
 { text: 'Saline overload is not synonymous with hypernatraemia.', ref: 'Correction' }
],
flashcards: [
 { q: 'Normal serum sodium?', a: '135–145 mmol/L.' }, { q: 'Severe symptomatic hyponatraemia: first treatment?', a: '150 mL 3% saline over 20 min.', ref: 'European 2014' }, { q: 'Initial target rise?', a: '5 mmol/L.', ref: 'European 2014' }, { q: 'Correction limits?', a: '10 mmol/L in 24 h, then 8 per 24 h.', ref: 'European 2014' }, { q: 'Too rapid correction causes?', a: 'Osmotic demyelination (pons).' }, { q: 'Rescue for overcorrection?', a: 'Electrolyte-free water 10 mL/kg ± desmopressin 2 µg.', ref: 'European 2014' }, { q: 'First-line for SIADH (moderate)?', a: 'Fluid restriction.' }, { q: 'Hyponatraemia with high potassium suggests?', a: 'Adrenal insufficiency.' }, { q: 'Max correction of chronic hypernatraemia?', a: '0.5 mmol/L/h.' }, { q: 'Rapid correction of hypernatraemia causes?', a: 'Cerebral oedema.' }, { q: 'ECG of hypokalaemia?', a: 'Flat T, U wave, ST depression, long PR/QT.' }, { q: 'Surgical abdominal effect of hypokalaemia?', a: 'Paralytic ileus.' }, { q: 'Max usual IV KCl concentration and rate?', a: '40 mmol/L; 10–20 mmol/h monitored.' }, { q: 'Refractory hypokalaemia: check?', a: 'Magnesium.' }, { q: 'Severe hyperkalaemia?', a: '≥ 6.5 mmol/L.', ref: 'UKKA 2026' }, { q: 'Earliest ECG sign of hyperkalaemia?', a: 'Tall tented T waves.' }, { q: 'Calcium gluconate dose in hyperkalaemia?', a: '30 mL of 10% over 10 min.', ref: 'UKKA 2026' }, { q: 'Does calcium lower potassium?', a: 'No, it stabilises the myocardium.' }, { q: 'Insulin–glucose dose?', a: '10 units in 25 g glucose.', ref: 'UKKA 2026' }, { q: 'Salbutamol dose in hyperkalaemia?', a: '10–20 mg nebulised.', ref: 'UKKA 2026' }, { q: 'Binder for emergency use?', a: 'Sodium zirconium cyclosilicate.', ref: 'UKKA 2026' }, { q: 'Chvostek and Trousseau signs mean?', a: 'Hypocalcaemia.' }, { q: 'QT in low and high calcium?', a: 'Long; short.' }, { q: 'IV calcium dose for tetany?', a: '10–20 mL 10% gluconate.' }, { q: 'First treatment of hypercalcaemia?', a: '0.9% saline rehydration.' }, { q: 'How long is calcitonin useful?', a: '48–72 h.', ref: 'Endocrine Society 2023' }, { q: 'First sign of magnesium toxicity?', a: 'Loss of tendon reflexes.' }, { q: 'Antidote in Mg toxicity?', a: 'Calcium gluconate.' }
],
mcqs: [
 { q: 'AKI patient, K 7.1, wide QRS. First drug:', options: ['Insulin–glucose', 'Salbutamol', '10% calcium gluconate 30 mL', 'Calcium resonium'], answer: 2, explain: ['Second step.', 'Adjunct.', 'Correct.', 'No longer routine.'], ref: 'UKKA 2026' },
 { q: 'Which lowers total body potassium?', options: ['Calcium', 'Insulin', 'Salbutamol', 'Haemodialysis'], answer: 3, explain: ['Protects heart only.', 'Shifts.', 'Shifts.', 'Correct.'] },
 { q: 'After thyroidectomy: perioral tingling, carpopedal spasm. Treatment:', options: ['IV calcium gluconate', 'Oral iron', 'KCl', 'Furosemide'], answer: 0, explain: ['Correct.', 'No.', 'No.', 'Worsens calcium loss.'] },
 { q: 'Gastric outlet obstruction with K 2.4 and repeated arrhythmias despite IV KCl. Check:', options: ['Zinc', 'Magnesium', 'Amylase', 'Cortisol'], answer: 1, explain: ['No.', 'Correct: low Mg prevents correction.', 'No.', 'Less likely.'] },
 { q: 'Alcoholic, Na 108, drowsy. Na rises to 124 in 12 h. The main danger:', options: ['Cerebral oedema', 'Osmotic demyelination', 'Hyperkalaemia', 'Pulmonary embolism'], answer: 1, explain: ['From rapid lowering.', 'Correct: rise exceeds 10 in 24 h.', 'No.', 'No.'], ref: 'European 2014' },
 { q: 'Euvolaemic, Na 127, small-cell lung cancer, few symptoms. Best first step:', options: ['0.9% saline 3 L', 'Fluid restriction', 'Demeclocycline', '3% saline infusion all day'], answer: 1, explain: ['May worsen SIADH.', 'Correct.', 'Advised against.', 'Only for severe symptoms.'], ref: 'European 2014' },
 { q: 'Cause of hyperkalaemia:', options: ['Primary hyperaldosteronism', 'Vomiting', 'Addison disease', 'Salbutamol'], answer: 2, explain: ['Low K.', 'Low K.', 'Correct.', 'Low K.'] },
 { q: 'Ca 3.7 from metastatic cancer. Initial treatment:', options: ['Furosemide first', 'Saline, calcitonin and denosumab or bisphosphonate', 'Thiazide', 'Oral calcium'], answer: 1, explain: ['Worsens dehydration.', 'Correct.', 'Raises calcium.', 'Harmful.'], ref: 'Endocrine Society 2023' },
 { q: 'U waves with flat T waves indicate:', options: ['Hyperkalaemia', 'Hypercalcaemia', 'Hypokalaemia', 'Hypermagnesaemia'], answer: 2, explain: ['Tall T.', 'Short QT.', 'Correct.', 'Block.'] },
 { q: 'A safe statement on IV potassium:', options: ['Bolus 20 mmol in arrest of AF', 'Give with anuria', 'Never by bolus; monitor above 10 mmol/h', 'Best in 50% glucose'], answer: 2, explain: ['Lethal.', 'Contraindicated.', 'Correct.', 'Lowers K further.'] },
 { q: 'Woman on magnesium sulphate: absent knee jerks, RR 8. Give:', options: ['Calcium gluconate', 'More magnesium', 'Potassium', 'Naloxone'], answer: 0, explain: ['Correct.', 'Fatal.', 'No.', 'Not opioid.'] },
 { q: 'Chronic hypernatraemia 160 should fall:', options: ['To 140 in 6 h', 'About 2 mmol/L/h', 'No more than 0.5 mmol/L/h', 'Not be treated'], answer: 2, explain: ['Cerebral oedema.', 'Too fast.', 'Correct.', 'Dangerous.'] }
]
});
