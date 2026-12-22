---
title: Choosing AWS guidance for AI adoption
level: foundational
order: 15
facts:
  - id: caf-ai
    text: AWS CAF for AI extends the AWS Cloud Adoption Framework with recommendations specific to adopting machine learning, AI and generative AI.
    source: https://aws.amazon.com/what-is/cloud-adoption-framework/
  - id: six-perspectives
    text: The six AWS CAF perspectives (business, people, governance, platform, security and operations) can be used to view the capabilities needed for AI adoption.
    source: https://aws.amazon.com/blogs/publicsector/working-backwards-from-generative-ai-business-value-in-the-public-sector/
  - id: governance
    text: For AI, the AWS CAF Governance perspective helps coordinate AI initiatives, increase their benefit and reduce the risks of the change.
    source: https://aws.amazon.com/blogs/publicsector/working-backwards-from-generative-ai-business-value-in-the-public-sector/
  - id: maturity
    text: The AWS generative AI maturity model helps an organization assess its maturity level and find the focus areas for that level.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/introduction.html
  - id: genai-lens
    text: The Generative AI Lens is a framework for evaluating a generative AI workload against best practices; it can be imported into the AWS Well-Architected Tool.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html
  - id: prescriptive
    text: AWS Prescriptive Guidance is a library from AWS technology experts, with guides for planning and implementation and patterns for common migration, optimization and modernization scenarios.
    source: https://aws.amazon.com/prescriptive-guidance/
cards:
  - id: cloud-adoption-046
    q: A company wants to know whether its people, governance and platform are ready to adopt AI. Which AWS framework fits?
    a: AWS CAF for AI. It looks at the capabilities of the whole organization through six perspectives.
    facts: [caf-ai, six-perspectives]
  - id: cloud-adoption-048
    q: Which AWS CAF perspective coordinates AI initiatives and reduces the risks that come with them?
    a: Governance.
    facts: [governance]
  - id: cloud-adoption-049
    q: Leaders ask at which stage of generative AI adoption their organization stands. Which AWS resource answers this?
    a: The generative AI maturity model. It assesses the level and shows which areas to focus on next.
    facts: [maturity]
  - id: cloud-adoption-050
    q: Does reading AWS Prescriptive Guidance give a company a rating of its AI readiness?
    a: No. It is a library of guides and patterns that explain how to do something. Assess readiness with AWS CAF for AI or the maturity model.
    trap: true
    facts: [prescriptive, caf-ai, maturity]
---
AWS publishes several kinds of guidance for AI adoption, and each one answers a different question. The first thing to settle is what you want to assess: the whole organization, its stage of adoption, or one workload. A workload is one application with the resources it uses.

### How it works

| Question | AWS guidance | What it looks at |
|---|---|---|
| Is the organization able to adopt AI? | AWS Cloud Adoption Framework (AWS CAF) for AI | Capabilities in six perspectives |
| At which stage are we, and what comes next? | Generative AI maturity model | Level and focus areas |
| Is this generative AI application well designed? | Generative AI Lens in the AWS Well-Architected Tool | One workload |
| How do others solve this task? | AWS Prescriptive Guidance | Guides and patterns |

The six perspectives are business, people, governance, platform, security and operations. The Governance perspective is where AI initiatives are coordinated and their risks are managed.

### Exam cues

- If the question says organization-wide readiness across people, governance and technology, think AWS CAF for AI, because it covers the organization.
- If the question says review one AI application, think a Well-Architected lens, because it evaluates a workload.
- If the question says stage of adoption, think the maturity model, because it describes levels and next steps.
- If the question says proven instructions or patterns, think AWS Prescriptive Guidance, because it explains how and does not score you.

### Remember

- AWS CAF: the organization. Lens: one workload.
- The maturity model gives the level. Prescriptive Guidance gives the method.
- AI risk and coordination sit in the Governance perspective.

> **Trap:** The names all sound like assessments. AWS Prescriptive Guidance is expert content to read and apply, not a diagnosis of your organization.
