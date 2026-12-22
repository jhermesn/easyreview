---
title: When AI is not the answer
level: foundational
order: 20
facts:
  - id: alternatives
    text: Before selecting AI, compare whether ordinary software or a manual process can meet the requirements.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc01-bp02.html
  - id: rules
    text: A task that can be expressed through a small, clear set of rules may not need machine learning.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc01-bp02.html#implementation-considerations-1
  - id: benefit
    text: AI should offer a substantial improvement over the alternatives before a team commits to using it.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc01-bp02.html
  - id: missing-data
    text: Without reliable development and test examples, a team may need to change the use case or choose another solution.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc01-bp02.html#implementation-considerations-1
  - id: reformulate
    text: Reframing a proposed AI task can reveal a solution based on rules or ordinary information search.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc01-bp02.html#implementation-considerations-1
  - id: release
    text: Measurable criteria for preventing identified harms must be satisfied before an AI system is ready for release.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/rairc01-bp01.html
  - id: low-volume
    text: Infrequent decisions can still justify AI assistance when better decisions provide enough value.
    source: https://aws.amazon.com/blogs/machine-learning/beyond-hours-saved-building-the-business-case-for-agentic-automation/
  - id: explainability
    text: When decisions need clear explanations, rule-based systems are among the simpler approaches a team should consider.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf06-bp02.html#implementation-steps
  - id: rules-limit
    text: Hand-written rules lose accuracy when many overlapping factors affect the answer, and this is where machine learning helps.
    source: https://docs.aws.amazon.com/machine-learning/latest/dg/when-to-use-machine-learning.html
  - id: pattern-fit
    text: Machine learning suits complex patterns and conditions that keep changing, while simple and stable processes suit rules.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlcost02-bp01.html
  - id: rule-cost
    text: Rules can cost less to build and maintain because machine learning adds data preparation, training, hosting, monitoring and possible retraining.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlcost02-bp01.html
  - id: repeatable
    text: A coded rule returns the same result for the same input, while a generative model can vary its answer or state something false.
    source: https://aws.amazon.com/blogs/machine-learning/cut-generative-ai-costs-code-for-rules-models-for-judgment/
  - id: hybrid
    text: One workflow can use code for its predictable steps and AI only for the steps where code falls short.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-security/best-practices-system-design.html
  - id: redesign
    text: Before automating a process, a team should redesign it and drop the steps that are no longer needed.
    source: https://aws.amazon.com/blogs/machine-learning/best-practices-for-building-agentic-automations-with-amazon-quick-automate/
cards:
  - id: ai-strategy-007
    q: A team must route requests according to three fixed approval rules. Should a new AI initiative replace those rules by default?
    a: No. Evaluate ordinary rule automation first. The task already has a compact, explicit solution.
    trap: true
    facts: [rules, benefit]
  - id: ai-strategy-008
    q: A manager proposes an AI classifier but cannot obtain reliable examples to test its decisions. What should happen before funding deployment?
    a: Reframe the use case or consider another solution. The team lacks evidence needed to evaluate the AI.
    facts: [missing-data]
  - id: ai-strategy-009
    q: A proposed AI service cannot meet an agreed release criterion for preventing serious harm. Revenue projections are strong. Should it launch?
    a: No. Keep release blocked while the criterion fails. Expected revenue does not satisfy a harm-prevention requirement.
    trap: true
    facts: [release]
  - id: ai-strategy-010
    q: A business makes a few important decisions each month. Is low transaction volume alone enough to reject AI assistance?
    a: No. Assess the value of better decisions. An infrequent decision can still have a large business impact.
    trap: true
    facts: [low-volume]
  - id: ai-strategy-011
    q: A department proposes generative AI to locate an exact policy document by its identifier. Which alternative should it investigate?
    a: Ordinary search or lookup. Reframing the task may reveal a simpler solution that meets the requirement.
    facts: [reformulate]
  - id: ai-strategy-012
    q: A small team handles an occasional request manually and already meets its requirements. What must an AI proposal demonstrate?
    a: A substantial benefit over the current process. Technical possibility alone does not justify the change.
    facts: [alternatives, benefit]
  - id: ai-strategy-056
    q: A shipping charge depends on weight and zone, and the published table rarely changes. Thousands of charges are calculated each day. Does the volume justify machine learning?
    a: "No. Code can calculate every charge from the table, whatever the volume.\nMachine learning would add training, monitoring and possible retraining for no better answer."
    trap: true
    facts: [rules, rule-cost]
  - id: ai-strategy-057
    q: A set of hand-written fraud rules keeps gaining exceptions, and the signals interact and change every month. What does this suggest?
    a: Machine learning may now fit. Many overlapping factors make rules hard to keep accurate, and changing patterns are what a model can learn.
    facts: [rules-limit, pattern-fit]
  - id: ai-strategy-058
    q: An insurer must apply the same eligibility limits to every claim and also send each customer a friendly explanation. How can it divide the work?
    a: "Let coded rules decide eligibility and let generative AI write the explanation.\nRules repeat exactly. A model can vary its answer."
    facts: [hybrid, repeatable]
  - id: ai-strategy-059
    q: A team wants AI to speed up a report that several departments retype by hand. What should it check before automating?
    a: Whether each step is still needed. Redesign the process first, so that AI does not speed up work that should disappear.
    trap: true
    facts: [redesign]
---
Choosing against AI can be a sound business decision. Compare the proposed solution with the existing process and simpler alternatives before committing resources.

### How it works

1. Check that the work is still needed. Drop steps that no longer serve a purpose.
2. Check whether explicit rules can solve the task. A deterministic process follows fixed rules for the same inputs.
3. Compare the expected benefit with ordinary software and manual work. Include infrequent work in this comparison. If explainability, meaning an understandable reason for a decision, is required, assess simpler approaches such as explicit rules.
4. Confirm that reliable examples exist to develop and test the proposal.
5. Divide a mixed workflow. State in the proposal which steps stay as rules, which steps use AI, and why.
6. Apply the harm-prevention release criteria from responsible AI. Keep deployment blocked if they fail.

| Situation | Decision to consider | Reason |
|---|---|---|
| Fixed, compact rules | Ordinary automation | The logic can already be written explicitly |
| Many interacting factors or shifting patterns | Machine learning | Rules become hard to write and keep accurate |
| Fixed decision plus free-text wording | Rules for the decision, AI for the wording | Each part gets the approach that suits it |
| Occasional work handled adequately | Retain the manual process | AI still needs to show substantial benefit |
| Reliable examples unavailable | Reframe or choose an alternative | The proposed AI may be impossible to evaluate |
| Harm-prevention criterion fails | Withhold release | The system has not met its release conditions |

### Exam cues

- If the question says a few explicit rules solve the task, think ordinary automation, because learning from examples may add no benefit.
- If the question says high volume, many source systems or a wish to automate, think rules first, because none of these makes a simple decision complex.
- If the question says the answer must be identical every time, think coded rules, because a generative model can vary.
- If the question says no reliable test examples, think revise the use case, because evaluation needs evidence.
- If the question says rare but valuable decisions, think assess decision quality, because volume alone does not determine value.

### Remember

- Compare AI with a credible alternative.
- Rules avoid the cost of training, hosting and monitoring a model.
- One workflow can combine rules and AI.
- A failed harm-prevention criterion blocks release.

> **Trap:** Low volume is a reason to examine the business case, not an automatic ban on AI. Better decisions may be worth more than time saved.

> **Trap:** Strong financial projections do not make a system ready when its harm-prevention criteria remain unmet.
