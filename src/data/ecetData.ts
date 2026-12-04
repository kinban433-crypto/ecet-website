import {
  Building2,
  Route,
  Landmark,
  Droplets,
  Mountain,
  HardHat,
  type LucideIcon,
} from 'lucide-react';

/* ---------------------------------- Services --------------------------------- */

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: ServiceItem[] = [
  {
    icon: Building2,
    title: 'Études et Planification Urbaine',
    description:
      'Schémas directeurs, aménagement urbain, VRD, voiries et planification territoriale pour communes et zones d’expansion au Maroc.',
  },
  {
    icon: Route,
    title: 'Infrastructures Routières & Ferroviaires',
    description:
      'Études géométriques, chaussées, ouvrages d’art, ponts, échangeurs et plateformes ferroviaires selon normes marocaines et internationales.',
  },
  {
    icon: Landmark,
    title: 'Bâtiment et Génie Civil',
    description:
      'Calcul de structures béton armé et charpente métallique, fondations profondes, conformité parasismique (RPS) et suivi technique.',
  },
  {
    icon: Droplets,
    title: 'Eau, Assainissement & Environnement',
    description:
      'Adduction d’eau potable (AEP), réseaux d’assainissement eaux usées et pluviales, stations de traitement et études d’impact.',
  },
  {
    icon: Mountain,
    title: 'Géotechnique & Études de Sols',
    description:
      'Campagnes de sondages, essais in situ et laboratoire, dimensionnement des fondations et confortement de talus.',
  },
  {
    icon: HardHat,
    title: 'Maîtrise d’Œuvre & Contrôle Technique',
    description:
      'Direction de l’exécution des travaux (DET), ordonnancement et pilotage (OPC), contrôle qualité et suivi de chantier.',
  },
];

/* --------------------------------- Agencies ---------------------------------- */

export interface Agency {
  city: string;
  description: string;
}

export const agencies: Agency[] = [
  {
    city: 'Casablanca',
    description: 'Siège social & coordination des grands projets d’infrastructure et bâtiments.',
  },
  {
    city: 'Rabat',
    description: 'Pôle institutionnel, équipements publics et études d’aménagement territorial.',
  },
  {
    city: 'Tanger',
    description: 'Pôle portuaire, zones industrielles, logistique et infrastructures côtières.',
  },
  {
    city: 'Marrakech',
    description: 'Pôle tourisme, hospitalité, voiries et projets régionaux.',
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
    image: '/images/project-pont-de-rabat.jpg',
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
    image: '/images/project-complexe-immobilier.jpg',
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
    image: '/images/project-complexe-hospitalier.jpg',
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
  { label: 'Accueil', href: '#accueil' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projets', href: '#projets' },
  { label: 'Qui sommes-nous', href: '#qui-sommes-nous' },
  { label: 'Blog', href: '#blog' },
];

/* --------------------------------- Socials ---------------------------------- */

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ecet' },
  { label: 'Facebook', href: 'https://www.facebook.com/ecetma' },
  { label: 'X', href: 'https://x.com/ecetma' },
  { label: 'Email', href: 'mailto:contact@ecet.ma' },
];

/* -------------------------------- Contact info ------------------------------- */

export const contactInfo = {
  address: '15 Avenue d’Alger, Casablanca, Maroc',
  phone: '+212 5 22 48 17 89',
  email: 'contact@ecet.ma',
  whatsappUrl: 'https://wa.me/212522481789',
};
