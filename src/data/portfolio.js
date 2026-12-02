export const personalInfo = {
  name: "Saba",
  fullName: "Saba Gul Zakir",
  title: "Software Developer",
  typingRoles: [
    "Computer Science Student",
    "Machine Learning Researcher",
    "Deep Learning Developer",
    "AI & Computer Vision",
  ],
  intro:
    "Computer Science student at Kohsar University Murree. I work on machine learning, medical imaging, and applied AI — with research abstracts published at GSTMC-26.",
  email: "sabagulzakir786@gmail.com",
  location: "Murree, Pakistan",
  profileImage: "/saba.jpeg",
  social: {
    github: "https://github.com/sabagulzakir",
    linkedin:
      "https://www.linkedin.com/in/saba-gul-zakir-37a553359?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "mailto:sabagulzakir786@gmail.com",
  },
};

export const about = {
  bio: "I'm a Computer Science student at Kohsar University Murree (2023–present). My work covers deep learning for medical images, machine learning on clinical and security data, and web development. I presented four research abstracts at GSTMC-26, including a 3rd-position paper on explainable IoT cyberattack detection.",
  education: {
    degree: "Bachelor of Science in Computer Science",
    university: "Kohsar University Murree",
    period: "2023 — Present",
    gpa: "3.72",
  },
  careerGoals:
    "Finish my degree, extend this research into fuller papers and open-source projects, and join a team where I can apply machine learning and software engineering to real products.",
  personalSkills: [
    "Problem Solving",
    "Team Collaboration",
    "Time Management",
    "Technical Writing",
    "Debugging",
    "Self-directed Learning",
  ],
};

export const skills = [
  { name: "C++ Programming", level: 85, category: "Programming" },
  { name: "JavaScript", level: 85, category: "Programming" },
  { name: "Machine Learning", level: 82, category: "AI & ML" },
  { name: "Artificial Intelligence", level: 80, category: "AI & ML" },
  { name: "Deep Learning", level: 82, category: "AI & ML" },
  { name: "Computer Vision", level: 80, category: "AI & ML" },
  { name: "Natural Language Processing (NLP)", level: 74, category: "AI & ML" },
  { name: "Data Science & Analytics", level: 78, category: "Data" },
  { name: "Web Development", level: 84, category: "Development" },
  { name: "Frontend & Backend Development", level: 80, category: "Development" },
  { name: "Database Management (MongoDB, SQL)", level: 82, category: "Development" },
];

export const research = [
  {
    id: 1,
    title:
      "Transfer Learning with ResNet50 for Multi-Class Brain Tumor Classification from MRI Images",
    venue: "GSTMC-26",
    status: "Abstract Published",
    highlight: null,
    summary:
      "Applied an ImageNet-pretrained (frozen) ResNet50 to classify brain MRI scans into 4 classes: glioma, meningioma, pituitary tumor, and no tumor.",
    metrics: [
      { label: "Test accuracy", value: "82.81%" },
      { label: "Macro F1", value: "0.8246" },
      { label: "Held-out set", value: "1,600 images" },
    ],
  },
  {
    id: 2,
    title:
      "An Explainable Deep Learning Framework for Multi-Class IoT Cyberattack Detection Using Network Traffic Features",
    venue: "GSTMC-26",
    status: "Abstract Published",
    highlight: "3rd Position",
    summary:
      "Built a deep neural network (128 → 64 → 32, BatchNorm, Dropout) for 29-class IoT attack detection on a CICIoT2023 subset of 14,164 samples.",
    metrics: [
      { label: "Test accuracy", value: "78.93%" },
      { label: "Weighted F1", value: "74.57%" },
      { label: "Classes", value: "29" },
    ],
  },
  {
    id: 3,
    title:
      "Evaluating Machine Learning Models for Phishing URL Detection: An Empirical Study on Lexical URL Features",
    venue: "GSTMC-26",
    status: "Abstract Published",
    highlight: null,
    summary:
      "Compared Logistic Regression, Random Forest, and XGBoost on 14 lexical URL features across 2,488 URLs.",
    metrics: [
      { label: "Logistic Regression", value: "82%" },
      { label: "Random Forest", value: "86%" },
      { label: "XGBoost", value: "82.56%" },
    ],
  },
  {
    id: 4,
    title:
      "Convolutional Neural Networks, Vision Transformers and Hybrid Models in Medical Image Analysis: A Review",
    venue: "GSTMC-26",
    status: "Abstract Published",
    highlight: null,
    summary:
      "Reviewed 30+ studies (2022–2025) comparing CNNs, Vision Transformers, and hybrid CNN-Transformer designs across classification, segmentation, and registration. Identified gaps in external validation, benchmarking, and class imbalance.",
    metrics: [
      { label: "Studies", value: "30+" },
      { label: "Years", value: "2022–2025" },
    ],
  },
];

export const projects = [
  {
    id: 6,
    title: "Skin Cancer (Melanoma) Detection using EfficientNet",
    description:
      "Fine-tuned a pretrained EfficientNet-B0 on HAM10000 dermoscopy images to classify 7 skin lesion types. Used class-weighting and augmentation for imbalance, and evaluated with macro F1 and a confusion matrix.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
    technologies: ["EfficientNet-B0", "HAM10000", "Transfer Learning"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "scan",
  },
  {
    id: 7,
    title: "Chest X-Ray Pneumonia and COVID-19 Detection with Grad-CAM",
    description:
      "Built a DenseNet121 transfer-learning pipeline to classify chest X-rays into Normal, Pneumonia, and COVID-19. Grad-CAM heatmaps show the regions driving each prediction for clinical interpretability.",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&h=400&fit=crop",
    technologies: ["DenseNet121", "Grad-CAM", "Computer Vision"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "activity",
  },
  {
    id: 8,
    title: "Brain Tumor Segmentation using U-Net",
    description:
      "Implemented a U-Net to segment tumor regions from MRI slices (BraTS / Kaggle LGG). Evaluated with Dice coefficient and IoU — a segmentation follow-up to the ResNet50 classification study.",
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
    technologies: ["U-Net", "MRI", "Dice / IoU"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "brain",
  },
  {
    id: 9,
    title: "Heart Disease Prediction and Feature Importance",
    description:
      "Trained Logistic Regression, Random Forest, and XGBoost on the UCI/Cleveland heart disease dataset. Used SHAP to explain how cholesterol, chest pain type, age, and max heart rate drive risk.",
    image:
      "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=600&h=400&fit=crop",
    technologies: ["XGBoost", "SHAP", "UCI Cleveland"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "heart",
  },
  {
    id: 10,
    title: "Chronic Kidney Disease Prediction",
    description:
      "Built SVM, Random Forest, and KNN classifiers on clinical lab data, with missing-value imputation and feature selection. Compared models using ROC-AUC, precision, and recall.",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&h=400&fit=crop",
    technologies: ["SVM", "Random Forest", "ROC-AUC"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "droplets",
  },
  {
    id: 1,
    title: "Bank Management System",
    description:
      "Desktop application for managing customer accounts, transactions, and basic banking operations.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
    technologies: ["C++", "File I/O", "OOP"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "landmark",
  },
  {
    id: 2,
    title: "2048 Game in SFML",
    description:
      "2048 puzzle game with score tracking and keyboard controls, built with SFML in C++.",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop",
    technologies: ["C++", "SFML", "Game Dev"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "gamepad2",
  },
  {
    id: 3,
    title: "Sports Club Database",
    description:
      "Database design and SQL implementation for club members, events, and registrations.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop",
    technologies: ["SQL", "MySQL", "ER Diagrams"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "database",
  },
  {
    id: 4,
    title: "Binary to Decimal Converter",
    description:
      "Web tool to convert between binary, decimal, hexadecimal, and octal with input validation.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
    technologies: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "binary",
  },
  {
    id: 5,
    title: "AI Healthcare Workflow System",
    description:
      "Course project exploring workflow steps for healthcare scheduling and patient data handling.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
    technologies: ["Python", "React", "ML Basics"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "heart-pulse",
  },
];

export const timeline = [
  {
    id: 2,
    type: "research",
    title: "Four research abstracts",
    organization: "GSTMC-26",
    period: "2026",
    description:
      "Abstracts on ResNet50 brain-tumor classification, explainable IoT attack detection (3rd position), phishing URL detection, and a review of CNNs, Vision Transformers, and hybrid models in medical imaging.",
  },
  {
    id: 1,
    type: "education",
    title: "B.S. Computer Science",
    organization: "Kohsar University Murree",
    period: "2023 — Present",
    description:
      "Studying data structures, programming, databases, machine learning, and software engineering.",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
