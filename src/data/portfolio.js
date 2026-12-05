export const profile = {
  name: 'Azmeel Naim Bin Shahrul Nezam',
  shortName: 'Azmeel Naim',
  headline: 'AI & Technology Practitioner',
  location: 'Malaysia',
  email: 'azmeellnaim@gmail.com',
  github: 'https://github.com/azmeeln',
  linkedin: 'https://www.linkedin.com/in/azmeel-naim-a13b1a198/',
  instagram: '',
  summary:
    'I am an Artificial Intelligence student and technology practitioner with a practical foundation in computer systems and networking. I enjoy exploring how technology works, experimenting with AI and machine learning, and adapting to new tools and challenges.',
  extendedAbout:
    'My journey began with Computer Systems and Networking, where I developed an interest in infrastructure, troubleshooting and the way technology connects people and organisations. I am now pursuing a degree focused on Artificial Intelligence, with hands-on work spanning machine learning, natural language processing, computer vision and data analytics. Outside the classroom, I have gained experience through an international data science programme, professional event operations, student leadership and university sports.',
};

export const stats = [
  { value: '3.41', label: 'Degree CGPA' },
  { value: '3.76', label: 'Diploma CGPA' },
  { value: '05', label: 'IBM SkillsBuild courses' },
  { value: '2026', label: 'Japan GPBL' },
];

export const skillGroups = [
  {
    title: 'AI & Machine Learning',
    intro: 'Research and model-building foundations',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Natural Language Processing', 'ANN', 'BiLSTM', 'Computer Vision'],
  },
  {
    title: 'Programming & Development',
    intro: 'Building, scripting and prototyping',
    skills: ['Python', 'JavaScript', 'HTML', 'CSS', 'React'],
  },
  {
    title: 'Data & Analytics',
    intro: 'Working with data and learning workflows',
    skills: ['Data Preprocessing', 'Data Analysis', 'Big Data', 'Power BI', 'Scikit-learn'],
  },
  {
    title: 'Tools & Frameworks',
    intro: 'Tools used in coursework and experiments',
    skills: ['TensorFlow', 'Keras', 'Google Colab', 'Git', 'GitHub', 'VS Code'],
  },
  {
    title: 'Systems & Networking',
    intro: 'A practical foundation from vocational study and IT exposure',
    skills: ['Computer Systems', 'Computer Networking', 'Server Configuration', 'Troubleshooting'],
  },
  {
    title: 'Design & Productivity',
    intro: 'Communication and supporting materials',
    skills: ['Canva', 'Event Visual Design'],
  },
];

export const projects = [
  {
    id: 'munggpt',
    number: '01',
    name: 'MunGPT',
    category: 'Final-Year Project · Healthcare AI',
    short: 'AI-powered healthcare chatbot research platform comparing rule-based, TF-IDF and semantic RAG retrieval.',
    image: '/assets/images/munggpt-landing.png',
    tags: ['Python', 'NLP', 'Retrieval', 'RAG', 'FastAPI', 'Semantic Search'],
    description:
      'AI Chatbot Development for Healthcare Systems is a research-based final-year project. It explores three approaches to context-aware healthcare question answering: a rule-based engine, TF-IDF document retrieval and semantic retrieval-augmented generation (RAG). The platform is built as a live API service with an interactive web interface rather than a single static trained model.',
    details: [
      'Three retrieval approaches compared: rule-based, TF-IDF and semantic RAG.',
      'Live-API architecture: a FastAPI backend serving an interactive web frontend.',
      'Research focus: accurate, context-aware healthcare communication.',
      'Poster and project summary document the workflow and scope.',
    ],
    documents: [
      { label: 'View FYP poster', href: '/assets/documents/MunGPT-FYP-Poster.pdf' },
      { label: 'Open live app', href: 'https://mungpt.netlify.app' },
      { label: 'View on GitHub', href: 'https://github.com/azmeeln/mungpt' },
    ],
  },
  {
    id: 'hydrashield-x',
    number: '02',
    name: 'HydraShield X',
    category: 'Cybersecurity · Research Suite',
    short: 'Integrated cybersecurity research suite: defensive scanning, network monitoring and DDoS detection.',
    image: '/assets/images/hydrashield-banner.png',
    tags: ['Python', 'Cybersecurity', 'FastAPI', 'Network Monitoring', 'DDoS Detection'],
    description:
      'HydraShield X is an integrated cybersecurity research suite. A defensive module provides website security scanning, security scoring, network monitoring, DDoS detection and reports, while a consenting-agent research coordinator runs a fixed, bounded task set through explicitly installed, revocable agents.',
    details: [
      'Defensive scanning, security scoring and network monitoring.',
      'DDoS detection with defensive mitigation and reporting.',
      'Coordinator-and-agent architecture with allowlists and hard limits.',
      'Agents are explicitly installed, authenticated and revocable.',
    ],
    documents: [{ label: 'View on GitHub', href: 'https://github.com/azmeeln/hydrashield-x' }],
  },
  {
    id: 'smartbiz-ai',
    number: '03',
    name: 'SmartBiz AI',
    category: 'AI · Business Application',
    short: 'Intelligent customer enquiry management system with AI classification and reply drafting.',
    image: '/assets/images/smartbiz-banner.png',
    tags: ['JavaScript', 'n8n', 'AI', 'Automation', 'Web'],
    description:
      'SmartBiz AI is an intelligent customer enquiry management system. A web form captures enquiries and sends them to an n8n automation workflow, where AI (DeepSeek) classifies the enquiry, drafts a suggested reply and stores the record for human review.',
    details: [
      'Web enquiry form feeding an n8n automation workflow.',
      'AI classification of customer enquiries.',
      'Draft reply generation kept as a suggestion for human review.',
      'Records persisted to an n8n data table.',
    ],
    documents: [{ label: 'View on GitHub', href: 'https://github.com/azmeeln/smartbiz-ai-azm01' }],
  },
  {
    id: 'child-care',
    number: '04',
    name: 'Child Care Management System',
    category: 'Capstone · Application',
    short: 'A child-care management application prepared for Kota Bharu Autism Centre.',
    image: '/assets/images/childcare-showcase.png',
    tags: ['Capstone Project', 'Application Development'],
    description:
      'A capstone project delivering a child-care management application for Kota Bharu Autism Centre. The project is listed in the portfolio; implementation details, technology stack and screenshots will be added from the project materials before the public case study is expanded.',
    details: [
      'Project context: child-care management for Kota Bharu Autism Centre.',
      'Detailed feature list and technology stack are pending project documentation.',
    ],
    documents: [],
  },
  {
    id: 'roomsy',
    number: '05',
    name: 'Roomsy',
    category: 'Mobile · Application Development',
    short: 'Flutter room and hostel booking app with browsing, booking and wishlist.',
    image: '/assets/images/roomsy-banner.png',
    tags: ['Flutter', 'Dart', 'Mobile', 'Booking'],
    description:
      'Roomsy is a cross-platform room and hostel booking app built with Flutter, developed as a mobile application development project. It covers sign-up and login, browsing rooms and hostels, booking with a bookings view, a wishlist and profile management.',
    details: [
      'Customer sign-up and login.',
      'Browse hostel and room listings.',
      'Book a room and view your bookings.',
      'Wishlist and customer profile management.',
    ],
    documents: [{ label: 'View on GitHub', href: 'https://github.com/azmeeln/roomsy' }],
  },
  {
    id: 'tv-scheduling',
    number: '06',
    name: 'TV Scheduling Genetic Algorithm',
    category: 'Evolutionary Computing · AI',
    short: 'Genetic algorithm that schedules TV programmes against a ratings dataset, via Streamlit.',
    image: '/assets/images/tv-scheduling-dashboard.png',
    tags: ['Python', 'Genetic Algorithm', 'Evolutionary Computing', 'Streamlit'],
    description:
      'An evolutionary computing project that schedules TV programmes against a ratings dataset using a genetic algorithm. Fitness, selection, crossover and mutation are tuned for schedule quality, and the whole solution is exposed through an interactive Streamlit interface.',
    details: [
      'Genetic algorithm applied to a real scheduling problem.',
      'Ratings dataset drives schedule fitness.',
      'Interactive Streamlit interface for exploring schedules.',
    ],
    documents: [{ label: 'View on GitHub', href: 'https://github.com/azmeeln/tv-scheduling-genetic-algorithm' }],
  },

];

export const experience = [
  {
    period: 'Mar 2025 – Sep 2026',
    role: 'Service Crew',
    organisation: 'Nasi Lemak Bawah Pokok',
    type: 'Work experience',
    description: 'Served customers, assisted with food preparation, handled orders and maintained the dining and working areas.',
    bullets: ['Built practical teamwork, communication and time-management habits.', 'Developed customer-service skills through day-to-day operations.'],
  },
  {
    period: 'Jan 2023 – Aug 2023',
    role: 'Operations Executive',
    organisation: 'Globe Tech Services',
    type: 'Professional experience',
    description: 'Supported operational activities in an industrial and rope-access company, including technology troubleshooting and event preparation.',
    bullets: [
      'Designed event visuals and collateral for the SEARAC Annual Meeting, SEARAC Dinner, Assessor’s & Instructor’s Workshop and MRAA Annual Meeting.',
      'Communicated with participating organisations, followed up on RSVPs and supported participant coordination.',
      'Assisted with accommodation, room arrangements, event logistics and technical tasks before and during the events.',
      'Gained exposure to rope-access operations, offshore-related activities and non-destructive testing (NDT).',
    ],
    gallery: [
      '/assets/images/searac-event-gallery-1.jpg',
      '/assets/images/searac-event-gallery-2.jpg',
      '/assets/images/searac-design-materials.jpg',
      '/assets/images/searac-design-workshop.jpg',
    ],
  },
  {
    period: 'Oct 2022 – Nov 2022',
    role: 'Tearista',
    organisation: 'Tealive',
    type: 'Work experience',
    description: 'Provided customer service and handled daily beverage preparation and outlet operations.',
    bullets: ['Strengthened communication, teamwork and time management.'],
  },
  {
    period: 'Mar 2022 – Jul 2022',
    role: 'IT Intern',
    organisation: 'HeiTech Padu Berhad · HIOS',
    type: 'IT experience',
    description: 'Gained exposure to a professional IT environment, applying knowledge in server configuration, troubleshooting and computer networking.',
    bullets: ['Worked within a large-scale corporate environment.', 'Built practical workplace communication and professional discipline.'],
  },
  {
    period: 'Jun 2018 – Jan 2021',
    role: 'Clerk',
    organisation: 'Ash Shakirin Kereta Sewa',
    type: 'Work experience',
    description: 'Supported vehicle-rental operations, documentation and general office responsibilities.',
    bullets: ['Assisted with customer-related activities and administrative tasks.'],
  },
];

export const education = [
  {
    period: 'September 2023 – Present',
    title: 'Bachelor of Information Technology with Honours',
    organisation: 'Universiti Malaysia Kelantan (UMK)',
    focus: 'Artificial Intelligence',
    result: 'CGPA 3.41',
    note: 'Relevant study areas include Artificial Intelligence, Machine Learning, Big Data, Evolutionary Computing, Image Processing & Computer Vision, IoT and System Analysis & Design.',
  },
  {
    period: 'February 2018 – February 2022',
    title: 'Diploma in Information Technology',
    organisation: 'Kolej Vokasional Sungai Petani 1',
    focus: 'Computer Systems and Networking',
    result: 'CGPA 3.76 · Diploma Best Student Award',
    note: 'Study areas included network infrastructure, TCP/IP internetworking, server installation and administration, computer network security, network maintenance, programming and database fundamentals.',
  },
];

export const activities = [
  {
    title: 'Next-Gen Data Science Global PBL 2026 @ Japan',
    subtitle: 'Shibaura Institute of Technology · 31 Aug – 9 Sep 2026',
    body: 'Selected participant in a fully sponsored international programme. The resume records collaboration with participants from Malaysia, Indonesia, Thailand and Uzbekistan in a data science project environment.',
    image: '/assets/images/japan-gpbl-gallery.jpg',
    linkLabel: 'View completion certificate',
    link: '/assets/documents/Shibaura-GPBL-Certificate.pdf',
  },
  {
    title: 'IRATA SEARAC event involvement',
    subtitle: 'Amansari Residence, Johor · July 2023',
    body: 'Contributed to visual design, communication, participant coordination, logistics and technical preparation across several industry events held alongside IRATA SEARAC activities.',
    image: '/assets/images/searac-event-gallery-2.jpg',
  },
  {
    title: 'Student leadership & media crew',
    subtitle: 'PERMISWA · Faculty SST Club · PESKO / CONVEX',
    body: 'Served as External Relations Exco (Exco Hubungan Luar) under PERMISWA, Sports Exco under Faculty SST Club and Media Crew for PESKO / CONVEX.',
    image: '/assets/images/pesko-event-gallery-2.jpg',
  },
  {
    title: 'University futsal representative',
    subtitle: 'University sports',
    body: 'Represented the university in futsal and recorded tournament placements including 1st- and 3rd-place finishes.',
    image: '/assets/images/futsal-team.jpg',
  },
];

export const achievements = [
  { value: '3.76', label: 'Diploma CGPA', detail: 'Diploma Best Student Award' },
  { value: 'Top 5', label: 'Top Coders Malaysia', detail: 'University-level competition, as listed in the resume' },
  { value: '1st / 3rd', label: 'Futsal placements', detail: 'Tournament podium finishes' },
  { value: '2026', label: 'Japan GPBL', detail: 'Selected participant · Shibaura Institute of Technology' },
];

export const certificates = [
  {
    title: 'Get started developing agents in Microsoft Foundry',
    issuer: 'Microsoft Applied Skills',
    date: '5 December 2026',
    image: '/assets/certificates/microsoft-learn-foundry-agents.jpg',
    pdf: '/assets/certificates/microsoft-learn-foundry-agents.pdf',
    verify: 'https://learn.microsoft.com/en-us/users/azmeelnaim-9637/credentials/applied-skill/get-started-developing-agents-in-microsoft-foundry',
  },
  {
    title: 'Data Analytics for Machine Learning',
    issuer: 'IBM SkillsBuild',
    date: '22 November 2026',
    image: '/assets/certificates/ibm-data-analytics-for-ml.jpg',
    pdf: '/assets/certificates/ibm-data-analytics-for-ml.pdf',
    verify: 'https://www.credly.com/badges/a62d56a4-a041-46b3-a361-0df70ee8b99a',
  },
  {
    title: 'Machine Learning Methods and Tools',
    issuer: 'IBM SkillsBuild',
    date: '22 November 2026',
    image: '/assets/certificates/ibm-machine-learning-methods-tools.jpg',
    pdf: '/assets/certificates/ibm-machine-learning-methods-tools.pdf',
    verify: 'https://www.credly.com/badges/3efe9bf3-68e6-4a5a-b0fa-8bd33bf0c674',
  },
  {
    title: 'Supervised Learning Methods',
    issuer: 'IBM SkillsBuild',
    date: '22 November 2026',
    image: '/assets/certificates/ibm-supervised-learning-methods.jpg',
    pdf: '/assets/certificates/ibm-supervised-learning-methods.pdf',
    verify: 'https://www.credly.com/badges/f0968808-e508-4905-91cf-c5301e9f9755',
  },
  {
    title: 'Natural Language Processing',
    issuer: 'IBM SkillsBuild',
    date: '23 November 2026',
    image: '/assets/certificates/ibm-natural-language-processing.jpg',
    pdf: '/assets/certificates/ibm-natural-language-processing.pdf',
    verify: 'https://www.credly.com/badges/3ddac820-fa6f-4426-a7c7-b17d28ed30c7',
  },
  {
    title: 'Unsupervised Learning Methods',
    issuer: 'IBM SkillsBuild',
    date: '23 November 2026',
    image: '/assets/certificates/ibm-unsupervised-learning-methods.jpg',
    pdf: '/assets/certificates/ibm-unsupervised-learning-methods.pdf',
    verify: 'https://www.credly.com/badges/18842e3e-e355-4846-b4a5-5f7154ad93fb',
  },
  {
    title: 'Appointment as External Relations Exco',
    issuer: 'PERMISWA · Session 2025/2026',
    date: '2025/2026 session',
    image: '/assets/certificates/permiswa-exco-appointment.jpg',
    pdf: '',
    verify: '',
  },
  {
    title: 'Global Project-Based Learning Programme',
    issuer: 'Shibaura Institute of Technology, Japan',
    date: '9 September 2026',
    image: '/assets/certificates/shibaura-gpbl-completion.jpg',
    pdf: '/assets/documents/Shibaura-GPBL-Certificate.pdf',
    verify: '',
  },
];

export const gallery = [
  { title: 'Japan GPBL', subtitle: 'Shibaura Institute of Technology', image: '/assets/images/japan-gpbl-gallery.jpg', category: 'International' },
  { title: 'IRATA SEARAC', subtitle: 'Industry event operations · Johor', image: '/assets/images/searac-event-gallery-1.jpg', category: 'Professional' },
  { title: 'SEARAC event design', subtitle: 'Selected event collateral', image: '/assets/images/searac-design-materials.jpg', category: 'Professional' },
  { title: 'PESKO / CONVEX', subtitle: 'Media crew activities', image: '/assets/images/pesko-event-gallery-1.jpg', category: 'Leadership' },
  { title: 'University futsal', subtitle: 'PERMISWA team', image: '/assets/images/futsal-team.jpg', category: 'Sports' },
  { title: 'Konvensyen Belia Selangor', subtitle: '30 September 2025', image: '/assets/images/konvensyen-belia-selangor.jpg', category: 'Events' },
];
