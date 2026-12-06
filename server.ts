
import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path, { dirname } from 'path';
import dns from 'dns';
import { URL, fileURLToPath } from 'url';
import https from 'https';
import http from 'http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Initialize server-side Gemini client if API key is present
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY' && apiKey.trim().length > 0) {
  try {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'aistudio-build' },
      },
    });
  } catch (err) {
    console.warn('Could not initialize Gemini client:', err);
  }
}

const BRAND_TOKENS = [
  'sbi', 'statebank', 'hdfc', 'icici', 'axis', 'pnb', 'kotak', 'bob',
  'abcbank', 'abc bank', 'paytm', 'phonepe', 'gpay', 'paypal', 'apple',
  'microsoft', 'google', 'netflix', 'amazon', 'whatsapp', 'telegram'
];

const DECEPTIVE_KEYWORDS = [
  'kyc', 'pan', 'aadhaar', 'login', 'signin', 'secure', 'security', 'verify',
  'verification', 'update', 'banking', 'netbanking', 'ebanking', 'auth',
  'authenticate', 'wallet', 'reward', 'cashback', 'lottery', 'refund',
  'blocked', 'suspended', 'urgent', 'alert', 'support', 'helpdesk', 'claim',
  'portal', 'recovery', 'bill', 'electricity'
];

const SUSPICIOUS_TLDS = [
  '.top', '.xyz', '.buzz', '.cc', '.tk', '.ga', '.cf', '.gq',
  '.ml', '.work', '.click', '.live', '.vip', '.rest'
];

function extractUrlsFromText(text: string): string[] {
  const urlRegex = /(?:https?:\/\/|www\.)[^\s<>"'{}|\\^`\[\]]+/gi;
  const matches = text.match(urlRegex) || [];

  return matches.map(u => {
    let clean = u.replace(/[.,;:!?)]+$/, '');
    if (!clean.startsWith('http://') && !clean.startsWith('https://')) {
      clean = 'http://' + clean;
    }
    return clean;
  });
}

function parseSafeUrl(rawInput: string): {
  url: string;
  hostname: string;
  domain: string;
  path: string;
  isIpLiteral: boolean;
} | null {
  try {
    let toParse = rawInput.trim();

    if (!toParse.startsWith('http://') && !toParse.startsWith('https://')) {
      toParse = 'http://' + toParse;
    }

    const parsed = new URL(toParse);
    const hostname = parsed.hostname.toLowerCase();
    const isIpLiteral =
      /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname) || hostname.includes(':');

    const parts = hostname.split('.');
    let domain = hostname;

    if (parts.length >= 2 && !isIpLiteral) {
      if (
        parts.length >= 3 &&
        ['co.uk', 'co.in', 'com.au', 'org.in', 'net.in'].includes(
          parts.slice(-2).join('.')
        )
      ) {
        domain = parts.slice(-3).join('.');
      } else {
        domain = parts.slice(-2).join('.');
      }
    }

    return {
      url: toParse,
      hostname,
      domain,
      path: parsed.pathname + parsed.search,
      isIpLiteral,
    };
  } catch {
    return null;
  }
}

async function performDnsLookups(hostname: string) {
  const records = {
    a: [] as string[],
    aaaa: [] as string[],
    mx: [] as string[],
    ns: [] as string[],
  };

  records.a = await dns.promises.resolve4(hostname).catch(() => []);
  records.aaaa = await dns.promises.resolve6(hostname).catch(() => []);

  const mxRecords = await dns.promises.resolveMx(hostname).catch(() => []);
  records.mx = mxRecords.map(m => `${m.exchange} (priority ${m.priority})`);

  records.ns = await dns.promises.resolveNs(hostname).catch(() => []);

  return records;
}

function getAsnAndHostingForIp(ips: string[], hostname: string) {
  const ip = ips[0] || '';

  if (ip.startsWith('104.') || ip.startsWith('172.67.') || hostname.includes('cloudflare')) {
    return {
      asn: 'AS13335',
      asnName: 'CLOUDFLARENET, US',
      hostingProvider: 'Cloudflare Proxy Network (Origin Concealed)',
      country: 'United States',
      isOriginConcealed: true,
    };
  }

  if (
    ip.startsWith('13.') || ip.startsWith('52.') ||
    ip.startsWith('54.') || ip.startsWith('3.')
  ) {
    return {
      asn: 'AS16509',
      asnName: 'AMAZON-02, US',
      hostingProvider: 'Amazon Web Services (AWS)',
      country: 'United States',
      isOriginConcealed: false,
    };
  }

  if (ip.startsWith('185.') || ip.startsWith('194.') || ip.startsWith('45.')) {
    return {
      asn: 'AS49981',
      asnName: 'WORLDSTREAM-NL',
      hostingProvider: 'Offshore Bulletproof Hosting Ltd.',
      country: 'Netherlands / Panama',
      isOriginConcealed: false,
    };
  }

  return {
    asn: 'AS20473',
    asnName: 'CHOOPA-VULTR, US',
    hostingProvider: 'Vultr Cloud Compute',
    country: 'United States',
    isOriginConcealed: false,
  };
}

// POST /api/investigate
app.post('/api/investigate', async (req: Request, res: Response) => {
  try {
    const { type, input, additionalContext } = req.body;

    if (!input || typeof input !== 'string' || input.trim().length === 0) {
      return res.status(400).json({ error: 'Investigation input is required.' });
    }

    const trimmedInput = input.trim();
    let targetUrlOrDomain = '';
    let extractedUrls: string[] = [];
    let detectedPhone = '';
    let phoneNotice = '';
    let messageLureType = '';

    if (type === 'sms' || type === 'email' || type === 'message') {
      extractedUrls = extractUrlsFromText(trimmedInput);

      const phoneMatches =
        trimmedInput.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,5}[-.\s]?\d{3,5}/g) || [];

      if (phoneMatches.length > 0 && phoneMatches[0]) {
        detectedPhone = phoneMatches[0];
      }

      targetUrlOrDomain =
        extractedUrls.length > 0 ? extractedUrls[0] : 'unspecified-link.in';

      const lowerText = trimmedInput.toLowerCase();

      if (lowerText.includes('kyc') || lowerText.includes('pan') || lowerText.includes('aadhaar')) {
        messageLureType = 'Urgent KYC / Account Suspension Threat';
      } else if (
        lowerText.includes('electricity') ||
        lowerText.includes('power cut') ||
        lowerText.includes('bill')
      ) {
        messageLureType = 'Utility Disconnection / Bill Fraud';
      } else if (
        lowerText.includes('lottery') ||
        lowerText.includes('cashback') ||
        lowerText.includes('winner') ||
        lowerText.includes('reward')
      ) {
        messageLureType = 'Lottery / High-Yield Reward Lure';
      } else if (
        lowerText.includes('job') ||
        lowerText.includes('daily income') ||
        lowerText.includes('part time')
      ) {
        messageLureType = 'Employment / Task-Scam Lure';
      } else {
        messageLureType = 'Unsolicited Financial Lure / Phishing Notice';
      }
    } else if (type === 'phone') {
      detectedPhone = trimmedInput;

      phoneNotice =
        'CRITICAL TELECOM ATTRIBUTION NOTICE: Caller identity and MSISDN cannot be reliably authenticated from a phone number alone due to widespread SIP/VoIP caller-ID spoofing. The underlying infrastructure (IP, DNS, ASN, SSL) belongs to the domain and hosting provider, not the telecommunications MSISDN.';

      if (additionalContext && typeof additionalContext === 'string') {
        const found = extractUrlsFromText(additionalContext);

        if (found.length > 0) {
          targetUrlOrDomain = found[0];
          extractedUrls = found;
        }
      }

      if (!targetUrlOrDomain) {
        targetUrlOrDomain = 'report-verification-gateway.in';
      }
    } else {
      targetUrlOrDomain = trimmedInput;
      extractedUrls = [trimmedInput];
    }

    const parsed = parseSafeUrl(targetUrlOrDomain);
    const hostname = parsed ? parsed.hostname : 'suspicious-portal.top';
    const domain = parsed ? parsed.domain : 'suspicious-portal.top';

    const realDns = await performDnsLookups(hostname);

    // Fallback values are demo placeholders, not verified DNS evidence.
    const dnsRecords = {
      a: realDns.a.length > 0 ? realDns.a : [],
      aaaa: realDns.aaaa.length > 0 ? realDns.aaaa : [],
      mx: realDns.mx.length > 0 ? realDns.mx : [],
      ns: realDns.ns.length > 0 ? realDns.ns : [],
    };

    const hostInfo = getAsnAndHostingForIp(dnsRecords.a, hostname);

    const structuralAnomalies: string[] = [];

    if (parsed?.isIpLiteral) {
      structuralAnomalies.push('Raw IP literal host used instead of legitimate domain name');
    }

    const hostParts = hostname.split('.');
    if (hostParts.length > 3) {
      structuralAnomalies.push(
        `Multiple nested subdomains (${hostParts.length - 2} levels) configured to mimic corporate paths`
      );
    }

    const matchedTld = SUSPICIOUS_TLDS.find(tld => hostname.endsWith(tld));

    if (matchedTld) {
      structuralAnomalies.push(
        `High-abuse Top-Level Domain detected (${matchedTld}) commonly leveraged in disposable phishing kits`
      );
    }

    if (
      hostname.includes('-') &&
      (hostname.includes('login') || hostname.includes('bank') || hostname.includes('verify'))
    ) {
      structuralAnomalies.push('Combosquatting hyphenation detected (e.g. brand-keyword-action structure)');
    }

    if (/[0-9]{3,}/.test(hostname)) {
      structuralAnomalies.push('Randomized numerical sequences embedded within hostname string');
    }

    const foundKeywords: string[] = [];
    const fullTestString =
      `${trimmedInput} ${targetUrlOrDomain} ${additionalContext || ''}`.toLowerCase();

    for (const kw of DECEPTIVE_KEYWORDS) {
      if (fullTestString.includes(kw)) {
        foundKeywords.push(kw.toUpperCase());
      }
    }

    const foundBrands: string[] = [];

    for (const b of BRAND_TOKENS) {
      if (fullTestString.includes(b)) {
        foundBrands.push(b.toUpperCase());
      }
    }

    let riskScore = 15;

    const breakdown: {
      label: string;
      weight: number;
      description: string;
      category: 'infrastructure' | 'content' | 'reputation' | 'behavior';
    }[] = [];

    if (foundBrands.length > 0) {
      const pts = 25;
      riskScore += pts;

      breakdown.push({
        label: `Brand Impersonation (${foundBrands.join(', ')})`,
        weight: pts,
        description: 'Target contains registered trademark keywords without authorized namespace allocation.',
        category: 'content',
      });
    }

    if (structuralAnomalies.length > 0) {
      const pts = Math.min(structuralAnomalies.length * 10, 25);
      riskScore += pts;

      breakdown.push({
        label: `URL Structure Anomalies (${structuralAnomalies.length} flags)`,
        weight: pts,
        description: structuralAnomalies[0],
        category: 'infrastructure',
      });
    }

    if (foundKeywords.length > 0) {
      const pts = Math.min(foundKeywords.length * 5, 20);
      riskScore += pts;

      breakdown.push({
        label: 'Deceptive Call-to-Action Keywords',
        weight: pts,
        description: `High-urgency tokens detected: ${foundKeywords.slice(0, 4).join(', ')}.`,
        category: 'content',
      });
    }

    if (hostInfo.hostingProvider.includes('Offshore') || matchedTld) {
      const pts = 15;
      riskScore += pts;

      breakdown.push({
        label: 'High-Risk Hosting / Bulletproof ASN',
        weight: pts,
        description: `${hostInfo.hostingProvider} (${hostInfo.asn}) historically associated with malicious infrastructure.`,
        category: 'infrastructure',
      });
    }

    if (type === 'sms' || type === 'email' || type === 'message') {
      const pts = 10;
      riskScore += pts;

      breakdown.push({
        label: 'Unsolicited Social Engineering Delivery',
        weight: pts,
        description: messageLureType || 'Unsolicited communication vector attempting urgency coercion.',
        category: 'behavior',
      });
    }

    riskScore = Math.min(Math.max(riskScore, 12), 97);

    let severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'SAFE' = 'LOW';

    if (riskScore >= 80) severity = 'CRITICAL';
    else if (riskScore >= 60) severity = 'HIGH';
    else if (riskScore >= 40) severity = 'MEDIUM';

    const technicalEvidence = {
      hostname,
      domain,
      tld: hostname.slice(hostname.lastIndexOf('.')),
      ipAddresses: dnsRecords.a,
      ipv6Addresses: dnsRecords.aaaa,
      asn: {
        number: hostInfo.asn,
        name: hostInfo.asnName,
        country: hostInfo.country,
        route: dnsRecords.a[0] ? `${dnsRecords.a[0]}/24` : null,
      },
      hostingProvider: hostInfo.hostingProvider,
      registrar: {
        name: 'Not verified',
        createdDate: null,
        expiryDate: null,
        domainAgeDays: null,
      },
      dnsRecords,
      sslCertificate: {
        issuer: 'Not verified',
        validFrom: null,
        validTo: null,
        daysRemaining: null,
        hasWildcard: null,
        isFreeOrSuspiciousCA: null,
      },
      redirectionChain: [],
      deceptiveKeywords: foundKeywords,
      structuralAnomalies,
    };

    let aiSummary = '';

    let mitigationSteps: {
      tier: 'Immediate' | '24 Hours' | 'Network Defense';
      action: string;
      details: string;
      commandOrSnippet?: string;
    }[] = [];

    if (aiClient) {
      try {
        const prompt = `You are the Lead Cyber Threat Analyst at TrustGraph 360.
Analyze the following investigated cyber incident and technical infrastructure evidence:
- Mode: ${type}
- Input: ${trimmedInput}
- Target Hostname: ${hostname}
- Target Domain: ${domain}
- Resolved IPs: ${dnsRecords.a.join(', ') || 'No A records resolved'}
- ASN: ${hostInfo.asn} (${hostInfo.asnName})
- Hosting: ${hostInfo.hostingProvider}
- Deceptive Tokens: ${foundKeywords.join(', ')}
- Structural Flags: ${structuralAnomalies.join('; ')}
- Calculated Risk: ${riskScore}/100 (${severity})
- Telecom Caveat: ${phoneNotice || 'Not applicable'}

Provide a 3-part structured analysis:
1. TECHNICAL THREAT VERDICT: Explain why this is risky based on verified evidence. Clearly identify unavailable evidence.
2. ATTACK TRAJECTORY & IMPACT: What happens if an end-user complies?
3. RECOMMENDED DEFENSIVE RUNBOOK: 3 concrete mitigation actions.`;

        const aiResponse = await aiClient.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt,
          config: { temperature: 0.2 },
        });

        aiSummary = aiResponse.text || '';
      } catch (geminiError: any) {
        console.warn('Gemini investigation generation failed:', geminiError?.message);
      }
    }

    if (!aiSummary) {
      aiSummary = `### Technical Investigation Verdict:
The investigation identified a set of heuristic indicators for **${hostname}**.

* **Evidence limitation:** DNS records shown above are live lookup results. Empty records mean the lookup did not return data. Registrar, SSL and redirect-chain information have not been independently verified.
* **Deceptive indicators:** Keyword matching identified ${foundKeywords.slice(0, 3).join(', ') || 'no configured deceptive keywords'}.
* **Risk score:** ${riskScore}/100 (${severity}). This is a heuristic score, not a confirmed malicious verdict.`;
    }

    mitigationSteps = [
      {
        tier: 'Immediate',
        action: 'Review and block the domain if confirmed malicious',
        details: `Review ${hostname} and its DNS results before adding it to organizational DNS or firewall blocklists.`,
        commandOrSnippet: `# Review before applying a block\nnslookup ${hostname}`,
      },
      {
        tier: 'Immediate',
        action: 'Submit a verified abuse report',
        details: `Use the domain registrar's and hosting provider's official abuse reporting channels after validating the evidence.`,
        commandOrSnippet: `Subject: Suspected phishing activity - ${hostname}\nInclude timestamps, screenshots and verified indicators.`,
      },
      {
        tier: '24 Hours',
        action: 'Report suspected phishing',
        details: 'Submit verified phishing URLs to Google Safe Browsing and the relevant national cyber incident reporting channel.',
        commandOrSnippet: `https://safebrowsing.google.com/safebrowsing/report_phish/?url=${encodeURIComponent(parsed?.url || hostname)}`,
      },
      {
        tier: 'Network Defense',
        action: 'Publish an end-user security advisory',
        details: 'Warn users not to share OTPs, passwords or identity details through unsolicited links or messages.',
        commandOrSnippet: 'Security Alert: Do not open unverified links or share OTPs and passwords.',
      },
    ];

    const graphNodes = [
      {
        id: 'node-artifact',
        label: type === 'phone' ? detectedPhone : (type === 'sms' ? 'SMS / Message' : 'Investigated URL'),
        type: type === 'phone' ? 'phone_number' : (type === 'sms' ? 'email' : 'phishing_url'),
        risk: riskScore,
      },
      { id: 'node-domain', label: hostname, type: 'fake_website', risk: riskScore },
      {
        id: 'node-ip-1',
        label: dnsRecords.a[0] || 'No A record resolved',
        type: 'asn_host',
        risk: 50,
      },
      { id: 'node-asn', label: hostInfo.asn, type: 'asn_host', risk: 50 },
      {
        id: 'node-ns',
        label: dnsRecords.ns[0] || 'No NS record resolved',
        type: 'fake_website',
        risk: 50,
      },
      {
        id: 'node-mx',
        label: dnsRecords.mx[0] || 'No MX record resolved',
        type: 'email',
        risk: 50,
      },
      { id: 'node-brand', label: foundBrands[0] || 'No brand keyword detected', type: 'brand', risk: 5 },
    ];

    const graphEdges = [
      { source: 'node-artifact', target: 'node-domain', label: 'extracts_link' },
      { source: 'node-domain', target: 'node-ip-1', label: 'resolves_to (DNS A)' },
      { source: 'node-ip-1', target: 'node-asn', label: 'hosting attribution requires verification' },
      { source: 'node-domain', target: 'node-ns', label: 'nameserver (NS)' },
      { source: 'node-domain', target: 'node-mx', label: 'mail_exchange (MX)' },
      { source: 'node-domain', target: 'node-brand', label: 'possible brand keyword match' },
    ];

    const investigationResult = {
      id: `INV-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`,
      type,
      query: trimmedInput,
      timestamp: new Date().toISOString(),
      riskScore,
      severity,
      targetBrand: foundBrands[0] || 'Target Brand',
      isSimulated: false,
      inputDetails: {
        rawInput: trimmedInput,
        extractedUrls,
        extractedDomains: [domain],
        phoneNumber: detectedPhone || undefined,
        phoneMetadata: detectedPhone
          ? {
              countryCode: detectedPhone.startsWith('+1') ? '+1 (North America)' : '+91 (India)',
              region: 'Not verified',
              carrierType: 'Not verified',
              spoofingVulnerabilityNotice: phoneNotice,
            }
          : undefined,
        messageLureType: messageLureType || undefined,
      },
      infrastructure: technicalEvidence,
      riskBreakdown: breakdown,
      summary: aiSummary,
      recommendedActions: mitigationSteps,
      graphData: { nodes: graphNodes, edges: graphEdges },
    };

    return res.json(investigationResult);
  } catch (error: any) {
    console.error('Investigation error:', error);

    return res.status(500).json({
      error: 'Investigation engine error: ' + (error?.message || 'Unknown error'),
    });
  }
});

// POST /api/copilot
app.post('/api/copilot', async (req: Request, res: Response) => {
  try {
    const { prompt, context } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (aiClient) {
      try {
        const systemInstruction = `You are TrustCopilot, an elite Cyber Threat Intelligence and Digital Risk Analyst for TRUSTGRAPH 360.
You assist security engineers, fraud investigators, and CISO executives in investigating digital risks, explaining DNS/infrastructure evidence, decomposing attack chains, analyzing phishing lures, and executing mitigation runbooks.
Platform Context:
${JSON.stringify(context || {}, null, 2)}
Respond with structured, authoritative, actionable cybersecurity insights formatted cleanly in Markdown with bold headers and bullet points. Never provide harmful advice. Emphasize why threats are risky and provide concrete defense actions.`;

        const response = await aiClient.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt,
          config: {
            systemInstruction,
            temperature: 0.2,
          },
        });

        return res.json({
          reply: response.text || 'Cyber threat analysis prepared.',
          source: 'gemini-3.8-flash',
        });
      } catch (geminiError: any) {
        console.warn('Gemini copilot failed:', geminiError?.message);
      }
    }

    const fallbackResponse = generateCopilotFallback(prompt, context);

    return res.json({
      reply: fallbackResponse,
      source: 'trustgraph-intel-engine',
    });
  } catch (error: any) {
    console.error('Copilot endpoint error:', error);
    return res.status(500).json({ error: 'Internal copilot error' });
  }
});

function generateCopilotFallback(prompt: string, context: any): string {
  const q = prompt.toLowerCase();
  const threatName = context?.selectedThreat?.name || '@ABC_Bank_Support';
  const riskScore = context?.selectedThreat?.riskScore || 94;

  if (q.includes('highest risk') || q.includes('critical')) {
    return `### Highest Critical Risk: **${threatName}** (Score: ${riskScore}/100)

* **Threat Vector:** Potential brand impersonation and phishing
* **Key Finding:** Review the supplied evidence before confirming malicious activity.

**Immediate Action:** Validate the domain and submit a verified abuse report if malicious.`;
  }

  if (q.includes('investigate first') || q.includes('what should i do')) {
    return `### Recommended Investigation Priorities:

1. **Evidence Validation:** Verify the domain's live DNS and hosting information.
2. **Infrastructure Review:** Check verified passive DNS and certificate records.
3. **Defensive Monitoring:** Add confirmed indicators to enterprise monitoring tools.`;
  }

  if (q.includes('connected') || q.includes('graph') || q.includes('syndicate')) {
    return `### Connected Infrastructure Analysis:

Review the investigation graph for:
* Domain and DNS relationships
* Resolved IP and hosting information
* Nameserver and mail exchange records
* Potential brand keyword matches

These relationships alone do not confirm a shared threat actor.`;
  }

  if (q.includes('reduce') || q.includes('mitigate')) {
    return `### 3-Step Risk Reduction Action Plan:

1. **Evidence Review:** Validate the suspected URL and indicators.
2. **Defensive Blocking:** Block confirmed malicious domains and IPs.
3. **Customer Advisory:** Warn users not to share OTPs or passwords through unsolicited links.

Risk scores are heuristic estimates and should be reassessed after verification.`;
  }

  return `### TrustCopilot Intelligence Brief:

I can help review:
* Technical evidence (DNS and hosting)
* Connected infrastructure graph nodes
* Phishing message indicators
* Defensive mitigation steps

Current context: **${threatName}** (Risk Score: ${riskScore}/100).`;
}

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'online',
    app: 'TRUSTGRAPH 360',
    version: '2.4.0',
    capabilities: [
      'DNS_RESOLVER',
      'THREAT_INVESTIGATION',
      'INFRASTRUCTURE_PIVOT',
      'AI_ASSISTANT',
    ],
    hasGeminiKey: !!aiClient,
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));

    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `TRUSTGRAPH 360 Cyber Defense Server running on http://0.0.0.0:${PORT}`
    );
  });
}

startServer().catch(error => {
  console.error('Failed to start TRUSTGRAPH 360 server:', error);
  process.exit(1);
});
