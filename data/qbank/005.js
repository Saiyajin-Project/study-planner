(function () {
  const S = [
['2016-11', 1, [
 ['bed22e5b43','mx','Management of nodular goitre'],
 ['6439ca50c9','mx','Case about breast cancer'],
 ['f5866a56ee','cls','Types of intestinal obstruction'],
 ['2aedeccd10','mx','Management of hypokalaemia'],
 ['7da5529e83','mx','Management of fracture of tibia and fibula'],
 ['b261640415','ddx','Case: neonate with vomiting — discuss the differential diagnosis'],
 ['22128e0b19','ddx,mx','Case: previous cholecystectomy and recent jaundice — differential diagnosis and management'],
 ['29c4b0cdc9','mx','Management of hand infection'],
 ['072f5adb72','mx','Give two options for treatment of a patient with a renal stone'],
 ['297ec41783','mx','Management of left colon cancer'],
 ['4bae6ab28c','mx','Indications and contraindications of laparoscopy']]],
['2017-05', 2, [
 ['c23b26d5b4','comp,mx','Complications of portal hypertension; extrahepatic shunt'],
 ['a910db919d','cls,mx','Classification and management of malignant thyroid tumours'],
 ['6439ca50c9','path,cls,mx','Breast cancer: pathology, stages, management'],
 ['1fbdfc585d','def,mx','Short notes on anal fistula'],
 ['072f5adb72','cls,mx','Types and management of renal stones'],
 ['d6eeb690ae','mx','Management of fracture of the shaft of femur'],
 ['f37fd7b3f1','cls,mx','Anorectal malformations in neonates'],
 ['9113503a3d','cause','Precancerous conditions of the oesophagus'],
 ['f8d678459f','mx','Treatment of trauma of the nose, eyelid and lip'],
 ['a0d40bc612','ddx','Differential diagnosis of (opaque) haemothorax'],
 ['82e645ca22','def,mx','Post-cholecystectomy syndrome and its management'],
 ['570feb2bfb','cause','Causes of spinal cord compression']]],
['2017-11', 2, [
 ['3d3d2a4465','comp','Complications of appendicitis'],
 ['5cf6b36dfa','cls','Classification of wounds according to contamination'],
 ['5c4d726943','mx','Management of splenic rupture'],
 ['8908e869ee','mx','Management of peritonitis'],
 ['7da5529e83','mx','Compound (open) fracture of the tibia'],
 ['002bcf83a8','ddx,mx','A 65-year-old man presents at midnight; has not passed urine for 10 hours'],
 ['1ce58f665e','proc,comp','Chest tube: indications, contraindications, technique and complications'],
 ['5ad79aa410','mx','A bullet has penetrated the skull with a depressed fracture: management'],
 ['f37fd7b3f1','mx','Management of pyloric stenosis'],
 ['a4e9430851','cls','Classification of cleft lip and cleft palate']]],
['2019-05', 3, [
 ['a910db919d','mx,comp','Preoperative preparation of thyrotoxicosis; early and late complications of total thyroidectomy'],
 ['6439ca50c9','mx','Management of breast cancer'],
 ['2493d75996','cause,mx','Causes and management of upper GI bleeding'],
 ['072f5adb72','cls','Types of renal stone and brief account of the commonest type'],
 ['f6526c17e4','cls,mx','Classification and management of fracture neck of femur']]],
['2019-11', 3, [
 ['072f5adb72','inv','The value of urine analysis (in urinary stones)'],
 ['072f5adb72','cause','Risk factors for renal stones'],
 ['92139d81a7','mx','Indications for surgery in vesicoureteric reflux'],
 ['ff333cefe3','mx','Short notes on the indications for knee replacement'],
 ['5ad79aa410','mx','Case: depressed fracture of the skull — management'],
 ['1ce58f665e','mx','Indications and contraindications for tube thoracostomy'],
 ['2e8eba7431','cls,mx','Discuss unstable pelvic ring injury']]]
  ];
  const qs = []; S.forEach(([y, p, list]) => list.forEach((r, i) => qs.push({ n: y + '-' + (i + 1), p, y, t: 'essay', it: r[0], ask: r[1], q: r[2] })));
  QBANK.add({ src: '005', file: 'Essay (2016,2017, 2019) معادلة .pdf', label: 'Equivalency essays 2016–2019', year: '', qs });
})();
