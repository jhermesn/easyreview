---
title: Data readiness and ownership
level: foundational
order: 30
facts:
  - id: early-check
    text: Envision maps required data sources and assesses accessibility and quality before
      experimentation.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/journey.html
  - id: strategy
    text: A data strategy coordinates AI adoption with infrastructure, governance, security and
      operations.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/journey.html
  - id: quality
    text: AI data governance should keep data accurate, complete and current.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
  - id: owners
    text: Every dataset needs an identified owner who controls who may use it.
    source: https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/best-practice-4.1---allow-data-owners-to-determine-which-people-or-systems-can-access-data-in-analytics-and-downstream-workloads..html
  - id: access
    text: Data owners should supply the access rules that analytics workloads then put into effect.
    source: https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/best-practice-4.1---allow-data-owners-to-determine-which-people-or-systems-can-access-data-in-analytics-and-downstream-workloads..html
  - id: permission
    text: AI retrieval should respect the information access rights of the individual user.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/journey.html
  - id: sharing
    text: At Scale, reusable data flows and shared governance support access across business teams.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/journey.html
  - id: silos
    text: Data silos make information difficult for other systems or groups to access and share.
    source: https://aws.amazon.com/what-is/data-silos/
  - id: dimensions
    text: Data quality dimensions include completeness, timeliness, accuracy and consistency; consistency measures differences between representations of the same object.
    source: https://docs.aws.amazon.com/whitepapers/latest/amazon-emr-migration-guide/testing-validation.html
  - id: fix-source
    text: A wrong value entered in a source system should go to the owner of that application and be corrected there.
    source: https://aws.amazon.com/blogs/industries/how-to-architect-data-quality-on-the-aws-cloud/
  - id: quality-effect
    text: The quality and integrity of the data are critical to how accurate and fair AI-supported decisions are.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
cards:
  - id: ai-adoption-013
    q: A company wants to pilot an AI assistant next week, but nobody knows whether the required records
      are accessible. What should it do first?
    a: Map and assess the required data. An experiment needs suitable, accessible information to test
      the intended use.
    facts:
      - early-check
    trap: true
  - id: ai-adoption-014
    q: An AI pilot finds stale and incomplete business records. Should the team first replace the AI
      model?
    a: Fix the source data quality. The information must be current and complete for the intended work.
    facts:
      - quality
    trap: true
  - id: ai-adoption-015
    q: Several departments hold useful data but nobody can approve its use in an AI initiative. What
      organizational change is needed?
    a: Assign named data governance roles and establish an approved access process. Ownership and
      permission decisions need clear responsibility.
    facts:
      - owners
      - access
  - id: ai-adoption-017
    q: What does a data strategy contribute to AI adoption beyond collecting more records?
    a: It coordinates data with infrastructure, governance, security and ongoing operations.
    facts:
      - strategy
  - id: ai-adoption-018
    q: A company has useful records in separate departmental systems. Which scaling approach supports
      shared AI use with controls?
    a: Reusable data flows and common governance. These make access repeatable across teams without
      abandoning rules.
    facts:
      - sharing
      - permission
      - silos
  - id: ai-adoption-078
    q: Two systems store different addresses for the same customer. Every field is filled in and recently updated. Which data quality dimension fails?
    a: Consistency. The records describe the same customer but do not agree. Completeness and timeliness are both met.
    trap: true
    facts: [dimensions]
  - id: ai-adoption-079
    q: An AI model gives confident but wrong results because many source records are wrong. Would a more complex model or more records of the same quality help?
    a: No. Correct the data at its source, then train again. The model learns whatever the records contain.
    trap: true
    facts: [fix-source, quality-effect]
  - id: ai-adoption-080
    q: A company can fund another separate AI demonstration or a governed set of shared data flows that several AI projects are waiting for. Which gives broader progress?
    a: The shared data flows. They remove the same blocker for several projects instead of for one.
    facts: [sharing, silos]
---
Data readiness means the information needed for an AI use is suitable and accessible under agreed rules. A data silo is information isolated within one team or system. A data strategy sets how information will support the business goal throughout adoption.

### How it works

1. Map the information required for the proposed use before the pilot. Check its accessibility and quality.
2. Identify a named data owner and other governance roles. A data steward helps manage data under the organization's policies.
3. Use an approved access process so teams know who can authorize use.
4. Share through reusable data flows as adoption expands. Preserve each user's access rights.

| Question | What readiness requires |
|---|---|
| Is the information usable? | Accurate, complete, consistent and current records |
| Can the team obtain it? | Known sources and an approved access process |
| Who decides about use? | Named governance roles |
| Can other teams use it safely? | Repeatable sharing with access controls |

### Exam cues

- If the question says required records have not been located, think data assessment before the pilot, because feasibility depends on those records.
- If the question says the same customer has different details in two systems, think consistency, because each record can be complete and current on its own.
- If the question says nobody can authorize use, think named ownership, because an access process needs accountable participants.
- If the question says an assistant crosses departmental boundaries, think shared access with permissions, because wider use must preserve user rights.

### Remember

- Assess data before experimentation.
- Data quality includes accuracy, completeness, consistency and freshness.
- Fix bad data at its source before changing the model.
- Sharing needs rules and named responsibilities.

> **Trap:** Buying a better model leaves stale or unavailable source information unresolved.

> **Trap:** Removing silos does not mean giving everyone access to everything.
