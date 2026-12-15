import type { ImageMetadata } from 'astro';
import planTechniqueShot from '../assets/projects/plan-technique.png';
import portfolioShot from '../assets/projects/portfolio.png';

export const about = [
  "Ingénieur diplômé de l'ESIEA, je suis développeur backend Java. Depuis 2024, j'interviens sur la supply chain de Maisons du Monde : j'ai participé au cadrage technique de l'intégration d'un nouvel OMS et à la refonte des flux autour d'une architecture événementielle sur Google Cloud, dont j'assure aussi le RUN.",
  "J'aime les systèmes lisibles et robustes : des API bien contractualisées, des flux qui résistent aux pannes et un code que l'équipe a plaisir à reprendre.",
  "Le travail d'équipe compte autant que le code : pair programming, revues techniques, formation des nouveaux arrivants. J'ai aussi présenté un projet devant la direction et une centaine de personnes.",
  "Mon expérience full stack (Angular, React) et mes projets autour de l'accessibilité (RGAA) et du numérique responsable complètent ce profil.",
];

// Section « Comment je travaille » : chaque principe s'appuie sur du vécu.
export const principles = [
  {
    title: "Aller jusqu'à la production",
    text: "Je ne m'arrête pas au merge : j'assure le RUN de ce que je construis, du diagnostic à la correction.",
  },
  {
    title: 'Concevoir pour la panne',
    text: "Des flux découplés par messages, rejouables en cas d'incident (Pub/Sub).",
  },
  {
    title: 'Tester ce que je livre',
    text: 'Tests unitaires (JUnit, Mockito, Jasmine), intégration continue et analyse de code (Jenkins, SonarQube).',
  },
  {
    title: 'Partager ce que je sais',
    text: 'Pair programming, revues techniques, formation des nouveaux arrivants.',
  },
];

export const skills = [
  { label: 'Langages', items: ['Java', 'SQL', 'TypeScript', 'JavaScript', 'Python', 'Bash'] },
  {
    label: 'Backend',
    items: [
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'API REST',
      'OpenAPI',
      'JUnit',
      'Mockito',
    ],
  },
  { label: 'Cloud', items: ['Google Cloud Platform', 'Pub/Sub', 'AWS', 'Rancher'] },
  { label: 'Données', items: ['PostgreSQL', 'Oracle', 'MariaDB', 'MongoDB', 'Redis'] },
  {
    label: 'DevOps',
    items: ['Docker', 'Kubernetes', 'GitLab CI', 'Jenkins', 'SonarQube', 'Maven', 'Rundeck'],
  },
  { label: 'Front', items: ['Angular', 'React', 'Node.js'] },
  {
    label: 'Méthodes',
    items: ['Agile Scrum', 'Kanban', 'Pair programming', 'Revue de code', 'Jira'],
  },
];

export const domains = [
  'Transport',
  'Stock',
  'Publicité',
  'Marketing',
  'Accessibilité',
  'Numérique responsable',
];

export const education = {
  school: "ESIEA, école d'ingénieurs du numérique",
  degree: "Diplôme d'ingénieur, majeure Software Engineering",
  period: '2018 - 2023',
};

export const languages = [
  { name: 'Anglais', level: 'Avancé (TOEIC 850)' },
  { name: 'Espagnol', level: 'Intermédiaire' },
];

export const interests = ['Course à pied et tennis', 'Échecs et lecture'];

// Projets personnels ; `url` : dépôt GitHub public, affiché en lien sur la carte.
export const projects: {
  name: string;
  description: string;
  stack: string[];
  url?: string;
  /** Version en ligne du projet. */
  demo?: string;
  /** Capture réelle du projet (jamais d'illustration générique). */
  image?: ImageMetadata;
  imageAlt?: string;
}[] = [
  {
    name: 'Portfolio',
    description:
      'Site développé en intégration et déploiement continus, performances (Lighthouse 100) et accessibilité prises en compte.',
    stack: ['Astro 7', 'TypeScript', 'Tailwind CSS 4', 'GitHub Actions', 'Vercel'],
    url: 'https://github.com/CraskyFr/portfolio',
    image: portfolioShot,
    imageAlt: "Capture de l'accueil du portfolio : nom, titre, accroche et photo",
  },
  {
    name: 'Plan technique',
    description:
      "Éditeur de plans pour une rénovation, dans le navigateur : il reconnaît les murs, les portes et l'échelle d'un plan importé en PDF ou en image, puis on y dessine l'électricité, la plomberie et le chauffage. Il produit le schéma unifilaire, les élévations des murs, le métré et le devis.",
    stack: ['TypeScript', 'Vite', 'Konva', 'PDF.js', 'Vercel Blob'],
    url: 'https://github.com/CraskyFr/PlanTechnique',
    demo: 'https://plan.paulbodin.fr',
    image: planTechniqueShot,
    imageAlt:
      'Capture de Plan technique : plan d’un rez-de-chaussée avec prises, éclairage, eau et chauffage, et sa légende',
  },
  {
    name: 'Mon prochain bus',
    description:
      "Application web installable qui donne le prochain bus d'un trajet quotidien. Elle croise les horaires publiés en données ouvertes (GTFS) avec le temps réel (GTFS-RT) pour afficher retards, annulations, perturbations et position des bus sur une carte, et reste utilisable hors ligne.",
    stack: [
      'JavaScript',
      'GTFS / GTFS-RT',
      'Fonctions Vercel',
      'Leaflet',
      'Python',
      'GitHub Actions',
    ],
    url: 'https://github.com/CraskyFr/bus',
  },
];
