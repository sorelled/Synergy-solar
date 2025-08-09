import { Product, Category } from '@/types/Product';

export const categories: Category[] = [
  {
    id: 'solar-generator',
    name: 'Générateur solaire',
    description: 'Solutions de génération d\'énergie solaire',
    icon: 'Sun'
  },
  {
    id: 'security',
    name: 'Sécurité & vidéosurveillance', 
    description: 'Systèmes de surveillance et sécurité',
    icon: 'Shield'
  },
  {
    id: 'cooling',
    name: 'Froid et climatisation',
    description: 'Appareils de refroidissement et climatisation',
    icon: 'Snowflake'
  },
  {
    id: 'electrical',
    name: 'Électricité générale',
    description: 'Matériel et services électriques',
    icon: 'Zap'
  }
];

export const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'Générateur solaire 500W',
    price: 220000,
    category: 'solar-generator',
    description: 'Générateur solaire portable 500W avec batterie intégrée',
    inStock: true,
    createdAt: new Date()
  },
  {
    id: '2', 
    name: 'Caméra solaire 4G',
    price: 0,
    category: 'security',
    description: 'Caméra de surveillance autonome avec panneau solaire et connexion 4G',
    inStock: true,
    createdAt: new Date()
  },
  {
    id: '3',
    name: 'Kit 4 caméras analogiques',
    price: 0,
    category: 'security', 
    description: 'Kit complet de vidéosurveillance avec 4 caméras analogiques',
    inStock: true,
    createdAt: new Date()
  },
  {
    id: '4',
    name: 'Kit 8 caméras analogiques',
    price: 0,
    category: 'security',
    description: 'Kit complet de vidéosurveillance avec 8 caméras analogiques',
    inStock: true,
    createdAt: new Date()
  },
  {
    id: '5',
    name: 'Caméra IP',
    price: 0,
    category: 'security',
    description: 'Caméra IP haute résolution pour surveillance réseau',
    inStock: true,
    createdAt: new Date()
  },
  {
    id: '6',
    name: 'Climatiseur solaire DC 48v',
    price: 0,
    category: 'cooling',
    description: 'Climatiseur fonctionnant sur énergie solaire 48V DC',
    inStock: true,
    createdAt: new Date()
  },
  {
    id: '7', 
    name: 'Frigo solaire DC 12v',
    price: 0,
    category: 'cooling',
    description: 'Réfrigérateur économique fonctionnant sur 12V DC',
    inStock: true,
    createdAt: new Date()
  },
  {
    id: '8',
    name: 'Congélateur solaire DC 12v',
    price: 0,
    category: 'cooling',
    description: 'Congélateur économique fonctionnant sur 12V DC',
    inStock: true,
    createdAt: new Date()
  },
  {
    id: '9',
    name: 'Ventilateur solaire DC 12v',
    price: 0,
    category: 'cooling',
    description: 'Ventilateur économique fonctionnant sur 12V DC',
    inStock: true,
    createdAt: new Date()
  },
  {
    id: '10',
    name: 'Contrôle électrique domestique',
    price: 0,
    category: 'electrical',
    description: 'Système de contrôle et monitoring électrique pour habitation',
    inStock: true,
    createdAt: new Date()
  },
  {
    id: '11',
    name: 'Appareils électroménagers',
    price: 0,
    category: 'electrical',
    description: 'Vente d\'appareils électroménagers économes en énergie',
    inStock: true,
    createdAt: new Date()
  },
  {
    id: '12',
    name: 'Matériel électrique',
    price: 0,
    category: 'electrical', 
    description: 'Fourniture de matériel électrique professionnel',
    inStock: true,
    createdAt: new Date()
  }
];