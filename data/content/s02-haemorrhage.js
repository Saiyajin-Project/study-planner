STUDY_CONTENT.add({
units: ['072e9bc72a', '3dea245fe4'],
title: 'Haemorrhage & management of acute haemorrhage',
verified: '2026-11-30',
guidelines: ['European guideline on major bleeding and coagulopathy following trauma, 6th edition (2023)', 'ACS ATLS 11th edition (2025), as summarised in the Initial assessment pack', 'AABB red cell guideline 2023', 'AABB/ICTMG platelet guideline 2025'],
sources: [
  'Lecture: Lec. 1 - Haemorrhage.pdf (2014)',
  'Lecture: Management of acute hemorrhage .pdf',
  'Rossaint R et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care 2023;27:80',
  'Carson JL et al. Red Blood Cell Transfusion: 2023 AABB International Guidelines. JAMA 2023;330:1892-1902',
  'AABB/ICTMG Platelet Transfusion International Clinical Practice Guidelines. JAMA 2025',
  'American College of Surgeons: ATLS 11 Overview and Compendium of Changes (2025)'
],
lecture: [
 { h: '1. Types of haemorrhage', html: `
  <table><tr><th>Source</th><th>Appearance</th></tr>
  <tr><td><b>Arterial</b></td><td>Bright red, spurting jet in time with the pulse; becomes watery if much clear fluid has been infused</td></tr>
  <tr><td><b>Venous</b></td><td>Dark red, steady, copious; very rapid from large veins (femoral, jugular). Darker still with desaturation</td></tr>
  <tr><td><b>Capillary</b></td><td>Bright red, often rapid ooze; serious if it continues for hours (e.g. haemophilia)</td></tr></table>
  <table><tr><th>Time</th><th>When</th><th>Why</th></tr>
  <tr><td><b>Primary</b></td><td>At injury or operation</td><td>Vessel divided</td></tr>
  <tr><td><b>Reactionary</b></td><td>Within 24 h (usually 4–6 h)</td><td>Slipped ligature, dislodged clot, end of reflex vasoconstriction. Precipitated by rising BP, recovery from shock, restlessness, cough, vomiting</td></tr>
  <tr><td><b>Secondary</b></td><td>7–14 days</td><td>Infection and sloughing of part of an arterial wall. Predisposed by a drain tube, bone fragment, ligature in an infected area, cancer; after haemorrhoidectomy, amputation</td></tr></table>
  <ul><li><b>External (revealed)</b>: visible, from an open wound.</li>
  <li><b>Internal (concealed)</b>: ruptured spleen or liver, fractured femur, ruptured ectopic, cerebral haemorrhage.</li>
  <li>Concealed may become revealed: haematemesis or melaena (ulcer), haematuria (kidney), vaginal bleeding (abruption).</li></ul>` },
 { h: '2. Estimating blood loss', html: `
  <p>Judge loss against the patient’s own blood volume: <b>adult 65–75 mL/kg</b> (about 5 L at 70 kg), <b>infant 80–85 mL/kg</b>.</p>
  <ul><li><b>Clot</b> the size of a clenched fist ≈ 500 mL.</li>
  <li><b>Closed fractures</b>: moderate swelling of the tibia 500–1500 mL; femoral shaft 500–2000 mL. <span class="tag new">NEW</span> These are <b>mL in total</b>; “mL/kg” in the lecture is a typing error.</li>
  <li><b>Swab weighing</b>: wet weight − dry weight, 1 g = 1 mL, plus suction and drain volumes. Underestimates loss (evaporation, loss into tissues); the lecture multiplies by 1.5 (e.g. mastectomy, partial gastrectomy) or by 2 for long operations through large wounds.</li>
  <li><b>Haemoglobin</b> does not fall at once; it falls over hours as interstitial fluid enters the circulation.</li></ul>
  <div class="box"><span class="tag new">NEW</span> A <b>normal first Hb does not exclude major bleeding</b>: repeat Hb/haematocrit. Use <b>lactate</b> (or base deficit if lactate is unavailable) and <b>shock index</b> (HR ÷ systolic BP) and/or pulse pressure to judge severity (European 2023). ATLS 11 no longer teaches the percentage-based Class I–IV table as a bedside tool.</div>` },
 { h: '3. First response and resuscitation targets', html: `
  <ol><li><b>Stop obvious bleeding first</b>, then airway and breathing with oxygen.</li>
  <li><b>Two large-bore peripheral cannulae</b>; intraosseous access if veins fail. <span class="tag new">NEW</span> Do not delay for a multilumen central line: long narrow lumens flow slowly. Use a wide-bore sheath if a central route is needed.</li>
  <li>Send FBC, crossmatch, PT/INR, <b>Clauss fibrinogen</b>, platelets, blood gas with lactate and ionised calcium, and viscoelastic testing (TEG/ROTEM) if available.</li>
  <li>Find the source: chest, abdomen, pelvis, long bones, floor. FAST early; contrast whole-body CT if stable enough. Immediate bleeding control if unstable with an obvious source.</li></ol>
  <table><tr><th>Target</th><th>Value before bleeding is controlled</th></tr>
  <tr><td>No brain injury</td><td><b>SBP 80–90 mmHg (MAP 50–60)</b>: permissive hypotension</td></tr>
  <tr><td>Severe TBI (GCS ≤ 8)</td><td><b>MAP ≥ 80 mmHg</b>; no permissive hypotension</td></tr>
  <tr><td>Haemoglobin</td><td><b>70–90 g/L</b></td></tr>
  <tr><td>Target not reached with fluid</td><td>Noradrenaline; dobutamine if myocardial dysfunction</td></tr></table>
  <ul><li><span class="tag new">NEW</span> The lecture’s target (SBP above 90 in everyone, normovolaemia by rapid infusion) is replaced: clear fluid to normal pressure before control dilutes clotting factors and dislodges clot.</li>
  <li><span class="tag new">NEW</span> <b>CVP 5–10 mmHg is no longer a resuscitation target</b>; it predicts fluid responsiveness poorly. Use perfusion, lactate, urine output and dynamic response.</li>
  <li>Crystalloid: 0.9% saline or balanced solution in <b>limited</b> volume. Avoid hypotonic solutions, including Ringer’s lactate, in severe head injury. <b>No dextrose solutions</b> for resuscitation (they cause dilutional hyponatraemia).</li>
  <li><span class="tag new">NEW</span> <b>Restrict colloids</b> (they impair haemostasis). The lecture’s colloid haemodilution for losses up to 30% is obsolete.</li>
  <li><span class="tag new">NEW</span> Leg raising or Trendelenburg tilt is at most a temporary manoeuvre and never delays haemorrhage control.</li>
  <li><b>Prevent hypothermia</b>: warm patient, fluids and blood. Lethal triad: hypothermia, acidosis, coagulopathy (a “diamond” with hypocalcaemia).</li></ul>` },
 { h: '4. Control of external bleeding', html: `
  <ul><li><b>Direct pressure</b> with a clean firmly bound dressing; digital pressure (e.g. on the nose in epistaxis).</li>
  <li><b>Packing</b> of deep wounds with gauze. Tie rolls end to end so all are removed. <span class="tag new">NEW</span> Haemostatic dressings help in junctional wounds (groin, axilla, neck).</li>
  <li><span class="tag new">NEW</span> <b>Tourniquet</b> for life-threatening limb bleeding from an open injury, as an adjunct to pressure before surgery: 5–7 cm above the wound, tighten until bleeding stops, record the time, remove as soon as surgical control is available.</li>
  <li><b>Elevation</b> for ruptured varicose veins: lie flat, raise the limb and press.</li>
  <li><span class="tag new">NEW</span> <b>Pelvic binder</b> at the level of the greater trochanters for suspected pelvic fracture.</li></ul>` },
 { h: '5. Surgical haemostasis', html: `
  <ul><li>Clamp with artery forceps, then <b>ligate, transfix or coagulate</b>; metal clips.</li>
  <li>Repair important vessels: lateral suture, vein patch or graft, synthetic graft (avoid prosthetic material in contaminated wounds).</li>
  <li>Topical agents for ooze: gelatin sponge, oxidised cellulose, fibrin or thrombin sealants, together with packing.</li>
  <li>Position in theatre: head up (reverse Trendelenburg) for thyroidectomy; head down for varicose vein surgery.</li>
  <li>Removal of a bleeding organ remains an option: splenectomy, partial hepatectomy, nephrectomy. <span class="tag new">NEW</span> It is no longer automatic: <b>haemodynamically stable</b> splenic, hepatic and renal injuries are usually managed non-operatively, with angioembolisation for contrast extravasation.</li>
  <li><span class="tag new">NEW</span> <b>Damage-control surgery</b> for haemorrhagic shock with ongoing bleeding, coagulopathy, hypothermia or acidosis: control bleeding and contamination, pack, temporary closure, ICU correction, planned return.</li>
  <li><span class="tag new">NEW</span> Pelvis: close and stabilise the ring, extraperitoneal packing, angioembolisation. <b>REBOA</b> only as a bridge in non-compressible life-threatening haemorrhage (weak suggestion).</li></ul>` },
 { h: '6. Coagulation & massive bleeding', html: `
  <p>Trauma coagulopathy starts at injury (shock plus tissue damage, hyperfibrinolysis and early fibrinogen loss) and is worsened by dilution, cold, acidosis and hypocalcaemia.</p>
  <table><tr><th>Treatment</th><th>Current recommendation</th></tr>
  <tr><td><b>Tranexamic acid</b></td><td><span class="tag new">NEW</span> <b>1 g IV over 10 min within 3 h of injury</b>, then 1 g over 8 h; as early as possible, ideally en route; do not wait for tests</td></tr>
  <tr><td><b>Plasma : red cells</b></td><td><span class="tag new">NEW</span> At least <b>1:2</b>, or fibrinogen concentrate/cryoprecipitate with red cells; high platelet:red cell ratio. Many massive transfusion protocols start 1:1:1. The lecture’s “1 FFP after 4 red cells” is outdated</td></tr>
  <tr><td><b>Fibrinogen</b></td><td>Replace if Clauss fibrinogen ≤ <b>1.5 g/L</b> or viscoelastic deficit: <b>3–4 g</b> concentrate or equivalent cryoprecipitate</td></tr>
  <tr><td><b>Platelets</b></td><td>Keep above <b>50 × 10⁹/L</b>; above <b>100 × 10⁹/L</b> in TBI</td></tr>
  <tr><td><b>Calcium</b></td><td><span class="tag new">NEW</span> Monitor ionised Ca and correct with <b>calcium chloride</b></td></tr>
  <tr><td><b>Plasma for fibrinogen</b></td><td>Avoid plasma to treat low fibrinogen if concentrate or cryoprecipitate is available</td></tr>
  <tr><td><b>rFVIIa</b></td><td>Not first line</td></tr></table>
  <ul><li>Start with fixed ratios, then change to <b>goal-directed</b> therapy guided by laboratory or viscoelastic results: long R/CT → plasma or PCC; low α/FIBTEM → fibrinogen; low MA → platelets; high LY30 → tranexamic acid.</li>
  <li><b>O RhD-negative</b> red cells for immediate emergency (O RhD-positive is acceptable for adult men and women beyond childbearing age when stock is short), then group-specific, then crossmatched.</li></ul>` },
 { h: '7. Red cells after control and in the stable patient', html: `
  <ul><li>Stable hospital patients: transfuse at <b>Hb below 7 g/dL</b>; 7.5 may be used in cardiac surgery; <b>8 in orthopaedic surgery or cardiovascular disease</b> (AABB 2023). The old “above 10 no need, below 7 always” gap is now filled by these thresholds plus symptoms.</li>
  <li><span class="tag new">NEW</span> Give one unit, then reassess, unless actively bleeding.</li>
  <li>Oxygen delivery = cardiac output × arterial O₂ content, and content = (Hb × 1.34 × saturation) + dissolved O₂. Restoring output and saturation matters as much as Hb.</li>
  <li>Thresholds by percentage lost (40% red cells, 60% FFP, 80% platelets) assume controlled elective dilution. <span class="tag new">NEW</span> In active haemorrhage give components <b>together and early</b>.</li></ul>` },
 { h: '8. Bleeding on anticoagulants and aftercare', html: `
  <table><tr><th>Drug</th><th>Life-threatening bleeding</th></tr>
  <tr><td>Warfarin</td><td><b>4-factor PCC + vitamin K 5–10 mg IV</b></td></tr>
  <tr><td>Dabigatran</td><td><b>Idarucizumab 5 g IV</b></td></tr>
  <tr><td>Apixaban, rivaroxaban</td><td>Andexanet alfa where available (2023 suggestion; check current local licensing), otherwise <b>PCC 25–50 U/kg</b></td></tr>
  <tr><td>Antiplatelets</td><td>Avoid routine platelet transfusion</td></tr></table>
  <ul><li><span class="tag new">NEW</span> Venous thromboprophylaxis: intermittent pneumatic compression early; add drugs <b>within 24 h after bleeding is controlled</b>. No compression stockings; no routine IVC filter.</li>
  <li>Reactionary haemorrhage: resuscitate and return to theatre early. Secondary haemorrhage: treat infection, resuscitate, and ligate or embolise the vessel proximally in clean tissue; avoid suturing infected wall.</li></ul>` }
],
summary: [
 { h: 'Must know', points: ['Reactionary: within 24 h (4–6 h), slipped ligature. Secondary: 7–14 days, infection.', 'Clenched fist of clot ≈ 500 mL; tibia 500–1500 mL; femur 500–2000 mL.', 'First Hb can be normal; use lactate, base deficit and shock index.'] },
 { h: 'Resuscitation numbers', points: ['SBP 80–90 (MAP 50–60) until control; severe TBI MAP ≥ 80.', 'Hb 70–90 g/L; platelets > 50 (TBI > 100); fibrinogen > 1.5 g/L.', 'TXA 1 g over 10 min within 3 h, then 1 g over 8 h.', 'Plasma:RBC at least 1:2; correct ionised calcium; keep warm.'] }
],
updates: [
 { text: 'SBP above 90 and normovolaemia for all bleeding patients: now permissive hypotension (SBP 80–90) until control, except severe TBI (MAP ≥ 80).', ref: 'European trauma bleeding guideline 2023' },
 { text: '1 unit FFP per 4 units red cells: now at least 1:2 from the start, with early fibrinogen.', ref: 'European trauma bleeding guideline 2023' },
 { text: 'Tranexamic acid is missing from the lectures; it is a grade 1A treatment within 3 h.', ref: 'European trauma bleeding guideline 2023' },
 { text: 'Colloid haemodilution and CVP-guided resuscitation are obsolete; colloids are restricted.', ref: 'European trauma bleeding guideline 2023' },
 { text: 'Fracture blood loss is in mL, not mL/kg (typing error in the lecture).', ref: 'Correction' },
 { text: 'Ruptured spleen, liver or kidney does not always need excision: stable patients are managed non-operatively.', ref: 'Current trauma practice; ATLS 11 (2025) principles' }
],
flashcards: [
 { q: 'Reactionary haemorrhage: timing?', a: 'Within 24 h, usually 4–6 h.' },
 { q: 'Two causes of reactionary haemorrhage?', a: 'Slipped ligature; dislodged clot (also end of vasospasm as BP recovers).' },
 { q: 'Secondary haemorrhage: timing and cause?', a: '7–14 days; infection sloughing part of an arterial wall.' },
 { q: 'Arterial versus venous bleeding?', a: 'Arterial: bright red, pulsatile jet. Venous: dark, steady, copious.' },
 { q: 'Blood volume of an adult and an infant?', a: '65–75 mL/kg; 80–85 mL/kg.' },
 { q: 'Clot the size of a clenched fist equals?', a: 'About 500 mL.' },
 { q: 'Blood loss in closed femoral shaft fracture?', a: '500–2000 mL.' },
 { q: 'Blood loss in closed tibial fracture?', a: '500–1500 mL.' },
 { q: 'Swab weighing conversion?', a: '1 g = 1 mL blood.' },
 { q: 'Why is the first Hb misleading?', a: 'Haemodilution takes hours; whole blood is lost.' },
 { q: 'Shock index?', a: 'Heart rate ÷ systolic BP.' },
 { q: 'Permissive hypotension target?', a: 'SBP 80–90 mmHg (MAP 50–60) until bleeding is controlled.', ref: 'European 2023' },
 { q: 'BP target in severe TBI with bleeding?', a: 'MAP ≥ 80 mmHg.', ref: 'European 2023' },
 { q: 'Hb target in traumatic haemorrhage?', a: '70–90 g/L.', ref: 'European 2023' },
 { q: 'TXA dose and time limit?', a: '1 g over 10 min within 3 h, then 1 g over 8 h.', ref: 'European 2023' },
 { q: 'Fibrinogen trigger and dose?', a: '≤ 1.5 g/L; 3–4 g.', ref: 'European 2023' },
 { q: 'Platelet targets in bleeding?', a: '> 50; > 100 × 10⁹/L in TBI.', ref: 'European 2023' },
 { q: 'Minimum plasma:red cell ratio?', a: '1:2.', ref: 'European 2023' },
 { q: 'Which calcium salt in massive transfusion?', a: 'Calcium chloride.', ref: 'European 2023' },
 { q: 'Which crystalloids to avoid in severe TBI?', a: 'Hypotonic ones, including Ringer’s lactate.' },
 { q: 'Vasopressor if fluids fail to reach the target?', a: 'Noradrenaline.' },
 { q: 'Pelvic binder level?', a: 'Greater trochanters.' },
 { q: 'Reversal of warfarin in major bleeding?', a: '4-factor PCC + vitamin K 5–10 mg IV.' },
 { q: 'Reversal of dabigatran?', a: 'Idarucizumab 5 g IV.' },
 { q: 'Lethal triad?', a: 'Hypothermia, acidosis, coagulopathy.' }
],
mcqs: [
 { q: 'Five hours after thyroidectomy a patient coughs hard and develops an expanding neck haematoma. This haemorrhage is:', options: ['Primary', 'Reactionary', 'Secondary', 'Capillary'], answer: 1, explain: ['Primary occurs at operation.', 'Correct: within 24 h, precipitated by coughing and a slipped ligature.', 'Secondary is at 7–14 days.', 'This describes a source, not timing.'] },
 { q: 'Ten days after amputation, sudden bright bleeding comes from an infected stump. The mechanism is:', options: ['Slipped ligature', 'Rise of BP after shock', 'Sloughing of an infected arterial wall', 'Haemodilution'], answer: 2, explain: ['Reactionary.', 'Reactionary.', 'Correct: secondary haemorrhage.', 'Does not cause arterial bleeding.'] },
 { q: 'A man with penetrating abdominal trauma, GCS 15, SBP 84 mmHg, is going to theatre. Before control the SBP target is:', options: ['80–90 mmHg', '100–110 mmHg', '120 mmHg', 'Above 140 mmHg'], answer: 0, explain: ['Correct: permissive hypotension without brain injury.', 'Higher than needed before control.', 'Promotes bleeding.', 'Harmful.'], ref: 'European guideline 2023' },
 { q: 'Same bleeding, but GCS 6 from head injury. Target:', options: ['SBP 80', 'MAP 50', 'MAP ≥ 80 mmHg', 'CVP 10'], answer: 2, explain: ['Too low for cerebral perfusion.', 'Too low.', 'Correct.', 'CVP is not a target.'], ref: 'European guideline 2023' },
 { q: 'Tranexamic acid in trauma haemorrhage:', options: ['Give only if fibrinolysis is proven', 'Give within 3 h: 1 g over 10 min then 1 g over 8 h', 'Best after 6 h', 'Contraindicated with transfusion'], answer: 1, explain: ['Do not wait for viscoelastic results.', 'Correct.', 'Late treatment is not recommended.', 'It is given with transfusion.'], ref: 'European guideline 2023' },
 { q: 'During massive transfusion Clauss fibrinogen is 1.1 g/L. Best treatment:', options: ['Platelets', 'More crystalloid', 'Vitamin K', 'Fibrinogen concentrate or cryoprecipitate'], answer: 3, explain: ['Does not supply enough fibrinogen.', 'Dilutes further.', 'Acts on II, VII, IX, X.', 'Correct: threshold ≤ 1.5 g/L.'], ref: 'European guideline 2023' },
 { q: 'One hour after a stab wound a pale tachycardic man has Hb 14 g/dL. The best interpretation:', options: ['Major bleeding excluded', 'Laboratory error', 'Early Hb does not reflect acute loss; check lactate and repeat', 'Polycythaemia'], answer: 2, explain: ['Dangerous assumption.', 'Unlikely.', 'Correct.', 'Not supported.'], ref: 'European guideline 2023' },
 { q: 'Uncontrolled bleeding from a traumatic below-knee amputation despite firm pressure. Next:', options: ['Elevate only', 'Tourniquet above the wound', 'Blind clamping', 'Wait for theatre'], answer: 1, explain: ['Inadequate.', 'Correct.', 'Damages nerves and vessels.', 'Fatal delay.'], ref: 'European guideline 2023' },
 { q: 'Bleeding trauma patient with severe TBI: keep platelets above:', options: ['10', '20', '50', '100 × 10⁹/L'], answer: 3, explain: ['Prophylactic threshold in stable patients.', 'Lumbar puncture threshold.', 'Bleeding without TBI.', 'Correct.'], ref: 'European guideline 2023' },
 { q: 'A patient on warfarin has life-threatening bleeding. Best reversal:', options: ['FFP alone', 'PCC plus IV vitamin K', 'Protamine', 'Idarucizumab'], answer: 1, explain: ['Slow and large volume.', 'Correct.', 'For heparin.', 'For dabigatran.'], ref: 'European guideline 2023' },
 { q: 'After 8 units of blood a patient is hypotensive with a long QT. Most likely and treatable cause:', options: ['Hypocalcaemia from citrate', 'Hypernatraemia', 'Hypercalcaemia', 'Alkalosis alone'], answer: 0, explain: ['Correct: give calcium chloride.', 'Not typical.', 'Shortens QT.', 'Not sufficient.'], ref: 'European guideline 2023' },
 { q: 'Stable patient after hip fracture surgery, no symptoms, not bleeding. Transfuse at Hb below:', options: ['10 g/dL', '9 g/dL', '8 g/dL', '6 g/dL'], answer: 2, explain: ['Liberal.', 'Liberal.', 'Correct for orthopaedic surgery.', 'Too low.'], ref: 'AABB 2023' }
]
});
