---
title: Price-performance and chargeback
level: professional
order: 60
facts:
  - id: cost-per-task
    text: AWS lists tokens, tool invocations and cost per task as efficiency measures for agents, next to quality measures and task completion rate.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentops05-bp04.html#implementation-guidance
  - id: minimum-bar
    text: AWS advises setting the minimum performance a model must reach, finding the models that meet it, and choosing the most cost-efficient of them.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost01-bp01.html
  - id: uptime
    text: Managed models charge by input and output tokens, while self-hosted models on Amazon EC2 or SageMaker AI endpoints charge for uptime, plus storage and network.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost01-bp01.html
  - id: pt
    text: Provisioned Throughput is billed hourly by model units, a longer commitment lowers the hourly price, and a committed one cannot be deleted before its term ends.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html
  - id: discounts
    text: The Flex tier gives a discount for work that can take longer, and batch inference for select models costs 50% less than on-demand.
    source: https://aws.amazon.com/bedrock/pricing/
  - id: distill
    text: Distillation trains a smaller, cheaper model from a larger one for a specific use case; synthetic data generation adds teacher inference charges at on-demand rates.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html
  - id: storage
    text: Bedrock pricing lists a monthly storage price for each custom model, next to the price to train it.
    source: https://aws.amazon.com/bedrock/pricing/
  - id: aip
    text: Application inference profiles carry cost allocation tags to Cost Explorer and Cost and Usage Reports; each is for one model, and costs are no finer than usage type per day.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-application-inference-profiles.html
  - id: activate
    text: Profile tags must be activated as cost allocation tags, and only costs incurred after activation are tagged.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-application-inference-profiles.html
  - id: shared
    text: For shared resources, tagging often cannot attribute cost to tenants, so SaaS teams capture each tenant's consumption and allocate a share.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/expenditure-awareness.html#expenditure-awareness
  - id: showback
    text: Cost allocation tags can be used for showback to teams that do not pay for costs but are responsible for incurring them.
    source: https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/building-a-cost-allocation-strategy.html
cards:
  - id: genai-cost-and-performance-043
    q: A cheaper model on Amazon Bedrock needs more retries and more human corrections than a dearer one. Which number compares them fairly?
    a: "**Cost per successfully finished task**.\nCount every step and retry, then divide by successes, not by calls."
    trap: true
    facts: [cost-per-task]
  - id: genai-cost-and-performance-044
    q: Several Amazon Bedrock models have been scored for quality and cost on a team's test set. How should one be chosen?
    a: "The **cheapest model above the quality minimum**.\nDrop any model that is both worse and dearer than another."
    facts: [minimum-bar]
  - id: genai-cost-and-performance-045
    q: A workload would use Amazon Bedrock Provisioned Throughput only a few hours a day. How is it compared with on-demand?
    a: "Compare the **hourly cost for all the hours billed** with on-demand token cost at the real token mix.\nBelow break-even, stay on demand."
    facts: [pt, uptime]
  - id: genai-cost-and-performance-046
    q: A team wants to self-host an open model on Amazon SageMaker AI because its cost per token looks lower at full load. Traffic is small and uneven. Is it cheaper?
    a: "Probably not. A self-hosted endpoint **charges for uptime**, busy or idle, and adds operation."
    trap: true
    facts: [uptime]
  - id: genai-cost-and-performance-047
    q: A narrow, high-volume classification task runs on a large Amazon Bedrock model. What must be counted before distilling to a smaller one?
    a: "The **one-time and fixed costs**, such as teacher inference, training and monthly model storage.\nSavings per call must repay them."
    facts: [distill, storage]
  - id: genai-cost-and-performance-048
    q: A team creates one tagged Amazon Bedrock application inference profile and expects it to cover every model the team calls. Does it?
    a: "No. Each profile is for **one model**.\nCreate one per model and team, and activate the tags."
    trap: true
    facts: [aip, activate]
  - id: genai-cost-and-performance-049
    q: Teams share one vector index and one model gateway on AWS. Tags show model cost by team, but not these shared costs. How are they charged back?
    a: "Record each team's **consumption** and split the shared cost by it.\nA tag on a shared resource cannot divide it."
    facts: [shared]
  - id: genai-cost-and-performance-050
    q: Internal teams do not pay the AWS bill for Amazon Bedrock and have never seen their usage cost. What is a first step before billing them?
    a: "**Showback**: report each team's cost from tagged usage.\nBudgets and limits can follow once the numbers are trusted."
    facts: [showback, aip]
---
Price-performance asks what a useful result costs, not what a token costs. Chargeback then puts that cost with the team that caused it.

### How it works

1. Add the whole cost of a task: tokens of all steps, retries, retrieval, guardrails, judge model and human review.
2. Divide by successful tasks.
3. Set a quality minimum, then pick the cheapest option above it.
4. Attribute model cost with tags or identity, and shared cost by usage.
5. Report the cost per business unit, such as a ticket or a document.

| Option | Pays off when |
|---|---|
| On-demand | Traffic is low or uneven |
| Batch or Flex | No user is waiting |
| Provisioned Throughput | Use stays above break-even |
| Self-hosted | Use is high and constant, and you can operate it |
| Distillation | Narrow task with high volume |

Break-even is the fixed cost per hour divided by the on-demand cost per token at your mix of input and output. The result is the tokens per hour you must process.

### Exam cues

- If the question says compare models on value, think cost per successful task.
- If the question says Amazon Bedrock cost per team in Cost Explorer, think application inference profiles with activated tags.
- If the question says shared index or gateway, think allocation by consumption.

### Remember

- Batch: about 50% cheaper for select models.
- A committed Provisioned Throughput cannot be deleted before its term ends.
- Profile tags are not retroactive.

> **Trap:** A low price per token can be a high price per task.
