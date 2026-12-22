---
title: KPIs and baselines
level: foundational
order: 50
facts:
  - id: tangible
    text: AI business KPIs can measure tangible gains such as lower costs or higher revenue.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html
  - id: intangible
    text: AI business KPIs can also track benefits such as customer satisfaction and employee productivity that are not direct financial returns.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html
  - id: baseline
    text: Measuring current performance before introducing AI provides a starting point for evaluating later changes.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-accelerate-software-dev-lifecycle-gen-ai/measuring-success.html
  - id: traceability
    text: Production AI evaluation should connect each technical measure to a business result.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-value.html#prod-value-success
  - id: balanced
    text: Assessing AI-assisted development requires measures of quality and team satisfaction alongside speed and productivity.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-accelerate-software-dev-lifecycle-gen-ai/measuring-success.html
  - id: indicators
    text: Leading indicators provide earlier warnings, while lagging indicators confirm business results after they occur.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/ops02-bp01.html#implementation-guidance
  - id: attribution
    text: Comparing results for groups using and not using a model can help separate its effect from other influences.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlcost06-bp02.html#implementation-guidance
  - id: action
    text: A useful KPI needs a responsible owner, a target and a threshold that triggers investigation.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/ops02-bp01.html
  - id: before
    text: Business KPIs should be defined before an AI model is deployed and tied to business objectives.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlcost06-bp02.html#implementation-steps
  - id: consistent
    text: KPI data should be collected in a consistent way so that results can be compared with the baseline.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf01-bp01.html
  - id: activity
    text: Adoption and token usage dashboards measure activity and do not show business value.
    source: https://aws.amazon.com/executive-insights/cfo/
  - id: vanity
    text: Vanity metrics such as training hours are easy to count but give a false sense of progress.
    source: https://aws.amazon.com/blogs/enterprise-strategy/tracking-effectiveness-of-cloud-adoption/
cards:
  - id: ai-strategy-025
    q: An AI pilot starts next week, but the team plans to measure the old process only afterward. What should the sponsor change?
    a: Record the baseline before launch. Later measurements need an established starting point.
    facts: [baseline]
  - id: ai-strategy-026
    q: An AI-assisted development team releases faster, but defects rise and staff report more rework. Has the speed KPI alone shown success?
    a: No. Pair speed with quality and team feedback. Faster delivery can conceal worse overall results.
    trap: true
    facts: [balanced]
  - id: ai-strategy-027
    q: Sales rise after an AI tool launches alongside a new promotion. How should the business strengthen its claim that AI caused the increase?
    a: Compare otherwise comparable groups with and without the AI. This helps isolate its contribution from the promotion.
    trap: true
    facts: [attribution]
  - id: ai-strategy-028
    q: A team wants earlier warning of service problems before completed orders fall. How should it combine indicators?
    a: Pair a leading signal with the order outcome. Leading signals warn earlier; lagging results confirm the business effect.
    facts: [indicators]
  - id: ai-strategy-029
    q: An AI dashboard contains many measures but nobody is responsible when a target is missed. What is missing from its KPI design?
    a: An owner and an investigation threshold. A KPI should lead to a clear response.
    facts: [action]
  - id: ai-strategy-030
    q: An AI business case tracks customer satisfaction but cannot express it as revenue. Should the team discard that measure?
    a: No. Track it as an intangible benefit. Useful business outcomes do not all have an immediate financial value.
    facts: [intangible, tangible]
  - id: ai-strategy-080
    q: An AI report lists pilots started, licenses bought and staff trained. Does it show that the program works?
    a: "No. These count activity and inputs.\nA good KPI changes when the initiative works, such as errors per order or days to close a case."
    trap: true
    facts: [activity, vanity]
  - id: ai-strategy-081
    q: After an AI launch, a team reports faster handling. The new figure leaves out complex cases that the baseline included. Is the comparison valid?
    a: "No. Measure the same cases in the same way, from the same start to the same end.\nA changed definition can look like an improvement."
    trap: true
    facts: [consistent, baseline]
  - id: ai-strategy-082
    q: Why should a sponsor choose KPIs before an AI tool goes live?
    a: "They state what the project was funded to change, and the starting value can still be measured.\nAfter launch the old state is gone."
    facts: [before, baseline]
---
A key performance indicator (KPI) is a measure with a target and business meaning. A baseline records the starting performance. Use the business metric categories already covered in model evaluation to decide what improvement would mean.

### How it works

1. Before launch, choose the business result the project is funded to change. Connect technical measures to it. Response time, for example, measures how long someone waits.
2. Record current results before introducing AI. Include cost, time and error rates where they matter.
3. Keep the same definition, the same cases, and the same start and end points in both measurements. Use periods with similar volume.
4. Pair efficiency with quality and user feedback.
5. Where feasible, compare similar groups with and without AI. This comparison is an A/B test.
6. Give each KPI an owner and an investigation threshold.

| Measure type | What it tells the business |
|---|---|
| Tangible benefit | Financial change such as lower cost |
| Intangible benefit | Satisfaction or productivity improvement |
| Leading indicator | An earlier signal of a possible outcome |
| Lagging indicator | A result that has already occurred |

### Exam cues

- If the question says measure improvement after launch, think prelaunch baseline, because change needs a starting point.
- If the question says one step became faster, think the whole process, because time saved in one step can be lost in another.
- If the question says pilots, licenses or people trained, think vanity metric, because activity does not prove an outcome.
- If the question says faster delivery but more defects, think balanced measures, because speed alone hides quality loss.
- If the question says promotion and AI launched together, think comparison groups, because other changes can affect the result.

### Remember

- An intangible benefit can still be measured.
- A remembered "before" is not a baseline. Measure it.
- A good KPI moves when the initiative works.
- Leading signals warn; lagging results confirm.

> **Trap:** An improvement after AI launches does not establish that AI caused it. Use comparisons to examine other possible influences.
