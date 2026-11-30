(function () {
  const E = [
['1fbdfc585d','essay','ddx,mx','Patient with perineal pain on defecation, sometimes with bleeding — management',
 'Most likely <b>anal fissure</b> (posterior midline, sentinel tag) — exclude thrombosed haemorrhoid, perianal abscess, fistula, Crohn\'s, malignancy (examine; EUA if atypical). Treat: fibre, fluids, sitz baths, topical anaesthetic; <b>topical diltiazem 2% (or GTN 0.4%) for 6–8 weeks</b>; botulinum toxin if failed; <b>lateral internal sphincterotomy</b> for chronic refractory fissure in men (caution in women — incontinence).'],
['072f5adb72','essay','mx','Diabetic woman with a 4 mm stone at the ureterovesical junction — ways of treatment',
 'Exclude infection/obstruction (urinalysis, culture, creatinine; diabetics have higher sepsis risk). If infected + obstructed → urgent decompression (stent or nephrostomy) + antibiotics. Otherwise <b>conservative/medical expulsive therapy</b>: analgesia (NSAIDs), fluids, <b>tamsulosin</b>, follow-up imaging (passage rate >90% for <5 mm distal stones). Intervention (ureteroscopy with laser, or SWL) if failure to pass in 4–6 weeks, uncontrolled pain, infection, renal impairment, single kidney.'],
['f5866a56ee','essay','ddx,mx','Day 4 after laparotomy: severe pain, (high-pitched) bowel sounds, vomiting; AXR shows fluid levels — diagnosis and management',
 'Early postoperative <b>mechanical small bowel obstruction</b> (adhesions, internal hernia, port/wound hernia) vs paralytic ileus vs anastomotic leak/abscess — severe pain with active bowel sounds favours obstruction. <b>Management:</b> NG decompression, IV fluids and electrolyte correction (K⁺, Mg²⁺), catheter, analgesia, bloods (FBC, CRP, lactate), <b>CT with contrast</b> (cause, closed loop, ischaemia, leak), water-soluble contrast challenge; most early adhesive obstruction settles; re-laparotomy if strangulation, closed loop, peritonitis or failure to resolve.'],
['0410157951','essay','ddx,mx','Differential diagnosis of lower GI bleeding and management',
 '<b>Causes:</b> diverticular disease (commonest major bleed), angiodysplasia, haemorrhoids/fissure, colorectal cancer/polyps, colitis (ischaemic, inflammatory, infective, radiation), post-polypectomy, Meckel\'s (young), upper GI source (brisk bleed — raised urea). <b>Management (BSG 2019):</b> resuscitation, Oakland score (≤8 → discharge for outpatient colonoscopy), exclude UGI source (OGD if unstable), <b>CT angiography</b> for unstable/major bleed → <b>catheter embolisation</b>; colonoscopy (after bowel prep) for stable patients; surgery (segmental colectomy if source localised) for failure of IR/endoscopy.'],
['3007b65453','essay','mx','A victim with a mutilated unsalvageable leg — discuss amputation options',
 'Decide using clinical judgement (MESS score is a guide only). Principles: <b>debridement and guillotine/provisional amputation</b> in contaminated blast/war injuries, leaving the stump open, then definitive closure (delayed) at 5–7 days. <b>Level:</b> preserve as much length as possible, especially the <b>knee</b> (below-knee amputation — long posterior myocutaneous flap — greatly improves walking with a prosthesis); through-knee or above-knee if the knee cannot be saved; Syme\'s/transmetatarsal for distal injuries. Technique: muscles divided distal to bone cut, myodesis/myoplasty, nerves cut under gentle traction (prevent neuroma), bevel bone edges, haemostasis, drain. Rehabilitation, early prosthetic fitting, phantom pain management.'],
['d6eeb690ae','essay','mx','Management of a comminuted femoral shaft fracture',
 'ATLS resuscitation (blood loss 1–2 L), traction splint, analgesia (femoral nerve/fascia iliaca block), check neurovascular status, X-ray hip and knee, look for associated injuries; open → antibiotics + debridement. Definitive: <b>locked (statically) reamed intramedullary nail</b> (bridges comminution, length and rotation controlled); external fixator for damage control in unstable polytrauma or severe open injuries, converted to a nail within ~2 weeks. Early mobilisation, VTE prophylaxis; watch for fat embolism.'],
['22128e0b19','essay','mx','Preparation of a patient with obstructive jaundice for operation',''],
['04710227f8','essay','mx','Case of prostate cancer — questions on diagnosis and treatment',
 'Diagnosis: PSA, DRE, <b>multiparametric MRI</b> before biopsy, transperineal targeted + systematic biopsy (Gleason/ISUP grade), staging (CT/bone scan or PSMA PET-CT for high risk), risk group (EAU/CAPRA). <b>Localised low risk:</b> active surveillance; <b>intermediate/high risk:</b> radical prostatectomy (robotic) or radical radiotherapy + ADT; <b>locally advanced:</b> RT + long-term ADT; <b>metastatic:</b> ADT + androgen-receptor pathway inhibitor (abiraterone/enzalutamide/apalutamide) ± docetaxel; bone health, palliative RT.']
  ];
  const R = [ // recalled MCQ topics (answers given)
['3b43a42c53','The commonest bladder cancer cell type','Urothelial (transitional cell) carcinoma.'],
['4cc74d7be4','What is true about skin/bone grafts (re-epithelialisation, donor sites)?','Split-thickness donor sites re-epithelialise in ~10–14 days; full-thickness grafts best match colour/texture (e.g. post-auricular skin for the eyelid); bone grafts — cancellous is more osteogenic.'],
['346aff5050','Which is not a Ranson/Glasgow criterion?','Serum amylase.'],
['58b0f296b7','Fall on the elbow (radial neck/head fracture) with finger drop/wrist extension weakness and lateral pain — which nerve?','Posterior interosseous nerve (radial nerve branch at the radial neck).'],
['75b96e9470','What makes day surgery contraindicated (age >75, 2 h drive home, 90-min operation, fever 39 °C, BMI 35)?','Fever 39 °C (acute illness) — the others are no longer absolute exclusions (BADS/AAGBI 2019).'],
['bfae728c0c','Commonest cause of lactational mastitis','Staphylococcus aureus.'],
['92139d81a7','Commonest site of an ectopic testis','Superficial inguinal pouch (others: perineum, femoral, pubopenile, contralateral scrotum).'],
['42d5420040','Scapula fractures are commonly associated with which other injuries?','Rib fractures (and chest injuries — pulmonary contusion, pneumothorax) — high-energy trauma.'],
['63d667bbbe','Mid-gut pain is felt in the epigastrium — true or false?','False: midgut pain is periumbilical (foregut = epigastric, hindgut = suprapubic).'],
['006#35','Peritonitis organisms except','Chlamydia (not a GI organism).'],
['072f5adb72','Woman with staghorn stone — stone type','Struvite (magnesium ammonium phosphate, urease-producing organisms).'],
['4b272f9ed9','Absolute indication for prostatectomy','Upper tract damage/renal impairment from obstruction, refractory retention, recurrent UTI, bladder stones, recurrent gross haematuria.'],
['6971bb101b','Pes cavus / pes varus / hallux valgus questions','Review foot deformities: pes cavus (high arch, clawing — neuromuscular cause), hallux valgus (lateral deviation, women, bunion).'],
['3b43a42c53','Muscle-invasive bladder cancer — treatment','Radical cystoprostatectomy (after neoadjuvant cisplatin chemotherapy).'],
['6439ca50c9','Breast cancer true/false (medullary prognosis, Halsted mastectomy, aromatase inhibitors, tamoxifen, HRT)','Medullary carcinoma has a relatively good prognosis; Halsted mastectomy is radical (removes both pectorals); AIs/tamoxifen are for ER+ disease; HRT increases breast cancer risk.'],
['3bc9d88ba5','Best investigation to diagnose varicose veins','Duplex ultrasound.'],
['570feb2bfb','Commonest primary of spinal metastasis','Breast (and lung, prostate).'],
['4b272f9ed9','Drugs that worsen LUTS','Anticholinergics/antihistamines, α-agonists (decongestants), diuretics, opioids, tricyclics.'],
['bfae728c0c','Nipple retraction / Paget\'s / bloody discharge statements','Paget\'s disease always indicates an underlying carcinoma; bloody discharge does NOT always mean cancer (papilloma commonest).'],
['ffacb2fff0','Ulcer statements — where to biopsy a suspected malignant ulcer?','From the edge (including normal skin), never the centre.'],
['46bd541bba','Keratoacanthoma: true statements','Rapidly growing crateriform nodule on sun-exposed skin of fair-skinned people, may regress, but resembles SCC — treat by excision.'],
['af0c6960e2','Best investigation for congenital heart disease in an infant','Transthoracic echocardiography.']
  ];
  const qs = E.map((r, i) => Object.assign({ n: 'E' + (i + 1), p: 1, t: r[1], it: r[0], ask: r[2], q: r[3] }, r[4] ? { m: r[4] } : {}));
  R.forEach((r, i) => r[0].includes('#') ? qs.push({ n: 'R' + (i + 1), p: 1, dup: r[0] }) : qs.push({ n: 'R' + (i + 1), p: 1, t: 'short', it: r[0], ask: '', q: r[1], m: r[2] }));
  QBANK.add({ src: '043', file: 'جراحة محاولة 2021 .docx', label: 'Equivalency exam 9 June 2021 (recalls)', year: '2021-06', qs });
})();
