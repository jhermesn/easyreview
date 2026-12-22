---
title: Attribution and leading indicators
level: foundational
order: 55
facts:
  - id: revenue-noise
    text: Total revenue is hard to credit to AI because sales work, marketing and competitors also move it.
    source: https://aws.amazon.com/blogs/aws-cloud-financial-management/calculating-the-roi-of-ai/
  - id: incremental
    text: The benefit credited to AI is the change measured above the level recorded before AI.
    source: https://aws.amazon.com/blogs/aws-cloud-financial-management/calculating-the-roi-of-ai/
  - id: comparison
    text: When one team uses AI and another keeps the current process, the difference separates real improvement from normal variation.
    source: https://aws.amazon.com/smart-business/resources-for-smb/ai-in-sales/
  - id: leading
    text: Leading indicators are the measures that predict whether an AI project will succeed.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html
  - id: early-signals
    text: Example measures for a generative AI initiative include user adoption rate and ratings of output quality.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html#dev-architecting-value
  - id: early-check
    text: Finding quality problems early lets a team correct an AI project before it commits significant resources.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html#dev-architecting-risk
  - id: predefined
    text: A proof of concept is judged against success metrics that were set in advance.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-advancing.html
  - id: delivery-time
    text: The time from the start of an AI project to its completion shows how efficiently the AI program delivers.
    source: https://aws.amazon.com/blogs/machine-learning/establishing-an-ai-ml-center-of-excellence/
  - id: lasting
    text: Weekly activity metrics should be paired with monthly or quarterly results such as win rate and customer lifetime value.
    source: https://aws.amazon.com/smart-business/resources-for-smb/ai-in-sales/
  - id: memo
    text: A monthly impact report can show adoption, leading indicators and lagging outcomes as separate items.
    source: https://aws.amazon.com/smart-business/resources-for-smb/ai-in-sales/
  - id: value-moves
    text: The value an AI system delivers can change with adoption, user behavior and declining model quality.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-value.html#prod-value-success
cards:
  - id: ai-strategy-083
    q: An AI tool helps one team write quotes. Its sponsor points to higher company revenue as proof of success. What is wrong with this KPI?
    a: "It is too broad. Sales work, marketing and competitors also move total revenue.\nUse a measure close to the work, such as time to send a quote or quotes accepted."
    trap: true
    facts: [revenue-noise]
  - id: ai-strategy-084
    q: Delivery errors were already falling by a steady amount each month before an AI tool arrived, and they keep falling at the same rate. What can the team credit to AI?
    a: "Nothing yet. The old trend explains the result.\nCredit AI only with a change beyond what was already happening, and use a comparison group where possible."
    trap: true
    facts: [incremental, comparison]
  - id: ai-strategy-085
    q: Executives will ask how the team knows that AI caused an improvement. What should the business case prepare?
    a: A baseline, the way AI produces the change, and a check of other causes such as season, staffing or volume. A comparison team makes the claim stronger.
    facts: [incremental, comparison]
  - id: ai-strategy-086
    q: An AI project will need a year to show savings. What should its sponsor watch in the first month?
    a: "Leading indicators such as real use by staff and output quality.\nSpending on plan shows only that money was used as expected."
    trap: true
    facts: [leading, early-signals, early-check]
  - id: ai-strategy-087
    q: An AI campaign brings many new subscribers. Which second measure shows whether the growth has lasting value?
    a: "How many stay, measured over a defined period, or their lifetime value.\nSign-ups alone do not show whether customers remain."
    facts: [lasting]
  - id: ai-strategy-088
    q: A team reports AI delivery progress as the number of projects started. What is a better measure?
    a: Capabilities that passed the success metrics agreed in advance, and the time taken to deliver them.
    trap: true
    facts: [predefined, delivery-time]
---
Attribution means showing how much of a result AI caused. A leading indicator is an early signal that the result is likely to arrive. Together they let a sponsor defend a claim of value and act before the final numbers exist.

### How it works

1. Choose a measure close to the work that AI changes, instead of a company total.
2. Record the level and the trend before launch.
3. Describe the mechanism, meaning how the AI is expected to change the measure.
4. Compare with a similar team that keeps the current process, or check other causes such as season, volume and staffing.
5. Watch leading indicators from the first month, while little of the budget is spent. Correct or stop weak work.
6. Report early signals and confirmed results separately.

| Measure | Example | What it can show |
|---|---|---|
| Activity | Requests processed, budget used | The system is being used or paid for |
| Leading indicator | Regular users, output quality as use grows, capabilities accepted on time | Value is likely to arrive |
| Lagging result | Cost per case, retention, win rate | Value has arrived |

For a whole AI program, useful early signals include the quality trend, reliable operation, early adoption and time to deliver a use case.

### Exam cues

- If the question says revenue or share price as an AI KPI, think a closer measure, because many other causes move company totals.
- If the question says the metric was already improving, think existing trend, because a continued trend is not an AI effect.
- If the question says results will take months, think leading indicators, because they allow a correction while it is still cheap.
- If the question says strong sign-ups or volume, think lasting value, because customers can leave soon after.

### Remember

- Claim only the change above the baseline.
- State the baseline, the mechanism and the other causes checked.
- Report early signals as signals, not as guessed final savings.

> **Trap:** Being on budget and processing many requests sounds like success. Neither shows that the business result will arrive.
