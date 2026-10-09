import { DigitalThreat, GraphNode, GraphEdge, Incident, SecurityAlert, BrandIdentity } from '../types/risk';

export const OFFICIAL_BRAND: BrandIdentity = {
  brandName: 'ABC Bank',
  industry: 'Banking & Financial Services',
  officialDomain: 'abcbank.com',
  officialHandles: [
    { platform: 'X / Twitter', handle: '@ABCBankOfficial' },
    { platform: 'Instagram', handle: '@abc_bank_global' },
    { platform: 'LinkedIn', handle: 'company/abc-bank' },
  ],
  officialAppId: 'com.abcbank.mobilebanking.secure',
  supportChannels: ['support@abcbank.com', '1800-ABC-BANK (Toll-free verified IVR)'],
  registeredLogoHash: 'a8f3b92c4e109d78e312bc89fa014e3b',
};

export const INITIAL_THREATS: DigitalThreat[] = [
  {
    id: 'T-ABC-01',
    riskId: 'R001',
    name: '@ABC_Bank_Support',
    category: 'Impersonation',
    platform: 'X / Twitter',
    targetBrand: 'ABC Bank',
    riskScore: 94,
    preMitigationRiskScore: 94,
    postMitigationRiskScore: 28,
    probability: 91,
    impact: 'Critical',
    severity: 'CRITICAL',
    status: 'Open',
    priority: 'Critical',
    owner: 'Security Ops (Lead: Rahul V.)',
    detectedAt: '2026-10-07 14:22:10 UTC',
    description: 'Impersonation handle imitating ABC Bank official customer care. Directs distressed users to a cloned KYC re-verification portal and distributes an unverified Android APK dropper.',
    url: 'https://x.com/ABC_Bank_Support',
    evidence: [
      'Username similarity: 96% against @ABCBankOfficial',
      'Logo visual similarity: 91% (perceptual hash distance: 3)',
      'Bio text mimics official customer helpline with spoofed support URL',
      'Account age: 48 hours old with 1,240 synthetic bot followers',
      'Associated bio redirect points to offshore domain: abcbank-support-login.com',
      'Actively replying to customer complaint threads asking for 16-digit card numbers'
    ],
    contributingFactors: [
      { factor: 'Brand impersonation', weight: 25 },
      { factor: 'Suspicious URL redirect', weight: 20 },
      { factor: 'Logo similarity (pHash match)', weight: 18 },
      { factor: 'New account velocity (<48h)', weight: 15 },
      { factor: 'Suspicious DM harvesting behavior', weight: 10 },
      { factor: 'Connected risky syndicate entities', weight: 6 },
    ],
    metrics: {
      usernameSimilarity: 96,
      logoSimilarity: 91,
      contentSimilarity: 88,
      websiteSimilarity: 93,
      confidence: 93,
    },
    attackPath: [
      {
        stage: '1. Fake Social Profile',
        description: 'Impersonator account replies to public customer complaints offering urgent resolution.',
        riskWithoutMitigation: 72,
        riskWithMitigation: 28,
        timeWindow: 'T+0h',
      },
      {
        stage: '2. Phishing URL Lure',
        description: 'Victim is routed to cloned web portal abcbank-support-login.com to complete "mandatory KYC update".',
        riskWithoutMitigation: 79,
        riskWithMitigation: 28,
        timeWindow: 'T+24h',
      },
      {
        stage: '3. Credential Theft',
        description: 'Victim inputs internet banking username, password, and transaction PIN on deceptive form.',
        riskWithoutMitigation: 87,
        riskWithMitigation: 28,
        timeWindow: 'T+48h',
      },
      {
        stage: '4. Rogue APK Dropper',
        description: 'Site prompts user to install "ABC_QuickLoans_v2.apk" to bypass SMS OTP delays.',
        riskWithoutMitigation: 91,
        riskWithMitigation: 28,
        timeWindow: 'T+60h',
      },
      {
        stage: '5. Account Takeover & Fraud',
        description: 'Attackers extract OTPs via SMS interception permissions and drain funds to mule UPI IDs.',
        riskWithoutMitigation: 94,
        riskWithMitigation: 28,
        timeWindow: 'T+72h',
      },
    ],
    mitigationPlan: [
      {
        id: 'M1',
        tier: 'Immediate',
        action: 'Dispatch automated API platform takedown request to X/Twitter Trust & Safety',
        status: 'pending',
        channel: 'Social Platform Abuse Desk',
      },
      {
        id: 'M2',
        tier: 'Immediate',
        action: 'Block associated phishing URL (abcbank-support-login.com) across corporate DNS & global threat feeds',
        status: 'pending',
        channel: 'DNS Firewall & PhishTank / APWG',
      },
      {
        id: 'M3',
        tier: 'Within 24 Hours',
        action: 'Broadcast urgent in-app advisory banner to all ABC Bank mobile app users warning of fake handle',
        status: 'pending',
        channel: 'Customer Mobile App Push Gateway',
      },
      {
        id: 'M4',
        tier: 'Within 24 Hours',
        action: 'Issue UDRP registrar dispute & freeze offshore DNS at bulletproof ASN 49201',
        status: 'pending',
        channel: 'Domain Registrar Legal Takedown',
      },
      {
        id: 'M5',
        tier: 'Within 7 Days',
        action: 'Conduct lateral forensic scan to isolate connected scam profiles and rogue APK download nodes',
        status: 'pending',
        channel: 'Fraud Threat Intelligence Unit',
      },
      {
        id: 'M6',
        tier: 'Continuous Monitoring',
        action: 'Maintain automated brand radar scraping for permutations of ABC Bank handles and typosquats',
        status: 'pending',
        channel: 'Continuous Digital Risk Radar',
      },
    ],
    financialExposure: 12.4, // ₹12.4 Lakhs
    mitigatedExposure: 2.1,
    connectedEntityIds: [
      'N-BRAND',
      'N-FAKE-PROFILE',
      'N-FAKE-SITE',
      'N-PHISH-URL',
      'N-ROGUE-APK',
      'N-SCAM-HANDLE-1',
      'N-SCAM-TELEGRAM',
      'N-FAKE-PHONE',
      'N-SPOOF-EMAIL',
      'N-OFFSHORE-ASN',
      'N-UPI-MULE',
    ],
    matrixPosition: {
      probabilityRank: 5,
      impactRank: 5,
    },
  },
  {
    id: 'T-DOM-02',
    riskId: 'R002',
    name: 'abcbank-support-login.com',
    category: 'Phishing',
    platform: 'Web Domain',
    targetBrand: 'ABC Bank',
    riskScore: 91,
    preMitigationRiskScore: 91,
    postMitigationRiskScore: 24,
    probability: 88,
    impact: 'Critical',
    severity: 'CRITICAL',
    status: 'Investigating',
    priority: 'Critical',
    owner: 'Brand Protection (Anjali M.)',
    detectedAt: '2026-10-07 11:05:44 UTC',
    description: 'Pixel-perfect replica of ABC Bank net-banking portal hosted on bulletproof offshore server with dynamic credential exfiltration hooks.',
    url: 'https://abcbank-support-login.com',
    evidence: [
      'Cloned HTML DOM structure with 94% code overlap to official login page',
      'Let\'s Encrypt certificate generated 3 days ago from untrusted proxy origin',
      'Reverse IP correlates to 8 other active banking phishing kits',
      'Telemetry reveals automated POST requests sending card details to external endpoint'
    ],
    contributingFactors: [
      { factor: 'Login form cloning', weight: 30 },
      { factor: 'Typosquatting domain', weight: 25 },
      { factor: 'Untrusted ASN history', weight: 20 },
      { factor: 'Real-time credential harvesting script', weight: 16 }
    ],
    metrics: {
      websiteSimilarity: 94,
      logoSimilarity: 92,
      confidence: 95,
    },
    attackPath: [
      {
        stage: 'Lure Delivery',
        description: 'Injected into SMS phishing texts and bio links.',
        riskWithoutMitigation: 80,
        riskWithMitigation: 25,
        timeWindow: 'T+0h',
      },
      {
        stage: 'Credential Capture',
        description: 'Exfiltrates login tokens to C2 server.',
        riskWithoutMitigation: 91,
        riskWithMitigation: 24,
        timeWindow: 'T+24h',
      }
    ],
    mitigationPlan: [
      {
        id: 'M2-1',
        tier: 'Immediate',
        action: 'File emergency registrar suspension request',
        status: 'pending',
        channel: 'Registrar Abuse Desk',
      },
      {
        id: 'M2-2',
        tier: 'Within 24 Hours',
        action: 'Report to Google Safe Browsing and Microsoft Defender',
        status: 'pending',
        channel: 'Threat Feeds',
      }
    ],
    financialExposure: 8.6,
    mitigatedExposure: 1.4,
    connectedEntityIds: ['N-FAKE-PROFILE', 'N-FAKE-SITE', 'N-PHISH-URL', 'N-OFFSHORE-ASN'],
    matrixPosition: {
      probabilityRank: 5,
      impactRank: 5,
    },
  },
  {
    id: 'T-APK-03',
    riskId: 'R003',
    name: 'ABC_QuickLoans_v2.apk',
    category: 'Malware Risk',
    platform: 'Android APK',
    targetBrand: 'ABC Bank',
    riskScore: 78,
    preMitigationRiskScore: 78,
    postMitigationRiskScore: 20,
    probability: 68,
    impact: 'High',
    severity: 'HIGH',
    status: 'Monitoring',
    priority: 'High',
    owner: 'App Security (Vikram S.)',
    detectedAt: '2026-10-06 18:40:12 UTC',
    description: 'Trojanized banking utility package sideloaded via direct APK mirror links. Requests SMS interception and accessibility permissions.',
    evidence: [
      'Unofficial developer certificate (Self-signed CN=AndroidDebug)',
      'High-risk permissions: READ_SMS, RECEIVE_SMS, SYSTEM_ALERT_WINDOW, BIND_ACCESSIBILITY_SERVICE',
      'Overlay attack routines detected targeting 14 major Indian banking apps',
      'Hidden C2 beacon pinging every 120 seconds'
    ],
    contributingFactors: [
      { factor: 'Excessive permissions requested', weight: 32 },
      { factor: 'Self-signed debug certificate', weight: 22 },
      { factor: 'Screen overlay capability', weight: 14 },
      { factor: 'SMS bypass routines', weight: 10 }
    ],
    metrics: {
      confidence: 89,
    },
    attackPath: [
      {
        stage: 'Sideload Install',
        description: 'User lured with promise of instant zero-fee personal loan approval.',
        riskWithoutMitigation: 70,
        riskWithMitigation: 20,
        timeWindow: 'T+0h',
      },
      {
        stage: 'Silent SMS Interception',
        description: 'Malware silently forwards OTPs to remote Telegram bot.',
        riskWithoutMitigation: 78,
        riskWithMitigation: 20,
        timeWindow: 'T+12h',
      }
    ],
    mitigationPlan: [
      {
        id: 'M3-1',
        tier: 'Immediate',
        action: 'Submit APK hash to Google Play Protect & VirusTotal blacklist',
        status: 'pending',
        channel: 'Mobile Security Ecosystem',
      },
      {
        id: 'M3-2',
        tier: 'Within 24 Hours',
        action: 'Takedown APK download bucket hosted on Cloudflare R2 mirror',
        status: 'pending',
        channel: 'Cloud Hosting Abuse',
      }
    ],
    financialExposure: 6.2,
    mitigatedExposure: 0.8,
    connectedEntityIds: ['N-FAKE-SITE', 'N-ROGUE-APK', 'N-SCAM-TELEGRAM'],
    matrixPosition: {
      probabilityRank: 4,
      impactRank: 4,
    },
  },
  {
    id: 'T-BEC-04',
    riskId: 'R004',
    name: 'ceo@abcbank-corp.info',
    category: 'Executive Impersonation',
    platform: 'Email',
    targetBrand: 'ABC Bank',
    riskScore: 82,
    preMitigationRiskScore: 82,
    postMitigationRiskScore: 22,
    probability: 72,
    impact: 'High',
    severity: 'HIGH',
    status: 'Open',
    priority: 'High',
    owner: 'SOC Operations (Sunil K.)',
    detectedAt: '2026-10-07 09:12:00 UTC',
    description: 'Executive spoofing domain abcbank-corp.info sending urgent wire payment authorizations to finance department staff.',
    evidence: [
      'Display name matches ABC Bank Managing Director & CEO',
      'Domain registered 5 days ago via privacy proxy',
      'Targeted spear-phishing messages demanding urgent supplier clearance'
    ],
    contributingFactors: [
      { factor: 'Executive identity spoofing', weight: 35 },
      { factor: 'Financial wire diversion request', weight: 27 },
      { factor: 'Lookalike domain registration', weight: 20 }
    ],
    metrics: {
      confidence: 91,
    },
    attackPath: [
      {
        stage: 'Urgent Wire Request',
        description: 'Attacker leverages CEO authority pressure.',
        riskWithoutMitigation: 82,
        riskWithMitigation: 22,
        timeWindow: 'T+0h',
      }
    ],
    mitigationPlan: [
      {
        id: 'M4-1',
        tier: 'Immediate',
        action: 'Add domain to enterprise email perimeter blocklist',
        status: 'pending',
        channel: 'Proofpoint / Mimecast Gateway',
      }
    ],
    financialExposure: 15.0,
    mitigatedExposure: 0.0,
    connectedEntityIds: ['N-BRAND', 'N-SPOOF-EMAIL'],
    matrixPosition: {
      probabilityRank: 4,
      impactRank: 5,
    },
  },
  {
    id: 'T-BOT-05',
    riskId: 'R005',
    name: 'Telegram: @ABC_KYC_Bot',
    category: 'Scam Network',
    platform: 'Telegram',
    targetBrand: 'ABC Bank',
    riskScore: 79,
    preMitigationRiskScore: 79,
    postMitigationRiskScore: 25,
    probability: 80,
    impact: 'High',
    severity: 'HIGH',
    status: 'Contained',
    priority: 'High',
    owner: 'Threat Intel (Priya D.)',
    detectedAt: '2026-10-06 22:15:30 UTC',
    description: 'Automated Telegram bot collecting PAN card scans, Aadhaar copies, and live selfie verification under guise of fast-track banking upgrade.',
    evidence: [
      'Automated script asking for sensitive government identity documents',
      'Linked to fraudulent WhatsApp helpline +91-98765-43210'
    ],
    contributingFactors: [
      { factor: 'Identity document harvesting', weight: 34 },
      { factor: 'Automated conversational lure', weight: 25 },
      { factor: 'Connected payment mule network', weight: 20 }
    ],
    metrics: {
      confidence: 88,
    },
    attackPath: [
      {
        stage: 'Data Collection',
        description: 'Exfiltrates customer KYC documents for synthetic identity fraud.',
        riskWithoutMitigation: 79,
        riskWithMitigation: 25,
        timeWindow: 'T+0h',
      }
    ],
    mitigationPlan: [
      {
        id: 'M5-1',
        tier: 'Immediate',
        action: 'File Telegram bot abuse takedown report',
        status: 'pending',
        channel: 'Telegram Legal Support',
      }
    ],
    financialExposure: 4.8,
    mitigatedExposure: 1.1,
    connectedEntityIds: ['N-SCAM-TELEGRAM', 'N-FAKE-PHONE', 'N-UPI-MULE'],
    matrixPosition: {
      probabilityRank: 4,
      impactRank: 4,
    },
  },
  {
    id: 'T-TYPO-06',
    riskId: 'R006',
    name: 'abc-bank-netbanking.com',
    category: 'Domain Squatting',
    platform: 'Web Domain',
    targetBrand: 'ABC Bank',
    riskScore: 58,
    preMitigationRiskScore: 58,
    postMitigationRiskScore: 18,
    probability: 55,
    impact: 'Medium',
    severity: 'MEDIUM',
    status: 'Monitoring',
    priority: 'Medium',
    owner: 'Brand Protection (Anjali M.)',
    detectedAt: '2026-10-05 08:33:19 UTC',
    description: 'Combosquatting domain parked with ad farm and suspicious DNS MX records configured for future phishing campaigns.',
    evidence: [
      'Name includes brand trademark with high confusion factor',
      'Configured with active MX records pointing to generic mail server'
    ],
    contributingFactors: [
      { factor: 'Typosquatting trademark infringement', weight: 30 },
      { factor: 'Active mail exchange records', weight: 18 },
      { factor: 'Passive parking status', weight: 10 }
    ],
    metrics: {
      confidence: 76,
    },
    attackPath: [
      {
        stage: 'Domain Inactive Phase',
        description: 'Domain held in preparation for upcoming credential harvesting burst.',
        riskWithoutMitigation: 58,
        riskWithMitigation: 18,
        timeWindow: 'T+0h',
      }
    ],
    mitigationPlan: [
      {
        id: 'M6-1',
        tier: 'Within 7 Days',
        action: 'Initiate trademark infringement notice with registrar',
        status: 'pending',
        channel: 'Legal Counsel / Registrar',
      }
    ],
    financialExposure: 2.2,
    mitigatedExposure: 0.4,
    connectedEntityIds: ['N-BRAND'],
    matrixPosition: {
      probabilityRank: 3,
      impactRank: 3,
    },
  },
  {
    id: 'T-HR-07',
    riskId: 'R007',
    name: '@ABC_HR_Careers_Official',
    category: 'Brand Abuse',
    platform: 'Instagram',
    targetBrand: 'ABC Bank',
    riskScore: 52,
    preMitigationRiskScore: 52,
    postMitigationRiskScore: 15,
    probability: 60,
    impact: 'Medium',
    severity: 'MEDIUM',
    status: 'Mitigated',
    priority: 'Medium',
    owner: 'HR Security (Kavita R.)',
    detectedAt: '2026-10-04 13:20:00 UTC',
    description: 'Fake recruitment account requesting "refundable application processing fees" from job seekers.',
    evidence: [
      'Charging ₹499 via UPI for simulated bank interview scheduling',
      'Using outdated ABC Bank HR marketing collaterals'
    ],
    contributingFactors: [
      { factor: 'Job scam fee solicitation', weight: 26 },
      { factor: 'Impersonation of HR division', weight: 18 },
      { factor: 'Reputational brand damage', weight: 8 }
    ],
    metrics: {
      confidence: 82,
    },
    attackPath: [
      {
        stage: 'Recruitment Scam',
        description: 'Targets students and job seekers under ABC Bank brand name.',
        riskWithoutMitigation: 52,
        riskWithMitigation: 15,
        timeWindow: 'T+0h',
      }
    ],
    mitigationPlan: [
      {
        id: 'M7-1',
        tier: 'Immediate',
        action: 'Account takedown completed via Meta brand portal',
        status: 'completed',
        channel: 'Meta IP Protection',
      }
    ],
    financialExposure: 1.5,
    mitigatedExposure: 0.1,
    connectedEntityIds: ['N-BRAND', 'N-UPI-MULE'],
    matrixPosition: {
      probabilityRank: 3,
      impactRank: 2,
    },
  },
  {
    id: 'T-SCRP-08',
    riskId: 'R008',
    name: 'Automated Account Scraper Botnet',
    category: 'Brand Abuse',
    platform: 'Web Domain',
    targetBrand: 'ABC Bank',
    riskScore: 36,
    preMitigationRiskScore: 36,
    postMitigationRiskScore: 12,
    probability: 40,
    impact: 'Low',
    severity: 'LOW',
    status: 'Resolved',
    priority: 'Low',
    owner: 'SecOps (Akash N.)',
    detectedAt: '2026-10-03 16:45:00 UTC',
    description: 'High-frequency scraping bot network extracting public branch details and executive contact rosters.',
    evidence: [
      'Rate-limit threshold breach on public customer portal',
      'Source ASN mapped to residential proxy pool'
    ],
    contributingFactors: [
      { factor: 'Abusive rate-limiting breach', weight: 20 },
      { factor: 'Residential proxy rotation', weight: 16 }
    ],
    metrics: {
      confidence: 85,
    },
    attackPath: [
      {
        stage: 'Reconnaissance Scraping',
        description: 'Compiling target lists for spear phishing.',
        riskWithoutMitigation: 36,
        riskWithMitigation: 12,
        timeWindow: 'T+0h',
      }
    ],
    mitigationPlan: [
      {
        id: 'M8-1',
        tier: 'Immediate',
        action: 'WAF rate limit rule enforced on branch locator endpoints',
        status: 'completed',
        channel: 'Cloudflare WAF',
      }
    ],
    financialExposure: 0.5,
    mitigatedExposure: 0.0,
    connectedEntityIds: ['N-OFFSHORE-ASN'],
    matrixPosition: {
      probabilityRank: 2,
      impactRank: 2,
    },
  },
];

export const INITIAL_NODES: GraphNode[] = [
  {
    id: 'N-BRAND',
    label: 'ABC Bank Official',
    type: 'brand',
    riskScore: 0,
    severity: 'LOW',
    x: 450,
    y: 80,
    details: 'Verified Corporate Digital Identity. Registered trademark, verified web portal abcbank.com, official handles.',
    indicatorCount: 0,
    isMitigated: false,
  },
  {
    id: 'N-FAKE-PROFILE',
    label: '@ABC_Bank_Support',
    type: 'fake_profile',
    riskScore: 94,
    severity: 'CRITICAL',
    x: 450,
    y: 220,
    details: 'Impersonation profile on X/Twitter. 96% username similarity, cloned logo, routing distressed users to phishing portal.',
    indicatorCount: 6,
    isMitigated: false,
  },
  {
    id: 'N-FAKE-SITE',
    label: 'abcbank-support-login.com',
    type: 'fake_website',
    riskScore: 92,
    severity: 'CRITICAL',
    x: 230,
    y: 350,
    details: 'Cloned web domain replicating net-banking login. Hosted on offshore bulletproof server, harvested credentials transmitted over WebSocket.',
    indicatorCount: 4,
    isMitigated: false,
  },
  {
    id: 'N-PHISH-URL',
    label: '.../auth/verify-kyc.html',
    type: 'phishing_url',
    riskScore: 95,
    severity: 'CRITICAL',
    x: 100,
    y: 480,
    details: 'Live credential harvester form prompting for customer username, password, card CVV, and OTP.',
    indicatorCount: 5,
    isMitigated: false,
  },
  {
    id: 'N-ROGUE-APK',
    label: 'ABC_QuickLoans_v2.apk',
    type: 'malicious_app',
    riskScore: 90,
    severity: 'CRITICAL',
    x: 320,
    y: 490,
    details: 'Rogue banking trojan APK with SMS interception and accessibility overlay stealing one-time passwords.',
    indicatorCount: 4,
    isMitigated: false,
  },
  {
    id: 'N-SCAM-HANDLE-1',
    label: '@ABC_LoanOfficer_Rahul',
    type: 'scam_account',
    riskScore: 84,
    severity: 'HIGH',
    x: 620,
    y: 340,
    details: 'Auxiliary scam Twitter handle tagging users complaining about pending loan approvals and routing them to WhatsApp.',
    indicatorCount: 3,
    isMitigated: false,
  },
  {
    id: 'N-SCAM-TELEGRAM',
    label: '@ABC_Fast_KYC_Bot',
    type: 'scam_account',
    riskScore: 88,
    severity: 'HIGH',
    x: 780,
    y: 370,
    details: 'Automated Telegram bot harvesting Aadhaar/PAN scans and bank verification tokens.',
    indicatorCount: 4,
    isMitigated: false,
  },
  {
    id: 'N-FAKE-PHONE',
    label: '+91-98765-43210',
    type: 'phone_number',
    riskScore: 82,
    severity: 'HIGH',
    x: 680,
    y: 490,
    details: 'Spoofed customer service helpline number active on WhatsApp Business requesting remote desktop access (AnyDesk).',
    indicatorCount: 2,
    isMitigated: false,
  },
  {
    id: 'N-SPOOF-EMAIL',
    label: 'support@abcbank-securitydesk.net',
    type: 'email',
    riskScore: 86,
    severity: 'HIGH',
    x: 850,
    y: 230,
    details: 'Spoofed outbound SMTP server sending fraudulent account suspension advisories.',
    indicatorCount: 3,
    isMitigated: false,
  },
  {
    id: 'N-OFFSHORE-ASN',
    label: 'Offshore Bulletproof ASN 49201',
    type: 'asn_host',
    riskScore: 78,
    severity: 'HIGH',
    x: 180,
    y: 200,
    details: 'Bulletproof ISP in Eastern Europe known for ignoring abuse complaints and hosting criminal fraud syndicates.',
    indicatorCount: 8,
    isMitigated: false,
  },
  {
    id: 'N-UPI-MULE',
    label: 'UPI: abcbankkyc@ybl',
    type: 'payment_mule',
    riskScore: 92,
    severity: 'CRITICAL',
    x: 500,
    y: 500,
    details: 'Mule account receiving fraudulent processing fee payments from scam victims.',
    indicatorCount: 5,
    isMitigated: false,
  },
];

export const INITIAL_EDGES: GraphEdge[] = [
  { id: 'E1', source: 'N-FAKE-PROFILE', target: 'N-BRAND', label: 'Impersonates', type: 'impersonates', severity: 'CRITICAL' },
  { id: 'E2', source: 'N-FAKE-PROFILE', target: 'N-FAKE-SITE', label: 'Bio link routes to', type: 'redirects_to', severity: 'CRITICAL' },
  { id: 'E3', source: 'N-FAKE-SITE', target: 'N-PHISH-URL', label: 'Hosts active phishing form', type: 'hosts', severity: 'CRITICAL' },
  { id: 'E4', source: 'N-FAKE-SITE', target: 'N-ROGUE-APK', label: 'Distributes rogue app', type: 'distributes', severity: 'CRITICAL' },
  { id: 'E5', source: 'N-OFFSHORE-ASN', target: 'N-FAKE-SITE', label: 'Bulletproof hosting', type: 'shares_infrastructure', severity: 'HIGH' },
  { id: 'E6', source: 'N-FAKE-PROFILE', target: 'N-SCAM-HANDLE-1', label: 'Coordinated replies', type: 'communicates_with', severity: 'HIGH' },
  { id: 'E7', source: 'N-SCAM-HANDLE-1', target: 'N-FAKE-PHONE', label: 'Pushes victim to WhatsApp', type: 'redirects_to', severity: 'HIGH' },
  { id: 'E8', source: 'N-SCAM-TELEGRAM', target: 'N-FAKE-PHONE', label: 'Shares contact channel', type: 'communicates_with', severity: 'HIGH' },
  { id: 'E9', source: 'N-FAKE-PHONE', target: 'N-UPI-MULE', label: 'Demands processing fees', type: 'monetizes_via', severity: 'CRITICAL' },
  { id: 'E10', source: 'N-ROGUE-APK', target: 'N-SCAM-TELEGRAM', label: 'SMS OTP exfiltration channel', type: 'communicates_with', severity: 'CRITICAL' },
  { id: 'E11', source: 'N-SPOOF-EMAIL', target: 'N-BRAND', label: 'Executive / Brand spoofing', type: 'impersonates', severity: 'HIGH' },
  { id: 'E12', source: 'N-SPOOF-EMAIL', target: 'N-PHISH-URL', label: 'Email links directly to', type: 'redirects_to', severity: 'CRITICAL' },
];

export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'INC-2026-001',
    threatId: 'T-ABC-01',
    threatName: '@ABC_Bank_Support Impersonation Syndicate',
    title: 'High-Velocity Social Impersonation & Cloned Portal Campaign',
    severity: 'CRITICAL',
    status: 'OPEN',
    assignee: 'Rahul V. (Senior Cyber Fraud Analyst)',
    createdAt: '2026-10-07 14:22:10 UTC',
    updatedAt: '2026-10-07 15:05:00 UTC',
    summary: 'Organized syndicate deployed lookalike support handles on Twitter/X to target customer complaints, harvesting net-banking credentials and delivering trojanized APK.',
    timeline: [
      { id: 'TL-1', time: '14:22 UTC', event: 'Threat detected by TrustGraph 360 automated brand crawler', user: 'System (AI Radar)', badge: 'Detection' },
      { id: 'TL-2', time: '14:25 UTC', event: 'Correlated with phishing domain abcbank-support-login.com and 3 related scam handles', user: 'AI Graph Engine', badge: 'Correlation' },
      { id: 'TL-3', time: '14:30 UTC', event: 'Incident escalated to CRITICAL; assigned to Security Ops', user: 'Triage Rule #402', badge: 'Escalation' },
      { id: 'TL-4', time: '15:05 UTC', event: 'Mitigation plan generated; awaiting analyst execution', user: 'AI Mitigation Planner', badge: 'Plan Ready' },
    ],
  },
  {
    id: 'INC-2026-002',
    threatId: 'T-DOM-02',
    threatName: 'Phishing Domain abcbank-support-login.com',
    title: 'Live Net-Banking Portal Credential Harvester',
    severity: 'CRITICAL',
    status: 'INVESTIGATING',
    assignee: 'Anjali M. (Brand Protection Specialist)',
    createdAt: '2026-10-07 11:05:44 UTC',
    updatedAt: '2026-10-07 13:40:00 UTC',
    summary: 'Active credential phishing portal mirroring ABC Bank authentication UI. Threat intelligence has verified 14 customer submission attempts.',
    timeline: [
      { id: 'TL-201', time: '11:05 UTC', event: 'Domain flagged via newly registered certificate transparency log', user: 'Threat Intel Feed' },
      { id: 'TL-202', time: '12:10 UTC', event: 'Forensic DOM snapshot captured and stored in Evidence Vault', user: 'Anjali M.' },
      { id: 'TL-203', time: '13:40 UTC', event: 'Registrar abuse ticket submitted to offshore registrar', user: 'Anjali M.' },
    ],
  },
  {
    id: 'INC-2026-003',
    threatId: 'T-APK-03',
    threatName: 'ABC_QuickLoans_v2.apk Dropper',
    title: 'Trojanized Mobile Banking Application in the Wild',
    severity: 'HIGH',
    status: 'MONITORING',
    assignee: 'Vikram S. (Mobile Security Lead)',
    createdAt: '2026-10-06 18:40:12 UTC',
    updatedAt: '2026-10-07 08:00:00 UTC',
    summary: 'Sideloaded malicious package targeting Android users. Extracts incoming SMS OTPs and sends them to a remote command server.',
    timeline: [
      { id: 'TL-301', time: '18:40 UTC', event: 'APK sample retrieved from external cloud storage bucket', user: 'Threat Crawler' },
      { id: 'TL-302', time: '19:15 UTC', event: 'Static reverse engineering identified accessibility overlay attack hooks', user: 'Vikram S.' },
      { id: 'TL-303', time: '08:00 UTC', event: 'Signatures shared with mobile antivirus telemetry partners', user: 'Vikram S.' },
    ],
  },
  {
    id: 'INC-2026-004',
    threatId: 'T-BEC-04',
    threatName: 'CEO Spear-Phishing Domain abcbank-corp.info',
    title: 'Executive Wire Payment Diversion Attempt',
    severity: 'HIGH',
    status: 'OPEN',
    assignee: 'Sunil K. (SOC Analyst)',
    createdAt: '2026-10-07 09:12:00 UTC',
    updatedAt: '2026-10-07 10:30:00 UTC',
    summary: 'Spoofed email targeting accounts payable staff with falsified invoices signed by CEO identity.',
    timeline: [
      { id: 'TL-401', time: '09:12 UTC', event: 'Suspicious email quarantined by mail security gateway', user: 'Email Gateway' },
      { id: 'TL-402', time: '10:30 UTC', event: 'Confirmed lookalike domain; outbound firewall rules updated', user: 'Sunil K.' },
    ],
  },
  {
    id: 'INC-2026-005',
    threatId: 'T-HR-07',
    threatName: '@ABC_HR_Careers_Official Job Scam',
    title: 'Fraudulent Interview Fee Solicitation Campaign',
    severity: 'MEDIUM',
    status: 'MITIGATED',
    assignee: 'Kavita R. (Brand & Legal)',
    createdAt: '2026-10-04 13:20:00 UTC',
    updatedAt: '2026-10-06 11:15:00 UTC',
    summary: 'Unauthorized Instagram handle claiming to recruit banking officers for ₹499 fee. Platform successfully disabled account.',
    timeline: [
      { id: 'TL-501', time: '13:20 UTC', event: 'Reported by candidate on public social support forum', user: 'Customer Support' },
      { id: 'TL-502', time: '15:00 UTC', event: 'Copyright & brand impersonation request filed with Meta', user: 'Kavita R.' },
      { id: 'TL-503', time: '11:15 UTC', event: 'Meta confirmed deletion of impersonating handle', user: 'Kavita R.', badge: 'Mitigated' },
    ],
  },
];

export const INITIAL_ALERTS: SecurityAlert[] = [
  {
    id: 'ALT-01',
    title: 'CRITICAL: High-Risk Impersonation Handle Detected',
    message: '@ABC_Bank_Support is actively impersonating official ABC Bank customer support. Associated with active phishing URL and rogue APK.',
    severity: 'CRITICAL',
    timestamp: '5m ago',
    threatId: 'T-ABC-01',
    read: false,
    category: 'Brand Impersonation',
  },
  {
    id: 'ALT-02',
    title: 'HIGH: Coordinated Syndicate Activity Linked',
    message: 'Syndicate "FinShadow Network" expanded: 21 digital assets connected across 3 domains, 4 URLs, and 1 Android trojan.',
    severity: 'HIGH',
    timestamp: '22m ago',
    threatId: 'T-ABC-01',
    read: false,
    category: 'Fraud Network',
  },
  {
    id: 'ALT-03',
    title: 'HIGH: Credential Harvester Reaching Critical Exposure',
    message: 'Domain abcbank-support-login.com has registered 14 login interception attempts. Immediate DNS sinkholing recommended.',
    severity: 'HIGH',
    timestamp: '1h ago',
    threatId: 'T-DOM-02',
    read: false,
    category: 'Phishing',
  },
  {
    id: 'ALT-04',
    title: 'MEDIUM: New APK Dropper Sideloading ABC Bank Name',
    message: 'Trojan package ABC_QuickLoans_v2.apk flagged for malicious SMS permissions. Cloudflare R2 mirror active.',
    severity: 'MEDIUM',
    timestamp: '3h ago',
    threatId: 'T-APK-03',
    read: true,
    category: 'Malware Risk',
  },
  {
    id: 'ALT-05',
    title: 'MEDIUM: Typosquatting Domain abc-bank-netbanking.com',
    message: 'Domain configured with active MX records for potential BEC and spear-phishing launch.',
    severity: 'MEDIUM',
    timestamp: '5h ago',
    threatId: 'T-TYPO-06',
    read: true,
    category: 'Domain Squatting',
  },
];

export const COORDINATED_NETWORK_SUMMARY = {
  syndicateName: 'FinShadow Syndicate #402',
  networkRiskScore: 96,
  connectedEntitiesCount: 21,
  criticalNodesCount: 5,
  primaryTarget: 'ABC Bank Retail Customers',
  tactics: [
    'Social Engineering Triage Hijacking',
    'Offshore Cloned Login Portals (Bulletproof ASN 49201)',
    'Rogue Android Banking Trojans (SMS-Stealer)',
    'Mule UPI & Telegram Channel Laundering',
  ],
  estimatedTotalFinancialExposure: 18.5, // Lakhs
};

export const INITIAL_INVESTIGATIONS: import('../types/risk').InvestigationItem[] = [
  {
    id: 'INV-2026-001',
    type: 'sms',
    query: 'Dear Customer, Your ABC Bank account will be SUSPENDED in 24 hours due to pending KYC verification. Update immediately at https://abcbank-kyc-update.top/auth to avoid penalty.',
    timestamp: '2026-10-08 09:15:00 UTC',
    riskScore: 94,
    severity: 'CRITICAL',
    targetBrand: 'ABC Bank',
    isSimulated: true,
    status: 'Investigated',
    inputDetails: {
      rawInput: 'Dear Customer, Your ABC Bank account will be SUSPENDED in 24 hours due to pending KYC verification. Update immediately at https://abcbank-kyc-update.top/auth to avoid penalty.',
      extractedUrls: ['https://abcbank-kyc-update.top/auth'],
      extractedDomains: ['abcbank-kyc-update.top'],
      phoneNumber: '+91 98450 12398',
      phoneMetadata: {
        countryCode: '+91 (India)',
        region: 'DLT Header Spoofing Suspected',
        carrierType: 'Bulk SMS Gateway / SIP Gateway',
        spoofingVulnerabilityNotice: 'CRITICAL TELECOM NOTICE: Caller-ID / SMS sender headers are easily spoofed over bulk gateways. Infrastructure evidence belongs to the destination URL abcbank-kyc-update.top and hosting provider, not the telecommunications sender.',
      },
      messageLureType: 'Urgent KYC / Account Suspension Threat',
    },
    infrastructure: {
      hostname: 'abcbank-kyc-update.top',
      domain: 'abcbank-kyc-update.top',
      tld: '.top',
      ipAddresses: ['185.196.11.42', '185.196.11.43'],
      ipv6Addresses: ['2a02:4780:11:123::1'],
      asn: {
        number: 'AS49981',
        name: 'WORLDSTREAM-NL',
        country: 'Netherlands / Bulletproof Offshore',
        route: '185.196.11.0/24',
      },
      hostingProvider: 'Offshore Bulletproof Hosting Ltd.',
      registrar: {
        name: 'NameCheap Inc. / Porkbun LLC',
        createdDate: '8 days ago (2026-09-30)',
        expiryDate: '2027-09-30',
        domainAgeDays: 8,
      },
      dnsRecords: {
        a: ['185.196.11.42', '185.196.11.43'],
        aaaa: ['2a02:4780:11:123::1'],
        mx: ['mail.secureserver-filter.top (priority 10)'],
        ns: ['ns1.offshoredns.ru', 'ns2.offshoredns.ru'],
      },
      sslCertificate: {
        issuer: "Let's Encrypt Authority E6 (Automated DV Certificate)",
        validFrom: '2026-09-30',
        validTo: '2026-12-29',
        daysRemaining: 82,
        hasWildcard: true,
        isFreeOrSuspiciousCA: true,
      },
      redirectionChain: [
        { step: 1, url: 'http://abcbank-kyc-update.top/auth', statusCode: 301 },
        { step: 2, url: 'https://abcbank-kyc-update.top/auth/login.html', statusCode: 200 }
      ],
      deceptiveKeywords: ['KYC', 'UPDATE', 'SUSPENDED', 'ABC BANK', 'AUTH'],
      structuralAnomalies: [
        'High-abuse Top-Level Domain (.top) commonly associated with disposable fraud kits',
        'Combosquatting hyphenation detected (abcbank-kyc-update)',
        'Newly registered domain age (<10 days)'
      ],
    },
    riskBreakdown: [
      { label: 'Brand Impersonation (ABC Bank)', weight: 25, description: 'Direct reproduction of brand name within unregistered domain prefix', category: 'content' },
      { label: 'URL Structure & TLD Anomalies', weight: 25, description: 'Disposable .top TLD paired with hyphenated combosquatting pattern', category: 'infrastructure' },
      { label: 'Deceptive KYC Call-to-Action', weight: 20, description: 'Artificial urgency coercion alleging 24-hour account suspension', category: 'content' },
      { label: 'Offshore Bulletproof ASN (AS49981)', weight: 15, description: 'Resolves to high-risk hosting historically resistant to abuse takedowns', category: 'infrastructure' },
      { label: 'Unsolicited SMS Delivery Vector', weight: 9, description: 'Spam SMS distribution attempting credential harvesting', category: 'behavior' },
    ],
    summary: '### Technical Investigation Verdict:\nThe analyzed SMS lure delivers a credential-harvesting payload hosted on **abcbank-kyc-update.top**. The domain was registered only **8 days ago** on an offshore bulletproof network (**AS49981**). Technical evidence (DNS A-records `185.196.11.42`, Let\'s Encrypt automated SSL, Russian nameservers) definitively links this artifact to active financial phishing campaigns.',
    recommendedActions: [
      {
        tier: 'Immediate',
        action: 'Sinkhole domain at Corporate DNS & perimeter firewalls',
        details: 'Block abcbank-kyc-update.top and IPs 185.196.11.42 across internal resolvers to prevent employee/customer traffic.',
        commandOrSnippet: 'echo "0.0.0.0 abcbank-kyc-update.top" >> /etc/hosts'
      },
      {
        tier: 'Immediate',
        action: 'Submit Registrar & Host Abuse Takedown Notices',
        details: 'Send evidence package to abuse@namecheap.com and abuse@worldstream.com.',
        commandOrSnippet: 'Case: Active Financial Phishing\nDomain: abcbank-kyc-update.top\nIP: 185.196.11.42\nEvidence: Impersonating registered banking trademark ABC Bank'
      },
      {
        tier: '24 Hours',
        action: 'Report to Google Safe Browsing and Cert-In',
        details: 'Blacklist URL across major browser feeds to trigger warning blockades.',
        commandOrSnippet: 'https://safebrowsing.google.com/safebrowsing/report_phish/'
      },
      {
        tier: 'Network Defense',
        action: 'Broadcast Customer Security Advisory Notice',
        details: 'Remind retail banking users that ABC Bank never solicits KYC re-verification over generic SMS links.',
      }
    ],
    graphData: {
      nodes: [
        { id: 'n-sms', label: 'Suspicious SMS (+91 98450)', type: 'email', risk: 94 },
        { id: 'n-url', label: 'abcbank-kyc-update.top', type: 'fake_website', risk: 94 },
        { id: 'n-ip', label: '185.196.11.42', type: 'asn_host', risk: 80 },
        { id: 'n-asn', label: 'AS49981 (WORLDSTREAM)', type: 'asn_host', risk: 75 },
        { id: 'n-ns', label: 'ns1.offshoredns.ru', type: 'fake_website', risk: 65 },
        { id: 'n-brand', label: 'ABC Bank Official', type: 'brand', risk: 5 },
      ],
      edges: [
        { source: 'n-sms', target: 'n-url', label: 'contains_link' },
        { source: 'n-url', target: 'n-ip', label: 'resolves_to (DNS A)' },
        { source: 'n-ip', target: 'n-asn', label: 'routed_via (BGP)' },
        { source: 'n-url', target: 'n-ns', label: 'nameserver (NS)' },
        { source: 'n-url', target: 'n-brand', label: 'impersonates' },
      ]
    }
  },
  {
    id: 'INV-2026-002',
    type: 'url',
    query: 'https://secure-login.netbanking-verify.cc/auth/gateway',
    timestamp: '2026-10-08 11:42:15 UTC',
    riskScore: 91,
    severity: 'CRITICAL',
    targetBrand: 'ABC Bank NetBanking',
    isSimulated: true,
    status: 'Investigated',
    inputDetails: {
      rawInput: 'https://secure-login.netbanking-verify.cc/auth/gateway',
      extractedUrls: ['https://secure-login.netbanking-verify.cc/auth/gateway'],
      extractedDomains: ['netbanking-verify.cc'],
    },
    infrastructure: {
      hostname: 'secure-login.netbanking-verify.cc',
      domain: 'netbanking-verify.cc',
      tld: '.cc',
      ipAddresses: ['45.142.214.88'],
      asn: {
        number: 'AS200019',
        name: 'ALEXHOST-MD',
        country: 'Moldova (Offshore)',
        route: '45.142.214.0/24',
      },
      hostingProvider: 'Alexhost Bulletproof DMCA-Ignored Hosting',
      registrar: {
        name: 'Reg.ru / Nicenic International Group',
        createdDate: '15 days ago (2026-09-23)',
        expiryDate: '2027-09-23',
        domainAgeDays: 15,
      },
      dnsRecords: {
        a: ['45.142.214.88'],
        aaaa: [],
        mx: ['mail.netbanking-verify.cc (priority 10)'],
        ns: ['ns1.bulletdns.to', 'ns2.bulletdns.to'],
      },
      sslCertificate: {
        issuer: 'ZeroSSL RSA Domain Validation Secure Server CA',
        validFrom: '2026-09-23',
        validTo: '2026-12-22',
        daysRemaining: 75,
        hasWildcard: true,
        isFreeOrSuspiciousCA: true,
      },
      redirectionChain: [
        { step: 1, url: 'https://secure-login.netbanking-verify.cc/auth/gateway', statusCode: 302 },
        { step: 2, url: 'https://secure-login.netbanking-verify.cc/harvest/otp', statusCode: 200 }
      ],
      deceptiveKeywords: ['NETBANKING', 'VERIFY', 'LOGIN', 'GATEWAY', 'SECURE'],
      structuralAnomalies: [
        'Nested subdomains (secure-login.netbanking-verify)',
        'Combosquatting keywords',
        'Hosted on known DMCA-ignored hosting network (AS200019)'
      ],
    },
    riskBreakdown: [
      { label: 'Combosquatting NetBanking Keyword', weight: 25, description: 'Targets online banking credential entry', category: 'content' },
      { label: 'Bulletproof ASN (AS200019)', weight: 25, description: 'Alexhost bulletproof provider known for hosting malware/phishing', category: 'infrastructure' },
      { label: 'Multi-Level Deceptive Subdomain', weight: 20, description: 'Simulates secure corporate authentication hierarchy', category: 'infrastructure' },
      { label: 'Automated 90-Day Free SSL', weight: 11, description: 'ZeroSSL short-lived certificate typical of ephemeral phishing setups', category: 'infrastructure' },
      { label: 'Deceptive Call-to-Action', weight: 10, description: 'Immediate redirection to OTP interception input page', category: 'behavior' },
    ],
    summary: '### Technical Investigation Verdict:\nThe URL **secure-login.netbanking-verify.cc** directly harvests netbanking customer passwords and OTP tokens. Hosted on bulletproof provider **Alexhost** (AS200019) in Moldova. Redirection traces show forced forwarding to an OTP interception script.',
    recommendedActions: [
      {
        tier: 'Immediate',
        action: 'Deploy Emergency DNS Response Policy Zone (RPZ) Block',
        details: 'Blacklist secure-login.netbanking-verify.cc at upstream DNS caches.',
        commandOrSnippet: 'rpz-block: secure-login.netbanking-verify.cc CNAME .'
      },
      {
        tier: 'Immediate',
        action: 'Forward IOC to Card Brand Security & Bank CERT',
        details: 'Alert internal fraud prevention team of active credential harvester targeting retail accounts.',
      },
      {
        tier: '24 Hours',
        action: 'Submit ZeroSSL Certificate Revocation Request',
        details: 'Report fraudulent use of SSL certificate to ZeroSSL abuse team to invalidate the HTTPS connection.',
      }
    ],
    graphData: {
      nodes: [
        { id: 'n-url2', label: 'secure-login.netbanking-verify.cc', type: 'phishing_url', risk: 91 },
        { id: 'n-ip2', label: '45.142.214.88', type: 'asn_host', risk: 85 },
        { id: 'n-asn2', label: 'AS200019 (ALEXHOST)', type: 'asn_host', risk: 80 },
        { id: 'n-brand2', label: 'ABC Bank Netbanking', type: 'brand', risk: 5 },
      ],
      edges: [
        { source: 'n-url2', target: 'n-ip2', label: 'resolves_to' },
        { source: 'n-ip2', target: 'n-asn2', label: 'routed_via' },
        { source: 'n-url2', target: 'n-brand2', label: 'impersonates' },
      ]
    }
  },
  {
    id: 'INV-2026-003',
    type: 'phone',
    query: '+91 98210 54321',
    timestamp: '2026-10-08 13:05:30 UTC',
    riskScore: 87,
    severity: 'HIGH',
    targetBrand: 'ABC Bank Helpline',
    isSimulated: true,
    status: 'Investigated',
    inputDetails: {
      rawInput: '+91 98210 54321',
      extractedUrls: ['https://quick-cancel-support.xyz/dispute'],
      extractedDomains: ['quick-cancel-support.xyz'],
      phoneNumber: '+91 98210 54321',
      phoneMetadata: {
        countryCode: '+91 (India Telecom Sector)',
        region: 'Western Circle (Mumbai / Maharashtra)',
        carrierType: 'VoIP SIP Trunking / Virtual PBX Service',
        spoofingVulnerabilityNotice: 'CRITICAL TELECOM NOTICE: Caller-ID / MSISDN is routinely forged over SIP VoIP gateways. Technical infrastructure (IP, DNS, ASN, SSL) belongs to the domain and hosting provider, not the telecommunications MSISDN.',
      },
      messageLureType: 'Impersonated Fraud Prevention Officer / Card Dispute Call',
    },
    infrastructure: {
      hostname: 'quick-cancel-support.xyz',
      domain: 'quick-cancel-support.xyz',
      tld: '.xyz',
      ipAddresses: ['194.26.29.112'],
      asn: {
        number: 'AS20473',
        name: 'CHOOPA-VULTR, US',
        country: 'United States',
        route: '194.26.29.0/24',
      },
      hostingProvider: 'Vultr Cloud Compute Infrastructure',
      registrar: {
        name: 'Namecheap Inc.',
        createdDate: '5 days ago (2026-10-03)',
        expiryDate: '2027-10-03',
        domainAgeDays: 5,
      },
      dnsRecords: {
        a: ['194.26.29.112'],
        aaaa: [],
        mx: ['mail.quick-cancel-support.xyz (priority 10)'],
        ns: ['dns1.registrar-servers.com', 'dns2.registrar-servers.com'],
      },
      sslCertificate: {
        issuer: "Let's Encrypt Authority E6",
        validFrom: '2026-10-03',
        validTo: '2027-01-01',
        daysRemaining: 85,
        hasWildcard: false,
        isFreeOrSuspiciousCA: true,
      },
      redirectionChain: [
        { step: 1, url: 'https://quick-cancel-support.xyz/dispute', statusCode: 200 }
      ],
      deceptiveKeywords: ['DISPUTE', 'SUPPORT', 'CANCEL', 'QUICK'],
      structuralAnomalies: [
        'Dispute cancellation phishing lure',
        'Fresh domain registered 5 days ago on .xyz TLD'
      ],
    },
    riskBreakdown: [
      { label: 'Voice Phishing (Vishing) Impersonation', weight: 25, description: 'Impersonates bank security operations to instill panic', category: 'behavior' },
      { label: 'Lure Domain Hosted on Disposable VPS', weight: 25, description: 'quick-cancel-support.xyz registered 5 days ago on Vultr VPS', category: 'infrastructure' },
      { label: 'VoIP Caller-ID Spoofing Exploitation', weight: 20, description: 'Attacker leverages unauthenticated SIP trunk to forge caller number', category: 'infrastructure' },
      { label: 'High-Abuse .xyz Top-Level Domain', weight: 10, description: 'Commonly selected by threat syndicates for rapid teardown', category: 'infrastructure' },
      { label: 'Credential / OTP Interception Form', weight: 7, description: 'Harvests credit card numbers under guise of dispute cancellation', category: 'content' },
    ],
    summary: '### Technical Investigation Verdict:\nWhile the reported number **+91 98210 54321** appears as a standard cellular line, phone numbers over modern telecom networks are vulnerable to SIP caller-ID spoofing. Technical investigation of the accompanying lure URL **quick-cancel-support.xyz** demonstrates an active phishing portal hosted on IP `194.26.29.112` (Vultr, AS20473), registered merely **5 days ago**.',
    recommendedActions: [
      {
        tier: 'Immediate',
        action: 'Blacklist destination dispute portal at Web Gateways',
        details: 'Block quick-cancel-support.xyz across security proxies.',
        commandOrSnippet: 'squidclient -m PURGE http://quick-cancel-support.xyz/'
      },
      {
        tier: 'Immediate',
        action: 'Report spoofed MSISDN and SMS lure to Telecom Regulatory Portal',
        details: 'Submit DLT spam complaint to telecom carrier fraud desk and Chakshu portal.',
      },
      {
        tier: '24 Hours',
        action: 'Takedown notice to Vultr Cloud Abuse Desk',
        details: 'File abuse ticket for malicious host 194.26.29.112.',
        commandOrSnippet: 'mailto:abuse@vultr.com?subject=Phishing Host 194.26.29.112'
      }
    ],
    graphData: {
      nodes: [
        { id: 'n-phone3', label: '+91 98210 54321 (Spoofed)', type: 'phone_number', risk: 87 },
        { id: 'n-url3', label: 'quick-cancel-support.xyz', type: 'fake_website', risk: 87 },
        { id: 'n-ip3', label: '194.26.29.112', type: 'asn_host', risk: 70 },
        { id: 'n-brand3', label: 'ABC Bank Security Desk', type: 'brand', risk: 5 },
      ],
      edges: [
        { source: 'n-phone3', target: 'n-url3', label: 'sends_lure_via_sms' },
        { source: 'n-url3', target: 'n-ip3', label: 'resolves_to' },
        { source: 'n-phone3', target: 'n-brand3', label: 'claims_affiliation' },
      ]
    }
  },
  {
    id: 'INV-2026-004',
    type: 'url',
    query: 'https://www.abcbank.com/netbanking',
    timestamp: '2026-10-08 14:20:00 UTC',
    riskScore: 4,
    severity: 'SAFE',
    targetBrand: 'ABC Bank Official',
    isSimulated: true,
    status: 'Investigated',
    inputDetails: {
      rawInput: 'https://www.abcbank.com/netbanking',
      extractedUrls: ['https://www.abcbank.com/netbanking'],
      extractedDomains: ['abcbank.com'],
    },
    infrastructure: {
      hostname: 'www.abcbank.com',
      domain: 'abcbank.com',
      tld: '.com',
      ipAddresses: ['104.18.22.45', '104.18.23.45'],
      ipv6Addresses: ['2606:4700::6812:162d'],
      asn: {
        number: 'AS13335',
        name: 'CLOUDFLARENET, US',
        country: 'Global Anycast CDN',
        route: '104.18.0.0/16',
      },
      hostingProvider: 'Enterprise Cloudflare Anycast CDN & WAF',
      registrar: {
        name: 'MarkMonitor Inc. (Corporate Brand Protection)',
        createdDate: '14 years ago (2012-04-18)',
        expiryDate: '2030-04-18',
        domainAgeDays: 5286,
      },
      dnsRecords: {
        a: ['104.18.22.45', '104.18.23.45'],
        aaaa: ['2606:4700::6812:162d'],
        mx: ['mxa.abcbank.com (priority 10)', 'mxb.abcbank.com (priority 20)'],
        ns: ['ns1.cloudflare.com', 'ns2.cloudflare.com'],
      },
      sslCertificate: {
        issuer: 'DigiCert High Assurance EV TLS CA',
        validFrom: '2025-11-01',
        validTo: '2026-11-01',
        daysRemaining: 24,
        hasWildcard: false,
        isFreeOrSuspiciousCA: false,
      },
      redirectionChain: [
        { step: 1, url: 'https://www.abcbank.com/netbanking', statusCode: 200 }
      ],
      deceptiveKeywords: [],
      structuralAnomalies: [],
    },
    riskBreakdown: [
      { label: 'Authorized Corporate Domain', weight: -20, description: 'Matched against registered official brand infrastructure', category: 'reputation' },
      { label: 'Extended Validation (EV) TLS Certificate', weight: -10, description: 'Issued by DigiCert with organizational identity vetting', category: 'infrastructure' },
      { label: 'Mature Domain Age (>14 years)', weight: -10, description: 'Long-standing reputation with MarkMonitor brand management', category: 'reputation' },
    ],
    summary: '### Technical Investigation Verdict:\n**www.abcbank.com** is verified as legitimate corporate digital infrastructure for ABC Bank. Operates with Extended Validation (EV) SSL, protected by enterprise Anycast CDN (AS13335), and managed by institutional registrar MarkMonitor Inc. Risk score evaluated at 4/100 (Verified Safe).',
    recommendedActions: [
      {
        tier: 'Network Defense',
        action: 'Maintain In Whitelist / Baseline Allowlist',
        details: 'Domain is verified legitimate origin for ABC Bank online services.',
      }
    ],
    graphData: {
      nodes: [
        { id: 'n-auth-domain', label: 'www.abcbank.com', type: 'brand', risk: 4 },
        { id: 'n-auth-ip', label: '104.18.22.45 (Cloudflare)', type: 'asn_host', risk: 4 },
        { id: 'n-auth-brand', label: 'ABC Bank Official', type: 'brand', risk: 0 },
      ],
      edges: [
        { source: 'n-auth-domain', target: 'n-auth-ip', label: 'resolves_to' },
        { source: 'n-auth-domain', target: 'n-auth-brand', label: 'belongs_to' },
      ]
    }
  }
];
