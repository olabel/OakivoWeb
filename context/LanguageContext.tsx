import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<Language, Record<string, any>> = {
  en: {
    nav: { 
      home: 'Home', 
      capabilities: 'Solutions', 
      industries: 'Industries', 
      insights: 'Methodology',
      firm: 'Why Oakivo', 
      contact: 'Contact', 
      careers: 'Careers',
      booking: 'Schedule Discovery',
      compliance: 'Compliance',
      grader: 'Readiness Grader',
      privacy: 'Privacy Policy',
      solutions: 'Solutions',
      locations: 'Locations',
      research: 'Insights'
    },
    trust: {
      soc2: "SOC 2 Type II Certified",
      iso27001: "ISO 27001 Compliant",
      pipeda: "PIPEDA Data Residency",
      bill_c26: "Bill C-26 (CCSPA) Ready",
      law25: "Law 25 (Quebec) Aligned",
      aws: "AWS Advanced Partner",
      k8s: "Kubernetes Certified (KCSP)",
      terraform: "HashiCorp Terraform Certified"
    },
    common: {
      step: "STEP",
      cta_book_audit: "Book Free 15-Min Workflow Audit",
      cta_audit: "Book 15-Min Workflow Audit",
      cta_blueprint: "Get Your 14-Day Rollout Plan",
      cta_explore_arsenal: "See How It Works",
      cta_meet: "Meet Our Dieppe Team",
      cta_mobile_sticky: "15-Min Workflow Audit",
      cta_schedule: "Book Free 15-Min Audit",
      submitting: "Submitting Request...",
      success: "Workflow Audit Requested!",
      guarantee: "100% Bilingual (EN/FR) • Direct Founder Access • Dieppe, NB Headquarters",
      no_disruption: "Keep QuickBooks, Xero, Odoo & Jobber",
      regional_focus: "Canadian Operations Automation Partner",
      regional_sub: "Dieppe / Moncton • Montreal • Halifax • Charlottetown • Ottawa"
    },
    hero: {
      badge: "Save 10–15 Hours Every Week • Existing Software Connected • Hosted in Canada",
      headline_main: "Win Quotes in 2 Minutes.",
      headline_accent: "Buy Back Your Team's Time.",
      subtitle: "Time is your company's most valuable asset. Oakivo turns customer emails and PDFs into accurate quotes in 2 minutes and stops manual order and invoice re-typing across QuickBooks, Xero, Odoo, and Jobber—with 1-click staff sign-off.",
      cta: "Book a Free 15-Min Workflow Audit",
      secondary_cta: "See How It Works",
      guarantee: "Keep Your Current Software • 1-Click Staff Approval • Hosted in Canada",
      video_tag: "TIME-SAVING QUOTE & BILLING FLOW",
      video_desc: "Practical workflow setup that saves hours every week by connecting customer emails, PDFs, and approvals directly to your accounting tools."
    },
    problem: {
      badge: "Where Canadian Teams Lose 10–15 Hours a Week",
      title_main: "Slow Quotes, Copy-Paste Billing, and Unconnected Spreadsheets.",
      title_accent: "Fixed in 14 Days.",
      subtitle: "Operations and office teams lose profitable days copying line items from email threads and PDFs into accounting or dispatch tools by hand.",
      point1_title: "Quotes Sitting Unanswered in Shared Inboxes",
      point1_desc: "Building multi-line quotes from emailed specs and vendor catalogs takes hours, letting fast competitors win urgent orders first.",
      point1_solution: "Oakivo reads inbound requests and prepares complete draft quotes from your price list in under 2 minutes—ready for 1-click sign-off.",
      point1_stat: "Quotes drafted in under 2 minutes",
      point2_title: "Re-Typing Purchase Orders & Vendor Bills",
      point2_desc: "Office staff copy PDF POs, packing slips, and supplier bills into accounting software every week, causing billing delays and input typos.",
      point2_solution: "Incoming POs and bills are checked against approved quotes and queued for QuickBooks, Xero, Odoo, or Jobber—zero manual data entry.",
      point2_stat: "10–15 hours saved weekly per department",
      point3_title: "Worries About Errors & Canadian Privacy Rules",
      point3_desc: "Business owners refuse tools that auto-send wrong prices or ship customer records to US servers outside Law 25 and PIPEDA rules.",
      point3_solution: "Nothing leaves or posts to accounting without 1-click staff approval, and every file stays strictly in AWS Montreal (ca-central-1).",
      point3_stat: "100% 1-click sign-off & Montreal hosting"
    },
    arsenal: {
      badge: "Four Steps. One Connected Pipeline.",
      title_main: "Faster Quotes. ",
      title_accent: "Zero Re-Typing.",
      subtitle: "One connected workflow that eliminates manual entry between your inbox, Excel price sheets, and existing accounting software.",
      pillar1_title: "1. Fast Quote Drafting (< 2 Min)",
      pillar1_headline: "Turn Customer Emails & PDFs into Ready-to-Send Quotes.",
      pillar1_desc: "Oakivo reads inbound quote requests, looks up your parts, margins, and client history, and drafts an accurate quote ready for review.",
      pillar1_feature1: "Reads emailed specs, Excel sheets, and PDF RFQs automatically.",
      pillar1_feature2: "Applies your exact company pricing rules and volume tiers.",
      pillar1_feature3: "Never sends externally until your estimator clicks Approve.",
      pillar1_tag: "Quote Intake / Estimation",

      pillar2_title: "2. Zero-Typing PO & Bill Entry",
      pillar2_headline: "Convert Approved Quotes into Orders & Bills Without Copy-Paste.",
      pillar2_desc: "When a client approves a quote or sends a PDF purchase order, line items flow cleanly to job tickets and billing drafts.",
      pillar2_feature1: "Matches supplier bills and POs automatically against approved amounts.",
      pillar2_feature2: "Flags price variances and missing quantities before posting.",
      pillar2_feature3: "Recovers 10–15 hours per week for office and accounting staff.",
      pillar2_tag: "POs / Vendor Bills",

      pillar3_title: "3. Connect Software You Already Use",
      pillar3_headline: "Keep QuickBooks, Xero, Odoo, Jobber & Microsoft 365.",
      pillar3_desc: "Zero rip-and-replace. We wire clean, reliable bridges between your inbox and the accounting or dispatch tools your team already knows.",
      pillar3_feature1: "Direct sync with QuickBooks Online/Desktop, Xero, Odoo, and Sage.",
      pillar3_feature2: "Works inside Outlook, Microsoft 365, Google Workspace, and Jobber.",
      pillar3_feature3: "Runs in parallel in a sandbox before touching live accounting books.",
      pillar3_tag: "Existing Stack Bridge",

      pillar4_title: "4. 1-Click Approval & Canada Privacy",
      pillar4_headline: "Software Prepares. Your Team Signs Off. Data Stays in Canada.",
      pillar4_desc: "Built for Quebec Law 25 and federal PIPEDA compliance from day one, with a complete human sign-off log for every transaction.",
      pillar4_feature1: "Human review gate stops every outgoing quote and ledger posting.",
      pillar4_feature2: "Hosted strictly inside Canadian cloud nodes (AWS Montreal ca-central-1).",
      pillar4_feature3: "Client records are never shared or used to train third-party models.",
      pillar4_tag: "Law 25 / PIPEDA / Human Sign-Off"
    },
    steps: {
      badge: "14-Day Rollout",
      title_main: "From Manual Spreadsheets to Clean Flow in ",
      title_accent: "14 Days.",
      subtitle: "No six-month software overhaul. We connect one bottleneck workflow first so your team sees time saved within two weeks.",
      step1_num: "1",
      step1_title: "Days 1–3: Map Your First Quote or PO Workflow",
      step1_time: "Days 1–3",
      step1_desc: "In a focused kickoff, we review your real quotes, PDF POs, and accounting rules with your team and lock scope.",
      step2_num: "2",
      step2_title: "Days 4–9: Sandbox Build Next to Existing Software",
      step2_time: "Days 4–9",
      step2_desc: "We wire the intake, price checks, and QuickBooks/Odoo/Jobber sync inside a safe Canadian sandbox without touching live records.",
      step3_num: "3",
      step3_title: "Days 10–14: Side-by-Side Test & Go-Live",
      step3_time: "Days 10–14",
      step3_desc: "Your staff approves real drafts in 1 click beside existing entries until totals match 100%, then goes live with local Dieppe support."
    },
    local_wedge: {
      badge: "Bilingual Canadian Engineering",
      title: "Direct Access to Founders Who Know Canadian Ops & Privacy.",
      p1: "When an invoice discrepancy stalls month-end close, you should not wait three days for an overseas ticket desk.",
      p2: "Headquartered in Dieppe, New Brunswick, Oakivo gives operations leaders direct English and French founder access across Atlantic Canada, Quebec, and Ontario.",
      p3: "Flat-scope 14-day pilots, real software bridges, and transparent local accountability backed by our 30-day pilot guarantee."
    },
    outcomes: {
      badge: "Measured Results",
      title_main: "Built for Operations. ",
      title_accent: "Proven in Billing.",
      metric1_val: "< 2 min",
      metric1_title: "Draft Quote Turnaround",
      metric1_desc: "Customer emails and PDF specs become priced quotes ready for 1-click approval instead of sitting in the inbox for two days.",
      metric2_val: "10–15h",
      metric2_title: "Weekly Admin Saved",
      metric2_desc: "Eliminate repetitive PO, vendor bill, and invoice re-typing into QuickBooks, Xero, Odoo, or Jobber.",
      metric3_val: "100%",
      metric3_title: "Canadian Data Residency",
      metric3_desc: "Every workflow and backup runs strictly inside AWS Montreal (ca-central-1) under Law 25 and PIPEDA rules.",
      proof_desc: "Every quote, purchase order, and ledger sync runs through isolated Canadian environments with 1-click staff sign-off.",
      proof_pillar1_title: "Zero Blind Posting",
      proof_pillar1_desc: "Drafts pause in your review queue until a team member approves prices and quantities.",
      proof_pillar2_title: "Side-by-Side Verification",
      proof_pillar2_desc: "We run sandbox calculations in parallel against real orders before switching over.",
      proof_pillar3_title: "30-Day Pilot Guarantee",
      proof_pillar3_desc: "Your first automated workflow goes live in 14 days—with clear weekly hours reclaimed.",
      security_title: "Canadian Privacy & Sign-Off Standards",
      security1_title: "1-Click Human Approval Gate",
      security1_desc: "Staff always sees original PDF/email side-by-side before confirming quotes or posting bills.",
      security2_title: "PIPEDA & Quebec Law 25 Ready",
      security2_desc: "Encrypted storage, role-based team permissions, and clean approval audit logs for every entry.",
      security3_title: "Strict AWS Montreal Hosting",
      security3_desc: "Customer quotes, pricing, and financial entries never cross outside Canadian cloud regions."
    },
    landing: {
      hero_headline: "Automated Quote-to-Billing Connected to Your Existing Software.",
      hero_subheadline: "100% bilingual (EN/FR) engineering out of Dieppe, NB. Live in 14 days with 1-click staff approval and strict Canadian hosting.",
      strategic_headline: "Why Teams Pick Oakivo Over Big IT Agencies",
      strategic_body: "Growing companies do not need six-figure software rewrites just to stop re-typing quotes and invoices. Oakivo connects directly to the accounting and job tools you already own, delivers your first live workflow in 14 days, and keeps 100% of records in Canada.",
      capabilities_headline: "How Quote-to-Billing Automation Works",
      cap1_title: "Read Emails & Draft Quotes in < 2 Min",
      cap1_body: "Turn emailed requests and attached PDFs into accurate quotes using your exact pricing tiers and client history.",
      cap2_title: "Pull POs & Vendor Bills Without Typing",
      cap2_body: "Extract line items, quantities, and job numbers cleanly and check them against approved quotes before billing.",
      cap3_title: "Sync to QuickBooks, Xero, Odoo & Jobber",
      cap3_body: "Connect directly to your existing accounting and field tools—no data migration headaches or switching platforms.",
      cap4_title: "1-Click Sign-Off & Canadian Privacy",
      cap4_body: "Nothing sends or posts without team approval, hosted strictly inside AWS Montreal (ca-central-1) under Law 25 and PIPEDA.",
      methodology_headline: "Live in 14 Days",
      step1_title: "1. Free 15-Minute Workflow Audit",
      step1_body: "Show us one quote, PO, or invoice routine typed by hand. Walk away with weekly hours saved and a fixed 14-day pilot scope.",
      step2_title: "2. Sandbox Build Next to Live Tools",
      step2_body: "We wire the bridges in a safe Canadian test environment while your daily invoicing keeps running undisturbed.",
      step3_title: "3. 1-Click Approval & Bilingual Support",
      step3_body: "After side-by-side accuracy checks, your team approves drafts in 1 click—backed by direct senior founders in Atlantic Time."
    },
    drawer: {
      tag: "Free 15-Minute Workflow Audit",
      title: "Book Your Free 15-Min Workflow Audit",
      desc: "Show us one quote, PO, or invoice workflow your team still types manually. Our founders will show how much weekly time you recover with a 14-day pilot.",
      name_label: "Your Name *",
      name_placeholder: "e.g. David Cormier",
      email_label: "Work Email *",
      email_placeholder: "e.g. david@company.ca",
      company_label: "Company Name *",
      company_placeholder: "e.g. Maritime Distribution Inc.",
      focus_label: "Where Should We Start? *",
      focus_opt1: "Fast Quote Drafting (< 2 min)",
      focus_opt2: "Zero-Typing PO & Invoice Entry",
      focus_opt3: "Connect QuickBooks, Xero, Odoo or Jobber",
      focus_opt4: "1-Click Approval & Canadian Data Privacy",
      focus_opt5: "Full 14-Day Quote-to-Billing Pilot",
      bottleneck_label: "Which quote, PO, or invoice task takes too much manual work? *",
      bottleneck_placeholder: "e.g. Copying specs into quotes, typing PDF POs into QuickBooks, matching supplier bills...",
      submit_btn: "Book Free 15-Min Workflow Audit",
      submitting: "Sending Audit Request...",
      success_title: "Workflow Audit Request Received",
      success_desc: "A senior founder from our Dieppe office will review your software stack and follow up within 4 business hours.",
      success_close: "Close & Return to Site",
      footer_badge: "1-Click Approval • No Software Swap",
      footer_region: "Dieppe, New Brunswick • Hosted in Montreal"
    },
    footer: {
      card_tag: "Free 15-Minute Workflow Audit",
      card_title: "Ready to save 10–15 hours weekly on quotes, POs, and invoicing?",
      card_desc: "Show us one manual billing workflow in a free 15-minute call with our Dieppe founders and get a clear 14-day pilot plan.",
      cta_audit: "Book Free 15-Min Workflow Audit",
      callout_tag: "Free 15-Minute Workflow Audit",
      callout_title: "Ready to save 10–15 hours weekly on quotes, POs, and invoicing?",
      callout_desc: "Show us one manual billing workflow in a free 15-minute call with our Dieppe founders and get a clear 14-day pilot plan.",
      callout_btn: "Book Free 15-Min Workflow Audit",
      brand_desc: "Oakivo Solutions Inc. automates quote-to-billing workflows connected directly to your existing accounting and job software—with 1-click human approval and strict Canadian hosting.",
      badge_title: "Dieppe, NB & Across Canada",
      badge_desc: "Bilingual (EN/FR) workflow automation built around QuickBooks, Xero, Odoo, Jobber, and AWS Montreal hosting.",
      focus_tag: "Canadian Operations Automation",
      focus_desc: "Bilingual (EN/FR) workflow automation built around QuickBooks, Xero, Odoo, Jobber, and AWS Montreal hosting.",
      nav_title: "Navigation",
      nav_header: "Navigation",
      solutions_title: "Workflow Capabilities",
      solutions_header: "Workflow Capabilities",
      service_area: "Service Area",
      area_header: "Regional Presence",
      rights: "2026 Oakivo Solutions Inc. All rights reserved.",
      copyright: "© 2026 Oakivo Solutions Inc. All rights reserved.",
      privacy: "Privacy Policy",
      compliance: "Privacy & Compliance"
    },
    chatbot: {
      greeting: "Welcome to Oakivo. We help Canadian teams draft quotes in under 2 minutes and stop re-typing POs and invoices into QuickBooks, Xero, Odoo, or Jobber—with 1-click sign-off and Montreal hosting. What manual step slows your team down today?",
      placeholder: "Ask about quote drafting, PO sync, QuickBooks/Odoo, or Canadian privacy...",
      quick_prompts: [
        "Book a Free 15-Min Workflow Audit",
        "Draft Quotes in Under 2 Minutes",
        "Connect QuickBooks, Xero or Odoo",
        "1-Click Human Approval Rule",
        "Canadian Hosting (Law 25 & PIPEDA)"
      ],
      audit_btn: "Book Free 15-Min Audit"
    },
    verticals: {
      hero_title: "Quote-to-Billing Built for Real Operating Teams.",
      hero_subtitle: "Eliminate manual quote preparation, PDF purchase orders, and invoice double-entry across high-volume Canadian businesses.",
      cards: [
        { title: "Wholesale & Distribution", desc: "Read emailed RFQs and multi-line PDF purchase orders, build quotes from tier pricing, and sync picking & invoices into Odoo or QuickBooks.", impact: "Quotes drafted in < 2 min and zero order re-typing errors." },
        { title: "Manufacturing & Custom Shops", desc: "Pull BOM specs and vendor bills automatically, catch supplier price changes, and keep production schedules aligned with billing.", impact: "10–15 hours saved weekly on PO matching and costing." },
        { title: "Trades & Field Contractors", desc: "Turn site estimates and supplier receipts into Jobber/QuickBooks invoices automatically before crews leave the job site.", impact: "Invoices go out the same day with 1-click office sign-off." },
        { title: "Multi-Site Clinics & Health Services", desc: "Automate insurance billing intake, supplier POs, and clinic reconciliation strictly within AWS Montreal (Law 25 & PIPEDA).", impact: "Zero US data transfers and clean bilingual approval trails." },
        { title: "Transport & Cold Chain Logistics", desc: "Match carrier manifests, rate sheets, and detention charges directly to billing drafts without spreadsheets or lost loads.", impact: "Same-day billing cycles and fewer disputed customer invoices." },
        { title: "Accounting & Advisory Practices", desc: "Standardize client receipt capture, vendor bill verification, and pre-entry exception checks across QuickBooks and Xero.", impact: "Cleaner monthly close with partner review in 1 click." }
      ]
    },
    services: {
      hero_label: "Quote-to-Billing Automation",
      hero_title: "Connect Quotes, POs & Invoices Without Replacing Your Software.",
      service1_title: "Fast Quote Drafting (< 2 Min)",
      service2_title: "Zero-Typing PO & Vendor Bill Entry",
      service3_title: "Connect QuickBooks, Xero, Odoo & Jobber",
      service4_title: "1-Click Human Approval & Canada Hosting",
      list: [
        { title: "Fast Quote Drafting (< 2 Min)", desc: "Read customer emails and PDF attachments, look up your price list, and queue an accurate draft quote ready for estimator sign-off.", insight: "Respond in minutes instead of losing RFQs to delays.", magnet: "quoting" },
        { title: "Zero-Typing PO & Vendor Bill Entry", desc: "Pull purchase orders, packing slips, and supplier invoices directly into billing drafts while flagging price discrepancies.", insight: "Recover 10–15 hours weekly per office team.", magnet: "billing" },
        { title: "Existing Software Integration", desc: "Keep the QuickBooks, Xero, Odoo, Jobber, and Microsoft 365 workflows your staff already knows—no platform replacement.", insight: "Live alongside your books in 14 days.", magnet: "sync" },
        { title: "1-Click Approval & Canadian Privacy", desc: "Nothing sends or posts without a staff click. Every record stays inside AWS Montreal (ca-central-1) for Law 25 and PIPEDA.", insight: "Full human control and clean audit trails.", magnet: "privacy" }
      ],
      cta_title: "Ready to save 10–15 hours weekly without changing software?",
      cta_text: "Show us one manual quote, PO, or invoice workflow in a free 15-minute call with our Dieppe founders.",
      cta_btn: "Book Free 15-Min Workflow Audit"
    },
    caseStudies: {
      hero_title: "Customer Workflow Results",
      hero_subtitle: "How Canadian teams eliminated copy-paste quoting, PO re-entry, and billing delays in 14 days.",
      cases: [
        { id: '1', title: "Atlantic Distribution & Logistics Group", impact: "14 Hours Saved Weekly", quote: "Our coordinators used to spend two hours every morning typing emailed POs into invoicing. Now drafts appear ready to approve in 1 click inside QuickBooks.", author: "VP of Operations", problem: "Multi-line PDF purchase orders and rate adjustments delayed weekly customer billing across four hubs.", solution: "14-Day PO-to-Invoice Sync with 1-Click Approval." },
        { id: '2', title: "Regional Service & Fabrication Contractor", impact: "Quotes Under 2 Minutes", quote: "Estimates that waited three days now go out the same hour—using our exact parts pricing, hosted in Canada, with zero extra admin hires.", author: "General Manager", problem: "Slow manual quote prep from PDF blueprints and supplier price sheets cost high-margin bids.", solution: "Fast Quote Drafting + Supplier Price Sync." }
      ]
    },
    about: {
      hero_title: "Practical Operations Automation Built by Senior Canadian Founders.",
      hero_subtitle: "Based in Dieppe, New Brunswick, we help Canadian companies eliminate manual quote, PO, and invoice re-typing in 14 days—without enterprise bloat or offshore queues.",
      standard_title: "Why Operators Choose Oakivo",
      standard_p1: "Growing companies do not need massive consulting retainers or multi-month software migrations just to get clean quotes out faster and keep invoicing accurate.",
      standard_p2: "Oakivo delivers one focused system: connect your inbox and PDFs to the software you already run, keep every posting gated by 1-click staff approval, and launch in 14 days.",
      standard_p3: "Our bilingual English and French founding team works directly from Dieppe, hosting 100% of records in AWS Montreal under Law 25 and PIPEDA rules.",
      leadership_title: "Founders & Engineering",
      experts_section_badge: "Dieppe, NB Headquarters",
      experts_section_title: "Meet the Team Behind Your Rollout",
      experts_section_subtitle: "Direct bilingual (EN/FR) access to senior engineers and workflow specialists in Atlantic Time—zero offshore ticket handoffs.",
      experts_badge_location: "Dieppe, NB (AST)",
      experts_bilingual_tag: "Dieppe, NB Hub",
      team: [
        { 
          name: "Ahmed Bello, M.Sc.", 
          role: "Founder & Cloud Architecture Lead", 
          bio: "12+ years building reliable Canadian cloud environments (AWS Montreal), access controls, and secure data pipelines for operating businesses.", 
          credentials: ["M.Sc.", "CISSP", "AWS Security Specialist", "CKA"], 
          location: "Dieppe, NB",
          headshot: "/team/ahmed-bello.jpg?v=4",
          linkedin: "https://www.linkedin.com/company/oakivo" 
        },
        { 
          name: "Funmilayo Akinsiku, P.Eng.", 
          role: "Automation & Accounting Integration Engineer", 
          bio: "Builds reliable intake pipelines and API bridges connecting PDFs, Excel price lists, QuickBooks, Xero, Odoo, and validation gates.", 
          credentials: ["P.Eng. (Alberta)", "Automation Engineering", "API Integrations"], 
          location: "Calgary, AB",
          headshot: "/team/funmilayo-akinsiku.jpg",
          linkedin: "https://www.linkedin.com/company/oakivo" 
        },
        { 
          name: "Fawaz Bello", 
          role: "Cloud Reliability & Integration Specialist", 
          bio: "Maintains monitoring, automated backup tests, and fast response alerts across our Canadian hosting environments.", 
          credentials: ["AWS Certified", "Infrastructure Reliability", "Monitoring"], 
          location: "Dieppe, NB",
          headshot: "/team/fawaz-bello.jpg",
          linkedin: "https://www.linkedin.com/company/oakivo" 
        },
        { 
          name: "Taiwo Owoeye", 
          role: "Workflow Mapping & Business Analyst", 
          bio: "Maps customer quoting rules, PO approval chains, and accounting exceptions side-by-side with client office teams.", 
          credentials: ["Business Analysis (BA)", "Quote-to-Billing Mapping", "Process Design"], 
          location: "Dieppe, NB",
          headshot: "/team/taiwo-owoeye.jpg",
          linkedin: "https://www.linkedin.com/company/oakivo" 
        }
      ]
    },
    brochure: {
      download_btn: "Download PDF Overview",
      downloading: "Generating PDF...",
      success: "Overview PDF downloaded",
      error: "Failed to generate PDF. Please try again.",
      title: "Oakivo Solutions Inc. - Quote-to-Billing Workflow Automation",
      subtitle: "14-Day Pilot Overview, Supported Software & Canadian Privacy Controls"
    },
    methodology_timeline: {
      badge: "14-Day Client Rollout",
      title_main: "How We Launch: ",
      title_accent: "Live in 14 Days",
      subtitle: "Click any stage to inspect deliverables, safety checks, and what your team verifies at every step.",
      step1: {
        num: "01",
        name: "Workflow & Price-Rule Mapping",
        duration: "Days 1–3",
        short_desc: "Review sample emails, PDF quotes, supplier bills, and your accounting setup to lock one clear pilot.",
        deliverables_title: "What We Deliver:",
        deliverables: [
          "Exact field map between emails/PDFs and QuickBooks/Odoo/Jobber",
          "Margin, tax, and line-item approval rules sign-off",
          "Hourly time-savings target and 14-day schedule",
          "AWS Montreal privacy configuration plan (Law 25 / PIPEDA)"
        ],
        badge: "Scope & Baseline",
        outcome: "Plain-English 14-day pilot scope—no 200-page consulting deck."
      },
      step2: {
        num: "02",
        name: "Sandbox Build Next to Live Tools",
        duration: "Days 4–9",
        short_desc: "Build and test your quote drafting and PO sync inside an isolated Canadian sandbox—zero risk to live ledgers.",
        deliverables_title: "What We Deliver:",
        deliverables: [
          "Automated reading of inbound RFQs, POs, and vendor PDFs",
          "Direct connector to QuickBooks, Xero, Odoo, or Jobber",
          "1-Click Human Approval dashboard for staff review",
          "Discrepancy alerts when supplier pricing or tax differs"
        ],
        badge: "Sandbox Build",
        outcome: "Zero disruption to daily quotes, jobs, or accounting close."
      },
      step3: {
        num: "03",
        name: "Parallel Verification & Go-Live",
        duration: "Days 10–14+",
        short_desc: "Verify drafts side-by-side with your team, train staff in 30 minutes, and back it with direct Dieppe support.",
        deliverables_title: "What We Deliver:",
        deliverables: [
          "Side-by-side accuracy check on real orders before cutover",
          "Bilingual (EN/FR) staff walkthrough and quick-reference guide",
          "Full Canadian hosting with encrypted logs (AWS Montreal)",
          "30-day pilot guarantee + ongoing Atlantic Time support"
        ],
        badge: "Go-Live & Support",
        outcome: "Your team approves drafts in 1 click instead of spending 10–15 hours weekly typing."
      }
    },
    careers: {
      hero_title: "Join the Oakivo Engineering Team.",
      hero_subtitle: "We build practical workflow automation and Canadian cloud infrastructure from Dieppe, New Brunswick.",
      values: [
        { title: "Practical Systems", desc: "We replace hours of copy-paste busywork with simple software tools teams trust." },
        { title: "Zero Fluff", desc: "Clear 14-day pilots, measurable hours saved, and honest human accountability." },
        { title: "Canadian Built", desc: "Based in Dieppe, NB, supporting Canadian operators in both English and French." },
        { title: "Reliability First", desc: "Every integration includes human review gates, audit trails, and clean error handling." }
      ],
      apply_title: "Work With Us",
      apply_text: "Are you an integration engineer, cloud specialist, or workflow analyst who enjoys solving real operational problems for Canadian businesses?",
      apply_btn: "Send Your Profile",
      email_link: "careers@oakivo.com"
    },
    contact: {
      success_title: "Workflow Audit Request Confirmed.",
      success_message: "A founder from our Dieppe office will review your software stack and follow up within 4 business hours.",
      form_title: "Request Free 15-Minute Workflow Audit",
      label_name: "Your Name",
      label_email: "Work Email",
      label_q1: "Which quote, PO, or invoice routine takes too much manual work?",
      label_q2: "What accounting or job software do you use today?",
      label_q3: "When would you like to launch your first workflow?",
      placeholder_q1: "e.g. Drafting quotes from PDF specs, re-typing POs into QuickBooks, matching vendor bills...",
      placeholder_q2: "e.g. QuickBooks Online, Xero, Odoo, Jobber, Excel, Microsoft 365...",
      placeholder_q3: "e.g. This month (14-day pilot), next 30 days, next quarter...",
      submit_btn: "Request Free 15-Min Workflow Audit"
    },
    
    risk_calculator: {
      title: "Risk Assessment Calculator",
      subtitle: "Evaluate your DevSecOps maturity and infrastructure posture in 60 seconds.",
      questions: [
        {
          id: 1,
          category: "Infrastructure Deployment",
          title: "How do you currently provision and manage your cloud infrastructure?",
          options: [
            { id: '1a', label: "Manually via Cloud Provider Consoles (AWS/Azure GUI)", desc: "High risk of human error and configuration drift." },
            { id: '1b', label: "Mix of manual processes and basic scripts", desc: "Inconsistent deployments and limited auditability." },
            { id: '1c', label: "Infrastructure-as-Code (Terraform, CloudFormation)", desc: "Standardized, version-controlled deployments." },
            { id: '1d', label: "IaC with integrated Policy-as-Code (OPA, Checkov)", desc: "Continuous compliance and proactive misconfiguration blocking." }
          ]
        },
        {
          id: 2,
          category: "Access & Identity",
          title: "How is access to critical production workloads governed?",
          options: [
            { id: '2a', label: "Static passwords and shared credentials", desc: "Critical vulnerability to credential stuffing and phishing." },
            { id: '2b', label: "Standard MFA on primary accounts", desc: "Basic protection, but vulnerable to session hijacking." },
            { id: '2c', label: "SSO with Role-Based Access Control (RBAC)", desc: "Centralized identity management." },
            { id: '2d', label: "Context-aware Zero-Trust (Device posture, mTLS)", desc: "Cryptographic identity verification for every request." }
          ]
        },
        {
          id: 3,
          category: "Threat Detection",
          title: "What is your primary mechanism for identifying security breaches?",
          options: [
            { id: '3a', label: "Reactive (Customer reports, apparent downtime)", desc: "Accepting unquantified risk." },
            { id: '3b', label: "Manual log reviews and basic alerts", desc: "High mean-time-to-detect (MTTD)." },
            { id: '3c', label: "Centralized SIEM with automated anomaly detection", desc: "Proactive identification of known threats." },
            { id: '3d', label: "Kernel-level eBPF monitoring and automated SOAR", desc: "Immediate autonomous mitigation of anomalous behavior." }
          ]
        },
        {
          id: 4,
          category: "Compliance & Auditing",
          title: "How do you maintain compliance with regulatory frameworks (SOC 2, ISO 27001)?",
          options: [
            { id: '4a', label: "We do not formally track compliance", desc: "Significant liability and commercial blocker." },
            { id: '4b', label: "Manual spreadsheet tracking and periodic audits", desc: "High risk of compliance drift between audits." },
            { id: '4c', label: "Automated evidence collection (e.g., Vanta, Drata)", desc: "Strong baseline, but still reactive." },
            { id: '4d', label: "Continuous compliance mapped directly to IaC pipelines", desc: "Cryptographically verifiable real-time compliance." }
          ]
        },
        {
          id: 5,
          category: "Incident Response",
          title: "What is your capability to recover from a major ransomware event?",
          options: [
            { id: '5a', label: "No formal disaster recovery plan", desc: "Existential risk to business continuity." },
            { id: '5b', label: "Standard backups (same environment/account)", desc: "Backups are exposed to lateral movement during an attack." },
            { id: '5c', label: "Immutable, air-gapped backups", desc: "Data is isolated, though full rebuild remains manual." },
            { id: '5d', label: "Automated multi-region infrastructure rebuild pipelines", desc: "Recovery Time Objective (RTO) measured in minutes." }
          ]
        }
      ],
      results: {
        score: "Risk Maturity Score",
        level: "Maturity Level:",
        critical: "Critical Risk Exposure",
        moderate: "Moderate Maturity",
        advanced: "Advanced DevSecOps",
        request_audit: "Request Comprehensive Architecture Audit",
        submit: "Submit Assessment"
      }
    },
    solutions_in_action: {
      badge: "Workflow Preview",
      title: "Quote-to-Billing in Action",
      subtitle: "See how incoming customer emails become priced quotes, approved orders, and clean ledger entries in four simple steps.",
      demo: "Workflow Demo",
      videos: [
        {
          id: "quoting",
          title: "Fast Quote Drafting (< 2 Min)",
          description: "Oakivo reads incoming RFQs and supplier sheets, calculates exact margins, and prepares a ready-to-approve quote."
        },
        {
          id: "billing",
          title: "Zero-Typing PO & Bill Entry",
          description: "Vendor bills and PDF purchase orders extract cleanly, checking quantities and tax lines against approved orders."
        },
        {
          id: "sync",
          title: "Accounting & Job Tool Sync",
          description: "Approved items flow directly into QuickBooks, Xero, Odoo, or Jobber—zero double-entry for your office team."
        },
        {
          id: "privacy",
          title: "1-Click Approval & Canada Hosting",
          description: "Your team approves drafts side-by-side with original PDFs inside AWS Montreal (Law 25 & PIPEDA compliant)."
        }
      ]
    },
    insights: {
      title: "Workflow Guides & Canadian Privacy Notes",
      subtitle: "Practical playbooks on eliminating quote-to-billing copy-paste, syncing accounting tools, and keeping business data in Canada.",
      search_placeholder: "Search guides on quoting, QuickBooks, Odoo, Law 25...",
      no_results: "No guides found",
      no_results_desc: "Try adjusting your search keywords to see related articles.",
      read_time: "min read",
      author: "By",
      back: "Back to all insights",
      read_article: "Read Article"
    },
    booking: {
      hero_title: "Free 15-Minute Workflow Audit.",
      hero_subtitle: "Show us one quote, PO, or invoice routine still typed by hand. Leave with a clear 14-day pilot plan connected to your existing software.",
      success_title: "Workflow Audit Scheduled.",
      success_message: "A calendar invitation has been sent to your work email."
    },
    caps: {
      badge: "How Oakivo Helps",
      title: "One Quote-to-Billing System",
      subtitle: "Draft quotes faster, stop re-typing POs and invoices into accounting, and keep your team in control with 1-click sign-off.",
      cta: "See 14-Day Rollout",
      cspm_title: "Fast Quote Drafting (< 2 Min)",
      cspm_desc: "Read emailed specs and PDFs, apply your exact company pricing rules, and prepare draft quotes before competitors reply.",
      cspm_f1: "Uses your live price lists",
      cspm_f2: "Side-by-side PDF verification",
      cspm_f3: "1-click approval before send",
      ci_title: "Zero-Typing PO & Bill Entry",
      ci_desc: "Turn approved orders and incoming supplier bills into draft ledger entries automatically without manual copy-paste.",
      ci_f1: "10–15 hrs saved weekly",
      ci_f2: "Automatic variance flags",
      ci_f3: "Full line-item traceability",
      iam_title: "Connect Existing Software",
      iam_desc: "Sync cleanly with QuickBooks, Xero, Odoo, Jobber, and Microsoft 365 without replacing your current tools.",
      iam_f1: "No platform migration",
      iam_f2: "Sandbox tested first",
      iam_f3: "Clean exception logs",
      odoo_title: "Canadian Privacy & Ownership",
      odoo_desc: "Hosted strictly inside AWS Montreal (ca-central-1) under Law 25 and PIPEDA with complete staff sign-off control.",
      odoo_f1: "Strict Montreal residency",
      odoo_f2: "1-click approval trail",
      odoo_f3: "Zero third-party training"
    },
    bento: {
      mod_title: "Draft Accurate Customer Quotes in Under 2 Minutes.",
      mod_subtitle: "Fast Quote Intake & Margin Verification",
      mod_desc: "Read incoming emails and attached PDFs, match against your price list, and present a ready-to-send quote draft for 1-click sign-off.",
      mod_impact: "Average quote preparation speed",
      mod_f1: "Extracts line items from customer emails, spreadsheets, and PDFs",
      mod_f2: "Applies your volume pricing, taxes, and customer history automatically",
      mod_f3: "Highlights low-margin lines or missing part codes before review",
      mod_f4: "Nothing sends externally without estimator approval",
      cloud_title: "Stop Re-Typing POs and Bills Into Your Accounting Tool.",
      cloud_subtitle: "Zero-Typing PO, Invoice & Job Sync",
      cloud_desc: "Connect directly to QuickBooks, Xero, Odoo, Jobber, and Excel so approved orders and supplier bills sync cleanly.",
      cloud_impact: "Saved weekly per operations team",
      cloud_f1: "Matches supplier bills and PDF purchase orders against approved quotes",
      cloud_f2: "Keeps the accounting and job tools your team already knows",
      cloud_f3: "Tested side-by-side in a sandbox before live ledger sync",
      cloud_f4: "Eliminates costly billing typos and delayed month-end close",
      sec_title: "1-Click Human Approval. Hosted Strictly in Canada.",
      sec_subtitle: "Built for Quebec Law 25 & Federal PIPEDA Rules",
      sec_desc: "Your staff approves every quote and invoice entry with one click, while customer data never leaves AWS Montreal.",
      sec_impact: "Canadian cloud residency & sign-off control",
      sec_f1: "Visual side-by-side view comparing draft fields against the source PDF",
      sec_f2: "Hosted strictly inside AWS Canada Central (ca-central-1)",
      sec_f3: "Full bilingual (EN/FR) audit trail showing who approved each entry",
      sec_f4: "Your business files are never used to train outside models",
      odoo_title: "Sync Approved Orders Straight Into Odoo Without Re-Typing.",
      odoo_subtitle: "Odoo & Accounting Workflow Bridge",
      odoo_desc: "Keep your existing Odoo setup running smoothly while automating RFQ intake, PO checks, and customer invoice drafts.",
      odoo_impact: "Launch timeline for your first workflow",
      odoo_f1: "Two-way sync between customer inbox and Odoo quotes/orders",
      odoo_f2: "Automated vendor bill matching against receiving slips",
      odoo_f3: "Staff approves every draft inside a clean 1-click queue",
      odoo_f4: "Direct bilingual engineering support from Dieppe, NB"
    },
    not_found: {
      badge: "HTTP 404 • Page Not Found",
      title: "This Page Has Moved or Does Not Exist",
      subtitle: "The link you followed may be outdated. Return home or book a quick 15-minute workflow audit below.",
      cta_home: "Back to Home",
      cta_services: "See How Quote-to-Billing Works",
      cta_compliance: "Canadian Privacy & Compliance",
      cta_audit: "Book Free 15-Min Workflow Audit"
    },
    compliance_hub: {
      badge: "Canadian Privacy & Compliance",
      title: "Canadian Data Residency & Approval Controls",
      subtitle: "Workflow controls engineered specifically for Canadian privacy rules—keeping data strictly in Canada with verifiable human sign-off.",
      cta_schedule: "Book Free 15-Min Workflow Audit",
      cta_audit: "Review Compliance Checklist",
      bill_c26_title: "Bill C-26 (CCSPA) Continuity Readiness",
      bill_c26_desc: "Clear incident logging, role-based access controls, and vendor isolation for Canadian regulated organizations.",
      pipeda_title: "PIPEDA & Quebec Law 25 Residency",
      pipeda_desc: "Strict domestic Canadian storage (AWS ca-central-1), encrypted backups, and zero cross-border transfers.",
      soc2_title: "Auditable Approval Logs",
      soc2_desc: "Every quote sent and invoice posted carries an immutable timestamp and human approver record."
    }
  },
  fr: {
    nav: { 
      home: 'Accueil', 
      capabilities: 'Solutions', 
      industries: 'Industries', 
      insights: 'Méthodologie',
      firm: 'Pourquoi Oakivo', 
      contact: 'Contact', 
      careers: 'Carrières',
      booking: 'Prendre Rendez-vous',
      compliance: 'Conformité',
      grader: 'Évaluateur',
      privacy: 'Confidentialité',
      solutions: 'Solutions',
      locations: 'Régions',
      research: 'Perspectives'
    },
    trust: {
      soc2: "Certifié SOC 2 Type II",
      iso27001: "Conforme ISO 27001",
      pipeda: "Résidence des Données LPRPDE",
      bill_c26: "Conforme Loi C-26 (LSPCY)",
      law25: "Conforme Loi 25 (Québec)",
      aws: "Partenaire Avancé AWS",
      k8s: "Certifié Kubernetes (KCSP)",
      terraform: "Certifié HashiCorp Terraform"
    },
    common: {
      step: "ÉTAPE",
      cta_book_audit: "Audit Gratuit de Vos Flux (15 Min)",
      cta_audit: "Audit Gratuit (15 Min)",
      cta_blueprint: "Obtenir Votre Plan en 14 Jours",
      cta_explore_arsenal: "Voir le Fonctionnement",
      cta_meet: "Rencontrer l'Équipe à Dieppe",
      cta_mobile_sticky: "Audit Gratuit (15 Min)",
      cta_schedule: "Réserver Audit (15 Min)",
      submitting: "Envoi de la demande...",
      success: "Demande d'Audit Transmise !",
      guarantee: "100 % Bilingue (FR/EN) • Accès Direct aux Fondateurs • Siège à Dieppe, N.-B.",
      no_disruption: "Gardez QuickBooks, Xero, Odoo & Jobber",
      regional_focus: "Automatisation Devis-Facturation au Canada",
      regional_sub: "Dieppe / Moncton • Montréal • Halifax • Charlottetown • Ottawa"
    },
    hero: {
      badge: "Économisez 10 à 15 h par Semaine • Logiciels Connectés • Hébergé au Canada",
      headline_main: "Gagnez Vos Devis en 2 Minutes.",
      headline_accent: "Récupérez Votre Semaine.",
      subtitle: "Le temps est l’actif le plus précieux de votre entreprise. Oakivo transforme vos courriels et PDF en devis chiffrés en moins de 2 minutes et élimine la ressaisie des commandes et factures dans QuickBooks, Xero ou Odoo — avec votre validation en 1 clic.",
      cta: "Audit Gratuit de Vos Flux (15 Min)",
      secondary_cta: "Voir le Fonctionnement",
      guarantee: "Vos logiciels actuels conservés • Validation en 1 clic • Hébergé au Canada",
      video_tag: "GAIN DE TEMPS DEVIS & FACTURATION",
      video_desc: "Une mise en place concrète qui fait économiser des heures chaque semaine en reliant courriels, PDF et validations à votre logiciel comptable."
    },
    problem: {
      badge: "Où les Équipes Perdent 10 à 15 h par Semaine",
      title_main: "Devis Lents, Double Saisie et Tableurs Isolés.",
      title_accent: "Réglé en 14 Jours.",
      subtitle: "Les équipes administratives perdent des journées précieuses à copier des lignes depuis des courriels et des PDF vers leurs outils de facturation.",
      point1_title: "Des Soumissions Qui Dorment Dans les Courriels",
      point1_desc: "Préparer un devis complet depuis un courriel client et vos grilles de prix prend souvent des heures, faisant perdre des contrats rapides.",
      point1_solution: "Oakivo lit la demande entrante et prépare le devis complet selon vos tarifs en moins de 2 minutes — prêt pour votre approbation en 1 clic.",
      point1_stat: "Devis préparés en moins de 2 minutes",
      point2_title: "Bons de Commande & Factures Retapés à la Main",
      point2_desc: "Votre équipe recopie encore des bons de commande PDF et factures fournisseurs chaque semaine, causant retards et erreurs de frappe.",
      point2_solution: "Les bons et factures sont vérifiés face au devis approuvé et transmis vers QuickBooks, Xero, Odoo ou Jobber — zéro frappe manuelle.",
      point2_stat: "10 à 15 heures récupérées par semaine",
      point3_title: "Crainte d'Erreurs & Exigences Loi 25 / LPRPDE",
      point3_desc: "Les dirigeants refusent qu'un outil envoie de mauvais prix tout seul ou transfère leurs dossiers clients vers des serveurs américains.",
      point3_solution: "Rien n'est envoyé ni comptabilisé sans votre validation en 1 clic, et toutes vos données demeurent sur AWS Montréal (ca-central-1).",
      point3_stat: "100 % validation humaine & hébergement Montréal"
    },
    arsenal: {
      badge: "Quatre Étapes. Un Seul Flux Connecté.",
      title_main: "Devis Rapides. ",
      title_accent: "Zéro Double Saisie.",
      subtitle: "Un flux unifié qui supprime la saisie répétitive entre vos courriels, vos feuilles Excel et votre logiciel comptable existant.",
      pillar1_title: "1. Devis Préparés en < 2 Min",
      pillar1_headline: "Transformez Vos Courriels & PDF en Soumissions Prêtes.",
      pillar1_desc: "Oakivo lit la demande entrante, applique vos coûts, marges et tarifs clients, et prépare un devis propre à valider.",
      pillar1_feature1: "Analyse automatique des demandes par courriel, Excel et PDF.",
      pillar1_feature2: "Application fidèle de vos grilles de prix et paliers.",
      pillar1_feature3: "Aucun envoi externe avant votre clic d'approbation.",
      pillar1_tag: "Devis / Estimation",

      pillar2_title: "2. Bons & Factures Sans Frappe",
      pillar2_headline: "Passez du Devis Approuvé à la Facture Sans Copier-Coller.",
      pillar2_desc: "Dès qu'un client confirme ou transmet un bon de commande PDF, les lignes passent directement vers vos bons de travail et brouillons comptables.",
      pillar2_feature1: "Rapprochement automatique des factures fournisseurs et bons de commande.",
      pillar2_feature2: "Alerte immédiate en cas d'écart de prix ou de quantité.",
      pillar2_feature3: "10 à 15 h/semaine libérées pour l'administration et les ventes.",
      pillar2_tag: "Bons de Commande / Factures",

      pillar3_title: "3. Connecté à Vos Logiciels Actuels",
      pillar3_headline: "Gardez QuickBooks, Xero, Odoo, Jobber & Microsoft 365.",
      pillar3_desc: "Aucune migration risquée. Nous créons des ponts fiables entre votre boîte de réception et les outils que votre équipe connaît déjà.",
      pillar3_feature1: "Synchronisation QuickBooks Online/Desktop, Xero, Odoo et Sage.",
      pillar3_feature2: "Intégration fluide avec Outlook, Microsoft 365, Google Workspace et Jobber.",
      pillar3_feature3: "Tests parallèles en bac à sable avant toute mise en production.",
      pillar3_tag: "Pont Logiciels Existants",

      pillar4_title: "4. Validation 1 Clic & Confidentialité Canada",
      pillar4_headline: "Le Système Prépare. Votre Équipe Valide. Données au Canada.",
      pillar4_desc: "Conçu dès le départ pour la Loi 25 du Québec et la LPRPDE fédérale, avec journal d'approbation complet pour chaque écriture.",
      pillar4_feature1: "Sas humain obligatoire avant tout envoi ou écriture comptable.",
      pillar4_feature2: "Hébergement strictement au Canada (AWS Montréal ca-central-1).",
      pillar4_feature3: "Zéro partage et zéro entraînement de modèles externes sur vos dossiers.",
      pillar4_tag: "Loi 25 / LPRPDE / Contrôle 1 Clic"
    },
    steps: {
      badge: "Déploiement en 14 Jours",
      title_main: "De Vos Tableurs Manuels au Flux Fluide en ",
      title_accent: "14 Jours.",
      subtitle: "Pas de refonte informatique de six mois. Nous connectons d'abord un goulot précis pour libérer du temps dès la deuxième semaine.",
      step1_num: "1",
      step1_title: "Jours 1–3 : Cartographie d'un Premier Flux",
      step1_time: "Jours 1–3",
      step1_desc: "Nous analysons vos vrais devis, bons PDF et règles comptables avec votre équipe afin de fixer un pilote précis.",
      step2_num: "2",
      step2_title: "Jours 4–9 : Montage en Bac à Sable Canadien",
      step2_time: "Jours 4–9",
      step2_desc: "Nous relions vos entrées, grilles de prix et QuickBooks/Odoo/Jobber en environnement test sans toucher vos livres actuels.",
      step3_num: "3",
      step3_title: "Jours 10–14 : Vérification & Mise en Ligne",
      step3_time: "Jours 10–14",
      step3_desc: "Votre équipe approuve en 1 clic en parallèle jusqu'à concordance à 100 %, puis passe en direct avec notre soutien de Dieppe."
    },
    local_wedge: {
      badge: "Ingénierie Canadienne Bilingue",
      title: "Accès Direct aux Fondateurs qui Maîtrisent Vos Opérations.",
      p1: "Quand un écart de facture bloque la fin de mois, vous ne devriez pas attendre trois jours une réponse d'un centre d'appels étranger.",
      p2: "Établie à Dieppe au Nouveau-Brunswick, Oakivo offre un accompagnement direct en français et en anglais partout au Québec, en Atlantique et en Ontario.",
      p3: "Pilotes de 14 jours à portée claire, vrais connecteurs comptables et garantie de résultats sur 30 jours."
    },
    outcomes: {
      badge: "Résultats Mesurés",
      title_main: "Conçu pour le Terrain. ",
      title_accent: "Prouvé sur la Facturation.",
      metric1_val: "< 2 min",
      metric1_title: "Préparation des Devis",
      metric1_desc: "Les demandes par courriel et PDF deviennent des brouillons chiffrés prêts à approuver au lieu d'attendre deux jours.",
      metric2_val: "10–15h",
      metric2_title: "Économisées Chaque Semaine",
      metric2_desc: "Supprimez la saisie manuelle répétitive des bons de commande et factures dans QuickBooks, Xero, Odoo ou Jobber.",
      metric3_val: "100%",
      metric3_title: "Données Hébergées au Canada",
      metric3_desc: "Chaque flux et sauvegarde réside exclusivement à AWS Montréal (ca-central-1) selon la Loi 25 et la LPRPDE.",
      proof_desc: "Chaque devis, bon de commande et écriture transite par un environnement canadien isolé avec validation humaine en 1 clic.",
      proof_pillar1_title: "Zéro Envoi Aveugle",
      proof_pillar1_desc: "Chaque brouillon attend dans votre file de validation qu'un membre de votre équipe confirme prix et quantités.",
      proof_pillar2_title: "Vérification en Parallèle",
      proof_pillar2_desc: "Nous comparons les résultats en bac à sable sur vos commandes réelles avant la bascule.",
      proof_pillar3_title: "Garantie Pilote 30 Jours",
      proof_pillar3_desc: "Votre premier flux est en ligne en 14 jours avec des heures récupérées mesurables chaque semaine.",
      security_title: "Normes Canadiennes de Confidentialité et Contrôle",
      security1_title: "Validation Humaine en 1 Clic",
      security1_desc: "Votre personnel voit toujours le PDF ou courriel d'origine côte à côte avant d'approuver un devis ou une facture.",
      security2_title: "Conforme Loi 25 (Québec) & LPRPDE",
      security2_desc: "Stockage chiffré, permissions par rôle et historique clair indiquant qui a validé chaque opération.",
      security3_title: "Hébergement Strict AWS Montréal",
      security3_desc: "Vos devis, tarifs et écritures financières ne quittent jamais les centres de données canadiens."
    },
    landing: {
      hero_headline: "Devis-Facturation Automatisé Connecté à Vos Logiciels Actuels.",
      hero_subheadline: "Ingénierie 100 % bilingue (FR/EN) depuis Dieppe, N.-B. En ligne en 14 jours avec validation 1 clic et hébergement canadien.",
      strategic_headline: "Pourquoi Choisir Oakivo Plutôt qu'un Gros Cabinet",
      strategic_body: "Les entreprises d'ici n'ont pas besoin de refontes à six chiffres simplement pour cesser de retaper des soumissions et des factures. Oakivo se connecte directement à vos logiciels actuels, déploie votre premier flux en 14 jours et garde 100 % des données au Canada.",
      capabilities_headline: "Le Fonctionnement Devis-Facturation",
      cap1_title: "Lire les Demandes & Rédiger en < 2 Min",
      cap1_body: "Transformez les courriels entrants et PDF en soumissions exactes d'après vos grilles de prix et historiques clients.",
      cap2_title: "Extraire Bons & Factures Sans Frappe",
      cap2_body: "Récupérez articles, quantités et numéros de projet proprement, en vérifiant les écarts avant l'envoi en facturation.",
      cap3_title: "Relier QuickBooks, Xero, Odoo & Jobber",
      cap3_body: "Synchronisez directement vos logiciels comptables et de terrain actuels sans aucune migration pénible.",
      cap4_title: "Validation 1 Clic & Données au Canada",
      cap4_body: "Rien ne part sans votre accord, et tout demeure hébergé sur AWS Montréal (ca-central-1) selon la Loi 25 et la LPRPDE.",
      methodology_headline: "En Ligne en 14 Jours",
      step1_title: "1. Audit Gratuit de Vos Flux (15 Min)",
      step1_body: "Montrez-nous une routine manuelle de devis, bon ou facture. Repartez avec les heures récupérables et un plan clair de 14 jours.",
      step2_title: "2. Montage Parallèle en Bac à Sable",
      step2_body: "Nous branchons vos connecteurs dans un environnement test au Canada sans interrompre votre facturation quotidienne.",
      step3_title: "3. Approbation 1 Clic & Soutien Direct",
      step3_body: "Après validation côte à côte, votre équipe approuve en 1 clic — avec le soutien direct des fondateurs à Dieppe."
    },
    drawer: {
      tag: "Audit Gratuit de Vos Flux (15 Min)",
      title: "Réservez Votre Audit Gratuit (15 Min)",
      desc: "Montrez-nous un devis, un bon de commande ou une facture retapée à la main. Nos fondateurs chiffreront vos heures récupérables avec un pilote de 14 jours.",
      name_label: "Votre nom *",
      name_placeholder: "ex. David Cormier",
      email_label: "Courriel professionnel *",
      email_placeholder: "ex. david@entreprise.ca",
      company_label: "Entreprise *",
      company_placeholder: "ex. Distribution Maritime Inc.",
      focus_label: "Par Où Commencer ? *",
      focus_opt1: "Préparation Rapide de Devis (< 2 min)",
      focus_opt2: "Saisie Auto des Bons & Factures",
      focus_opt3: "Connexion QuickBooks, Xero, Odoo ou Jobber",
      focus_opt4: "Validation 1 Clic & Données au Canada",
      focus_opt5: "Pilote Complet Devis-Facturation (14 jours)",
      bottleneck_label: "Quelle tâche manuelle de devis, bon ou facture vous ralentit le plus ? *",
      bottleneck_placeholder: "ex. Préparer les devis depuis les PDF, retaper les bons dans QuickBooks, vérifier les factures fournisseurs...",
      submit_btn: "Réserver Mon Audit Gratuit (15 Min)",
      submitting: "Envoi de la demande...",
      success_title: "Demande d'Audit Reçue",
      success_desc: "Un fondateur de notre bureau de Dieppe examinera vos logiciels et vous contactera sous 4 heures ouvrables.",
      success_close: "Fermer et Revenir au Site",
      footer_badge: "Validation 1 Clic • Zéro Changement de Logiciel",
      footer_region: "Dieppe, Nouveau-Brunswick • Hébergé à Montréal"
    },
    footer: {
      card_tag: "Audit Gratuit de Vos Flux (15 Min)",
      card_title: "Prêt à récupérer 10 à 15 h par semaine sur vos devis et factures ?",
      card_desc: "Montrez-nous un flux manuel lors d'un appel de 15 minutes avec nos fondateurs à Dieppe et repartez avec un plan de pilote en 14 jours.",
      cta_audit: "Audit Gratuit de Vos Flux (15 Min)",
      callout_tag: "Audit Gratuit de Vos Flux (15 Min)",
      callout_title: "Prêt à récupérer 10 à 15 h par semaine sur vos devis et factures ?",
      callout_desc: "Montrez-nous un flux manuel lors d'un appel de 15 minutes avec nos fondateurs à Dieppe et repartez avec un plan de pilote en 14 jours.",
      callout_btn: "Audit Gratuit de Vos Flux (15 Min)",
      brand_desc: "Oakivo Solutions Inc. automatise la chaîne devis-facturation directement dans vos logiciels comptables et opérationnels actuels, avec validation en 1 clic et hébergement strictement canadien.",
      badge_title: "Dieppe, N.-B. & Partout au Canada",
      badge_desc: "Automatisation bilingue (FR/EN) connectée à QuickBooks, Xero, Odoo, Jobber et hébergée à AWS Montréal.",
      focus_tag: "Automatisation des Opérations Canadiennes",
      focus_desc: "Automatisation bilingue (FR/EN) connectée à QuickBooks, Xero, Odoo, Jobber et hébergée à AWS Montréal.",
      nav_title: "Navigation",
      nav_header: "Navigation",
      solutions_title: "Chaîne Devis-Facturation",
      solutions_header: "Chaîne Devis-Facturation",
      service_area: "Zone Desservie",
      area_header: "Présence Régionale",
      rights: "2026 Oakivo Solutions Inc. Tous droits réservés.",
      copyright: "© 2026 Oakivo Solutions Inc. Tous droits réservés.",
      privacy: "Politique de Confidentialité",
      compliance: "Confidentialité & Conformité"
    },
    chatbot: {
      greeting: "Bienvenue chez Oakivo ! Nous aidons les entreprises canadiennes à préparer leurs devis en moins de 2 minutes et à supprimer la ressaisie des bons et factures vers QuickBooks, Xero, Odoo ou Jobber — avec validation en 1 clic à Montréal. Quelle étape manuelle vous ralentit aujourd'hui ?",
      placeholder: "Posez une question sur les devis, bons de commande, QuickBooks ou la Loi 25...",
      quick_prompts: [
        "Réserver un Audit Gratuit (15 min)",
        "Devis Préparés en < 2 Minutes",
        "Connexion QuickBooks, Xero ou Odoo",
        "Validation Humaine en 1 Clic",
        "Hébergement au Canada (Loi 25)"
      ],
      audit_btn: "Audit Gratuit (15 Min)"
    },
    verticals: {
      hero_title: "Devis-Facturation Conçu pour les Équipes Opérationnelles.",
      hero_subtitle: "Supprimez la préparation lente des soumissions, la saisie des bons de commande PDF et les erreurs de facturation.",
      cards: [
        { title: "Distribution & Commerce de Gros", desc: "Lisez les demandes et bons PDF multi-lignes, appliquez vos paliers de prix et synchronisez factures et livraisons dans Odoo ou QuickBooks.", impact: "Devis prêts en < 2 min et zéro erreur de ressaisie." },
        { title: "Fabrication & Ateliers Sur Mesure", desc: "Extrayez nomenclatures et factures fournisseurs automatiquement, repérez les hausses de coûts et gardez la production synchrone.", impact: "10 à 15 h économisées par semaine sur les bons d'achat." },
        { title: "Entrepreneurs & Métiers Spécialisés", desc: "Transformez estimations terrain et reçus fournisseurs en factures Jobber ou QuickBooks le jour même avant de quitter le chantier.", impact: "Facturation le jour même après validation en 1 clic." },
        { title: "Cliniques & Réseaux de Santé", desc: "Automatisez réclamations, bons d'approvisionnement et rapprochements comptables exclusivement sur AWS Montréal (Loi 25 et LPRPDE).", impact: "Zéro transfert hors Canada et pistes d'approbation claires." },
        { title: "Transport & Logistique Frigorifique", desc: "Associez bordereaux, grilles tarifaires et frais d'attente directement aux brouillons de factures sans tableurs isolés.", impact: "Facturation le jour même et moins de litiges clients." },
        { title: "Cabinets Comptables & Services Conseils", desc: "Standardisez la saisie des reçus, la vérification des factures fournisseurs et les contrôles préalables dans QuickBooks et Xero.", impact: "Fins de mois rapides avec approbation en 1 clic." }
      ]
    },
    services: {
      hero_label: "Automatisation Devis-Facturation",
      hero_title: "Reliez Devis, Bons et Factures Sans Changer de Logiciel.",
      service1_title: "Devis Rapides (< 2 Min)",
      service2_title: "Saisie Auto des Bons & Factures",
      service3_title: "Connexion QuickBooks, Xero, Odoo & Jobber",
      service4_title: "Validation 1 Clic & Données au Canada",
      list: [
        { title: "Devis Rapides (< 2 Min)", desc: "Lisez courriels et PDF clients, consultez vos grilles de prix et préparez un devis prêt pour votre validation.", insight: "Répondez en quelques minutes au lieu de perdre des soumissions.", magnet: "quoting" },
        { title: "Saisie Auto des Bons & Factures", desc: "Extrayez bons de commande, bordereaux et factures fournisseurs vers votre comptabilité tout en signalant tout écart de prix.", insight: "10 à 15 h récupérées chaque semaine par service.", magnet: "billing" },
        { title: "Connexion à Vos Logiciels Actuels", desc: "Gardez QuickBooks, Xero, Odoo, Jobber et Microsoft 365 que votre personnel utilise déjà — zéro migration pénible.", insight: "En ligne aux côtés de vos livres en 14 jours.", magnet: "sync" },
        { title: "Validation 1 Clic & Loi 25", desc: "Rien n'est envoyé ni comptabilisé sans votre clic. Tout demeure hébergé à AWS Montréal (ca-central-1).", insight: "Contrôle humain total et traçabilité complète.", magnet: "privacy" }
      ],
      cta_title: "Prêt à sauver 10 à 15 h/sem. sans changer de logiciel ?",
      cta_text: "Montrez-nous une routine manuelle de devis, bon ou facture lors d'un audit gratuit de 15 minutes avec nos fondateurs.",
      cta_btn: "Audit Gratuit de Vos Flux (15 Min)"
    },
    caseStudies: {
      hero_title: "Résultats Clients Concrets",
      hero_subtitle: "Comment des PME canadiennes ont supprimé le copier-coller des soumissions, bons de commande et factures en 14 jours.",
      cases: [
        { id: '1', title: "Groupe Logistique & Distribution Atlantique", impact: "14 Heures Sauvées / Sem.", quote: "Nos coordonnateurs passaient deux heures chaque matin à retaper les bons reçus par courriel. Aujourd'hui, chaque brouillon attend notre validation en 1 clic dans QuickBooks.", author: "Directeur des Opérations", problem: "Les bons de commande PDF multi-lignes retardaient la facturation hebdomadaire dans quatre dépôts.", solution: "Synchro Bons-Factures en 14 Jours avec Validation 1 Clic." },
        { id: '2', title: "Entrepreneur & Atelier de Fabrication Régional", impact: "Devis Prêts en < 2 Min", quote: "Les soumissions qui attendaient trois jours partent maintenant dans l'heure — avec nos exacts prix de pièces et nos données hébergées au Canada.", author: "Directeur Général", problem: "La préparation manuelle des devis depuis des plans PDF faisait perdre des contrats rentables.", solution: "Rédaction Rapide de Devis + Synchro Prix Fournisseurs." }
      ]
    },
    about: {
      hero_title: "Automatisation Opérationnelle Bâtie par des Fondateurs Seniors Canadiens.",
      hero_subtitle: "Établis à Dieppe au Nouveau-Brunswick, nous aidons les entreprises canadiennes à supprimer la ressaisie de devis, bons et factures en 14 jours — sans lourdeur ni sous-traitance.",
      standard_title: "Pourquoi les Dirigeants Choisissent Oakivo",
      standard_p1: "Les PME n'ont pas besoin d'honoraires de grands cabinets ni de migrations de six mois simplement pour sortir leurs devis plus vite et facturer sans erreur.",
      standard_p2: "Oakivo livre une solution ciblée : relier vos courriels et PDF aux logiciels déjà en place, exiger une validation humaine en 1 clic et déployer en 14 jours.",
      standard_p3: "Notre équipe fondatrice bilingue basée à Dieppe héberge 100 % des données dans AWS Montréal en respectant la Loi 25 et la LPRPDE.",
      leadership_title: "Fondateurs & Ingénierie",
      experts_section_badge: "Siège Social de Dieppe, N.-B.",
      experts_section_title: "L'Équipe Qui Déploie Votre Flux",
      experts_section_subtitle: "Accès bilingue (FR/EN) direct à des ingénieurs seniors en heure de l'Atlantique — zéro file d'attente à l'étranger.",
      experts_badge_location: "Dieppe, N.-B. (HNA)",
      experts_bilingual_tag: "Dieppe, N.-B.",
      team: [
        { 
          name: "Ahmed Bello, M.Sc.", 
          role: "Fondateur & Architecte Infonuagique", 
          bio: "Plus de 12 ans d'expérience dans la conception d'environnements canadiens fiables (AWS Montréal) et de contrôles d'accès pour les PME et ETI.", 
          credentials: ["M.Sc.", "CISSP", "Spécialiste AWS", "CKA"], 
          location: "Dieppe, N.-B.",
          headshot: "/team/ahmed-bello.jpg?v=4",
          linkedin: "https://www.linkedin.com/company/oakivo" 
        },
        { 
          name: "Funmilayo Akinsiku, ing.", 
          role: "Ingénieure Automatisation & Comptabilité", 
          bio: "Conçoit les connecteurs reliant PDF, grilles Excel, QuickBooks, Xero, Odoo et vos étapes de validation humaine.", 
          credentials: ["ing. (Alberta)", "Ingénierie Automatisation", "Intégrations API"], 
          location: "Calgary, Alb.",
          headshot: "/team/funmilayo-akinsiku.jpg",
          linkedin: "https://www.linkedin.com/company/oakivo" 
        },
        { 
          name: "Fawaz Bello", 
          role: "Spécialiste Fiabilité Cloud & Intégrations", 
          bio: "Assure la surveillance continue, les sauvegardes chiffrées et la disponibilité sur nos serveurs canadiens.", 
          credentials: ["Certifié AWS", "Fiabilité Cloud", "Supervision"], 
          location: "Dieppe, N.-B.",
          headshot: "/team/fawaz-bello.jpg",
          linkedin: "https://www.linkedin.com/company/oakivo" 
        },
        { 
          name: "Taiwo Owoeye", 
          role: "Analyste d'Affaires & Processus", 
          bio: "Cartographie vos règles de soumission, chaînes d'approbation de bons et exceptions comptables directement avec vos équipes.", 
          credentials: ["Analyse d'Affaires (BA)", "Flux Devis-Facturation", "Modélisation"], 
          location: "Dieppe, N.-B.",
          headshot: "/team/taiwo-owoeye.jpg",
          linkedin: "https://www.linkedin.com/company/oakivo" 
        }
      ]
    },
    brochure: {
      download_btn: "Télécharger la Fiche PDF",
      downloading: "Génération du PDF...",
      success: "Fiche PDF téléchargée",
      error: "Échec de la génération du PDF. Veuillez réessayer.",
      title: "Oakivo Solutions Inc. - Automatisation Devis-Facturation",
      subtitle: "Plan de Pilote 14 Jours, Logiciels Compatibles & Hébergement au Canada"
    },
    methodology_timeline: {
      badge: "Déploiement Client en 14 Jours",
      title_main: "Notre Démarche : ",
      title_accent: "En Ligne en 14 Jours",
      subtitle: "Cliquez sur chaque étape pour voir les livrables exacts et les vérifications faites avec votre équipe.",
      step1: {
        num: "01",
        name: "Cartographie des Devis & Règles",
        duration: "Jours 1 à 3",
        short_desc: "Revue de vos courriels, soumissions PDF, factures fournisseurs et outils comptables pour cadrer un premier pilote.",
        deliverables_title: "Livrables Inclus :",
        deliverables: [
          "Correspondance exacte des champs vers QuickBooks / Odoo / Jobber",
          "Validation des marges, taxes et règles d'approbation",
          "Objectif d'heures économisées et calendrier des 14 jours",
          "Configuration de résidence AWS Montréal (Loi 25 / LPRPDE)"
        ],
        badge: "Cadrage & Mesure",
        outcome: "Un plan concret de 14 jours — sans rapport inutile de 200 pages."
      },
      step2: {
        num: "02",
        name: "Montage en Bac à Sable Canadien",
        duration: "Jours 4 à 9",
        short_desc: "Construction et tests de votre rédaction de devis et synchro comptable dans un environnement isolé au Canada.",
        deliverables_title: "Livrables Inclus :",
        deliverables: [
          "Lecture automatique des demandes, bons et factures PDF",
          "Connecteur direct QuickBooks, Xero, Odoo ou Jobber",
          "File de validation humaine en 1 clic pour votre équipe",
          "Alertes d'écarts de prix ou de taxes avant écriture"
        ],
        badge: "Montage Isolé",
        outcome: "Aucune interruption de vos ventes ou de votre facturation quotidienne."
      },
      step3: {
        num: "03",
        name: "Vérification Parallèle & Lancement",
        duration: "Jours 10 à 14+",
        short_desc: "Tests côte à côte sur vos vraies commandes, formation de 30 minutes et soutien continu depuis Dieppe.",
        deliverables_title: "Livrables Inclus :",
        deliverables: [
          "Contrôle de précision à 100 % sur vos dossiers réels avant bascule",
          "Formation bilingue (FR/EN) rapide et guide pratique d'équipe",
          "Hébergement chiffré au Canada avec journaux d'approbation",
          "Garantie pilote 30 jours et soutien continu à l'heure de l'Atlantique"
        ],
        badge: "Lancement & Soutien",
        outcome: "Votre équipe approuve en 1 clic au lieu de perdre 10 à 15 h/semaine en ressaisie."
      }
    },
    careers: {
      hero_title: "Rejoignez l'Équipe Oakivo.",
      hero_subtitle: "Nous bâtissons des automatisations pragmatiques et des environnements cloud canadiens depuis Dieppe, N.-B.",
      values: [
        { title: "Systèmes Utiles", desc: "Nous remplaçons des heures de copier-coller par des outils fiables adoptés par les équipes." },
        { title: "Zéro Superflu", desc: "Des pilotes clairs en 14 jours, des heures mesurables et une responsabilité directe." },
        { title: "Fiers Canadiens", desc: "Établis à Dieppe, N.-B., au service des entreprises en français et en anglais." },
        { title: "Contrôle Avant Tout", desc: "Chaque flux intègre validation humaine, journaux propres et tolérance zéro aux erreurs silencieuses." }
      ],
      apply_title: "Travailler Avec Nous",
      apply_text: "Vous êtes ingénieur d'intégration, spécialiste cloud ou analyste d'affaires et aimez régler des irritants concrets pour des PME d'ici ?",
      apply_btn: "Envoyer Mon Profil",
      email_link: "careers@oakivo.com"
    },
    contact: {
      success_title: "Demande d'Audit Confirmée.",
      success_message: "Un fondateur de notre bureau de Dieppe examinera vos outils actuels et vous répondra sous 4 heures ouvrables.",
      form_title: "Demander un Audit Gratuit de Vos Flux (15 Min)",
      label_name: "Votre Nom",
      label_email: "Courriel Professionnel",
      label_q1: "Quelle routine de devis, bon ou facture vous ralentit le plus ?",
      label_q2: "Quel logiciel comptable ou de gestion utilisez-vous ?",
      label_q3: "Quand souhaitez-vous lancer votre premier pilote ?",
      placeholder_q1: "ex. Préparer les devis depuis des PDF, retaper les bons dans QuickBooks, vérifier les factures fournisseurs...",
      placeholder_q2: "ex. QuickBooks en ligne, Xero, Odoo, Jobber, Excel, Microsoft 365...",
      placeholder_q3: "ex. Ce mois-ci (pilote 14 jours), d'ici 30 jours, prochain trimestre...",
      submit_btn: "Demander Mon Audit Gratuit (15 Min)"
    },
    
    risk_calculator: {
      title: "Calculateur d'Évaluation des Risques",
      subtitle: "Évaluez votre maturité DevSecOps et votre posture d'infrastructure en 60 secondes.",
      questions: [
        {
          id: 1,
          category: "Déploiement d'Infrastructure",
          title: "Comment provisionnez-vous et gérez-vous actuellement votre infrastructure cloud ?",
          options: [
            { id: '1a', label: "Manuellement via les consoles cloud (GUI AWS/Azure)", desc: "Risque élevé d'erreur humaine et de dérive de configuration." },
            { id: '1b', label: "Mélange de processus manuels et de scripts basiques", desc: "Déploiements irréguliers et traçabilité d'audit limitée." },
            { id: '1c', label: "Infrastructure-as-Code (Terraform, CloudFormation)", desc: "Déploiements standardisés et versionnés." },
            { id: '1d', label: "IaC avec Policy-as-Code intégré (OPA, Checkov)", desc: "Conformité continue et blocage proactif des erreurs." }
          ]
        },
        {
          id: 2,
          category: "Accès & Identité",
          title: "Comment l'accès aux charges de travail de production critiques est-il régi ?",
          options: [
            { id: '2a', label: "Mots de passe statiques et identifiants partagés", desc: "Vulnérabilité critique face à l'hameçonnage et au vol d'accès." },
            { id: '2b', label: "MFA standard sur les comptes principaux", desc: "Protection de base, mais vulnérable au détournement de session." },
            { id: '2c', label: "SSO avec contrôle d'accès basé sur les rôles (RBAC)", desc: "Gestion centralisée des identités et des rôles." },
            { id: '2d', label: "Zero-Trust sensible au contexte (Posture des appareils, mTLS)", desc: "Vérification cryptographique d'identité pour chaque requête." }
          ]
        },
        {
          id: 3,
          category: "Détection des Menaces",
          title: "Quel est votre principal mécanisme d'identification des failles de sécurité ?",
          options: [
            { id: '3a', label: "Réactif (Rapports clients, temps d'arrêt apparent)", desc: "Exposition à un risque financier et opérationnel non maîtrisé." },
            { id: '3b', label: "Revues manuelles des journaux et alertes basiques", desc: "Délai moyen de détection (MTTD) élevé." },
            { id: '3c', label: "SIEM centralisé avec détection automatisée des anomalies", desc: "Identification proactive des menaces connues." },
            { id: '3d', label: "Surveillance eBPF au niveau du noyau et SOAR automatisé", desc: "Atténuation autonome immédiate des comportements anormaux." }
          ]
        },
        {
          id: 4,
          category: "Conformité & Audit",
          title: "Comment maintenez-vous la conformité avec les cadres réglementaires (SOC 2, ISO 27001) ?",
          options: [
            { id: '4a', label: "Nous ne suivons pas formellement la conformité", desc: "Responsabilité juridique élevée et frein aux contrats d'entreprise." },
            { id: '4b', label: "Suivi manuel par tableur et audits périodiques", desc: "Risque élevé de dérive de conformité entre deux audits." },
            { id: '4c', label: "Collecte automatisée de preuves (ex: Vanta, Drata)", desc: "Solide base technique, mais approche encore réactive." },
            { id: '4d', label: "Conformité continue cartographiée directement sur les pipelines IaC", desc: "Conformité vérifiable cryptographiquement en temps réel." }
          ]
        },
        {
          id: 5,
          category: "Réponse aux Incidents",
          title: "Quelle est votre capacité à récupérer après un incident majeur de rançongiciel ?",
          options: [
            { id: '5a', label: "Aucun plan formel de reprise après sinistre", desc: "Risque existentiel pour la continuité des activités." },
            { id: '5b', label: "Sauvegardes standards (même environnement ou compte)", desc: "Les sauvegardes risquent d'être chiffrées lors d'une intrusion." },
            { id: '5c', label: "Sauvegardes immuables et isolées (air-gapped)", desc: "Les données sont protégées, mais la reconstruction reste lente." },
            { id: '5d', label: "Pipelines automatisés de reconstruction multi-régions", desc: "Objectif de délai de reprise (RTO) mesuré en quelques minutes." }
          ]
        }
      ],
      results: {
        score: "Score de Maturité des Risques",
        level: "Niveau de Maturité :",
        critical: "Exposition Critique aux Risques",
        moderate: "Maturité Modérée",
        advanced: "DevSecOps Avancé",
        request_audit: "Demander un Audit d'Architecture Complet",
        submit: "Soumettre l'Évaluation"
      }
    },
    solutions_in_action: {
      badge: "Aperçu du Flux",
      title: "Devis-Facturation en Action",
      subtitle: "Voyez comment vos courriels clients deviennent des devis chiffrés, des commandes validées et des écritures comptables en quatre étapes.",
      demo: "Démo du Flux",
      videos: [
        {
          id: "quoting",
          title: "Devis Préparés en < 2 Min",
          description: "Oakivo lit les demandes et fiches fournisseurs, applique vos marges et prépare un devis prêt à valider."
        },
        {
          id: "billing",
          title: "Bons & Factures Sans Frappe",
          description: "Bons de commande PDF et factures fournisseurs extraits proprement avec vérification face aux commandes."
        },
        {
          id: "sync",
          title: "Synchro Comptable & Chantier",
          description: "Les lignes approuvées passent directement dans QuickBooks, Xero, Odoo ou Jobber — zéro double saisie."
        },
        {
          id: "privacy",
          title: "Validation 1 Clic & Données au Canada",
          description: "Votre équipe approuve côte à côte avec le PDF d'origine, hébergé à AWS Montréal (Loi 25 et LPRPDE)."
        }
      ]
    },
    insights: {
      title: "Guides Pratiques & Notes de Confidentialité",
      subtitle: "Guides concrets pour éliminer la double saisie devis-factures, relier vos logiciels comptables et garder vos données au Canada.",
      search_placeholder: "Rechercher guides sur devis, QuickBooks, Odoo, Loi 25...",
      no_results: "Aucun article trouvé",
      no_results_desc: "Ajustez votre recherche pour explorer nos guides pratiques.",
      read_time: "min de lecture",
      author: "Par",
      back: "Retour à tous les articles",
      read_article: "Lire l'article"
    },
    booking: {
      hero_title: "Audit Gratuit de Vos Flux (15 Minutes).",
      hero_subtitle: "Montrez-nous une soumission, un bon de commande ou une facture retapée à la main. Repartez avec un plan de pilote en 14 jours.",
      success_title: "Audit de Flux Planifié.",
      success_message: "Une invitation calendrier a été envoyée à votre courriel professionnel."
    },
    caps: {
      badge: "Notre Approche",
      title: "Un Seul Système Devis-Facturation",
      subtitle: "Préparez vos devis plus vite, supprimez la ressaisie des bons et factures, et gardez le contrôle avec l'approbation en 1 clic.",
      cta: "Voir le Déploiement 14 Jours",
      cspm_title: "Devis Rapides (< 2 Min)",
      cspm_desc: "Lisez demandes par courriel et PDF, appliquez vos grilles de prix exactes et préparez le devis avant la concurrence.",
      cspm_f1: "Basé sur vos listes de prix",
      cspm_f2: "Vérification PDF côte à côte",
      cspm_f3: "Validation 1 clic avant envoi",
      ci_title: "Bons & Factures Sans Frappe",
      ci_desc: "Transformez commandes approuvées et factures fournisseurs en écritures comptables sans copier-coller.",
      ci_f1: "10 à 15 h sauvées / semaine",
      ci_f2: "Alertes automatiques d'écarts",
      ci_f3: "Traçabilité complète par ligne",
      iam_title: "Connecté à Vos Logiciels",
      iam_desc: "Synchronisation propre avec QuickBooks, Xero, Odoo, Jobber et Microsoft 365 sans changer d'outils.",
      iam_f1: "Zéro migration de plateforme",
      iam_f2: "Tests en bac à sable d'abord",
      iam_f3: "Journaux d'exceptions clairs",
      odoo_title: "Données au Canada & Loi 25",
      odoo_desc: "Hébergement exclusif sur AWS Montréal (ca-central-1) conforme Loi 25 et LPRPDE avec validation humaine complète.",
      odoo_f1: "Résidence stricte à Montréal",
      odoo_f2: "Historique des approbations",
      odoo_f3: "Zéro entraînement externe"
    },
    bento: {
      mod_title: "Préparez des Devis Clients Précis en Moins de 2 Minutes.",
      mod_subtitle: "Lecture des Demandes & Vérification des Marges",
      mod_desc: "Lisez courriels et PDF reçus, appliquez votre grille tarifaire et obtenez un brouillon complet prêt pour validation en 1 clic.",
      mod_impact: "Délai moyen de préparation d'un devis",
      mod_f1: "Extrait les articles depuis courriels clients, tableurs et PDF",
      mod_f2: "Applique vos paliers de prix, taxes et historiques clients",
      mod_f3: "Signale les marges faibles ou codes manquants avant envoi",
      mod_f4: "Aucun devis envoyé à l'externe sans approbation humaine",
      cloud_title: "Cessez de Retaper Bons de Commande et Factures en Comptabilité.",
      cloud_subtitle: "Synchro Bons, Factures & Chantiers Sans Frappe",
      cloud_desc: "Connectez directement QuickBooks, Xero, Odoo, Jobber et Excel pour synchroniser commandes et factures fournisseurs.",
      cloud_impact: "Heures libérées par semaine et par service",
      cloud_f1: "Rapproche factures fournisseurs et bons PDF face aux devis",
      cloud_f2: "Conserve les outils comptables que votre équipe maîtrise déjà",
      cloud_f3: "Testé en parallèle dans un bac à sable avant toute bascule",
      cloud_f4: "Supprime erreurs de saisie et retards de fin de mois",
      sec_title: "Validation Humaine en 1 Clic. Hébergé Exclusivement au Canada.",
      sec_subtitle: "Conforme Loi 25 (Québec) & LPRPDE Fédérale",
      sec_desc: "Votre équipe approuve chaque soumission et facture en un clic, pendant que vos données demeurent sur AWS Montréal.",
      sec_impact: "Résidence canadienne & validation en 1 clic",
      sec_f1: "Affichage visuel comparant les champs extraits au PDF d'origine",
      sec_f2: "Hébergement exclusif au Canada Central (AWS ca-central-1)",
      sec_f3: "Piste d'audit bilingue indiquant qui a approuvé chaque écriture",
      sec_f4: "Vos documents d'affaires ne servent jamais à entraîner des modèles tiers",
      odoo_title: "Synchronisez Vos Commandes Approuvées dans Odoo Sans Double Saisie.",
      odoo_subtitle: "Passerelle Odoo & Comptabilité",
      odoo_desc: "Gardez votre instance Odoo fluide tout en automatisant lecture des demandes, contrôle des bons et brouillons de factures.",
      odoo_impact: "Mise en route de votre premier flux",
      odoo_f1: "Liaison directe entre boîte courriel client et devis/commandes Odoo",
      odoo_f2: "Rapprochement automatique des factures fournisseurs et bordereaux",
      odoo_f3: "Validation de chaque brouillon depuis une file simple en 1 clic",
      odoo_f4: "Soutien direct en français et en anglais depuis Dieppe, N.-B."
    },
    not_found: {
      badge: "HTTP 404 • Page Introuvable",
      title: "Cette Page n'Existe Plus ou a Été Déplacée",
      subtitle: "Le lien suivi est peut-être obsolète. Revenez à l'accueil ou réservez un audit gratuit de 15 minutes ci-dessous.",
      cta_home: "Retour à l'Accueil",
      cta_services: "Voir le Fonctionnement Devis-Facturation",
      cta_compliance: "Confidentialité & Loi 25 au Canada",
      cta_audit: "Réserver un Audit Gratuit (15 Min)"
    },
    compliance_hub: {
      badge: "Confidentialité & Contrôles Canadiens",
      title: "Résidence Canadienne & Contrôles d'Approbation",
      subtitle: "Contrôles conçus pour les lois canadiennes sur la confidentialité — vos données restent au Canada avec validation humaine traçable.",
      cta_schedule: "Audit Gratuit de Vos Flux (15 Min)",
      cta_audit: "Voir la Liste de Vérification",
      bill_c26_title: "Préparation Loi C-26 (LSPCY)",
      bill_c26_desc: "Journalisation claire des incidents, accès par rôle et isolation des fournisseurs pour les organisations canadiennes.",
      pipeda_title: "Résidence LPRPDE & Loi 25 au Canada",
      pipeda_desc: "Stockage domestique strict sur AWS ca-central-1, sauvegardes chiffrées et zéro transfert hors frontières.",
      soc2_title: "Journaux d'Approbation Auditables",
      soc2_desc: "Chaque devis envoyé et chaque facture comptabilisée conserve horodatage et identité du valideur."
    }
  }
};

const LANG_STORAGE_KEY = 'oakivo_language';

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const langParam = new URLSearchParams(window.location.search).get('lang');
      if (langParam === 'fr' || langParam === 'en') {
        try {
          localStorage.setItem(LANG_STORAGE_KEY, langParam);
        } catch {}
        return langParam;
      }
      try {
        const stored = localStorage.getItem(LANG_STORAGE_KEY);
        if (stored === 'fr' || stored === 'en') return stored;
      } catch {}
    }
    return 'en';
  });

  const setLanguage = React.useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch {}
      try {
        const url = new URL(window.location.href);
        if (nextLang === 'fr') {
          url.searchParams.set('lang', 'fr');
        } else {
          url.searchParams.delete('lang');
        }
        window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
      } catch {}
    }
  }, []);

  // Update html lang attribute when language changes
  React.useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    const keys = key.split('.');
    let current: any = translations[language];

    for (const k of keys) {
      if (current && current[k] !== undefined) {
        current = current[k];
      } else {
        // Fallback to English if missing
        let fallback: any = translations['en'];
        for (const fk of keys) {
          if (fallback && fallback[fk] !== undefined) {
            fallback = fallback[fk];
          } else {
            return key;
          }
        }
        return typeof fallback === 'string' ? fallback : key;
      }
    }

    return typeof current === 'string' ? current : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
