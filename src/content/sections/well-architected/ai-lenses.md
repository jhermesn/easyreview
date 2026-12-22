---
title: Well-Architected lenses for AI
level: foundational
order: 25
facts:
  - id: tool
    text: The AWS Well-Architected Tool provides a consistent process for measuring an architecture against AWS best practices from the Well-Architected Framework.
    source: https://docs.aws.amazon.com/wellarchitected/latest/userguide/tool.html#tool
  - id: responsible-ai-lens
    text: The Responsible AI Lens is a set of questions and best practices for designing and operating an AI solution, organized in eight focus areas that follow the machine learning lifecycle.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html
  - id: generative-ai-lens
    text: The Generative AI Lens applies the Well-Architected pillars to generative AI workloads, from scoping and model selection to deployment and improvement.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html
  - id: lens-advisory
    text: The Responsible AI Lens is advisory, and AWS says it must not serve as a compliance checklist.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html
cards:
  - id: well-architected-030
    q: Which AWS Well-Architected lens helps a team review fairness, explainability, privacy and control while designing an AI system?
    a: The Responsible AI Lens. Its questions follow the AI lifecycle, so it is useful from design through operation.
    facts: [responsible-ai-lens]
  - id: well-architected-031
    q: A company wants a structured review of a generative AI workload's security, reliability and operations before production. Which AWS resource fits?
    a: The AWS Well-Architected Generative AI Lens. It applies the Well-Architected pillars to generative AI.
    facts: [generative-ai-lens]
  - id: well-architected-032
    q: A team completes a review with the Responsible AI Lens. Is its AI system now monitored and compliant?
    a: No. The lens gives questions and best practices. The team still has to build the controls and monitoring, and legal obligations need their own review.
    trap: true
    facts: [lens-advisory, responsible-ai-lens]
---
A lens adapts the AWS Well-Architected Framework to one kind of workload. Two lenses guide AI projects: one asks whether the system is responsible, the other whether a generative AI workload is well built.

### How it works

1. Choose the lens that matches the concern.
2. Answer its questions while the system is being designed, then again as it operates.
3. Turn the gaps into work: controls, monitoring and changes to the design.

| Lens | What it reviews |
|---|---|
| Responsible AI Lens | How an AI solution is designed and operated, in eight focus areas along the machine learning lifecycle |
| Generative AI Lens | A generative AI workload against the Well-Architected pillars, from scoping to improvement |

### Exam cues

- If the question says review an AI system for fairness and explainability, think the Responsible AI Lens, because it covers the responsible AI dimensions.
- If the question says review a generative AI workload across the pillars, think the Generative AI Lens, because it adapts them to generative AI.

### Remember

- Lenses give questions and best practices. The team builds the controls.
- The AWS Well-Architected Tool measures an architecture against the framework's best practices.

> **Trap:** A finished review is not proof of compliance. The Responsible AI Lens is advisory.
