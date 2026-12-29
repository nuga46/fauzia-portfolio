// All portfolio content lives here. Edit text in this file; components only handle layout.
// Images are loaded from public/images/<file>. Missing images are hidden automatically.

export const profile = {
  firstName: 'Fauzia',
  fullName: 'Fauzia Tuzzahra',
  role: 'Informatics Engineering Graduate',
  focus: ['Machine Learning', 'Data Analysis', 'UI/UX Design'],
  location: 'South Jakarta, Indonesia',
  email: 'fauziatuzzahra99@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fauzia-tuzzahra',
  linkedinHandle: 'fauzia-tuzzahra',
  certificatesUrl: 'https://drive.google.com/drive/folders/1qVL1kozS2EPRRl6UaHU3F3LCkCkiQMdJ',
  photo: 'photo.jpg',
  intro:
    'Result-oriented graduate from Sriwijaya University who uses data and technology to improve operational efficiency and create meaningful business solutions.',
  stats: [
    { value: '3.90', label: 'GPA / 4.00' },
    { value: '93.07%', label: 'LSTM thesis accuracy' },
    { value: 'Grade A', label: 'Bangkit Academy' },
  ],
  about: [
    'I am a result-oriented Informatics Engineering graduate from Sriwijaya University with a GPA of 3.90/4.00. I am passionate about using data and technology to drive operational efficiency and create meaningful business solutions.',
    'My technical foundation is rooted in Machine Learning and Data Analysis. During my time at Bangkit Academy (led by Google, GoTo, and Traveloka), I achieved a Grade A (Distinction) and was recognized as the Best Presenter for my ability to communicate complex AI concepts clearly in English. For my final thesis, I developed a Deep Learning model using an LSTM architecture that achieved an accuracy of 93.07%.',
    'Beyond the technical side, I bring hands-on industrial experience from my internship at PT Len Industri (Persero), where I managed after-sales operations and administrative documentation for electric vehicle units while coordinating with stakeholders such as the Ministry and TNI. My role as a GoPay Student Ambassador also allowed me to combine analytical thinking with creative marketing strategies and content creation.',
  ],
}

// WhatsApp number is split so it never appears as one plain string in the page.
// Country code 62 replaces the leading 0 of 0853-7930-5555.
export const whatsapp = {
  parts: ['62', '853', '7930', '5555'],
  message: 'Hello Fauzia, I visited your portfolio website and would like to get in touch.',
}

export const education = [
  {
    school: 'Universitas Sriwijaya',
    detail: 'Bachelor of Informatics Engineering',
    note: 'GPA 3.90 / 4.00',
    period: 'Aug 2022 – Jun 2026',
  },
  {
    school: 'Bangkit Academy 2024 Batch 2',
    detail: 'MSIB Batch 7 · Led by Google, GoTo & Traveloka · Machine Learning Path',
    note: 'Grade A (Distinction)',
    period: 'Sep 2024 – Dec 2024',
    logo: ['logo-bangkit.png', 'Kampus Merdeka and Bangkit Academy (Google, GoTo, Traveloka)'],
  },
  {
    school: 'MAN 3 Palembang',
    detail: 'Science Major',
    note: 'Graduated',
    period: '2019 – 2022',
  },
]

export const experiences = [
  {
    org: 'Kementerian Ketenagakerjaan',
    unit: 'Direktorat Bina Sistem Pengawasan Ketenagakerjaan',
    role: 'Perencana Sistem dan Analis Kebijakan Intern',
    location: 'South Jakarta',
    period: 'Sep 2026 – Present',
    points: [
      ['UI/UX & System Planning', 'Designed UI/UX for KNK and PJKNK service systems to improve digital accessibility and workflow efficiency.'],
      ['Policy Analysis & Governance', 'Conducted policy analysis and served as rapporteur for revisions of Kepmenaker No. 187/1999 on workplace chemical safety.'],
      ['Project Management', 'Managed project documentation and coordinated inter-departmental discussions to align IT systems with national K3 standards.'],
    ],
    images: [
      ['kemnaker-1.jpg', 'Kick Off of the Kemnaker Graduate Internship Program Batch 2, Jakarta, 23 September 2026'],
      ['kemnaker-2.jpg', 'Kemnaker RI headquarters'],
      ['kemnaker-3.jpg', 'With fellow Kemnaker interns'],
    ],
  },
  {
    org: 'Satu Cerita Wedding Organization',
    role: 'Behind The Scene Content Creator',
    location: 'Bandung',
    period: 'Jul 2026 – Oct 2026',
    points: [
      ['Content Strategy & Direction', 'Conceptualized content ideas and wrote detailed briefs for talents and video editors to keep weekly social media uploads consistent.'],
      ['Audience Engagement', 'Created content that reached 10,000+ engagements across social media platforms.'],
    ],
    images: [
      ['satucerita-1.jpg', 'Satu Cerita Wedding Organizer Instagram Reels, including one at 266K views'],
      ['satucerita-2.jpg', 'Interactive Instagram Story concepts: poll, emoji slider, quiz, and question box', 'doc'],
      ['satucerita-3.jpg', 'Content pillar and content calendar for Reels and TikTok', 'doc'],
    ],
  },
  {
    org: 'Lica Social Club',
    role: 'Event Organizer',
    location: 'Palembang',
    period: 'Sep 2025 – Apr 2026',
    points: [
      'Organized sports events (Yoga and Tennis) from initial planning to execution.',
      'Managed participant registration and database for organized attendance and communication.',
      'Oversaw event logistics and preparation to maintain operational quality.',
    ],
    images: [
      ['lica-1.jpg', 'Outdoor yoga session by Lica Social Club'],
      ['lica-2.jpg', 'Pinklates event photobooth, 18 January 2026'],
      ['lica-3.jpg', 'Documenting the Pinklates event'],
    ],
  },
  {
    org: 'PT Len Industri (Persero)',
    role: 'Project Deployment Center Intern',
    location: 'Bandung',
    period: 'Jun 2025 – Aug 2025',
    points: [
      'Managed after-sales operations for Electric Bike units, including administrative documentation, distribution status updates, and service records.',
      'Developed a customer complaint mapping system to evaluate service quality and plan follow-up strategies.',
      'Classified technical damage reports and identified replacement components to speed up the warranty claim process.',
      'Facilitated industrial visits from stakeholders including the Ministry, TNI, and academic institutions.',
      'Completed the On The Job Training with grade A and an average assessment score of 93.17.',
    ],
    images: [
      ['len-3.jpg', 'With the Sprint electric motorcycle at PT Len Industri'],
      ['len-1.jpg', 'PT Len Industri On The Job Training certificate, grade A', 'doc'],
      ['len-2.jpg', 'On The Job Training assessment sheet, average 93.17', 'doc'],
      ['len-4.jpg', 'Team at the National Electric Motorcycle (MOLINAS) launch'],
      ['len-5.jpg', 'MOLINAS launch venue'],
      ['len-6.jpg', 'TNI industrial visit at Len C4ISR'],
    ],
  },
  {
    org: 'GoPay Indonesia',
    role: 'GoPay Student Ambassador (GSA)',
    location: 'Remote (WFA)',
    period: 'Sep 2023 – Dec 2023',
    points: [
      'Produced and edited videography content.',
      'Wrote content scripts and the content itself.',
      'Designed marketing strategies to disseminate information.',
      'Led the group in every activity carried out.',
      'Promoted the GoPay Indonesia application.',
    ],
    images: [['gopay-1.jpg', 'GoPay Student Ambassador letter of recommendation', 'doc']],
  },
]

export const projects = [
  {
    tag: 'IT Team · Kementerian Ketenagakerjaan RI',
    title: 'WFH Ergonomic Analysis Questionnaire Web App',
    period: 'Oct 2026 – Dec 2026',
    points: [
      'Worked with the Occupational Safety and Health (K3) team to gather and analyze functional requirements for digitalizing the WFH ergonomic assessment questionnaire.',
      'Designed user interfaces and system workflows for both respondents and internal administrators.',
      'Developed the interactive questionnaire portal and an admin dashboard for response tracking and data management.',
      'Implemented automated ergonomic scoring (NASA-TLX and Nordic Body Map), data validation, and functional testing for accurate assessment results.',
    ],
    tech: ['UI/UX Design', 'Web Development', 'NASA-TLX', 'Nordic Body Map', 'Admin Dashboard'],
    gallery: 'screens',
    images: [
      ['ergo-1.jpg', 'Nordic Body Map musculoskeletal complaint form'],
      ['ergo-2.jpg', 'NASA-TLX mental workload rating'],
      ['ergo-4.jpg', 'WFH ergonomic analysis results'],
      ['ergo-5.jpg', 'Admin dashboard with workload and risk distribution'],
      ['ergo-3.jpg', 'NASA-TLX pairwise comparison weighting'],
      ['ergo-6.jpg', 'Respondent identity step'],
    ],
  },
  {
    tag: 'Application Developer & UI/UX Designer · Kementerian Ketenagakerjaan RI',
    title: 'KNK & PJKNK Service Applications',
    period: 'Oct 2026 – Jan 2027',
    points: [
      'Developed web-based service applications (KNK and PJKNK) to streamline labor service data management and digital application submissions.',
      'Designed user-centric UI/UX interfaces to improve user workflows and system accessibility.',
      'Carried out feature enhancements, data validation, and debugging to keep business processes reliable.',
      'Wrote User Manual Books to guide end users in operating the KNK and PJKNK systems.',
    ],
    tech: ['UI/UX Design', 'Web Development', 'Data Validation', 'User Manual'],
    gallery: 'screens',
    images: [
      ['knk-1.jpg', 'SKP KNK and SKP PJKNK landing page'],
      ['knk-2.jpg', 'Applicant dashboard'],
      ['knk-3.jpg', 'SKP PJKNK submission form, step 1'],
      ['knk-4.jpg', 'Officer dashboard with application statistics'],
      ['knk-5.jpg', 'Account login page'],
    ],
  },
  {
    tag: 'Final Project (Thesis) · Lead Researcher',
    title: 'Sentiment Analysis of Gojek App User Reviews using LSTM',
    period: 'Nov 2025 – Apr 2026',
    highlight: { value: '93.07%', label: 'model accuracy' },
    points: [
      'Built a deep learning model to classify user sentiment from Gojek app reviews.',
      'Implemented an LSTM architecture for sequential text data.',
      'Reached 93.07% accuracy through data preprocessing and hyperparameter tuning.',
      'Handled the full workflow: scraping, labeling, modeling, evaluation, and documentation.',
    ],
    tech: ['Python', 'TensorFlow', 'LSTM', 'NLP'],
    images: [
      ['thesis-1.jpg', 'Sentiment prediction page showing a negative review result', 'doc'],
      ['thesis-2.jpg', 'Training & evaluation page with dataset upload', 'doc'],
      ['thesis-3.jpg', 'Confusion matrix for scenario 1', 'doc'],
    ],
  },
  {
    tag: 'Bangkit Capstone · Machine Learning Team',
    title: 'JKT GO! – Chatbot Tourism App',
    period: 'Oct 2024 – Dec 2024',
    description: [
      'JKT GO! is a chatbot-based application that helps tourists and locals explore Jakarta. The chatbot gives real-time tourist recommendations, hotel information, ticket prices, and location ratings, and a sidebar shows the latest news, discounts, and events in Jakarta.',
      'My role (Machine Learning): built recommendation models for tourism and hotels with TensorFlow using numerical and categorical data. Preprocessing used Label Encoding and MinMaxScaler. The neural network uses embedding layers and L2 regularization, trained with binary cross-entropy loss and the Adam optimizer to estimate popularity, with Dropout to prevent overfitting. Recommendations combine model predictions with filters such as price, rating, and category, and text preprocessing extracts category, price, rating, and region from user input.',
    ],
    tech: ['TensorFlow', 'Recommender System', 'NLP', 'Python'],
    images: [['jktgo-1.jpg', 'JKT GO! app screens: splash, home, chatbot, recommendations, and destination detail', 'doc']],
  },
  {
    tag: 'Information System Final Project',
    title: 'SITA IT – UI/UX Design',
    period: 'Jan 2024 – May 2024',
    points: [
      'Designed the UI/UX for SITA (Sistem Informasi Tugas Akhir) Teknik Informatika.',
      'Designed the logo used as the system identifier.',
      'Completed activity diagrams based on use case and sequence diagram designs.',
    ],
    tech: ['Figma', 'UI/UX', 'UML'],
    images: [['web-sita.jpg', 'SITA Teknik Informatika UI design']],
  },
]

export const designWorks = [
  { type: 'web', file: 'web-getsayur.jpg', title: 'Get Sayur', desc: 'Fresh vegetable store website' },
  { type: 'web', file: 'web-fleurs.jpg', title: 'Atelier Fleurs du Passé', desc: 'Flower event website' },
  { type: 'web', file: 'web-sita.jpg', title: 'SITA Teknik Informatika', desc: 'Final project information system' },
  { type: 'web', file: 'web-hotel.jpg', title: 'Hotel Website', desc: 'Room listings and booking' },
  { type: 'graphic', file: 'design-fleurs.jpg', title: 'Fleurs du Passé', desc: 'Event poster' },
  { type: 'graphic', file: 'design-getsayur.jpg', title: 'Welcome to Get Sayur', desc: 'Infographic' },
  { type: 'graphic', file: 'design-artcraft.jpg', title: 'Art Craft Event', desc: 'Event poster' },
  { type: 'graphic', file: 'design-mentalhealth.jpg', title: 'Mental Health is Priority', desc: 'Infographic' },
  { type: 'graphic', file: 'design-salon.jpg', title: 'Salon Sensational', desc: 'Loyalty program flyer' },
  { type: 'graphic', file: 'design-fleksibel.jpg', title: 'Fleksibel Catering', desc: 'Menu flyer' },
  { type: 'graphic', file: 'design-jktgo.jpg', title: 'JKT GO!', desc: 'App promotion poster' },
  { type: 'graphic', file: 'design-lifeatbangkit.jpg', title: '#lifeatbangkit', desc: 'Social media post' },
]

export const organizations = [
  {
    role: 'PIC of Public Relations Division',
    org: 'Webinar Design HMIF 2024',
    period: 'Aug 2024 – Sep 2024',
    points: [
      'Led the Public Relations Division and coordinated internal and external communications.',
      'Managed communication between the committee, participants, and speakers to keep the event running smoothly.',
      'Developed social media content and captions for promotional flyers.',
    ],
    images: [
      ['webinar-1.jpg', 'Webinar Design HMIF 2024 committee'],
      ['webinar-2.jpg', 'Webinar Design HMIF 2024 certificate'],
    ],
  },
  {
    role: 'Member, Public Relations Division',
    org: 'HMIF Universitas Sriwijaya',
    period: 'Jan 2024 – Nov 2024',
    points: [
      'Compiled relevant and engaging information materials.',
      'Acted as the main point of contact for questions, comments, and complaints from students.',
      'Managed official social media accounts.',
    ],
    images: [],
  },
  {
    role: 'Sponsorship Section Member',
    org: 'IF Fest 2024 & SRIFOTON HMIF Unsri',
    period: 'Mar 2024 – Nov 2024',
    points: [
      'Identified and contacted potential sponsors to support the event.',
      'Acted as the main point of contact between sponsors and the committee.',
      'Helped develop strategies to reach sponsorship targets.',
    ],
    images: [
      ['iffest-1.jpg', 'IF Fest 2024 stage'],
      ['iffest-2.jpg', 'IF Fest 2024 committee'],
    ],
  },
  {
    role: 'Creative Team',
    org: 'Informatics Engineering Accreditation',
    period: 'Sep 2023 – Dec 2023',
    points: [
      'Designed the visual wall magazine (mading) and collected data for its content.',
      'Prepared the budget plan for producing the mading.',
      'Coordinated and collaborated with the team.',
    ],
    images: [],
  },
  {
    role: 'Freelancer, Seminar Event',
    org: 'Technology Euphoria 2022 · Unsri',
    period: '2022',
    points: [
      'Responsible for reporting goods used during the activity.',
      'Organized the process during the activity.',
      'Managed attendance of the committee and participants.',
      'Coordinated and collaborated with the team.',
    ],
    images: [
      ['euphoria-1.jpg', 'Technology Euphoria 2022 certificate'],
      ['euphoria-2.jpg', 'Technology Euphoria 2022 seminar'],
    ],
  },
  {
    role: 'Administration Division Staff',
    org: 'Volunteer · Fasilkom Games 2022',
    period: '2022',
    points: [
      'Prepared documents and authorization letters for activities and room loans.',
      'Organized logistics such as sports equipment, fixtures, attributes, and administrative supplies.',
      'Managed attendance of the committee and participants.',
      'Assisted in supervising event implementation.',
    ],
    images: [
      ['fasilkom-1.jpg', 'Fasilkom Games 2022 certificate'],
      ['fasilkom-2.jpg', 'Fasilkom Games 2022 committee'],
    ],
  },
]

export const skills = {
  hard: [
    'Machine Learning (LSTM, CNN)', 'Deep Learning', 'TensorFlow', 'Data Analysis', 'Python', 'Java', 'MySQL',
    'HTML & CSS', 'UI/UX Design (Figma)', 'Graphic Design', 'Content Writing', 'Microsoft Office', 'Project Operations',
  ],
  soft: [
    'Analytical Thinking', 'Effective Communication', 'Adaptability', 'Lifelong Learning', 'Leadership',
    'Team Coordination', 'Time Management & Organization', 'Stakeholder Management', 'Critical Thinking',
  ],
  tools: [
    { group: 'Design & Editing', items: ['Canva', 'CapCut', 'VN Editor', 'Snapseed', 'Adobe Lightroom'] },
    { group: 'Programming', items: ['VS Code', 'HTML5', 'MySQL', 'Figma', 'Python', 'TensorFlow'] },
    { group: 'Documents', items: ['PowerPoint', 'Word', 'Excel', 'Google Docs'] },
  ],
}

export const award = {
  title: 'Best Presenter in Peer Review Session',
  org: 'Bangkit Academy (MSIB Batch 7)',
  period: 'Dec 2024',
  points: [
    'Top individual presenter among 25+ peers for a technical Machine Learning project presented entirely in English.',
    'Recognized for clarity, technical accuracy, and the ability to explain complex AI concepts to a diverse audience.',
  ],
}

export const certifications = [
  ['Machine Learning Specialization', 'Bangkit Academy led by Google, GoTo & Traveloka', '2024'],
  ['On Boarding Peserta MAGENTA', 'Kementerian BUMN', '2025'],
  ['Sertifikat Keikutsertaan Magang Industri', 'PT Len Industri (Persero)', '2025–2026'],
  ['Machine Learning Specialization', 'Stanford & DeepLearning.AI', '2024'],
  ['TensorFlow Developer', 'DeepLearning.AI', '2024'],
  ['Build Basic Generative Adversarial Networks (GANs)', 'DeepLearning.AI', '2024'],
  ['Generative AI for Everyone', 'DeepLearning.AI', '2024'],
  ['Crash Course on Python', 'Google', '2024'],
  ['Using Python to Interact with the Operating System', 'Google', '2024'],
  ['Linear Algebra for Machine Learning and Data Science', 'DeepLearning.AI', '2024'],
  ['Unsupervised Learning, Recommenders, Reinforcement Learning', 'DeepLearning.AI', '2024'],
  ['Sequences, Time Series and Prediction', 'DeepLearning.AI', '2024'],
  ['Structuring Machine Learning Projects', 'DeepLearning.AI', '2024'],
  ['Browser-based Models with TensorFlow.js', 'DeepLearning.AI', '2024'],
  ['Device-based Models with TensorFlow Lite', 'DeepLearning.AI', '2024'],
  ['Data Pipelines with TensorFlow Data Services', 'DeepLearning.AI', '2024'],
  ['Custom Models, Layers, and Loss Functions with TensorFlow', 'DeepLearning.AI', '2024'],
  ['Custom and Distributed Training with TensorFlow', 'DeepLearning.AI', '2024'],
  ['Advanced Computer Vision with TensorFlow', 'DeepLearning.AI', '2024'],
]
