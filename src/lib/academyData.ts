export interface Course {
  id: string;
  slug: string;
  title: string;
  board: 'Cambridge' | 'Edexcel' | 'All Boards';
  syllabusCode: string;
  level: 'IGCSE' | 'O Level' | 'AS Level' | 'A Level' | 'Exam Prep' | '1-on-1 Tutoring';
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  teachingMode: string;
  duration: string;
  pricePkr: number | null;
  feePlaceholder: string;
  coverImage: string;
  coverAlt: string;
  features: string[];
  learningOutcomes: string[];
  syllabusOverview: {
    unit: string;
    topics: string[];
  }[];
  assessmentComponents: {
    paper: string;
    title: string;
    weight: string;
    duration: string;
  }[];
}

export const ACADEMY_COURSES: Course[] = [
  {
    id: 'igcse-biology',
    slug: 'igcse-biology',
    title: 'IGCSE Biology (0610)',
    board: 'Cambridge',
    syllabusCode: 'Cambridge 0610',
    level: 'IGCSE',
    tagline: 'Concepts, diagram and practical skills, and exam technique.',
    shortDescription: 'Concepts, diagram and practical skills, and exam technique.',
    fullDescription: 'The Cambridge IGCSE Biology (0610) course at hCG Biology Academy is designed to build unshakeable conceptual foundations across cellular biology, human physiology, plant biology, genetics, and ecology. Led by MS Zoology Gold Medalist Saqib Jawad, students learn through visual explanations, real-time diagram sketching, practical analysis, and targeted mark-scheme technique covering Multiple Choice, Extended Theory, and Alternative to Practical papers.',
    teachingMode: 'Interactive Live Online Classes + Full HD Lecture Archive',
    duration: 'Academic Year / Focused 6-Month Intensive Track',
    pricePkr: 15000,
    feePlaceholder: 'PKR 15,000',
    coverImage: '/images/courses/igcse-biology.png',
    coverAlt: 'IGCSE Biology (0610) course cover by hCG Biology Academy',
    features: [
      'Complete coverage of the Cambridge IGCSE Biology (0610) syllabus',
      'High-scoring Paper 2 Multiple Choice deduction and time management strategies',
      'Step-by-step Paper 4 extended theory coaching using mark-scheme keywords',
      'Paper 6 Alternative to Practical skills: variables, tables, graphs, and diagrams',
      'Downloadable illustrated summary notes and topical question booklets',
      'Weekly diagnostic homework checks and personal feedback'
    ],
    learningOutcomes: [
      'Master core cellular, physiological, genetic, and ecological systems visually',
      'Apply Cambridge command words accurately (State, Outline, Describe, Explain, Evaluate)',
      'Execute biology calculations confidently: magnification, percentage change, and ratios',
      'Plan valid investigations, identify errors, and draw accurate biological diagrams',
      'Build a strong foundation for a smooth transition into AS & A Level Biology'
    ],
    syllabusOverview: [
      {
        unit: 'Section 1: Characteristics & Classification of Living Organisms',
        topics: ['Characteristics of living organisms (MRS GREN)', 'Classification systems', 'Features of kingdoms, vertebrates & arthropods', 'Dichotomous keys']
      },
      {
        unit: 'Section 2: Organisation of the Organism, Cells & Transport',
        topics: ['Plant and animal cell structure', 'Magnification & specimen size calculations', 'Diffusion, osmosis & active transport']
      },
      {
        unit: 'Section 3: Biological Molecules, Enzymes & Plant Nutrition',
        topics: ['Carbohydrates, lipids, proteins & DNA structure', 'Food tests', 'Enzyme action, denaturation & kinetics', 'Photosynthesis & leaf structure']
      },
      {
        unit: 'Section 4: Human Physiology (Nutrition, Transport & Gas Exchange)',
        topics: ['Diet, digestion & absorption', 'Circulatory system, heart & blood vessels', 'Gas exchange & ventilation']
      },
      {
        unit: 'Section 5: Respiration, Excretion, Coordination & Homeostasis',
        topics: ['Aerobic & anaerobic respiration', 'Kidney function & excretion', 'Nervous system, eye & reflex arcs', 'Hormones & homeostasis']
      },
      {
        unit: 'Section 6: Reproduction, Genetics & Biotechnology',
        topics: ['Asexual & sexual reproduction', 'Mitosis, meiosis & monohybrid inheritance', 'Genetic modification & biotechnology']
      },
      {
        unit: 'Section 7: Ecology & Human Influences on Ecosystems',
        topics: ['Energy flow, food chains & food webs', 'Carbon & nitrogen cycles', 'Human impacts, pollution & conservation']
      }
    ],
    assessmentComponents: [
      { paper: 'Paper 1 / Paper 2', title: 'Multiple Choice (Core / Extended)', weight: '30% of total grade', duration: '45 mins' },
      { paper: 'Paper 3 / Paper 4', title: 'Theory (Core / Extended Structured)', weight: '50% of total grade', duration: '1 hour 15 mins' },
      { paper: 'Paper 6', title: 'Alternative to Practical', weight: '20% of total grade', duration: '1 hour' }
    ]
  },
  {
    id: 'o-level-biology',
    slug: 'o-level-biology',
    title: 'O Level Biology (5090)',
    board: 'Cambridge',
    syllabusCode: 'Cambridge 5090',
    level: 'O Level',
    tagline: 'Topic-wise concept building and past paper practice.',
    shortDescription: 'Topic-wise concept building and past paper practice.',
    fullDescription: 'The Cambridge O Level Biology (5090) course delivers structured, topic-wise concept building paired with disciplined past paper practice. Guided by MS Zoology Gold Medalist Saqib Jawad, students move systematically through cell biology, enzymes, human and plant physiology, inheritance, biotechnology, and ecology while mastering examiner expectations across Paper 1 (Multiple Choice), Paper 2 (Theory), and Paper 3/4 (Practical / Alternative to Practical).',
    teachingMode: 'Interactive Live Online Classes + Full HD Lecture Archive',
    duration: 'Academic Year / Modular Topic-Wise Track',
    pricePkr: 15000,
    feePlaceholder: 'PKR 15,000',
    coverImage: '/images/courses/o-level-biology.png',
    coverAlt: 'O Level Biology (5090) course cover by hCG Biology Academy',
    features: [
      'Complete topic-wise coverage of the Cambridge O Level (5090) syllabus',
      'Structured past paper drills with mark-scheme keyword breakdowns',
      'Clear visual diagrams for anatomy, transport, and physiological cycles',
      'Practical and Alternative to Practical (ATP) skill-building workshops',
      'Downloadable revision notes, summary sheets, and topical worksheets',
      'Regular assessments and targeted feedback on common examiner pitfalls'
    ],
    learningOutcomes: [
      'Understand core biological mechanisms clearly instead of relying on rote memorisation',
      'Write concise, mark-scheme-aligned responses to structured theory questions',
      'Handle MCQs accurately with systematic elimination techniques',
      'Interpret experimental setups, graphs, tables, and biological drawings confidently',
      'Build examination confidence ahead of final O Level assessments'
    ],
    syllabusOverview: [
      {
        unit: 'Section 1: Cells, Movement & Biological Molecules',
        topics: ['Cell structure & specialisation', 'Diffusion, osmosis & active transport', 'Biological molecules & food tests', 'Enzymes & reaction rates']
      },
      {
        unit: 'Section 2: Plant Nutrition & Transport',
        topics: ['Photosynthesis & limiting factors', 'Leaf structure & mineral ions', 'Xylem, phloem, transpiration & translocation']
      },
      {
        unit: 'Section 3: Human Nutrition, Gas Exchange & Respiration',
        topics: ['Balanced diet & digestive system', 'Breathing, gas exchange & alveoli', 'Aerobic & anaerobic respiration']
      },
      {
        unit: 'Section 4: Transport in Humans, Disease & Immunity',
        topics: ['Heart, blood vessels & blood composition', 'Infectious disease & immunity basics']
      },
      {
        unit: 'Section 5: Coordination, Excretion & Homeostasis',
        topics: ['Nervous system, receptors & hormones', 'Kidney function & excretion', 'Thermoregulation & blood glucose control']
      },
      {
        unit: 'Section 6: Reproduction, Inheritance & Biotechnology',
        topics: ['Plant & human reproduction', 'Cell division, DNA & Mendelian genetics', 'Microorganisms & genetic modification']
      },
      {
        unit: 'Section 7: Ecology & Ecosystems',
        topics: ['Food chains, nutrient cycles & ecosystems', 'Human impact, conservation & sustainability']
      }
    ],
    assessmentComponents: [
      { paper: 'Paper 1', title: 'Multiple Choice', weight: 'Core component', duration: 'Syllabus aligned' },
      { paper: 'Paper 2', title: 'Structured Theory', weight: 'Core component', duration: 'Syllabus aligned' },
      { paper: 'Paper 3 / Paper 4', title: 'Practical / Alternative to Practical', weight: 'Core component', duration: 'Syllabus aligned' }
    ]
  },
  {
    id: 'as-biology',
    slug: 'as-level-biology',
    title: 'AS Level Biology (9700)',
    board: 'Cambridge',
    syllabusCode: 'Cambridge 9700',
    level: 'AS Level',
    tagline: 'Chapters 1-11 and preparation for Papers 1, 2 and 3.',
    shortDescription: 'Chapters 1-11 and preparation for Papers 1, 2 and 3.',
    fullDescription: 'The Cambridge International AS Level Biology course at hCG Biology Academy is designed to transform theoretical complexity into transparent conceptual understanding. Taught by MS Zoology Gold Medalist Saqib Jawad, the course covers the full AS syllabus (Chapters 1 to 11), ensuring students understand biological mechanics at the molecular and cellular levels while mastering Paper 1 (Multiple Choice), Paper 2 (AS Structured Questions), and Paper 3 (Advanced Practical Skills / Alternative approaches).',
    teachingMode: 'Interactive Live Classes + High-Definition Class Recordings',
    duration: 'Academic Year / Structured Modular Track',
    pricePkr: 20000,
    feePlaceholder: 'PKR 20,000',
    coverImage: '/images/courses/as-level-biology.png',
    coverAlt: 'AS Level Biology (9700) course cover by hCG Biology Academy',
    features: [
      'Comprehensive coverage of Chapters 1–11 (Cell Structure through Immunity)',
      'Topic-wise Cambridge mark-scheme deconstruction',
      'High-yield visual diagram analysis & electron micrograph interpretation',
      'Downloadable lecture notes and examiner-oriented summary sheets',
      'Weekly multiple choice and structured topical assessments',
      'Paper 3 practical design, error analysis, and observation techniques'
    ],
    learningOutcomes: [
      'Analyse cell ultrastructure and resolve biochemical pathways with ease',
      'Understand enzyme kinetics, allosteric regulation, and membrane transport mechanics',
      'Accurately answer high-scoring data response and structured questions using syllabus keywords',
      'Interpret past paper questions with direct alignment to Cambridge examiner expectations',
      'Gain complete self-assurance heading into final Cambridge AS examinations'
    ],
    syllabusOverview: [
      {
        unit: 'Chapter 1: Cell Structure',
        topics: ['Microscopy & Cell ultrastructure', 'Eukaryotic vs Prokaryotic cells', 'Calculations of magnification & actual size']
      },
      {
        unit: 'Chapter 2: Biological Molecules',
        topics: ['Carbohydrates, Lipids & Proteins', 'Water properties & Hydrogen bonding', 'Biochemical diagnostic tests']
      },
      {
        unit: 'Chapter 3: Enzymes',
        topics: ['Mode of enzyme action', 'Factors affecting reaction rates', 'Enzyme kinetics (Vmax and Km)', 'Inhibition mechanisms']
      },
      {
        unit: 'Chapter 4: Cell Membranes & Transport',
        topics: ['Fluid mosaic model & membrane structure', 'Diffusion, Facilitated diffusion, Osmosis & Active transport', 'Cell signalling']
      },
      {
        unit: 'Chapter 5: The Mitotic Cell Cycle',
        topics: ['Replication and division of nuclei', 'Chromosomes & chromatids', 'Control of cell division and cancer']
      },
      {
        unit: 'Chapter 6: Nucleic Acids & Protein Synthesis',
        topics: ['Structure of DNA and RNA', 'Semi-conservative DNA replication', 'Transcription, translation and the genetic code']
      },
      {
        unit: 'Chapter 7: Transport in Plants',
        topics: ['Xylem and phloem anatomy', 'Transpiration and stomatal control', 'Translocation mechanism via phloem sap']
      },
      {
        unit: 'Chapter 8: Transport in Mammals',
        topics: ['The circulatory system and heart cycle', 'Blood vessels and tissue fluid formation', 'Haemoglobin dissociation curves']
      },
      {
        unit: 'Chapter 9: Gas Exchange',
        topics: ['Lungs and respiratory anatomy', 'Alveolar mechanics and gas exchange surface', 'Smoking and respiratory pathologies']
      },
      {
        unit: 'Chapter 10: Infectious Diseases',
        topics: ['Pathogens and transmission (Cholera, Malaria, TB, HIV)', 'Antibiotics and bacterial resistance mechanisms']
      },
      {
        unit: 'Chapter 11: Immunity',
        topics: ['Phagocytes, T-lymphocytes & B-lymphocytes', 'Antibody structure and humoral/cell-mediated response', 'Vaccination and monoclonal antibodies']
      }
    ],
    assessmentComponents: [
      { paper: 'Paper 1', title: 'Multiple Choice', weight: '31% of AS (15.5% of A Level)', duration: '1 hour 15 mins' },
      { paper: 'Paper 2', title: 'AS Level Structured Questions', weight: '46% of AS (23% of A Level)', duration: '1 hour 15 mins' },
      { paper: 'Paper 3', title: 'Advanced Practical Skills', weight: '23% of AS (11.5% of A Level)', duration: '2 hours' }
    ]
  },
  {
    id: 'a2-biology',
    slug: 'a-level-biology',
    title: 'A Level Biology A2 (9700)',
    board: 'Cambridge',
    syllabusCode: 'Cambridge 9700',
    level: 'A Level',
    tagline: 'Chapters 12-19 and preparation for Papers 4 and 5.',
    shortDescription: 'Chapters 12-19 and preparation for Papers 4 and 5.',
    fullDescription: 'The Cambridge International A Level Biology (A2) course elevates students into advanced biological reasoning and data-driven analysis. Led by Saqib Jawad, this programme focuses on intricate biochemical pathways (cellular respiration, photosynthetic light reactions), neurobiology, endocrine regulation, evolutionary genetics, and modern gene technologies. The course places rigorous focus on Paper 4 (A Level Structured Questions) and Paper 5 (Planning, Analysis and Evaluation).',
    teachingMode: 'Interactive Live Classes + High-Definition Class Recordings',
    duration: 'Academic Year / Structured Modular Track',
    pricePkr: 20000,
    feePlaceholder: 'PKR 20,000',
    coverImage: '/images/courses/a-level-biology.png',
    coverAlt: 'A Level Biology A2 (9700) course cover by hCG Biology Academy',
    features: [
      'In-depth study of Chapters 12–19 (Energy & Respiration through Genetic Technology)',
      'Detailed biochemistry of ATP synthesis, Krebs cycle, Calvin cycle, and chemiosmosis',
      'Mastery of Paper 4 long-answer synthesis and data evaluation questions',
      'Paper 5 specialized coaching: experimental variables and statistical tests',
      'Direct guidance from an MS Zoology Gold Medalist with Olympiad coaching background',
      'Extensive past examination paper review workshops'
    ],
    learningOutcomes: [
      'Master intricate biochemical pathways and biological control loops with absolute clarity',
      'Formulate precise, mark-scheme-aligned explanations for 6-8 mark essay-style questions',
      'Design valid scientific investigations, control confounding variables, and interpret complex data',
      'Execute statistical tests and hypothesis evaluations required for Paper 5',
      'Achieve top-tier performance for medical, biomedical, and scientific university admissions'
    ],
    syllabusOverview: [
      {
        unit: 'Chapter 12: Energy & Respiration',
        topics: ['ATP role and synthesis', 'Glycolysis, Link reaction, Krebs cycle & Oxidative phosphorylation', 'Anaerobic respiration & Respiratory substrates']
      },
      {
        unit: 'Chapter 13: Photosynthesis',
        topics: ['Chloroplast ultrastructure and photosynthetic pigments', 'Light-dependent & Light-independent reactions', 'Limiting factors and agricultural implications']
      },
      {
        unit: 'Chapter 14: Homeostasis',
        topics: ['Thermoregulation and excretion', 'Kidney nephron function and ultrafiltration', 'Osmoregulation, ADH action and diabetes monitoring', 'Stomatal opening control via ABA']
      },
      {
        unit: 'Chapter 15: Control & Coordination',
        topics: ['Nerve impulses, action potentials and myelination', 'Synaptic transmission and neurotransmitters', 'Striated muscle contraction mechanism', 'Auxins, gibberellins and plant hormones']
      },
      {
        unit: 'Chapter 16: Inheritance',
        topics: ['Meiosis and generation of genetic variation', 'Mendelian genetics, codominance and sex-linkage', 'Chi-squared statistical test and gene mutations']
      },
      {
        unit: 'Chapter 17: Selection & Evolution',
        topics: ['Natural selection, directional/stabilising selection', 'Speciation mechanisms (allopatric & sympatric)', 'Hardy-Weinberg principle & Artificial selection']
      },
      {
        unit: 'Chapter 18: Classification, Biodiversity & Conservation',
        topics: ['The three domains and kingdoms of life', 'Biodiversity assessment & Simpson index', 'Endangered species conservation strategies']
      },
      {
        unit: 'Chapter 19: Genetic Technology',
        topics: ['PCR and gel electrophoresis', 'Recombinant DNA technology, plasmids and vectors', 'Gene editing (CRISPR), gene therapy and ethical considerations']
      }
    ],
    assessmentComponents: [
      { paper: 'Paper 4', title: 'A Level Structured Questions', weight: '38.5% of full A Level', duration: '2 hours' },
      { paper: 'Paper 5', title: 'Planning, Analysis and Evaluation', weight: '11.5% of full A Level', duration: '1 hour 15 mins' }
    ]
  },
  {
    id: 'edexcel-as-biology',
    slug: 'edexcel-as-biology',
    title: 'Edexcel AS Biology',
    board: 'Edexcel',
    syllabusCode: 'Edexcel International AS',
    level: 'AS Level',
    tagline: 'Specification-based teaching and assessment preparation.',
    shortDescription: 'Specification-based teaching and assessment preparation.',
    fullDescription: 'The Edexcel International AS Biology programme delivers structured, specification-based teaching aligned directly to the Pearson Edexcel International AS Level curriculum. Led by Saqib Jawad, lessons emphasize deep conceptual clarity across biological molecules, cells, transport, membranes, and biodiversity, paired with practical-method analysis, data evaluation, and rigorous exam technique tailored to Edexcel mark schemes.',
    teachingMode: 'Interactive Live Classes + High-Definition Class Recordings',
    duration: 'Academic Year / Modular Unit Preparation',
    pricePkr: 20000,
    feePlaceholder: 'PKR 20,000',
    coverImage: '/images/courses/edexcel-as-biology.png',
    coverAlt: 'Edexcel AS Biology course cover by hCG Biology Academy',
    features: [
      'Specification-by-specification coverage of Edexcel International AS Biology units',
      'Detailed visual explanations of biochemical pathways, membranes, and genetics',
      'Core practical method reviews, variable control, and data-analysis practice',
      'Edexcel command-word training and mark-scheme keyword precision',
      'Downloadable notes, summary slides, and topical past paper drills',
      'Regular assessments with examiner-focused written feedback'
    ],
    learningOutcomes: [
      'Map every topic cleanly to the Pearson Edexcel International AS specification points',
      'Analyse core practical investigations, controls, and sources of experimental error',
      'Tackle extended response and data-handling questions with clear scientific structure',
      'Apply quantitative biology skills including percentages, rates, and magnification',
      'Prepare systematically for modular AS unit assessments'
    ],
    syllabusOverview: [
      {
        unit: 'Unit 1: Molecules, Diet, Transport and Health',
        topics: ['Carbohydrates, lipids & proteins', 'Cardiovascular system & transport', 'Risk, lifestyle & health analysis']
      },
      {
        unit: 'Unit 2: Cells, Development, Biodiversity and Conservation',
        topics: ['Cell structure & microscopy', 'Mitosis, stem cells & differentiation', 'Biodiversity, classification & conservation']
      },
      {
        unit: 'Unit 3: Practical Skills in Biology I',
        topics: ['Experimental design & variables', 'Core practical evaluation & reliability', 'Data presentation & graph analysis']
      }
    ],
    assessmentComponents: [
      { paper: 'Unit 1', title: 'Molecules, Diet, Transport and Health', weight: 'AS Unit', duration: 'Specification aligned' },
      { paper: 'Unit 2', title: 'Cells, Development, Biodiversity & Conservation', weight: 'AS Unit', duration: 'Specification aligned' },
      { paper: 'Unit 3', title: 'Practical Skills in Biology I', weight: 'AS Unit', duration: 'Specification aligned' }
    ]
  },
  {
    id: 'edexcel-a-level-biology',
    slug: 'edexcel-a-level-biology',
    title: 'Edexcel A Level Biology',
    board: 'Edexcel',
    syllabusCode: 'Edexcel International A Level',
    level: 'A Level',
    tagline: 'Comprehensive syllabus and past paper preparation.',
    shortDescription: 'Comprehensive syllabus and past paper preparation.',
    fullDescription: 'The Edexcel International A Level Biology programme provides comprehensive syllabus mastery and intensive past paper preparation for upper-level learners. Through clear conceptual breakdowns, statistical reasoning, practical evaluation workshops, and examiner-style question drills, students develop the precision needed to excel across all Pearson Edexcel International A Level Biology units.',
    teachingMode: 'Interactive Live Classes + High-Definition Class Recordings',
    duration: 'Academic Year / Modular Unit Preparation',
    pricePkr: 20000,
    feePlaceholder: 'PKR 20,000',
    coverImage: '/images/courses/edexcel-a-level-biology.png',
    coverAlt: 'Edexcel A Level Biology course cover by hCG Biology Academy',
    features: [
      'Comprehensive coverage of advanced Edexcel International A Level units',
      'Detailed walkthroughs of energy, microbiology, immunity, coordination, and genetics',
      'Past paper synthesis workshops aligned to official Edexcel mark schemes',
      'Experimental evaluation, statistical tests, and practical skills preparation',
      'Downloadable lecture notes, concept maps, and topical question sets',
      'Timed mock drills with personalized performance feedback'
    ],
    learningOutcomes: [
      'Synthesize complex biochemical and physiological concepts across A2 units',
      'Evaluate scientific evidence, research conclusions, and experimental design rigorously',
      'Structure extended-mark answers precisely around Edexcel marking points',
      'Apply statistical analysis confidently to unfamiliar biological datasets',
      'Perform reliably under timed examination conditions'
    ],
    syllabusOverview: [
      {
        unit: 'Unit 4: Energy, Environment, Microbiology and Immunity',
        topics: ['Photosynthesis & ecology', 'Microbiology & pathogens', 'Immune responses & vaccination']
      },
      {
        unit: 'Unit 5: Respiration, Internal Environment, Coordination and Gene Technology',
        topics: ['Cellular respiration & muscle physiology', 'Homeostasis, nervous & hormonal control', 'Gene expression & genetic engineering']
      },
      {
        unit: 'Unit 6: Practical Skills in Biology II',
        topics: ['Investigative planning & hypothesis testing', 'Statistical evaluation & error analysis', 'Drawing valid conclusions from data']
      }
    ],
    assessmentComponents: [
      { paper: 'Unit 4', title: 'Energy, Environment, Microbiology & Immunity', weight: 'A2 Unit', duration: 'Specification aligned' },
      { paper: 'Unit 5', title: 'Respiration, Coordination & Gene Technology', weight: 'A2 Unit', duration: 'Specification aligned' },
      { paper: 'Unit 6', title: 'Practical Skills in Biology II', weight: 'A2 Unit', duration: 'Specification aligned' }
    ]
  },
  {
    id: 'past-paper-revision',
    slug: 'past-paper-revision',
    title: 'Past Paper Revision',
    board: 'All Boards',
    syllabusCode: 'IGCSE / O Level / AS / A2',
    level: 'Exam Prep',
    tagline: 'Topical past papers, examiner-style questions and exam strategies.',
    shortDescription: 'Topical past papers, examiner-style questions and exam strategies.',
    fullDescription: 'The Past Paper Revision programme is a focused, exam-driven course built around topical past papers, examiner-style questions, and proven examination strategies. Ideal for students preparing for mocks or final exam series across Cambridge (0610, 5090, 9700) and Edexcel International Biology, each session decodes mark-scheme keywords, eliminates common errors, and sharpens timing under exam pressure.',
    teachingMode: 'Live Practice Workshops + Recorded Solution Walkthroughs',
    duration: 'Intensive Short Course / Pre-Exam Series',
    pricePkr: null,
    feePlaceholder: 'Contact for fee',
    coverImage: '/images/courses/past-paper-revision.png',
    coverAlt: 'Past Paper Revision course cover by hCG Biology Academy',
    features: [
      'High-yield topical past paper drills grouped by challenging syllabus units',
      'Live mark-scheme deconstruction and examiner-style question walkthroughs',
      'Command-word decoding to stop losing marks on phrasing and detail',
      'Review of frequent student mistakes highlighted in examiner reports',
      'Timed paper strategies for MCQs, structured theory, and practical papers',
      'Flexible support across Cambridge (0610, 5090, 9700) and Edexcel tracks'
    ],
    learningOutcomes: [
      'Recognize recurring question structures and hidden mark-scheme criteria',
      'Eliminate vague wording and write crisp, mark-earning biological answers',
      'Manage exam time effectively across MCQs, structured, and extended questions',
      'Identify and close weak syllabus areas rapidly before final exams',
      'Enter the examination hall with practiced exam technique and calm confidence'
    ],
    syllabusOverview: [
      {
        unit: 'Module 1: Topical Question Mastery',
        topics: ['High-weightage chapter drills', 'Data-response & graph interpretation', 'Common misconception repair']
      },
      {
        unit: 'Module 2: Mark-Scheme & Command-Word Strategy',
        topics: ['Describe vs Explain vs Evaluate', 'Exact biological keyword precision', 'Structuring long-mark answers']
      },
      {
        unit: 'Module 3: Full Timed Paper Simulations',
        topics: ['Paper pacing & MCQ elimination', 'Practical / ATP question practice', 'Post-mock feedback & action plans']
      }
    ],
    assessmentComponents: [
      { paper: 'MCQ Drills', title: 'Rapid Elimination & Accuracy Sessions', weight: 'Exam Strategy', duration: 'Timed Practice' },
      { paper: 'Theory & Data', title: 'Structured & Extended Response Coaching', weight: 'Exam Strategy', duration: 'Timed Practice' },
      { paper: 'Practical / ATP', title: 'Planning, Variables & Evaluation Skills', weight: 'Exam Strategy', duration: 'Timed Practice' }
    ]
  },
  {
    id: 'personalized-tutoring',
    slug: 'personalized-biology-tutoring',
    title: 'Personalized Biology Tutoring',
    board: 'All Boards',
    syllabusCode: 'Custom 1-on-1 Track',
    level: '1-on-1 Tutoring',
    tagline: 'Targeted support and concept clarification.',
    shortDescription: 'Targeted support and concept clarification.',
    fullDescription: 'Personalized Biology Tutoring offers dedicated one-to-one instruction tailored to each student’s pace, syllabus board, and specific learning gaps. Whether you need targeted support to clear difficult concepts, catch up before school mocks, prepare for a retake, or push from a strong grade toward an A*, sessions with Saqib Jawad are customized completely around your academic goals.',
    teachingMode: '1-on-1 Live Interactive Online Sessions',
    duration: 'Flexible Customised Schedule',
    pricePkr: null,
    feePlaceholder: 'Contact for fee',
    coverImage: '/images/courses/personalized-biology-tutoring.png',
    coverAlt: 'Personalized Biology Tutoring course cover by hCG Biology Academy',
    features: [
      'Dedicated 1-on-1 live sessions directly with Saqib Jawad',
      'Diagnostic review to identify exact concept gaps and score leaks',
      'Custom study plan tailored to Cambridge (0610/5090/9700) or Edexcel goals',
      'Targeted concept clarification with visual diagrams and worked examples',
      'Individual homework checks and detailed mark-scheme feedback',
      'Flexible scheduling to accommodate school commitments and timezones'
    ],
    learningOutcomes: [
      'Resolve confusing biological topics clearly at your own learning pace',
      'Close syllabus gaps rapidly before mocks, resits, or final assessments',
      'Receive direct, individualized feedback on written answers and exam habits',
      'Build independent scientific reasoning and study confidence',
      'Follow a focused roadmap built around your target examination grade'
    ],
    syllabusOverview: [
      {
        unit: 'Phase 1: Diagnostic & Custom Study Plan',
        topics: ['Assessment of strengths & weak units', 'Target exam board & series mapping', 'Weekly milestone roadmap']
      },
      {
        unit: 'Phase 2: Targeted Concept Clarification',
        topics: ['1-on-1 visual explanations', 'Active recall & Q&A walkthroughs', 'Custom practice assignments']
      },
      {
        unit: 'Phase 3: Exam Readiness & Feedback',
        topics: ['Marked past paper scripts', 'Timing & command-word coaching', 'Pre-exam revision checkpoints']
      }
    ],
    assessmentComponents: [
      { paper: 'Diagnostic', title: 'Initial Topic & Skill Mapping', weight: 'Customised', duration: 'Flexible' },
      { paper: '1-on-1 Coaching', title: 'Live Concept & Exam Technique Sessions', weight: 'Customised', duration: 'Flexible' },
      { paper: 'Script Review', title: 'Individual Past Paper Marking & Feedback', weight: 'Customised', duration: 'Flexible' }
    ]
  }
];

export const TEACHER_PROFILE = {
  name: 'Saqib Jawad',
  title: 'Lead Biology Educator & Founder',
  role: 'Lecturer in Zoology, Higher Education Department, Punjab',
  qualifications: [
    'MS Zoology (Gold Medalist) — University of the Punjab',
    'Lecturer in Zoology at Higher Education Department, Punjab',
    'Trainer for students in the International Biology Olympiad (IBO) preparation programme (NBTC)',
    'Specialist in Cambridge International AS & A Level Biology (9700)'
  ],
  biography: `Saqib Jawad is a postgraduate Zoologist and dedicated Biology educator with a strong academic background in life sciences. As an MS Zoology gold medalist from the University of the Punjab, he brings subject expertise and a passion for making complex biological concepts understandable.

His teaching approach focuses on conceptual clarity, scientific reasoning, visual explanations and examination preparation. Through hCG Biology Academy, he aims to help Cambridge Biology students develop a deeper understanding of the subject and become confident independent learners.`,
  teachingPhilosophy: 'Biology is not a collection of isolated facts to be memorised; it is an elegant logical system governed by physical and chemical principles. True examination excellence emerges naturally once a student grasps the fundamental mechanism underlying every biological phenomenon.',
  researchInterests: [
    'Comparative Animal Physiology & Functional Morphology',
    'Cellular & Molecular Biology',
    'Pedagogical frameworks for conceptual science comprehension',
    'Biological Olympiad curriculum development & scientific reasoning'
  ]
};

export const FEE_TIERS = [
  {
    id: 'as-monthly',
    name: 'AS Level Biology Monthly Tuition',
    badge: 'Popular',
    pricing: 'PKR 20,000',
    period: 'per course / track',
    description: 'Complete AS syllabus live interactive tuition with full access to recordings and topical past paper coaching.',
    includes: [
      'Interactive live online classes covering Chapters 1–11',
      'Instant access to all lecture recordings for revision',
      'Downloadable comprehensive revision notes and slides',
      'Topical Cambridge past paper problem-solving sessions',
      'Weekly homework reviews and mark-scheme guidance',
      'Direct teacher Q&A via dedicated learning group'
    ]
  },
  {
    id: 'igcse-monthly',
    name: 'Cambridge IGCSE / O Level Tuition',
    badge: 'Foundational',
    pricing: 'PKR 15,000',
    period: 'per course / track',
    description: 'Comprehensive Cambridge 0610/5090 tuition designed for secondary learners to master core concepts, theory, and practical skills.',
    includes: [
      'Interactive live classes covering full IGCSE / O Level syllabus',
      'Systematic MCQ, structured theory, and practical past paper drills',
      'Keyword mastery for Cambridge examiner mark schemes',
      'Full lecture recording library with on-demand access',
      'Weekly diagnostic quizzes and error rectification',
      'Seamless foundation building for AS & A Level Biology'
    ]
  },
  {
    id: 'a2-monthly',
    name: 'A Level (A2) Monthly Tuition',
    badge: 'Comprehensive',
    pricing: 'PKR 20,000',
    period: 'per course / track',
    description: 'Rigorous A2 syllabus preparation with dedicated Paper 4 synthesis and Paper 5 investigative planning.',
    includes: [
      'Interactive live online classes covering Chapters 12–19',
      'Full lecture recording library with 24/7 access',
      'In-depth Paper 4 long-form answer structuring',
      'Paper 5 experimental design & statistical testing mastery',
      'Regular timed past paper mock evaluations',
      'Personalised feedback on exam technique and command words'
    ]
  },
  {
    id: 'edexcel-ial',
    name: 'Edexcel AS / A Level Biology',
    badge: 'New Track',
    pricing: 'PKR 20,000',
    period: 'per level (AS or A Level)',
    description: 'Specification-based teaching and past paper preparation for Pearson Edexcel International AS and A Level Biology.',
    includes: [
      'Specification-aligned live interactive sessions and recordings',
      'Core practical method reviews and data-analysis practice',
      'Edexcel command-word training and mark-scheme keyword precision',
      'Downloadable notes, summary slides, and topical past paper drills',
      'Regular unit assessments with examiner-focused feedback'
    ]
  },
  {
    id: 'recorded-track',
    name: 'Recorded Course Self-Paced Track',
    badge: 'Flexible',
    pricing: 'Contact for Fee',
    period: 'per subject package',
    description: 'High-definition on-demand lecture recordings designed for independent learners and revision schedules.',
    includes: [
      'Complete high-definition video recordings of all syllabus chapters',
      'Full suite of downloadable notes, slides, and cheat-sheets',
      'Topic-wise past paper video solutions',
      'Self-paced progress checking assessments',
      'Submit questions asynchronously for teacher clarification'
    ]
  },
  {
    id: 'live-recorded',
    name: 'Live + Recorded Complete Package',
    badge: 'Best Value',
    pricing: 'Contact for Fee',
    period: 'per month / academic session',
    description: 'The complete hybrid experience combining live interactive engagement with comprehensive recording archives.',
    includes: [
      'All live classes with live interactive discussion',
      'Unlimited high-definition recording vault access',
      'Comprehensive topic-wise assessments & marked feedback',
      'Paper 1, 2, 3, 4, and 5 comprehensive preparation',
      'Examiner mark-scheme dissection workshops',
      'Priority academic mentorship and guidance'
    ]
  },
  {
    id: 'one-on-one',
    name: 'Personalized Biology Tutoring (1-on-1)',
    badge: 'Exclusive',
    pricing: 'Contact for Fee',
    period: 'customised schedule',
    description: 'Targeted support and concept clarification tailored to the student\'s exact learning pace and examination targets.',
    includes: [
      '1-on-1 dedicated live sessions with Saqib Jawad',
      'Customised syllabus pacing focusing on weak areas',
      'Intensive paper-specific preparation and timing drills',
      'Tailored homework assignments and detailed diagnostic reviews',
      'Flexible scheduling based on student availability'
    ]
  },
  {
    id: 'revision-bootcamp',
    name: 'Past Paper Revision',
    badge: 'Intensive',
    pricing: 'Contact for Fee',
    period: 'intensive short course',
    description: 'Topical past papers, examiner-style questions and exam strategies targeting high-yield topics and common pitfalls.',
    includes: [
      'Rapid high-yield syllabus recap sessions',
      'Extensive past paper walkthroughs (recent series)',
      'Examiner report insights & frequent student pitfall warnings',
      'Mastery of command words and marking rubrics',
      'Full simulated exam paper review sessions'
    ]
  }
];

export const ACADEMY_CONFIG = {
  name: 'hCG Biology Academy',
  tagline: 'Where Biology Comes to Life',
  programme: 'Cambridge & Edexcel Biology (0610 / 5090 / 9700 / IAL)',
  email: 'hcgbiology.al@gmail.com', // Configurable placeholder
  phone: '+92 316 5733943', // Configurable placeholder
  whatsappNumber: '923165733943', // Configurable for direct wa.me link
  location: 'Lahore, Pakistan (Serving students worldwide)',
  socialLinks: {
    facebook: '#',
    youtube: '#',
    instagram: '#',
    linkedin: 'https://www.linkedin.com/in/saqib-jawad-ai/'
  },
  disclaimer: 'hCG Biology Academy is an independent educational provider and is not affiliated with, endorsed by, or sponsored by Cambridge Assessment International Education or Pearson Edexcel.'
};
