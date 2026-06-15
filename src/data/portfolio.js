export const stats = [
  { label: "Internships Completed", value: "3+" },
  { label: "Projects Built", value: "6+" },
  { label: "Technologies Used", value: "14+" }
];

export const contact = {
  email: "kazisaklain4@gmail.com",
  github: "https://github.com/saklainkazi",
  linkedin: "https://www.linkedin.com/in/saklain-kazi-247ab02b6/"
};

export const skills = [
  {
    category: "Programming",
    items: [
      { name: "Python", level: "Advanced", projects: ["AI Lawyer", "Phishing Detection", "Diet Recommendation"] },
      { name: "JavaScript", level: "Intermediate", projects: ["E-commerce Website", "Modern Dictionary"] },
      { name: "SQL", level: "Intermediate", projects: ["Government Data Visualization"] }
    ]
  },
  {
    category: "Web Development",
    items: [
      { name: "HTML", level: "Advanced", projects: ["E-commerce Website", "Modern Dictionary"] },
      { name: "CSS", level: "Advanced", projects: ["E-commerce Website", "Modern Dictionary"] },
      { name: "Node.js", level: "Intermediate", projects: ["E-commerce Website"] },
      { name: "MongoDB", level: "Intermediate", projects: ["E-commerce Website", "AI Lawyer"] }
    ]
  },
  {
    category: "AI & Data",
    items: [
      { name: "Streamlit", level: "Advanced", projects: ["AI Lawyer", "Diet Recommendation"] },
      { name: "Machine Learning", level: "Intermediate", projects: ["Phishing Detection", "Diet Recommendation"] },
      { name: "Looker Studio", level: "Intermediate", projects: ["Government Data Visualization"] },
      { name: "QGIS", level: "Intermediate", projects: ["Government Data Visualization"] }
    ]
  }
];

export const timeline = [
  "Diploma in Information Technology",
  "B.E. Information Technology",
  "AI/ML Internship",
  "Web Development Internship",
  "IIT Bombay Data Analytics Internship",
  "Final Year Project"
];

export const projects = [
  {
    title: "AI-Powered Personalized Lawyer Assistant",
    type: "AI Product",
    description:
      "A legal-tech assistant that analyzes case details, surfaces relevant laws, predicts judge questions, and generates preparation scripts.",
    stack: ["Python", "Streamlit", "Machine Learning", "MongoDB"],
    features: ["Case analysis", "Law highlighting", "Question prediction", "Preparation scripting"],
    demo: "AI analyzes a civil dispute, maps the case to legal references, and builds a court-preparation brief.",
    accent: "cyan"
  },
  {
    title: "Phishing Detection System",
    type: "Security",
    description:
      "A machine-learning system that classifies suspicious URLs and helps users understand risk signals before opening links.",
    stack: ["Python", "ML", "Scikit-learn", "Streamlit"],
    features: ["URL scanning", "Risk scoring", "Feature extraction", "Prediction summary"],
    demo: "A link is scanned, feature signals flow into a model, and a risk verdict appears with confidence.",
    accent: "rose"
  },
  {
    title: "Diet Recommendation System",
    type: "AI Wellness",
    description:
      "A personalized recommendation tool that suggests diet plans based on user profile, goals, and constraints.",
    stack: ["Python", "Streamlit", "Pandas", "ML"],
    features: ["Profile intake", "Goal mapping", "Plan generation", "Nutrition summary"],
    demo: "User goals are selected, data is processed, and a tailored meal plan is generated.",
    accent: "lime"
  },
  {
    title: "Government Data Visualization Platform",
    type: "Data Analytics",
    description:
      "A dashboard experience for transforming public datasets into readable insights, maps, and reporting views.",
    stack: ["Looker Studio", "QGIS", "SQL", "Data Visualization"],
    features: ["Interactive dashboards", "Geo visualizations", "Public data analysis", "Insight reporting"],
    demo: "Raw civic data becomes map layers, charts, and a performance dashboard.",
    accent: "cyan"
  },
  {
    title: "E-commerce Website",
    type: "Web App",
    description:
      "A modern shopping experience with product discovery, cart interactions, and clean purchase-flow design.",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
    features: ["Product catalog", "Cart flow", "Responsive UI", "Backend integration"],
    demo: "Products are filtered, added to cart, and moved through a checkout-style flow.",
    accent: "rose"
  },
  {
    title: "Modern Dictionary",
    type: "Utility App",
    description:
      "A clean dictionary application for quick word lookup, meanings, pronunciation support, and examples.",
    stack: ["HTML", "CSS", "JavaScript", "API"],
    features: ["Word lookup", "Definitions", "Audio support", "Example usage"],
    demo: "A search query triggers an API lookup and animates definitions into a readable result panel.",
    accent: "lime"
  }
];
