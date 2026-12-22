---
title: Infrastructure readiness
level: foundational
order: 40
facts:
  - id: capacity
    text: The AI platform adoption pillar calls for infrastructure that can grow with generative AI
      needs.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/overview-aspects.html
  - id: integration
    text: Agentic AI services should connect to core enterprise systems to deliver business outcomes.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-operationalizing-agentic-ai/foundation.html
  - id: managed
    text: Amazon Bedrock provides model access without requiring the customer to manage the underlying
      infrastructure.
    source: https://aws.amazon.com/documentation-overview/bedrock/
  - id: security
    text: Enterprise AI adoption needs layered security that includes access management, network
      protection and data protection.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/best-practices.html
  - id: monitor
    text: AI platform monitoring should track technical performance and business measures.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/best-practices.html
  - id: incident
    text: Enterprise AI security planning includes incident response procedures specific to AI
      applications.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/best-practices.html
  - id: budget
    text: Budget monitoring and reviewing resource use help control costs across AI use cases.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/best-practices.html
  - id: beyond-cloud
    text: Moving AI toward production adds needs beyond a cloud foundation, such as pipelines that manage prompts, models and evaluations, and monitoring made for AI.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-2.html
  - id: separate-environments
    text: An ML foundation separates the environments used for experiments, testing and production.
    source: https://aws.amazon.com/blogs/machine-learning/mlops-foundation-roadmap-for-enterprises-with-amazon-sagemaker/
cards:
  - id: ai-adoption-019
    q: A small product team needs a generative AI capability but has little capacity to operate model
      infrastructure. Which foundation best fits?
    a: A managed service such as Amazon Bedrock. It removes the need to manage the underlying model
      infrastructure.
    facts:
      - managed
  - id: ai-adoption-020
    q: A company has ample computing capacity, but its AI assistant cannot reach the business systems
      needed for its task. Which readiness gap matters?
    a: Integration with core systems. Capacity alone cannot connect the assistant to the workflow it
      must support.
    facts:
      - integration
    trap: true
  - id: ai-adoption-021
    q: An AI service works for a small group, but demand is expected to grow across departments. What
      platform requirement should leaders confirm?
    a: Capacity that can grow with demand. The foundation must support expanding AI use.
    facts:
      - capacity
  - id: ai-adoption-022
    q: A team selects a managed AI service and proposes dropping its application security review. Is
      that justified?
    a: No. Enterprise AI still needs access, network and data protection controls.
    facts:
      - managed
      - security
    trap: true
  - id: ai-adoption-023
    q: An AI service has performance dashboards but no process for responding when something goes wrong.
      What is missing from the foundation?
    a: An AI incident response process. Monitoring needs a defined response when problems occur.
    facts:
      - monitor
      - incident
  - id: ai-adoption-024
    q: What financial visibility should a business require from its AI platform?
    a: Budget monitoring and resource-use reviews across use cases. These support ongoing cost control.
    facts:
      - budget
  - id: ai-adoption-081
    q: A company has moved all its applications to the cloud and says its platform is therefore ready for AI. Is that enough?
    a: No. AI also needs pipelines for models, prompts and evaluations, and monitoring of how the AI behaves. A cloud migration does not create them.
    trap: true
    facts: [beyond-cloud]
  - id: ai-adoption-082
    q: Data scientists test new models in the same environment that serves customers. Which platform change should come first?
    a: Separate the experiment environment from production, so tests cannot disturb the live service.
    facts: [separate-environments]
---
Infrastructure readiness asks whether the technical foundation can support the intended AI service. Compute means the processing capacity used to run AI. Integration connects AI to existing systems. A managed service shifts operation of the underlying infrastructure to the provider.

### How it works

1. Confirm that capacity can grow with expected use. Consider a managed service when staff cannot operate the underlying infrastructure.
2. Check connections to the systems and data needed for the business task.
3. Establish access, network and data protection controls.
4. Require performance monitoring, incident response and visibility into spending.

| Foundation | Business question |
|---|---|
| Capacity | Can the service handle growing use? |
| Integration | Can it work with the systems needed for the task? |
| Security | Is access controlled and information protected? |
| Monitoring and response | Can teams detect problems and act? |
| Cost visibility | Can owners track budgets and resource use? |
| AI delivery | Are experiments kept apart from production, with pipelines for models and evaluations? |

### Exam cues

- If the question says a small team cannot operate model infrastructure, think a managed service, because it reduces that operating burden.
- If the question says a demonstration works but cannot connect to business systems, think integration readiness, because isolated output cannot complete the intended workflow.
- If the question says a finished cloud migration, think of what AI still needs, because pipelines, separate environments and AI monitoring come on top.
- If the question says dashboards without a response process, think incident planning, because detection must lead to action.

### Remember

- Technical readiness includes integration and operations.
- Amazon Bedrock removes underlying infrastructure management.
- Cloud ready is not the same as AI ready.
- Security and cost control remain part of enterprise AI adoption.

> **Trap:** Large computing capacity does not establish readiness when business connections or security controls are missing.
