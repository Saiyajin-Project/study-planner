STUDY_CONTENT.add({
units: ['cb93bc32d5'],
title: 'Metabolic response to injury',
verified: '2026-12-02',
guidelines: ['ESPEN guideline on clinical nutrition in surgery (2025 update)', 'Sepsis-3 definitions (2016)'],
sources: [
  'Lecture: Lec. 3 - Metabolic response in injury.pdf',
  'ESPEN clinical nutrition in surgery, 2025 update. doi:10.1016/j.clnu.2025.08.029 (abstract and a summary, via PubMed)',
  'Singer M et al. Sepsis-3. JAMA 2016;315:801-10. doi:10.1001/jama.2016.0287 (abstract, via PubMed)',
  'Points tagged NEW without a named source are standard textbook physiology'
],
lecture: [
 { h: '1. Phases of the response', html: `
  <p>After injury the body first protects blood flow to vital organs and then switches to repairing tissue. The first period, the <b>ebb phase</b> (shock), lasts about 12–24 h. Blood volume and cardiac output are low, so metabolic rate, oxygen consumption and temperature all fall; tissues that are underperfused switch to anaerobic metabolism and produce <b>lactic acid</b>. Insulin is low. Once volume is restored, the <b>flow phase</b> begins and lasts days to weeks. Cardiac output, metabolic rate (<b>hypermetabolism</b>) and temperature rise, and insulin is normal or high but tissues are <b>resistant</b> to it. The body breaks down muscle, losing nitrogen in the urine.</p>
  <p class="kt"><b>Key Takeaway:</b> Ebb (12–24 h): everything low, lactic acidosis, low insulin. Flow (days–weeks): hypermetabolism, high cardiac output, fever, insulin resistance, nitrogen loss.</p>
  <table><tr><th></th><th>Ebb (shock)</th><th>Flow</th></tr>
  <tr><td>Time</td><td>Immediate, usually 12–24 h</td><td>After volume is restored; days to weeks</td></tr>
  <tr><td>Metabolic rate, O₂ use</td><td>↓</td><td><b>↑ (hypermetabolism)</b></td></tr>
  <tr><td>Cardiac output</td><td>↓ (BP ↓)</td><td>↑</td></tr>
  <tr><td>Temperature</td><td>↓</td><td>↑ (a reasonable indicator of severity)</td></tr>
  <tr><td>Insulin</td><td>Low</td><td>Normal or high, with <b>resistance</b></td></tr>
  <tr><td>Other</td><td>Hypoperfusion, <b>lactic acidosis</b></td><td>Nitrogen loss, tissue catabolism</td></tr></table>
  <p><span class="tag new">NEW</span> The flow phase is divided into a <b>catabolic</b> part (about 3–10 days) and an <b>anabolic</b> part (weeks of repair with positive nitrogen balance). An <b>elective operation</b> triggers the same response as <b>accidental trauma</b>, but smaller and shorter, because the tissue damage, blood loss, pain, fear and infection are all controlled.</p>
  <p class="kt"><b>Key Takeaway:</b> Flow = catabolic (3–10 days) then anabolic (weeks). Trauma produces a bigger, longer response than elective surgery.</p>
  <table><tr><th></th><th>Elective</th><th>Trauma</th></tr>
  <tr><td>Tissue damage</td><td>Minimal, careful dissection</td><td>Torn tissue, débridement often needed</td></tr>
  <tr><td>Hypotension</td><td>Uncommon</td><td>Shock, delayed resuscitation</td></tr>
  <tr><td>Pain, fear</td><td>Can be relieved</td><td>Usually present</td></tr>
  <tr><td>Infection</td><td>Uncommon, prophylaxis</td><td>Common: contamination, dead tissue</td></tr>
  <tr><td>Stress</td><td>Controlled; starvation better tolerated</td><td>Uncontrolled, proportional to injury; malnutrition poorly tolerated</td></tr></table>` },
 { h: '2. Neurohormonal response', html: `
  <p>The response has two arms that work together: <b>neurohormonal</b> (nerves and hormones) and <b>inflammatory</b> (cytokines). The most important trigger is <b>tissue injury itself</b>: nerve impulses from the wound reach the hypothalamus. Pain, fear and volume loss add to it. Other afferent signals come from cytokines (tumour necrosis factor alpha (TNF-α), interleukin-1 (IL-1)) acting on the vagus nerve, and from baroreceptors, chemoreceptors and thermoreceptors.</p>
  <p class="kt"><b>Key Takeaway:</b> Tissue injury (wound nerves to the hypothalamus) is the main trigger; pain, fear, volume loss and cytokines on the vagus add to it.</p>
  <p>The hypothalamus responds through hormones and the autonomic nervous system. It releases adrenocorticotrophic hormone (<b>ACTH</b>) → cortisol, and activates the sympathetic system → adrenaline and noradrenaline ("fight or flight"). The <b>vagus nerve</b> also acts outward: its acetylcholine reduces macrophage activation and the release of pro-inflammatory mediators (the <b>cholinergic anti-inflammatory pathway</b>), a brake on inflammation.</p>
  <table><tr><th>Hormone</th><th>Effect</th></tr>
  <tr><td>Adrenaline</td><td>Ebb: maintains pressure and flow. Flow: glycolysis, gluconeogenesis, muscle lactate, metabolic rate, lipolysis</td></tr>
  <tr><td>Glucagon</td><td>Glycogenolysis, gluconeogenesis</td></tr>
  <tr><td>Cortisol</td><td>Muscle amino acids mobilised, gluconeogenesis</td></tr>
  <tr><td>ADH, aldosterone</td><td>Water and sodium retention</td></tr>
  <tr><td><span class="tag new">NEW</span> Growth hormone ↑, IGF-1 ↓</td><td>GH resistance; T3 ↓, reverse T3 ↑, testosterone ↓</td></tr></table>
  <p class="kt"><b>Key Takeaway:</b> Catabolic hormones (cortisol, adrenaline, glucagon) raise glucose and break down muscle and fat; ADH and aldosterone retain water and salt; the vagus brakes inflammation.</p>` },
 { h: '3. Inflammation', html: `
  <p>Inflammation is a primitive, non-specific immune response. Locally it produces the classic signs: <b>rubor</b> (redness), <b>tumor</b> (swelling), <b>calor</b> (heat), <b>dolor</b> (pain) and functio laesa (loss of function). <span class="tag new">NEW</span> The slide swaps the meanings of calor and dolor. Systemically it causes hypermetabolism, protein breakdown, insulin resistance, fever and acute-phase proteins. These have a purpose: gluconeogenesis, glutamine and acute-phase proteins supply "internal nutrition"; fever, neutrophils and macrophages fight the agent ("antibiotic therapy"); fluid is conserved ("fluid resuscitation"). If the response becomes dysregulated, it causes multiple organ failure.</p>
  <p class="kt"><b>Key Takeaway:</b> Inflammation supplies fuel, fights infection and saves fluid; uncontrolled, it causes organ failure.</p>
  <p>The <b>systemic inflammatory response syndrome (SIRS)</b> is ≥ 2 of: temperature ≥ 38 or ≤ 36 °C; heart rate ≥ 90; respiratory rate ≥ 20 or arterial CO₂ (PaCO₂) ≤ 32 mmHg or ventilated; white cells ≥ 12 000 or ≤ 4000/µL or ≥ 10 % bands. It is followed by a <b>compensatory anti-inflammatory response syndrome (CARS)</b>. Excessive SIRS causes early organ failure; excessive CARS causes immunosuppression, secondary infection and late organ failure; a balance leads to recovery.</p>
  <p class="kt"><b>Key Takeaway:</b> SIRS = ≥ 2 of temperature, pulse, breathing, white cells. Too much SIRS → early organ failure; too much CARS → immunosuppression and late failure.</p>
  <div class="box"><span class="tag new">NEW</span> <b>Sepsis-3 replaces the slide's definitions.</b> Sepsis = life-threatening organ dysfunction from a dysregulated response to infection (<b>rise in Sequential Organ Failure Assessment (SOFA) score ≥ 2</b>), not "SIRS + infection". <b>"Severe sepsis" is no longer used.</b> Septic shock = vasopressor needed for <b>mean arterial pressure (MAP) ≥ 65 and lactate &gt; 2 mmol/L</b> despite adequate volume (mortality &gt; 40 %).</div>
  <p class="kt"><b>Key Takeaway:</b> Sepsis-3: infection + SOFA ≥ 2. Septic shock: vasopressor for MAP ≥ 65 + lactate > 2 after fluids. No "severe sepsis".</p>` },
 { h: '4. Cytokines and acute-phase proteins', html: `
  <p>The response is carried by many mediators (hormones, growth factors, enzymes, kinins, complement), but the chief ones are <b>cytokines</b> and <b>eicosanoids</b>; local mast cells release the first mediators. Cytokines come in two waves. <b>Pro-inflammatory</b> cytokines (TNF, IL-1, IL-6) rise early; <b>anti-inflammatory</b> ones (IL-4, IL-10, IL-13) follow to switch the response off. Prostaglandin E₂ (PGE₂) appears on both sides because it has both actions.</p>
  <table><tr><th></th><th>Pro-inflammatory (early)</th><th>Anti-inflammatory (later)</th></tr>
  <tr><td>Cytokines</td><td><b>TNF, IL-1, IL-6</b></td><td><b>IL-4, IL-10, IL-13</b></td></tr>
  <tr><td>Eicosanoids</td><td>PGE₂, 4-series leukotrienes</td><td>PGE₂, 5-series leukotrienes</td></tr></table>
  <p class="kt"><b>Key Takeaway:</b> Early pro-inflammatory TNF, IL-1, IL-6; later anti-inflammatory IL-4, IL-10, IL-13.</p>
  <p>TNF, IL-1 and prostaglandins peak early and cause fever, acute-phase proteins and insulin resistance; they also release <b>IL-6</b>, which lowers insulin-like growth factor 1 (IGF-1), so muscle releases amino acids, and drives the liver to make <b>acute-phase proteins</b>. The chain runs: stimulus (bacteria, endotoxin) → producing cells (lymphocytes, macrophages, fibroblasts) → cytokines → targets (liver cells, endothelium) → useful effects (fever, acute-phase proteins, T-cell activation) or harmful ones (profound hypotension). <b>Positive acute-phase proteins</b> rise: C-reactive protein (CRP), fibrinogen; they limit tissue destruction. <span class="tag new">NEW</span> <b>Negative</b> ones fall, because the liver switches production: albumin, prealbumin, transferrin. So a low albumin in an acutely ill patient reflects <b>inflammation</b> more than nutrition.</p>
  <p class="kt"><b>Key Takeaway:</b> IL-6 drives acute-phase proteins: CRP and fibrinogen rise, albumin falls. Low albumin in acute illness = inflammation, not malnutrition.</p>` },
 { h: '5. Glucose metabolism', html: `
  <p>The injured body needs glucose for the wound, red cells and immune cells, so blood glucose rises. In the <b>ebb</b> phase, hyperglycaemia parallels severity, insulin is <b>low</b> (adrenaline suppresses it) and glucose production is only slightly raised. In the <b>flow</b> phase, hyperglycaemia persists although insulin is <b>normal or high</b>, because the liver keeps producing glucose and muscle and fat show <b>profound insulin resistance</b>. <span class="tag new">NEW</span> The liver makes new glucose (gluconeogenesis) from lactate (the Cori cycle), alanine from muscle and glycerol from fat. Glucose should be controlled, but hypoglycaemia must be avoided.</p>
  <p class="kt"><b>Key Takeaway:</b> Ebb: high glucose with low insulin. Flow: high glucose with normal/high insulin (insulin resistance). Fuel for gluconeogenesis: lactate, alanine, glycerol.</p>` },
 { h: '6. Protein metabolism', html: `
  <p>Muscle is the body's protein store, and after injury it is broken down to supply amino acids for gluconeogenesis, acute-phase proteins and healing. The result is a large <b>urinary nitrogen loss</b>, related to the extent of trauma, prior nutrition, age and sex (muscle mass). Without feeding, breakdown exceeds synthesis (<b>negative nitrogen balance</b>). Feeding raises synthesis but <b>does not abolish the loss</b>, because the breakdown is driven by hormones and cytokines, not by lack of food. <span class="tag new">NEW</span> Muscle is broken down mainly through the <b>ubiquitin–proteasome</b> pathway, exporting alanine and glutamine. 1 g of nitrogen ≈ 6.25 g of protein ≈ 30 g of lean tissue.</p>
  <p class="kt"><b>Key Takeaway:</b> Injury causes negative nitrogen balance that feeding reduces but cannot stop. 1 g N = 6.25 g protein = 30 g muscle.</p>
  <p><span class="tag new">NEW</span> Compare <b>simple starvation</b>: insulin falls, metabolic rate falls, fat is turned into ketones that the brain can use, and <b>protein is spared</b>. Injury does the opposite: metabolic rate rises, ketosis is blunted and protein is lost.</p>
  <p class="kt"><b>Key Takeaway:</b> Starvation spares protein (ketosis, low metabolic rate); injury wastes it (hypermetabolism, little ketosis).</p>` },
 { h: '7. Fat metabolism', html: `
  <p>Catecholamines activate <b>lipolysis</b>: stored triglyceride is split into fatty acids (burned as fuel) and glycerol (used for gluconeogenesis), and fat is oxidised faster. Unlike starvation, <b>ketosis is blunted</b>, because insulin levels are not low enough to allow ketone production.</p>
  <p class="kt"><b>Key Takeaway:</b> Injury: lipolysis increases but ketosis is blunted (insulin is present).</p>` },
 { h: '8. Volume loss and tissue hypoperfusion', html: `
  <p>Loss of circulating volume is sensed by <b>pressure receptors</b> (aortic arch, carotid sinus) and <b>volume receptors</b> (left atrial wall). The brain responds by raising heart rate and contractility and by releasing <b>antidiuretic hormone (ADH) and aldosterone</b>. The slide says stroke volume rises; <span class="tag new">NEW</span> in true hypovolaemia stroke volume <b>falls</b> and tachycardia compensates. If shock is prolonged, oxygen delivery is inadequate, cells switch to anaerobic metabolism and <b>lactic acidosis</b> develops. <span class="tag new">NEW</span> After surgery this shows as oliguria, sodium and water retention and potassium loss, with a risk of fluid overload and hyponatraemia.</p>
  <p class="kt"><b>Key Takeaway:</b> Baroreceptors and atrial receptors → tachycardia, ADH, aldosterone. Prolonged shock → lactic acidosis. Post-op: oliguria, Na⁺/water retention.</p>` },
 { h: '9. Reducing the response: nutrition and perioperative care', html: `
  <p><span class="tag new">NEW</span> Not in the lecture; nutrition points from the European Society for Clinical Nutrition and Metabolism (ESPEN) 2025. Because the response is proportional to injury, stress and starvation, each can be reduced. <b>Before surgery</b>: clear fluids until <b>2 h</b> and solids until <b>6 h</b>; a carbohydrate drink selectively before major elective abdominal surgery. Patients at <b>severe nutritional risk</b> (weight loss &gt; 10–15 % in 6 months, body mass index (BMI) &lt; 18.5, Nutritional Risk Screening (NRS) ≥ 5 or Subjective Global Assessment (SGA) grade C, albumin &lt; 30 g/L) receive nutritional therapy for <b>10–14 days</b> before major surgery.</p>
  <p class="kt"><b>Key Takeaway:</b> Short fasting (2 h clear, 6 h solids); severely malnourished → 10–14 days of nutrition before major surgery.</p>
  <p><b>After surgery</b>: early oral feeding. Start <b>enteral feeding within 24 h</b> if intake is expected to be below 50 % for 7 days, beginning at 10–30 mL/h and reaching target over up to 5 days. Add <b>supplemental parenteral</b> nutrition if intake is still below 50 % by day 3–4. Immunonutrition for major tumour surgery. Also: good analgesia (regional blocks), minimally invasive surgery, keeping the patient warm, avoiding both over- and under-filling, early mobilisation, glucose control and early control of infection.</p>
  <p class="kt"><b>Key Takeaway:</b> Early feeding, analgesia, minimal access, warmth, balanced fluids and mobilisation all shrink the response.</p>` },
 { h: '10. How not to mix this up', html: `
  <table class="mix"><tr><th>Item</th><th>What makes it different</th></tr>
  <tr><td>Ebb vs flow</td><td>Ebb: hours, everything low (cardiac output, metabolic rate, temperature, insulin). Flow: days, everything high, insulin resistance.</td></tr>
  <tr><td>Starvation vs injury</td><td>Starvation: low metabolic rate, ketosis, protein spared. Injury: high metabolic rate, blunted ketosis, protein lost.</td></tr>
  <tr><td>SIRS vs CARS</td><td>SIRS: pro-inflammatory, early organ failure. CARS: anti-inflammatory, immunosuppression, late infection.</td></tr>
  <tr><td>SIRS vs Sepsis-3</td><td>SIRS = physiological signs. Sepsis-3 = infection + organ dysfunction (SOFA ≥ 2).</td></tr>
  <tr><td>Positive vs negative acute-phase proteins</td><td>Positive rise: CRP, fibrinogen. Negative fall: albumin, prealbumin, transferrin.</td></tr>
  <tr><td>Pro- vs anti-inflammatory cytokines</td><td>Pro: TNF, IL-1, IL-6. Anti: IL-4, IL-10, IL-13.</td></tr></table>
  <p class="kt"><b>Key Takeaway:</b> Injury is not starvation: it wastes protein despite feeding, with insulin resistance and little ketosis.</p>` },
 { h: '11. Key abbreviations', html: `
  <dl class="abbr"><dt>ACTH</dt><dd>adrenocorticotrophic hormone</dd><dt>ADH</dt><dd>antidiuretic hormone</dd><dt>GH / IGF-1</dt><dd>growth hormone / insulin-like growth factor 1</dd><dt>T3</dt><dd>triiodothyronine</dd><dt>TNF</dt><dd>tumour necrosis factor</dd><dt>IL</dt><dd>interleukin</dd><dt>PGE₂</dt><dd>prostaglandin E₂</dd><dt>SIRS</dt><dd>systemic inflammatory response syndrome</dd><dt>CARS</dt><dd>compensatory anti-inflammatory response syndrome</dd><dt>SOFA</dt><dd>Sequential Organ Failure Assessment</dd><dt>MAP</dt><dd>mean arterial pressure</dd><dt>CRP</dt><dd>C-reactive protein</dd><dt>ESPEN</dt><dd>European Society for Clinical Nutrition and Metabolism</dd><dt>BMI</dt><dd>body mass index</dd><dt>NRS</dt><dd>Nutritional Risk Screening</dd><dt>SGA</dt><dd>Subjective Global Assessment</dd></dl>` }
],
summary: [
 { h: 'Must know', points: ['Ebb: everything falls, insulin low; flow: hypermetabolism, insulin resistance', 'Pro-inflammatory: TNF, IL-1, IL-6. Anti-inflammatory: IL-4, IL-10, IL-13', 'Protein breakdown > synthesis; lipolysis with blunted ketosis', 'SIRS ≥ 2 criteria; sepsis = SOFA rise ≥ 2', 'Feed early, enteral first'] }
],
updates: [
 { text: 'Sepsis is no longer SIRS + infection; “severe sepsis” is abandoned and septic shock requires lactate > 2 with vasopressors.', ref: 'Sepsis-3, JAMA 2016' },
 { text: 'Calor is heat and dolor is pain (the slide swaps them).', ref: 'Standard terminology' },
 { text: 'Stroke volume falls in hypovolaemia.', ref: 'Standard physiology' },
 { text: 'Perioperative nutrition is missing: early oral/enteral feeding.', ref: 'ESPEN 2025' },
 { text: 'Vagal acetylcholine reduces, not increases, mediator release (slide wording is ambiguous).', ref: 'Standard physiology' }
],
flashcards: [
 { q: 'Two phases of the response?', a: 'Ebb and flow' },
 { q: 'Duration of the ebb phase?', a: '12–24 hours' },
 { q: 'Metabolic rate in the ebb phase?', a: 'Reduced' },
 { q: 'Insulin in the ebb phase?', a: 'Low' },
 { q: 'Insulin in the flow phase?', a: 'Normal or high with resistance' },
 { q: 'Acid–base problem in the ebb phase?', a: 'Lactic acidosis' },
 { q: 'Most important trigger of the stress response?', a: 'Tissue injury' },
 { q: 'Two arms of the injury response?', a: 'Neurohormonal and inflammatory' },
 { q: 'Role of vagal acetylcholine?', a: 'Reduces macrophage activation (anti-inflammatory)' },
 { q: 'Role of cortisol?', a: 'Mobilises muscle amino acids, gluconeogenesis' },
 { q: 'Role of glucagon?', a: 'Glycogenolysis and gluconeogenesis' },
 { q: 'Main pro-inflammatory cytokines?', a: 'TNF, IL-1, IL-6' },
 { q: 'Main anti-inflammatory cytokines?', a: 'IL-4, IL-10, IL-13' },
 { q: 'Effect of IL-6 on IGF-1?', a: 'Lowers it, causing proteolysis' },
 { q: 'Positive acute-phase proteins?', a: 'CRP, fibrinogen' },
 { q: 'Negative acute-phase proteins?', a: 'Albumin, prealbumin, transferrin' },
 { q: 'What is CARS?', a: 'Compensatory anti-inflammatory response syndrome' },
 { q: 'SIRS temperature criteria?', a: '≥ 38 or ≤ 36 °C' },
 { q: 'SIRS white cell criteria?', a: '≥ 12 000, ≤ 4000 or ≥ 10% bands' },
 { q: 'Sepsis-3 criterion for organ dysfunction?', a: 'SOFA rise ≥ 2', ref: 'JAMA 2016' },
 { q: 'Septic shock lactate threshold?', a: '> 2 mmol/L', ref: 'JAMA 2016' },
 { q: 'Ketosis after injury?', a: 'Blunted' },
 { q: 'Does feeding stop nitrogen loss after trauma?', a: 'No, it only increases synthesis' },
 { q: 'Where are the volume receptors?', a: 'Left atrial wall' },
 { q: 'Dolor means?', a: 'Pain' },
 { q: 'Pre-op fasting: clear fluids and solids?', a: '2 h and 6 h', ref: 'ESPEN 2025' }
],
mcqs: [
 { q: 'Six hours after major trauma, before resuscitation, you expect:', options: ['High cardiac output', 'Fever', 'High oxygen consumption', 'Low temperature and lactic acidosis'], answer: 3, explain: ['Flow phase', 'Flow phase', 'Flow phase', 'Ebb phase'], ref: 'Lecture' },
 { q: 'Glucose is high on day 4 after trauma because of:', options: ['Absent insulin', 'Insulin resistance and hepatic glucose output', 'Low cortisol', 'Excess ketosis'], answer: 1, explain: ['Insulin is normal or high', 'Flow phase', 'Cortisol is high', 'Ketosis is blunted'], ref: 'Lecture' },
 { q: 'Anti-inflammatory cytokine:', options: ['IL-10', 'TNF', 'IL-1', 'IL-6'], answer: 0, explain: ['Correct', 'Pro-inflammatory', 'Pro-inflammatory', 'Mainly pro-inflammatory'], ref: 'Lecture' },
 { q: 'Pneumonia, MAP 68 mmHg on noradrenaline, lactate 4 after fluids:', options: ['SIRS', 'Severe sepsis', 'Septic shock', 'CARS'], answer: 2, explain: ['Incomplete', 'Obsolete term', 'Vasopressor + lactate > 2', 'Late immunosuppression'], ref: 'Sepsis-3 2016' },
 { q: 'Which distinguishes injury from simple starvation?', options: ['Marked ketosis', 'Low metabolic rate', 'Protein sparing', 'Blunted ketosis with high protein loss'], answer: 3, explain: ['Starvation', 'Starvation', 'Starvation', 'Injury'], ref: 'Standard physiology' },
 { q: 'Which falls in the acute-phase response?', options: ['CRP', 'Fibrinogen', 'Albumin', 'Ferritin'], answer: 2, explain: ['Rises', 'Rises', 'Negative acute-phase protein', 'Rises'], ref: 'Standard physiology' },
 { q: 'Vagal efferent activity after injury:', options: ['Reduces macrophage cytokine release', 'Causes lipolysis', 'Releases cortisol', 'Causes tachycardia'], answer: 0, explain: ['Cholinergic anti-inflammatory pathway', 'Catecholamines', 'ACTH', 'Sympathetic'], ref: 'Lecture' },
 { q: 'Feeding a patient in the flow phase will:', options: ['Abolish nitrogen loss', 'Increase protein synthesis but not stop the loss', 'Stop insulin resistance', 'Cause ketosis'], answer: 1, explain: ['Loss continues', 'Correct', 'Persists', 'No'], ref: 'Lecture' },
 { q: 'After oesophagectomy, oral intake is expected below 50% for 7 days. Best plan:', options: ['Wait 7 days', 'Dextrose 5% only', 'Parenteral only', 'Enteral feeding within 24 h'], answer: 3, explain: ['Delays', 'Inadequate', 'Enteral first', 'ESPEN'], ref: 'ESPEN 2025' },
 { q: 'Clear fluids before elective surgery are allowed until:', options: ['2 hours', '6 hours', '8 hours', 'Midnight'], answer: 0, explain: ['Correct', 'Solids', 'Too long', 'Obsolete'], ref: 'ESPEN 2025' },
 { q: 'A prolonged immunosuppressed state with late organ failure after injury reflects excessive:', options: ['SIRS', 'CARS', 'Ebb response', 'Catecholamines'], answer: 1, explain: ['Early failure', 'Correct', 'First 24 h', 'No'], ref: 'Lecture' }
]
});
