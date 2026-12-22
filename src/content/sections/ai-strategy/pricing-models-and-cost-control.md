---
title: AI pricing and cost control
level: foundational
order: 70
facts:
  - id: consumption
    text: Amazon Bedrock text model pricing can charge separately for input and output tokens.
    source: https://aws.amazon.com/bedrock/pricing/
  - id: instances
    text: Amazon SageMaker AI instance-based work is charged according to the selected computing capacity and how long it runs.
    source: https://aws.amazon.com/sagemaker/ai/pricing/
  - id: seats
    text: As of December 2026, AWS Quick organization plans combine per-user subscriptions with an account infrastructure fee and charges for use beyond included allowances.
    source: https://aws.amazon.com/quick/pricing/
  - id: smaller
    text: After demonstrating value with a capable model, teams should evaluate smaller models as a way to reduce cost.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/model.html#model-implementation-recs
  - id: cache
    text: Reusing eligible repeated prompt content through Amazon Bedrock prompt caching can reduce input processing costs.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: batch
    text: Amazon Bedrock offers lower batch processing prices than on-demand processing for selected models.
    source: https://aws.amazon.com/bedrock/pricing/
  - id: savings
    text: SageMaker AI Savings Plans, also called Machine Learning Savings Plans, discount eligible SageMaker instance usage in exchange for a committed hourly spend over a one-year or three-year term.
    source: https://aws.amazon.com/savingsplans/ml-pricing/
  - id: estimate
    text: AWS Pricing Calculator can combine SageMaker and other architecture costs into an estimate.
    source: https://aws.amazon.com/sagemaker/ai/pricing/
  - id: allocation
    text: Activated cost allocation tags let AWS Cost Explorer filter spending by business labels such as application, cost center or owner.
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html
  - id: budgets
    text: AWS Budgets can notify recipients when actual or forecast spending crosses a chosen threshold.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html#budgets-best-practices-alerts
  - id: savings-scope
    text: SageMaker AI Savings Plans apply to SageMaker AI usage, and the AWS list of services eligible for Savings Plans does not include Amazon Bedrock.
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-services.html
cards:
  - id: ai-strategy-037
    q: An AI assistant sends longer documents and produces longer answers without adding users. Can its Amazon Bedrock text model bill still grow?
    a: Yes. Input and output token consumption can rise even with the same user count.
    facts: [consumption]
  - id: ai-strategy-038
    q: A business keeps the same AWS Quick organization plan and user count but exceeds its included usage. Is the subscription alone its full cost?
    a: No. Organization pricing also includes an account fee and extra-use charges. Check the whole pricing model.
    trap: true
    facts: [seats]
  - id: ai-strategy-039
    q: A team wants a SageMaker AI Savings Plan for an AI experiment whose future SageMaker usage is unknown. What should finance question first?
    a: Whether it can sustain the spending commitment. The discount trades a lower rate for committed usage.
    trap: true
    facts: [savings]
  - id: ai-strategy-040
    q: Two AI teams share an AWS account, but finance cannot attribute resource costs to either initiative. What cost-control practice helps?
    a: Apply and activate cost allocation tags for the applications or owners. Cost Explorer can filter spending using those labels.
    facts: [allocation]
  - id: ai-strategy-041
    q: An AI sponsor needs an estimate before launch and notification if spending later exceeds expectations. Which AWS capabilities fit those two needs?
    a: AWS Pricing Calculator for the estimate and AWS Budgets for threshold alerts. Planning and ongoing notification serve different needs.
    facts: [estimate, budgets]
  - id: ai-strategy-042
    q: A large AI model proves business value, but its running cost makes expansion difficult. What model decision should the sponsor request?
    a: Evaluate smaller models on the use case. They may reduce cost while still meeting the business requirement.
    facts: [smaller]
  - id: ai-strategy-105
    q: A company pays for Amazon Bedrock by token and plans to buy a SageMaker AI Savings Plan to lower that bill. Will it work?
    a: "No. That plan applies to SageMaker AI usage.\nFor Bedrock, look at smaller models, prompt caching and batch processing."
    trap: true
    facts: [savings-scope, smaller, cache, batch]
---
AI cost control begins with the unit being charged. Consumption, computing capacity and user subscriptions have different spending drivers. Use the Bedrock pricing section for the detailed processing options.

### How it works

1. Estimate demand using AWS Pricing Calculator and the relevant service pricing model.
2. Identify the main spending driver for the proposed workload.
3. Evaluate cost reductions against business requirements. Consider smaller models, reuse of repeated instructions through prompt caching, and batch processing for work handled together.
4. Track spending by application or owner with activated cost allocation tags in AWS Cost Explorer.
5. Set AWS Budgets alerts and name who will respond when a threshold is crossed.

| Pricing model | AWS example | What grows the bill |
|---|---|---|
| Consumption | Amazon Bedrock text models | More input or output tokens |
| Instance | Amazon SageMaker AI computing capacity | Larger capacity or longer running time |
| Seat | AWS Quick organization plans | More licensed users, plus fees and extra usage |

An instance is allocated computing capacity. A seat is one licensed user. A prompt is the information and instructions given to a model. Savings Plans exchange a spending commitment for discounted eligible SageMaker instance use.

### Exam cues

- If the question says longer AI inputs with unchanged users, think consumption growth, because more text can mean more tokens.
- If the question says a discounted commitment for an uncertain pilot, think commitment risk, because the spend must be supported over the term.
- If the question says discount Amazon Bedrock tokens with Savings Plans, think wrong tool, because those plans cover other services.
- If the question says identify the team behind spending, think cost allocation, because owner labels make costs attributable.

### Remember

- Estimates support planning; budgets provide alerts.
- Compare the entire pricing model, including extra charges.
- SageMaker AI Savings Plans do not lower an Amazon Bedrock token bill.

> **Trap:** Per-user pricing does not mean unlimited use. AWS Quick organization plans also have account fees and usage allowances.
