export const personalInfo = {
  name: "Saba",
  fullName: "Saba Gul Zakir",
  title: "AI & Machine Learning Engineer | Medical Imaging",
  typingRoles: ["Medical Imaging", "Machine Learning", "Deep Learning"],
  intro:
    "AI and machine learning student in Rawalpindi, focused on medical imaging. I published research abstracts at GSTMC-26 on brain MRI classification and medical image models, and built applied ML projects during my Ezitech internship.",
  email: "sabagulzakir786@gmail.com",
  location: "Rawalpindi, Pakistan",
  // BASE_URL keeps these working when the site is served from a sub-path (GitHub Pages)
  resume: `${import.meta.env.BASE_URL}CV.docx`,
  profileImage: `${import.meta.env.BASE_URL}saba.jpeg`,
  social: {
    linkedin:
      "https://www.linkedin.com/in/saba-gul-zakir-37a553359?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "mailto:sabagulzakir786@gmail.com",
  },
};

export const about = {
  bio: "I work on machine learning for medical images, including MRI, chest X-rays, and clinical risk prediction. Alongside published research at GSTMC-26, I have built academic and internship projects in classification, detection, and applied machine learning.",
  focus: [
    "Medical imaging and deep learning",
    "Applied machine learning",
    "Research abstracts published at GSTMC-26",
    "IEEE cabinet member, serving as Web Master",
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
    highlight: "3rd Position",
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
    highlight: null,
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

export const projectGroups = [
  {
    id: "medical",
    label: "Medical",
    projects: [
      {
        id: "breast-cancer",
        title: "Breast Cancer Prediction Using Machine Learning",
        description:
          "Classified tumors as benign or malignant using Logistic Regression, Random Forest, and SVM with feature selection.",
        technologies: ["Logistic Regression", "Random Forest", "SVM"],
        image:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&h=560&q=80",
      },
      {
        id: "diabetes",
        title: "Diabetes Prediction and Risk Factor Analysis",
        description:
          "Predicted diabetes risk with Decision Trees, Random Forest, and Logistic Regression using glucose, BMI, age, and blood pressure.",
        technologies: ["Decision Trees", "Random Forest", "Logistic Regression"],
        image:
          "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&h=560&q=80",
      },
      {
        id: "unet",
        title: "U-Net Brain Tumor Segmentation",
        description:
          "Segmented brain tumor regions from MRI slices using a U-Net model.",
        technologies: ["U-Net", "MRI"],
        image:
          "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=900&h=560&q=80",
      },
      {
        id: "gradcam",
        title: "Chest X-ray Grad-CAM",
        description:
          "Used Grad-CAM on chest X-rays so the regions behind each prediction can be seen.",
        technologies: ["Grad-CAM", "Chest X-ray"],
        image:
          "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&h=560&q=80",
      },
      {
        id: "retinopathy",
        title: "Diabetic Retinopathy Grading",
        description:
          "Graded diabetic retinopathy from retinal images with a deep learning model.",
        technologies: ["Medical Imaging", "Deep Learning"],
        image:
          "https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?auto=format&fit=crop&w=900&h=560&q=80",
      },
    ],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    projects: [
      {
        id: "yolov5",
        title: "Real-time Object Detection using YOLOv5",
        description: "Real-time object detection built with YOLOv5 during the Ezitech internship.",
        technologies: ["YOLOv5"],
        image:
          "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&h=560&q=80",
      },
      {
        id: "recipe",
        title: "AI-Powered Desktop Recipe Assistant",
        description:
          "Desktop assistant that uses AI to help with recipes, built during the Ezitech internship.",
        technologies: ["AI"],
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&h=560&q=80",
      },
      {
        id: "roman-urdu",
        title: "ML for Roman Urdu",
        description: "Applied machine learning to Roman Urdu as part of the Ezitech internship.",
        technologies: ["Roman Urdu"],
        image:
          "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&h=560&q=80",
      },
      {
        id: "rice",
        title: "Rice Plant Disease Detection",
        description:
          "Detected rice plant disease from images during the Ezitech internship.",
        technologies: ["Computer Vision"],
        image:
          "https://images.unsplash.com/photo-1536304993881-ff8e7eb0c803?auto=format&fit=crop&w=900&h=560&q=80",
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
      "Built and deployed applied AI and ML projects: Real-time Object Detection using YOLOv5, AI-Powered Desktop Recipe Assistant, ML for Roman Urdu, and Rice Plant Disease Detection.",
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
    id: 0,
    role: "Web Master, Cabinet Member",
    organization: "IEEE",
    icon: "web",
    points: [
      "Currently serving on the IEEE cabinet as Web Master, responsible for the website and online presence.",
      "Keep the website up to date with events, announcements, and team information.",
      "Work with fellow cabinet members to promote workshops, seminars, and technical events online.",
    ],
  },
  {
    id: 1,
    role: "Thematic Lead (ISA)",
    icon: "leaf",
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
    icon: "school",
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
    category: "Data Science & Analytics",
    items: ["pandas", "NumPy", "Data preprocessing", "Feature selection", "Model evaluation"],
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
    detail: "Brain Tumor Classification from MRI Images research",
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
