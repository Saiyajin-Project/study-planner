STUDY_CONTENT.add({
units: ['934454b265', '290a0cf57e'],
title: 'Shock',
verified: '2026-12-02',
guidelines: ['ATLS 11th ed. (ACS 2025)', 'Surviving Sepsis Campaign 2026', 'Sepsis-3 (2016)', 'Bailey & Love 28th ed. (2023)'],
sources: [
  'Lecture: Shock (Baghdad College of Medicine), based on Bailey & Love\'s Short Practice of Surgery, 25th ed.',
  'Bailey & Love\'s Short Practice of Surgery, 28th ed. (2023), ch. "Shock and blood transfusion"',
  'ACS Advanced Trauma Life Support (ATLS) Student Manual, 10th ed. (2018), ch. 3 Shock, and summaries of the 11th ed. update (2025)',
  'Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026 (Crit Care Med, March 2026) and 2021 edition',
  'Singer M et al. Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3), JAMA 2016',
  'Finfer S et al. SAFE trial (albumin vs saline), NEJM 2004; Myburgh/Perner 6S & CHEST trials (hydroxyethyl starch), NEJM 2012'
],
lecture: [
 { h: '1. Definition & pathophysiology', html: `
  <p><b>Shock</b> is failure of the circulation to perfuse the tissues and deliver enough oxygen for their needs. Cells deprived of oxygen switch to anaerobic glycolysis, which makes little energy and produces <b>lactate</b>, so a rising lactate and metabolic acidosis are the biochemical signature of shock. The problem is <b>perfusion</b>, not blood pressure: pressure can be kept normal by intense vasoconstriction while organs starve, and a low pressure may be well tolerated in a fit patient.</p>
  <p class="kt"><b>Key Takeaway:</b> Shock = inadequate tissue oxygen delivery → anaerobic metabolism → lactic acidosis. Judge perfusion, not blood pressure alone.</p>
  <p>Circulation depends on three components: a <b>pump</b> (the heart), <b>vascular tone</b> (resistance in the vessels) and <b>blood volume</b>. The body can compensate for failure of one; failure of two or more produces shock. <b>Mean arterial pressure (MAP) = (2 × diastolic + systolic) ÷ 3</b>; for example 120/60 gives 80 mmHg. MAP = cardiac output × systemic vascular resistance, so a fall in either flow or resistance lowers it.</p>
  <p class="kt"><b>Key Takeaway:</b> Pump, tone, volume: one failure is compensated, two or more cause shock. MAP = (2 × DBP + SBP)/3 = cardiac output × resistance.</p>
  <p><b>Compensation</b> starts within seconds. Arterial baroreceptors in the <b>carotid sinus and aortic arch</b>, and atrial stretch receptors, sense the fall and increase <b>sympathetic drive</b>. The heart beats faster and harder, and the skin, gut, muscle and kidney vessels constrict to divert blood to the <b>brain and heart, which are spared</b>. This explains the early signs: tachycardia, cold pale skin, oliguria and a narrow pulse pressure. Chemoreceptors sense acidosis and CO₂ and drive tachypnoea. The kidney's juxtaglomerular cells release renin, activating the renin–angiotensin–aldosterone system to retain salt and water. Antidiuretic hormone (ADH) saves water, and adrenaline, noradrenaline and cortisol rise.</p>
  <p class="kt"><b>Key Takeaway:</b> Baroreceptor-driven sympathetic response plus renin–angiotensin–aldosterone and ADH protect brain and heart at the cost of skin, gut, muscle and kidney — hence tachycardia, cold skin and oliguria.</p>
  <p>If shock continues, the <b>microcirculation</b>, which is under local control, fails. Acid and local mediators relax the precapillary sphincters while the venules remain constricted. Blood pools in the capillaries, pressure inside them rises, and fluid leaks out, so the circulating volume falls further: a vicious circle. Bradykinin and histamine add vasodilatation and permeability. When flow is restored, <b>ischaemia–reperfusion injury</b> washes accumulated acid, potassium (K⁺), myoglobin and inflammatory mediators into the circulation, which can cause arrhythmias and distant organ injury.</p>
  <p class="kt"><b>Key Takeaway:</b> Prolonged shock → microcirculatory failure, pooling and capillary leak (a vicious circle). Reperfusion releases acid, potassium and mediators.</p>` },
 { h: '2. Types of shock', html: `
  <p>Classifying shock by mechanism tells you what to fix. <b>Hypovolaemic</b> shock (the commonest in surgery) is loss of volume: haemorrhage, burns, vomiting, fistula, bowel obstruction, dehydration. The heart is empty, so the jugular venous pressure (<b>JVP</b>) is <b>low</b> and the patient is cold and clammy. <b>Cardiogenic</b> shock is pump failure: myocardial infarction (MI) with loss of about 40 % of the left ventricle (LV), arrhythmia, myocarditis or valve failure. Blood backs up, so the JVP is <b>high</b> and the lungs crackle. <b>Obstructive</b> shock is a mechanical block to filling or outflow: tension pneumothorax, cardiac tamponade, massive pulmonary embolism (PE). The JVP is high, with absent breath sounds (tension) or muffled heart sounds (tamponade).</p>
  <p class="kt"><b>Key Takeaway:</b> Low JVP = hypovolaemic. High JVP = cardiogenic (crackles) or obstructive (tension, tamponade, PE).</p>
  <p><b>Distributive</b> shock is loss of vascular tone, so blood pools in a widened circulation. <b>Septic</b> shock: infection with organ dysfunction; patients are warm and flushed early (vasodilatation), and cold and mottled late. <b>Anaphylactic</b> shock: immunoglobulin E (IgE)-mediated mast-cell release after stings, drugs, foods or contrast, with urticaria, stridor, wheeze and vasodilatation. <b>Neurogenic</b> shock: spinal cord injury above T6 cuts sympathetic outflow, causing <b>hypotension with bradycardia</b> and warm skin. Always exclude bleeding first. <b>Endocrine</b> shock: adrenal crisis, myxoedema or thyroid storm. Think of hydrocortisone for refractory hypotension.</p>
  <p class="kt"><b>Key Takeaway:</b> Distributive shock (septic, anaphylactic, neurogenic) = lost vascular tone. Neurogenic = hypotension + bradycardia + warm skin. Refractory hypotension → consider adrenal crisis.</p>
  <table><tr><th>Type</th><th>Causes</th><th>Clues</th></tr>
  <tr><td><b>Hypovolaemic</b></td><td>Haemorrhage, burns, vomiting, fistula, obstruction, dehydration</td><td>Cold, clammy, <b>low JVP</b></td></tr>
  <tr><td><b>Cardiogenic</b></td><td>MI (≈ 40 % of LV lost), arrhythmia, myocarditis, valve failure</td><td>Cold, <b>high JVP</b>, crackles</td></tr>
  <tr><td><b>Obstructive</b></td><td>Tension pneumothorax, tamponade, massive PE</td><td>High JVP; absent breath sounds or muffled heart</td></tr>
  <tr><td><b>Septic</b></td><td>Infection + organ dysfunction</td><td>Warm early, cold and mottled late</td></tr>
  <tr><td><b>Anaphylactic</b></td><td>IgE mast-cell release</td><td>Urticaria, stridor, wheeze</td></tr>
  <tr><td><b>Neurogenic</b></td><td>Cord injury above T6</td><td><b>Hypotension + bradycardia</b>, warm</td></tr>
  <tr><td><b>Endocrine</b></td><td>Adrenal crisis, myxoedema, thyroid storm</td><td>Refractory hypotension</td></tr></table>
  <p>The second lecture divides hypovolaemic shock into four forms: <b>haemorrhagic</b>; <b>traumatic haemorrhagic</b> (bleeding plus tissue injury and its mediators); <b>hypovolaemic in the narrow sense</b> (plasma or water loss in dehydration, with a rising haematocrit); and <b>traumatic hypovolaemic</b> (burns, where plasma leaks from injured tissue).</p>
  <p class="kt"><b>Key Takeaway:</b> Hypovolaemic shock can be loss of whole blood (haemorrhage) or of plasma/water (dehydration, burns: rising haematocrit), with or without tissue injury.</p>` },
 { h: '3. Stages of shock', html: `
  <p>The lecture describes shock as progressing through four stages as compensation is overwhelmed. <b>Initial</b> (MAP falls by less than 10 mmHg): fully compensated, with only a slight rise in pulse or diastolic pressure. <b>Compensatory</b> (10–15 mmHg): renin, ADH and catecholamines act, causing tachycardia, oliguria and thirst. Acidosis (pH &lt; 7.35) and potassium may rise. <b>Progressive</b> (more than 20 mmHg): vital organs become hypoxic and capillaries leak and pool, so immediate reversal is needed. <b>Refractory</b>: widespread cell death and multiple organ failure, where treatment no longer works.</p>
  <p class="kt"><b>Key Takeaway:</b> Initial → compensatory → progressive → refractory. The window for full recovery closes as microcirculatory failure sets in.</p>
  <table><tr><th>Stage</th><th>MAP fall (lecture)</th><th>Features</th></tr>
  <tr><td><b>Initial</b></td><td>&lt; 10 mmHg</td><td>Compensated; slight rise in pulse or diastolic pressure</td></tr>
  <tr><td><b>Compensatory</b></td><td>10–15 mmHg</td><td>Tachycardia, oliguria, thirst; pH &lt; 7.35, K⁺ may rise</td></tr>
  <tr><td><b>Progressive</b></td><td>&gt; 20 mmHg</td><td>Vital organ hypoxia, capillary leak — reverse now</td></tr>
  <tr><td><b>Refractory</b></td><td>–</td><td>Multiple organ failure; treatment ineffective</td></tr></table>
  <p><span class="tag new">NEW</span> These stages help understanding, but treatment is guided by perfusion markers (lactate, urine output, capillary refill, mental state) and the response to resuscitation, not by fixed MAP steps.</p>
  <p class="kt"><b>Key Takeaway:</b> Use the stages to understand shock, but treat according to perfusion markers and response.</p>` },
 { h: '4. Severity of haemorrhagic shock', html: `
  <p><span class="tag new">NEW</span> The ATLS 11th edition (2025) <b>removed the Class I–IV blood-loss percentages</b>, because real patients do not follow the table: age, drugs and fitness change the response. Severity is now graded from mild to major using heart rate, blood pressure, pulse pressure, respiratory rate, urine output, consciousness, base deficit and lactate. It also uses the <b>response to resuscitation</b>: a <b>responder</b> stabilises with an initial bolus; a <b>transient responder</b> improves then deteriorates (ongoing bleeding); a <b>non-responder</b> does not improve (massive bleeding or another cause). Finally it uses the need for operative control. <span class="tag new">NEW</span> A <b>shock index (heart rate ÷ systolic BP) above 1</b> suggests significant bleeding.</p>
  <p class="kt"><b>Key Takeaway:</b> Grade bleeding by the whole picture plus the response to resuscitation (responder, transient, non-responder). Shock index > 1 = significant haemorrhage.</p>
  <p>The older classes are still asked in exams. <b>Class I</b>: below 15 % loss, minimal signs. <b>Class II</b>: 15–30 %, tachycardia and a <b>narrow pulse pressure</b> (diastolic rises with vasoconstriction). <b>Class III</b>: 31–40 %, blood pressure falls and confusion appears. <b>Class IV</b>: above 40 %, life-threatening. The lecture's "30 %" and "40 %" boundaries come from this table. Rarely, a very large loss causes paradoxical <b>bradycardia</b> (a vagal reflex from an empty ventricle). Patients on beta-blockers or with pacemakers, athletes and the elderly may show <b>no tachycardia</b>, which is a trap.</p>
  <p class="kt"><b>Key Takeaway:</b> Old classes: II (15–30 %) = tachycardia and narrow pulse pressure; III (31–40 %) = hypotension and confusion. Beta-blockers, pacemakers, athletes and old age can hide tachycardia.</p>
  <p>For <b>dehydration and burns</b> the lecture grades by fluid deficit. <b>Mild</b> (up to 25 mL/kg): thirst and dry mouth. <b>Moderate</b> (up to 50 mL/kg): blood pressure falls, pulse rises, oliguria. <b>Severe</b> (up to 75 mL/kg): systolic below 80, pulse above 120, anuria and confusion.</p>
  <p class="kt"><b>Key Takeaway:</b> Dehydration: mild ≤ 25, moderate ≤ 50, severe ≤ 75 mL/kg deficit.</p>` },
 { h: '5. Effects on organs', html: `
  <p>Each organ fails in a way that reflects how it is perfused and what it does. <b>Lung</b>: tachypnoea early. Later, inflammatory mediators make the alveolar capillaries leak, causing <b>acute respiratory distress syndrome (ARDS)</b>: stiff, waterlogged lungs with severe hypoxia. <span class="tag new">NEW</span> ARDS is treated with lung-protective ventilation (low tidal volumes) and positive end-expiratory pressure (PEEP), and prone positioning if severe. Heparin is not a treatment, and diuretics are used only for fluid overload. <b>Metabolic</b>: lactic acidosis with a compensatory respiratory alkalosis (hyperventilation). The lecture's "respiratory acidosis" is wrong: the primary disorder is <b>metabolic</b>. <b>Heart</b>: depressed by acidosis, ischaemia and circulating mediators (the old "myocardial depressant factor").</p>
  <p class="kt"><b>Key Takeaway:</b> Lung → ARDS (protective ventilation, PEEP, prone). Acid–base → metabolic (lactic) acidosis with respiratory compensation, not respiratory acidosis.</p>
  <p><b>Coagulation</b>: tissue factor and endothelial injury trigger <b>disseminated intravascular coagulation (DIC)</b>. Microthrombi form first, then factors and platelets are consumed, causing bleeding, with low platelets and fibrinogen and a raised D-dimer. <b>Kidney</b>: oliguria from vasoconstriction, then acute tubular injury if prolonged. <b>Gut</b>: ischaemia breaks the mucosal barrier (bacterial translocation), causes stress ulcers and delays emptying. <b>Brain</b>: anxiety → confusion → coma as perfusion falls.</p>
  <p class="kt"><b>Key Takeaway:</b> DIC (clots then bleeding), acute kidney injury, gut barrier failure and stress ulcers, and falling consciousness all follow prolonged hypoperfusion.</p>
  <p><b>Multiple organ dysfunction syndrome (MODS)</b> is progressive failure of two or more organs: usually the lung early, then gut, liver and kidney. It is driven by the inflammatory response and reperfusion. Prevent it by rapid reversal of shock, source control and early enteral feeding. <span class="tag new">NEW</span> The Sequential Organ Failure Assessment (SOFA) score describes severity. The lecture's fixed day-by-day course and "100 % mortality with three organs" overstate today's outcomes.</p>
  <p class="kt"><b>Key Takeaway:</b> MODS = sequential organ failure. Prevent it with fast resuscitation, source control and enteral feeding. Score it with SOFA.</p>` },
 { h: '6. Clinical monitoring & endpoints', html: `
  <p>The <b>early signs</b> of shock are the compensatory responses: tachycardia, tachypnoea, anxiety, a <b>narrow pulse pressure</b> (normal 30–50 mmHg), cool skin, capillary refill longer than 2–3 s and oliguria. <b>Late signs</b> are decompensation: falling blood pressure in a young patient, cyanosis and coma. Hypotension alone does not equal shock, and a normal blood pressure does not exclude it.</p>
  <p class="kt"><b>Key Takeaway:</b> Look for early compensation (tachycardia, narrow pulse pressure, cool skin, slow capillary refill, oliguria). Hypotension is a late sign.</p>
  <p><b>Targets</b>: urine output ≥ 0.5 mL/kg/h (about 35 mL/h; children 1 mL/kg/h) and <b>MAP ≥ 65 mmHg</b> (the lecture says above 60). <span class="tag new">NEW</span> The Surviving Sepsis Campaign (SSC) 2026 accepts 60–65 mmHg in older patients. Monitor with an electrocardiogram (ECG), oxygen saturation (SpO₂), an arterial line and blood gas, <b>lactate and base deficit</b>, capillary refill, temperature, a urinary catheter and echocardiography. Central venous pressure (CVP) is a trend, not a target.</p>
  <p class="kt"><b>Key Takeaway:</b> Aim for urine ≥ 0.5 mL/kg/h and MAP ≥ 65 (60–65 if elderly). Monitor lactate and base deficit; CVP is only a trend.</p>
  <p><b>Endpoints</b>: a normal pulse, blood pressure and urine output are not enough, because the gut and muscle may remain underperfused (<b>occult hypoperfusion</b>) while the central signs look normal. Follow <b>lactate clearance</b>, base deficit, mental state and capillary refill. <span class="tag new">NEW</span> Do not wait for the lecture's triggers (systolic ≤ 80, pulse pressure ≤ 20, pulse ≥ 120). Start treatment at the first evidence of poor perfusion.</p>
  <p class="kt"><b>Key Takeaway:</b> Resuscitate until lactate clears (beware occult hypoperfusion), and start at the first sign of poor perfusion, not at late thresholds.</p>` },
 { h: '7. Management principles', html: `
  <p>Management combines general resuscitation with treatment of the specific mechanism. Begin with <b>xABCDE</b>: stop catastrophic bleeding; secure the airway; give oxygen; place two 14–16 gauge (G) cannulas or intraosseous access; send bloods with cross-match, gas and lactate; insert a urinary catheter.</p>
  <p class="kt"><b>Key Takeaway:</b> xABCDE, oxygen, two large-bore cannulas (or intraosseous), bloods with lactate, catheter.</p>
  <p><span class="tag new">NEW</span> In <b>haemorrhagic shock</b> the cure is to stop the bleeding. Resuscitate with <b>blood products</b> (red cells, plasma and platelets in balanced ratios), with crystalloid only as a limited bridge, because crystalloid dilutes clotting factors, cools the patient and worsens acidosis. Give <b>tranexamic acid</b> within 3 h. Accept <b>permissive hypotension</b> until bleeding is controlled (not with head injury). Give calcium and keep the patient warm. The old "3:1 rule" (3 mL crystalloid per mL of blood lost) is abandoned. For <b>other hypovolaemia</b>, give balanced crystalloid boluses and treat the cause. 5 % dextrose is unsuitable because it distributes into all body water and so stays poorly in the vessels. <span class="tag new">NEW</span> Half-normal saline is also unsuitable (the lecture lists it). <b>Colloids</b>: albumin is no better than saline in general (SAFE trial). Starches, gelatin and dextran are avoided (kidney injury, bleeding, anaphylaxis). Fresh frozen plasma (FFP) is for clotting, not for volume.</p>
  <p class="kt"><b>Key Takeaway:</b> Bleeding: stop it, blood products, TXA, permissive hypotension, warm. Other hypovolaemia: balanced crystalloid. No dextrose, half-saline or starch.</p>
  <p>Treat the specific mechanism. <b>Cardiogenic</b>: reperfuse an MI by percutaneous coronary intervention (PCI), give an inotrope or vasopressor, and be cautious with fluid. <b>Obstructive</b>: decompress a tension pneumothorax, drain a tamponade, give thrombolysis or perform embolectomy for PE. <b>Neurogenic</b>: exclude bleeding, then give fluid, noradrenaline, and atropine for bradycardia; ATLS 11 targets MAP above 90 in spinal cord injury. <b>Adrenal crisis</b>: hydrocortisone 100 mg IV and saline. <span class="tag new">NEW</span> <b>Diuretics do not treat the oliguria of shock</b>, which is caused by poor perfusion, not by a kidney that needs flushing. Raising the legs is a brief test of fluid responsiveness, not a treatment. Pass a nasogastric tube for vomiting or ileus. <span class="tag new">NEW</span> <b>Keep the patient warm</b> with warmed fluids and forced warm air; the old fear of warming the skin must not leave a bleeding patient cold.</p>
  <p class="kt"><b>Key Takeaway:</b> Fix the mechanism (PCI, decompression, drainage, noradrenaline, hydrocortisone). Never treat shock oliguria with diuretics, and always keep the patient warm.</p>` },
 { h: '8. Septic and anaphylactic shock', html: `
  <p><span class="tag new">NEW</span> <b>Sepsis</b> (Sepsis-3) is life-threatening organ dysfunction (a rise in SOFA score of ≥ 2) caused by a dysregulated host response to infection. <b>Septic shock</b> is sepsis needing a vasopressor to keep MAP ≥ 65 mmHg <b>and</b> a lactate above 2 mmol/L despite fluids. The older systemic inflammatory response syndrome (SIRS) criteria no longer define sepsis. Risk factors are urinary, abdominal and chest sources, invasive devices, extremes of age, steroids and immunosuppression. Gram-negative endotoxin is the classic trigger, but Gram-positive and Gram-negative organisms now cause similar shares.</p>
  <p class="kt"><b>Key Takeaway:</b> Sepsis = infection + organ dysfunction (SOFA ≥ 2). Septic shock = vasopressor needed for MAP ≥ 65 and lactate > 2 despite fluids.</p>
  <p>Treatment is time-critical, because each hour's delay in antibiotics raises mortality. (1) Take cultures, then give antibiotics <b>at once (within 1 hour)</b>, and measure lactate. (2) Give crystalloid ≥ 30 mL/kg within 3 hours (balanced solutions suggested). (3) Start <b>noradrenaline first</b> (peripherally if needed) to restore vascular tone; add vasopressin next, and hydrocortisone if vasopressors are still needed. (4) Achieve <b>source control</b> as soon as possible, ideally within 6 hours: drain, debride, remove the device.</p>
  <p class="kt"><b>Key Takeaway:</b> Sepsis: cultures and antibiotics within 1 h, 30 mL/kg crystalloid, noradrenaline first, source control within ~6 h.</p>
  <p><b>Anaphylaxis</b> is mast-cell release causing vasodilatation, capillary leak and bronchospasm. <b>Adrenaline</b> reverses all three (α vasoconstriction, β₂ bronchodilatation, mast-cell stabilisation). Give <b>intramuscular (IM) adrenaline 0.5 mg (0.5 mL of 1 mg/mL) into the outer thigh</b>, repeated after 5 minutes if needed. Lie the patient flat with legs raised, and give oxygen and fluid; use an adrenaline infusion if refractory. Antihistamines and steroids are not first line. Measure tryptase, and observe for a biphasic reaction.</p>
  <p class="kt"><b>Key Takeaway:</b> Anaphylaxis: IM adrenaline 0.5 mg in the thigh (repeat at 5 min), lie flat, oxygen, fluid. Antihistamines and steroids are secondary.</p>` },
 { h: '9. How not to mix this up', html: `
  <table class="mix"><tr><th>Item</th><th>What makes it different</th></tr>
  <tr><td>Hypovolaemic vs cardiogenic</td><td>Both cold. Hypovolaemic: flat neck veins, clear lungs, responds to fluid. Cardiogenic: raised JVP, crackles, worsens with fluid; ECG and echo show the cause.</td></tr>
  <tr><td>Cardiogenic vs obstructive</td><td>Both have a high JVP. Obstructive: unilateral absent breath sounds (tension), muffled heart sounds and a pericardial effusion (tamponade), right heart strain (PE). Cardiogenic: crackles, poor LV on echo.</td></tr>
  <tr><td>Septic vs hypovolaemic</td><td>Septic: fever or hypothermia, warm peripheries early, infection source. Hypovolaemic: cold from the start, visible loss.</td></tr>
  <tr><td>Neurogenic vs spinal shock</td><td>Neurogenic shock: haemodynamic (hypotension + bradycardia from lost sympathetic tone). Spinal shock: neurological (flaccid areflexia below the lesion, temporary).</td></tr>
  <tr><td>Neurogenic vs haemorrhagic</td><td>Neurogenic: bradycardia, warm dry skin. Haemorrhagic: tachycardia, cold clammy skin. Exclude bleeding first in any injured patient.</td></tr>
  <tr><td>Metabolic vs respiratory acidosis in shock</td><td>Shock: metabolic (lactic) acidosis, low bicarbonate, low CO₂ from compensation. Respiratory acidosis: high CO₂ from hypoventilation.</td></tr>
  <tr><td>Responder vs transient vs non-responder</td><td>Responder: stable after bolus. Transient: improves then deteriorates (ongoing bleeding → surgery). Non-responder: no improvement (massive bleeding or a non-haemorrhagic cause).</td></tr></table>
  <p class="kt"><b>Key Takeaway:</b> JVP, lung sounds, skin temperature and heart rate quickly sort shock into hypovolaemic, cardiogenic, obstructive or distributive.</p>` },
 { h: '10. Key abbreviations', html: `
  <dl class="abbr"><dt>MAP</dt><dd>mean arterial pressure</dd><dt>SBP / DBP</dt><dd>systolic / diastolic blood pressure</dd><dt>JVP</dt><dd>jugular venous pressure</dd><dt>CVP</dt><dd>central venous pressure</dd><dt>ADH</dt><dd>antidiuretic hormone</dd><dt>MI</dt><dd>myocardial infarction</dd><dt>LV</dt><dd>left ventricle</dd><dt>PE</dt><dd>pulmonary embolism</dd><dt>IgE</dt><dd>immunoglobulin E</dd><dt>ARDS</dt><dd>acute respiratory distress syndrome</dd><dt>PEEP</dt><dd>positive end-expiratory pressure</dd><dt>DIC</dt><dd>disseminated intravascular coagulation</dd><dt>MODS</dt><dd>multiple organ dysfunction syndrome</dd><dt>SOFA</dt><dd>Sequential Organ Failure Assessment</dd><dt>SIRS</dt><dd>systemic inflammatory response syndrome</dd><dt>SSC</dt><dd>Surviving Sepsis Campaign</dd><dt>ECG</dt><dd>electrocardiogram</dd><dt>SpO₂</dt><dd>peripheral oxygen saturation</dd><dt>PCI</dt><dd>percutaneous coronary intervention</dd><dt>FFP</dt><dd>fresh frozen plasma</dd><dt>TXA</dt><dd>tranexamic acid</dd><dt>IO / IM / IV</dt><dd>intraosseous / intramuscular / intravenous</dd><dt>ATLS</dt><dd>Advanced Trauma Life Support</dd></dl>` }
],
summary: [
 { h: 'Definition & pathophysiology', points: [
   'Shock = circulatory failure → inadequate tissue perfusion and oxygen delivery → cellular hypoxia, switch to <b>anaerobic metabolism → lactic acidosis</b>.',
   'Perfusion depends on 3 components: <b>pump (heart), vascular tone, blood volume</b>. One can compensate for another; failure of more than one causes shock.',
   '<b>MAP = (2 × diastolic + systolic) ÷ 3</b>; e.g. 120/60 → MAP 80. MAP ≥ 65 mmHg is the standard resuscitation target (SSC); the lecture\'s "> 60" is the classic minimum for coronary, cerebral and renal perfusion.',
   'Compensation: baroreceptors (carotid sinus and aortic arch) → sympathetic activation (↑HR, ↑contractility, vasoconstriction of skin, gut, kidney, sparing <b>brain and heart</b>); renin-angiotensin-aldosterone; ADH (vasopressin); thirst.',
   'Ischaemia-reperfusion injury: restoring flow to ischaemic beds releases acid, K⁺, myoglobin and inflammatory mediators → can worsen organ injury (SIRS, MODS).'
 ]},
 { h: 'Types of shock (Bailey & Love)', points: [
   '<b>Hypovolaemic</b> (most common in surgery): haemorrhage, burns, GI losses, dehydration.',
   '<b>Cardiogenic</b>: pump failure, e.g. MI, arrhythmia, myocarditis; high mortality.',
   '<b>Obstructive</b>: tension pneumothorax, cardiac tamponade, massive PE. ↓filling or outflow; JVP raised.',
   '<b>Distributive</b>: septic, anaphylactic, neurogenic (spinal cord injury above T6: <b>hypotension with bradycardia</b>, warm peripheries).',
   '<b>Endocrine</b>: Addisonian crisis, hypothyroidism/myxoedema, thyrotoxic crisis.',
   'Cold and clammy with a high JVP suggests cardiogenic or obstructive; cold and clammy with a low JVP suggests hypovolaemic; warm and vasodilated suggests distributive (early septic, anaphylactic, neurogenic).'
 ]},
 { h: 'Severity of haemorrhagic shock', points: [
   '<span class="tag new">NEW</span> <b>ATLS 11 (2025) removed the Class I–IV table with blood-loss percentages.</b> Severity is now graded on a spectrum from <b>mild to major</b> using clinical parameters (HR, BP, pulse pressure, RR, urine output, <b>level of consciousness</b>, base deficit/lactate), plus the <b>response to resuscitation</b> (responder, transient responder, non-responder) and the need for <b>operative haemorrhage control</b>.',
   '<span class="tag new">NEW</span> <b>Shock index (HR ÷ SBP)</b> > 1 and ETCO₂ are used as early markers; <b>lactate</b> monitors the progress of resuscitation.',
   'Older teaching (ATLS 10, still in many exam banks): Class I < 15% (normal signs); Class II 15–30% (tachycardia, narrowed pulse pressure, normal SBP); Class III 31–40% (SBP falls, HR > 120, confusion); Class IV > 40% (HR > 140, negligible urine). Know it, but recognise it is no longer the ATLS standard.',
   'Hypotension is a <b>late</b> sign in young adults. Tachycardia and narrowed pulse pressure come first. Beta-blockers, pacemakers, athletes, elderly and pregnancy can mask the tachycardia.'
 ]},
 { h: 'Clinical monitoring & endpoints', points: [
   'Urine output target: <b>≥ 0.5 mL/kg/h in adults</b> (≈ 35 mL/h), 1 mL/kg/h in children. Catheterise.',
   'Early signs: tachycardia, tachypnoea, anxiety, narrowed pulse pressure, cool peripheries, delayed capillary refill. Cyanosis and falling BP are late.',
   'Septic shock (Sepsis-3): vasopressors needed to keep <b>MAP ≥ 65 mmHg and lactate > 2 mmol/L despite adequate fluids</b>.',
   'Endpoints of resuscitation: normal HR, BP and urine output are not enough ("occult hypoperfusion"). Also follow <b>lactate clearance and base deficit</b>, mental state, capillary refill.'
 ]},
 { h: 'Management principles', points: [
   'ABCDE (trauma: <b>&lt;C&gt;ABCDE</b>, i.e. control catastrophic external haemorrhage first). High-flow oxygen, two large-bore IV cannulae (14–16G), bloods incl. crossmatch, lactate, ABG.',
   '<span class="tag new">NEW</span> <b>Haemorrhagic shock</b> (ATLS 11: blood and blood products incl. whole blood are the preferred resuscitation fluids): stop the bleeding (direct pressure, tourniquet, pelvic binder, surgery or angioembolisation). Limit crystalloid (≈ 1 L adult) as a bridge. Early <b>balanced blood products (≈ 1:1:1 RBC:plasma:platelets)</b>, massive transfusion protocol, tranexamic acid within 3 h of injury, permissive hypotension until haemorrhage control (not in head injury).',
   '<b>Septic shock</b> (SSC 2026): cultures before antibiotics, antimicrobials immediately (ideally within 1 h), ≥ 30 mL/kg crystalloid within 3 h for hypoperfusion (balanced crystalloids preferred), vasopressor (norepinephrine first-line) to MAP ≈ 65 (60–65 if ≥ 65 years). Can start peripherally. Source control ideally within 6 h.',
   '<b>Anaphylaxis</b>: IM adrenaline 0.5 mg (0.5 mL of 1 mg/mL) into the anterolateral thigh, repeat after 5 min if needed. Fluids, oxygen. Antihistamines and steroids are second-line.',
   '<b>Cardiogenic</b>: avoid fluid overload, inotropes, treat cause (e.g. PCI for MI). <b>Obstructive</b>: needle/finger thoracostomy, pericardiocentesis, thrombolysis.'
 ]}
],
updates: [
 { text: '<b>ATLS 11 (2025) removed the Class I–IV haemorrhage table and its blood-loss percentages</b>, replacing it with a mild-to-major severity spectrum that includes response to resuscitation; level of consciousness replaces GCS in that table. Blood and blood products (including whole blood) are now the preferred resuscitation fluids; lactate monitors resuscitation.', ref: 'ATLS 11 Overview and Compendium of Changes (ACS 2025)' },
 { text: '<b>"3:1 rule" (3 mL crystalloid per mL blood lost) is outdated.</b> Large-volume crystalloid causes dilutional coagulopathy, acidosis and hypothermia (the "lethal triad"). Current ATLS: limited crystalloid as a bridge, then early balanced blood products and haemorrhage control.', ref: 'ATLS 10th ed. (2018) and 11th ed. update; Bailey & Love 28th ed.' },
 { text: '<b>SIRS criteria no longer define sepsis.</b> Sepsis-3: sepsis = life-threatening organ dysfunction (SOFA rise ≥ 2) caused by a dysregulated host response to infection. Septic shock = vasopressors for MAP ≥ 65 plus lactate > 2 mmol/L despite adequate fluids.', ref: 'Sepsis-3, JAMA 2016; used in SSC 2021 and 2026' },
 { text: '<b>Diuretics are not used to "treat" oliguria in shock.</b> Oliguria reflects hypoperfusion: restore volume and perfusion. Diuretics are only for proven fluid overload.', ref: 'Bailey & Love 28th ed.; KDIGO AKI guideline' },
 { text: '<b>Modified Trendelenburg position</b> has little evidence for sustained benefit. A passive leg raise is used as a short <i>test</i> of fluid responsiveness, not as a treatment.', ref: 'SSC 2021/2026 (dynamic measures of fluid responsiveness)' },
 { text: '<b>Lecture typo:</b> "Acidosis (pH < 2.45)" should read <b>pH < 7.35</b>.', ref: 'Normal arterial pH 7.35–7.45' },
 { text: '<b>Lecture slip:</b> atrial and arterial baroreceptor reflexes vasoconstrict <i>non-vital</i> beds (skin, gut, kidney, muscle) to preserve <b>brain and heart</b>. Brain and heart are spared, not constricted. Arterial baroreceptors sit in the <b>carotid sinus</b> and the aortic arch.', ref: 'Guyton & Hall Textbook of Medical Physiology, 14th ed.' },
 { text: '<b>Colloids:</b> albumin was as safe as saline (SAFE trial). <b>Hydroxyethyl starch increases AKI and death</b> in sepsis and should not be used. Dextran interferes with crossmatching. First-line fluids are balanced crystalloids (Ringer\'s lactate/Hartmann\'s), and RL is fine in most patients.', ref: 'SAFE (NEJM 2004); 6S and CHEST (NEJM 2012); SSC 2021/2026' },
 { text: '<b>Septic organisms:</b> Gram-positive and Gram-negative bacteria now cause similar shares of sepsis. Gram-negative <i>endotoxin</i> (LPS) is the classic trigger of septic shock.', ref: 'Harrison\'s Principles of Internal Medicine, 21st ed.' }
],
flashcards: [
 { q: 'Define shock.', a: 'Circulatory failure causing inadequate tissue perfusion and oxygenation, leading to anaerobic metabolism and lactic acidosis.', ref: 'Bailey & Love' },
 { q: 'Formula for mean arterial pressure (MAP)?', a: '(2 × diastolic + systolic) ÷ 3. E.g. 120/60 → 80 mmHg.' },
 { q: 'MAP target in septic shock?', a: '65 mmHg (SSC). For patients aged ≥ 65 years SSC 2026 suggests 60–65.', ref: 'SSC 2026' },
 { q: 'The 5 types of shock (Bailey & Love)?', a: 'Hypovolaemic, cardiogenic, obstructive, distributive (septic, anaphylactic, neurogenic), endocrine.' },
 { q: 'Most common type of shock in surgical practice?', a: 'Hypovolaemic (usually haemorrhagic).' },
 { q: 'Three causes of obstructive shock?', a: 'Tension pneumothorax, cardiac tamponade, massive pulmonary embolism.' },
 { q: 'Haemodynamic hallmark of neurogenic shock?', a: 'Hypotension with bradycardia and warm, vasodilated peripheries (loss of sympathetic tone, injury above T6).' },
 { q: 'What did ATLS 11 (2025) change about haemorrhagic shock classification?', a: 'Removed Class I–IV blood-loss percentages; uses a mild-to-major spectrum incl. response to resuscitation and need for operative control.', ref: 'ATLS 11' },
 { q: 'Old ATLS 10 "Class II" haemorrhage (still asked in exams)?', a: '15–30% loss: tachycardia, narrowed pulse pressure, normal systolic BP.' },
 { q: 'At roughly what blood loss does systolic BP fall (old Class III)?', a: '≈ 30–40% (> 1500 mL).' },
 { q: 'Shock index and its abnormal threshold?', a: 'HR ÷ systolic BP; > 1 suggests significant haemorrhage.', ref: 'ATLS 11' },
 { q: 'Preferred resuscitation fluid for haemorrhagic shock (ATLS 11)?', a: 'Blood and blood products, including whole blood.', ref: 'ATLS 11' },
 { q: 'Adult urine output target in resuscitation?', a: '≥ 0.5 mL/kg/h (≈ 35 mL/h for 70 kg). Children 1 mL/kg/h.' },
 { q: 'Is hypotension an early or late sign of haemorrhage in a young adult?', a: 'Late. Tachycardia and narrowed pulse pressure come first.' },
 { q: 'Sepsis-3 definition of septic shock?', a: 'Sepsis needing vasopressors to keep MAP ≥ 65 mmHg AND lactate > 2 mmol/L despite adequate fluid resuscitation.', ref: 'Sepsis-3, JAMA 2016' },
 { q: 'Timing of antibiotics in possible septic shock?', a: 'Immediately, ideally within 1 hour of recognition, after blood cultures if this causes no delay.', ref: 'SSC 2026' },
 { q: 'Initial fluid volume for sepsis-induced hypoperfusion?', a: 'At least 30 mL/kg IV crystalloid within the first 3 hours (balanced crystalloid preferred).', ref: 'SSC 2026' },
 { q: 'First-line vasopressor in septic shock?', a: 'Norepinephrine (noradrenaline). It may be started through a peripheral line.', ref: 'SSC 2021/2026' },
 { q: 'Anaphylaxis first-line treatment (adult)?', a: 'IM adrenaline 0.5 mg (0.5 mL of 1 mg/mL = 1:1000) into the anterolateral thigh. Repeat after 5 min if no improvement.', ref: 'Resuscitation Council UK 2021' },
 { q: 'What replaced the "3:1 crystalloid rule" in haemorrhagic shock?', a: 'Haemorrhage control + limited crystalloid as a bridge (≈ 1 L) + early balanced blood products (≈ 1:1:1) + TXA + permissive hypotension.', ref: 'ATLS 10th/11th ed.' },
 { q: 'The "lethal triad" of trauma?', a: 'Hypothermia, acidosis, coagulopathy.' },
 { q: 'Tranexamic acid in trauma: time limit?', a: 'Within 3 hours of injury (1 g over 10 min, then 1 g over 8 h). Benefit falls and harm rises after 3 h.', ref: 'CRASH-2, Lancet 2010' },
 { q: 'Which colloid should be avoided in sepsis and why?', a: 'Hydroxyethyl starch: increases acute kidney injury, need for dialysis and mortality.', ref: '6S trial, NEJM 2012' },
 { q: 'Why are pulse, BP and urine output insufficient endpoints of resuscitation?', a: 'They track organs whose flow is preserved until late. Gut and muscle can remain hypoperfused ("occult hypoperfusion"). Use lactate and base deficit too.', ref: 'Bailey & Love' },
 { q: 'Name 4 physiological compensations to hypovolaemia.', a: 'Sympathetic activation (↑HR, vasoconstriction), RAAS (↑Na/water retention), ADH release, shift of interstitial fluid into capillaries (↓hydrostatic pressure). Also thirst.' },
 { q: 'Early ("warm") vs late ("cold") septic shock skin?', a: 'Early: warm, flushed, vasodilated, high cardiac output. Late: cold, clammy, mottled, low cardiac output.' },
 { q: 'Multiple organ dysfunction syndrome: usual first organ to fail?', a: 'The lungs (acute lung injury / ARDS).' }
],
mcqs: [
 { q: 'A 25-year-old man is stabbed in the thigh. HR 112/min, BP 112/88 mmHg, RR 24, mildly anxious, urine output 25 mL/h. Which statement is correct?',
   options: ['He is not in shock because systolic BP is normal', 'He has early haemorrhagic shock: tachycardia and a narrowed pulse pressure precede hypotension', 'He has major (old "Class IV") haemorrhage', 'He should receive 3 L crystalloid before blood'], answer: 1,
   explain: ['Normal systolic BP does not exclude shock; young patients compensate until large losses.',
     'Correct: tachycardia and a narrowed pulse pressure (24 mmHg) with preserved SBP are early signs (old ATLS 10 "Class II", 15–30%). ATLS 11 grades this on a mild-to-major spectrum and stresses haemorrhage control and blood if he does not respond.',
     'Major haemorrhage shows hypotension, HR > 140, altered consciousness and negligible urine.',
     'Large crystalloid volumes are outdated; blood products are preferred (ATLS 11).'],
   point: 'Systolic BP stays normal until large losses; tachycardia + narrowed pulse pressure come first.', ref: 'ATLS 11 Compendium (2025); ATLS 10 Table 3-1' },
 { q: 'Which of the following is the EARLIEST reliable sign of hypovolaemic shock in a young adult?',
   options: ['Hypotension', 'Cyanosis', 'Tachycardia', 'Bradycardia'], answer: 2,
   explain: ['Hypotension appears only after ≈ 30% blood loss (Class III). It is a late sign in young patients with good compensation.',
     'Cyanosis is a late sign of severe hypoxaemia/peripheral shutdown.',
     'Tachycardia (with narrowed pulse pressure and cool peripheries) is the earliest measurable sign, from sympathetic compensation. Beware beta-blockers, athletes and pacemakers.',
     'Bradycardia suggests neurogenic shock, a pre-terminal state, or drugs (beta-blockers). It is not an early sign of hypovolaemia.'],
   ref: 'Bailey & Love 28th ed.; ATLS 10th ed.' },
 { q: 'A 70-kg patient is being resuscitated after a laparotomy. What is the minimum acceptable urine output?',
   options: ['10 mL/h', '20 mL/h', '35 mL/h', '100 mL/h'], answer: 2,
   explain: ['10 mL/h is frank oliguria indicating renal hypoperfusion.', '20 mL/h is below the target of 0.5 mL/kg/h (35 mL/h for 70 kg).',
     '0.5 mL/kg/h × 70 kg = 35 mL/h. This is the adult target in ATLS and Bailey & Love.', '100 mL/h is more than required. Chasing high outputs risks fluid overload.'],
   ref: 'ATLS 10th ed.; Bailey & Love' },
 { q: 'A motorcyclist has a cervical spinal cord injury. BP 80/50 mmHg, HR 52/min, warm dry peripheries. The most likely type of shock is:',
   options: ['Hypovolaemic', 'Neurogenic', 'Cardiogenic', 'Septic'], answer: 1,
   explain: ['Hypovolaemic shock causes tachycardia and cold, clammy peripheries. Always exclude occult bleeding in trauma, but this picture does not fit.',
     'Loss of sympathetic outflow (lesion above T6) causes vasodilation (warm skin) and unopposed vagal tone (bradycardia): <b>hypotension + bradycardia</b> is classic neurogenic shock.',
     'Cardiogenic shock causes cold peripheries and usually tachycardia, with signs of pump failure (raised JVP, pulmonary oedema).',
     'Septic shock does not occur immediately after injury, and it usually causes tachycardia.'],
   point: 'Neurogenic shock is a diagnosis of exclusion in trauma: rule out haemorrhage first.', ref: 'ATLS 10th ed., ch. Spine and spinal cord trauma' },
 { q: 'According to Sepsis-3, septic shock is defined as sepsis with:',
   options: ['≥ 2 SIRS criteria and hypotension', 'Vasopressors needed to keep MAP ≥ 65 mmHg and lactate > 2 mmol/L despite adequate fluids', 'Systolic BP < 90 mmHg and positive blood cultures', 'Lactate > 4 mmol/L alone'], answer: 1,
   explain: ['SIRS-based definitions (Sepsis-1/2) were abandoned in 2016 because SIRS is neither sensitive nor specific for infection-related organ dysfunction.',
     'This is the exact Sepsis-3 definition (Singer et al., JAMA 2016), used by SSC 2021 and 2026.',
     'Positive cultures are not required (many septic patients are culture-negative), and the definition uses MAP and lactate after fluids.',
     'Lactate > 4 indicates severe hypoperfusion and is part of older bundles, but alone it does not define septic shock.'],
   ref: 'Sepsis-3, JAMA 2016' },
 { q: 'In adult septic shock, the recommended INITIAL target MAP (SSC 2026) is:',
   options: ['55 mmHg', '65 mmHg', '80 mmHg', '90 mmHg'], answer: 1,
   explain: ['55 mmHg is below the threshold for organ autoregulation in most patients.',
     'SSC recommends an initial MAP target of 65 mmHg over higher targets (moderate certainty). For patients aged ≥ 65 years, 60–65 is suggested.',
     'Higher targets (80–85) did not improve outcomes (SEPSISPAM) and increased arrhythmias.',
     '90 mmHg is not a recommended target and requires excessive vasopressor exposure.'],
   ref: 'SSC 2026; Asfar et al. NEJM 2014 (SEPSISPAM); Lamontagne et al. JAMA 2020 (65 trial)' },
 { q: 'Which statement about fluid resuscitation in traumatic haemorrhagic shock is CORRECT according to current ATLS practice?',
   options: ['Give 3 mL crystalloid for every 1 mL of blood lost', 'Give 2 L crystalloid to every patient before considering blood', 'Limit crystalloid and transfuse blood products early in a balanced ratio', 'Use hydroxyethyl starch as the preferred colloid'], answer: 2,
   explain: ['The "3:1 rule" is outdated. Large crystalloid volumes cause dilutional coagulopathy, hypothermia and acidosis.',
     'The old 2-L bolus was reduced in ATLS 10th ed. to ≈ 1 L, and the 11th ed. update further emphasises crystalloid only as a bridge to blood.',
     'Correct: haemorrhage control + early balanced blood products (≈ 1:1:1) + massive transfusion protocol + TXA within 3 h + permissive hypotension (except in head injury).',
     'Starch solutions increase kidney injury and are not recommended in bleeding or critically ill patients.'],
   ref: 'ATLS 10th ed. (2018) and 11th ed. summaries; PROPPR trial (JAMA 2015)' },
 { q: 'A 30-year-old woman develops stridor, generalised urticaria and BP 70/40 mmHg minutes after IV co-amoxiclav. The FIRST drug to give is:',
   options: ['IV chlorphenamine', 'IV hydrocortisone', 'IM adrenaline 0.5 mg', 'Nebulised salbutamol'], answer: 2,
   explain: ['Antihistamines treat skin symptoms only and are not life-saving. Give them after adrenaline, if at all.',
     'Steroids act too slowly for the acute reaction and are no longer routine (RCUK 2021).',
     'IM adrenaline 0.5 mg (0.5 mL of 1 mg/mL) in the anterolateral thigh reverses vasodilation, bronchospasm and laryngeal oedema. Repeat after 5 min if needed. Also stop the drug, give oxygen and an IV fluid bolus.',
     'Salbutamol may help residual bronchospasm but does not treat airway oedema or hypotension.'],
   ref: 'Resuscitation Council UK, Emergency treatment of anaphylaxis (2021)' },
 { q: 'Which is NOT a cause of obstructive shock?',
   options: ['Tension pneumothorax', 'Cardiac tamponade', 'Massive pulmonary embolism', 'Acute myocardial infarction'], answer: 3,
   explain: ['Tension pneumothorax raises intrathoracic pressure and kinks the great veins, so venous return falls: obstructive.',
     'Tamponade prevents ventricular filling: obstructive (Beck\'s triad: hypotension, raised JVP, muffled heart sounds).',
     'Massive PE blocks right ventricular outflow: obstructive.',
     'MI causes primary pump failure: <b>cardiogenic</b> shock, not obstructive.'],
   ref: 'Bailey & Love 28th ed.' },
 { q: 'In a patient resuscitated to normal HR, BP and urine output, persistent lactate of 4.5 mmol/L most likely indicates:',
   options: ['Adequate resuscitation', 'Occult hypoperfusion of gut and muscle beds', 'Laboratory error until proven otherwise', 'Liver failure only'], answer: 1,
   explain: ['Normal macro-haemodynamics do not guarantee tissue perfusion.',
     'Bailey & Love describe "occult hypoperfusion": central organs are perfused but gut and muscle remain ischaemic. Ongoing lactate and base deficit show resuscitation is incomplete and predict MODS.',
     'A lactate this high should be acted on and repeated, not dismissed.',
     'Impaired hepatic clearance can raise lactate, but persistent hypoperfusion is the commonest and most dangerous cause here.'],
   ref: 'Bailey & Love 28th ed., Endpoints of resuscitation' },
 { q: 'Calculate the MAP of a patient with BP 90/60 mmHg.',
   options: ['60 mmHg', '70 mmHg', '75 mmHg', '80 mmHg'], answer: 1,
   explain: ['60 is the diastolic pressure, not the mean.', '(2 × 60 + 90) ÷ 3 = 210 ÷ 3 = <b>70 mmHg</b>.', '75 is the simple average of 90 and 60, which ignores that diastole lasts about twice as long as systole.', '80 overestimates.'] },
 { q: 'Which first-line vasopressor is recommended for septic shock?',
   options: ['Dopamine', 'Norepinephrine', 'Phenylephrine', 'Dobutamine'], answer: 1,
   explain: ['Dopamine causes more arrhythmias than norepinephrine and is no longer first-line.',
     'Norepinephrine is first-line. Vasopressin and then adrenaline are added if MAP stays inadequate. It may be started peripherally rather than delaying for a central line (SSC 2026).',
     'Phenylephrine (pure α-agonist) is not recommended first-line.',
     'Dobutamine is an inotrope for persistent hypoperfusion with cardiac dysfunction, not a first-line vasopressor.'],
   ref: 'SSC 2021 and 2026' },
 { q: 'Concerning fluids in shock, which is TRUE?',
   options: ['5% dextrose is a good volume expander', 'Albumin was shown to be as safe as saline in ICU patients', 'Hydroxyethyl starch reduces renal failure in sepsis', 'Dextran improves the accuracy of blood crossmatching'], answer: 1,
   explain: ['Dextrose 5% distributes into total body water, so only ≈ 1/12 stays intravascular. Never use it for resuscitation.',
     'SAFE trial (NEJM 2004, ~7000 ICU patients): no difference in 28-day mortality between 4% albumin and saline (worse in traumatic brain injury).',
     'The opposite is true: starches increased AKI, dialysis and mortality (6S, CHEST trials).',
     'Dextran coats red cells and causes rouleaux, which <b>interferes</b> with crossmatching. Take the sample before giving it.'],
   ref: 'SAFE NEJM 2004; 6S NEJM 2012; Bailey & Love' },
 { q: 'The most common first organ to fail in multiple organ dysfunction syndrome is the:',
   options: ['Kidney', 'Liver', 'Lung', 'Brain'], answer: 2,
   explain: ['Renal failure is common but usually follows lung injury.', 'Hepatic dysfunction (raised bilirubin) is typically later (around day 6–10).',
     'Acute lung injury / ARDS usually appears first, often within days of the insult.', 'Encephalopathy occurs but is not usually the first organ failure.'],
   ref: 'Bailey & Love; lecture slide "MOFS - PATHO"' },
 { q: 'Lactated Ringer\'s (Hartmann\'s) solution in shock:',
   options: ['Is contraindicated in all patients with liver disease', 'Worsens lactic acidosis because it contains lactate', 'Is a balanced crystalloid preferred over 0.9% saline for most resuscitation', 'Contains no potassium'], answer: 2,
   explain: ['Severe liver failure may slow lactate metabolism, but RL is not absolutely contraindicated.',
     'The lactate in RL is metabolised to bicarbonate (an alkalinising effect). It does not worsen lactic acidosis, though it may slightly raise measured lactate.',
     'Balanced crystalloids cause less hyperchloraemic acidosis than saline and are suggested by SSC for sepsis resuscitation (SMART trial).',
     'RL contains 4 mmol/L potassium, which is too little to cause hyperkalaemia in most patients.'],
   ref: 'SSC 2021/2026; SMART trial (NEJM 2018)' }
]
});
