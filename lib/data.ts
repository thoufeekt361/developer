export type Project = {
  number: string; title: string; category: string; description: string;
  stack: string[]; github: string; live?: string; symbol: string; theme: string;
};

const githubBase = "https://github.com/thoufeekt361";

export const projects: Project[] = [
  {
    number: "01", title: "Student Academic Performance Prediction", category: "MACHINE LEARNING",
    description: "A machine learning project that predicts student performance using academic features and classification models. The project explores preprocessing, SVM modelling and evaluation metrics.",
    stack: ["Python", "Pandas", "Scikit-learn", "SVM"], github: `${githubBase}/student-performance-prediction`,
    symbol: "◎", theme: "art-purple"
  },
  {
    number: "02", title: "Astronaut Health Monitoring System", category: "FULL STACK + ML",
    description: "A health monitoring concept for space missions that visualizes simulated astronaut health indicators over time and highlights readings that cross defined thresholds.",
    stack: ["MERN", "Python", "Machine Learning", "Charts"], github: `${githubBase}/Astronaut-Health-Monitoring-System`,
    symbol: "✧", theme: "art-blue"
  },
  {
    number: "03", title: "CCMS – College Management System", category: "FULL STACK DEVELOPMENT",
    description: "A college management application concept with role-based access, student management, task or status tracking and admin-focused analytics.",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB"], github: `${githubBase}/CCMS`,
    symbol: "▦", theme: "art-orange"
  },
  {
    number: "04", title: "Smart Campus", category: "WEB APPLICATION",
    description: "A smart campus web application concept designed to bring useful campus information and digital services into one accessible experience.",
    stack: ["HTML", "CSS", "JavaScript", "Web Development"], github: `${githubBase}/smart-campus`,
    symbol: "⌂", theme: "art-green"
  },
  {
    number: "05", title: "Calculator Web App", category: "FRONTEND DEVELOPMENT",
    description: "A simple calculator application built to practise interface design, responsive layouts and core JavaScript interactions.",
    stack: ["HTML", "CSS", "JavaScript"], github: `${githubBase}/calculator`,
    symbol: "＋", theme: "art-pink"
  }
];

export const skillGroups = [
  { title: "Programming languages", icon: "⌘", skills: ["Python", "Java", "JavaScript"] },
  { title: "Web development", icon: "⌁", skills: ["HTML", "CSS", "React", "Next.js", "Node.js", "Express.js", "MongoDB"] },
  { title: "Machine learning & AI", icon: "◈", skills: ["Machine Learning", "Artificial Intelligence", "Scikit-learn", "Pandas", "NumPy"] },
  { title: "Tools & concepts", icon: "⚙", skills: ["Git", "GitHub", "Computer Networks", "UI/UX Design", "Responsive Design"] }
];
