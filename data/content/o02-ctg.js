STUDY_CONTENT.add({
units: ['badb843217', 'de5682ef32', '931a9b2b7c'],
title: 'Fetal surveillance during labour & CTG',
verified: '2026-12-02',
guidelines: [
  'NICE NG229 Fetal monitoring in labour (Dec 2022, updated Nov 2025: late decelerations are always a red feature)',
  'NICE NG235 Intrapartum care (2023, updated 2025): intermittent auscultation, indications for continuous CTG',
  'FIGO consensus guidelines on intrapartum fetal monitoring: cardiotocography (2015)',
  'WHO Labour Care Guide (2020): FHR every 30 min first stage, every 5 min second stage, alert < 110 or ≥ 160',
  'ACOG Practice Bulletin 106 (three-tier category system, reaffirmed)'
],
sources: [
  'Lecture: 10 Fetal Surviellance During Labor.pdf (49 slides)',
  'Fetal surveillance during labor (Note).pdf (51 slides with handwritten notes; 12 pages read visually)',
  'Practical: CTG.pdf (21 slides; trace slides read visually)',
  'NICE NG229 recommendations: read through search summaries and the November 2025 update notice (the NICE page refused automated reading); numeric CTG categories below follow FIGO 2015 and the NICE colour system',
  'See also: Partogram pack (FHR on the partogram), Normal labour pack'
],
lecture: [
 { h: '1. Aim of fetal monitoring and fetal asphyxia', html: `
  <p>The aim of intrapartum monitoring is to <b>detect fetal hypoxia/acidosis</b> early enough to prevent brain injury or death, while avoiding unnecessary intervention. A baby damaged by intrapartum hypoxia may seem normal at first (even breastfeed) and show signs later.</p>
  <ul><li><b>Fetal asphyxia</b> = impaired gas exchange which, if it persists, causes progressive <b>hypoxaemia and hypercapnia</b>. Transient hypoxaemia with each contraction is physiological; it becomes pathological when it leads to <b>metabolic acidosis</b> — so the diagnosis needs <b>blood gas / acid–base</b> assessment.</li>
  <li>Threshold for brain injury: umbilical artery <b>base deficit &gt; 12 mmol/L</b> (with pH &lt; 7.0). (One slide wrote "base excess more than 10": the accepted cord threshold is base deficit ≥ 12.)</li>
  <li>Mechanism: low O₂ → anaerobic metabolism → lactic acid and H⁺ → buffers exhausted → metabolic acidosis → neuronal injury (HIE), cerebral palsy, intrapartum death.</li>
  <li>Prevalence (per 1000 live births): preterm 73 (mild 38, moderate/severe 35); term 25 (21; 4). Term fetuses withstand hypoxia better; preterm = &lt; 37+0 weeks.</li>
  <li>A healthy term fetus tolerates normal labour; placental flow stops briefly with each contraction, so a fetus <b>already compromised</b> (growth restriction, pre-eclampsia) deteriorates.</li></ul>
  <p class="kt"><b>Key Takeaway:</b> Fetal asphyxia = hypoxaemia + hypercapnia progressing to metabolic acidosis; brain injury when cord base deficit ≥ 12 with pH < 7.0. A compromised fetus (FGR, pre-eclampsia) tolerates contractions poorly.</p>` },
 { h: '2. Methods of intrapartum fetal assessment', html: `
  <p>Each contraction briefly stops blood flow into the placental bed, so the fetus lives on its oxygen reserve during it. The fetal heart rate (FHR) shows how the fetus copes: its autonomic nervous system adjusts the rate moment to moment. Low-risk fetuses with good reserve need only periodic listening; continuous recording is used when reserve may be poor or warning signs appear.</p>
  <ol><li><b>Liquor colour</b> — meconium is passed by a mature healthy fetus (thin, dark green/brown) or by a hypoxic fetus (gut hypermotility: <b>thick, tenacious, bright green or black</b>, with particles). Significant meconium = thick/tenacious, dark or bright green, or black. Fresh bleeding is also a warning sign.</li>
  <li><b>Intermittent auscultation (IA)</b> with a Pinard stethoscope or hand-held Doppler.</li>
  <li><b>Continuous electronic fetal monitoring (EFM) by CTG</b> — external Doppler transducer (FHR) and tocodynamometer (contraction frequency only).</li>
  <li><b>Internal monitoring</b>: <b>fetal scalp electrode</b> (direct fetal ECG; needs ruptured membranes and some dilatation; used when the external trace is poor, e.g. obesity, position) and <b>intrauterine pressure catheter</b> (true contraction pressure).</li>
  <li><b>Fetal blood sampling (FBS)</b> — scalp pH or lactate (not available in most Iraqi units).</li></ol>
  <p><b>Intermittent auscultation</b> (low-risk labour): listen for at least <b>1 minute immediately after a contraction</b>, <b>every 15 min</b> in the established first stage and <b>at least every 5 min</b> in the second stage; palpate the <b>maternal pulse</b> at the same time to distinguish it from the FHR. <span class="tag new">NEW</span> NICE: do <b>not</b> offer an admission CTG to low-risk women; IA is recommended. (WHO LCG records the FHR every 30 min in the first stage.)</p>
  <p><b>Switch from IA to continuous CTG</b> if: significant meconium; abnormal FHR on IA (baseline &lt; 110 or &gt; 160, or any deceleration); maternal pyrexia (≥ 38 °C once, or 37.5 °C twice 1 h apart); fresh bleeding; oxytocin augmentation; maternal hypertension; the woman\'s request. <span class="tag new">NEW</span> Also for at least 30 min after an epidural is sited and after each bolus (NICE).</p>
  <p class="kt"><b>Key Takeaway:</b> Low risk: intermittent auscultation for 1 min after a contraction every 15 min (first stage) and every 5 min (second), checking the maternal pulse; no admission CTG. Switch to CTG for meconium, abnormal FHR, fever, bleeding, oxytocin, hypertension, epidural or request.</p>` },
 { h: '3. Reading a CTG: the four features', html: `
  <p>Each CTG feature reflects part of the fetal nervous system. The <b>baseline</b> is set by the balance of sympathetic and parasympathetic tone. <b>Variability</b> is the constant fine adjustment by a well-oxygenated brainstem, so it is the best single sign of a healthy central nervous system. <b>Accelerations</b> accompany fetal movement in a healthy fetus. <b>Decelerations</b> are reflex slowing in response to head pressure, cord compression or hypoxia.</p>
  <p>Always start with the context (gestation, risk factors, stage of labour, maternal pulse), then <b>DR C BRAVADO</b>: Define Risk, Contractions, Baseline RAte, Variability, Accelerations, Decelerations, Overall.</p>
  <table><tr><th>Feature</th><th>Normal (reassuring)</th><th>Meaning</th></tr>
  <tr><td><b>Baseline FHR</b> (mean over 10 min)</td><td><b>110–160 bpm</b> <span class="tag new">NEW</span> (one slide said 120–160: outdated)</td><td>Tachycardia: maternal fever/infection, hypoxia, drugs, prematurity. Bradycardia &lt; 100: hypoxia, cord compression, abruption, rupture</td></tr>
  <tr><td><b>Variability</b> (band width)</td><td><b>5–25 bpm</b></td><td>Reduced (&lt; 5): sleep cycle (&lt; 40–50 min), drugs (opioids, MgSO₄), prematurity or hypoxia. Increased/saltatory &gt; 25: rapidly evolving hypoxia. Sinusoidal: severe anaemia (Rh, vasa praevia, feto-maternal haemorrhage)</td></tr>
  <tr><td><b>Accelerations</b></td><td>Rise ≥ 15 bpm for ≥ 15 s</td><td>Sign of a healthy fetus; their <b>absence in labour is of uncertain significance</b></td></tr>
  <tr><td><b>Decelerations</b></td><td>None, or early</td><td>Fall ≥ 15 bpm for ≥ 15 s; see section 4</td></tr></table>
  <p>Interpretation in labour differs from the antenatal CTG (which relies on accelerations); in the <b>second stage</b> early and simple variable decelerations are very common.</p>
  <p class="kt"><b>Key Takeaway:</b> Normal: baseline 110–160, variability 5–25, accelerations present, no or early decelerations. Reduced variability: sleep, drugs, prematurity or hypoxia. Sinusoidal: severe fetal anaemia.</p>` },
 { h: '4. Decelerations', html: `
  <p>Decelerations are classified by their <b>timing relative to the contraction</b>, because timing reveals the mechanism. Head compression triggers an immediate vagal reflex, so the dip mirrors the contraction (early). Cord compression is abrupt and irregular (variable). Hypoxia takes time to reach the chemoreceptors and to clear after the contraction, so the dip lags behind it (late).</p>
  <table><tr><th>Type</th><th>Shape and timing</th><th>Cause</th><th>Significance</th></tr>
  <tr><td><b>Early</b> (Caldeyro-Barcia type I, "V/U dip")</td><td>Uniform, mirror image of the contraction: starts and ends with it, nadir at the peak</td><td><b>Head compression</b> → ↑ ICP → vagal reflex (like Valsalva)</td><td>Benign; common late in the first stage</td></tr>
  <tr><td><b>Late</b> (type II)</td><td>Uniform, gradual; starts after the contraction begins, nadir &gt; 20–30 s after the peak, recovers after the contraction ends</td><td><b>Uteroplacental insufficiency</b> (hypoxia → chemoreceptors)</td><td>Abnormal: <span class="tag new">NEW</span> NICE (Nov 2025): late decelerations are a <b>red</b> feature regardless of other findings</td></tr>
  <tr><td><b>Variable</b></td><td>Variable shape and timing, abrupt drop (&lt; 30 s) and quick recovery, often with "shoulders"</td><td><b>Umbilical cord compression</b> (oligohydramnios, cord round neck)</td><td>Usually benign if no concerning characteristics</td></tr>
  <tr><td><b>Prolonged</b></td><td>&gt; 3 min</td><td>Cord prolapse, abruption, uterine rupture, tachysystole, maternal hypotension (epidural, supine)</td><td><b>Acute bradycardia</b> ≥ 3 min = emergency</td></tr></table>
  <p><b>Concerning characteristics of variable decelerations</b> (NICE): lasting &gt; 60 s; reduced variability within the deceleration; failure to return to baseline; biphasic (W) shape; no shouldering. Also concerning: a rising baseline over the labour (developing infection/hypoxia).</p>
  <p><b>CTG signs suggesting fetal compromise</b> (lecture): tachycardia &gt; 160 or a steady rise; variability &lt; 5; recurrent late decelerations; persistent variable decelerations (with concerning features); bradycardia &lt; 100 for &gt; 3 min.</p>
  <p class="kt"><b>Key Takeaway:</b> Early = head compression, benign. Variable = cord compression, usually benign unless concerning features (> 60 s, W shape, no shoulders, slow return). Late = uteroplacental insufficiency, red feature. Prolonged > 3 min = emergency.</p>` },
 { h: '5. Classifying the whole CTG', html: `
  <p>A CTG is judged as a whole, together with the clinical picture and its <b>trend</b>, because single features have many false positives. Classification systems (NICE, FIGO, ACOG) all sort traces into normal, intermediate and abnormal, and link each to an action: none, correct reversible causes, or expedite birth.</p>
  <p><b>Lecture (NICE 2007–2017 system):</b> each feature is reassuring, non-reassuring or abnormal; <b>normal</b> = all reassuring; <b>suspicious</b> = one non-reassuring; <b>pathological</b> = two or more non-reassuring or any abnormal.</p>
  <table><tr><th>FIGO 2015</th><th>Normal</th><th>Suspicious</th><th>Pathological</th></tr>
  <tr><td>Baseline</td><td>110–160</td><td rowspan="3">Lacks at least one normal feature, but no pathological feature</td><td>&lt; 100</td></tr>
  <tr><td>Variability</td><td>5–25</td><td>Reduced &gt; 50 min, increased &gt; 30 min, or sinusoidal &gt; 30 min</td></tr>
  <tr><td>Decelerations</td><td>No repetitive decelerations</td><td>Repetitive late or prolonged decelerations &gt; 30 min (20 min if variability reduced), or one prolonged deceleration &gt; 5 min</td></tr>
  <tr><td>Action</td><td>None</td><td>Correct reversible causes, close monitoring, consider additional tests</td><td>Immediate action to correct causes, additional methods, or expedite delivery</td></tr></table>
  <p><span class="tag new">NEW</span> <b>NICE NG229 (2022, updated 2025)</b> codes each feature <b>white, amber or red</b> and always interprets the CTG with the woman\'s <b>antenatal and intrapartum risk factors</b> and the <b>trend</b> over time (compare with earlier traces). Overall: all white = normal; amber features = increased risk, obstetric review and conservative measures; red features (e.g. baseline &lt; 100, late decelerations, prolonged deceleration/acute bradycardia, sinusoidal pattern, persistently reduced variability) = urgent review and preparation for birth. Do not use the intrapartum categories for antenatal CTGs. ACOG uses Category I (normal), II (indeterminate) and III (abnormal: absent variability with recurrent late/variable decelerations or bradycardia, or sinusoidal).</p>
  <p class="kt"><b>Key Takeaway:</b> NICE 2022/25: features coded white, amber, red, always read with risk factors and trend. FIGO: normal, suspicious, pathological. ACOG: categories I–III.</p>` },
 { h: '6. Risk factors for fetal compromise in labour', html: `
  <p>The fetus becomes compromised when its <b>reserve</b> is low (placental insufficiency, prematurity, post-maturity), when the <b>stress</b> is high (long or overstimulated labour), or when an <b>acute event</b> cuts oxygen supply (abruption, cord prolapse, rupture).</p>
  <ul><li><b>Placental insufficiency</b>: fetal growth restriction, pre-eclampsia; <b>prematurity</b>; <b>post-maturity</b>; multiple pregnancy.</li>
  <li><b>Labour factors</b>: prolonged labour; <b>oxytocin augmentation</b>; <b>uterine hyperstimulation</b> (tachysystole); <b>precipitate labour</b> (fast labour and delivery, mainly multigravidae).</li>
  <li><b>Acute events</b>: intrapartum <b>abruption</b>; <b>cord prolapse</b>; <b>uterine rupture</b> (all layers torn) or dehiscence (serosa intact), usually of a caesarean scar.</li>
  <li><b>Maternal</b>: diabetes, intrahepatic cholestasis, <b>pyrexia</b>, <b>chorioamnionitis</b> (infection of membranes and fluid).</li>
  <li><b>Oligohydramnios</b> — less fluid → more cord compression (variable decelerations).</li></ul>
  <p class="kt"><b>Key Takeaway:</b> Low reserve (FGR, pre-eclampsia, preterm, post-term), excess stress (oxytocin, tachysystole, prolonged labour), acute events (abruption, cord prolapse, rupture), maternal fever or infection, oligohydramnios.</p>` },
 { h: '7. Management of suspected fetal compromise ("intrauterine resuscitation")', html: `
  <p>Many abnormal traces are caused by something reversible: the mother lying flat (compressing the vena cava), too many contractions, or low blood pressure after an epidural. Correcting these restores placental flow and often the trace, so they come before any decision to deliver.</p>
  <p>Call it <b>"presumed fetal compromise"</b> rather than "fetal distress": CTG has a high <b>false-positive rate</b>, and many babies delivered for an abnormal CTG are born in good condition.</p>
  <ol><li>Correct <b>reversible causes</b>: change position (<b>left lateral</b>, avoid supine aortocaval compression); <b>stop or reduce oxytocin</b>; for tachysystole give a tocolytic (<b>terbutaline 0.25 mg SC</b>); treat <b>hypotension</b> after epidural with IV fluid ± vasopressor (ephedrine/phenylephrine); correct dehydration/ketosis with IV fluids; treat maternal fever.</li>
  <li><span class="tag new">NEW</span> <b>Do not give maternal oxygen</b> routinely for an abnormal CTG (NICE: no benefit, possible harm); do not give a fluid bolus routinely unless the woman is hypotensive or dehydrated.</li>
  <li><b>Vaginal examination</b>: exclude cord prolapse, assess progress, presentation and position; note liquor.</li>
  <li>If the trace remains pathological: <b>expedite birth</b> — assisted vaginal birth if fully dilated and criteria met, otherwise caesarean — or perform FBS if available and appropriate.</li>
  <li><b>Acute bradycardia / prolonged deceleration ≥ 3 min</b>: urgent obstetric help, conservative measures, prepare for birth; if not recovered by <b>9 min</b> expedite birth (category 1 caesarean: aim decision-to-delivery ≤ 30 min). If the FHR recovers before 9 min, reassess.</li></ol>
  <p>Thick fresh meconium with a normal CTG: labour may continue, but the threshold for intervention is lower and a <b>neonatologist</b> should attend the birth.</p>
  <p class="kt"><b>Key Takeaway:</b> Left lateral, stop oxytocin, terbutaline for tachysystole, treat hypotension and fever, VE to exclude cord prolapse; no routine oxygen. Persistent pathological trace → expedite birth. Bradycardia ≥ 3 min not recovered by 9 min → deliver (category 1).</p>` },
 { h: '8. Fetal blood sampling', html: `
  <p>Fetal blood sampling (FBS) measures what the CTG can only infer: whether hypoxia has actually caused <b>acidosis</b>. Lactate rises as the fetus switches to anaerobic metabolism, and pH falls as buffers are used up. A normal result allows labour to continue despite a worrying trace.</p>
  <p><b>Technique</b>: consent; <b>left lateral</b> position; amnioscope against the fetal scalp; clean, spray with ethyl chloride, smear with paraffin; small cut with a <b>guarded blade</b>; ~0.25 mL (lactate needs ~5 µL) into a heparinised capillary tube. Needs cervix ≥ <b>3 cm</b> and ruptured membranes.</p>
  <table><tr><th>Result</th><th>Lactate (mmol/L)</th><th>pH</th><th>Action</th></tr>
  <tr><td>Normal</td><td>≤ 4.1</td><td>≥ 7.25</td><td>Continue; repeat within <b>1 h</b> if the CTG stays pathological (sooner if it worsens)</td></tr>
  <tr><td>Borderline</td><td>4.2–4.8</td><td>7.21–7.24</td><td>Repeat within <b>30 min</b></td></tr>
  <tr><td>Abnormal</td><td>≥ 4.9</td><td>≤ 7.20</td><td><b>Deliver</b> (caesarean if not fully dilated)</td></tr></table>
  <ul><li>A downward trend between samples is expected; interpret with labour progress. A third sample is usually not taken — expedite birth instead.</li>
  <li><b>Contraindications</b>: maternal infection (HIV, hepatitis B/C, HSV), fetal bleeding disorder, <b>prematurity &lt; 34 weeks</b>; acute bradycardia (deliver, do not sample).</li>
  <li><span class="tag new">NEW</span> NICE: <b>fetal scalp stimulation</b> during a VE — an acceleration in response is reassuring. FBS is not recommended routinely in many recent guidelines because of limited benefit; the CTG trend and clinical picture decide.</li></ul>
  <p class="kt"><b>Key Takeaway:</b> Lactate ≤ 4.1 / pH ≥ 7.25 normal (repeat ≤ 1 h); 4.2–4.8 / 7.21–7.24 borderline (repeat 30 min); ≥ 4.9 / ≤ 7.20 deliver. Not before 34 weeks, in maternal infection or fetal bleeding disorders, or in acute bradycardia.</p>` },
 { h: '9. How not to mix this up', html: `
  <table class="mix"><tr><th>Item</th><th>What makes it different</th></tr>
  <tr><td>Early vs late deceleration</td><td>Early: mirrors the contraction (head compression). Late: nadir > 20–30 s after the peak, recovers after it ends (hypoxia).</td></tr>
  <tr><td>Variable vs late</td><td>Variable: abrupt, irregular shape and timing (cord). Late: gradual, uniform, lagging (placenta).</td></tr>
  <tr><td>Reduced variability: sleep vs hypoxia</td><td>Sleep: < 40–50 min, returns. Hypoxia: persistent, with other abnormal features.</td></tr>
  <tr><td>Prolonged deceleration vs bradycardia</td><td>Prolonged deceleration: > 3 min drop from a normal baseline (acute event). Baseline bradycardia: the 10-min baseline is < 110.</td></tr>
  <tr><td>Fetal tachycardia: fever vs hypoxia</td><td>Fever/infection: maternal pyrexia, rising baseline. Hypoxia: with reduced variability and decelerations.</td></tr>
  <tr><td>IA vs CTG</td><td>IA: low risk. CTG: high risk or abnormal findings; more caesareans without better long-term outcome in low risk.</td></tr></table>
  <p class="kt"><b>Key Takeaway:</b> Timing of the deceleration gives the mechanism; variability tells you if the brain is still well oxygenated.</p>` },
 { h: '10. Key abbreviations', html: `
  <dl class="abbr"><dt>CTG</dt><dd>cardiotocography</dd><dt>EFM</dt><dd>electronic fetal monitoring</dd><dt>IA</dt><dd>intermittent auscultation</dd><dt>FHR</dt><dd>fetal heart rate</dd><dt>bpm</dt><dd>beats per minute</dd><dt>ECG</dt><dd>electrocardiogram</dd><dt>FBS</dt><dd>fetal blood sampling</dd><dt>HIE</dt><dd>hypoxic–ischaemic encephalopathy</dd><dt>ICP</dt><dd>intracranial pressure</dd><dt>MgSO₄</dt><dd>magnesium sulfate</dd><dt>DR C BRAVADO</dt><dd>define risk, contractions, baseline rate, variability, accelerations, decelerations, overall</dd><dt>FIGO</dt><dd>International Federation of Gynecology and Obstetrics</dd><dt>ACOG</dt><dd>American College of Obstetricians and Gynecologists</dd><dt>NICE</dt><dd>National Institute for Health and Care Excellence</dd><dt>LCG</dt><dd>Labour Care Guide (WHO)</dd><dt>FGR</dt><dd>fetal growth restriction</dd><dt>VE</dt><dd>vaginal examination</dd><dt>SC / IV</dt><dd>subcutaneous / intravenous</dd><dt>HIV / HSV</dt><dd>human immunodeficiency virus / herpes simplex virus</dd></dl>` }
],
summary: [
 { h: 'Numbers', points: [
  'Baseline 110–160; variability 5–25; acceleration ≥ 15 bpm × ≥ 15 s; deceleration ≥ 15 bpm × ≥ 15 s',
  'IA: 1 min after a contraction, every 15 min (1st stage), every 5 min (2nd); check maternal pulse',
  'Bradycardia ≥ 3 min = acute emergency; birth if not recovered by 9 min; category 1 CS ≤ 30 min',
  'FBS lactate ≤ 4.1 / 4.2–4.8 / ≥ 4.9; pH ≥ 7.25 / 7.21–7.24 / ≤ 7.20; repeat 1 h / 30 min / deliver',
  'Cord base deficit ≥ 12 mmol/L (pH < 7.0) = significant metabolic acidosis'
 ]},
 { h: 'Decelerations', points: [
  'Early = head compression (benign); late = uteroplacental insufficiency (red); variable = cord compression',
  'Concerning variable: > 60 s, reduced variability within, no return to baseline, biphasic, no shoulders',
  'Sinusoidal = fetal anaemia; reduced variability = sleep, drugs, prematurity or hypoxia'
 ]}
],
updates: [
 { text: 'Normal baseline FHR is 110–160 bpm; the slide "normal range 120–160" is outdated.', ref: 'NICE NG229; FIGO 2015' },
 { text: 'NICE now codes CTG features white/amber/red and requires interpretation with risk factors and trends; since November 2025 late decelerations are always a red feature.', ref: 'NICE NG229 (2022, update Nov 2025)' },
 { text: 'Routine maternal oxygen is not recommended as intrauterine resuscitation; IV fluids only for hypotension/dehydration.', ref: 'NICE NG229' },
 { text: 'No admission CTG for low-risk women; continuous CTG also for 30 min after an epidural and after each bolus.', ref: 'NICE NG235 / NG229' },
 { text: 'FBS: lactate is acceptable and needs less blood (≤ 4.1 normal, ≥ 4.9 abnormal); contraindicated < 34 weeks, maternal blood-borne infection, fetal bleeding disorders. Scalp stimulation can be used.', ref: 'NICE NG229' },
 { text: 'The slide "base excess of more than 10" should read base deficit ≥ 12 mmol/L in umbilical artery blood (threshold for risk of hypoxic brain injury, as stated elsewhere in the lecture).', ref: 'ACOG/AAP Neonatal Encephalopathy (2014); lecture slide 5' },
 { text: 'Acute bradycardia: expedite birth if not recovered by 9 minutes.', ref: 'NICE NG229' }
],
flashcards: [
 { q: 'Definition of fetal asphyxia', a: 'Impaired gas exchange causing progressive hypoxaemia and hypercapnia with significant metabolic acidosis' },
 { q: 'Cord gas threshold for risk of brain injury', a: 'Umbilical artery base deficit ≥ 12 mmol/L (pH < 7.0)' },
 { q: 'Four forms of intrapartum fetal assessment', a: 'Liquor colour, intermittent auscultation, continuous CTG, fetal blood sampling' },
 { q: 'Intermittent auscultation in the first stage', a: 'At least 1 min immediately after a contraction, every 15 min, palpating the maternal pulse' },
 { q: 'Intermittent auscultation in the second stage', a: 'At least every 5 minutes' },
 { q: 'Six indications to change from IA to continuous CTG', a: 'Significant meconium, abnormal FHR on IA, maternal pyrexia, fresh bleeding, oxytocin, woman\'s request (also hypertension, epidural)' },
 { q: 'Normal baseline FHR', a: '110–160 bpm' },
 { q: 'Normal baseline variability', a: '5–25 bpm' },
 { q: 'Definition of an acceleration', a: 'Rise of ≥ 15 bpm lasting ≥ 15 s' },
 { q: 'Cause of early decelerations', a: 'Head compression (vagal reflex) — benign' },
 { q: 'Cause of late decelerations', a: 'Uteroplacental insufficiency' },
 { q: 'Cause of variable decelerations', a: 'Umbilical cord compression' },
 { q: 'Concerning characteristics of variable decelerations', a: '> 60 s, reduced variability within, failure to return to baseline, biphasic shape, no shouldering' },
 { q: 'Sinusoidal trace suggests', a: 'Severe fetal anaemia (Rh disease, vasa praevia, feto-maternal haemorrhage)' },
 { q: 'Causes of reduced variability', a: 'Fetal sleep (< 40–50 min), opioids/MgSO₄, prematurity, hypoxia' },
 { q: 'Lecture rule: suspicious vs pathological CTG', a: 'Suspicious = one non-reassuring feature; pathological = ≥ 2 non-reassuring or any abnormal feature' },
 { q: 'FIGO pathological baseline', a: 'Below 100 bpm' },
 { q: 'Acute bradycardia — when to expedite birth?', a: 'If the FHR has not recovered by 9 minutes (help called at 3 min)' },
 { q: 'Tocolytic for tachysystole with an abnormal CTG', a: 'Terbutaline 0.25 mg subcutaneously' },
 { q: 'Should maternal oxygen be given for an abnormal CTG?', a: 'No — not recommended routinely (NICE)' },
 { q: 'FBS pH that mandates delivery', a: '≤ 7.20 (lactate ≥ 4.9 mmol/L)' },
 { q: 'Borderline FBS — when to repeat?', a: 'Within 30 minutes (normal: within 1 hour if CTG still pathological)' },
 { q: 'Contraindications to FBS', a: 'Maternal HIV/hepatitis/HSV, fetal bleeding disorder, < 34 weeks' },
 { q: 'Minimum cervical dilatation for FBS', a: 'About 3 cm, membranes ruptured' },
 { q: 'Why say "presumed fetal compromise" not "fetal distress"?', a: 'CTG and meconium have a high false-positive rate' },
 { q: 'Uterine rupture vs dehiscence', a: 'Rupture = all layers torn; dehiscence = scar separation with serosa intact' }
],
mcqs: [
 { q: 'A low-risk primigravida in established labour has a normal fetal heart on intermittent auscultation. How should monitoring continue in the first stage?', options: ['Continuous CTG from admission', 'Auscultation for 1 min after a contraction every 15 min', 'Auscultation every hour', 'Fetal scalp electrode'], answer: 1, explain: ['Not recommended for low risk', 'Correct (NICE)', 'Too infrequent', 'Not indicated'], ref: 'NICE NG235' },
 { q: 'During labour on oxytocin, the CTG shows baseline 150, variability 10, and decelerations that begin after the peak of each contraction and recover after it ends. These are:', options: ['Early decelerations from head compression', 'Late decelerations from uteroplacental insufficiency', 'Variable decelerations from cord compression', 'Accelerations'], answer: 1, explain: ['Early decelerations mirror the contraction', 'Correct: lag after the peak', 'Variable ones are abrupt with variable timing', 'They are falls, not rises'], point: 'Late decelerations are always red in NICE NG229 (2025).', ref: 'Lecture; NICE NG229' },
 { q: 'Late in the first stage, uniform decelerations begin and end with each contraction, nadir at the peak, normal baseline and variability. Management?', options: ['Immediate caesarean', 'Fetal blood sampling', 'Continue normal care — early decelerations are benign', 'Stop labour with tocolysis'], answer: 2, explain: ['Not indicated', 'Not indicated', 'Correct: head compression', 'Not indicated'], ref: 'Lecture' },
 { q: 'After membrane rupture the FHR suddenly falls to 70 bpm and stays there for 4 minutes. First action?', options: ['Wait 20 minutes', 'Vaginal examination to exclude cord prolapse while calling for help', 'Fetal blood sampling', 'Give maternal oxygen and observe'], answer: 1, explain: ['Dangerous delay', 'Correct: acute bradycardia — find the cause, prepare for birth', 'Do not sample in acute bradycardia', 'Oxygen is not a treatment and delays action'], point: 'Not recovered by 9 min → expedite birth.', ref: 'NICE NG229; lecture' },
 { q: 'A CTG shows a smooth, regular sine-wave pattern with no variability in a Rh-negative sensitised woman. Most likely cause?', options: ['Fetal sleep', 'Severe fetal anaemia', 'Maternal fever', 'Head compression'], answer: 1, explain: ['Sleep reduces variability but is not sinusoidal', 'Correct', 'Causes tachycardia', 'Causes early decelerations'], ref: 'FIGO 2015' },
 { q: 'Fetal scalp lactate is 4.5 mmol/L with a persisting pathological CTG at 6 cm. Next step?', options: ['Deliver immediately', 'Repeat sampling within 30 minutes', 'Repeat in 2 hours', 'Ignore — normal'], answer: 1, explain: ['Abnormal is ≥ 4.9', 'Correct: borderline 4.2–4.8', 'Too late', 'It is borderline'], ref: 'NICE NG229' },
 { q: 'Fetal scalp pH is 7.18 at 7 cm dilatation. Management?', options: ['Repeat in 30 min', 'Repeat in 1 h', 'Caesarean section', 'Oxytocin'], answer: 2, explain: ['Borderline would be 7.21–7.24', 'Normal ≥ 7.25', 'Correct: ≤ 7.20 = abnormal, not fully dilated', 'Would worsen hypoxia'], ref: 'Lecture; NICE' },
 { q: 'Which is a contraindication to fetal blood sampling?', options: ['Primigravida', 'Maternal HIV infection', 'Cervix 5 cm', 'Meconium-stained liquor'], answer: 1, explain: ['Not a contraindication', 'Correct (also hepatitis, HSV, fetal bleeding disorders, < 34 weeks)', 'Adequate dilatation', 'Often an indication for closer assessment'], ref: 'NICE NG229' },
 { q: 'An epidural is sited and 10 min later the FHR shows a prolonged deceleration; maternal BP is 80/45. Best first measures?', options: ['Category 1 caesarean immediately', 'Left lateral position, IV fluid bolus and a vasopressor, stop oxytocin', 'FBS', 'Maternal oxygen alone'], answer: 1, explain: ['Premature: treat the reversible cause first; deliver if not recovered by 9 min', 'Correct', 'Not in acute bradycardia', 'Not recommended and does not treat hypotension'], ref: 'Lecture; NICE NG229' },
 { q: 'Which finding on a woman\'s CTG in labour is LEAST worrying?', options: ['Absence of accelerations with otherwise normal features', 'Baseline rising from 130 to 170 over 4 hours', 'Variability < 5 bpm for 60 minutes', 'Variable decelerations lasting 90 s with no shoulders'], answer: 0, explain: ['Correct: absence of accelerations in labour is of uncertain significance', 'Rising baseline suggests infection or hypoxia', 'Reduced variability > 50 min is pathological', 'Concerning characteristics'], ref: 'Lecture; NICE' },
 { q: 'Which pregnancy feature most increases the chance of variable decelerations?', options: ['Polyhydramnios', 'Oligohydramnios', 'Maternal anaemia', 'Multiparity'], answer: 1, explain: ['More fluid protects the cord', 'Correct: cord compression', 'Not directly', 'Not directly'], ref: 'CTG note' },
 { q: 'A woman labouring with intermittent auscultation develops a temperature of 38.2 °C. What should happen to fetal monitoring?', options: ['Continue IA every 15 min', 'Change to continuous CTG', 'Stop monitoring', 'Perform FBS'], answer: 1, explain: ['Pyrexia is an indication for CTG', 'Correct', 'Never', 'Not first-line'], ref: 'NICE NG235; lecture' }
]
});
