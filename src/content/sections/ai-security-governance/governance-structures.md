---
title: AI governance structures
level: foundational
order: 40
facts:
  - id: contributors
    text: AI stakeholder mapping should include business, engineering, legal, security and oversight functions across development and operation.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc02-bp02.html#implementation-considerations-3
  - id: committee
    text: A model governance committee defines evaluation standards, assesses requests and oversees risks with legal and compliance teams.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/best-practices.html#model-governance-committee.1151ce2a-2902-5e9c-9509-2427fadd63ee
  - id: authority
    text: Governance stakeholder mapping should record which functions can authorize deployment, set acceptable use rules and control funding.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc02-bp02.html#implementation-considerations-3
  - id: accountability
    text: AI risk ownership should cover business and control functions from use case selection through ongoing monitoring.
    source: https://aws.amazon.com/blogs/security/enabling-ai-adoption-at-scale-through-enterprise-risk-management-framework-part-2/
  - id: approval
    text: Organizational AI approval procedures specify the documentation and teams whose authorization a proposed use case needs.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc05-bp01.html#implementation-considerations-10
  - id: hybrid
    text: Hybrid governance combines enterprise policy oversight with local implementation and greater autonomy for applications with lower risk.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/governance-models.html
  - id: management-standard
    text: ISO/IEC 42001 sets the requirements for creating, running, maintaining and steadily improving an organization's AI management system.
    source: https://aws.amazon.com/compliance/iso-42001-faqs/
  - id: standards-awareness
    text: The AIB-C01 guide names ISO/IEC 23053 and ISO/IEC 42001 when describing awareness of international frameworks and shared AI terminology.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain1.html#ai-business-strategist-01-domain1-task1
  - id: certification-boundary
    text: Using AWS does not give a customer organization ISO/IEC 42001 certification automatically.
    source: https://aws.amazon.com/compliance/iso-42001-faqs/
  - id: centralized
    text: Centralized governance gives one enterprise-wide authority control of policies and approvals, but it can become a bottleneck as adoption grows.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/governance-models.html
  - id: federated
    text: Federated governance gives business units responsibility under shared standards, with a risk of inconsistent policy interpretation and weak enterprise-wide visibility.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/governance-models.html
  - id: certificate-meaning
    text: ISO/IEC 42001 certification means an independent third party has checked how an organization manages the risks and opportunities of its AI.
    source: https://aws.amazon.com/compliance/iso-42001-faqs/
  - id: security-reports
    text: The AWS SOC 2 report assesses AWS controls for security, availability, confidentiality and privacy.
    source: https://aws.amazon.com/compliance/soc-faqs/
cards:
  - id: ai-security-governance-022
    q: A business unit wants its engineers to approve an AI launch without consulting other functions. What governance arrangement fits better?
    a: Use a governance committee working with business, technical, legal and compliance functions. Launch decisions need risk and policy oversight as well as technical input.
    facts: [contributors, committee, approval]
  - id: ai-security-governance-023
    q: An AI project lists many committee members, but nobody knows who can authorize release. What should the sponsor clarify?
    a: Decision rights, meaning who may approve which decisions. Record the required sign-offs and responsible functions before proceeding.
    facts: [authority, approval]
  - id: ai-security-governance-024
    q: An AI steering committee approves a project, and its business sponsor assumes risk ownership ends at launch. What should change?
    a: Assign continuing ownership across business and control functions. Accountability must extend into monitoring after approval.
    trap: true
    facts: [accountability]
  - id: ai-security-governance-025
    q: Several business units need freedom to deliver low-risk AI applications under common enterprise rules. Which governance model fits?
    a: Hybrid governance. Central oversight sets common policies while business units implement within those boundaries.
    facts: [hybrid]
  - id: ai-security-governance-026
    q: A company uses AWS services covered by ISO/IEC 42001 certification. Can it describe its own AI management system as certified on that basis?
    a: No. AWS certification covers AWS's stated scope; the customer's organization needs its own certification.
    trap: true
    facts: [certification-boundary]
  - id: ai-security-governance-068
    q: One central team must approve every AI initiative, and requests now wait in a long queue. Which governance change keeps control while reducing the delay?
    a: Move to hybrid governance with approval depth based on risk. Low-risk work proceeds under shared rules, and the central team concentrates on high-risk cases.
    facts: [centralized, hybrid]
  - id: ai-security-governance-069
    q: Each business unit writes its own AI rules. What does the enterprise lose?
    a: Consistent rules and an overall view of AI risk. Shared standards with a central policy owner restore both while leaving local teams room to deliver.
    facts: [federated, hybrid]
  - id: ai-security-governance-070
    q: "Which evidence says more about how a vendor governs its AI: a SOC 2 report, a responsible AI web page or an ISO/IEC 42001 certificate?"
    a: The ISO/IEC 42001 certificate, within its stated scope. It is an independent check of AI management; SOC 2 addresses security and related controls, and a web page is only a statement by the vendor.
    trap: true
    facts: [certificate-meaning, security-reports, management-standard]
  - id: ai-security-governance-071
    q: A company needs to choose between ISO/IEC 23053 and ISO/IEC 42001 for a certifiable AI management system. Which one fits?
    a: "ISO/IEC 42001. It sets the requirements for an AI management system, and an independent third party can certify it.\nThe exam guide names ISO/IEC 23053 for awareness of frameworks and AI vocabulary."
    facts: [management-standard, certificate-meaning, standards-awareness]
---
AI governance assigns authority and responsibility for AI decisions. A committee brings the relevant functions together, while named owners remain accountable during delivery and operation.

### How it works

1. Bring business, technical, legal, security and oversight representatives into governance discussions.
2. Establish policy and decision rights: the rules for acceptable use and who may authorize each decision.
3. Record required evidence and approvals before a use case proceeds.
4. Assign ownership across business and control functions through production monitoring.
5. Use ISO/IEC 42001 to structure the AI management system, meaning the organization's processes for managing AI. Recognize ISO/IEC 23053 as another standard named by the exam guide for framework and vocabulary awareness.

| Governance model | Strength | Weakness |
|---|---|---|
| Centralized | Strong control and consistent policy | Can become a bottleneck |
| Federated | Fast and close to the business | Uneven rules, limited overall view |
| Hybrid | Central policy with local delivery | Needs clear division of responsibilities |

| Responsibility | What to make explicit |
|---|---|
| Policy and oversight | Who sets acceptable use and evaluation requirements |
| Approval | Which functions authorize the use case and release |
| Ownership | Which business and control functions remain accountable |
| Monitoring | Who follows risks during ongoing operation |

### Exam cues

- If the question says nobody can authorize launch, think decision rights, because membership alone does not define approval authority.
- If the question says local teams need autonomy under shared rules, think hybrid governance, because central policy can guide local delivery.
- If the question says every AI request waits for one central approval, think risk-based approval, because low-risk work does not need the same gate.
- If the question says compare vendors on AI governance, think an independent ISO/IEC 42001 certificate, because security reports answer a different question.
- If the question says the provider is certified, think scope of certification, because customers do not inherit organizational certification.

### Remember

- Approval and ongoing ownership both need explicit assignments.
- ISO/IEC 42001 addresses an AI management system and can be certified.
- The exam guide names both ISO/IEC 23053 and ISO/IEC 42001.

> **Trap:** A committee's approval does not end risk ownership. Responsibilities continue during operation.

> **Trap:** A provider's ISO/IEC 42001 certificate does not certify its customers.
