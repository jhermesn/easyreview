---
title: Proof of concept and the Generative AI Lens
level: professional
order: 20
facts:
  - id: poc-validates
    text: AWS guidance says a generative AI proof of concept should validate business value, data readiness, technical feasibility and risk mitigation.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html
  - id: exit-criteria
    text: AWS advises setting clear thresholds for quality, latency and cost in a proof of concept, and pivoting or ending it if results miss them.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html
  - id: ground-truth
    text: A proof of concept needs a test dataset with reference answers validated by subject matter experts, covering the target business scenarios.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html
  - id: poc-data
    text: A proof of concept should use synthetic or anonymized data by default, and real sensitive data needs approval from security and legal teams before it is ingested.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html
  - id: go-no-go
    text: The proof of concept ends with a formal decision to proceed, pivot or halt, weighing business value, technical viability, return on investment and strategy.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-advancing.html
  - id: prod-gates
    text: In production, each change to code, prompts or model configuration should run the versioned evaluation suite and security tests, and a human approves the final promotion.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: lens-pillars
    text: The Generative AI Lens applies the six Well-Architected pillars across scoping, model selection, customization, development and integration, deployment and continuous improvement.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lifecycle.html
  - id: lens-import
    text: To review a workload with the Generative AI Lens, you download it from the AWS custom lens repository on GitHub and import it into the AWS Well-Architected Tool.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html
  - id: custom-lens
    text: A custom lens in the Well-Architected Tool has your own pillars, questions, best practices and improvement plan, and can be shared with other accounts.
    source: https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses-custom.html
  - id: milestones
    text: A Well-Architected Tool milestone records the state of a workload at one point in time, so later reviews can measure progress.
    source: https://docs.aws.amazon.com/wellarchitected/latest/userguide/milestones.html
  - id: constructs
    text: CDK constructs are reusable components that represent one or more CloudFormation resources and their configuration, and you can create and distribute your own.
    source: https://docs.aws.amazon.com/cdk/v2/guide/constructs.html
  - id: catalog
    text: Service Catalog lets users deploy only approved products under set constraints, and a product can have new versions.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html
  - id: workload
    text: "In the Well-Architected Tool, a workload is the resources and code that together deliver business value; it can be part of one account or span several accounts."
    source: https://docs.aws.amazon.com/wellarchitected/latest/userguide/workloads.html
  - id: app-builder
    text: "Generative AI Application Builder on AWS is a deployable solution for trying models, prompts and agents from a dashboard; AWS retires it on February 28, 2027, existing deployments continue to run, and AWS points to built-in Amazon Bedrock and AgentCore features."
    source: https://aws.amazon.com/solutions/implementations/generative-ai-application-builder-on-aws/
cards:
  - id: genai-architecture-011
    q: A team starts an Amazon Bedrock proof of concept and plans to decide what counts as success after seeing the demo. What should it do instead?
    a: "Set **thresholds for quality, latency and cost** before building.\nIf results miss them, pivot or stop."
    facts: [exit-criteria]
  - id: genai-architecture-012
    q: A few good answers in the Amazon Bedrock playground convince a team that the model is ready. Is that enough evidence?
    a: "**No**. Test on a dataset with expert-validated reference answers.\nIt must cover the real business scenarios."
    facts: [ground-truth]
    trap: true
  - id: genai-architecture-013
    q: Developers want to load real customer records into an Amazon Bedrock proof of concept. What is required first?
    a: "Prefer **synthetic or anonymized** data.\nReal sensitive data needs security and legal approval before ingestion."
    facts: [poc-data]
  - id: genai-architecture-014
    q: A prompt change for a production Amazon Bedrock application contains no code. Should it skip the release pipeline?
    a: "**No**. Prompts and model settings pass the same **evaluation and security gates**, with human approval."
    facts: [prod-gates]
    trap: true
  - id: genai-architecture-015
    q: A company wants its own internal rules checked in the same review as AWS best practices for its Amazon Bedrock workloads. What fits?
    a: "A **custom lens** in the Well-Architected Tool.\nIt holds your questions and improvement plan and can be shared."
    facts: [custom-lens]
  - id: genai-architecture-016
    q: A team wants to show that risks in its Amazon Bedrock workload fell between two Well-Architected reviews. What should it save after each?
    a: "A **milestone**, which records the workload's state at that time."
    facts: [milestones]
  - id: genai-architecture-017
    q: A team looks for the Generative AI Lens in the AWS Well-Architected Tool to review its Amazon Bedrock application. How does it get the lens there?
    a: "**Download it** from the AWS custom lens GitHub repository and **import** it."
    facts: [lens-import]
  - id: genai-architecture-018
    q: A platform team wants developers to launch approved Amazon Bedrock guardrail and gateway setups themselves, with fixed settings and controlled versions. What fits?
    a: "**Service Catalog** products, built from templates or CDK constructs.\nTeams launch them under constraints. The platform team releases versions."
    facts: [catalog, constructs]
  - id: genai-architecture-064
    q: "One Amazon Bedrock application runs in three AWS accounts. How many workloads should the team define for it in the AWS Well-Architected Tool?"
    a: "**One**. A workload follows the business value it delivers, not the account or the service.\nIt may span several accounts."
    trap: true
    facts: [workload]
  - id: genai-architecture-065
    q: "A team wants to start a new long-term platform on Generative AI Application Builder on AWS. What should it know?"
    a: "The solution is **retired on February 28, 2027**.\nBuild on Amazon Bedrock and AgentCore features. Existing deployments keep running."
    facts: [app-builder]
---
A proof of concept is a short experiment that answers whether an idea is worth building. It tests value and feasibility before money goes into a production system.

### How it works

1. State one use case, one measure of business value and the limits for quality, latency and cost.
2. Test on real examples with hard cases, reviewed by people who know the subject.
3. Decide to proceed, pivot or halt.
4. On the way to production, add versioned prompts, identity, guardrails, logs and an evaluation gate in the pipeline.
5. Review the workload with the Generative AI Lens and save a milestone.

| Need | Tool |
| --- | --- |
| Review a workload against generative AI practices | Generative AI Lens in the Well-Architected Tool |
| Check company rules in a review | Custom lens |
| Reuse infrastructure in code | CDK constructs |
| Let teams launch approved setups | Service Catalog products |

### Exam cues

- If the question says prove feasibility with little investment, think proof of concept with stop criteria.
- If it says the demo looks good, think evaluation on a test set, because a few examples prove little.
- If it says structured architecture review, think the Generative AI Lens.
- If it says teams deploy the same approved components, think Service Catalog, because a lens reviews and does not deploy.

A good standard component exposes a few parameters to teams and keeps guardrail settings and tags fixed.

### Remember

- A proof of concept checks value, data, feasibility and risk.
- Outcome: proceed, pivot or halt.
- The lens is imported into the tool.
- One application with one purpose is one workload, even across accounts.
- Generative AI Application Builder on AWS: retired on February 28, 2027.

> **Trap:** A Well-Architected review records risks and a plan. It does not test model quality or block a release.
