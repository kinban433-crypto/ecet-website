import {
  Building2,
  Calculator,
  ClipboardCheck,
  Droplets,
  Landmark,
  Layers,
  Leaf,
  Route,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from 'lucide-react';

/* ---------------------------------- Brand ----------------------------------- */

export const brand = {
  name: 'ECET',
  fullName: 'Expert Civil Engineering Technologie',
  shortName: 'ECET – Bureau d’études',
  tagline:
    'Bureau d’études techniques et d’ingénierie à Casablanca : bâtiment, génie civil, structures métalliques, VRD, fluides et électricité.',
  since: 2020,
  city: 'Casablanca',
};

/* ---------------------------------- Services --------------------------------- */

export interface ServiceSlide {
  src: string;
  alt: string;
  caption: string;
}

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  slides: ServiceSlide[];
}

export const services: ServiceItem[] = [
  {
    icon: Layers,
    title: 'Étude Structure',
    description:
      'Béton armé, charpente métallique et bois : dimensionnement, plans APS, APD et DCE, modélisation 3D.',
    slides: [
      {
        src: '/images/service-structure.jpg',
        alt: 'Charpente métallique d’un bâtiment en construction, poutres et poteaux assemblés',
        caption: 'Charpente métallique, assemblages et plans d’atelier.',
      },
      {
        src: '/images/project-pont-rabat.jpg',
        alt: 'Pont de Rabat, ouvrage de franchissement et accès routiers',
        caption: 'Ouvrages d’art, calculs et suivi d’exécution.',
      },
    ],
  },
  {
    icon: Zap,
    title: 'Étude Électrique',
    description:
      'Installations électriques, notes de calcul, CPS des lots CFO et CFA, schémas et plans de distribution.',
    slides: [
      {
        src: '/images/etude-electrique.jpg',
        alt: 'Technicien en gants manipulant des câbles dans une armoire électrique',
        caption: 'Installations électriques et plans de distribution.',
      },
      {
        src: '/images/service-mep.jpg',
        alt: 'Local technique avec armoires électriques et gaines de ventilation',
        caption: 'Coordination des lots techniques et notes de calcul.',
      },
    ],
  },
  {
    icon: Droplets,
    title: 'Étude Fluides',
    description:
      'CVC, eau chaude sanitaire, réseaux d’eau potable et d’assainissement, dimensionnement des équipements.',
    slides: [
      {
        src: '/images/service-mep.jpg',
        alt: 'Réseaux CVC et gaines techniques dans un local de bâtiment',
        caption: 'CVC, plomberie et réseaux techniques.',
      },
      {
        src: '/images/etude-electrique.jpg',
        alt: 'Intervention technique sur une installation de bâtiment',
        caption: 'Notes de calcul et suivi des travaux.',
      },
    ],
  },
  {
    icon: Route,
    title: 'Lotissement & VRD',
    description:
      'Lotissements, voiries et réseaux divers, éclairage public, analyse du terrain, pistes et routes.',
    slides: [
      {
        src: '/images/service-vrd.jpg',
        alt: 'Chantier de voirie avec tranchée, buses en béton et engin de terrassement',
        caption: 'Voiries, réseaux divers et terrassements.',
      },
      {
        src: '/images/project-autoroute-a6.jpg',
        alt: 'Autoroute A6 traversant les collines marocaines',
        caption: 'Infrastructures routières et assainissement.',
      },
    ],
  },
  {
    icon: Leaf,
    title: 'Étude d’Environnement',
    description:
      'Études d’impact, approbation réglementaire et suivi du dossier jusqu’à l’acceptabilité environnementale.',
    slides: [
      {
        src: '/images/service-vrd.jpg',
        alt: 'Travaux de réseaux urbains dans un environnement résidentiel',
        caption: 'Études d’impact et accompagnement réglementaire.',
      },
      {
        src: '/images/agence-rabat.jpg',
        alt: 'Bâtiment et espaces extérieurs plantés',
        caption: 'Intégration du projet dans son environnement.',
      },
    ],
  },
  {
    icon: ClipboardCheck,
    title: 'Project Management & OPC',
    description:
      'Gestion de projet, maîtrise d’ouvrage déléguée, ordonnancement, pilotage et coordination du chantier.',
    slides: [
      {
        src: '/images/hero-engineers.jpg',
        alt: 'Ingénieurs ECET en visite de chantier, lecture de plans',
        caption: 'Pilotage de projet et suivi de chantier.',
      },
      {
        src: '/images/team-ecet.jpg',
        alt: 'Équipe d’ingénieurs et de cadres du bureau d’études ECET',
        caption: 'Coordination des phases et des intervenants.',
      },
    ],
  },
  {
    icon: Calculator,
    title: 'Chiffrage & Métrés',
    description:
      'Quantification des travaux, chiffrage des coûts, vérification des décomptes et optimisation budgétaire.',
    slides: [
      {
        src: '/images/team-ecet.jpg',
        alt: 'Équipe ECET réunie autour d’un projet',
        caption: 'Métrés, chiffrage et analyse des coûts.',
      },
      {
        src: '/images/project-complexe-casablanca.jpg',
        alt: 'Complexe immobilier à Casablanca, façades et balcons',
        caption: 'Économie de la construction.',
      },
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Sécurité Incendie',
    description:
      'Notice de sécurité, désenfumage, compartimentage, classement ERP et IGH, SSI et moyens de secours.',
    slides: [
      {
        src: '/images/service-mep.jpg',
        alt: 'Local technique équipé de réseaux et d’armoires',
        caption: 'Systèmes de sécurité et lots techniques.',
      },
      {
        src: '/images/project-complexe-marrakech.jpg',
        alt: 'Complexe hospitalier à Marrakech, entrée et façades',
        caption: 'Dossiers de sécurité et conformité.',
      },
    ],
  },
];

/* --------------------------- Detailed expertise cards ------------------------ */

export interface ExpertiseCard {
  title: string;
  icon: LucideIcon;
  image?: string;
  items: string[];
}

export const expertiseCards: ExpertiseCard[] = [
  {
    title: 'Étude Structure',
    icon: Layers,
    items: [
      'Béton armé, charpente métallique & bois.',
      'Réalisation des plans APS, APD et DCE structure.',
      'Conception et dimensionnement détaillé des éléments structurels.',
      'Élaboration du CPS du lot Gros œuvre.',
      'Vérification, contrôle et suivi des travaux d’exécution.',
      'Modélisation en 3D du bâtiment.',
    ],
  },
  {
    title: 'Étude Électrique',
    icon: Zap,
    image: '/images/etude-electrique.jpg',
    items: [
      'Conception des installations électriques.',
      'Réalisation des notes de calcul.',
      'Élaboration des CPS des lots CFO et CFA.',
      'Schémas électriques et plans de distribution.',
      'Vérification, contrôle et suivi des travaux d’exécution.',
    ],
  },
];

/* ----------------------------------- Clients --------------------------------- */

export interface ClientReference {
  name: string;
  logo?: string;
}

export const trustedClients: ClientReference[] = [
  { name: 'Air Liquide', logo: '/logos/air-liquide.svg' },
  { name: 'UM6P', logo: '/logos/um6p.png' },
  { name: 'Société Marocaine de Stockage', logo: '/logos/somas-dark.png' },
  { name: 'Gold Cheese Morocco', logo: '/logos/gold-cheese-dark.png' },
  { name: 'Stop Fire Electrobat Division', logo: '/logos/sfed.png' },
  { name: 'Live Telco', logo: '/logos/livetelco.png' },
  { name: 'SMGA', logo: '/logos/smga.png' },
  { name: 'OCP Group', logo: '/logos/ocp-group.png' },
];

export const recentClients: ClientReference[] = [
  { name: 'Al Barid Bank', logo: '/logos/al-barid-bank.png' },
  { name: 'Siemens Healthineers', logo: '/logos/siemens-healthineers.svg' },
  { name: 'Suez Group', logo: '/logos/suez.svg' },
  { name: 'Sté de Marquage et Signalisation', logo: '/logos/sms.png' },
  { name: 'Villa Blanca Urban Hotel', logo: '/logos/villa-blanca-dark.png' },
  { name: 'Odyssée Sanitaire', logo: '/logos/odyssee.png' },
  { name: 'Pralinor', logo: '/logos/pralinor.svg' },
  { name: 'Marsa Maroc', logo: '/logos/marsa-maroc.png' },
];

/* -------------------------------- Agency ------------------------------------- */

export interface Agency {
  city: string;
  region: string;
  image: string;
}

export const agencies: Agency[] = [
  {
    city: 'Casablanca',
    region: 'Siège, Aïn Chock',
    image: '/images/agence-casablanca.webp',
  },
];

/* --------------------------------- Projects ---------------------------------- */

export interface Project {
  id: string;
  title: string;
  caption: string;
  image: string;
  localisation: string;
  domaine: string;
  mission: string;
  livrables: string;
}

export const projects: Project[] = [
  {
    id: 'pont-de-rabat',
    title: 'Pont de Rabat',
    caption:
      'Études structurelles et suivi technique d’ouvrage de franchissement et accès routiers.',
    image: '/images/project-pont-rabat.jpg',
    localisation: 'Rabat',
    domaine: 'Infrastructures routières & ferroviaires',
    mission:
      'Études structurelles et suivi technique de l’ouvrage de franchissement et de ses accès routiers.',
    livrables:
      'Calculs de structure, plans d’exécution, procès-verbaux de suivi technique et rapports de conformité.',
  },
  {
    id: 'autoroute-a6',
    title: 'Autoroute A6',
    caption:
      'Études géotechniques, terrassements, assainissement et ouvrages hydrauliques.',
    image: '/images/project-autoroute-a6.jpg',
    localisation: 'Casablanca – Rabat',
    domaine: 'Infrastructures routières & ferroviaires',
    mission:
      'Études géotechniques, terrassements, assainissement et ouvrages hydrauliques pour l’Autoroute A6.',
    livrables:
      'Rapports géotechniques, dossiers d’assainissement, étude hydraulique et suivi d’exécution.',
  },
  {
    id: 'complexe-immobilier-casablanca',
    title: 'Complexe Immobilier à Casablanca',
    caption:
      'Ingénierie structure, VRD souterrains et coordination technique multi-lots.',
    image: '/images/project-complexe-casablanca.jpg',
    localisation: 'Casablanca',
    domaine: 'Bâtiment et Génie Civil',
    mission:
      'Ingénierie structure, VRD souterrains et coordination technique multi-lots du complexe immobilier.',
    livrables:
      'Calculs structurels, dossiers de VRD souterrains, plans d’exécution et rapports de conformité.',
  },
  {
    id: 'complexe-hospitalier-marrakech',
    title: 'Complexe Hospitalier à Marrakech',
    caption:
      'Conception structurelle, conformité réglementaire et suivi d’exécution.',
    image: '/images/project-complexe-marrakech.jpg',
    localisation: 'Marrakech',
    domaine: 'Bâtiment et Génie Civil',
    mission:
      'Conception structurelle, conformité réglementaire et suivi d’exécution du complexe hospitalier.',
    livrables:
      'Conception structurelle, dossiers de conformité réglementaire et procès-verbaux de suivi.',
  },
];

/* ----------------------------------- Nav ------------------------------------- */

export const navLinks = [
  { label: 'Accueil', href: '/#accueil' },
  { label: 'Services', href: '/#expertise' },
  { label: 'Projets', href: '/#projets' },
  { label: 'Clients', href: '/#clients' },
];

export const pageLinks = [
  { label: 'Carrières', href: '/carrieres' },
  { label: 'Contact', href: '/contact' },
];

/* --------------------------------- Socials ---------------------------------- */

export const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/e-c-e-t',
  },
  { label: 'Email', href: 'mailto:contact@ecet.ma' },
];

/* -------------------------------- Contact info ------------------------------- */

export const contactInfo = {
  address:
    '161, Centre Tah, 4e étage, bureau 15, Bd Tah, Aïn Chock, Casablanca 20470',
  addressShort: '161, Centre Tah, Bd Tah, Aïn Chock, Casablanca',
  phone: '+212 6 64 42 74 68',
  email: 'contact@ecet.ma',
  careersEmail: 'contact@ecet.ma',
  whatsappUrl: 'https://wa.me/212664427468',
  hours: 'Lundi – Vendredi, 9h00 – 17h30',
  website: 'https://ecet.ma',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=161+Centre+Tah+Bd+Tah+Ain+Chock+Casablanca',
};
