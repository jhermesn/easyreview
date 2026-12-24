---
title: Online tests of models and prompts
level: professional
order: 90
facts:
  - id: shadow
    text: In shadow testing the new version receives a copy of live traffic and its responses are logged but not shown, so latency, cost and AI quality scores can be compared with production.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: ab
    text: An A/B test routes a small, statistically significant share of users, such as 5%, to a new prompt or model configuration and compares business metrics between the groups.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: canary
    text: A canary deployment releases to a small group, watches latency, errors, cost and AI quality, and rolls back automatically if a critical metric degrades.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html
  - id: agentcore-sticky
    text: An AgentCore A/B test assigns traffic by runtime session ID, and a session always goes to the same variant.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/ab-testing.html
  - id: agentcore-stats
    text: AgentCore A/B tests report per-evaluator scores with p-values and confidence intervals, and treat a p-value below 0.05 as significant.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/ab-testing.html
  - id: profile
    text: A Bedrock application inference profile is created from a foundation model or a cross-Region inference profile to track usage and cost.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-create.html
  - id: router
    text: Bedrock intelligent prompt routing sends each request to the model, within one model family, that it predicts will give the best response quality.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html
  - id: split
    text: An AWS AppConfig feature flag can split traffic by percentage with a consistent hash of a context value, such as a user ID.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-multi-variant-feature-flags-rules.html
  - id: rollback
    text: AppConfig can roll a configuration deployment back to the previous version when a CloudWatch alarm fires during the deployment.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/monitoring-deployments.html
  - id: success-cost
    text: With retries until success, cost per successful task is the cost per attempt divided by the success rate.
    source: https://aws.amazon.com/blogs/machine-learning/optimizing-cost-per-task-and-proving-agent-roi-on-amazon-bedrock/
  - id: smallest
    text: A sound model choice maps each task class to the smallest model that meets its quality bar, validated on the workload's own tasks for quality and latency.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf02-bp02.html
cards:
  - id: fm-evaluation-080
    q: A new model must be checked for latency and answer quality on real requests, and no user may see its output. Which test fits, and what can it not show?
    a: "A **shadow test**.\nIt cannot show how users react to the new answers, because they never see them."
    facts: [shadow]
  - id: fm-evaluation-065
    q: Two prompt versions both pass the quality gate. The goal is to learn which one makes more users finish their task. Which test fits?
    a: "An **A/B test**.\nA canary mainly checks that the new version is safe to roll out."
    trap: true
    facts: [ab, canary]
  - id: fm-evaluation-066
    q: Can an Amazon Bedrock application inference profile send 10% of requests to a second model for an A/B test?
    a: "No. It tracks usage and cost for one model or cross-Region profile.\nSplit the traffic in the application, for example with AppConfig."
    trap: true
    facts: [profile, split]
  - id: fm-evaluation-067
    q: A team plans to compare two chosen models with fixed traffic shares using Amazon Bedrock intelligent prompt routing. Why is this wrong?
    a: "The router picks a model **per request** by predicted quality.\nThat is not a fixed random split, so the groups differ."
    trap: true
    facts: [router]
  - id: fm-evaluation-068
    q: In a test of two assistant prompts, each user must get the same version on every visit. How can AWS AppConfig do this?
    a: "Split the feature flag on the **user ID**.\nA consistent hash gives the same ID the same variant."
    facts: [split]
  - id: fm-evaluation-069
    q: After two days, variant B of an AgentCore A/B test has a higher mean score with a p-value of 0.30. Should B be rolled out?
    a: "Not on this result. It is **not statistically significant**, since 0.30 is above 0.05.\nCollect more sessions."
    trap: true
    facts: [agentcore-stats]
  - id: fm-evaluation-070
    q: Model A costs 2 cents per attempt and succeeds 40% of the time. Model B costs 3 cents and succeeds 90%. Failed tasks are retried. Which is cheaper per successful task?
    a: "**Model B**: about 3.3 cents, against 5 cents for A.\nDivide cost per attempt by success rate."
    trap: true
    facts: [success-cost]
  - id: fm-evaluation-071
    q: Three models pass the quality bar for a task, and users need fast replies. Which one should a team pick first?
    a: "The **smallest, fastest** model that meets the bar, confirmed on the team's own tasks.\nExtra score above the bar costs latency."
    facts: [smallest]
---
Offline scores cannot show how a version behaves under real traffic or how users react. Online tests answer that, with more or less exposure to users.

### How it works

| Test | Users see the new version | Question answered |
|---|---|---|
| Shadow | No | Are latency, errors, cost and judged quality acceptable? |
| Canary | A small share | Is it safe to continue the rollout? |
| A/B | A set share | Which version gives better results? |

1. Define the decision measure and the quality limit before the test.
2. Assign users or sessions to one group and keep them there.
3. Collect quality scores, task success, tokens, latency percentiles, blocks and user ratings.
4. Wait for enough data, then decide.
5. Test the rollback before the start.

Switching by configuration makes rollback a configuration change. SageMaker AI endpoints have their own production variants and shadow tests.

A shadow copy adds model calls, so it adds cost. If the shadow version can act through tools, keep those actions from reaching real systems.

Compare the group mix too. Unequal groups can explain a difference, and new behavior can get attention only because it is new.

### Exam cues

- If the question says no impact on users, think shadow testing.
- If the question says decide between two versions on business results, think A/B testing with significance.
- If the question says a cheaper model raised the bill, think cost per successful task, because retries are paid attempts.

### Remember

- Shadow proves behavior, canary limits damage, A/B compares.
- Cost per successful task = cost per attempt / success rate, when retrying.
- Sticky assignment keeps groups clean.

> **Trap:** The lowest price per token does not give the lowest cost per task. Success rate and token use per attempt change the result.
