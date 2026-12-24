// Every current AWS certification. Codes and names come from
// https://aws.amazon.com/certification/exams/ (checked 2026-11-09).
// A cert is "available" once it has domains and is not a draft; the rest show as Coming soon.
export type Level = 'foundational' | 'associate' | 'professional' | 'specialty' | 'business';

export interface Domain {
  id: string;
  name: string;
  weight: number;
}
export interface Cert {
  id: string;
  code: string;
  name: string;
  level: Level;
  page: string;
  guideUrl?: string;
  domains: Domain[];
  note?: string;
  // Beta exams don't count toward holding every AWS Certification at once.
  beta?: boolean;
  // A cert in progress: hidden from the published site until its release review passes (docs/certifications.md).
  // Dev builds and DRAFT_CERTS=1 (the CI build) show it, so every check runs on it from the first pull request.
  draft?: boolean;
}

const awsCert = (slug: string) => `https://aws.amazon.com/certification/${slug}/`;

export const levels: { id: Level; name: string }[] = [
  { id: 'foundational', name: 'Foundational' },
  { id: 'associate', name: 'Associate' },
  { id: 'professional', name: 'Professional' },
  { id: 'specialty', name: 'Specialty' },
  { id: 'business', name: 'Business' },
];

export const certs: Cert[] = [
  {
    id: 'clf-c02',
    code: 'CLF-C02',
    name: 'Cloud Practitioner',
    level: 'foundational',
    page: awsCert('certified-cloud-practitioner'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html',
    domains: [
      { id: 'd1', name: 'Cloud Concepts', weight: 24 },
      { id: 'd2', name: 'Security and Compliance', weight: 30 },
      { id: 'd3', name: 'Cloud Technology and Services', weight: 34 },
      { id: 'd4', name: 'Billing, Pricing, and Support', weight: 12 },
    ],
  },
  {
    id: 'aif-c01',
    code: 'AIF-C01',
    name: 'AI Practitioner',
    level: 'foundational',
    page: awsCert('certified-ai-practitioner'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html',
    domains: [
      { id: 'd1', name: 'Fundamentals of AI and ML', weight: 20 },
      { id: 'd2', name: 'Fundamentals of GenAI', weight: 24 },
      { id: 'd3', name: 'Applications of Foundation Models', weight: 28 },
      { id: 'd4', name: 'Guidelines for Responsible AI', weight: 14 },
      { id: 'd5', name: 'Security, Compliance, and Governance for AI Solutions', weight: 14 },
    ],
  },
  {
    id: 'saa-c03',
    code: 'SAA-C03',
    name: 'Solutions Architect - Associate',
    level: 'associate',
    page: awsCert('certified-solutions-architect-associate'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html',
    domains: [
      { id: 'd1', name: 'Design Secure Architectures', weight: 30 },
      { id: 'd2', name: 'Design Resilient Architectures', weight: 26 },
      { id: 'd3', name: 'Design High-Performing Architectures', weight: 24 },
      { id: 'd4', name: 'Design Cost-Optimized Architectures', weight: 20 },
    ],
  },
  {
    id: 'dva-c03',
    code: 'DVA-C03',
    name: 'Developer - Associate',
    level: 'associate',
    page: awsCert('certified-developer-associate'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html',
    domains: [
      { id: 'd1', name: 'Development with AWS Services', weight: 30 },
      { id: 'd2', name: 'Security', weight: 26 },
      { id: 'd3', name: 'Testing and Deployment', weight: 22 },
      { id: 'd4', name: 'Troubleshooting and Optimization', weight: 22 },
    ],
  },
  {
    id: 'soa-c03',
    code: 'SOA-C03',
    name: 'CloudOps Engineer - Associate',
    level: 'associate',
    page: awsCert('certified-cloudops-engineer-associate'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html',
    domains: [
      { id: 'd1', name: 'Monitoring, Logging, Analysis, Remediation, and Performance Optimization', weight: 22 },
      { id: 'd2', name: 'Reliability and Business Continuity', weight: 22 },
      { id: 'd3', name: 'Deployment, Provisioning, and Automation', weight: 22 },
      { id: 'd4', name: 'Security and Compliance', weight: 16 },
      { id: 'd5', name: 'Networking and Content Delivery', weight: 18 },
    ],
  },
  {
    id: 'dea-c01',
    code: 'DEA-C01',
    name: 'Data Engineer - Associate',
    level: 'associate',
    page: awsCert('certified-data-engineer-associate'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html',
    domains: [
      { id: 'd1', name: 'Data Ingestion and Transformation', weight: 34 },
      { id: 'd2', name: 'Data Store Management', weight: 26 },
      { id: 'd3', name: 'Data Operations and Support', weight: 22 },
      { id: 'd4', name: 'Data Security and Governance', weight: 18 },
    ],
  },
  {
    id: 'mla-c02',
    code: 'MLA-C02',
    name: 'Machine Learning Engineer - Associate',
    level: 'associate',
    page: awsCert('certified-machine-learning-engineer-associate'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html',
    note: 'MLA-C01 is being replaced by MLA-C02',
    domains: [
      { id: 'd1', name: 'Data Preparation for ML and AI', weight: 28 },
      { id: 'd2', name: 'ML Model and Foundation Model (FM) Development', weight: 24 },
      { id: 'd3', name: 'Deployment and Orchestration of ML and AI Workflows', weight: 24 },
      { id: 'd4', name: 'Operating, Monitoring, and Securing ML and AI Solutions', weight: 24 },
    ],
  },
  {
    id: 'dop-c02',
    code: 'DOP-C02',
    name: 'DevOps Engineer - Professional',
    level: 'professional',
    page: awsCert('certified-devops-engineer-professional'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html',
    domains: [
      { id: 'd1', name: 'SDLC Automation', weight: 22 },
      { id: 'd2', name: 'Configuration Management and IaC', weight: 17 },
      { id: 'd3', name: 'Resilient Cloud Solutions', weight: 15 },
      { id: 'd4', name: 'Monitoring and Logging', weight: 15 },
      { id: 'd5', name: 'Incident and Event Response', weight: 14 },
      { id: 'd6', name: 'Security and Compliance', weight: 17 },
    ],
  },
  {
    id: 'sap-c03',
    code: 'SAP-C03',
    name: 'Solutions Architect - Professional',
    level: 'professional',
    page: awsCert('certified-solutions-architect-professional'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html',
    domains: [
      { id: 'd1', name: 'Architecture Design and Implementation Built for the Cloud', weight: 25 },
      { id: 'd2', name: 'Security, Compliance, and Governance', weight: 25 },
      { id: 'd3', name: 'Cost-Optimized Architecture Design', weight: 15 },
      { id: 'd4', name: 'Resilience, Migration, and Business Continuity', weight: 15 },
      { id: 'd5', name: 'Operational Excellence and Automation', weight: 20 },
    ],
  },
  {
    id: 'aip-c01',
    code: 'AIP-C01',
    name: 'Generative AI Developer - Professional',
    level: 'professional',
    page: awsCert('certified-generative-ai-developer-professional'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
    draft: true,
    domains: [
      { id: 'd1', name: 'Foundation Model Integration, Data Management, and Compliance', weight: 31 },
      { id: 'd2', name: 'Implementation and Integration', weight: 26 },
      { id: 'd3', name: 'AI Safety, Security, and Governance', weight: 20 },
      { id: 'd4', name: 'Operational Efficiency and Optimization for GenAI Applications', weight: 12 },
      { id: 'd5', name: 'Testing, Validation, and Troubleshooting', weight: 11 },
    ],
  },
  {
    id: 'scs-c03',
    code: 'SCS-C03',
    name: 'Security - Specialty',
    level: 'specialty',
    page: awsCert('certified-security-specialty'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html',
    domains: [
      { id: 'd1', name: 'Detection', weight: 16 },
      { id: 'd2', name: 'Incident Response', weight: 14 },
      { id: 'd3', name: 'Infrastructure Security', weight: 18 },
      { id: 'd4', name: 'Identity and Access Management', weight: 20 },
      { id: 'd5', name: 'Data Protection', weight: 18 },
      { id: 'd6', name: 'Security Foundations and Governance', weight: 14 },
    ],
  },
  { id: 'ans-c01', code: 'ANS-C01', name: 'Advanced Networking - Specialty', level: 'specialty', page: awsCert('certified-advanced-networking-specialty'), domains: [], note: 'Retires December 31, 2026' },
  {
    id: 'aib-c01',
    code: 'AIB-C01',
    name: 'AI Business Strategist',
    level: 'business',
    page: awsCert('certified-ai-business-strategist'),
    guideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html',
    note: 'Beta exam',
    beta: true,
    domains: [
      { id: 'd1', name: 'AI Fundamentals and Literacy', weight: 24 },
      { id: 'd2', name: 'AI Strategy and Business Value Creation', weight: 28 },
      { id: 'd3', name: 'AI Governance and Responsible AI Leadership', weight: 24 },
      { id: 'd4', name: 'Business Readiness, Leadership, and AI Transformation', weight: 24 },
    ],
  },
];

const showDraftCerts = import.meta.env?.DEV || (typeof process !== 'undefined' && process.env.DRAFT_CERTS === '1');
export const isAvailable = (c: Cert) => c.domains.length > 0 && (!c.draft || !!showDraftCerts);
export const availableCerts = () => certs.filter(isAvailable);
// AWS gives its Golden Jacket to people who hold every active AWS Certification at the same time.
export const goldenJacketCerts = () => certs.filter((c) => !c.beta);
// Name of the cert's badge on Credly, for example "AWS Certified DevOps Engineer - Professional".
export const credlyBadgeName = (c: Cert) => `AWS Certified ${c.name}`;

// The Golden Jacket trail: every published topic at every level, for readers working toward every exam.
// It is no exam, so it stays out of `certs`; lib/content.ts builds its units and domains from the content.
export const GOLDEN_TRAIL: Cert = {
  id: 'golden-jacket',
  code: 'Golden Jacket',
  name: 'All topics, all levels',
  level: 'professional',
  page: 'https://aws.amazon.com/certification/',
  domains: [],
};
export const isTrail = (c: Cert | string) => (typeof c === 'string' ? c : c.id) === GOLDEN_TRAIL.id;
// Everything that gets cert pages: the available certs, then the trail.
export const studyTracks = () => [...availableCerts(), GOLDEN_TRAIL];

export function getCert(id: string): Cert {
  if (isTrail(id)) return GOLDEN_TRAIL;
  const cert = certs.find((c) => c.id === id);
  if (!cert) throw new Error(`unknown cert "${id}": add it to src/lib/certs.ts`);
  return cert;
}

export function domainName(cert: Cert, domainId: string): string {
  return cert.domains.find((d) => d.id === domainId)?.name ?? domainId;
}
