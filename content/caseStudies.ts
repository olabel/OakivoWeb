export interface CaseStudyItem {
  id: string;
  client: string;
  industry: string;
  location: string;
  date: string;
  coverImage?: string;
  keywords?: string;
  title: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    label: string;
  }[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export const caseStudiesData: CaseStudyItem[] = [
  {
    id: 'atlantic-health-informatics',
    client: 'Atlantic Health Informatics',
    industry: 'Healthcare & Life Sciences',
    location: 'Moncton, New Brunswick',
    date: '2026-10-18',
    coverImage: '/images/insights/canadian-healthcare-data-sovereignty-2026.jpg',
    keywords: 'healthcare data sovereignty Canada, Quebec Law 25 PHIPA compliance, AWS ca-central-1 KMS encryption, zero-trust clinical telemetry',
    title: 'Securing Multi-Clinic Diagnostic Telemetry & Law 25 / PHIPA Compliance',
    challenge: 'A coalition of regional medical clinics sharing biometric diagnostic feeds faced critical compliance hurdles under PIPEDA, Ontario PHIPA, and Quebec Law 25. Legacy manual pseudonymization workflows caused 48-hour diagnostic delays and high risk of cross-border data spillage.',
    solution: 'Oakivo architected zero-trust microsegmentation and automated KMS envelope encryption strictly within AWS ca-central-1 (Montreal), deploying automated redaction proxies and cryptographic audit trails for every electronic health record (EHR) query.',
    results: [
      { metric: '100%', label: 'Zero-Trust Patient Record Isolation' },
      { metric: '0 Violations', label: 'In Provincial & Federal Privacy Audits' },
      { metric: '4x Faster', label: 'Secure Clinical Telemetry Ingestion' }
    ],
    testimonial: {
      quote: 'Oakivo engineered mathematical assurance into our patient data pipeline. Our clinicians now access diagnostic insights instantaneously while maintaining flawless compliance with Canadian data sovereignty laws.',
      author: 'Dr. Marc Bourque',
      role: 'Chief Medical Information Officer'
    }
  },
  {
    id: 'fundy-digital-capital',
    client: 'Fundy Digital Capital',
    industry: 'Financial Services & FinTech',
    location: 'Saint John, New Brunswick',
    date: '2026-10-12',
    coverImage: '/images/compliance-grader-hero.jpg',
    keywords: 'SOC 2 Type II automation Canada, OPA Gatekeeper policy as code, Cosign DevSecOps CI/CD, zero-trust fintech cloud',
    title: 'Automating SOC 2 Type II Continuous Audit & Zero-Trust Cloud Ledger',
    challenge: 'Securing venture institutional banking partnerships required immediate SOC 2 Type II certification and continuous validation of cloud workload integrity that exceeded their internal 3-person DevOps capacity.',
    solution: 'Oakivo implemented automated Policy-as-Code using OPA Gatekeeper, continuous container image cryptographic signing with Cosign, and automated cloud evidence collection syncing directly into their compliance registry.',
    results: [
      { metric: '6 Weeks', label: 'To Complete SOC 2 Type II Readiness' },
      { metric: '85%', label: 'Reduction in Audit Preparation Overhead' },
      { metric: '100%', label: 'Automated CI/CD Cryptographic Verification' }
    ],
    testimonial: {
      quote: 'Passing our SOC 2 Type II audit in six weeks without hiring two additional senior security engineers would have been impossible without Oakivo’s policy automation.',
      author: 'Elena Vance',
      role: 'VP of Technology & Risk'
    }
  },
  {
    id: 'atlantic-seafood-logistics',
    client: 'Maritime Seafood & Cold Storage',
    industry: 'Seafood Processing & Distribution',
    location: 'Shediac, New Brunswick',
    date: '2026-10-04',
    coverImage: '/images/insights/practical-business-owner-workflow-automation-erp-2026.jpg',
    keywords: 'QuickBooks order automation Canada, cold chain ERP inventory sync, automated invoice bill of lading, Atlantic Canada logistics automation',
    title: 'Automating Order Intake & Cold-Chain Inventory Sync',
    challenge: 'Staff were spending 3 hours every morning manually re-entering faxed, emailed, and phone orders into both QuickBooks accounting and their warehouse cold-storage tracking software, leading to order typos and shipping delays during peak lobster season.',
    solution: 'Oakivo built an automated workflow bridge connecting incoming digital orders directly to QuickBooks and warehouse inventory tags. Invoices and shipping manifests are now generated instantly upon order confirmation.',
    results: [
      { metric: '15 Hours', label: 'Saved Per Week in Office Admin' },
      { metric: '0 Typo Errors', label: 'In Bill-of-Lading & Invoices' },
      { metric: 'Same-Day', label: 'Fulfillment Processing Time' }
    ],
    testimonial: {
      quote: 'Oakivo saved our office staff 15 hours of manual data entry every single week. Peak harvest season used to mean constant catch-up; now our orders process automatically without missing a beat.',
      author: 'Robert LeBlanc',
      role: 'General Manager'
    }
  },
  {
    id: 'maritime-equipment-supplier',
    client: 'Acadian Industrial Parts',
    industry: 'Equipment & Auto Parts Wholesaler',
    location: 'Halifax, Nova Scotia',
    date: '2026-09-22',
    coverImage: '/images/insights/composable-erp-agentic-workflows-2026.jpg',
    keywords: 'B2B supplier inventory sync Halifax, headless e-commerce ERP integration, wholesale order automation Nova Scotia',
    title: 'Connecting E-Commerce Orders with Regional Supplier Inventories',
    challenge: 'Customer service agents had to manually open three separate supplier portals to copy part numbers and verify stock levels whenever a regional client submitted a wholesale order.',
    solution: 'Oakivo created an automated background integration that syncs real-time inventory counts across supplier feeds directly into Acadian’s online portal and accounting logs.',
    results: [
      { metric: '12 Hours', label: 'Reclaimed Staff Hours / Week' },
      { metric: 'Instant', label: 'Stock Verification for Clients' },
      { metric: '25%', label: 'Increase in Daily Order Capacity' }
    ],
    testimonial: {
      quote: 'We didn’t have to buy expensive new software or change how we work. Oakivo connected our existing tools directly so our team handles 25% more orders without extra strain.',
      author: 'David Cormier',
      role: 'Operations Director'
    }
  },
  {
    id: 'pei-potato-distribution',
    client: 'Island Harvest Logistics',
    industry: 'Agricultural Produce Transport',
    location: 'Charlottetown, PEI',
    date: '2026-09-10',
    coverImage: '/images/insights/small-business-ai-automation-trends-2026.jpg',
    keywords: 'fleet dispatch automation PEI, paperless trip logging QuickBooks payroll, agricultural logistics software Canada',
    title: 'Automating Truck Dispatching & Weekly Driver Payroll Collation',
    challenge: 'Every Friday, the office manager spent 6 grueling hours collecting paper trip tickets and copy-pasting haul metrics into spreadsheets to prepare driver payments and client billing.',
    solution: 'Oakivo implemented a simple mobile trip logging form that feeds directly into QuickBooks and automated payroll sheets in real time, eliminating paper forms entirely.',
    results: [
      { metric: '6 Hours', label: 'Saved Every Friday Afternoon' },
      { metric: '100%', label: 'Paperless Dispatch Logs' },
      { metric: '24-Hour', label: 'Faster Client Invoicing Cycle' }
    ],
    testimonial: {
      quote: 'Friday afternoon payroll used to take up my entire day. Oakivo turned a six-hour spreadsheet routine into a five-minute review. I finally get my Fridays back.',
      author: 'Karen MacLeod',
      role: 'Finance & Operations Lead'
    }
  }
];

export const caseStudiesDataFr: CaseStudyItem[] = [
  {
    id: 'atlantic-health-informatics',
    client: 'Atlantic Health Informatics',
    industry: 'Santé & Sciences de la Vie',
    location: 'Moncton, Nouveau-Brunswick',
    date: '2026-10-18',
    coverImage: '/images/insights/canadian-healthcare-data-sovereignty-2026.jpg',
    title: 'Sécurisation de la Télémétrie Diagnostique & Conformité Loi 25 / LPRPDE',
    challenge: 'Un réseau de cliniques médicales régionales partageant des flux diagnostiques biométriques faisait face à des exigences critiques sous la LPRPDE, PHIPA (Ontario) et la Loi 25 (Québec). Les processus manuels de pseudonymisation causaient 48 heures de retard et des risques de fuite transfrontalière.',
    solution: 'Oakivo a déployé une microsegmentation Zero-Trust et un chiffrement automatisé par enveloppe KMS strictement hébergé dans AWS ca-central-1 (Montréal), avec mandataires d’anonymisation et journaux d’audit cryptographiques pour chaque requête DSE.',
    results: [
      { metric: '100 %', label: 'Isolation Zero-Trust des Dossiers Patients' },
      { metric: '0 Écart', label: 'Lors des Audits de Confidentialité' },
      { metric: '4x Plus Rapide', label: 'Ingestion Clinique Sécurisée' }
    ],
    testimonial: {
      quote: 'Oakivo a apporté une certitude mathématique à notre chaîne de données patients. Nos cliniciens accèdent aux résultats instantanément tout en respectant strictement la souveraineté canadienne des données.',
      author: 'Dr Marc Bourque',
      role: 'Directeur de l’Information Médicale'
    }
  },
  {
    id: 'fundy-digital-capital',
    client: 'Fundy Digital Capital',
    industry: 'Services Financiers & FinTech',
    location: 'Saint John, Nouveau-Brunswick',
    date: '2026-10-12',
    coverImage: '/images/compliance-grader-hero.jpg',
    title: 'Conformité Continue SOC 2 Type II & Grand Livre Cloud Zero-Trust',
    challenge: 'La signature de partenariats bancaires institutionnels exigeait une certification SOC 2 Type II immédiate et une validation continue des charges cloud dépassant la capacité de leur équipe DevOps de 3 personnes.',
    solution: 'Oakivo a implanté des politiques automatisées (Policy-as-Code) via OPA Gatekeeper, la signature cryptographique des images de conteneurs avec Cosign et la collecte continue de preuves directement dans leur registre de conformité.',
    results: [
      { metric: '6 Semaines', label: 'Pour la Préparation Complète SOC 2 Type II' },
      { metric: '85 %', label: 'Réduction des Heures de Préparation d’Audit' },
      { metric: '100 %', label: 'Vérification Cryptographique CI/CD' }
    ],
    testimonial: {
      quote: 'Réussir notre audit SOC 2 Type II en six semaines sans embaucher deux ingénieurs sécurité supplémentaires aurait été impossible sans l’automatisation d’Oakivo.',
      author: 'Elena Vance',
      role: 'VP Technologie & Risques'
    }
  },
  {
    id: 'atlantic-seafood-logistics',
    client: 'Maritime Seafood & Cold Storage',
    industry: 'Transformation & Distribution Alimentaire',
    location: 'Shediac, Nouveau-Brunswick',
    date: '2026-10-04',
    coverImage: '/images/insights/practical-business-owner-workflow-automation-erp-2026.jpg',
    title: 'Automatisation des Commandes & Inventaire Frigorifique en Temps Réel',
    challenge: 'Le personnel consacrait 3 heures chaque matin à recopier manuellement des commandes reçues par courriel, télécopieur et téléphone dans QuickBooks et le logiciel d’entrepôt, provoquant erreurs de saisie et retards en haute saison.',
    solution: 'Oakivo a déployé une passerelle déterministe reliant directement les commandes entrantes à QuickBooks et aux étiquettes d’entrepôt. Factures et connaissements se génèrent instantanément dès validation.',
    results: [
      { metric: '15 Heures', label: 'Économisées / Semaine au Bureau' },
      { metric: '0 Erreur', label: 'Sur les Connaissements & Factures' },
      { metric: 'Jour Même', label: 'Traitement & Expédition des Commandes' }
    ],
    testimonial: {
      quote: 'Oakivo a libéré 15 heures de saisie manuelle chaque semaine pour notre équipe. La haute saison était autrefois un vrai casse-tête : nos commandes circulent désormais sans accroc.',
      author: 'Robert LeBlanc',
      role: 'Directeur Général'
    }
  },
  {
    id: 'maritime-equipment-supplier',
    client: 'Acadian Industrial Parts',
    industry: 'Grossiste en Équipement & Pièces',
    location: 'Halifax, Nouvelle-Écosse',
    date: '2026-09-22',
    coverImage: '/images/insights/composable-erp-agentic-workflows-2026.jpg',
    title: 'Synchronisation des Commandes Web et Stocks Fournisseurs Régionaux',
    challenge: 'Les agents de service client devaient consulter manuellement trois portails fournisseurs distincts pour copier les références et vérifier les disponibilités à chaque commande en gros.',
    solution: 'Oakivo a conçu une intégration en arrière-plan synchronisant les niveaux de stocks en temps réel depuis les flux fournisseurs directement vers le portail Acadian et la comptabilité.',
    results: [
      { metric: '12 Heures', label: 'Récupérées Chaque Semaine' },
      { metric: 'Instantanée', label: 'Vérification des Stocks Clients' },
      { metric: '+25 %', label: 'Capacité Quotidienne de Commandes' }
    ],
    testimonial: {
      quote: 'Nous n’avons eu aucun logiciel coûteux à remplacer. Oakivo a fait dialoguer nos outils existants en toute fluidité et nous traitons 25 % de commandes en plus.',
      author: 'David Cormier',
      role: 'Directeur des Opérations'
    }
  },
  {
    id: 'pei-potato-distribution',
    client: 'Island Harvest Logistics',
    industry: 'Transport Agricole & Logistique',
    location: 'Charlottetown, Î.-P.-É.',
    date: '2026-09-10',
    coverImage: '/images/insights/small-business-ai-automation-trends-2026.jpg',
    title: 'Automatisation de la Répartition & Préparation de la Paie Chauffeurs',
    challenge: 'Chaque vendredi, la responsable administrative passait 6 heures à compiler les bordereaux papier de trajet et à saisir les données dans des chiffriers pour la paie et la facturation client.',
    solution: 'Oakivo a mis en place un formulaire mobile simple de saisie de trajet alimentant directement QuickBooks et la paie automatisée en temps réel, éliminant complètement le papier.',
    results: [
      { metric: '6 Heures', label: 'Libérées Chaque Vendredi Après-Midi' },
      { metric: '100 %', label: 'Journaux de Répartition Zéro Papier' },
      { metric: '24 Heures', label: 'Facturation Client Accélérée' }
    ],
    testimonial: {
      quote: 'La paie du vendredi accaparait toute ma journée. Oakivo a transformé 6 heures de saisie en un clic automatisé de 5 minutes.',
      author: 'Karen MacLeod',
      role: 'Responsable Finances & Opérations'
    }
  }
];
