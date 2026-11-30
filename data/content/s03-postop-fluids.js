STUDY_CONTENT.add({
units: ['5e7d698cc4'],
title: 'Post-operative fluid therapy',
verified: '2026-11-30',
guidelines: ['ERAS Society colorectal guideline 2025', 'NICE CG174 (2013, updated 2017)', 'AAP maintenance IV fluids in children 2018', 'RELIEF trial'],
sources: [
  'Lecture: Post operative fluid therapy .pdf',
  'Gustafsson UO et al. Guidelines for perioperative care in elective colorectal surgery: ERAS Society recommendations 2025. Surgery 2025;184:109397',
  'NICE CG174: Intravenous fluid therapy in adults in hospital',
  'American Academy of Pediatrics: Maintenance Intravenous Fluids in Children. Pediatrics 2018',
  'RELIEF trial: restrictive versus liberal fluid therapy for major abdominal surgery (with published commentary)'
],
lecture: [
 { h: '1. The stress response', html: `
  <p>Surgery, anaesthesia, trauma, burns and haemorrhage trigger a neuro-endocrine, metabolic and inflammatory response <b>proportional to the injury</b>. It helps survival but, if excessive, prolongs recovery.</p>
  <ul><li><b>Catabolic phase</b>: usually 48–72 h. Water retention (oliguria), sodium retention, loss of protein (negative nitrogen balance), potassium loss.</li>
  <li><b>Anabolic phase</b>: diuresis, sodium excretion, positive nitrogen balance, potassium moves back into cells.</li></ul>
  <p>Corrections: the lecture’s “positive <i>hydrogen</i> balance” means positive <b>water</b> balance. <span class="tag new">NEW</span> Minimally invasive surgery, regional analgesia, warming and <b>ERAS</b> pathways reduce the response.</p>` },
 { h: '2. ADH, aldosterone and oliguria', html: `
  <ul><li><b>ADH</b>: released by pain, nausea, opioids, hypovolaemia and hypotension as well as by osmolality; acts on the <b>collecting duct</b> (and late distal tubule). SIADH-like state is common even with adequate replacement.</li>
  <li><b>Aldosterone</b>: low renal perfusion → <b>renin → angiotensin II</b>; also <b>hyperkalaemia and ACTH acting on the adrenal cortex</b>. <span class="tag new">NEW</span> The lecture’s “via ACTH” for renal flow and “direct effect on <i>renal</i> cortex” are errors: renin links renal flow, and potassium acts on the <b>adrenal</b> cortex.</li>
  <li>Sodium excretion is very low for 24–72 h even if salt is given.</li></ul>
  <div class="box"><span class="tag new">NEW</span> <b>Oliguria is not automatically “just ADH”.</b> Below 0.5 mL/kg/h: check catheter, observations, bleeding, sepsis, drains and bladder scan. If hypovolaemic give a 250–500 mL bolus and reassess. If the patient is well, warm and euvolaemic with a normal lactate, a low output on the first night alone does not need litres of fluid.</div>` },
 { h: '3. Catabolism', html: `
  <ul><li><b>Protein</b>: cortisol, catecholamines, glucagon and cytokines break down muscle; urinary urea, ammonia, sulphate, K⁺, Mg²⁺ and phosphate rise. The lecture’s 500–1000 g is the order of <b>lean tissue</b> lost per day in major injury, not pure protein.</li>
  <li><b>Fat</b>: up to 500 g/day; excessive breakdown causes ketosis.</li>
  <li><b>Carbohydrate</b>: liver glycogen used within about 24 h, then gluconeogenesis from amino acids; <b>insulin resistance</b> and hyperglycaemia.</li>
  <li><b>Endogenous water</b> from oxidation plus ADH causes dilutional <b>hyponatraemia</b>; shift of Na⁺ into cells adds to it.</li>
  <li><span class="tag new">NEW</span> Catabolism is <b>not prevented by plasma proteins</b>. It is limited by <b>early feeding within 24 h</b>, oral supplements, mobilisation, good analgesia and glucose control.</li></ul>` },
 { h: '4. Preoperative preparation', html: `
  <ul><li><span class="tag new">NEW</span> <b>Clear fluids until 2 h</b> before anaesthesia (solids 6 h); arrive hydrated and correct electrolyte deficits. No prolonged fasting.</li>
  <li>Carbohydrate drink: may improve insulin sensitivity but <b>no proven clinical advantage over short fasting</b> (ERAS 2025: now weak).</li>
  <li>Bowel preparation alone is not routine for colonic surgery (it dehydrates).</li></ul>` },
 { h: '5. Maintenance fluid', html: `
  <table><tr><th></th><th>Lecture</th><th>Current</th></tr>
  <tr><td>Adult water</td><td>30 mL/kg/day</td><td><b>25–30 mL/kg/day</b>; 20–25 if frail, cardiac or renal</td></tr>
  <tr><td>Adult Na⁺</td><td>1 mmol/kg</td><td>about 1 mmol/kg</td></tr>
  <tr><td>Adult K⁺</td><td>None for 3 days</td><td><span class="tag new">NEW</span> <b>about 1 mmol/kg/day once urine flows and K⁺ is not raised</b>; check daily</td></tr>
  <tr><td>Glucose</td><td>–</td><td>50–100 g/day</td></tr>
  <tr><td>Child water</td><td>60 “mmol”/kg (means mL)</td><td><span class="tag new">NEW</span> Holliday–Segar: <b>100 mL/kg first 10 kg, 50 next 10, 20 thereafter</b>; often restricted after surgery because of ADH</td></tr>
  <tr><td>Child type</td><td>1/5 saline-glucose</td><td><span class="tag new">NEW</span> <b>Isotonic fluid with glucose and KCl</b>, 28 days–18 years (AAP 2018). Hypotonic fluid causes fatal hyponatraemia</td></tr></table>
  <ul><li><span class="tag new">NEW</span> <b>ERAS 2025: slightly positive balance, weight gain limited to 1–2.5 kg; use balanced crystalloid.</b> Avoid 0.9% saline for routine replacement.</li>
  <li><span class="tag new">NEW</span> Strict “zero balance” is no longer the goal: it increases <b>acute kidney injury</b> (RELIEF). Overload causes ileus, leak, pulmonary oedema and longer stay.</li>
  <li>Stop IV fluid when the patient drinks; early oral intake is the best maintenance.</li></ul>` },
 { h: '6. Replacing losses', html: `
  <p>Replace <b>volume for volume</b>, in addition to maintenance, with fluid of similar composition:</p>
  <table><tr><th>Loss</th><th>Na / K / Cl / HCO₃ (about, mmol/L)</th><th>Replace with</th></tr>
  <tr><td>Gastric</td><td>20–60 / 14 / 140 / 0, H⁺ 60–80</td><td><b>0.9% saline + KCl</b></td></tr>
  <tr><td>Bile</td><td>145 / 5 / 105 / 30</td><td>Balanced crystalloid</td></tr>
  <tr><td>Pancreatic</td><td>125–138 / 8 / 56 / 85</td><td>Balanced ± bicarbonate</td></tr>
  <tr><td>Small bowel, new ileostomy</td><td>100–140 / 4–5 / 75–125 / 0–30</td><td>Balanced + K⁺, Mg²⁺; oral rehydration solution, not plain water</td></tr>
  <tr><td>Diarrhoea</td><td>30–140 / 30–70</td><td>Balanced + KCl</td></tr></table>
  <ul><li><b>Third space</b> (ileus, obstruction, peritonitis): replace by clinical response. <span class="tag new">NEW</span> Fixed large “third-space allowances” during routine surgery are abandoned.</li>
  <li><b>Fever</b>: extra insensible loss about 10–12% per °C. The lecture’s 250 mL of 1/5 glucose-saline per 1 °C is an approximation; prefer oral water or include it in maintenance, checking sodium.</li>
  <li>Sweating, hot rooms and tachypnoea increase loss. <b>Blood</b>: by Hb threshold and bleeding.</li></ul>` },
 { h: '7. Monitoring', html: `
  <ul><li>Daily: pulse, BP, capillary refill, JVP, chest, oedema, <b>weight</b>, balance chart, U&amp;E, Mg in high losses.</li>
  <li>Aim for urine ≥ 0.5 mL/kg/h. <span class="tag new">NEW</span> Remove urinary catheter <b>within 24 h after colonic and 48 h after rectal</b> uncomplicated minimally invasive surgery.</li>
  <li><span class="tag new">NEW</span> No routine postoperative nasogastric tube or drain; reinsert NGT for vomiting.</li>
  <li><span class="tag new">NEW</span> Goal-directed haemodynamic therapy: mainly for high-risk patients and major surgery. Treat anaesthetic vasodilatation with vasopressor, not endless fluid.</li>
  <li><b>Overload</b>: breathless, crackles, oedema, weight up → stop fluid, oxygen, diuretic. <b>Hyponatraemia</b>: headache, vomiting, confusion → urgent Na; fits: 150 mL of 3% saline.</li></ul>` }
],
summary: [
 { h: 'Response', points: ['Catabolic phase 48–72 h: water and Na retained, K and N lost.', 'ADH: collecting duct. Aldosterone: renin–angiotensin, K⁺ and ACTH on the adrenal.'] },
 { h: 'Prescription', points: ['25–30 mL/kg water; 1 mmol/kg Na, K; glucose 50–100 g.', 'Balanced crystalloid; weight gain ≤ 1–2.5 kg; drink and feed within 24 h.', 'Children: isotonic + glucose + KCl.', 'Gastric loss: saline + KCl; others: balanced.'] }
],
updates: [
 { text: 'Strict restriction in the first 3 days is replaced by slightly positive balance with weight gain ≤ 2.5 kg.', ref: 'ERAS 2025' },
 { text: 'Potassium should not be withheld automatically for 3 days.', ref: 'NICE CG174' },
 { text: 'Hypotonic 1/5 saline in children is unsafe: use isotonic fluid.', ref: 'AAP 2018' },
 { text: 'Oliguria must be assessed for hypovolaemia, bleeding, sepsis and obstruction.', ref: 'NICE CG174 (assessment principle)' },
 { text: 'Plasma protein infusion does not prevent catabolism; early feeding does help recovery.', ref: 'ERAS 2025' },
 { text: 'Aldosterone regulation corrected: renin for renal flow; potassium acts on the adrenal cortex.', ref: 'Correction' }
],
flashcards: [
 { q: 'Duration of the catabolic phase?', a: '48–72 h.' }, { q: 'Three features of the catabolic phase?', a: 'Oliguria, sodium retention, negative nitrogen balance.' }, { q: 'Site of action of ADH?', a: 'Collecting duct.' }, { q: 'Non-osmotic stimuli for ADH?', a: 'Pain, nausea, opioids, hypovolaemia.' }, { q: 'Stimuli for aldosterone?', a: 'Angiotensin II, hyperkalaemia, ACTH.' }, { q: 'Main catabolic hormone?', a: 'Cortisol (with catecholamines, glucagon).' }, { q: 'Why hyponatraemia after surgery?', a: 'ADH + hypotonic fluid + endogenous water.' }, { q: 'Adult maintenance water?', a: '25–30 mL/kg/day.', ref: 'NICE CG174' }, { q: 'Adult maintenance K?', a: 'About 1 mmol/kg/day when urine flows.', ref: 'NICE CG174' }, { q: 'Holliday–Segar?', a: '100, 50, 20 mL/kg per day for 10/10/rest kg.' }, { q: 'Maintenance for a 25 kg child?', a: '1600 mL/day (1000 + 500 + 100).' }, { q: 'Fluid type for children?', a: 'Isotonic with glucose and KCl.', ref: 'AAP 2018' }, { q: 'ERAS 2025 weight gain limit?', a: '1–2.5 kg.', ref: 'ERAS 2025' }, { q: 'Why not strict zero balance?', a: 'More acute kidney injury.', ref: 'ERAS 2025' }, { q: 'Clear fluids before surgery until?', a: '2 h.', ref: 'ERAS 2025' }, { q: 'Early feeding when?', a: 'Within 24 h.', ref: 'ERAS 2025' }, { q: 'Replace gastric loss with?', a: '0.9% saline + KCl.' }, { q: 'Replace ileostomy loss with?', a: 'Balanced crystalloid + K/Mg; oral rehydration solution.' }, { q: 'Secretion richest in bicarbonate?', a: 'Pancreatic.' }, { q: 'Insensible loss per °C fever?', a: 'About 10–12% more.' }, { q: 'Oliguria threshold?', a: '< 0.5 mL/kg/h.' }, { q: 'Catheter removal after colonic MIS?', a: 'Within 24 h.', ref: 'ERAS 2025' }, { q: 'Catheter removal after rectal MIS?', a: 'Within 48 h.', ref: 'ERAS 2025' }, { q: 'Routine NGT after colorectal surgery?', a: 'No.', ref: 'ERAS 2025' }
],
mcqs: [
 { q: 'Day 1 after colectomy, the preferred fluid strategy is:', options: ['5 L saline', 'Strict zero balance', 'Slightly positive balance with balanced crystalloid and drinking', '5% dextrose only'], answer: 2, explain: ['Overload.', 'More AKI.', 'Correct.', 'Hyponatraemia.'], ref: 'ERAS 2025' },
 { q: 'Daily maintenance of a 25 kg child (Holliday–Segar):', options: ['1000 mL', '1600 mL', '2500 mL', '750 mL'], answer: 1, explain: ['First 10 kg only.', 'Correct.', 'Too much.', 'Too little.'] },
 { q: 'Best maintenance fluid type for a child after appendicectomy:', options: ['0.18% saline', '5% glucose', 'Isotonic crystalloid with glucose and KCl', '3% saline'], answer: 2, explain: ['Hyponatraemia.', 'Hyponatraemia.', 'Correct.', 'No.'], ref: 'AAP 2018' },
 { q: 'Nasogastric losses of 1.5 L are best replaced by:', options: ['0.9% saline with KCl', '5% glucose', 'Bicarbonate', 'Gelatin'], answer: 0, explain: ['Correct.', 'No chloride.', 'Worsens alkalosis.', 'No.'] },
 { q: 'Six hours after laparotomy: urine 15 mL/h, pulse 122, BP 92/60, distended abdomen. Best step:', options: ['Reassure, ADH effect', 'Furosemide', 'Resuscitate and look for bleeding', 'Restrict water'], answer: 2, explain: ['Dangerous.', 'Worsens hypovolaemia.', 'Correct.', 'Harmful.'] },
 { q: 'Aldosterone is released directly from the adrenal by:', options: ['Hypokalaemia', 'Hyperkalaemia and angiotensin II', 'ANP', 'Low cortisol'], answer: 1, explain: ['Inhibits.', 'Correct.', 'Inhibits.', 'No.'] },
 { q: 'Not a feature of the catabolic phase:', options: ['Negative nitrogen balance', 'Sodium retention', 'Potassium loss', 'Brisk diuresis'], answer: 3, explain: ['Feature.', 'Feature.', 'Feature.', 'Correct: belongs to the anabolic phase.'] },
 { q: 'Pancreatic fistula loss mainly causes:', options: ['Metabolic alkalosis', 'Normal-gap metabolic acidosis', 'Hypernatraemia', 'Respiratory acidosis'], answer: 1, explain: ['Gastric loss.', 'Correct.', 'No.', 'No.'] },
 { q: 'RELIEF trial: restrictive versus liberal fluid caused more:', options: ['Acute kidney injury', 'Pulmonary embolism', 'Stroke', 'Deafness'], answer: 0, explain: ['Correct.', 'No.', 'No.', 'No.'], ref: 'RELIEF' },
 { q: 'A well patient may drink clear fluids before anaesthesia until:', options: ['12 h', '8 h', '6 h', '2 h'], answer: 3, explain: ['Outdated.', 'Outdated.', 'For solids.', 'Correct.'], ref: 'ERAS 2025' },
 { q: 'Postoperative potassium:', options: ['Never for 3 days', 'About 1 mmol/kg/day if urine flows and level is not high', '200 mmol bolus', 'Only after 7 days'], answer: 1, explain: ['Outdated rule.', 'Correct.', 'Lethal.', 'No.'], ref: 'NICE CG174' }
]
});
