export interface SectorPlaybook {
  id: 'construction' | 'seafood' | 'healthcare' | 'finance';
  labelEn: string;
  labelFr: string;
  cityEn: string;
  cityFr: string;
  metricValue: string;
  metricLabelEn: string;
  metricLabelFr: string;
  residencyTag: string;
  workflowEn: string;
  workflowFr: string;
  guardrailEn: string;
  guardrailFr: string;
  proofQuoteEn: string;
  proofQuoteFr: string;
  proofAttribution: string;
}

export const ATLANTIC_SECTOR_PLAYBOOKS: SectorPlaybook[] = [
  {
    id: 'construction',
    labelEn: 'Construction & Trades',
    labelFr: 'Construction & Métiers',
    cityEn: 'Moncton & Halifax',
    cityFr: 'Moncton & Halifax',
    metricValue: '2 min',
    metricLabelEn: 'Tender-to-quote turnaround',
    metricLabelFr: 'Délai soumission-devis',
    residencyTag: 'Montreal Hosted',
    workflowEn: 'Converts emailed tender PDFs, take-offs, and supplier rate books into margin-checked quotes inside Jobber or QuickBooks—capturing the 35–50% win-rate advantage held by the first qualified bidder.',
    workflowFr: 'Transforme appels d’offres PDF, métrés et listes de prix en devis vérifiés dans Jobber ou QuickBooks — captant l’avantage de taux de conclusion du premier fournisseur qualifié.',
    guardrailEn: 'No quote or discount leaves your domain until an estimator confirms unit margin in one click.',
    guardrailFr: 'Aucun devis ni rabais n’est émis avant que l’estimateur valide la marge unitaire en un clic.',
    proofQuoteEn: 'Estimators issue commercial bids the same morning without evening overtime or missed margin line items.',
    proofQuoteFr: 'Nos estimateurs expédient les soumissions commerciales le matin même sans heures supplémentaires ni oubli de marge.',
    proofAttribution: 'Commercial Contracting Client · Moncton, NB'
  },
  {
    id: 'seafood',
    labelEn: 'Seafood & Logistics',
    labelFr: 'Produits Marins & Logistique',
    cityEn: 'Shediac & Charlottetown',
    cityFr: 'Shédiac & Charlottetown',
    metricValue: '15 hrs/wk',
    metricLabelEn: 'Coordinator capacity freed',
    metricLabelFr: 'Capacité administrative libérée',
    residencyTag: 'Montreal Hosted',
    workflowEn: 'Routes emailed and faxed catch and wholesale orders directly into QuickBooks invoices and cold-storage manifests—eliminating 15 hours of weekly re-keying across seasonal harvest peaks.',
    workflowFr: 'Achemine directement les commandes reçues par courriel ou télécopieur vers QuickBooks et les manifestes frigorifiques — éliminant 15 heures de ressaisie hebdomadaire.',
    guardrailEn: 'Unit price variances above 1% or short box counts halt automatically for dispatcher review prior to dispatch.',
    guardrailFr: 'Tout écart de prix (>1 %) ou de quantité bloque l’envoi pour contrôle du répartiteur avant le départ du camion.',
    proofQuoteEn: 'Peak harvest used to force constant late-night ledger catch-up. Orders now clear same-day with zero bill-of-lading errors.',
    proofQuoteFr: 'En haute saison, le bureau rattrapait la saisie tard le soir. Désormais, chaque commande est bouclée le jour même sans erreur.',
    proofAttribution: 'Maritime Seafood & Cold Storage · Shediac, NB'
  },
  {
    id: 'healthcare',
    labelEn: 'Healthcare Clinics',
    labelFr: 'Cliniques & Santé',
    cityEn: 'Moncton & Fredericton',
    cityFr: 'Moncton & Fredericton',
    metricValue: '4x faster',
    metricLabelEn: 'Patient referral intake',
    metricLabelFr: 'Classement des dossiers',
    residencyTag: 'Law 25 · PHIPA',
    workflowEn: 'Triage incoming specialist referrals, lab notices, and bilingual intake forms into clinic charts inside minutes—redeploying front-desk hours from fax sorting to patient scheduling.',
    workflowFr: 'Trie demandes de consultation, avis de laboratoire et formulaires bilingues dans les dossiers cliniques — réaffectant vos commis de la télécopie à l’accueil.',
    guardrailEn: 'Patient identifiers stay encrypted on Montreal servers with automatic masking and zero cross-border transfer.',
    guardrailFr: 'Les identifiants patients restent chiffrés à Montréal avec masquage automatique et zéro transfert hors du Canada.',
    proofQuoteEn: 'Clinicians receive referral packets four times faster, and we cleared provincial privacy audits with zero findings.',
    proofQuoteFr: 'Nos cliniciens reçoivent les dossiers quatre fois plus vite, avec zéro écart lors de nos audits provinciaux de confidentialité.',
    proofAttribution: 'Atlantic Health Informatics · Moncton, NB'
  },
  {
    id: 'finance',
    labelEn: 'Wholesale & Finance',
    labelFr: 'Distribution & Finance',
    cityEn: 'Saint John & Halifax',
    cityFr: 'Saint John & Halifax',
    metricValue: '+25%',
    metricLabelEn: 'Order throughput, flat headcount',
    metricLabelFr: 'Volume accru sans embauche',
    residencyTag: 'SOC 2 Ready',
    workflowEn: 'Executes three-way matching across purchase orders, receiving slips, and vendor bills—catching 1–3% supplier overbilling before disbursement while compiling SOC 2 proof logs.',
    workflowFr: 'Effectue un rapprochement à trois volets entre bons de commande, réceptions et factures — bloquant 1 à 3 % de surfacturation avant paiement tout en journalisant vos preuves SOC 2.',
    guardrailEn: 'Replaces unmonitored ChatGPT use with role-isolated workspaces locked to Microsoft 365 and Google departments.',
    guardrailFr: 'Remplace l’usage non contrôlé de ChatGPT public par un espace cloisonné aligné sur vos comptes Microsoft 365 ou Google.',
    proofQuoteEn: 'We absorbed 25% more wholesale volume without adding coordinators—and completed SOC 2 readiness in six weeks.',
    proofQuoteFr: 'Nous avons absorbé 25 % de commandes en plus sans embaucher — et obtenu notre préparation SOC 2 en six semaines.',
    proofAttribution: 'Regional Distribution & Capital · Halifax & Saint John'
  }
];

export interface WorkflowSpec {
  id: string;
  num: string;
  titleEn: string;
  titleFr: string;
  summaryEn: string;
  summaryFr: string;
  beforeTimeEn: string;
  beforeTimeFr: string;
  afterTimeEn: string;
  afterTimeFr: string;
  beforeStepsEn: string[];
  beforeStepsFr: string[];
  afterStepsEn: string[];
  afterStepsFr: string[];
  approvalGateEn: string;
  approvalGateFr: string;
  tools: string[];
}

export const BUSINESS_WORKFLOWS: WorkflowSpec[] = [
  {
    id: 'quote-prep',
    num: '01',
    titleEn: 'Win Commercial Bids First (Under 2 Minutes)',
    titleFr: 'Remporter Plus de Devis Par Vitesse de Réponse',
    summaryEn: 'Commercial buyers award 35–50% of time-sensitive jobs to the first accurate quote. Turn multi-page RFQs and supplier price sheets into margin-verified drafts before competitors finish costing.',
    summaryFr: 'En B2B, 35 à 50 % des contrats urgents reviennent au premier devis complet et juste. Produisez des soumissions vérifiées avant même que vos concurrents ne calculent leurs coûts.',
    beforeTimeEn: '45–90 min per commercial bid',
    beforeTimeFr: '45 à 90 min par soumission',
    afterTimeEn: '2 min draft + 1-click sign-off',
    afterTimeFr: 'Brouillon en 2 min + accord 1 clic',
    beforeStepsEn: [
      'Estimators cross-check shared inboxes and past Excel files to verify current unit rates.',
      'Line items and provincial HST taxes are keyed manually into QuickBooks or Jobber.',
      'Overnight delays let faster regional bidders lock in the buyer first.'
    ],
    beforeStepsFr: [
      'Vos estimateurs recoupent courriels et anciens fichiers Excel pour valider chaque coût unitaire.',
      'Chaque poste et la TVH provinciale sont saisis à la main dans QuickBooks ou Jobber.',
      'Les délais jusqu’au lendemain laissent les soumissionnaires plus rapides conclure en premier.'
    ],
    afterStepsEn: [
      'Inbound tender specifications are matched against your live vendor price book automatically.',
      'A margin-checked draft quote waits in your estimator approval queue inside 120 seconds.',
      'Estimator verifies gross margin once and dispatches directly from your existing system.'
    ],
    afterStepsFr: [
      'Les devis reçus sont croisés automatiquement avec votre grille tarifaire fournisseur active.',
      'Un brouillon incluant marge et taxes attend dans la file d’approbation en 120 secondes.',
      'L’estimateur vérifie la marge nette une fois et transmet directement depuis votre outil.'
    ],
    approvalGateEn: 'Governance Rule: Zero pricing or discounts dispatch externally without named estimator authorization.',
    approvalGateFr: 'Gouvernance : Aucun tarif ni rabais ne part à l’externe sans validation nominative de l’estimateur.',
    tools: ['QuickBooks', 'Jobber', 'Microsoft 365', 'Odoo']
  },
  {
    id: 'po-invoice',
    num: '02',
    titleEn: 'Stop 1–3% Vendor Overbilling & AP Backlog',
    titleFr: 'Bloquer les Écarts Fournisseurs & Ressaisie Comptable',
    summaryEn: 'Accounts-payable desks should police working capital and gross margin—not manually type supplier invoices every Friday while unflagged freight surcharges and price creeps pass unnoticed.',
    summaryFr: 'Vos équipes financières doivent protéger la trésorerie et les marges — pas recopier des factures PDF tout en laissant passer hausses de prix ou surcharges non prévues.',
    beforeTimeEn: '12–15 hrs/wk manual AP keying',
    beforeTimeFr: '12 à 15 h/sem. de saisie comptable',
    afterTimeEn: '90-sec exception review',
    afterTimeFr: '90 s de revue des seuls écarts',
    beforeStepsEn: [
      'Coordinators type multi-line supplier invoices and freight dockets into accounting by hand.',
      'Silent 1–3% vendor unit-price increases clear payment unchallenged.',
      'Month-end close and DSO billing stall waiting on reconciled paper delivery slips.'
    ],
    beforeStepsFr: [
      'Le personnel recopie manuellement factures fournisseurs et connaissements dans la comptabilité.',
      'Des hausses discrètes de 1 à 3 % des prix fournisseurs sont payées sans contestation.',
      'La clôture mensuelle retarde en attendant les bordereaux de livraison papier manquants.'
    ],
    afterStepsEn: [
      'Every supplier invoice undergoes three-way matching against purchase orders and receiving logs.',
      'Any quantity shortage or rate variance over 1% triggers an immediate pre-payment hold.',
      'Verified batches post straight to QuickBooks, Xero, or Odoo upon controller approval.'
    ],
    afterStepsFr: [
      'Chaque facture subit un rapprochement à trois volets avec bon de commande et réception.',
      'Tout écart de quantité ou de tarif (>1 %) bloque le paiement avant décaissement.',
      'Les lots conformes passent dans QuickBooks, Xero ou Odoo après accord du contrôleur.'
    ],
    approvalGateEn: 'Governance Rule: Finance controller signs off on flagged exceptions prior to ledger commit.',
    approvalGateFr: 'Gouvernance : La direction financière approuve tout écart signalé avant écriture au grand livre.',
    tools: ['QuickBooks', 'Xero', 'Odoo', 'Sage']
  },
  {
    id: 'private-knowledge',
    num: '03',
    titleEn: 'Replace Shadow AI With Role-Locked Know-How',
    titleFr: 'Remplacer l’IA Publique Par Vos Procédures Protégées',
    summaryEn: 'Give supervisors and field crews instant cited answers from current bilingual safety manuals and client contracts—eliminating employee uploads to public US chatbots.',
    summaryFr: 'Fournissez à vos équipes des réponses sourcées tirées de vos manuels bilingues et contrats — supprimant tout copier-coller vers des IA publiques américaines.',
    beforeTimeEn: 'Repeated calls & Shadow AI leaks',
    beforeTimeFr: 'Interruptions & fuites Shadow AI',
    afterTimeEn: 'Page-cited EN/FR answer in 5 sec',
    afterTimeFr: 'Réponse sourcée EN/FR en 5 s',
    beforeStepsEn: [
      'Staff interrupt senior superintendents or paste bid documents into personal AI accounts.',
      'Superseded pricing and safety revisions linger across mismatched SharePoint folders.',
      'French and English SOP documentation falls out of parity across job sites.'
    ],
    beforeStepsFr: [
      'Les équipes interrompent les superviseurs ou collent des contrats dans ChatGPT personnel.',
      'D’anciennes versions de procédures persistent dans plusieurs répertoires partagés.',
      'Les procédures françaises et anglaises divergent d’un site d’exploitation à l’autre.'
    ],
    afterStepsEn: [
      'Queries return exact page citations from your currently approved technical or HR manuals.',
      'Payroll, executive agreements, and margin tables remain invisible to field roles.',
      'Prompts and documents stay encrypted inside Montreal and never train public models.'
    ],
    afterStepsFr: [
      'Chaque réponse cite la page exacte de la version approuvée de votre manuel ou contrat.',
      'Paie, RH et ententes de direction restent strictement masquées aux postes terrain.',
      'Vos documents demeurent chiffrés à Montréal sans jamais entraîner d’IA tierces.'
    ],
    approvalGateEn: 'Governance Rule: Permissions enforce your existing Microsoft 365 or Google group boundaries.',
    approvalGateFr: 'Gouvernance : Droits calqués directement sur vos groupes d’accès Microsoft 365 ou Google.',
    tools: ['Microsoft 365', 'Google Workspace', 'SharePoint']
  },
  {
    id: 'intake-dispatch',
    num: '04',
    titleEn: 'Compress Referral Intake & Dispatch Cycles',
    titleFr: 'Accélérer Accueil Clinique & Répartition Matinale',
    summaryEn: 'Eliminate Monday backlog sorting weekend voicemails, scanned medical referrals, and driver logs across distributed clinics, fleets, or field crews.',
    summaryFr: 'Supprimez le goulot du lundi matin à trier messages vocaux, requêtes médicales numérisées et feuilles de route multi-sites.',
    beforeTimeEn: 'Monday backlog & delayed dispatch',
    beforeTimeFr: 'Retards du lundi en tri manuel',
    afterTimeEn: 'Verified 8 AM dispatch schedule',
    afterTimeFr: 'Horaire vérifié prêt dès 8 h',
    beforeStepsEn: [
      'Weekend service requests sit unsorted in shared inboxes until coordinators triage them.',
      'Hospital referrals and driver logs arrive across inconsistent PDF and fax layouts.',
      'Sensitive patient or customer IDs circulate in unencrypted internal email threads.'
    ],
    beforeStepsFr: [
      'Les requêtes de fin de semaine s’accumulent dans une boîte générale non structurée.',
      'Demandes cliniques et billets de transport arrivent sous des formats hétérogènes.',
      'Des données personnelles circulent en clair dans les chaînes de courriels internes.'
    ],
    afterStepsEn: [
      'Requests are classified by province, SLA urgency, and language prior to 8:00 AM.',
      'Health numbers and personal IDs are masked automatically under Canadian privacy statutes.',
      'Coordinators confirm final technician or clinic assignments in one click.'
    ],
    afterStepsFr: [
      'Chaque dossier est classé par province, urgence SLA et langue avant 8 h.',
      'Numéros d’assurance et données sensibles sont masqués automatiquement selon les lois canadiennes.',
      'Les coordonnateurs valident l’horaire et les affectations en un clic.'
    ],
    approvalGateEn: 'Governance Rule: Dispatchers and clinic coordinators hold sole authority over live schedules.',
    approvalGateFr: 'Gouvernance : Vos répartiteurs et coordonnateurs conservent l’autorité finale sur l’horaire.',
    tools: ['Jobber', 'Microsoft 365', 'QuickBooks']
  }
];

export interface AtlanticHubCity {
  slug: string;
  city: string;
  provinceEn: string;
  provinceFr: string;
  provinceCode: string;
  timezone: string;
  sectorsEn: string;
  sectorsFr: string;
  focusEn: string;
  focusFr: string;
}

export const ATLANTIC_HUBS: AtlanticHubCity[] = [
  {
    slug: 'dieppe',
    city: 'Dieppe / Moncton',
    provinceEn: 'New Brunswick',
    provinceFr: 'Nouveau-Brunswick',
    provinceCode: 'NB',
    timezone: 'AST',
    sectorsEn: 'Oakivo HQ · Bilingual Distribution, Clinics & Contractors',
    sectorsFr: 'Siège Social Oakivo · Distribution bilingue, cliniques et entrepreneurs',
    focusEn: 'Same-day executive and technical collaboration in English and French—cutting weekly office admin by 15+ hours across Greater Moncton.',
    focusFr: 'Collaboration bilingue le jour même — réduisant la charge administrative de plus de 15 h par semaine dans le Grand Moncton.'
  },
  {
    slug: 'halifax',
    city: 'Halifax',
    provinceEn: 'Nova Scotia',
    provinceFr: 'Nouvelle-Écosse',
    provinceCode: 'NS',
    timezone: 'AST',
    sectorsEn: 'Marine Supply, Wholesalers, Defence Vendors & Commercial Trades',
    sectorsFr: 'Fournitures maritimes, grossistes, défense et métiers commerciaux',
    focusEn: 'Under-2-minute multi-supplier quoting and Canadian vendor security readiness required to qualify for naval, defence, and public contracts.',
    focusFr: 'Soumissions multi-fournisseurs en moins de 2 min et préparation sécurité exigée par les marchés navals, publics et de défense.'
  },
  {
    slug: 'saint-john',
    city: 'Saint John',
    provinceEn: 'New Brunswick',
    provinceFr: 'Nouveau-Brunswick',
    provinceCode: 'NB',
    timezone: 'AST',
    sectorsEn: 'Port Logistics, Industrial Supply & Financial Services',
    sectorsFr: 'Logistique portuaire, approvisionnement industriel et finance',
    focusEn: 'Pre-payment purchase-order matching for high-volume freight desks plus 6-week SOC 2 Type II readiness without added security hires.',
    focusFr: 'Rapprochement pré-paiement des bons de commande portuaires et conformité SOC 2 Type II en 6 semaines sans embauche TI.'
  },
  {
    slug: 'fredericton',
    city: 'Fredericton',
    provinceEn: 'New Brunswick',
    provinceFr: 'Nouveau-Brunswick',
    provinceCode: 'NB',
    timezone: 'AST',
    sectorsEn: 'Public-Sector Vendors, Engineering Firms & Commercial Builders',
    sectorsFr: 'Fournisseurs gouvernementaux, génie-conseil et construction',
    focusEn: 'Rapid bilingual RFP turnaround while isolating commercial bid margins and public-sector documents inside Canadian borders.',
    focusFr: 'Montage accéléré d’appels d’offres bilingues tout en conservant marges et documents publics strictement au Canada.'
  },
  {
    slug: 'charlottetown',
    city: 'Charlottetown',
    provinceEn: 'Prince Edward Island',
    provinceFr: 'Île-du-Prince-Édouard',
    provinceCode: 'PE',
    timezone: 'AST',
    sectorsEn: 'Agri-Food Producers, Cold Storage & Island Transport',
    sectorsFr: 'Agroalimentaire, entreposage frigorifique et transport',
    focusEn: 'Seasonal harvest billing, automated driver trip collation, and zero-error invoicing without expanding summer administrative payroll.',
    focusFr: 'Facturation de pointe, compilation automatique des trajets et paie zéro erreur sans alourdir la masse salariale saisonnière.'
  },
  {
    slug: 'st-johns',
    city: "St. John's",
    provinceEn: 'Newfoundland & Labrador',
    provinceFr: 'Terre-Neuve-et-Labrador',
    provinceCode: 'NL',
    timezone: 'NST',
    sectorsEn: 'Offshore Support, Marine Services & Industrial Fabrication',
    sectorsFr: 'Services offshore, secteur maritime et fabrication industrielle',
    focusEn: 'Direct synchronization from offshore job logs and inspection sheets to St. John’s billing—compressing DSO invoicing cycles from days to hours.',
    focusFr: 'Synchronisation directe des rapports d’intervention offshore vers votre facturation à St. John’s — réduisant le délai client de plusieurs jours à quelques heures.'
  }
];
