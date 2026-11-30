STUDY_CONTENT.add({
units: ['728871e0f0'],
title: 'Blood transfusion',
verified: '2026-11-30',
guidelines: ['AABB red cell guideline 2023', 'AABB/ICTMG platelet guideline 2025', 'NICE NG24 (cryoprecipitate and platelet points)', 'BCSH/BSH acute transfusion reactions guideline (2012 text)', 'TRALI redefinition 2019', 'European trauma bleeding guideline 2023'],
sources: [
  'Lecture: Lec. 4 - Blood transfusion.pdf (2014)',
  'Carson JL et al. Red Blood Cell Transfusion: 2023 AABB International Guidelines. JAMA 2023;330:1892-1902',
  'AABB/ICTMG Platelet Transfusion International Clinical Practice Guidelines. JAMA 2025',
  'NICE NG24 Blood transfusion',
  'BCSH Guideline on the investigation and management of acute transfusion reactions (2012; read in full. A newer BSH edition exists but its text could not be opened)',
  'Consensus redefinition of TRALI (Delphi panel), Transfusion 2019; SHOT pulmonary complications chapter 2024',
  'NHS Lothian: Blood components and storage and handling requirements; Australian Lifeblood storage table',
  'Rossaint R et al. Crit Care 2023;27:80'
],
lecture: [
 { h: '1. Types of transfusion and blood conservation', html: `
  <ul><li><b>Allogeneic</b> (heterologous, homologous): from another person.</li>
  <li><b>Autologous</b>: the patient’s own blood, avoiding infection and alloimmunisation.
   <ul><li><b>Preoperative autologous donation</b>: 2–6 units over days to weeks with iron. <span class="tag new">NEW</span> No longer routine: it causes preoperative anaemia and wastes units; kept for rare antibodies.</li>
   <li><b>Intraoperative cell salvage</b>: collected, filtered, washed and returned. <span class="tag new">NEW</span> The main autologous method today, with tranexamic acid, when substantial loss is expected.</li>
   <li><b>Acute normovolaemic haemodilution</b>: 1–2 units drawn at the start of surgery and replaced by fluid, returned at the end. Limited modern use.</li></ul></li>
  <li><span class="tag new">NEW</span> <b>Patient blood management</b>: find and treat iron deficiency before surgery, reduce operative loss, and transfuse by threshold, one unit at a time with reassessment.</li></ul>` },
 { h: '2. Blood groups & compatibility', html: `
  <table><tr><th></th><th>A</th><th>B</th><th>AB</th><th>O</th></tr>
  <tr><td>Red cell antigen</td><td>A</td><td>B</td><td>A and B</td><td>none</td></tr>
  <tr><td>Plasma antibody</td><td>anti-B</td><td>anti-A</td><td>none</td><td>anti-A and anti-B</td></tr>
  <tr><td>Frequency (lecture)</td><td>40%</td><td>11%</td><td>4%</td><td>45%</td></tr>
  <tr><td>Can receive red cells</td><td>A, O</td><td>B, O</td><td><b>AB</b>, A, B, O</td><td>O only</td></tr>
  <tr><td>Can receive plasma</td><td>A, AB</td><td>B, AB</td><td>AB only</td><td>any</td></tr></table>
  <ul><li>ABO antibodies occur naturally (mainly IgM), so a first mismatched transfusion is dangerous.</li>
  <li><b>RhD</b>: anti-D (IgG) forms only after exposure by transfusion or fetal blood. About 85% of Caucasians and 99% of Asians are D-positive. D-negative girls and women who may become pregnant must receive D-negative (and K-negative where policy requires) cells.</li>
  <li><b>Crossmatch</b>: major = recipient plasma against donor cells. Minor = recipient cells against donor plasma, now replaced by antibody screening of donors. Full crossmatch takes about 45 min. <span class="tag new">NEW</span> If two valid group samples and the antibody screen are negative, <b>electronic issue</b> releases group-compatible blood in minutes.</li>
  <li><b>Emergency order</b>: O-negative at once → group-specific uncrossmatched (about 10–15 min) → crossmatched. O RhD-positive is acceptable for men and older women.</li></ul>` },
 { h: '3. Storage and the stored-blood lesion', html: `
  <ul><li>Anticoagulant-preservatives: CPD 21 days; CPDA-1 35 days. Heparinised blood hours only (historical). <span class="tag new">NEW</span> Modern red cells are suspended in <b>additive solution (SAG-M)</b>: shelf life <b>35 days (UK)</b> to 42 days, at <b>2–6 °C</b>.</li>
  <li>With storage: pH falls, lactate and <b>potassium rise</b>, glucose, bicarbonate and <b>2,3-DPG fall</b>, free Hb rises; platelets and factors V and VIII are lost.</li>
  <li>Low 2,3-DPG <b>increases</b> Hb affinity for oxygen (curve to the left) and releases less to tissue. It recovers within a day or so after transfusion. Normal 2,3-DPG lowers affinity.</li></ul>` },
 { h: '4. Blood components', html: `
  <table><tr><th>Component</th><th>Storage</th><th>Use</th></tr>
  <tr><td><b>Red cells</b></td><td>2–6 °C, 35–42 days. Complete within 4 h of leaving the fridge</td><td>Restore oxygen carrying. 1 unit raises Hb by about 1 g/dL in an adult</td></tr>
  <tr><td><b>Platelets</b></td><td><span class="tag new">NEW</span> <b>20–24 °C with agitation, 5–7 days. Never frozen or refrigerated in routine practice</b> (lecture: −20 °C, 12 h is wrong)</td><td>Thrombocytopenia or platelet dysfunction</td></tr>
  <tr><td><b>FFP</b></td><td>≤ −25 °C, 12–36 months depending on country</td><td>Multiple factor deficiency with bleeding, massive transfusion, plasma exchange (TTP). Usual dose 15 mL/kg</td></tr>
  <tr><td><b>Cryoprecipitate</b></td><td>Frozen like FFP. After thawing keep at room temperature</td><td><b>Fibrinogen</b>, VIII, vWF, XIII. Adult dose <b>2 pools</b>: consider if clinically significant bleeding and fibrinogen below 1.5 g/L</td></tr>
  <tr><td><b>Factor concentrates, PCC</b></td><td>Fridge or room temperature</td><td>Haemophilia A (VIII), B (IX); PCC for warfarin reversal (II, VII, IX, X)</td></tr>
  <tr><td><b>Whole blood</b></td><td>2–6 °C</td><td>Mostly replaced by components. <span class="tag new">NEW</span> Low-titre group O whole blood has returned in some trauma systems</td></tr></table>
  <ul><li><span class="tag new">NEW</span> FFP and cryoprecipitate are <b>not</b> first choice for haemophilia: use specific (recombinant) concentrate. Cryoprecipitate contains <b>no useful factor VII</b> (lecture error), and “factor IIX deficiency” means factor VIII.</li>
  <li>FFP is not for volume replacement, nutrition or correction of a mildly raised INR without bleeding. It takes time to thaw (about 20–30 min).</li>
  <li>Special products: <b>irradiated</b> cells prevent graft-versus-host disease; leucodepleted cells reduce febrile reactions and CMV.</li></ul>` },
 { h: '5. When to transfuse', html: `
  <table><tr><th>Red cells (AABB 2023)</th><th>Hb threshold</th></tr>
  <tr><td>Stable hospital adults; haemato-oncology</td><td><b>below 7 g/dL</b></td></tr>
  <tr><td>Cardiac surgery</td><td>7.5 g/dL</td></tr>
  <tr><td>Orthopaedic surgery, pre-existing cardiovascular disease</td><td><b>8 g/dL</b></td></tr>
  <tr><td>Stable critically ill child (no haemoglobinopathy, cyanotic heart disease or severe hypoxaemia)</td><td>7 g/dL</td></tr></table>
  <table><tr><th><span class="tag new">NEW</span> Platelets (AABB/ICTMG 2025)</th><th>Transfuse below (× 10⁹/L)</th></tr>
  <tr><td>Chemotherapy or allogeneic transplant, not bleeding; consumptive, no major bleeding</td><td><b>10</b></td></tr>
  <tr><td>Central line at compressible site</td><td>10</td></tr>
  <tr><td>Lumbar puncture; low-risk interventional radiology</td><td><b>20</b></td></tr>
  <tr><td>Major non-neuraxial surgery; high-risk interventional radiology</td><td><b>50</b></td></tr>
  <tr><td>Neonate, consumptive, no major bleeding</td><td>25</td></tr>
  <tr><td>Bleeding trauma patient / with TBI</td><td>50 / 100 (European 2023)</td></tr></table>
  <p>Not recommended: prophylactic platelets in dengue without major bleeding, in aplastic anaemia or autologous transplant without bleeding, or in non-thrombocytopenic cardiac surgery without major haemorrhage.</p>
  <p>Classic indications still valid: severe acute blood loss, major surgery or burns with large red cell loss, severe symptomatic anaemia, thrombocytopenia with bleeding, and clotting-factor deficiency.</p>` },
 { h: '6. Giving a transfusion safely', html: `
  <ol><li>Valid indication, consent and prescription.</li>
  <li><b>Positive patient identification</b> at sampling and at the bedside. Most fatal ABO errors are clerical.</li>
  <li>Check bag, group, expiry, leaks and colour.</li>
  <li>Use a giving set with a 170–200 µm filter. <b>0.9% saline only</b> in the same line; no Ringer’s lactate (calcium clots citrate) and no dextrose (haemolysis).</li>
  <li>Observations before, <b>15 min after starting</b> and at the end. Red cells: start within 30 min of leaving the fridge, finish within 4 h.</li>
  <li>Warm blood if rapid or massive. <span class="tag new">NEW</span> Screen for overload risk (heart or renal failure, low body weight, age over 70): one unit slowly, with a diuretic if needed.</li></ol>` },
 { h: '7. Massive transfusion and its complications', html: `
  <p><b>Definitions</b>: one blood volume (about 10 units) in 24 h; <b>half a blood volume in 3 h</b>; <span class="tag new">NEW</span> practical triggers are ≥ 4 units in 1 h with ongoing need. The lecture’s half volume in 1 h is stricter.</p>
  <table><tr><th>Complication</th><th>Action</th></tr>
  <tr><td>Coagulopathy (dilution, consumption)</td><td>Plasma:red cells ≥ 1:2, fibrinogen if ≤ 1.5 g/L, platelets, tranexamic acid within 3 h of trauma</td></tr>
  <tr><td>Hypothermia</td><td>Blood warmer, active warming</td></tr>
  <tr><td><b>Hypocalcaemia</b> (citrate)</td><td>Ionised Ca guided calcium chloride (or gluconate)</td></tr>
  <tr><td><b>Hyperkalaemia</b></td><td>ECG, fresher blood in neonates or renal failure, standard treatment. Hypokalaemia may follow later</td></tr>
  <tr><td>Metabolic acidosis, then <b>alkalosis</b></td><td>Citrate is metabolised to bicarbonate; acidosis usually means poor perfusion</td></tr>
  <tr><td>Overload, high O₂ affinity, infection, air embolism, thrombosis</td><td>Monitor, prevent</td></tr></table>` },
 { h: '8. Transfusion reactions', html: `
  <div class="box"><b>Any new symptom: STOP the transfusion, keep the line open with saline, ABC, recheck patient and bag identity, inspect the bag.</b> Treat by symptoms and signs; do not wait for tests.</div>
  <table><tr><th>Reaction</th><th>Timing and features</th><th>Treatment</th></tr>
  <tr><td><b>Acute haemolytic (ABO)</b></td><td>Minutes. Fever, chills, chest or loin pain, hypotension, dark urine, DIC, renal failure; bleeding and hypotension if anaesthetised</td><td>Stop, fluids and oxygen, maintain urine output, return bag, repeat group and DAT, FBC, clotting, renal function; ICU; treat DIC. Vasopressor for shock</td></tr>
  <tr><td><b>Febrile non-haemolytic</b></td><td>Rise 1–2 °C, above 38 °C. Commonest (1–3% historically, fewer with leucodepletion)</td><td>Mild: paracetamol, continue slowly and observe. <b>Above 39 °C or rise &gt; 2 °C: stop, investigate haemolysis and sepsis</b></td></tr>
  <tr><td><b>Mild allergic</b></td><td>Itch, urticaria</td><td>Slow; antihistamine</td></tr>
  <tr><td><b>Anaphylaxis</b></td><td>Bronchospasm, stridor, hypotension. IgA deficiency is one cause</td><td><b>IM adrenaline 0.5 mg (0.5 mL of 1:1000)</b>, even with low platelets; oxygen, fluids</td></tr>
  <tr><td><b>Bacterial contamination</b></td><td>Rigors, high fever, shock; platelets especially</td><td>Cultures of patient and bag, broad-spectrum antibiotics</td></tr>
  <tr><td><b>TRALI</b></td><td><span class="tag new">NEW</span> Hypoxaemia and bilateral infiltrates within <b>6 h</b>, no overload. Type I: no ARDS risk factor. Type II: with risk factor</td><td>Oxygen, ventilation; <b>no diuretic</b> unless overloaded; report donor</td></tr>
  <tr><td><b>TACO</b></td><td><span class="tag new">NEW</span> Within <b>12 h</b> (reported up to 24 h). Dyspnoea, hypertension, raised JVP, pulmonary oedema</td><td>Stop, sit up, oxygen, <b>IV furosemide</b></td></tr>
  <tr><td><b>Delayed haemolytic</b></td><td>About 3–14 days (lecture 7–10). Fever, falling Hb, jaundice. Minor antigens (Kidd, Duffy, Kell, Rh)</td><td>DAT, antibody screen, supportive; antigen-negative blood</td></tr>
  <tr><td><b>Late</b></td><td>Iron overload, alloimmunisation, graft-versus-host disease, post-transfusion purpura (5–12 days)</td><td>Chelation; irradiated blood; IVIG for purpura</td></tr></table>
  <ul><li><span class="tag new">NEW</span> Outdated in the lecture: <b>low-dose dopamine for the kidney</b>, routine steroids, antihistamine and bicarbonate for haemolysis. Repeated adrenaline is for anaphylaxis, not for every haemolytic reaction.</li>
  <li>Infections: HBV, HCV, HIV, CMV, malaria, syphilis; all are screened for, and bacterial contamination of platelets is the commoner modern risk.</li></ul>` }
],
summary: [
 { h: 'Numbers', points: ['RBC threshold 7; cardiac surgery 7.5; orthopaedic or CVD 8 g/dL.', 'Platelets: prophylaxis 10, LP 20, major surgery 50, TBI bleeding 100.', 'Red cells 2–6 °C 35–42 d; platelets 20–24 °C agitated 5–7 d; FFP ≤ −25 °C.', 'Cryoprecipitate 2 pools if bleeding and fibrinogen < 1.5 g/L.'] },
 { h: 'Reactions', points: ['Stop, saline line, recheck identity.', 'TRALI 6 h: ventilate, no diuretic. TACO 12 h: diuretic.', 'Anaphylaxis: IM adrenaline 0.5 mg.'] }
],
updates: [
 { text: 'Platelets are stored at 20–24 °C with agitation for 5–7 days, not at −20 °C for 12 h.', ref: 'Lifeblood storage table; hospital blood bank policies' },
 { text: 'Red cells are stored 35–42 days in additive solution, not 12 h.', ref: 'NHS Lothian; Lifeblood' },
 { text: 'Restrictive numerical thresholds replace “severe anaemia”.', ref: 'AABB 2023' },
 { text: 'New platelet thresholds 10/20/50.', ref: 'AABB/ICTMG 2025' },
 { text: 'TACO and TRALI are missing or called ARDS; they need opposite fluid management.', ref: 'TRALI redefinition 2019; SHOT 2024' },
 { text: 'Low-dose dopamine does not protect the kidney; anaphylaxis needs IM adrenaline.', ref: 'BCSH 2012' },
 { text: 'Factor concentrate, not FFP, is used for haemophilia; cryoprecipitate does not treat factor VII deficiency.', ref: 'Correction' }
],
flashcards: [
 { q: 'Group AB red cell recipient can receive?', a: 'AB, A, B and O.' },
 { q: 'Universal plasma donor?', a: 'AB.' },
 { q: 'Universal red cell donor?', a: 'O RhD-negative.' },
 { q: 'Group O patient can receive which plasma?', a: 'Any.' },
 { q: 'Anti-D antibody class and formation?', a: 'IgG, only after exposure.' },
 { q: 'Major crossmatch tests?', a: 'Recipient plasma against donor red cells.' },
 { q: 'Shelf life in CPD and CPDA-1?', a: '21 and 35 days.' },
 { q: 'Red cell storage temperature?', a: '2–6 °C.' },
 { q: 'Platelet storage?', a: '20–24 °C, agitation, 5–7 days.' },
 { q: 'FFP storage temperature?', a: '≤ −25 °C.' },
 { q: 'Contents of cryoprecipitate?', a: 'Fibrinogen, VIII, vWF, XIII (and fibronectin).' },
 { q: 'Effect of low 2,3-DPG?', a: 'Higher O₂ affinity, left shift, less release.' },
 { q: 'Potassium in stored blood?', a: 'Rises.' },
 { q: 'RBC threshold: stable adult?', a: '7 g/dL.', ref: 'AABB 2023' },
 { q: 'RBC threshold: cardiovascular disease?', a: '8 g/dL.', ref: 'AABB 2023' },
 { q: 'Platelet threshold: lumbar puncture?', a: '20 × 10⁹/L.', ref: 'AABB/ICTMG 2025' },
 { q: 'Platelet threshold: major non-neuraxial surgery?', a: '50 × 10⁹/L.', ref: 'AABB/ICTMG 2025' },
 { q: 'Platelet threshold: central line, compressible site?', a: '10 × 10⁹/L.', ref: 'AABB/ICTMG 2025' },
 { q: 'Only crystalloid compatible in the blood line?', a: '0.9% saline.' },
 { q: 'Why not Ringer’s lactate with blood?', a: 'Calcium reverses citrate and causes clotting.' },
 { q: 'TRALI time limit?', a: '6 h.' },
 { q: 'TACO time limit and treatment?', a: '12 h; stop, sit up, oxygen, diuretic.' },
 { q: 'Delayed haemolytic reaction: features?', a: '3–14 days: fever, falling Hb, jaundice.' },
 { q: 'First action in any suspected reaction?', a: 'Stop, keep line with saline, check identity.' },
 { q: 'Anaphylaxis to transfusion?', a: 'IM adrenaline 0.5 mg.' },
 { q: 'Acid–base change late after massive transfusion?', a: 'Metabolic alkalosis (citrate to bicarbonate).' }
],
mcqs: [
 { q: 'Ten minutes into a transfusion: fever, loin pain, hypotension, red urine. First step:', options: ['Furosemide', 'Stop the transfusion and keep the line with saline', 'Paracetamol and continue', 'Antihistamine'], answer: 1, explain: ['After stopping and fluids, only if needed.', 'Correct.', 'Dangerous.', 'Not the treatment of ABO haemolysis.'], ref: 'BCSH guideline' },
 { q: 'A 78-year-old with heart failure becomes breathless 5 h after 3 units, BP 180/100, JVP raised, crackles. Diagnosis:', options: ['TRALI', 'Anaphylaxis', 'TACO', 'Febrile reaction'], answer: 2, explain: ['Usually hypotension or normal pressures without overload.', 'No urticaria, hypotension or bronchospasm.', 'Correct: give a diuretic.', 'No fever.'], ref: 'SHOT 2024' },
 { q: 'Two hours after FFP: hypoxaemia, BP 90/50, bilateral infiltrates, normal JVP. Best management:', options: ['Furosemide', 'Oxygen and ventilatory support', 'More FFP', 'IM adrenaline only'], answer: 1, explain: ['No overload in TRALI.', 'Correct.', 'Harmful.', 'No features of anaphylaxis.'], ref: 'TRALI redefinition 2019' },
 { q: 'Correct storage of platelets:', options: ['2–6 °C for 35 days', '−20 °C', '37 °C', '20–24 °C with agitation for 5–7 days'], answer: 3, explain: ['Red cells.', 'Freezing destroys platelets in routine storage.', 'No.', 'Correct.'] },
 { q: 'Stable patient after colectomy, no cardiac disease, Hb 7.6 g/dL, no symptoms:', options: ['Do not transfuse; monitor, treat iron deficiency', 'Transfuse 2 units', 'Give FFP', 'Transfuse to 10'], answer: 0, explain: ['Correct: threshold is 7.', 'Above threshold.', 'No indication.', 'Liberal strategy.'], ref: 'AABB 2023' },
 { q: 'A bleeding patient with fibrinogen 0.9 g/L and no concentrate available:', options: ['Platelets', 'Vitamin K', 'Cryoprecipitate, 2 pools', 'Albumin'], answer: 2, explain: ['Not a fibrinogen source.', 'No effect.', 'Correct.', 'No clotting factors.'], ref: 'NICE NG24' },
 { q: 'Which solution may run through the same line as blood?', options: ['Ringer’s lactate', '5% dextrose', '0.9% saline', '8.4% bicarbonate'], answer: 2, explain: ['Calcium clots citrate.', 'Haemolysis.', 'Correct.', 'No.'] },
 { q: 'Eight days after transfusion: fever, jaundice, Hb falling, positive DAT:', options: ['Acute ABO reaction', 'TACO', 'Post-transfusion purpura', 'Delayed haemolytic reaction'], answer: 3, explain: ['Occurs immediately.', 'Hours.', 'Thrombocytopenia.', 'Correct.'] },
 { q: 'Change that occurs in stored red cells:', options: ['Potassium in the supernatant rises', '2,3-DPG rises', 'pH rises', 'Factor VIII rises'], answer: 0, explain: ['Correct.', 'Falls.', 'Falls.', 'Falls.'] },
 { q: 'Platelets 28 × 10⁹/L, lumbar puncture planned, no bleeding:', options: ['Transfuse to 100', 'Transfuse to 50', 'No transfusion needed', 'Cancel permanently'], answer: 2, explain: ['Unnecessary.', 'Older teaching.', 'Correct: threshold is 20.', 'No.'], ref: 'AABB/ICTMG 2025' },
 { q: 'Temperature rises from 37.0 to 38.4 °C during transfusion; patient otherwise well, identity correct:', options: ['IM adrenaline', 'Paracetamol, continue slowly under observation', 'Hydrocortisone and dopamine', 'Ignore'], answer: 1, explain: ['Not anaphylaxis.', 'Correct: mild febrile reaction.', 'Obsolete.', 'Needs observation.'], ref: 'BCSH guideline' },
 { q: 'Persistent metabolic alkalosis after massive transfusion is due to:', options: ['Lactate', 'Metabolism of citrate to bicarbonate', 'Hyperkalaemia', 'Chloride load'], answer: 1, explain: ['Causes acidosis.', 'Correct.', 'Associated with acidosis.', 'Causes acidosis.'] }
]
});
