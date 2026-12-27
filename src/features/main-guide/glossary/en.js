// Source text for both the public glossary and its Partner Tips.
export const generalWarning = 'Contact the care team when symptoms are severe, sudden, persistent, or feel urgent.';

export const keyTermSections = [
  {
    id: 'hormones',
    title: 'Hormones & Neurochemistry',
    terms: [
      {
        term: 'Estrogen',
        stage: 'Pregnancy',
        definition:
          'Increases steadily to support uterine growth and blood flow; also modulates serotonin and dopamine pathways.',
        deepDive:
          'Higher estrogen supports placental and uterine development, but changes in neurotransmitter signaling can increase mood sensitivity, nausea, and headaches in some mothers.',
        hormoneImpact:
          'Hormone Impact: Estrogen shifts can amplify emotional sensitivity and headache thresholds during pregnancy.',
        partnerTips: ['Give hydration and protein snacks before nausea worsens', 'Use low-stimulus environments on headache days', 'Validate mood shifts as biological, not dramatic']
      },
      {
        term: 'Progesterone',
        stage: 'Pregnancy',
        definition:
          'Relaxes smooth muscle to reduce early contractions and sustain pregnancy.',
        deepDive:
          'This same smooth-muscle relaxation slows gut motility, causing bloating, constipation, and reflux; it also has sedating effects that contribute to early fatigue.',
        hormoneImpact:
          'Hormone Impact: When progesterone rises, digestion slows. If she feels full or constipated, this is physiology, not exaggeration.',
        partnerTips: ['Prioritize smaller high-fiber meals', 'Encourage warm fluids and daily movement', 'Plan extra rest windows in first trimester']
      },
      {
        term: 'Human Chorionic Gonadotropin (hCG)',
        stage: 'First Trimester',
        definition:
          'Rapidly rising placental hormone that preserves corpus luteum function so progesterone remains high.',
        deepDive:
          'hCG peaks in early pregnancy and is strongly associated with nausea and vomiting, especially between weeks 6 and 12.',
        hormoneImpact:
          'Hormone Impact: Fast hCG rise often matches peak nausea intensity in early pregnancy.',
        partnerTips: ['Keep bland snacks near bedside', 'Front-load fluids between nausea waves', 'Escalate for persistent vomiting or dehydration signs']
      },
      {
        term: 'Relaxin',
        stage: 'Pregnancy',
        definition:
          'Softens cervix and loosens ligaments to prepare the pelvis for birth.',
        deepDive:
          'Ligament laxity improves birth readiness but can create pelvic instability, low-back discomfort, and greater strain risk during routine movement.',
        hormoneImpact:
          'Hormone Impact: Increased joint mobility can feel like pain or instability, especially at hips and pubic symphysis.',
        partnerTips: ['Assist with stairs and single-leg movements', 'Set up seated dressing routines', 'Use belly support band for walking tolerance']
      },
      {
        term: 'Oxytocin',
        stage: 'Labor/Postpartum',
        definition:
          'Stimulates uterine contractions, supports milk letdown, and strengthens bonding physiology.',
        deepDive:
          'Oxytocin release is sensitive to stress state. Calm, warmth, privacy, and touch can support endogenous oxytocin during labor and feeding.',
        hormoneImpact:
          'Hormone Impact: Fear and overstimulation can dampen oxytocin response and labor rhythm.',
        partnerTips: ['Dim lighting and reduce room interruptions', 'Use low rhythmic voice during contractions', 'Promote skin-to-skin after birth']
      },
      {
        term: 'Prolactin',
        stage: 'Pregnancy/Postpartum',
        definition:
          'Primary milk-production hormone; rises in pregnancy but functionally activates after delivery.',
        deepDive:
          'Prolactin works with postpartum hormone changes and frequent feeding/pumping signals to establish supply in the first days to weeks.',
        hormoneImpact:
          'Hormone Impact: Frequent breast stimulation drives prolactin signaling and supports supply establishment.',
        partnerTips: ['Protect feeding or pumping intervals', 'Set hydration reminders', 'Handle logistics so mother can rest between feeds']
      },
      {
        term: 'Cortisol',
        stage: 'Pregnancy',
        definition:
          'Naturally increases in pregnancy and contributes to fetal developmental signaling.',
        deepDive:
          'When baseline stress is high and support is low, elevated cortisol can increase reactivity, poor sleep, and overwhelm.',
        hormoneImpact:
          'Hormone Impact: Unsupported stress can increase emotional volatility and fatigue load.',
        partnerTips: ['Reduce noise and social pressure', 'Build predictable rest and meal routines', 'Use calm reassurance over rapid problem-solving']
      },
      {
        term: 'Thyroid Hormones',
        stage: 'Pregnancy/Postpartum',
        definition:
          'Increase to match maternal and fetal metabolic demand, especially early in pregnancy.',
        deepDive:
          'Thyroid shifts can affect energy, temperature tolerance, and mood; abnormal trends may mimic normal postpartum fatigue.',
        hormoneImpact:
          'Hormone Impact: Persistent fatigue, anxiety, or cold intolerance may reflect thyroid dysregulation, not just sleep loss.',
        partnerTips: ['Track symptom patterns beyond newborn sleep disruption', 'Support follow-up labs when symptoms persist', 'Avoid dismissing severe fatigue as normal']
      },
      {
        term: 'Postpartum Hormonal Shift',
        stage: 'First 24-48 Hours Postpartum',
        definition:
          'Estrogen and progesterone drop rapidly after delivery, producing abrupt neurochemical transition.',
        deepDive:
          'This sudden withdrawal is a primary driver of tearfulness and mood lability (baby blues). Persistent or worsening symptoms beyond two weeks warrant screening for PPD/PPA.',
        hormoneImpact:
          'Hormone Impact: When estrogen drops postpartum, serotonin tone may dip, so emotional sensitivity is biologically driven.',
        partnerTips: ['Protect one 4-hour sleep block daily', 'Screen mood trajectory through week two', 'Escalate for hopelessness, panic, or intrusive thoughts'],
        redFlag: 'Mood symptoms beyond 14 days or any self-harm thoughts require immediate clinical follow-up.'
      }
    ]
  },
  {
    id: 'anatomy',
    title: 'Anatomy & Physiology Terms',
    terms: [
      {
        term: 'Effacement',
        stage: 'Labor',
        definition: 'Cervical thinning from thick to paper-thin (0% to 100%) before birth.',
        deepDive:
          'Effacement and dilation progress together but not always linearly. A mother can be working hard physiologically before large dilation jumps.',
        partnerTips: ['Reframe progress beyond a single number', 'Coach breathing through each contraction wave', 'Encourage rest between checks']
      },
      {
        term: 'Dilation',
        stage: 'Labor',
        definition: 'Cervical opening from 0 to 10 centimeters.',
        deepDive:
          'Dilation can stall temporarily without indicating failure. Position changes, hydration, and reduced stress can help labor dynamics.',
        partnerTips: ['Offer fluids every hour', 'Support position changes q30-60 minutes', 'Use calm, short affirmations during transition']
      },
      {
        term: 'Fetal Station',
        stage: 'Labor',
        definition: "Measures baby's head descent in pelvis from -3 to +3.",
        deepDive:
          'Descent depends on fetal rotation, pelvic dynamics, and contraction pattern; back labor often reflects less favorable fetal orientation.',
        partnerTips: ['Apply sacral counter-pressure', 'Use hands-and-knees and side-lying positions', 'Coordinate with nurse on movement plan']
      },
      {
        term: 'Lochia',
        stage: 'Postpartum',
        definition: 'Normal postpartum discharge as the uterine lining heals over 4-6 weeks.',
        deepDive:
          'Typical sequence is rubra to serosa to alba. Sudden heavy bleeding, large clots, or foul odor can indicate clinical complications.',
        partnerTips: ['Track pad count and clot size daily', 'Keep bathroom supplies continuously stocked', 'Report abrupt bleeding pattern changes early']
      }
    ]
  },
  {
    id: 'clinical',
    title: 'Clinical Safety Terms',
    terms: [
      {
        term: 'Preeclampsia',
        stage: 'Pregnancy/Postpartum',
        definition: 'Hypertensive disorder that can affect brain, liver, kidneys, and placenta.',
        deepDive:
          'Postpartum preeclampsia can appear after discharge. Early recognition prevents seizure, stroke, and end-organ injury.',
        partnerTips: ['Watch severe headache and visual changes', 'Monitor swelling in face/hands', 'Escalate same day for concerning BP symptoms'],
        redFlag: 'Headache with vision changes or right upper abdominal pain is an emergency pattern.'
      },
      {
        term: 'Gestational Diabetes',
        stage: 'Pregnancy',
        definition: 'Pregnancy-specific glucose intolerance affecting maternal and fetal outcomes.',
        deepDive:
          'Uncontrolled glucose can increase risk of larger birth weight, delivery complications, and neonatal hypoglycemia.',
        partnerTips: ['Support meal structure and glucose checks', 'Attend diabetes education visits', 'Normalize care plan adherence without shame']
      },
      {
        term: 'Postpartum Hemorrhage',
        stage: 'Postpartum',
        definition: 'Excessive bleeding after birth, commonly due to poor uterine contraction.',
        deepDive:
          'Hemorrhage may develop at home after discharge. Early response is time-critical and should not wait for worsening symptoms.',
        partnerTips: ['Use the 1-pad-per-hour threshold', 'Track dizziness, faintness, pallor', 'Call emergency services when bleeding is heavy'],
        redFlag: 'Soaking one heavy pad in an hour is emergency-level blood loss until proven otherwise.'
      },
      {
        term: 'DVT / Pulmonary Embolism',
        stage: 'Pregnancy/Postpartum',
        definition: 'Blood clot risk rises in pregnancy; clots can move from leg to lungs.',
        deepDive:
          'Unilateral leg swelling, warmth, and pain may precede pulmonary embolism, which can present with sudden breathlessness or chest pain.',
        partnerTips: ['Compare both legs when swelling appears', 'Escalate one-sided calf pain promptly', 'Treat sudden shortness of breath as 911-level'],
        redFlag: 'Acute chest pain or gasping in postpartum period is a true emergency.'
      }
    ]
  },
  {
    id: 'emotional',
    title: 'Emotional & Clinical Language',
    terms: [
      {
        term: 'Baby Blues',
        stage: 'First 14 Days Postpartum',
        definition: 'Short-lived tearfulness and emotional lability tied to abrupt hormonal transition.',
        deepDive:
          'Most mothers improve with sleep protection, social buffering, and reassurance. Monitoring trend direction is more useful than judging isolated moments.',
        partnerTips: ['Normalize tears without dismissing distress', 'Protect naps and reduce visitors', 'Track whether symptoms are improving daily']
      },
      {
        term: 'Postpartum Depression / Anxiety',
        stage: 'Postpartum',
        definition: 'Persistent mood or anxiety symptoms that impair sleep, function, bonding, or safety.',
        deepDive:
          'This is a treatable medical condition driven by neurobiology, sleep disruption, and psychosocial load, not a character weakness.',
        partnerTips: ['Ask direct safety questions calmly', 'Coordinate screening with OB or PCP', 'Stay practical: meals, sleep coverage, appointments'],
        redFlag: 'Any suicidal ideation, intrusive harm thoughts, or inability to care for self/baby requires immediate escalation.'
      },
      {
        term: 'Informed Consent',
        stage: 'All Stages',
        definition: 'Legal and ethical right to understand benefits, risks, and alternatives before procedures.',
        deepDive:
          'Shared decision-making lowers trauma risk and improves trust. Clarifying questions are appropriate even in high-pressure moments.',
        partnerTips: ['Use B.R.A.I.N. questions', 'Request brief pause for family discussion', 'Document responses for continuity']
      },
      {
        term: 'Golden Hour',
        stage: 'Immediate Postpartum',
        definition: 'First hour after birth prioritized for skin-to-skin, thermal stability, and early feeding cues.',
        deepDive:
          'When mother and baby are stable, uninterrupted early contact supports bonding physiology and breastfeeding initiation.',
        partnerTips: ['Hold boundary on non-urgent interruptions', 'Support latch setup and comfort', 'Coordinate with staff without conflict']
      }
    ]
  }
];

export const keyTermStructuredContent = {
  Estrogen: {
    definition:
      'Estrogen is a hormone produced by the ovaries early and the placenta later that supports uterine and placental growth.',
    bodyChanges:
      'Levels increase across pregnancy, expanding uterine blood flow and modulating serotonin and dopamine signaling in the brain.',
    clinicalSignificance:
      'Shifts in estrogen can change nausea, migraine, and sleep patterns, so tracking symptoms helps prevent dehydration and missed nutrition.',
    motherImpact:
      'She may experience smell sensitivity, nausea, headaches, and increased emotional sensitivity when estrogen is rapidly changing.'
  },
  Progesterone: {
    definition:
      'Progesterone is a hormone produced primarily by the ovaries and placenta that supports and maintains pregnancy.',
    bodyChanges:
      'Levels rise through pregnancy, stabilizing the uterine lining and relaxing smooth muscle in the uterus, bowel, and blood vessels.',
    clinicalSignificance:
      'It helps prevent early contractions, but slowed gut motility raises constipation and reflux risk that can reduce appetite and hydration.',
    motherImpact:
      'She may feel fatigue, bloating, constipation, reflux, and mood shifts due to progesterone\'s sedating and neurochemical effects.'
  },
  'Human Chorionic Gonadotropin (hCG)': {
    definition:
      'hCG is a hormone made by the placenta that sustains early pregnancy by supporting corpus luteum progesterone production.',
    bodyChanges:
      'hCG rises rapidly in the first trimester, then tapers as placental hormone production becomes more stable later in pregnancy.',
    clinicalSignificance:
      'Rapid hCG rise is strongly associated with nausea and vomiting; severe or persistent vomiting needs clinical assessment for dehydration.',
    motherImpact:
      'She may have intense nausea, food aversions, and low daytime energy during peak hCG weeks.'
  },
  Relaxin: {
    definition:
      'Relaxin is a pregnancy hormone that softens the cervix and loosens ligaments to prepare the pelvis for birth.',
    bodyChanges:
      'As ligament laxity increases, pelvic joints become more mobile and less stable under normal daily movement loads.',
    clinicalSignificance:
      'Greater joint mobility raises risk of pelvic girdle pain, pubic symphysis strain, and lower-back pain that can limit mobility.',
    motherImpact:
      'She may feel hip pain, groin pulling, or instability when walking, climbing stairs, or standing on one leg.'
  },
  Oxytocin: {
    definition:
      'Oxytocin is a hormone that drives uterine contractions in labor and supports milk letdown and bonding after birth.',
    bodyChanges:
      'Release increases with calm touch, safety, and nipple stimulation, but can be inhibited by stress and high adrenaline states.',
    clinicalSignificance:
      'Oxytocin efficiency influences contraction quality, labor progression, and postpartum feeding dynamics.',
    motherImpact:
      'She may labor more effectively and feel calmer when the environment is quiet, warm, and emotionally safe.'
  },
  Prolactin: {
    definition:
      'Prolactin is the primary hormone that regulates breast milk production.',
    bodyChanges:
      'Levels rise in pregnancy and become functionally dominant after delivery when estrogen and progesterone drop.',
    clinicalSignificance:
      'Frequent feeding or pumping stimulates prolactin signaling, which is critical for establishing milk supply in early postpartum.',
    motherImpact:
      'She may feel breast fullness, engorgement pressure, and fatigue during the transition to mature milk production.'
  },
  Cortisol: {
    definition:
      'Cortisol is a stress-response hormone that naturally rises during pregnancy to support maternal and fetal metabolic adaptation.',
    bodyChanges:
      'Baseline cortisol increases as pregnancy progresses, and acute psychosocial stress can amplify that physiologic rise.',
    clinicalSignificance:
      'Persistent high stress load worsens sleep quality and emotional regulation, which can reduce coping capacity during pregnancy and postpartum.',
    motherImpact:
      'She may feel more overwhelmed, reactive, and exhausted when support is low or environmental stress is high.'
  },
  'Thyroid Hormones': {
    definition:
      'Thyroid hormones regulate metabolism, temperature control, and energy use for both mother and fetal development.',
    bodyChanges:
      'Pregnancy increases thyroid demand, and postpartum shifts can temporarily dysregulate thyroid signaling in some mothers.',
    clinicalSignificance:
      'Undetected thyroid dysfunction can mimic anxiety, depression, or severe fatigue, so persistent symptoms warrant laboratory follow-up.',
    motherImpact:
      'She may experience temperature sensitivity, fatigue, palpitations, or mood instability that feels disproportionate to sleep loss.'
  },
  'Postpartum Hormonal Shift': {
    definition:
      'Postpartum hormonal shift is the rapid drop in estrogen and progesterone after delivery.',
    bodyChanges:
      'Within 24 to 48 hours postpartum, abrupt endocrine withdrawal changes neurotransmitter tone and sleep architecture.',
    clinicalSignificance:
      'This transition drives baby blues in many mothers; symptoms persisting beyond two weeks require screening for postpartum mood disorders.',
    motherImpact:
      'She may experience tearfulness, mood swings, anxiety, and emotional fragility even when physically recovering well.'
  },
  Effacement: {
    definition:
      'Effacement is the thinning and shortening of the cervix from thick to paper-thin as labor progresses.',
    bodyChanges:
      'Cervical tissue remodels under contraction pressure and hormonal signaling so the baby can descend through the birth canal.',
    clinicalSignificance:
      'Incomplete effacement before pushing increases risk of cervical swelling and slower labor progress.',
    motherImpact:
      'She may feel intense pressure and fatigue while progress appears numerically slow, which can be emotionally discouraging.'
  },
  Dilation: {
    definition:
      'Dilation is the opening of the cervix from 0 to 10 centimeters to allow birth.',
    bodyChanges:
      'Contractions, fetal pressure, and cervical softening gradually widen the cervical opening in active labor.',
    clinicalSignificance:
      'Dilation trends guide timing of interventions and pushing, but short plateaus can still be physiologically normal.',
    motherImpact:
      'She may cycle between confidence and frustration as labor intensity rises before large number changes occur.'
  },
  'Fetal Station': {
    definition:
      'Fetal station describes how far the baby\'s head has descended in the pelvis relative to the ischial spines.',
    bodyChanges:
      'Descent depends on contraction strength, maternal positioning, and fetal rotation through the pelvic diameters.',
    clinicalSignificance:
      'Station trends help identify labor progress or malposition patterns such as persistent back labor.',
    motherImpact:
      'She may experience stronger rectal pressure, back pain, or urge-to-push sensations as station advances.'
  },
  Lochia: {
    definition:
      'Lochia is normal postpartum vaginal discharge from uterine healing and shedding of placental-site tissue.',
    bodyChanges:
      'Discharge typically changes from red (rubra) to pink-brown (serosa) to yellow-white (alba) over several weeks.',
    clinicalSignificance:
      'Volume, clot size, odor, and timing help identify hemorrhage or infection early during home recovery.',
    motherImpact:
      'She may feel physically drained, uncomfortable, and emotionally worried when bleeding patterns seem unpredictable.'
  },
  Preeclampsia: {
    definition:
      'Preeclampsia is a hypertensive disorder of pregnancy or postpartum that can affect multiple organs.',
    bodyChanges:
      'Abnormal vascular and inflammatory signaling can elevate blood pressure and impair brain, liver, kidney, and placental perfusion.',
    clinicalSignificance:
      'Untreated severe disease can progress to seizure, stroke, or organ injury, requiring urgent escalation.',
    motherImpact:
      'She may report severe headache, visual changes, upper abdominal pain, swelling, and significant anxiety about worsening symptoms.'
  },
  'Gestational Diabetes': {
    definition:
      'Gestational diabetes is glucose intolerance first recognized during pregnancy.',
    bodyChanges:
      'Placental hormones increase insulin resistance, making blood sugar harder to regulate without targeted nutrition and monitoring.',
    clinicalSignificance:
      'Poor glucose control raises risk of larger birth weight, operative delivery, and neonatal blood sugar instability.',
    motherImpact:
      'She may feel worried, fatigued, and restricted by frequent testing, meal planning, and appointment demands.'
  },
  'Postpartum Hemorrhage': {
    definition:
      'Postpartum hemorrhage is excessive bleeding after birth, often caused by inadequate uterine contraction.',
    bodyChanges:
      'If the uterus does not contract firmly, placental-site vessels continue bleeding and blood loss can escalate quickly.',
    clinicalSignificance:
      'Early recognition using pad-count thresholds is critical because delayed treatment increases shock and transfusion risk.',
    motherImpact:
      'She may feel sudden weakness, dizziness, fear, and exhaustion during rapid blood loss.'
  },
  'DVT / Pulmonary Embolism': {
    definition:
      'DVT is a blood clot in a deep vein, and pulmonary embolism occurs when a clot travels to the lungs.',
    bodyChanges:
      'Pregnancy and postpartum physiology increase clotting tendency, and reduced mobility can further raise clot risk.',
    clinicalSignificance:
      'One-sided leg swelling or sudden chest symptoms require urgent evaluation because pulmonary embolism can be fatal.',
    motherImpact:
      'She may feel unilateral leg pain, breathlessness, chest discomfort, and high fear if symptoms emerge suddenly.'
  },
  'Baby Blues': {
    definition:
      'Baby blues are short-term emotional changes in the first two postpartum weeks linked to hormonal withdrawal and sleep disruption.',
    bodyChanges:
      'Rapid endocrine changes and fragmented sleep alter stress regulation and emotional processing during early recovery.',
    clinicalSignificance:
      'Symptoms should improve over days; worsening or persistent symptoms signal need for postpartum depression or anxiety screening.',
    motherImpact:
      'She may cry easily, feel emotionally fragile, and become overwhelmed by routine caregiving demands.'
  },
  'Postpartum Depression / Anxiety': {
    definition:
      'Postpartum depression or anxiety is a clinical mood disorder affecting function, bonding, and safety after birth.',
    bodyChanges:
      'Neurochemical shifts, sleep deprivation, and psychosocial stress can dysregulate mood circuits beyond expected postpartum adjustment.',
    clinicalSignificance:
      'Early identification and treatment reduce risk of maternal harm and improve infant bonding and long-term family health outcomes.',
    motherImpact:
      'She may feel persistent sadness, panic, hopelessness, guilt, or fear that does not improve with rest.'
  },
  'Informed Consent': {
    definition:
      'Informed consent is the patient\'s right to understand benefits, risks, and alternatives before any medical intervention.',
    bodyChanges:
      'This is a decision-making process, not a physiologic change, and it should occur before procedures whenever possible.',
    clinicalSignificance:
      'Clear consent discussions improve safety, reduce trauma perception, and align treatment with patient goals and values.',
    motherImpact:
      'She often feels safer, more respected, and less overwhelmed when decisions are explained clearly and collaboratively.'
  },
  'Golden Hour': {
    definition:
      'The golden hour is the first hour after birth focused on uninterrupted skin-to-skin contact when medically safe.',
    bodyChanges:
      'Early contact supports thermoregulation, cardiorespiratory stabilization, oxytocin release, and breastfeeding cue activation.',
    clinicalSignificance:
      'Protecting this window improves latch success, bonding physiology, and newborn transition outcomes.',
    motherImpact:
      'She may feel calmer, more connected, and emotionally reassured with immediate uninterrupted contact.'
  }
};
