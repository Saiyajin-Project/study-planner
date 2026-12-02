STUDY_CONTENT.add({
units: ['728871e0f0'],
title: 'Blood transfusion',
verified: '2026-12-02',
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
  <p>Transfused blood is either <b>allogeneic</b> (heterologous, homologous), from another person, or <b>autologous</b>, the patient's own. Autologous blood avoids donor-transmitted infection and alloimmunisation. <b>Preoperative autologous donation</b> (2–6 units collected over days to weeks, with iron) was once popular. <span class="tag new">NEW</span> It is no longer routine: it makes patients anaemic before surgery, raising their chance of needing transfusion, and many units are wasted. It is kept for patients with rare antibodies. <b>Intraoperative cell salvage</b> collects shed blood, filters and washes it, and returns the red cells. <span class="tag new">NEW</span> It is now the main autologous method, used with tranexamic acid when substantial loss is expected. <b>Acute normovolaemic haemodilution</b> draws 1–2 units at the start of surgery, replaces them with fluid so that diluted blood is lost, and returns the units at the end. It has limited modern use.</p>
  <p class="kt"><b>Key Takeaway:</b> Autologous options: cell salvage (main method today), haemodilution (limited), preoperative donation (no longer routine).</p>
  <p><span class="tag new">NEW</span> <b>Patient blood management</b> reduces the need for transfusion at all. It has three pillars: optimise the patient's own red cell mass (find and treat iron deficiency before surgery); minimise blood loss (surgical technique, tranexamic acid, cell salvage); and tolerate anaemia (restrictive thresholds, one unit at a time with reassessment).</p>
  <p class="kt"><b>Key Takeaway:</b> Patient blood management: treat anaemia before surgery, reduce loss, and transfuse by threshold, one unit at a time.</p>` },
 { h: '2. Blood groups & compatibility', html: `
  <p>The <b>ABO system</b> matters most because its antibodies are <b>naturally occurring</b>. People form antibodies (mainly IgM) against the A or B antigens they lack, probably after exposure to similar antigens on gut bacteria. So even a <b>first</b> mismatched transfusion meets ready-made antibodies. IgM fixes complement strongly and destroys red cells inside the vessels (intravascular haemolysis). Group A has A antigen and anti-B; group B has B antigen and anti-A; group AB has both antigens and no antibodies; group O has no antigens and both antibodies. For <b>red cells</b>, ask whether the recipient's plasma will attack the donor's cells: <b>O red cells</b> can go to anyone (the universal red cell donor), and AB patients can receive any group. For <b>plasma</b> the logic reverses: <b>AB plasma</b> (no antibodies) is the universal plasma donor, and O patients can receive plasma of any group.</p>
  <p class="kt"><b>Key Takeaway:</b> ABO antibodies are naturally present (IgM), so a first mismatch kills. O red cells to anyone; AB plasma to anyone — the rules reverse for cells and plasma.</p>
  <table><tr><th></th><th>A</th><th>B</th><th>AB</th><th>O</th></tr>
  <tr><td>Red cell antigen</td><td>A</td><td>B</td><td>A and B</td><td>none</td></tr>
  <tr><td>Plasma antibody</td><td>anti-B</td><td>anti-A</td><td>none</td><td>anti-A and anti-B</td></tr>
  <tr><td>Frequency (lecture)</td><td>40 %</td><td>11 %</td><td>4 %</td><td>45 %</td></tr>
  <tr><td>Can receive red cells</td><td>A, O</td><td>B, O</td><td><b>AB</b>, A, B, O</td><td>O only</td></tr>
  <tr><td>Can receive plasma</td><td>A, AB</td><td>B, AB</td><td>AB only</td><td>any</td></tr></table>
  <p class="kt"><b>Key Takeaway:</b> Use the table both ways: red cells must lack antigens the recipient has antibodies against; plasma must lack antibodies against the recipient's antigens.</p>
  <p>The <b>RhD</b> antigen is different. Anti-D (IgG) is <b>not</b> naturally present and forms only after exposure, through transfusion or fetal blood in pregnancy. About 85 % of Caucasians and 99 % of Asians are D-positive. Because anti-D crosses the placenta and causes haemolytic disease of the fetus, <b>D-negative girls and women who may become pregnant must receive D-negative</b> (and K-negative where policy requires) red cells. A <b>cross-match</b> tests compatibility. The <b>major</b> cross-match puts the recipient's plasma against the donor's cells. The <b>minor</b> cross-match (recipient cells against donor plasma) has been replaced by antibody screening of donors. A full cross-match takes about 45 min. <span class="tag new">NEW</span> If two valid group samples agree and the antibody screen is negative, <b>electronic issue</b> releases group-compatible blood in minutes. In an <b>emergency</b>: give O-negative at once, then group-specific uncross-matched blood (about 10–15 min), then cross-matched blood. O RhD-positive is acceptable for men and for women beyond childbearing age.</p>
  <p class="kt"><b>Key Takeaway:</b> Anti-D forms only after exposure, so protect D-negative women of childbearing potential with D-negative blood. Emergency order: O-negative → group-specific → cross-matched (or electronic issue).</p>` },
 { h: '3. Storage and the stored-blood lesion', html: `
  <p>Blood is stored with an <b>anticoagulant-preservative</b>. Citrate binds calcium to stop clotting; phosphate buffers acid; dextrose feeds the red cells; adenine helps them make ATP. CPD keeps blood for 21 days and CPDA-1 for 35 days; heparinised blood lasted only hours and is historical. <span class="tag new">NEW</span> Modern red cells are suspended in an <b>additive solution (SAG-M: saline, adenine, glucose, mannitol)</b> and keep for <b>35 days (UK) to 42 days at 2–6 °C</b>.</p>
  <p class="kt"><b>Key Takeaway:</b> Citrate anticoagulates by binding calcium. Red cells in SAG-M keep 35–42 days at 2–6 °C.</p>
  <p>During storage the cells keep metabolising in a closed bag, producing the <b>"storage lesion"</b>. pH falls and lactate rises. The cold stops the sodium–potassium pump, so <b>potassium leaks out</b> and rises. Glucose, bicarbonate and <b>2,3-diphosphoglycerate (2,3-DPG)</b> fall, free Hb rises, and platelets and the labile factors V and VIII are lost. Low 2,3-DPG <b>increases</b> Hb's affinity for oxygen (shifts the dissociation curve to the left), so transfused cells release less oxygen to the tissues at first. Levels recover within about a day after transfusion. Normal 2,3-DPG lowers affinity and helps unloading.</p>
  <p class="kt"><b>Key Takeaway:</b> Stored blood has high potassium, low pH, low 2,3-DPG (left shift, poor oxygen release at first), and no platelets or factors V and VIII.</p>` },
 { h: '4. Blood components', html: `
  <p>Whole blood is separated into components so that each patient gets only what they need, and each part is stored in its best conditions. <b>Red cells</b> (2–6 °C, 35–42 days) restore oxygen carrying. One unit raises Hb by about 1 g/dL in an adult, and a unit must be completed within 4 h of leaving the fridge. <b>Platelets</b> need warmth and movement to stay functional. <span class="tag new">NEW</span> They are stored at <b>20–24 °C with agitation for 5–7 days and never frozen or refrigerated in routine practice</b>; the lecture's "−20 °C for 12 h" is wrong. Their warm storage is why bacterial contamination is the commonest modern infection risk.</p>
  <p class="kt"><b>Key Takeaway:</b> Red cells: cold, 35–42 days, 1 unit ≈ +1 g/dL Hb, finish within 4 h. Platelets: 20–24 °C with agitation, 5–7 days (never frozen).</p>
  <p><b>Fresh frozen plasma (FFP)</b> (≤ −25 °C, 12–36 months) contains all clotting factors. It is used for multiple factor deficiency with bleeding, in massive transfusion, and for plasma exchange in thrombotic thrombocytopenic purpura (TTP). The usual dose is 15 mL/kg, and it takes about 20–30 min to thaw. It is <b>not</b> for volume replacement, nutrition, or correcting a mildly raised international normalised ratio (INR) without bleeding. <b>Cryoprecipitate</b> is the cold-insoluble part of thawed plasma. It is rich in <b>fibrinogen</b>, factor VIII, von Willebrand factor (vWF) and factor XIII. The adult dose is <b>2 pools</b>, considered with significant bleeding and fibrinogen below 1.5 g/L. <span class="tag new">NEW</span> It contains <b>no useful factor VII</b> (a lecture error), and "factor IIX deficiency" means factor VIII. <b>Factor concentrates</b> are first choice for haemophilia: recombinant factor VIII for haemophilia A and factor IX for B, not FFP or cryoprecipitate. <b>Prothrombin complex concentrate (PCC)</b> (factors II, VII, IX, X) reverses warfarin.</p>
  <p class="kt"><b>Key Takeaway:</b> FFP for multiple factor deficiency with bleeding (15 mL/kg), not volume. Cryoprecipitate for fibrinogen (2 pools). Concentrates for haemophilia. PCC for warfarin.</p>
  <p><b>Whole blood</b> has mostly been replaced by components. <span class="tag new">NEW</span> Low-titre group O whole blood has returned in some trauma systems, because it gives red cells, plasma and platelets in one bag. Special products: <b>irradiated</b> components inactivate donor lymphocytes, preventing transfusion-associated graft-versus-host disease in immunocompromised recipients. <b>Leucodepleted</b> components, with white cells removed, reduce febrile reactions and cytomegalovirus (CMV) transmission.</p>
  <p class="kt"><b>Key Takeaway:</b> Irradiated blood prevents graft-versus-host disease; leucodepleted blood reduces febrile reactions and CMV.</p>
  <table><tr><th>Component</th><th>Storage</th><th>Use</th></tr>
  <tr><td>Red cells</td><td>2–6 °C, 35–42 days</td><td>Oxygen carrying; +1 g/dL per unit</td></tr>
  <tr><td>Platelets</td><td>20–24 °C, agitated, 5–7 days</td><td>Low or dysfunctional platelets</td></tr>
  <tr><td>FFP</td><td>≤ −25 °C, 12–36 months</td><td>Multiple factors, massive transfusion, TTP</td></tr>
  <tr><td>Cryoprecipitate</td><td>Frozen; room temperature after thawing</td><td>Fibrinogen, VIII, vWF, XIII</td></tr>
  <tr><td>Concentrates / PCC</td><td>Fridge or room temperature</td><td>Haemophilia; warfarin reversal</td></tr></table>
  <p class="kt"><b>Key Takeaway:</b> Each component has its own temperature and indication. Know the platelet exception (warm, agitated).</p>` },
 { h: '5. When to transfuse', html: `
  <p>Healthy tissues tolerate anaemia because cardiac output rises and more oxygen is extracted. Trials show that waiting for a lower Hb is as safe as transfusing early for most patients, and avoids transfusion risks. So current <b>red cell thresholds</b> (AABB 2023) are restrictive: stable hospital adults and haemato-oncology patients at <b>Hb below 7 g/dL</b>; cardiac surgery 7.5 g/dL; orthopaedic surgery or pre-existing cardiovascular disease <b>8 g/dL</b>, because the diseased heart cannot increase output enough; stable critically ill children 7 g/dL (unless haemoglobinopathy, cyanotic heart disease or severe hypoxaemia).</p>
  <p class="kt"><b>Key Takeaway:</b> Transfuse red cells at Hb < 7 g/dL (8 with heart disease or orthopaedic surgery, 7.5 in cardiac surgery), plus symptoms.</p>
  <p><span class="tag new">NEW</span> <b>Platelet thresholds</b> (AABB/International Collaboration for Transfusion Medicine Guidelines (ICTMG) 2025) depend on bleeding risk. <b>10 × 10⁹/L</b> for prophylaxis during chemotherapy or allogeneic transplant without bleeding, consumptive states without major bleeding, and central lines at compressible sites. <b>20</b> for lumbar puncture and low-risk interventional radiology. <b>50</b> for major non-neuraxial surgery or high-risk interventional radiology. <b>25</b> for neonates with consumption but no major bleeding. In bleeding trauma: 50, or <b>100</b> with traumatic brain injury (TBI) (European 2023). Prophylactic platelets are <b>not</b> recommended in dengue without major bleeding, in aplastic anaemia or autologous transplant without bleeding, or in cardiac surgery without thrombocytopenia or major haemorrhage. The classic indications still hold: severe acute blood loss, major surgery or burns with large red cell loss, severe symptomatic anaemia, thrombocytopenia with bleeding, and clotting-factor deficiency.</p>
  <p class="kt"><b>Key Takeaway:</b> Platelets: 10 prophylactic, 20 for lumbar puncture, 50 for major surgery or bleeding trauma, 100 with head injury.</p>
  <table><tr><th>Red cells (AABB 2023)</th><th>Hb threshold</th></tr>
  <tr><td>Stable adults; haemato-oncology</td><td>&lt; 7 g/dL</td></tr>
  <tr><td>Cardiac surgery</td><td>7.5 g/dL</td></tr>
  <tr><td>Orthopaedic surgery, cardiovascular disease</td><td>8 g/dL</td></tr>
  <tr><td>Stable critically ill child</td><td>7 g/dL</td></tr></table>
  <p class="kt"><b>Key Takeaway:</b> Restrictive thresholds are the default; raise them only for heart disease and specific surgery.</p>` },
 { h: '6. Giving a transfusion safely', html: `
  <p>Most fatal ABO-incompatible transfusions are caused not by laboratory error but by <b>wrong-patient</b> errors at sampling or at the bedside. So safety rests on process. (1) A valid indication, consent and prescription. (2) <b>Positive patient identification</b> at sampling and at the bedside (ask the patient's name and date of birth and match them with the wristband). (3) Check the bag, group, expiry, leaks and colour. (4) Use a giving set with a 170–200 µm filter. Use <b>0.9 % saline only</b> in the same line: <b>Ringer's lactate</b> contains calcium, which reverses citrate and clots the blood, and <b>dextrose</b> causes the cells to swell and haemolyse. (5) Record observations before, <b>15 min after starting</b> (when severe reactions usually appear) and at the end. Red cells must start within 30 min of leaving the fridge and finish within 4 h (bacterial growth). (6) Warm blood for rapid or massive transfusion. <span class="tag new">NEW</span> Screen for <b>overload risk</b> (heart or renal failure, low body weight, age over 70) and give one unit slowly, with a diuretic if needed.</p>
  <p class="kt"><b>Key Takeaway:</b> Positive patient ID at sampling and bedside; saline only in the line (no Ringer's lactate or dextrose); observations at 15 min; start within 30 min and finish within 4 h; assess overload risk.</p>` },
 { h: '7. Massive transfusion and its complications', html: `
  <p><b>Massive transfusion</b> is replacement of one blood volume (about 10 units) in 24 h, or <b>half a blood volume in 3 h</b>. <span class="tag new">NEW</span> The practical trigger is ≥ 4 units in 1 h with ongoing need. The lecture's "half volume in 1 h" is stricter. Its complications follow from what stored blood lacks or contains in excess. <b>Coagulopathy</b> from dilution and consumption: give plasma to red cells ≥ 1:2, fibrinogen if ≤ 1.5 g/L, platelets, and tranexamic acid within 3 h of trauma. <b>Hypothermia</b> from cold units: use a blood warmer and active warming. <b>Hypocalcaemia</b>: citrate binds ionised calcium, impairing clotting and heart contraction, so give calcium chloride (or gluconate) guided by ionised calcium.</p>
  <p class="kt"><b>Key Takeaway:</b> Massive transfusion = ≥ 4 units/h with ongoing need. Prevent dilutional coagulopathy (ratios, fibrinogen, platelets), hypothermia and citrate hypocalcaemia.</p>
  <p><b>Hyperkalaemia</b> comes from the potassium in stored blood. It is dangerous in neonates and in renal failure, so monitor the ECG, use fresher blood for these patients, and treat in the standard way. <b>Hypokalaemia</b> may follow later, as transfused cells take potassium back up. <b>Acid–base</b>: stored blood is acidic, but citrate is metabolised by the liver to <b>bicarbonate</b>, so an early metabolic acidosis (usually from poor perfusion) often turns into a <b>metabolic alkalosis</b>. Other risks: circulatory overload, high oxygen affinity (low 2,3-DPG), infection, air embolism and thrombosis.</p>
  <p class="kt"><b>Key Takeaway:</b> Potassium rises (then may fall), and acidosis turns into alkalosis as citrate becomes bicarbonate. Watch the ECG and calcium.</p>
  <table><tr><th>Complication</th><th>Action</th></tr>
  <tr><td>Coagulopathy</td><td>Ratios ≥ 1:2, fibrinogen, platelets, TXA</td></tr>
  <tr><td>Hypothermia</td><td>Warmer, active warming</td></tr>
  <tr><td>Hypocalcaemia</td><td>Calcium chloride by ionised Ca</td></tr>
  <tr><td>Hyperkalaemia</td><td>ECG, fresher blood for neonates/renal failure</td></tr>
  <tr><td>Acidosis → alkalosis</td><td>Treat perfusion; expect alkalosis later</td></tr></table>
  <p class="kt"><b>Key Takeaway:</b> Remember the massive transfusion list: clotting, cold, calcium, potassium, acid–base.</p>` },
 { h: '8. Transfusion reactions', html: `
  <div class="box"><b>Any new symptom: STOP the transfusion, keep the line open with saline, ABC, recheck patient and bag identity, inspect the bag.</b> Treat by symptoms and signs; do not wait for tests.</div>
  <p>Because the first signs of a catastrophic reaction and a trivial one look alike (fever, chills), every reaction begins the same way: stop, keep the line open with saline, ABC, and check identity. An <b>acute haemolytic reaction</b> (ABO incompatibility) appears within <b>minutes</b>. Antibody and complement destroy the donor cells inside the vessels, releasing free Hb and inflammatory mediators. The result is fever, chills, chest or loin pain, hypotension, dark urine, <b>DIC</b> and renal failure. Under anaesthesia the only signs may be bleeding and hypotension. Treat with fluids and oxygen, maintain urine output, return the bag, repeat the group and direct antiglobulin test (DAT), and check FBC, clotting and renal function. Use a vasopressor for shock and admit to the intensive care unit (ICU).</p>
  <p class="kt"><b>Key Takeaway:</b> Acute haemolytic reaction (ABO): within minutes, fever, loin pain, hypotension, dark urine, DIC. Stop, fluids, urine output, DAT, ICU.</p>
  <p>A <b>febrile non-haemolytic reaction</b> (a 1–2 °C rise above 38 °C) is the commonest reaction, caused by cytokines and white-cell antibodies, and is less frequent with leucodepletion. If mild, give paracetamol and continue slowly while observing. <b>Above 39 °C or a rise of more than 2 °C: stop</b> and investigate haemolysis and sepsis. A <b>mild allergic</b> reaction (itch, urticaria) is caused by plasma proteins: slow the transfusion and give an antihistamine. <b>Anaphylaxis</b> (bronchospasm, stridor, hypotension; one cause is IgA deficiency with anti-IgA antibodies) needs <b>intramuscular (IM) adrenaline 0.5 mg (0.5 mL of 1:1000)</b>, even if platelets are low, plus oxygen and fluids. <b>Bacterial contamination</b>, especially of warm-stored platelets, causes rigors, high fever and shock: culture the patient and the bag and give broad-spectrum antibiotics.</p>
  <p class="kt"><b>Key Takeaway:</b> Mild fever → paracetamol and continue slowly; > 39 °C or > 2 °C rise → stop and investigate. Urticaria → antihistamine. Anaphylaxis → IM adrenaline 0.5 mg. Rigors and shock (platelets) → think contamination.</p>
  <p>Two lung reactions must be told apart, because their treatments are opposite. <span class="tag new">NEW</span> <b>Transfusion-related acute lung injury (TRALI)</b>: donor antibodies activate the recipient's neutrophils in the lung, causing capillary leak. It gives hypoxaemia and bilateral infiltrates within <b>6 h</b> without fluid overload: type I without an ARDS risk factor, type II with one. Treat with oxygen and ventilation, with <b>no diuretic</b> unless overloaded, and report the donor. <span class="tag new">NEW</span> <b>Transfusion-associated circulatory overload (TACO)</b> is too much volume for the heart. It occurs within <b>12 h</b> (reported up to 24 h) with dyspnoea, <b>hypertension</b>, raised JVP and pulmonary oedema. Stop, sit the patient up, give oxygen and <b>intravenous (IV) furosemide</b>.</p>
  <p class="kt"><b>Key Takeaway:</b> TRALI (≤ 6 h): capillary leak, BP normal or low, no overload → oxygen, no diuretic. TACO (≤ 12 h): overload, hypertension, raised JVP → furosemide.</p>
  <p>A <b>delayed haemolytic reaction</b> occurs about 3–14 days later (the lecture says 7–10). A previously formed antibody to a minor antigen (Kidd, Duffy, Kell, Rh) was too weak to detect, but it rises again after re-exposure (anamnestic response) and destroys the cells outside the vessels. It gives fever, a falling Hb and jaundice. Diagnose with DAT and antibody screen, give supportive care, and use antigen-negative blood in future. <b>Late</b> complications: iron overload (chronic transfusion → chelation); alloimmunisation; transfusion-associated graft-versus-host disease (prevented by irradiated blood); post-transfusion purpura at 5–12 days (treated with IV immunoglobulin, IVIG). <span class="tag new">NEW</span> Outdated in the lecture: <b>low-dose dopamine for the kidney</b>, and routine steroids, antihistamine and bicarbonate for haemolysis. Repeated adrenaline is for anaphylaxis, not for every haemolytic reaction. All units are screened for hepatitis B and C (HBV, HCV), human immunodeficiency virus (HIV), CMV (where required), malaria and syphilis. Bacterial contamination of platelets is now the commoner infection risk.</p>
  <p class="kt"><b>Key Takeaway:</b> Delayed haemolysis (3–14 days) = minor-antigen antibody → falling Hb and jaundice. Late risks: iron overload, graft-versus-host disease (irradiate), post-transfusion purpura (IVIG). No "renal-dose" dopamine.</p>
  <table><tr><th>Reaction</th><th>Timing / features</th><th>Treatment</th></tr>
  <tr><td>Acute haemolytic</td><td>Minutes; fever, loin pain, hypotension, dark urine, DIC</td><td>Stop, fluids, DAT, ICU</td></tr>
  <tr><td>Febrile non-haemolytic</td><td>Rise 1–2 °C</td><td>Paracetamol; stop if &gt; 39 °C</td></tr>
  <tr><td>Allergic / anaphylaxis</td><td>Urticaria / bronchospasm, hypotension</td><td>Antihistamine / IM adrenaline 0.5 mg</td></tr>
  <tr><td>Bacterial</td><td>Rigors, shock</td><td>Cultures, antibiotics</td></tr>
  <tr><td>TRALI</td><td>≤ 6 h, hypoxaemia, no overload</td><td>Oxygen, no diuretic</td></tr>
  <tr><td>TACO</td><td>≤ 12 h, hypertension, raised JVP</td><td>Furosemide</td></tr>
  <tr><td>Delayed haemolytic</td><td>3–14 days, jaundice, Hb falls</td><td>DAT, supportive</td></tr></table>
  <p class="kt"><b>Key Takeaway:</b> Timing plus blood pressure and JVP sort transfusion reactions quickly.</p>` },
 { h: '9. How not to mix this up', html: `
  <table class="mix"><tr><th>Item</th><th>What makes it different</th></tr>
  <tr><td>TRALI vs TACO</td><td>TRALI: within 6 h, normal or low BP, normal JVP, capillary leak → no diuretic. TACO: within 12 h, hypertension, raised JVP, positive fluid balance → furosemide.</td></tr>
  <tr><td>Acute vs delayed haemolytic reaction</td><td>Acute: minutes, ABO (IgM, intravascular), shock and DIC. Delayed: 3–14 days, minor antigens (IgG, extravascular), jaundice and falling Hb.</td></tr>
  <tr><td>Febrile non-haemolytic vs acute haemolytic</td><td>Febrile: small fever, stable patient. Haemolytic: fever with pain, hypotension, dark urine; stop at once.</td></tr>
  <tr><td>Universal red cell vs plasma donor</td><td>Red cells: group O (no antigens). Plasma: group AB (no antibodies).</td></tr>
  <tr><td>FFP vs cryoprecipitate vs concentrate</td><td>FFP: all factors, multiple deficiency. Cryoprecipitate: fibrinogen, VIII, vWF, XIII. Concentrates: single factor (haemophilia), PCC (warfarin).</td></tr>
  <tr><td>Irradiated vs leucodepleted</td><td>Irradiated: stops donor lymphocytes dividing (graft-versus-host disease). Leucodepleted: removes white cells (febrile reactions, CMV).</td></tr></table>
  <p class="kt"><b>Key Takeaway:</b> Timing, BP and JVP separate the lung reactions. The antibody class separates acute from delayed haemolysis.</p>` },
 { h: '10. Key abbreviations', html: `
  <dl class="abbr"><dt>FFP</dt><dd>fresh frozen plasma</dd><dt>PCC</dt><dd>prothrombin complex concentrate</dd><dt>vWF</dt><dd>von Willebrand factor</dd><dt>TTP</dt><dd>thrombotic thrombocytopenic purpura</dd><dt>INR</dt><dd>international normalised ratio</dd><dt>SAG-M</dt><dd>saline, adenine, glucose, mannitol (additive solution)</dd><dt>CPD / CPDA-1</dt><dd>citrate phosphate dextrose (± adenine)</dd><dt>2,3-DPG</dt><dd>2,3-diphosphoglycerate</dd><dt>DAT</dt><dd>direct antiglobulin test</dd><dt>DIC</dt><dd>disseminated intravascular coagulation</dd><dt>TRALI</dt><dd>transfusion-related acute lung injury</dd><dt>TACO</dt><dd>transfusion-associated circulatory overload</dd><dt>ARDS</dt><dd>acute respiratory distress syndrome</dd><dt>CMV</dt><dd>cytomegalovirus</dd><dt>IVIG</dt><dd>intravenous immunoglobulin</dd><dt>TBI</dt><dd>traumatic brain injury</dd><dt>JVP</dt><dd>jugular venous pressure</dd><dt>ICU</dt><dd>intensive care unit</dd><dt>AABB</dt><dd>Association for the Advancement of Blood &amp; Biotherapies</dd><dt>ICTMG</dt><dd>International Collaboration for Transfusion Medicine Guidelines</dd><dt>HBV / HCV / HIV</dt><dd>hepatitis B / hepatitis C / human immunodeficiency virus</dd><dt>TXA</dt><dd>tranexamic acid</dd></dl>` }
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
