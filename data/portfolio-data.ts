export const portfolioData = {
  profile: {
    name: "Sosthène Mounsambote",
    title: "Ingénieur logiciel · IoT, Cloud & DevOps · Qualité logicielle (QA)",
    email: "sosthenemounsambote14@gmail.com",
    website: "sosthenemounsambote.com",
    phone: "+221 77 310 11 60",
    github: "github.com/sosthene14",
    summary:
      "Je transforme des besoins métier en applications web et mobiles fiables, connectées et prêtes à être déployées.",
    bio:
      "Ingénieur logiciel spécialisé en développement web et mobile, IoT et DevOps, je conçois des outils métier connectés et contribue à leur déploiement, de l’interface à l’infrastructure. Mon expérience couvre le développement full-stack, l’intégration de données IoT et l’automatisation des mises en production. Je poursuis actuellement un Master en Génie logiciel à l’IPD, après une Licence en Génie informatique.",
  },

  experiences: [
    {
      id: 1,
      period: "Depuis 2024",
      title: "Développeur Full Stack & DevOps",
      company: "GATS",
      type: "CDI",
      description:
        "Développement full-stack et mise en place de l’infrastructure d’une plateforme de gestion de stations-service, avec applications web et mobile et collecte de données IoT.",
      technologies: [
        "React",
        "Ant Design",
        "React Native",
        "Expo",
        "MQTT",
        "MongoDB",
        "K3s",
        "Nginx",
        "GitLab CI/CD",
      ],
      responsibilities: [
        "Concevoir des tableaux de bord React et Ant Design pour le suivi des stations, des cuves, des budgets, des partenaires et des tickets de ravitaillement.",
        "Développer une application React Native / Expo pour gérer les allocations de carburant par QR code, avec des parcours adaptés aux clients et aux pompistes.",
        "Intégrer les jauges connectées via MQTT pour collecter les niveaux, volumes, températures et niveaux d’eau, puis stocker les séries temporelles dans MongoDB.",
        "Déployer un cluster K3s et configurer Nginx, les certificats SSL, la conteneurisation et les pipelines GitLab CI/CD avec runners dédiés.",
        "Évaluer la sécurité des intégrations fournisseurs et formuler des recommandations de renforcement.",
      ],
      link: "",
    },
    {
      id: 2,
      period: "2023 – 2024",
      title: "Développeur Full Stack",
      company: "Rostel High Tech",
      type: "CDD",
      description:
        "Réalisation et évolution d’applications web et mobiles, de l’implémentation des interfaces à la gestion des API et des données.",
      technologies: ["React", "Express", "PostgreSQL"],
      responsibilities: [
        "Développer et faire évoluer des applications web et mobiles.",
        "Concevoir et intégrer des API REST avec Express.",
        "Modéliser et exploiter des bases de données PostgreSQL.",
        "Diagnostiquer les anomalies et livrer des correctifs.",
      ],
      link: "",
    },
    {
      id: 3,
      period: "2022 – 2023",
      title: "Développeur Full Stack",
      company: "Reaxion",
      type: "Prestataire",
      description:
        "Conception d’applications web sur mesure pour répondre aux besoins des clients de l’agence.",
      technologies: ["Next.js", "Django", "MongoDB"],
      responsibilities: [
        "Réaliser des interfaces web avec Next.js.",
        "Développer des fonctionnalités backend avec Django.",
        "Structurer et intégrer les données dans MongoDB.",
      ],
      link: "",
    },
    {
      id: 4,
      period: "2021 – 2022",
      title: "Infographiste indépendant",
      company: "Groupe TASNIM",
      type: "Freelance",
      description:
        "Création de supports de communication visuelle pour des clients locaux, en tant qu’indépendant.",
      technologies: ["Photoshop", "Illustrator"],
      responsibilities: [
        "Concevoir des affiches et des flyers adaptés aux besoins des clients.",
        "Créer des éléments d’identité visuelle.",
        "Réaliser des retouches photo et des compositions graphiques.",
      ],
      link: "",
    },
  ],

  education: [
    {
      id: 1,
      period: "2024 – présent",
      degree: "Master Génie Logiciel",
      school: "IPD — Institut Polytechnique de Dakar",
      status: "En cours",
      description:
        "Approfondissement du génie logiciel, de l’architecture des applications et des pratiques Agile et DevOps.",
      objectives: [
        "Maîtrise approfondie des architectures logicielles modernes",
        "Expertise en méthodologies Agile et DevOps",
        "Développement de solutions scalables et performantes",
        "Gestion de projets logiciels complexes",
      ],
    },
    {
      id: 2,
      period: "2021 – 2024",
      degree: "Licence Génie Informatique",
      school: "UNIPRO — Univers Professionnelle",
      status: "Obtenu",
      description:
        "Formation en programmation, bases de données, réseaux et développement d’applications.",
      objectives: [
        "Fondamentaux de la programmation et des algorithmes",
        "Conception et gestion de bases de données",
        "Développement d'applications web",
        "Notions de réseaux et de systèmes d'exploitation",
      ],
    },
  ],

  skills: {
    frontend: [
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "JavaScript", level: 90 },
      { name: "HTML / CSS", level: 95 },
    ],
    backend: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 85 },
      { name: "Django", level: 75 },
      { name: "Spring Boot", level: 70 },
    ],
    databases: [
      { name: "PostgreSQL", level: 80 },
      { name: "MongoDB", level: 80 },
    ],
    devops: [
      { name: "Docker", level: 85 },
      { name: "Git / GitHub", level: 90 },
      { name: "Nginx", level: 75 },
      { name: "AWS / GCP / Azure", level: 75 },
    ],
  },

  // Catégories de compétences (niveau sur une échelle de 5)
  skillCategories: [
    {
      id: "langages",
      label: "Langages",
      icon: "code",
      items: [
        { name: "TypeScript", mono: "TS", color: "#3178C6", level: 4, icon: "si:SiTypescript" },
        { name: "JavaScript", mono: "JS", color: "#F7DF1E", level: 4, icon: "si:SiJavascript" },
        { name: "Python", mono: "Py", color: "#3776AB", level: 4, icon: "si:SiPython" },
        { name: "SQL", mono: "SQL", color: "#5b9bf3", level: 4, icon: "" },
        { name: "Java", mono: "Jv", color: "#E76F00", level: 3, icon: "fa:FaJava" },
        { name: "PHP", mono: "php", color: "#777BB4", level: 3, icon: "si:SiPhp" },
        { name: "Bash", mono: ">_", color: "#4EAA25", level: 4, icon: "si:SiGnubash" },
      ],
    },
    {
      id: "frontend",
      label: "Frontend",
      icon: "monitor",
      items: [
        { name: "React", mono: "Re", color: "#61DAFB", level: 4, icon: "si:SiReact" },
        { name: "Next.js", mono: "N", color: "#e8e8ec", level: 4, icon: "si:SiNextdotjs" },
        { name: "Tailwind CSS", mono: "TW", color: "#38BDF8", level: 4, icon: "si:SiTailwindcss" },
        { name: "HTML5", mono: "H5", color: "#E34F26", level: 4, icon: "si:SiHtml5" },
        { name: "CSS3", mono: "C3", color: "#1572B6", level: 4, icon: "si:SiCss3" },
        { name: "Svelte", mono: "Sv", color: "#FF3E00", level: 3, icon: "si:SiSvelte" },
      ],
    },
    {
      id: "backend",
      label: "Backend",
      icon: "server",
      items: [
        { name: "Node.js", mono: "Nd", color: "#5FA04E", level: 4, icon: "si:SiNodedotjs" },
        { name: "NestJS", mono: "Ne", color: "#E0234E", level: 5, icon: "si:SiNestjs" },
        { name: "Express", mono: "ex", color: "#e8e8ec", level: 4, icon: "si:SiExpress" },
        { name: "Prisma", mono: "Pr", color: "#5b9bf3", level: 3, icon: "si:SiPrisma" },
        { name: "Drizzle", mono: "Dz", color: "#C5F74F", level: 3, icon: "si:SiDrizzle" },
        { name: "REST API", mono: "{}", color: "#5b9bf3", level: 4, icon: "" },
      ],
    },
    {
      id: "databases",
      label: "Bases de données",
      icon: "database",
      items: [
        { name: "PostgreSQL", mono: "Pg", color: "#4169E1", level: 4, icon: "si:SiPostgresql" },
        { name: "MongoDB", mono: "Mo", color: "#47A248", level: 3, icon: "si:SiMongodb" },
        { name: "MySQL", mono: "My", color: "#4479A1", level: 3, icon: "si:SiMysql" },
      ],
    },
    {
      id: "devops",
      label: "Outils & DevOps",
      icon: "wrench",
      items: [
        { name: "Docker", mono: "Dk", color: "#2496ED", level: 4, icon: "si:SiDocker" },
        { name: "Git", mono: "Git", color: "#F05032", level: 4, icon: "si:SiGit" },
        { name: "AWS", mono: "aws", color: "#FF9900", level: 4, icon: "fa:FaAws" },
        { name: "CI/CD", mono: "CI", color: "#5b9bf3", level: 4, icon: "si:SiGithubactions" },
      ],
    },
    {
      id: "methodologies",
      label: "Méthodologies",
      icon: "network",
      items: [
        { name: "Agile", mono: "Ag", color: "#5b9bf3", level: 4, icon: "si:SiJira" },
        { name: "Scrum", mono: "Sc", color: "#5b9bf3", level: 4, icon: "" },
        { name: "TDD", mono: "TDD", color: "#22c55e", level: 4, icon: "si:SiTestinglibrary" },
      ],
    },
  ],

  projects: [
    {
      id: 8,
      name: "Vidzo",
      description:
        "Plateforme web de publication multiréseau permettant de diffuser des vidéos et des photos sur TikTok, Instagram et Facebook depuis une interface unique.",
      technologies: ["Vidéo", "TikTok", "Instagram", "Facebook"],
      category: "Web Development",
      link: "https://vidzo.app/",
      image: "/vidzo.png"
    },
    {
      id: 9,
      name: "GATS Energy",
      description:
        "Plateforme de gestion des stations-service et des allocations de carburant, avec intégration de données IoT pour suivre les niveaux de cuves et les consommations.",
      technologies: ["IoT", "Gestion de flotte", "Suivi carburant", "Sécurité"],
      category: "Web Development",
      link: "",
      image: ""
    },
    {
      id: 10,
      name: "AutoDiag",
      description:
        "Solution de diagnostic automobile connecté qui transmet les anomalies détectées par des dispositifs IoT afin d’en faciliter le suivi.",
      technologies: ["IoT", "Diagnostic automobile", "Véhicules connectés"],
      category: "Web Development",
      link: "",
      image: ""
    },
    {
      id: 7,
      name: "RoxShield",
      description:
        "Plateforme de sensibilisation à la cybersécurité proposant des simulations de phishing, des formations, des quiz et le suivi de la progression.",
      technologies: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Docker"],
      category: "Web Development",
      link: "https://roxshield.com/",
      image: "/roxshield.PNG"
    },
    {
      id: 1,
      name: "ROCOLIS",
      description: "Plateforme de logistique collaborative avec suivi des opérations en temps réel.",
      technologies: ["Spring Boot", "React", "Docker", "Node.js"],
      category: "Web Development",
      link:"https://rocolis.com",
      image: "/rocolis.PNG"
    },
    {
      id: 3,
      name: "EatSafe",
      description: "Application web de gestion des opérations d’un établissement de restauration.",
      technologies: ["Django", "React", "PostgreSQL"],
      category: "Web Development",
      link:"http://eatsafe.pro",
      image: "/eatsafe.PNG"
    },
  ],
}
