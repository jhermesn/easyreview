---
title: Compliance when AI enters a regulated process
level: foundational
order: 55
facts:
  - id: existing-laws
    text: Laws that already govern a business activity still apply when generative AI performs part of it, and AI-specific laws are being added.
    source: https://aws.amazon.com/blogs/security/securing-generative-ai-data-compliance-and-privacy-considerations/
  - id: overlapping
    text: A generative AI application can fall under AI-specific rules, data protection laws, industry requirements and cross-border obligations at the same time.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-security.html
  - id: high-risk-rules
    text: The EU AI Act follows a risk-based approach that sets stricter requirements for high-risk uses such as healthcare and can prohibit some uses.
    source: https://docs.aws.amazon.com/whitepapers/latest/navigating-security-landscape-genai/regulatory-and-standards-evolution.html
  - id: legal-early
    text: AWS recommends involving legal counsel early in an AI project to say which regulatory records must be created and kept.
    source: https://aws.amazon.com/blogs/security/securing-generative-ai-data-compliance-and-privacy-considerations/
  - id: map-controls
    text: Compliance mapping links each governance requirement to the obligation it answers and the control that meets it.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-security.html
  - id: audit-trail
    text: A tamper-proof audit trail of prompts, responses and system actions supplies evidence for compliance reviews and incident response.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-security.html
  - id: human-route
    text: "For automated decisions that seriously affect people, an AWS post relays UK ICO guidance: explain the data processing and offer an easy route to human review or challenge."
    source: https://aws.amazon.com/blogs/security/securing-generative-ai-data-compliance-and-privacy-considerations/
  - id: watch-rules
    text: AI rules change quickly, so AWS advises monitoring them and being ready to change a project's scope.
    source: https://aws.amazon.com/blogs/security/securing-generative-ai-data-compliance-and-privacy-considerations/
cards:
  - id: ai-security-governance-047
    q: A company automates a regulated business decision with AI. Do the rules that governed the manual process still apply?
    a: Yes. The existing industry and privacy obligations stay with the process, and AI-specific rules can add to them.
    trap: true
    facts: [existing-laws, overlapping]
  - id: ai-security-governance-048
    q: An internal risk matrix gives an AI use case a low score, but regulation treats that use as high-risk. Which classification should drive its controls?
    a: "The regulatory one. Laws such as the EU AI Act set stricter requirements for high-risk uses, and an internal score does not remove them."
    trap: true
    facts: [high-risk-rules, overlapping]
  - id: ai-security-governance-049
    q: What is a practical order of work for making an AI system compliant with the rules on a regulated process?
    a: "Identify the rules, map a control to each one, then have the system record the evidence.\n- Legal counsel helps identify the rules and the records to keep\n- The mapping shows any obligation left without a control"
    facts: [legal-early, map-controls, audit-trail]
  - id: ai-security-governance-050
    q: A team plans to assemble compliance evidence for its AI system only when an auditor asks for it. What is the better plan?
    a: Record evidence while the system runs. Prompts, responses and actions that were never logged may be impossible to reconstruct later.
    facts: [audit-trail, legal-early]
  - id: ai-security-governance-051
    q: An AI system makes automated decisions that seriously affect customers. Which duties commonly come on top of the existing sector rules?
    a: Informing people about the processing and giving them a route to a human who can review a contested decision, with records of what happened.
    facts: [human-route, audit-trail]
  - id: ai-security-governance-052
    q: An AI product passed its legal review last year, and new AI legislation is now being introduced where it operates. What should its sponsor do?
    a: Review the obligations again and be ready to adjust the scope. A past review does not cover rules that arrive later.
    facts: [watch-rules, overlapping]
---
Obligations attach to the business process, whoever or whatever performs it. When AI takes over part of a regulated process, the old rules stay and new AI rules may join them. Compliance work turns that list of rules into controls and evidence.

### How it works

1. List the rules for the process: AI-specific, data protection, industry and cross-border.
2. Check whether regulation already places the use in a high-risk or prohibited category.
3. Map a control to every obligation, so gaps are visible before launch.
4. Design the system to record its evidence as it runs.
5. Give people affected by serious decisions a way to reach a human and contest the result.
6. Watch for new rules and review the mapping when they arrive.

| Layer of rules | Example |
|---|---|
| AI-specific | EU AI Act |
| Data protection | General Data Protection Regulation (GDPR) |
| Industry | Health Insurance Portability and Accountability Act (HIPAA) in healthcare |
| Cross-border | Data sovereignty requirements |

### Exam cues

- If the question says a regulated decision is being automated, think existing rules plus AI rules, because automation does not remove an obligation.
- If the question says how to prepare for an audit, think evidence recorded by design, because missing records are hard to recreate.
- If the question says regulation names the use as high-risk, think that category as the minimum, because an internal score cannot lower a legal requirement.

### Remember

- Identify the rules, map the controls, record the evidence.
- Several sets of rules can apply to one AI system.
- Legal counsel joins at the start of the project.

> **Trap:** Meeting an AI law does not replace the sector's own rules. Both apply.

> **Trap:** Evidence collected only at audit time may be incomplete. Decide what to record before launch.
