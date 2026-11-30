STUDY_CONTENT.add({
units: ['f1bbd56195', '6c9cfb4c2a'],
title: 'Initial assessment & management of trauma (ATLS primary survey)',
verified: '2026-11-28',
guidelines: ['ATLS 11th ed. (ACS 2025)', 'National Field Triage Guideline 2021', 'CRASH-2 (TXA)'],
sources: [
  'Lecture: Initial Assessment and Management (Baghdad University); SWB Early Assessment and Management of Trauma slides',
  'ACS Committee on Trauma: ATLS 11 Overview and Compendium of Changes (2025), the official list of changes from the 10th to the 11th edition',
  'ACS ATLS Student Course Manual, 10th ed. (2018), for unchanged content',
  'Bailey & Love\'s Short Practice of Surgery, 28th ed. (2023), Early assessment and management of severe trauma',
  'CRASH-2 Collaborators, Lancet 2010 (tranexamic acid)'
],
lecture: [
 { h: '1. The ATLS approach: what it is and what changed', html: `
  <p>ATLS (Advanced Trauma Life Support, American College of Surgeons) gives one systematic way to assess and resuscitate every injured patient. Its central rule is unchanged: <b>treat the greatest threat to life first</b>, and do not wait for a definitive diagnosis before treating.</p>
  <div class="box"><b>Sequence of initial assessment</b><br>Preparation (pre-arrival huddle) → Triage → <b>Primary survey (xABCDE)</b> with simultaneous resuscitation → Adjuncts to the primary survey → Consider need for transfer → <b>Secondary survey</b> (AMPLE history + head-to-toe) → Adjuncts to the secondary survey → Continuous re-evaluation → Definitive care.</div>
  <p><span class="tag new">NEW</span> <b>ATLS 11th edition (2025)</b>: the most fundamental change is the mnemonic <b>ABCDE → xABCDE</b>. The "x" means control of e<b>x</b>sanguinating e<b>x</b>ternal haemorrhage, done <i>before</i> the airway because catastrophic bleeding kills faster than an obstructed airway.</p>
  <p><span class="tag new">NEW</span> The old "Initial assessment and management" chapter is now split into <b>Primary Survey</b> and <b>Secondary Survey</b> chapters. Breathing, Circulation, Disability and Exposure each have their own chapter, and team communication has a full chapter.</p>` },
 { h: '2. Preparation, team and handover', html: `
  <ul>
   <li><b>Pre-hospital phase</b>: airway, haemorrhage control, spinal motion restriction where indicated, rapid transport to the closest <i>appropriate</i> facility. Collect time of injury, mechanism and pre-hospital findings.</li>
   <li><span class="tag new">NEW</span> <b>Pre-arrival huddle</b>: assign roles (team leader, airway, circulation, procedures, scribe), prepare equipment, warmed fluids and blood, and the massive-transfusion protocol.</li>
   <li><span class="tag new">NEW</span> <b>Arrival handover</b> starts with a "time out / all quiet" and uses <b>IMIST-AMBO</b>: <b>I</b>dentify, <b>M</b>echanism, <b>I</b>njuries, <b>S</b>igns, <b>T</b>reatment, <b>A</b>llergies, <b>M</b>edications, <b>B</b>ackground, <b>O</b>ther.</li>
   <li>Team communication: closed-loop communication, cite names, clear instructions; graded assertiveness <b>CUS</b> (I am <b>C</b>oncerned, I am <b>U</b>ncomfortable, this is a <b>S</b>afety issue).</li>
   <li><b>Standard precautions</b> for every team member: cap, gown, gloves, mask, eye protection/face shield, shoe covers.</li>
  </ul>` },
 { h: '3. Triage', html: `
  <p>Sorting patients by their xABCDE needs and the resources available.</p>
  <table><tr><th>Situation</th><th>Definition</th><th>Priority</th></tr>
   <tr><td><b>Multiple casualties</b></td><td>Number and severity of patients do <b>not</b> exceed the facility's resources</td><td>Patients with life-threatening and multi-system injuries are treated <b>first</b></td></tr>
   <tr><td><b>Mass casualties</b></td><td>Patients <b>exceed</b> resources</td><td>Patients with the <b>greatest chance of survival</b> needing the least time, equipment and staff are treated first</td></tr></table>
  <p><span class="tag new">NEW</span> Field triage follows the <b>2021 National Guideline for the Field Triage of Injured Patients</b>, which uses <b>red criteria</b> (high risk of serious injury: go to the highest-level trauma centre) and <b>yellow criteria</b> (moderate risk) instead of the old four-step algorithm.</p>
  <p>Special populations that need extra care: children, older adults (frailty, anticoagulants, beta-blockers mask tachycardia), pregnant women, athletes (low resting HR), obese patients, patients with coagulopathy, cirrhosis, cardiac or respiratory disease.</p>` },
 { h: '4. Primary survey: xABCDE (done and treated simultaneously)', html: `
  <p><b>x: eXsanguinating external haemorrhage</b> <span class="tag new">NEW</span></p>
  <ul><li>Direct pressure, <b>wound packing</b> (haemostatic gauze if available), <b>tourniquet</b> for life-threatening limb bleeding, <b>pelvic binder</b> when pelvic fracture with shock is suspected.</li>
   <li>Tourniquets are reassessed for replacement or <b>conversion</b> (to a pressure dressing) at the earliest safe opportunity.</li></ul>
  <p><b>A: Airway with restriction of cervical spine motion</b></p>
  <ul><li>A patient who talks normally has a patent airway for now. Look for foreign bodies, facial/mandibular fractures, tracheal or laryngeal injury, burns.</li>
   <li><span class="tag new">NEW</span> <b>Jaw thrust is the manoeuvre of choice; chin lift has been removed</b> from ATLS. Add suction, oropharyngeal or nasopharyngeal airway, bag-valve-mask (two-person preferred).</li>
   <li><b>Definitive airway</b> = cuffed tube in the trachea, secured and connected to oxygen. Indications: GCS ≤ 8, apnoea, inability to protect the airway, impending obstruction (inhalation injury, expanding neck haematoma, severe maxillofacial injury), inadequate oxygenation/ventilation, combative patient needing imaging.</li>
   <li><span class="tag new">NEW</span> Every trauma airway is considered <b>potentially difficult</b>. The most experienced clinician manages it; use a checklist, <b>video laryngoscope</b>, pre-oxygenation and <b>apnoeic oxygenation</b>; RSI is preferred.</li>
   <li><span class="tag new">NEW</span> In a hypotensive patient: start <b>volume resuscitation before RSI drugs</b>; bolus vasopressor may be used for drug-induced hypotension.</li>
   <li><span class="tag new">NEW</span> Confirm tube position by <b>sustained ETCO₂ on at least 7 breaths</b>. After <b>3 failed attempts</b>, change technique or operator; ventilate by BVM between attempts.</li>
   <li><b>Can't intubate, can't oxygenate</b> → <b>surgical ("incisional") cricothyroidotomy</b>, completed once started. <span class="tag new">NEW</span> Needle cricothyroidotomy only for infants/young children (gives oxygenation, not adequate ventilation).</li>
   <li><b>Restriction of spinal motion</b> (not "immobilisation"): manual in-line stabilisation, collar, log-roll. Applied selectively by clinical assessment (Canadian C-spine rule, NEXUS). Long boards are for extrication only.</li></ul>
  <p><b>B: Breathing and ventilation</b></p>
  <ul><li>Expose the chest; look (rate, symmetry, wounds), feel (trachea, crepitus), percuss, auscultate; pulse oximetry; high-flow oxygen.</li>
   <li>Immediately life-threatening: <b>tension pneumothorax</b>, <b>open pneumothorax</b>, <b>massive haemothorax</b>, <b>flail chest with pulmonary contusion</b>, airway/tracheobronchial injury, <b>cardiac tamponade</b> (assessed in C).</li>
   <li><b>Tension pneumothorax is a clinical diagnosis</b>: treat before X-ray. <span class="tag new">NEW</span> Needle decompression at the <b>axillary site (4th–5th intercostal space, just anterior to the mid-axillary line)</b> in adults, or finger thoracostomy, then tube thoracostomy.</li>
   <li>Open pneumothorax: occlusive dressing taped on three sides or a vented chest seal, then chest tube away from the wound.</li>
   <li>Massive haemothorax: chest tube; thoracotomy if ≥ 1500 mL immediately or > 200 mL/h for 2–4 h, or persistent transfusion need.</li>
   <li><span class="tag new">NEW</span> Adequate <b>analgesia</b> for chest wall injury is emphasised (prevents hypoventilation and pneumonia).</li></ul>
  <p><b>C: Circulation and haemorrhage control</b></p>
  <ul><li>Assess perfusion: level of consciousness, skin colour and temperature, pulse rate and character, capillary refill, BP, <b>shock index (HR/SBP)</b>, ETCO₂.</li>
   <li>Hypotension after injury is <b>haemorrhagic until proven otherwise</b>. Sources: <b>"the floor and four more"</b>: external, chest, abdomen, pelvis/retroperitoneum, long bones.</li>
   <li>Two large-bore peripheral IV cannulae or <b>intraosseous</b> access; bloods incl. crossmatch, lactate, base deficit, pregnancy test.</li>
   <li><span class="tag new">NEW</span> <b>Blood and blood products (including whole blood) are the preferred resuscitation fluids</b>; crystalloid only as a limited bridge. Activate the massive-transfusion protocol early; <b>tranexamic acid</b> (1 g IV within 3 h of injury, then 1 g over 8 h); permissive hypotension until haemorrhage control (not in head injury).</li>
   <li><span class="tag new">NEW</span> The old shock table with <b>Classes I–IV and their blood-loss percentages has been removed</b>. It is replaced by a spectrum of severity (mild → major) that includes the <b>response to resuscitation</b> and the need for operative control.</li>
   <li><span class="tag new">NEW</span> <b>Lactate</b> is used to monitor the progress of resuscitation.</li></ul>
  <p><b>D: Disability (neurological status)</b></p>
  <ul><li><b>GCS</b> (report components, e.g. E2 V3 M5), pupils (size, reactivity, symmetry), lateralising signs, spinal cord level; check glucose.</li>
   <li><span class="tag new">NEW</span> Targets: <b>TBI: SBP ≥ 100 mmHg</b>; <b>spinal cord injury: MAP > 90 mmHg</b>. Hypotension + hypoxia together double TBI mortality.</li>
   <li><span class="tag new">NEW</span> <b>Critical neuroworsening</b> (fall in GCS motor score, new pupillary asymmetry or loss of reactivity, bilateral dilated pupils, new focal deficit, Cushing\'s triad) needs immediate action: intubation and controlled ventilation, head up 30–45° with neutral spine, loosen a tight collar, brief hyperventilation to PaCO₂ 30–35 mmHg, analgesia/sedation, IV hyperosmolar bolus, normothermia, urgent neurosurgery.</li></ul>
  <p><b>E: Exposure and environment</b></p>
  <ul><li>Fully undress and log-roll to inspect the back, then <b>prevent hypothermia</b> (warm room, blankets, warmed fluids/blood). Hypothermia is common in haemorrhagic shock and is part of the lethal triad (hypothermia, acidosis, coagulopathy).</li>
   <li><span class="tag new">NEW</span> E also includes environmental emergencies (hypothermia, heat injury). Major burns (≈ ≥ 20% TBSA): start Ringer\'s lactate before the TBSA is calculated: <b>500 mL/h for age ≥ 13 years</b>, 250 mL/h for 6–12 years, 125 mL/h for ≤ 5 years.</li></ul>` },
 { h: '5. Adjuncts to the primary survey', html: `
  <ul><li>Monitoring: ECG, pulse oximetry, ETCO₂, BP, ABG/VBG with lactate and base deficit.</li>
   <li><b>Urinary catheter</b> (output target ≥ 0.5 mL/kg/h in adults): <b>contraindicated if urethral injury is suspected</b>: blood at the meatus, perineal ecchymosis, high-riding prostate. Retrograde urethrogram first.</li>
   <li><b>Gastric tube</b>: use the <b>oral</b> route if a cribriform plate (basal skull) fracture is suspected.</li>
   <li><b>X-rays</b>: portable chest and pelvis.</li>
   <li><b>FAST/eFAST</b>: pericardium, hepatorenal (Morison), splenorenal, pelvis; eFAST adds pleural spaces (pneumo- and haemothorax). <b>FAST does not see retroperitoneal bleeding.</b> <b>DPL</b> is now only an option where ultrasound is unavailable.</li>
   <li><b>Do not delay transfer</b> for diagnostic tests.</li></ul>` },
 { h: '6. Secondary survey', html: `
  <p>Starts only when the primary survey is complete, resuscitation is under way and vital functions are normalising. Any deterioration means returning to the primary survey.</p>
  <p><b>History: AMPLE</b>: <b>A</b>llergies, <b>M</b>edications (anticoagulants, beta-blockers), <b>P</b>ast illness / <b>P</b>regnancy, <b>L</b>ast meal, <b>E</b>vents / Environment (mechanism).</p>
  <table><tr><th>Region</th><th>Look for</th><th>Pitfalls</th></tr>
   <tr><td>Head</td><td>Scalp wounds, skull fractures, GCS, pupils, eyes, ears (haemotympanum, CSF otorrhoea)</td><td>Periorbital oedema hides eye injury; examine eyes early</td></tr>
   <tr><td>Maxillofacial</td><td>Bony crepitus, deformity, malocclusion</td><td>Airway risk; cribriform plate fracture often missed</td></tr>
   <tr><td>Neck</td><td>Haematoma, distended veins, tracheal position, crepitus, bruit, C-spine tenderness</td><td>Keep motion restriction until spine cleared</td></tr>
   <tr><td>Chest</td><td>Inspect, palpate, percuss, auscultate; CXR</td><td>Simple pneumothorax may become tension under positive pressure</td></tr>
   <tr><td>Abdomen</td><td>Inspect, auscultate, palpate, percuss; repeat; FAST/CT</td><td>Initial exam is unreliable; re-examine</td></tr>
   <tr><td>Perineum / rectum / vagina</td><td>Bruising, urethral blood, sphincter tone, rectal wall, vaginal lacerations</td><td>Open pelvic fracture</td></tr>
   <tr><td>Pelvis & limbs</td><td>Deformity, pain, leg-length discrepancy, perfusion, neurovascular status, <b>compartment syndrome</b>; X-ray the whole bone including joints above and below</td><td>Do not repeatedly spring an unstable pelvis</td></tr>
   <tr><td>Neurological</td><td>GCS, lateralising signs, motor/sensory levels, reflexes</td><td>Early neurosurgical consultation</td></tr></table>
  <p>Adjuncts (only when stable): CT, contrast studies, angiography, endoscopy, extremity and spinal X-rays. Analgesia is given IV and titrated.</p>` },
 { h: '7. Re-evaluation, transfer and definitive care', html: `
  <ul><li>Continuous re-evaluation; any change returns you to xABCDE.</li>
   <li>Transfer early when the patient's needs exceed local resources; resuscitate during the wait. Doctor-to-doctor communication.</li>
   <li><span class="tag new">NEW</span> Transfer communication uses <b>S-xABCDE-BAR</b>: <b>S</b>ituation, <b>xABCDE</b> findings, <b>B</b>ackground, <b>A</b>ssessment, <b>R</b>ecommendations, with a checklist.</li>
   <li><span class="tag new">NEW</span> ATLS 11 adds chapters on communicating serious news to families, trauma-informed care and injury prevention (the 3 Es: <b>education, engineering/environment, enforcement</b>).</li></ul>` }
],
summary: [
 { h: 'Must-know sequence', points: [
   'Preparation → triage → <b>xABCDE</b> primary survey with resuscitation → adjuncts → consider transfer → secondary survey (AMPLE + head-to-toe) → adjuncts → re-evaluation → definitive care.',
   '<b>x</b> = control of exsanguinating external haemorrhage first (ATLS 11, 2025).'
 ]},
 { h: 'High-yield numbers & facts', points: [
   'Definitive airway if <b>GCS ≤ 8</b>. Jaw thrust (chin lift removed in ATLS 11). Confirm tube with ETCO₂ sustained on ≥ 7 breaths; change technique/operator after 3 failed attempts.',
   'Needle decompression: adult <b>axillary site, 4th–5th ICS just anterior to the mid-axillary line</b>.',
   'Massive haemothorax → thoracotomy if ≥ 1500 mL immediately or > 200 mL/h for 2–4 h.',
   'Blood products are the preferred resuscitation fluid; TXA within 3 h; Class I–IV percentages removed (severity spectrum + response to resuscitation).',
   'TBI: keep SBP ≥ 100; spinal cord injury: MAP > 90.',
   'Urine output ≥ 0.5 mL/kg/h; no urinary catheter with urethral injury signs; oral gastric tube with cribriform plate fracture.',
   'Handover IMIST-AMBO; transfer S-xABCDE-BAR.'
 ]}
],
updates: [
 { text: '<b>ABCDE is now xABCDE</b> (control of exsanguinating external haemorrhage first).', ref: 'ATLS 11 Compendium of Changes (ACS 2025)' },
 { text: '<b>Chin lift has been removed from ATLS; jaw thrust is the preferred manoeuvre.</b> Your BLS and trauma slides still show head tilt/chin lift.', ref: 'ATLS 11 Compendium, Airway chapter' },
 { text: '<b>Shock classes I–IV with blood-loss percentages were removed.</b> ATLS 11 uses a mild-to-major severity spectrum including response to resuscitation; GCS in that table is replaced by level of consciousness.', ref: 'ATLS 11 Compendium, Circulation chapter' },
 { text: '<b>Blood and blood products (including whole blood) are preferred for primary resuscitation</b> of haemorrhagic shock; lactate is used to monitor resuscitation; TXA supported.', ref: 'ATLS 11 Compendium' },
 { text: '<b>"C-spine protection / immobilisation" is now "restriction of spinal motion"</b>, applied selectively with a new indications table.', ref: 'ATLS 10th/11th ed.' },
 { text: '<b>AVPU is not used</b> for D. GCS (with components), pupils and lateralising signs are, plus new BP targets (TBI SBP ≥ 100, SCI MAP > 90) and "critical neuroworsening" management.', ref: 'ATLS 11 Compendium, Disability chapter' },
 { text: '<b>New communication tools:</b> pre-arrival huddle, IMIST-AMBO handover, S-xABCDE-BAR transfer, CUS graded assertiveness; field triage now uses 2021 red/yellow criteria.', ref: 'ATLS 11 Compendium' },
 { text: '<b>DPL</b> is now only an option where ultrasound is unavailable (FAST/eFAST and CT have replaced it).', ref: 'ATLS 10th/11th ed.' }
],
flashcards: [
 { q: 'Order of the ATLS initial assessment?', a: 'Preparation → triage → primary survey + resuscitation (+ adjuncts) → consider transfer → secondary survey (+ adjuncts) → re-evaluation → definitive care.' },
 { q: 'What does the "x" in xABCDE stand for (ATLS 11)?', a: 'Control of eXsanguinating eXternal haemorrhage, before airway.', ref: 'ATLS 11 (2025)' },
 { q: 'Four techniques for the "x" step?', a: 'Direct pressure, wound packing, tourniquet, pelvic binder.' },
 { q: 'Preferred airway-opening manoeuvre in trauma (ATLS 11)?', a: 'Jaw thrust (chin lift removed).', ref: 'ATLS 11' },
 { q: 'GCS threshold for a definitive airway?', a: 'GCS ≤ 8.' },
 { q: 'Define a "definitive airway".', a: 'A cuffed tube in the trachea, secured, connected to oxygen.' },
 { q: 'How is correct tube placement confirmed (ATLS 11)?', a: 'Sustained ETCO₂ detected on at least 7 breaths.', ref: 'ATLS 11' },
 { q: 'After how many failed intubation attempts must technique or operator change?', a: 'After 3 attempts (BVM between attempts).', ref: 'ATLS 11' },
 { q: 'Indication for a surgical (incisional) cricothyroidotomy?', a: 'Can\'t intubate, can\'t oxygenate / can\'t ventilate.' },
 { q: 'Where is needle cricothyroidotomy still used?', a: 'Infants and young children only (oxygenation, not adequate ventilation).', ref: 'ATLS 11' },
 { q: 'Adult needle decompression site (ATLS 11)?', a: 'Axillary site: 4th–5th intercostal space just anterior to the mid-axillary line.', ref: 'ATLS 11' },
 { q: 'Six immediately life-threatening chest conditions?', a: 'Airway obstruction/tracheobronchial injury, tension pneumothorax, open pneumothorax, massive haemothorax, flail chest with contusion, cardiac tamponade.' },
 { q: 'Massive haemothorax thoracotomy thresholds?', a: '≥ 1500 mL immediately or > 200 mL/h for 2–4 h.' },
 { q: 'Preferred resuscitation fluid for haemorrhagic shock (ATLS 11)?', a: 'Blood and blood products, including whole blood.', ref: 'ATLS 11' },
 { q: 'Tranexamic acid dose and time limit?', a: '1 g IV over 10 min within 3 h of injury, then 1 g over 8 h.', ref: 'CRASH-2' },
 { q: 'Five sites of major blood loss?', a: '"The floor and four more": external, chest, abdomen, pelvis/retroperitoneum, long bones.' },
 { q: 'What replaced the Class I–IV percentage table in ATLS 11?', a: 'A mild-to-major severity spectrum including response to resuscitation and need for operative control.', ref: 'ATLS 11' },
 { q: 'Blood pressure targets in TBI and spinal cord injury (ATLS 11)?', a: 'TBI: SBP ≥ 100 mmHg; SCI: MAP > 90 mmHg.', ref: 'ATLS 11' },
 { q: 'Signs of "critical neuroworsening"?', a: 'Fall in GCS motor score, new pupillary asymmetry/reduced reactivity, bilateral dilated pupils, new focal deficit, Cushing\'s triad.', ref: 'ATLS 11' },
 { q: 'Pre-calculation burn fluid rate for an adult with ≥ 20% TBSA (ATLS 11)?', a: 'Ringer\'s lactate 500 mL/h (≥ 13 years); 250 mL/h 6–12 y; 125 mL/h ≤ 5 y.', ref: 'ATLS 11' },
 { q: 'Contraindication to urinary catheter in trauma?', a: 'Suspected urethral injury: blood at meatus, perineal bruising, high-riding prostate.' },
 { q: 'When must a gastric tube be passed orally?', a: 'Suspected cribriform plate (basal skull) fracture.' },
 { q: 'AMPLE stands for?', a: 'Allergies, Medications, Past illness/Pregnancy, Last meal, Events/Environment.' },
 { q: 'IMIST-AMBO handover?', a: 'Identify, Mechanism, Injuries, Signs, Treatment, Allergies, Medications, Background, Other.', ref: 'ATLS 11' },
 { q: 'ATLS 11 transfer communication mnemonic?', a: 'S-xABCDE-BAR: Situation, xABCDE, Background, Assessment, Recommendations.', ref: 'ATLS 11' },
 { q: 'Multiple vs mass casualties: who is treated first?', a: 'Multiple (resources not exceeded): most life-threatening first. Mass (exceeded): greatest chance of survival with least resources.' },
 { q: 'What does FAST miss?', a: 'Retroperitoneal (e.g. pelvic) bleeding; it also can\'t exclude small-volume or hollow-viscus injury.' }
],
mcqs: [
 { q: 'A 28-year-old motorcyclist arrives with a spurting arterial bleed from a thigh laceration, snoring respirations and GCS 12. According to ATLS 11th edition, what is done FIRST?',
   options: ['Jaw thrust and oropharyngeal airway', 'Tourniquet / direct pressure to the thigh wound', 'Two large-bore IV lines and 1 L crystalloid', 'Portable chest X-ray'], answer: 1,
   explain: ['Airway comes immediately after, but ATLS 11 places control of exsanguinating external haemorrhage ("x") before A.',
     'Correct: xABCDE. Exsanguination kills within minutes; apply a tourniquet or direct pressure, then manage the airway at once.',
     'IV access is part of C.', 'X-rays are adjuncts and never come before life-saving interventions.'],
   point: 'xABCDE: eXsanguinating haemorrhage → Airway → Breathing → Circulation → Disability → Exposure.', ref: 'ATLS 11 Compendium (2025)' },
 { q: 'According to ATLS 11th edition, the preferred manoeuvre to open the airway of an injured patient is:',
   options: ['Head tilt–chin lift', 'Chin lift alone', 'Jaw thrust with restriction of cervical spine motion', 'Neck extension with a shoulder roll'], answer: 2,
   explain: ['Head tilt moves the cervical spine and is not used in trauma.', 'ATLS 11 removed chin lift from the course.', 'Correct: jaw thrust is preferred, with manual in-line stabilisation.', 'Neck extension must be avoided.'],
   ref: 'ATLS 11 Compendium, Airway' },
 { q: 'A hypotensive (BP 78/50) trauma patient needs intubation. Which ATLS 11 recommendation applies?',
   options: ['Give RSI drugs immediately, then start fluids', 'Begin volume (blood) resuscitation before RSI drugs and be ready to give a vasopressor bolus for drug-induced hypotension', 'Avoid RSI in trauma', 'Use a blind nasal intubation'], answer: 1,
   explain: ['Induction agents can precipitate cardiovascular collapse in shock.', 'Correct: resuscitate first; bolus vasopressor may treat RSI-induced hypotension.', 'RSI is the preferred technique in trauma.', 'Not recommended.'],
   ref: 'ATLS 11 Compendium, Airway' },
 { q: 'Which finding best confirms correct endotracheal tube placement (ATLS 11)?',
   options: ['Misting of the tube', 'Bilateral chest rise', 'CO₂ detected on at least 7 consecutive breaths', 'SpO₂ of 95%'], answer: 2,
   explain: ['Misting also occurs with oesophageal intubation.', 'Can be misleading.', 'Correct: sustained ETCO₂ is the best practical indicator, defined as CO₂ on ≥ 7 breaths.', 'SpO₂ falls late after misplacement.'],
   ref: 'ATLS 11 Compendium' },
 { q: 'After a stab wound to the left chest, a patient has severe dyspnoea, tracheal deviation to the right, absent breath sounds, hyper-resonance on the left, distended neck veins and hypotension. Next step?',
   options: ['Urgent chest X-ray', 'Immediate decompression at the left 4th–5th intercostal space just anterior to the mid-axillary line (or finger thoracostomy)', 'CT chest', 'Pericardiocentesis'], answer: 1,
   explain: ['Tension pneumothorax is a clinical diagnosis; waiting for imaging can be fatal.', 'Correct: ATLS 11 supports the axillary site, followed by a chest tube.', 'CT is only for stable patients.', 'Tamponade lacks tracheal deviation and unilateral hyper-resonance.'],
   ref: 'ATLS 11 Compendium, Breathing' },
 { q: 'A chest tube for haemothorax immediately drains 1700 mL of blood. Best next step?',
   options: ['Observe and repeat X-ray', 'Insert a second chest tube', 'Thoracotomy', 'Start thrombolysis'], answer: 2,
   explain: ['Inappropriate.', 'Does not control the bleeding source.', 'Correct: ≥ 1500 mL immediately is the classic indication.', 'Contraindicated.'] },
 { q: 'According to ATLS 11th edition, the preferred fluid for primary resuscitation of haemorrhagic shock is:',
   options: ['2 L warmed crystalloid', 'Hydroxyethyl starch', 'Blood and blood products, including whole blood', '5% dextrose'], answer: 2,
   explain: ['Large crystalloid volumes cause dilutional coagulopathy; crystalloid is only a short bridge.', 'Starch is harmful.', 'Correct.', 'Dextrose does not stay intravascular.'],
   ref: 'ATLS 11 Compendium, Circulation' },
 { q: 'A patient with severe traumatic brain injury (GCS 7) is hypotensive. The ATLS 11 systolic BP target is:',
   options: ['≥ 70 mmHg (permissive hypotension)', '≥ 90 mmHg', '≥ 100 mmHg', '≥ 140 mmHg'], answer: 2,
   explain: ['Permissive hypotension is contraindicated in TBI because it reduces cerebral perfusion.', 'Older targets used 90; ATLS 11 states ≥ 100 for adults with TBI.', 'Correct.', 'Not a recommended target.'],
   ref: 'ATLS 11 Compendium, Disability' },
 { q: 'A trauma patient with blood at the urethral meatus and perineal bruising. Which adjunct is contraindicated before further assessment?',
   options: ['Pulse oximetry', 'Urinary (Foley) catheter', 'ECG', 'FAST'], answer: 1,
   explain: ['Non-invasive.', 'Correct: suspected urethral injury; do a retrograde urethrogram first.', 'Non-invasive.', 'Non-invasive.'] },
 { q: 'A hypotensive patient after a fall has a normal chest X-ray and negative FAST, but a tender pelvis with widened symphysis. Most likely bleeding source?',
   options: ['Intraperitoneal', 'Pelvic / retroperitoneal', 'Intracranial', 'Pericardial'], answer: 1,
   explain: ['A negative FAST makes major intraperitoneal blood less likely.', 'Correct: FAST cannot see the retroperitoneum. Apply a pelvic binder, give blood, and arrange angioembolisation or preperitoneal packing.', 'Intracranial bleeding rarely causes hypotension in adults except terminally.', 'FAST includes a pericardial view.'] },
 { q: 'In a mass-casualty incident where patients exceed resources, priority goes to:',
   options: ['The most severely injured', 'Those with the greatest chance of survival using the least time and resources', 'Children first', 'Order of arrival'], answer: 1,
   explain: ['This applies to multiple-casualty incidents.', 'Correct.', 'Age alone does not set priority.', 'Not a triage principle.'] },
 { q: 'Which communication tool does ATLS 11 introduce for transferring a trauma patient?',
   options: ['SOAP', 'S-xABCDE-BAR', 'APGAR', 'CURB-65'], answer: 1,
   explain: ['A note-writing format, not the ATLS transfer tool.', 'Correct: Situation, xABCDE, Background, Assessment, Recommendations.', 'Neonatal score.', 'Pneumonia severity score.'],
   ref: 'ATLS 11 Compendium, Transfer' },
 { q: 'An adult with 40% TBSA burns arrives; the burn area has not yet been calculated. ATLS 11 initial Ringer\'s lactate rate is:',
   options: ['125 mL/h', '250 mL/h', '500 mL/h', '1000 mL/h'], answer: 2,
   explain: ['This rate is for children ≤ 5 years.', 'This rate is for ages 6–12.', 'Correct for age ≥ 13 years, until the formal calculation (adults 2 mL/kg/%TBSA) is done.', 'Too high and promotes fluid creep.'],
   ref: 'ATLS 11 Compendium, Exposure/Thermal' }
]
});
