export const personalInfo = {
  name: "Saba",
  fullName: "Saba Gul Zakir",
  title: "AI & Machine Learning Engineer | Medical Imaging | Cybersecurity",
  typingRoles: ["Medical Imaging", "Cybersecurity", "Machine Learning"],
  intro:
    "AI and machine learning student in Rawalpindi, focused on medical imaging and cybersecurity. I published four research abstracts at GSTMC-26, including a 3rd-position paper on explainable IoT cyberattack detection, and completed internships in AI/ML, software quality assurance, and front-end development.",
  email: "sabagulzakir786@gmail.com",
  location: "Rawalpindi, Pakistan",
  resume: "/resume.pdf",
  initials: "SG",
  social: {
    github: "https://github.com/sabagulzakir",
    linkedin:
      "https://www.linkedin.com/in/saba-gul-zakir-37a553359?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "mailto:sabagulzakir786@gmail.com",
  },
};

export const about = {
  bio: "I work on machine learning for medical images and on security problems such as IoT attack detection and phishing URLs. Alongside published research at GSTMC-26, I have built academic and internship projects in classification, object detection, and applied machine learning, and I volunteer in youth and school awareness programs.",
  focus: [
    "Medical imaging and deep learning",
    "Cybersecurity and applied machine learning",
    "Research abstracts published at GSTMC-26",
  ],
  softSkills: [
    "Leadership",
    "Public speaking",
    "Teamwork",
    "Community engagement",
  ],
};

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

const placeholder = "https://github.com/sabagulzakir";

export const projectGroups = [
  {
    id: "academic",
    label: "Academic / ML",
    projects: [
      {
        id: "breast-cancer",
        title: "Breast Cancer Prediction Using Machine Learning",
        description:
          "Developed ML models using Logistic Regression, Random Forest, and SVM to classify tumors as benign or malignant. Performed data preprocessing, feature selection, and model evaluation to compare performance.",
        technologies: ["Logistic Regression", "Random Forest", "SVM"],
        github: placeholder,
        demo: placeholder,
        icon: "heart-pulse",
      },
      {
        id: "diabetes",
        title: "Diabetes Prediction and Risk Factor Analysis",
        description:
          "Built predictive models using Decision Trees, Random Forest, and Logistic Regression to identify diabetes risk. Analyzed glucose, BMI, age, and blood pressure and their relationship with diabetes.",
        technologies: ["Decision Trees", "Random Forest", "Logistic Regression"],
        github: placeholder,
        demo: placeholder,
        icon: "activity",
      },
    ],
  },
  {
    id: "internship",
    label: "Internship · Ezitech",
    projects: [
      {
        id: "yolov5",
        title: "Real-time Object Detection using YOLOv5",
        description:
          "Internship project on real-time object detection with YOLOv5.",
        technologies: ["YOLOv5"],
        github: placeholder,
        demo: placeholder,
        icon: "scan",
      },
      {
        id: "recipe",
        title: "AI-Powered Desktop Recipe Assistant",
        description:
          "Desktop assistant that uses AI to help with recipes, built during the Ezitech internship.",
        technologies: ["AI"],
        github: placeholder,
        demo: placeholder,
        icon: "utensils",
      },
      {
        id: "cyber-abuse",
        title: "Cyber Abuse Detection",
        description:
          "Machine learning project focused on detecting cyber abuse, completed at Ezitech.",
        technologies: ["Cyber Abuse"],
        github: placeholder,
        demo: placeholder,
        icon: "shield",
      },
      {
        id: "roman-urdu",
        title: "ML for Roman Urdu",
        description:
          "Applied machine learning to Roman Urdu as part of the Ezitech internship.",
        technologies: ["Roman Urdu"],
        github: placeholder,
        demo: placeholder,
        icon: "languages",
      },
      {
        id: "rice",
        title: "Rice Plant Disease Detection",
        description:
          "Detection project for rice plant disease, built during the Ezitech internship.",
        technologies: ["Rice Plant Disease"],
        github: placeholder,
        demo: placeholder,
        icon: "leaf",
      },
    ],
  },
  {
    id: "upcoming",
    label: "Upcoming",
    projects: [
      {
        id: "unet",
        title: "U-Net Brain Tumor Segmentation",
        description: "Upcoming project on brain tumor segmentation with U-Net.",
        technologies: ["U-Net"],
        github: placeholder,
        demo: placeholder,
        icon: "brain",
        upcoming: true,
      },
      {
        id: "gradcam",
        title: "Chest X-ray Grad-CAM",
        description: "Upcoming chest X-ray project using Grad-CAM for visual explanations.",
        technologies: ["Grad-CAM"],
        github: placeholder,
        demo: placeholder,
        icon: "scan",
        upcoming: true,
      },
      {
        id: "retinopathy",
        title: "Diabetic Retinopathy Grading",
        description: "Upcoming project on grading diabetic retinopathy from retinal images.",
        technologies: ["Diabetic Retinopathy"],
        github: placeholder,
        demo: placeholder,
        icon: "eye",
        upcoming: true,
      },
      {
        id: "iot-anomaly",
        title: "Healthcare IoT Anomaly Detection",
        description: "Upcoming project on anomaly detection for healthcare IoT data.",
        technologies: ["Healthcare IoT"],
        github: placeholder,
        demo: placeholder,
        icon: "wifi",
        upcoming: true,
      },
    ],
  },
];

export const experience = [
  {
    id: 1,
    role: "AI & Machine Learning Intern",
    organization: "Ezitech Institute, Rawalpindi",
    period: "Feb 2026 — May 2026",
    badge: "Very Good",
    points: [
      "Completed a 3-month internship in AI and Machine Learning.",
      "Built and deployed 5 projects: Real-time Object Detection using YOLOv5, AI-Powered Desktop Recipe Assistant, Cyber Abuse Detection, ML for Roman Urdu, and Rice Plant Disease Detection.",
      "Recognized for punctuality, strong work ethic, and high-quality work with a Very Good performance rating.",
    ],
  },
  {
    id: 2,
    role: "Software Quality Assurance Intern",
    organization: "DevelopersHub Corporation",
    period: "Mar 2026 — Apr 2026",
    badge: "Best Award",
    points: [
      "Completed a 6-week SQA internship and received a Best Award for exceptional performance and strong technical skills.",
      "Gained hands-on experience in QA processes, testing, and software quality standards.",
    ],
  },
  {
    id: 3,
    role: "Front End Development Intern",
    organization: "DevelopersHub Corporation",
    period: "Mar 2026 — Apr 2026",
    badge: "Best Award",
    points: [
      "Completed a 6-week Front End Development internship and was awarded Best Award for exceptional performance.",
      "Developed responsive web interfaces and strengthened skills in HTML, CSS, JavaScript, and modern web development.",
    ],
  },
];

export const leadership = [
  {
    id: 1,
    role: "Thematic Lead (ISA)",
    organization: "Green Youth Movement (GYM)",
    points: [
      "Currently serving in a leadership role supporting organizational coordination, team management, and youth engagement activities.",
      "Contributing to environmental awareness campaigns, community initiatives, and youth-led sustainability projects.",
      "Assisting in planning and organizing activities that promote environmental responsibility among students and young people.",
    ],
  },
  {
    id: 2,
    role: "Volunteer, School Training & Awareness",
    organization: "TAYAR Initiative",
    points: [
      "Deliver educational and awareness-based training sessions in schools.",
      "Visit schools to train students and promote awareness through interactive learning activities.",
      "Contribute to student development by supporting practical training sessions and educational initiatives.",
    ],
  },
];

export const skillGroups = [
  {
    category: "Machine Learning / Deep Learning",
    items: [
      "Python",
      "TensorFlow/Keras",
      "PyTorch",
      "scikit-learn",
      "XGBoost",
      "CNNs",
      "Transfer Learning",
      "YOLOv5",
      "Explainable AI",
    ],
  },
  {
    category: "Medical Imaging",
    items: ["MRI classification", "Vision Transformers", "Hybrid CNN-Transformer models"],
  },
  {
    category: "Cybersecurity & Data",
    items: ["IoT attack detection", "Phishing detection", "pandas", "NumPy"],
  },
  {
    category: "Web & QA",
    items: ["HTML", "CSS", "JavaScript", "Software testing", "QA processes"],
  },
  {
    category: "Soft skills",
    items: ["Leadership", "Public speaking", "Teamwork", "Community engagement"],
  },
];

export const awards = [
  {
    id: 1,
    title: "3rd Position, GSTMC-26",
    detail: "IoT Cyberattack Detection research",
  },
  {
    id: 2,
    title: "Best Award, DevelopersHub",
    detail: "Software Quality Assurance",
  },
  {
    id: 3,
    title: "Best Award, DevelopersHub",
    detail: "Front End Development",
  },
  {
    id: 4,
    title: "Very Good performance rating",
    detail: "Ezitech internship",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "leadership", label: "Leadership" },
  { id: "skills", label: "Skills" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];
