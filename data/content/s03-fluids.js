STUDY_CONTENT.add({
units: ['13cd278c46', '1adb8ee64b'],
title: 'Fluid & electrolytes; IV fluids',
verified: '2026-11-30',
guidelines: ['NICE CG174 IV fluid therapy in adults in hospital (2013, updated 2017; surveillance 2020)', 'Surviving Sepsis Campaign 2026', 'ERAS Society colorectal guideline 2025', 'European hyponatraemia guideline 2014', 'ADA/EASD consensus on hyperglycaemic crises 2024'],
sources: [
  'Lecture: Lec. 1 - Fluid and electrolytes.pdf (2014)',
  'Lecture: IV fluid.pdf (scanned note, Arabic)',
  'NICE CG174: Intravenous fluid therapy in adults in hospital',
  'Surviving Sepsis Campaign: International Guidelines 2026 (SCCM page)',
  'Gustafsson UO et al. ERAS Society recommendations 2025. Surgery 2025;184:109397',
  'Spasovski G et al. Eur J Endocrinol 2014;170:G1-47',
  'Hyperglycaemic crises in adults with diabetes: a consensus report. Diabetologia 2024;67:1455-1479'
],
lecture: [
 { h: '1. Body fluid compartments', html: `
  <p>Total body water ≈ <b>60%</b> of weight in a young man (about <b>42 L at 70 kg</b>), 50% in women, 75–80% in newborns, less in the elderly and obese. <span class="tag new">NEW</span> The lecture’s 45 L for 70 kg is a rounded figure: 60% of 70 kg is 42 L.</p>
  <table><tr><th>Compartment</th><th>Share of water</th><th>% body weight</th><th>70 kg</th></tr>
  <tr><td><b>Intracellular</b></td><td>2/3</td><td>40%</td><td>28 L</td></tr>
  <tr><td><b>Extracellular</b></td><td>1/3</td><td>20%</td><td>14 L</td></tr>
  <tr><td>– interstitial</td><td>3/4 of ECF</td><td>15%</td><td>10.5 L</td></tr>
  <tr><td>– plasma</td><td>1/4 of ECF</td><td>5%</td><td>3.5 L</td></tr></table>
  <p><b>Transcellular</b> fluid: CSF, aqueous and vitreous, gut secretions, synovial; considered separately from the main ECF.</p>
  <table><tr><th>mmol/L</th><th>Cell</th><th>Plasma</th></tr>
  <tr><td>Na⁺</td><td>10</td><td>140–145</td></tr><tr><td>K⁺</td><td>140</td><td>4</td></tr><tr><td>Mg²⁺</td><td>high (about 50 in the lecture’s units)</td><td>0.7–1.0</td></tr><tr><td>Cl⁻</td><td>4</td><td>105</td></tr><tr><td>HCO₃⁻</td><td>10</td><td>24</td></tr><tr><td>Phosphate</td><td>75</td><td>about 1–2</td></tr></table>` },
 { h: '2. Daily intake, output and requirements', html: `
  <ul><li><b>Intake</b>: drink and food 2–3 L; endogenous water of oxidation below 500 mL (1 g fat → 1 mL, carbohydrate 0.6 mL, protein 0.4 mL), more in starvation.</li>
  <li><b>Output</b>: urine about 1500 mL, skin 600–1000 mL, lungs 400 mL, faeces 60–150 mL. Minimum urine to clear solute about <b>400–500 mL/day</b>.</li>
  <li>Losses rise with fever, hot or dry air, hyperventilation, tracheostomy without humidification and diarrhoea.</li>
  <li>Infants need more per kg: larger surface area, faster metabolism, immature kidneys.</li></ul>
  <div class="box"><b>Adult maintenance (NICE CG174)</b>: water <b>25–30 mL/kg/day</b>; Na⁺, K⁺ and Cl⁻ about <b>1 mmol/kg/day each</b>; glucose <b>50–100 g/day</b> to limit starvation ketosis. <span class="tag new">NEW</span> Use 20–25 mL/kg/day in the elderly or frail, renal or cardiac failure, malnutrition with refeeding risk. The lecture’s “1–2 mmol/day” means mmol/<b>kg</b>/day.</div>` },
 { h: '3. Osmolality and fluid movement', html: `
  <ul><li>Plasma osmolality 280–300 mOsm/kg ≈ <b>2 × Na + glucose + urea</b> (mmol/L). In mg/dL: 2 Na + glucose/18 + BUN/2.8.</li>
  <li>Water moves towards the higher <b>effective</b> osmolality (tonicity). Urea crosses cells, so it raises osmolality but not tonicity.</li>
  <li><b>ECF hypertonic</b> → cells <b>shrink</b>: drowsiness, confusion, convulsions, coma, apnoea.</li>
  <li><b>ECF hypotonic</b> → cells <b>swell</b>: cerebral oedema, raised intracranial pressure.</li>
  <li><b>Capillary (Starling)</b>: hydrostatic pressure pushes out, plasma oncotic pressure (about 25 mmHg) holds in. Lecture: arteriolar end 37 − (1 + 25) = +11 out; venular end 17 − (1 + 25) = −9 in. <span class="tag new">NEW</span> The revised model stresses the endothelial glycocalyx: most filtered fluid returns by lymph, not by venular reabsorption, so colloids stay in the circulation less than classical teaching predicts, especially in sepsis.</li>
  <li>Low albumin (cirrhosis, nephrotic syndrome) lowers oncotic pressure and contributes to oedema.</li></ul>` },
 { h: '4. Control of water and sodium', html: `
  <ul><li><b>Tonicity defence = water</b>: hyperosmolality → anterior hypothalamic osmoreceptors → <b>ADH and thirst</b> → water retained, ECF diluted. Hypo-osmolality switches these off.</li>
  <li><b>Volume defence = sodium</b>: low volume → baroreceptors (ADH) and renin → angiotensin II (vasoconstriction, thirst) → <b>aldosterone</b> → Na⁺ and water retained, K⁺ lost. ANP opposes this.</li>
  <li>When both are threatened, <b>volume wins over tonicity</b>: ADH keeps rising in hypovolaemia despite falling sodium.</li>
  <li>Pain, nausea, opioids and surgery also release ADH, hence the danger of hypotonic fluid after operation.</li></ul>` },
 { h: '5. Assessing fluid status', html: `
  <table><tr><th></th><th>Depletion</th><th>Overload</th></tr>
  <tr><td>Symptoms</td><td>Thirst, weakness</td><td>Breathlessness, weight gain</td></tr>
  <tr><td>Signs</td><td>Tachycardia, postural drop, dry tongue, sunken eyes, slow capillary refill, oliguria, sunken fontanelle in infants</td><td>Raised JVP, basal crackles, sacral or ankle oedema</td></tr>
  <tr><td>Tests</td><td>Urea and haematocrit up, lactate up, concentrated urine, urinary Na below 20–30</td><td>Low haematocrit, chest X-ray congestion</td></tr></table>
  <ul><li><b>Pure water depletion</b>: cannot drink or swallow, oesophageal obstruction, pharyngeal paresis, tracheostomy (extra loss up to 500 mL). Intense thirst and hypernatraemia; circulation preserved until late because water leaves cells. Give water orally or 5% glucose.</li>
  <li><b>Water intoxication</b>: excess 5% glucose after surgery, plain-water bowel washout, TURP syndrome, SIADH (chest infection, small-cell cancer, head injury). Nausea, drowsiness, fits, coma; low Na.</li>
  <li><span class="tag new">NEW</span> <b>Severe symptoms of hyponatraemia are treated at once: 150 mL of 3% saline over 20 min</b>, repeated up to a 5 mmol/L rise; limit 10 mmol/L in the first 24 h and 8 in each later day. Fluid restriction alone is for mild or chronic cases. See the electrolyte lecture.</li>
  <li><span class="tag new">NEW</span> Responsive test: passive leg raise of 45° or a 250–500 mL bolus. NICE indicators for resuscitation: SBP &lt; 100, HR &gt; 90, capillary refill &gt; 2 s or cold peripheries, RR &gt; 20, NEWS ≥ 5.</li></ul>` },
 { h: '6. IV fluids: crystalloids & colloids', html: `
  <table><tr><th>Fluid</th><th>Na / Cl / K (mmol/L)</th><th>Distribution and use</th></tr>
  <tr><td><b>0.9% saline</b></td><td>154 / 154 / 0</td><td>ECF. Upper GI (chloride) loss, with blood, hypovolaemic hyponatraemia, TBI. Excess: hyperchloraemic acidosis, oedema</td></tr>
  <tr><td><b>Ringer’s lactate / Hartmann’s</b></td><td>130–131 / 109–111 / 4–5, Ca, lactate 28–29</td><td>ECF, balanced. <span class="tag new">NEW</span> <b>Balanced crystalloid preferred</b> in sepsis and surgery</td></tr>
  <tr><td><b>Ringer’s solution</b></td><td>≈147 / 155 / 4, Ca</td><td>No lactate, so no lactate-related cautions; high chloride like saline</td></tr>
  <tr><td><b>5% glucose</b></td><td>0</td><td>Isotonic in the bag, <b>hypotonic in the body</b>: total body water, only about 1/12 stays in plasma. Water replacement, not resuscitation</td></tr>
  <tr><td>0.18% saline + 4% glucose</td><td>31 / 31</td><td>Maintenance (with K⁺); risk of hyponatraemia</td></tr>
  <tr><td>0.45% saline</td><td>77 / 77</td><td>Hypotonic: hypernatraemia, later HHS/DKA in selected patients</td></tr>
  <tr><td>5% glucose in 0.9% saline</td><td>154 / 154</td><td>Hypertonic in the bag, isotonic in the body</td></tr>
  <tr><td><b>3% saline</b></td><td>513 / 513</td><td>Severe symptomatic hyponatraemia, raised ICP. Pull water from cells; overload risk</td></tr></table>
  <ul><li><b>Hypotonic fluids</b> are dangerous in shock, trauma, burns and raised ICP: they deplete plasma and swell the brain.</li>
  <li><b>Ringer’s lactate</b>: lactate is converted mainly in the liver (also kidney) to bicarbonate. <span class="tag new">NEW</span> It is <b>not contraindicated by raised lactate in shock, by its small potassium content (4–5 mmol/L) in renal impairment, or by mild liver disease</b>. Avoid in severe liver failure, severe metabolic alkalosis, severe TBI (slightly hypotonic) and in the blood line.</li>
  <li><span class="tag new">NEW</span> <b>DKA starts with isotonic saline or balanced crystalloid</b> 500–1000 mL/h for 2–4 h in adults without heart or kidney disease, not a hypotonic fluid.</li>
  <li><b>Colloids</b> contain large molecules that stay longer in plasma: albumin, gelatin, dextran, starch. Adverse effects: dilutional coagulopathy, crossmatch interference (dextran), anaphylaxis, renal injury (starch). <span class="tag new">NEW</span> <b>SSC 2026: crystalloid first; strong recommendations against starch and gelatin.</b> Albumin is reserved, e.g. cirrhosis or after large crystalloid volumes; avoid in TBI.</li>
  <li><b>Albumin</b> cautions: overload in heart failure or severe anaemia, hypersensitivity. Stop ACE inhibitors 24 h before large infusions such as plasma exchange (flushing, hypotension). If reaction: stop, keep the line with saline, monitor and treat.</li></ul>` },
 { h: '7. Venous access', html: `
  <ul><li>Flow is proportional to the <b>fourth power of radius</b> and inversely to length (Poiseuille): short 14–16 G cannula beats a long central lumen.</li>
  <li>Sites: forearm and antecubital fossa; intraosseous (proximal tibia, humerus) when veins fail; central for vasopressors, irritants, parenteral nutrition and long therapy, using <b>ultrasound guidance</b> and full barrier asepsis.</li>
  <li>Peripheral complications: phlebitis, extravasation, infection. Central: pneumothorax, arterial puncture, air embolism, line sepsis, thrombosis.</li></ul>` },
 { h: '8. Prescribing: the 5 Rs', html: `
  <ol><li><b>Resuscitation</b>: <b>500 mL crystalloid (Na 130–154 mmol/L) in less than 15 min</b>, reassess, repeat. After 2000 mL seek expert help. Sepsis hypoperfusion: at least 30 mL/kg in the first 3 h (SSC 2026 suggestion).</li>
  <li><b>Routine maintenance</b>: 25–30 mL/kg/day etc. as above.</li>
  <li><b>Replacement</b> of ongoing losses with fluid of similar composition (vomit: saline + K⁺; diarrhoea, fistula, ileostomy: balanced + K⁺).</li>
  <li><b>Redistribution</b>: oedema, third space, sepsis, refeeding; get help.</li>
  <li><b>Reassessment</b> daily: examination, balance chart, U&amp;E, weight twice weekly. Stop IV fluid as soon as the patient drinks.</li></ol>
  <p><span class="tag new">NEW</span> The lecture’s postoperative regimen (2 L of 5% dextrose only on day 0, then 2 L dextrose + 1 L saline, K⁺ from day 3) is <b>unsafe by current standards</b> because salt-free fluid with high ADH causes hyponatraemia. Use balanced crystalloid, early drinking, and a <b>slightly positive balance with weight gain no more than 1–2.5 kg</b> (ERAS 2025). Add potassium by blood level and urine output.</p>` }
],
summary: [
 { h: 'Numbers', points: ['TBW 60%: ICF 40%, ECF 20% (interstitial 15, plasma 5).', 'Maintenance: 25–30 mL/kg; Na, K, Cl 1 mmol/kg; glucose 50–100 g per day.', 'Bolus 500 mL in < 15 min; help after 2 L.', 'Osmolality = 2Na + glucose + urea (280–300).'] },
 { h: 'Choices', points: ['Balanced crystalloid first; saline for vomiting, TBI and with blood.', 'No starch or gelatin. 5% glucose is water, not resuscitation.'] }
],
updates: [
 { text: 'Salt-free 5% dextrose on the day of surgery causes hyponatraemia; use balanced crystalloid.', ref: 'ERAS 2025' },
 { text: 'Colloids (dextran, gelatin, starch) are no longer used for routine resuscitation.', ref: 'SSC 2026' },
 { text: 'Symptomatic severe water intoxication needs hypertonic saline, not only water restriction.', ref: 'European guideline 2014' },
 { text: 'Ringer’s lactate is usable in shock with high lactate and in most renal patients.', ref: 'SSC 2026 (balanced crystalloids suggested)' },
 { text: 'DKA: isotonic fluid first.', ref: 'ADA/EASD 2024' },
 { text: 'Daily sodium and potassium needs are per kg.', ref: 'NICE CG174' }
],
flashcards: [
 { q: 'TBW of a 70 kg man?', a: 'About 42 L (60%).' }, { q: 'ICF and ECF as % body weight?', a: '40% and 20%.' }, { q: 'Plasma volume % weight?', a: '5%.' }, { q: 'Transcellular fluids?', a: 'CSF, eye fluids, gut secretions, synovial.' },
 { q: 'Minimum daily urine output?', a: 'About 400–500 mL.' }, { q: 'Water from 1 g fat, carbohydrate, protein?', a: '1, 0.6, 0.4 mL.' }, { q: 'Maintenance water in adults?', a: '25–30 mL/kg/day.', ref: 'NICE CG174' }, { q: 'Maintenance Na, K, Cl?', a: 'About 1 mmol/kg/day each.', ref: 'NICE CG174' }, { q: 'Maintenance glucose?', a: '50–100 g/day.', ref: 'NICE CG174' }, { q: 'Maintenance in the frail or cardiac patient?', a: '20–25 mL/kg/day.', ref: 'NICE CG174' },
 { q: 'Resuscitation bolus?', a: '500 mL crystalloid (Na 130–154) in < 15 min.', ref: 'NICE CG174' }, { q: 'When to seek help during resuscitation?', a: 'After 2000 mL.', ref: 'NICE CG174' }, { q: '5 Rs?', a: 'Resuscitation, Routine maintenance, Replacement, Redistribution, Reassessment.' }, { q: 'Na and Cl in 0.9% saline?', a: '154 each.' }, { q: 'K in Ringer’s lactate?', a: '4–5 mmol/L.' }, { q: 'Na in 3% saline?', a: '513 mmol/L.' }, { q: 'Fraction of 5% glucose staying in plasma?', a: 'About 1/12.' }, { q: 'Complication of excess 0.9% saline?', a: 'Hyperchloraemic metabolic acidosis.' }, { q: 'Osmolality formula (mmol/L)?', a: '2 Na + glucose + urea.' }, { q: 'Hypotonic ECF does what to cells?', a: 'Swells them (cerebral oedema).' }, { q: 'Organ sensing tonicity?', a: 'Anterior hypothalamic osmoreceptors.' }, { q: 'TURP syndrome?', a: 'Absorption of hypotonic irrigant with dilutional hyponatraemia.' }, { q: 'SSC 2026 on starch and gelatin?', a: 'Recommends against both.', ref: 'SSC 2026' }, { q: 'Fluid for a patient with prolonged vomiting?', a: '0.9% saline + KCl.' }, { q: 'Cannula flow law?', a: 'Poiseuille: radius⁴ / length.' }
],
mcqs: [
 { q: 'A 70 kg man gets 1 L of 5% glucose. About how much remains in plasma?', options: ['1000 mL', '500 mL', '250 mL', '80 mL'], answer: 3, explain: ['No.', 'No.', 'This is about the share of isotonic saline.', 'Correct: about 1/12.'] },
 { q: 'Maintenance for a 60 kg adult:', options: ['1.5–1.8 L water, 60 mmol Na, 60 mmol K', '3 L water, 300 mmol Na', '1 L saline only', '4 L Ringer’s'], answer: 0, explain: ['Correct: 25–30 mL/kg and 1 mmol/kg.', 'Excess.', 'No potassium or glucose.', 'Excess.'], ref: 'NICE CG174' },
 { q: 'Hypotensive patient with gut perforation. First fluid:', options: ['5% glucose 500 mL', 'Balanced crystalloid 500 mL in under 15 min', 'Dextran 1 L', '0.18% saline'], answer: 1, explain: ['Not a plasma expander.', 'Correct.', 'Harmful.', 'Hypotonic.'], ref: 'NICE CG174' },
 { q: 'Two days after surgery on 3 L/day of 5% dextrose, a woman has a seizure with Na 112. Treat with:', options: ['Fluid restriction alone', '0.9% saline 100 mL/h', '150 mL of 3% saline over 20 min', 'Furosemide alone'], answer: 2, explain: ['Too slow.', 'Too weak.', 'Correct.', 'Not adequate.'], ref: 'European guideline 2014' },
 { q: 'SSC 2026 recommendation for sepsis resuscitation:', options: ['Starch', 'Gelatin', 'Dextran', 'Crystalloid, balanced suggested'], answer: 3, explain: ['Recommended against.', 'Recommended against.', 'Not used.', 'Correct.'], ref: 'SSC 2026' },
 { q: 'Large volumes of 0.9% saline cause:', options: ['Metabolic alkalosis', 'Hyperchloraemic acidosis', 'Hypochloraemia', 'High anion gap acidosis'], answer: 1, explain: ['Opposite.', 'Correct.', 'Opposite.', 'Gap is normal.'] },
 { q: 'Fluid to avoid in severe head injury:', options: ['0.9% saline', '3% saline', '5% glucose', 'Packed cells'], answer: 2, explain: ['Preferred.', 'Used for raised ICP.', 'Correct: worsens oedema.', 'Not a problem.'] },
 { q: 'Fastest infusion is through:', options: ['A 16 cm triple-lumen line', 'A 22 G cannula', 'A short 14 G cannula', 'A PICC'], answer: 2, explain: ['Long, narrow.', 'Narrow.', 'Correct.', 'Very long.'] },
 { q: 'Pure water depletion first causes:', options: ['Shock', 'Intense thirst with hypernatraemia', 'Hyponatraemia', 'Oedema'], answer: 1, explain: ['Late.', 'Correct.', 'Opposite.', 'No.'] },
 { q: 'ERAS 2025 fluid goal after colorectal surgery:', options: ['Zero balance strictly', 'Positive 6 L', 'Slightly positive, weight gain ≤ 2.5 kg', 'No fluid for 48 h'], answer: 2, explain: ['Associated with kidney injury.', 'Overload.', 'Correct.', 'No.'], ref: 'ERAS 2025' },
 { q: 'Ringer’s lactate and blood through one line is avoided because of:', options: ['Potassium', 'Lactate', 'Sodium', 'Calcium'], answer: 3, explain: ['Small amount.', 'Not the reason.', 'No.', 'Correct: binds citrate, clots.'] }
]
});
