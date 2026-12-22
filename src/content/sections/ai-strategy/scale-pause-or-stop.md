---
title: Scale, pause or stop an AI initiative
level: foundational
order: 45
facts:
  - id: scale-test
    text: Scaling a pilot requires measured results, a named person who leads the operation, and quality and control thresholds that are met.
    source: https://aws.amazon.com/executive-insights/cfo/
  - id: new-decision
    text: Every expansion of an AI pilot is a separate investment decision, and completing the pilot does not prove readiness.
    source: https://aws.amazon.com/executive-insights/cfo/
  - id: window
    text: If the business metric tied to an AI project does not move within an agreed period, the project should not scale.
    source: https://aws.amazon.com/executive-insights/cfo/
  - id: review
    text: Scheduled reviews of AI returns bring business and technical stakeholders together to continue, scale or adjust the work.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlcost06-bp02.html
  - id: negative-roi
    text: A model with a negative return can be made cheaper to run or simplified, and otherwise retired.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlcost06-bp02.html
  - id: refine-or-stop
    text: A pilot that misses its targets can be improved and run again, or stopped in favor of a better use case.
    source: https://aws.amazon.com/smart-business/resources-for-smb/ai-for-business/
  - id: stop-rule
    text: A stop rule funds AI in stages, with break-even targets and points set in advance for ending weak work.
    source: https://aws.amazon.com/blogs/machine-learning/beyond-hours-saved-building-the-business-case-for-agentic-automation/
  - id: sunk
    text: Money already spent should not influence a decision to continue, which depends only on future costs and returns.
    source: https://aws.amazon.com/blogs/enterprise-strategy/guts-part-four-sunk-costs-and-divesting/
  - id: record
    text: Recording failed experiments and sharing the lessons helps other teams avoid the same mistakes.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlops02-bp05.html
cards:
  - id: ai-strategy-074
    q: An AI project has used most of its budget, and its expected future benefit is now below the cost of finishing it. What should the sponsor decide?
    a: "Stop or change the project. Only future costs and future value count.\nThe money already spent is gone in either case."
    trap: true
    facts: [sunk]
  - id: ai-strategy-075
    q: An AI pilot in one branch finished on time. The sponsor asks to expand to every branch at once. What evidence is needed?
    a: "Quality and control thresholds met, a named operating lead and measured results.\nFinishing on time does not prove that the pilot is ready."
    trap: true
    facts: [scale-test, new-decision]
  - id: ai-strategy-076
    q: A company has many small AI projects that nobody has reviewed since launch, and costs keep rising. What practice is missing?
    a: A scheduled review that ends in a decision to scale, pause or stop. Without one, weak projects keep using budget.
    facts: [review]
  - id: ai-strategy-077
    q: An AI project is paused "until things improve". What should the pause record instead?
    a: "What must improve and the targets it must meet when it runs again. If it still misses them, stop it and fund a better use case."
    facts: [refine-or-stop]
  - id: ai-strategy-078
    q: How can a sponsor reassure a finance leader who fears that an AI project will run on without results?
    a: Offer a stop rule. Fund the work in stages and agree in advance on the results that release the next stage.
    facts: [stop-rule, window]
  - id: ai-strategy-079
    q: An AI initiative is stopped after a fair test. What should the team do before moving on?
    a: Record why it stopped and share the lesson. The budget can then move to better work, and others avoid the same mistake.
    facts: [record]
---
An AI initiative needs a decision at regular points: scale it, pause it or stop it. The decision compares future cost with future value, using evidence from the work so far. Without it, weak projects continue because nobody ended them.

### How it works

1. Before funding, check three things: whether AI suits the problem, how its cost compares with its return, and who is responsible for governance and daily operation.
2. Fund the work in stages. Agree the targets, the time allowed and the stop points for each stage.
3. Review the evidence on a fixed schedule with business and technical stakeholders.
4. Choose one of the three outcomes and record the reason.

| Decision | When it fits | What to record |
|---|---|---|
| Scale | Thresholds met, results measured, operating lead named | The next investment and its targets |
| Pause | Value is likely, but a known gap can be fixed | The gap, the fix and the reassessment date |
| Stop | Future value does not cover future cost | The reason, the lesson and the budget released |

### Exam cues

- If the question says much has already been spent, think future cost and value, because past spending cannot be recovered.
- If the question says the pilot is complete, think scaling evidence, because completion alone does not prove readiness.
- If the question says wait and see, think a dated decision, because an unreviewed project keeps using budget.
- If the question says negative return, think cheaper operation or retirement, because more users do not repair a poor case by themselves.

### Remember

- Each expansion is a new investment decision.
- A pause has a gap, a fix and a date.
- A stopped project still produces a lesson.

> **Trap:** A large past investment feels like a reason to continue. It is a sunk cost, meaning money that no decision can bring back.
