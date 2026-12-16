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
    keywords: 'healthcare data sovereignty Canada, Quebec Law 25 PHIPA compliance, AWS Montreal KMS encryption, clinical privacy telemetry',
    title: 'Securing Multi-Clinic Diagnostic Telemetry & Law 25 / PHIPA Compliance',
    challenge: 'A coalition of regional medical clinics sharing biometric diagnostic feeds faced critical compliance hurdles under PIPEDA, Ontario PHIPA, and Quebec Law 25. Manual redaction backlogs caused 48-hour diagnostic delays and elevated cross-border exposure.',
    solution: 'Oakivo deployed zero-trust access isolation and automated KMS envelope encryption strictly within AWS Montreal (ca-central-1), adding automated PII redaction proxies and timestamped audit trails for every electronic health record query.',
    results: [
      { metric: '100%', label: 'Zero-Trust Patient Record Isolation' },
      { metric: '0 Violations', label: 'In Provincial & Federal Privacy Audits' },
      { metric: '4x Faster', label: 'Secure Clinical Referral Ingestion' }
    ],
    testimonial: {
      quote: 'Clinicians now receive diagnostic packets four times faster while maintaining clean audit compliance across every Canadian privacy statute.',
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
    keywords: 'SOC 2 Type II readiness Canada, audit evidence automation, zero-trust fintech cloud',
    title: 'Accelerating SOC 2 Type II Readiness & Continuous Audit Evidence',
    challenge: 'Qualifying for institutional banking partnerships required immediate SOC 2 Type II verification and continuous workload evidence that exceeded their 3-person engineering team’s bandwidth.',
    solution: 'Oakivo automated policy compliance enforcement, cryptographic artifact verification, and continuous cloud evidence collection—syncing audit proof directly into their compliance ledger.',
    results: [
      { metric: '6 Weeks', label: 'To Complete SOC 2 Type II Readiness' },
      { metric: '85%', label: 'Reduction in Audit Preparation Overhead' },
      { metric: '100%', label: 'Continuous Access & Evidence Logging' }
    ],
    testimonial: {
      quote: 'Clearing SOC 2 Type II in six weeks without hiring two additional senior security engineers would have been impossible without Oakivo.',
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
    keywords: 'QuickBooks order automation Canada, cold chain inventory sync, invoice matching Atlantic Canada',
    title: 'Automating Order Intake & Cold-Chain Inventory Reconciliation',
    challenge: 'Coordinators spent 3 hours every morning manually re-keying faxed, emailed, and phone orders into QuickBooks accounting and warehouse cold-storage software—causing shipment discrepancies and billing delays during peak lobster harvest.',
    solution: 'Oakivo connected incoming digital orders straight to QuickBooks and warehouse inventory records, halting unit-price or box-count mismatches for dispatcher review while issuing same-day invoices.',
    results: [
      { metric: '15 Hours', label: 'Saved Per Week in Office Admin' },
      { metric: '0 Typo Errors', label: 'In Bill-of-Lading & Invoices' },
      { metric: 'Same-Day', label: 'Fulfillment Processing Time' }
    ],
    testimonial: {
      quote: 'Peak harvest used to force late-night ledger catch-up every week. Now orders clear same-day with 15 coordinator hours freed for customer service.',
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
    keywords: 'B2B supplier inventory sync Halifax, ERP integration Nova Scotia, wholesale order capacity',
    title: 'Synchronizing Wholesale Quoting With Regional Supplier Inventories',
    challenge: 'Customer representatives had to query three separate supplier portals manually to confirm stock counts and unit pricing before issuing regional wholesale quotes.',
    solution: 'Oakivo built direct background inventory synchronization linking supplier feeds with Acadian’s quoting portal and accounting ledger.',
    results: [
      { metric: '12 Hours', label: 'Reclaimed Staff Hours / Week' },
      { metric: 'Instant', label: 'Stock Verification for Clients' },
      { metric: '+25%', label: 'Increase in Daily Order Capacity' }
    ],
    testimonial: {
      quote: 'We avoided any expensive software replacement. Oakivo linked our existing tools so our desk handles 25% more order volume with the same headcount.',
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
    keywords: 'fleet dispatch billing PEI, paperless trip logging QuickBooks payroll, agricultural transport Canada',
    title: 'Automating Fleet Dispatch Logs & Weekly Driver Payroll Collation',
    challenge: 'Every Friday, finance spent 6 hours collating paper trip tickets and re-keying haul tonnage into spreadsheets for driver settlements and customer invoicing.',
    solution: 'Oakivo deployed mobile trip logging synced directly into QuickBooks and payroll sheets upon dispatcher sign-off, compressing Friday billing prep to five minutes.',
    results: [
      { metric: '6 Hours', label: 'Saved Every Friday Afternoon' },
      { metric: '100%', label: 'Paperless Dispatch Logs' },
      { metric: '24-Hour', label: 'Faster Client Invoicing Cycle' }
    ],
    testimonial: {
      quote: 'Friday payroll used to consume an entire day of finance capacity. Turning six hours of spreadsheet re-keying into a five-minute check sped up our weekly billing cycle by a full day.',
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
