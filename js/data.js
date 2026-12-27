/* =====================================================================
   CREA HOSPITAL — STRUCTURED DEMONSTRATION DATA
   IMPORTANT: Fictional hospital website demo. All doctors, credentials,
   statistics, schedules, and patient records below are synthetic demo data.
   ===================================================================== */

window.CREA_HOSP_DATA = {
  hospital: {
    name: "Crea Hospital",
    tagline: "Advanced Healthcare. Compassionate Care. Better Lives.",
    emergencyPhone: "1800-000-0108 (Demo Helpline)",
    appointmentPhone: "+91 20 0000 4500 (Demo)",
    email: "care@creahospital-demo.example",
    address: "100 Health Avenue, Medicity District, Demo City 411001",
    hours: "OPD: Mon – Sat, 8:30 AM – 8:00 PM | Demo Emergency Desk: 24×7"
  },

  demoStats: [
    { value: "350+", label: "Beds (Demo Data)" },
    { value: "14", label: "Speciality Departments" },
    { value: "85+", label: "Demo Specialists" },
    { value: "24×7", label: "Simulated Care Desk" }
  ],

  departments: [
    {
      id: "cardiology",
      name: "Cardiology",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/></svg>",
      short: "Comprehensive preventive, diagnostic, and interventional heart care (Demo).",
      img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
      intro: "The Department of Cardiology at Crea Hospital (Demo) is designed to showcase integrated cardiac evaluation, non-invasive diagnostics, and heart-health management in a patient-first setting.",
      services: ["Preventive Heart Screening & Risk Assessment", "ECG, 2D Echocardiography & Stress Testing", "Hypertension & Lipid Management Clinics", "Arrhythmia & Heart Failure Follow-up", "Cardiac Rehabilitation Guidance"],
      facilities: ["Digital Cath Lab Suite (Demo Spec)", "12-Lead ECG & Holter Monitoring", "Dedicated Cardiac Care Unit (CCU)", "Non-Invasive Echo & Doppler Lab"],
      consultation: "Mon – Sat: 9:00 AM – 6:00 PM | OPD Block A, 2nd Floor",
      faqs: [
        { q: "What should I bring to a first Cardiology consultation?", a: "Please carry prior ECGs, blood lipid reports, current medication lists, and any discharge summaries." },
        { q: "Are preventive cardiac checkup packages available?", a: "Yes, see our Health Checkup Packages page for sample preventive cardiac screening bundles." }
      ]
    },
    {
      id: "neurology",
      name: "Neurology",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z\"/><path d=\"M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z\"/></svg>",
      short: "Evaluation and management for brain, spine, and nerve disorders (Demo).",
      img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=900&q=80",
      intro: "Crea Hospital's Neurology Department (Demo) demonstrates multidisciplinary care for headaches, stroke follow-up, epilepsy, movement disorders, and neuro-rehabilitation.",
      services: ["Headache & Migraine Care Clinic", "Stroke Evaluation & Recovery Pathways", "Epilepsy & Seizure Monitoring", "Peripheral Neuropathy Assessment", "Memory & Cognitive Health Screening"],
      facilities: ["Digital EEG & EMG Diagnostics", "3T MRI & CT Neuro-Imaging Access", "Neuro-Rehabilitation Physiotherapy Unit"],
      consultation: "Mon – Sat: 10:00 AM – 5:30 PM | OPD Block B, 3rd Floor",
      faqs: [
        { q: "Do I need an MRI before seeing a neurologist?", a: "Not necessarily. A specialist evaluates symptoms first and recommends imaging only if clinically indicated." },
        { q: "Is physiotherapy coordinated with neurology care?", a: "Yes, our rehabilitation therapists coordinate closely with neurology consultations." }
      ]
    },
    {
      id: "orthopaedics",
      name: "Orthopaedics",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z\"/></svg>",
      short: "Bone, joint, sports injury, and mobility restoration care (Demo).",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
      intro: "The Orthopaedics Department (Demo) focuses on musculoskeletal health, joint preservation, fracture care, sports injury rehabilitation, and posture ergonomics.",
      services: ["Joint Pain & Arthritis Management", "Sports Injury Evaluation & Rehab", "Fracture & Trauma Care Pathways", "Spine Posture & Back Pain Clinic", "Post-Operative Mobility Physiotherapy"],
      facilities: ["Modular Orthopaedic OT Suite (Demo)", "Digital X-Ray & DEXA Bone Density Scan", "Sports Physiotherapy & Gait Gym"],
      consultation: "Mon – Sat: 9:30 AM – 6:30 PM | OPD Block A, 1st Floor",
      faqs: [
        { q: "Does every knee pain require surgery?", a: "No. Most musculoskeletal conditions are managed initially with physiotherapy, lifestyle adjustments, and conservative care." },
        { q: "Can I book physiotherapy alongside an orthopaedic visit?", a: "Yes, our care coordinators schedule combined rehabilitation plans." }
      ]
    },
    {
      id: "paediatrics",
      name: "Paediatrics",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 1 0-16 0\"/></svg>",
      short: "Compassionate infant, child, and adolescent healthcare (Demo).",
      img: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80",
      intro: "Our Paediatrics Wing (Demo) creates a calm, child-friendly space for routine growth tracking, immunizations, newborn guidance, and acute childhood illness care.",
      services: ["Well-Baby & Growth Milestone Clinics", "Childhood Immunization Scheduling", "Paediatric Nutrition & Allergy Guidance", "Adolescent Health & Wellness", "Acute Fever & Respiratory Care"],
      facilities: ["Child-Friendly OPD & Play Waiting Area", "Neonatal Care Nursery (Demo)", "Paediatric Observation Ward"],
      consultation: "Mon – Sat: 9:00 AM – 7:00 PM | Maternal & Child Wing, Ground Floor",
      faqs: [
        { q: "Is there a separate waiting zone for healthy vaccine visits?", a: "Yes, our demo layout separates routine immunization zones from acute illness rooms." },
        { q: "Up to what age do paediatricians see patients?", a: "Paediatric services cover newborns through adolescents up to 18 years." }
      ]
    },
    {
      id: "gynaecology",
      name: "Gynaecology",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5\"/></svg>",
      short: "Comprehensive women's health, maternity, and preventive care (Demo).",
      img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
      intro: "The Department of Obstetrics & Gynaecology (Demo) supports women across every stage of life with respectful, private, and evidence-informed clinical services.",
      services: ["Antenatal & Postnatal Maternity Guidance", "PCOS & Hormonal Wellness Clinic", "Preventive Cervical & Breast Health Screening", "Menopause Care & Bone Health", "Minimally Invasive Gynaecologic Consultation"],
      facilities: ["Private Labour & Delivery Suites (Demo)", "High-Resolution 4D Ultrasound Access", "Women's Wellness Consultation Wing"],
      consultation: "Mon – Sat: 9:30 AM – 6:00 PM | Maternal & Child Wing, 1st Floor",
      faqs: [
        { q: "Are female specialists available for all appointments?", a: "Yes, patients may choose their preferred specialist directly in the appointment booking system." },
        { q: "Do you offer prenatal education workshops?", a: "Yes, sample antenatal nutrition and parenting classes are featured in our patient information section." }
      ]
    },
    {
      id: "dermatology",
      name: "Dermatology",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z\"/></svg>",
      short: "Clinical skin, hair, nail, and allergy dermatology services (Demo).",
      img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
      intro: "Our Dermatology Department (Demo) addresses acute and chronic skin conditions, paediatric dermatology, allergy patch testing, and scalp health with clinical precision.",
      services: ["Acne, Eczema & Psoriasis Management", "Skin Allergy & Patch Testing", "Hair & Scalp Disorder Evaluation", "Paediatric Skin Care", "Preventive Mole & Skin Checks"],
      facilities: ["Digital Dermatoscopy Station", "Phototherapy Unit (Demo)", "Minor Clinical Procedure Room"],
      consultation: "Mon – Sat: 10:00 AM – 6:00 PM | OPD Block C, 2nd Floor",
      faqs: [
        { q: "Should I avoid applying creams before my dermatology visit?", a: "It helps to keep the affected area clean and bring photos or labels of products you currently use." }
      ]
    },
    {
      id: "oncology",
      name: "Oncology",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2 3.22Z\"/><path d=\"m12 18 2.57-3.5\"/><path d=\"M6.243 9.016a7 7 0 0 1 11.507-.009\"/><path d=\"M9.35 14.53 12 11.22\"/><path d=\"M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z\"/></svg>",
      short: "Multidisciplinary cancer screening, navigation, and supportive care (Demo).",
      img: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=80",
      intro: "Crea Hospital's Oncology Unit (Demo) showcases coordinated tumour-board reviews, early screening programs, day-care infusion comfort, and psycho-oncology support.",
      services: ["Early Cancer Screening & Risk Counselling", "Medical Oncology Consultation", "Day-Care Infusion Suite (Demo)", "Palliative & Pain Management Support", "Nutritional & Emotional Care Navigation"],
      facilities: ["Dedicated Oncology Day-Care Lounge", "Diagnostic Pathology & Imaging Integration", "Family Counselling Rooms"],
      consultation: "Mon – Sat: 9:30 AM – 5:00 PM | Specialty Block, 4th Floor",
      faqs: [
        { q: "Can family members join an oncology consultation?", a: "Yes, we encourage a family member or caregiver to accompany patients for collaborative care planning." }
      ]
    },
    {
      id: "general-medicine",
      name: "General Medicine",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3\"/><path d=\"M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4\"/><circle cx=\"20\" cy=\"10\" r=\"2\"/></svg>",
      short: "Primary adult care, chronic disease management, and preventive health (Demo).",
      img: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=900&q=80",
      intro: "Internal & General Medicine (Demo) serves as the cornerstone of adult care—managing diabetes, thyroid conditions, fevers, infections, and comprehensive preventive checkups.",
      services: ["Diabetes & Metabolic Care", "Hypertension & Thyroid Management", "Infectious Disease & Fever Evaluation", "Preventive Executive Health Reviews", "Geriatric Multi-Condition Coordination"],
      facilities: ["Rapid Point-of-Care Diagnostics", "Connected Clinical Laboratory", "Dedicated Chronic Care Follow-up Desk"],
      consultation: "Mon – Sat: 8:30 AM – 7:30 PM | OPD Block A, Ground Floor",
      faqs: [
        { q: "Should I consult General Medicine if I am unsure which specialist to see?", a: "Yes! Internal medicine physicians provide thorough initial evaluations and coordinate referrals if needed." }
      ]
    },
    {
      id: "ent",
      name: "ENT",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0\"/><path d=\"M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4\"/></svg>",
      short: "Ear, nose, throat, sinus, hearing, and voice care (Demo).",
      img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80",
      intro: "Our ENT (Otorhinolaryngology) Department (Demo) offers comprehensive diagnostics for sinusitis, hearing evaluations, balance disorders, tonsillitis, and voice care.",
      services: ["Sinus & Nasal Allergy Evaluation", "Audiometry & Hearing Assessment", "Vertigo & Balance Clinic", "Paediatric ENT & Tonsil Care", "Voice & Throat Endoscopy"],
      facilities: ["Soundproof Audiology Booth", "Video Nasal Endoscopy Suite", "ENT Micro-Procedure Station"],
      consultation: "Mon – Sat: 10:00 AM – 6:00 PM | OPD Block B, 1st Floor",
      faqs: [
        { q: "Are hearing tests available on the same day?", a: "Yes, routine audiometry assessments can typically be coordinated on the same day in our demo workflow." }
      ]
    },
    {
      id: "gastroenterology",
      name: "Gastroenterology",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4v8\"/><path d=\"M12 12c-2-2-6-3-8 1s-1 7 2 7 5-2 6-8Z\"/><path d=\"M12 12c2-2 6-3 8 1s1 7-2 7-5-2-6-8Z\"/></svg>",
      short: "Digestive, liver, pancreatic, and endoscopic healthcare (Demo).",
      img: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=900&q=80",
      intro: "The Gastroenterology Department (Demo) addresses acid reflux, IBS, liver wellness, nutritional malabsorption, and diagnostic endoscopy in a comfortable clinical setting.",
      services: ["Acid Reflux, Gastritis & Ulcer Care", "Liver Health & Fatty Liver Clinic", "IBS & Gut Microbiome Guidance", "Diagnostic Endoscopy & Colonoscopy (Demo)", "Clinical Dietetics & GI Nutrition"],
      facilities: ["Modern Endoscopy Suite (Demo)", "Ultrasound & FibroScan Access", "Day-Care Recovery Bay"],
      consultation: "Mon – Sat: 9:30 AM – 5:30 PM | OPD Block C, 1st Floor",
      faqs: [
        { q: "Do I need to fast before a first GI consultation?", a: "Fasting is not required for a standard consultation, though it may be advised if an ultrasound or blood panel is planned." }
      ]
    },
    {
      id: "urology",
      name: "Urology",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 18h8\"/><path d=\"M3 22h18\"/><path d=\"M14 22a7 7 0 1 0 0-14h-1\"/><path d=\"M9 14h2\"/><path d=\"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z\"/><path d=\"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3\"/></svg>",
      short: "Urinary tract, kidney stone, and men's urologic health (Demo).",
      img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80",
      intro: "Our Urology Department (Demo) provides confidential, modern evaluation for kidney stones, urinary tract health, prostate wellness, and minimally invasive urologic care.",
      services: ["Kidney Stone Evaluation & Prevention", "Prostate Health Screening", "Urinary Tract Infection Management", "Bladder Health & Urodynamics", "Minimally Invasive Urologic Consults"],
      facilities: ["Uroflowmetry & Ultrasound Suite", "Minimally Invasive OT Access (Demo)", "Private Consultation Cabins"],
      consultation: "Mon – Sat: 10:00 AM – 5:30 PM | OPD Block B, 2nd Floor",
      faqs: [
        { q: "What tests are commonly done for kidney stones?", a: "Typically an ultrasound or low-dose CT scan along with urine and kidney function labs." }
      ]
    },
    {
      id: "nephrology",
      name: "Nephrology",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z\"/></svg>",
      short: "Kidney wellness, hypertension, and renal care management (Demo).",
      img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80",
      intro: "The Nephrology Department (Demo) specializes in early detection of kidney disease, diabetic kidney protection, electrolyte balance, and structured renal nutrition support.",
      services: ["Chronic Kidney Disease (CKD) Monitoring", "Diabetic & Hypertensive Kidney Care", "Dialysis Care Unit (Demo)", "Electrolyte & Fluid Balance Management", "Renal Diet Counselling"],
      facilities: ["12-Station Demo Dialysis Bay", "Dedicated Water Purification Loop", "24/7 Renal Lab Diagnostics"],
      consultation: "Mon – Sat: 9:30 AM – 5:00 PM | Specialty Block, 2nd Floor",
      faqs: [
        { q: "Who should get periodic kidney screening?", a: "Individuals with diabetes, high blood pressure, or a family history of kidney conditions benefit from routine renal checks." }
      ]
    },
    {
      id: "pulmonology",
      name: "Pulmonology",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2\"/><path d=\"M9.6 4.6A2 2 0 1 1 11 8H2\"/><path d=\"M12.6 19.4A2 2 0 1 0 14 16H2\"/></svg>",
      short: "Respiratory, asthma, allergy, and sleep wellness care (Demo).",
      img: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80",
      intro: "Our Pulmonology & Respiratory Medicine Department (Demo) focuses on asthma control, COPD care, allergy evaluation, post-infection lung recovery, and sleep medicine.",
      services: ["Asthma & Inhaler Technique Clinic", "COPD & Chronic Cough Management", "Pulmonary Function Testing (PFT)", "Sleep Apnoea & Snoring Evaluation", "Respiratory Physiotherapy"],
      facilities: ["Computerized Spirometry & PFT Lab", "Sleep Study Room (Demo)", "Bronchoscopy Procedure Access"],
      consultation: "Mon – Sat: 10:00 AM – 6:00 PM | OPD Block C, 3rd Floor",
      faqs: [
        { q: "How long does a Pulmonary Function Test take?", a: "A standard spirometry test is painless and usually takes 15–20 minutes." }
      ]
    },
    {
      id: "emergency-medicine",
      name: "Emergency Medicine",
      icon: "<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 10H6\"/><path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"/><path d=\"M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14\"/><path d=\"M8 8v4\"/><path d=\"M9 18h6\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/></svg>",
      short: "Simulated 24×7 triage, trauma readiness, and acute care showcase (Demo).",
      img: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=900&q=80",
      intro: "IMPORTANT DEMO NOTICE: Crea Hospital is a fictional demonstration website and does not provide real emergency medical services. In a real medical emergency, please call your local emergency number (e.g., 108 / 112 in India) immediately.",
      services: ["Rapid Triage & Stabilization Showcase (Demo)", "Cardiac & Stroke Fast-Track Protocol (Demo)", "Trauma & Fracture First-Response Layout", "24×7 On-Site Diagnostic & Pharmacy Access", "GPS-Enabled Ambulance Coordination (Demo)"],
      facilities: ["Resuscitation & Triage Bays (Demo)", "Direct Lift Access to ICU & OTs", "Dedicated Ambulance Entry Ramp"],
      consultation: "Simulated 24×7 Demo Desk | Ground Floor, Emergency Gate",
      faqs: [
        { q: "Is this a real emergency helpline?", a: "No. Crea Hospital is a fictional demo project. For real medical emergencies, dial 108 or 112 immediately." }
      ]
    }
  ],

  doctors: [
    {
      id: "dr-arvind-mehta",
      name: "Dr. Arvind Mehta (Demo)",
      qualification: "Demo Credentials: MD, DM (Cardiology)",
      specialization: "Interventional & Preventive Cardiology",
      departmentId: "cardiology",
      department: "Cardiology",
      experience: "16 Years (Demo)",
      languages: "English, Hindi, Marathi",
      schedule: "Mon – Sat • 10:00 AM – 2:00 PM",
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile representing a senior cardiologist focused on preventive heart health, echocardiography, and patient-centered cardiac rehabilitation."
    },
    {
      id: "dr-nandini-rao",
      name: "Dr. Nandini Rao (Demo)",
      qualification: "Demo Credentials: MD, DM (Neurology)",
      specialization: "Clinical Neurology & Stroke Recovery",
      departmentId: "neurology",
      department: "Neurology",
      experience: "13 Years (Demo)",
      languages: "English, Hindi, Kannada",
      schedule: "Mon – Fri • 11:00 AM – 4:00 PM",
      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile highlighting compassionate neurological evaluation for migraines, epilepsy management, and multidisciplinary neuro-rehabilitation."
    },
    {
      id: "dr-rajesh-kulkarni",
      name: "Dr. Rajesh Kulkarni (Demo)",
      qualification: "Demo Credentials: MS (Orthopaedics)",
      specialization: "Joint Care & Sports Orthopaedics",
      departmentId: "orthopaedics",
      department: "Orthopaedics",
      experience: "15 Years (Demo)",
      languages: "English, Marathi, Hindi",
      schedule: "Mon – Sat • 9:30 AM – 1:30 PM",
      img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile representing an orthopaedic specialist dedicated to conservative joint preservation, sports recovery, and mobility care."
    },
    {
      id: "dr-sneha-patil",
      name: "Dr. Sneha Patil (Demo)",
      qualification: "Demo Credentials: MD (Paediatrics)",
      specialization: "General Paediatrics & Child Wellness",
      departmentId: "paediatrics",
      department: "Paediatrics",
      experience: "11 Years (Demo)",
      languages: "English, Marathi, Hindi",
      schedule: "Mon – Sat • 9:00 AM – 1:00 PM",
      img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile showcasing warm paediatric care, immunization counselling, and developmental milestone tracking for infants and children."
    },
    {
      id: "dr-kavita-deshmukh",
      name: "Dr. Kavita Deshmukh (Demo)",
      qualification: "Demo Credentials: MS (OB-GYN)",
      specialization: "Obstetrics & Women's Wellness",
      departmentId: "gynaecology",
      department: "Gynaecology",
      experience: "14 Years (Demo)",
      languages: "English, Hindi, Marathi",
      schedule: "Mon – Sat • 10:30 AM – 3:00 PM",
      img: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile representing a women's health specialist offering respectful maternity, hormonal wellness, and preventive screening care."
    },
    {
      id: "dr-rohan-verma",
      name: "Dr. Rohan Verma (Demo)",
      qualification: "Demo Credentials: MD (Dermatology)",
      specialization: "Clinical & Allergy Dermatology",
      departmentId: "dermatology",
      department: "Dermatology",
      experience: "9 Years (Demo)",
      languages: "English, Hindi",
      schedule: "Tue – Sat • 11:00 AM – 5:00 PM",
      img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile focusing on evidence-based clinical dermatology, paediatric skin conditions, and allergy diagnostics."
    },
    {
      id: "dr-meera-iyer",
      name: "Dr. Meera Iyer (Demo)",
      qualification: "Demo Credentials: MD, DM (Oncology)",
      specialization: "Medical Oncology & Preventive Screening",
      departmentId: "oncology",
      department: "Oncology",
      experience: "14 Years (Demo)",
      languages: "English, Tamil, Hindi",
      schedule: "Mon – Fri • 10:00 AM – 3:30 PM",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile representing a compassionate medical oncologist focused on early detection, patient education, and holistic care coordination."
    },
    {
      id: "dr-vikram-shah",
      name: "Dr. Vikram Shah (Demo)",
      qualification: "Demo Credentials: MD (Internal Medicine)",
      specialization: "Internal Medicine & Diabetology",
      departmentId: "general-medicine",
      department: "General Medicine",
      experience: "18 Years (Demo)",
      languages: "English, Gujarati, Hindi",
      schedule: "Mon – Sat • 9:00 AM – 1:00 PM & 4:00 PM – 7:00 PM",
      img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile representing a senior physician managing chronic lifestyle conditions, preventive adult checkups, and internal medicine."
    },
    {
      id: "dr-anjali-nair",
      name: "Dr. Anjali Nair (Demo)",
      qualification: "Demo Credentials: MS (ENT)",
      specialization: "Sinus, Hearing & Voice Care",
      departmentId: "ent",
      department: "ENT",
      experience: "10 Years (Demo)",
      languages: "English, Malayalam, Hindi",
      schedule: "Mon – Sat • 10:00 AM – 2:30 PM",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile showcasing comprehensive ear, nose, and throat evaluation with modern audiology and endoscopic support."
    },
    {
      id: "dr-siddharth-joshi",
      name: "Dr. Siddharth Joshi (Demo)",
      qualification: "Demo Credentials: MD, DM (Gastroenterology)",
      specialization: "Digestive & Liver Care",
      departmentId: "gastroenterology",
      department: "Gastroenterology",
      experience: "12 Years (Demo)",
      languages: "English, Marathi, Hindi",
      schedule: "Mon – Fri • 10:30 AM – 4:00 PM",
      img: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile representing a gastroenterologist specializing in liver wellness, gut health, and diagnostic endoscopy."
    },
    {
      id: "dr-prakash-menon",
      name: "Dr. Prakash Menon (Demo)",
      qualification: "Demo Credentials: MS, MCh (Urology)",
      specialization: "Urology & Kidney Stone Care",
      departmentId: "urology",
      department: "Urology",
      experience: "13 Years (Demo)",
      languages: "English, Hindi, Malayalam",
      schedule: "Mon – Sat • 11:00 AM – 3:30 PM",
      img: "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile focused on stone prevention, prostate wellness, and patient-friendly urological consultations."
    },
    {
      id: "dr-farah-khan",
      name: "Dr. Farah Khan (Demo)",
      qualification: "Demo Credentials: MD, DM (Nephrology)",
      specialization: "Renal Medicine & Hypertension",
      departmentId: "nephrology",
      department: "Nephrology",
      experience: "11 Years (Demo)",
      languages: "English, Hindi, Urdu",
      schedule: "Mon – Fri • 9:30 AM – 3:00 PM",
      img: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile dedicated to kidney health preservation, diabetic renal care, and collaborative dietetics."
    },
    {
      id: "dr-deepak-sharma",
      name: "Dr. Deepak Sharma (Demo)",
      qualification: "Demo Credentials: MD (Pulmonary Medicine)",
      specialization: "Respiratory & Sleep Medicine",
      departmentId: "pulmonology",
      department: "Pulmonology",
      experience: "12 Years (Demo)",
      languages: "English, Hindi",
      schedule: "Mon – Sat • 10:00 AM – 4:30 PM",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile representing a pulmonologist specializing in asthma control, lung function diagnostics, and sleep health."
    },
    {
      id: "dr-sameer-bose",
      name: "Dr. Sameer Bose (Demo)",
      qualification: "Demo Credentials: MD (Emergency Medicine)",
      specialization: "Acute Triage & Critical Response",
      departmentId: "emergency-medicine",
      department: "Emergency Medicine",
      experience: "10 Years (Demo)",
      languages: "English, Bengali, Hindi",
      schedule: "Rotational Shift (Demo)",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
      bio: "Fictional demonstration profile representing emergency triage leadership for the Crea Hospital demo showcase."
    }
  ],

  facilities: [
    { name: "Intensive Care Unit (ICU)", tag: "Critical Care", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80", desc: "Multi-parameter bedside monitoring, central nursing telemetry, and strict infection-control zoning (Demo showcase)." },
    { name: "Emergency Department", tag: "24×7 Demo Desk", img: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=800&q=80", desc: "Dedicated triage bays, rapid stabilization layout, and direct elevator access to imaging and OTs (Fictional demo)." },
    { name: "Modular Operation Theatres", tag: "Surgical Suite", img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80", desc: "HEPA-filtered laminar airflow surgical suites designed for minimally invasive and multi-speciality procedures (Demo)." },
    { name: "Diagnostic Imaging Centre", tag: "Radiology", img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80", desc: "Digital X-Ray, Ultrasound, CT, and MRI imaging suites integrated with digital report delivery (Demo)." },
    { name: "24×7 In-House Pharmacy", tag: "Medications", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80", desc: "Temperature-controlled hospital pharmacy staffed by licensed pharmacists for outpatient and inpatient prescriptions (Demo)." },
    { name: "Ambulance Services", tag: "Transport Demo", img: "https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=800&q=80", desc: "GPS-tracked Basic & Advanced Life Support ambulance fleet layout (Simulated showcase — not an active dispatch service)." },
    { name: "Patient Rooms & Suites", tag: "Healing Comfort", img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80", desc: "Sunlit private, twin-sharing, and deluxe recovery suites with attendant seating, nurse-call systems, and hygienic design." },
    { name: "Specialized Intensive Care (NICU / CCU)", tag: "Dedicated Units", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80", desc: "Separate Cardiac Care (CCU), Neonatal (NICU), and Surgical Intensive Care units for specialized monitoring (Demo)." },
    { name: "Automated Clinical Laboratory", tag: "Pathology", img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80", desc: "Barcode-tracked hematology, biochemistry, and microbiology analyzers enabling fast digital reporting (Demo)." },
    { name: "Hygienic Dietetic Cafeteria", tag: "Nutrition", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80", desc: "Clean, sunlit visitor cafeteria and dietitian-planned patient meal kitchen serving balanced, nutritious meals." }
  ],

  packages: [
    { name: "Essential Wellness Checkup", price: "₹ 1,999 (Sample)", ideal: "Adults 20–40 yrs", tests: ["Complete Blood Count (CBC)", "Fasting Blood Sugar & HbA1c", "Lipid Profile", "Liver & Kidney Function Screen", "Physician Consultation"] },
    { name: "Comprehensive Cardiac Care", price: "₹ 4,499 (Sample)", ideal: "Adults 35+ yrs", tests: ["ECG & 2D Echocardiography", "TMT / Stress Test Evaluation", "Lipid Profile & hs-CRP", "Thyroid & Diabetes Panel", "Cardiologist Review"] },
    { name: "Women's Preventive Wellness", price: "₹ 3,499 (Sample)", ideal: "Women 25+ yrs", tests: ["CBC, Iron, Vitamin D & B12", "Thyroid Profile (T3, T4, TSH)", "Pelvic Ultrasound & Preventive Screen", "Bone Density Consultation", "Gynaecologist Consultation"] },
    { name: "Senior Citizen Holistic Panel", price: "₹ 4,999 (Sample)", ideal: "Adults 60+ yrs", tests: ["Comprehensive Metabolic & Renal Panel", "ECG & Chest X-Ray", "Vitamin D, B12 & Calcium", "Vision & Hearing Screen", "Internal Medicine Review"] }
  ],

  articles: [
    { date: "28 Nov 2026", cat: "Heart Health", title: "5 Everyday Habits That Support Long-Term Cardiovascular Wellness", img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80", excerpt: "Simple, sustainable routines—from brisk walking and balanced fiber intake to sleep hygiene—make a measurable difference." },
    { date: "19 Nov 2026", cat: "Preventive Care", title: "Why Annual Health Checkups Matter Even When You Feel Fine", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80", excerpt: "Early detection of blood pressure, glucose, and cholesterol trends helps families stay ahead of lifestyle conditions." },
    { date: "10 Nov 2026", cat: "Child Health", title: "Building Healthy Screen-Time & Sleep Routines for School-Age Children", img: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80", excerpt: "Practical paediatric tips for eye comfort, active outdoor play, and restorative nightly sleep." },
    { date: "02 Nov 2026", cat: "Hospital News", title: "Crea Hospital Demo Unveils Digital Patient Portal & Streamlined OPD Flow", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80", excerpt: "Explore our demonstration patient portal and appointment request experience built for clarity and speed." }
  ],

  testimonials: [
    { name: "Ramesh K. (Demo Patient)", dept: "Cardiology OPD", text: "The consultation process was calm, unhurried, and clearly explained. Every staff member guided our family with genuine empathy." },
    { name: "Sunita P. (Demo Patient)", dept: "Paediatrics Wing", text: "Clean facilities, minimal waiting time, and a warm paediatric team that immediately put our child at ease." },
    { name: "Amit & Neha D. (Demo Family)", dept: "Health Checkup", text: "Our annual preventive checkup was smoothly coordinated from sample collection to the physician review." }
  ],

  demoPatientPortal: {
    patient: {
      id: "DEMO-PT-2048",
      name: "Aarav Kulkarni (Synthetic Demo User)",
      ageGender: "34 Years / Male",
      bloodGroup: "O+ (Demo)",
      phone: "+91 90000 12345",
      email: "aarav.demo@example.com",
      primaryDoctor: "Dr. Vikram Shah (Demo)"
    },
    upcoming: [
      { ref: "REQ-9041", date: "2026-12-10", time: "10:30 AM", dept: "Cardiology", doctor: "Dr. Arvind Mehta (Demo)", status: "Confirmed" },
      { ref: "REQ-9055", date: "2026-12-18", time: "04:00 PM", dept: "General Medicine", doctor: "Dr. Vikram Shah (Demo)", status: "Pending" }
    ],
    history: [
      { ref: "REQ-8812", date: "2026-10-14", dept: "General Medicine", doctor: "Dr. Vikram Shah (Demo)", summary: "Annual Preventive Health Review (Demo Record)", status: "Completed" },
      { ref: "REQ-8420", date: "2026-07-22", dept: "Orthopaedics", doctor: "Dr. Rajesh Kulkarni (Demo)", summary: "Posture & Physiotherapy Guidance (Demo Record)", status: "Completed" },
      { ref: "REQ-8105", date: "2026-03-09", dept: "Dermatology", doctor: "Dr. Rohan Verma (Demo)", summary: "Seasonal Allergy Consultation (Demo Record)", status: "Completed" }
    ]
  },

  demoAdminRequests: [
    { id: "REQ-9041", patient: "Aarav Kulkarni (Demo)", dept: "Cardiology", doctor: "Dr. Arvind Mehta (Demo)", date: "2026-12-10", time: "10:30 AM", status: "Confirmed" },
    { id: "REQ-9042", patient: "Meena Deshpande (Demo)", dept: "Gynaecology", doctor: "Dr. Kavita Deshmukh (Demo)", date: "2026-12-11", time: "11:00 AM", status: "Pending" },
    { id: "REQ-9043", patient: "Rohan Joshi (Demo)", dept: "Orthopaedics", doctor: "Dr. Rajesh Kulkarni (Demo)", date: "2026-12-11", time: "12:00 PM", status: "Pending" },
    { id: "REQ-9044", patient: "Ananya Nair (Demo)", dept: "Paediatrics", doctor: "Dr. Sneha Patil (Demo)", date: "2026-12-12", time: "09:30 AM", status: "Confirmed" },
    { id: "REQ-9045", patient: "Suresh Patil (Demo)", dept: "Neurology", doctor: "Dr. Nandini Rao (Demo)", date: "2026-12-13", time: "03:00 PM", status: "Pending" }
  ]
};
