---
title: Routing cases to people and recording decisions
level: foundational
order: 65
facts:
  - id: routing
    text: Confidence thresholds can send uncertain predictions to human reviewers while routine, high-confidence predictions continue without review.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf06-bp01.html
  - id: low-risk-auto
    text: AWS describes letting generative AI act on its own only in well-defined, low-risk scenarios and involving a person in high-risk or unfamiliar ones.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-feedback.html
  - id: approval-waits
    text: An action that requires human approval is paused before it runs; if the reviewer does not answer in time, it is escalated or, as a safe fallback, blocked.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html
  - id: fatigue
    text: Sending every AI action to human review, whatever its risk, tires reviewers and leads to approvals without real judgment.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html
  - id: ungrounded
    text: Contextual grounding checks in Amazon Bedrock Guardrails detect responses that add information missing from the reference source.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
  - id: safety-handoff
    text: AI safety frameworks combine content filtering and output validation with clear escalation paths for edge cases.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/responsible-ai.html#safety
  - id: decision-record
    text: An approval record should hold the reviewer's identity, the times of request and response, the operation reviewed and the decision.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html
  - id: corrections
    text: Corrections that reviewers make to AI outputs become ground truth data for improving later versions of the model.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlops02-bp05.html
  - id: contest
    text: After an interaction, users should be able to understand, challenge and give feedback on what the AI produced.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc04-bp01.html
cards:
  - id: responsible-ai-049
    q: When is it reasonable to let an AI system act without human review of each case?
    a: When stakes are low, the task is well defined, the action is easy to reverse, confidence is reliable and no rule requires a person. High-risk or unfamiliar cases go to people.
    facts: [low-risk-auto, routing]
  - id: responsible-ai-050
    q: An AI service must prevent wrong decisions while keeping review costs reasonable. Which review design fits?
    a: Route low-confidence and high-impact cases to people before the decision takes effect. Reviewing everything is costly, and sampling afterward finds errors without preventing them.
    facts: [routing, low-risk-auto, fatigue]
  - id: responsible-ai-051
    q: Policy requires a person to approve every AI decision of a certain type, and reviewers have a backlog. Can the team release high-confidence cases without approval?
    a: No. A required approval applies to every case, whatever the confidence. Limit the volume to what reviewers can handle or add reviewers.
    trap: true
    facts: [approval-waits]
  - id: responsible-ai-052
    q: An AI assistant's answer fails a grounding check on a question with serious consequences for the customer. What should the workflow do?
    a: Hold the answer and pass the case to a person. A failed grounding check means the source does not support the response.
    facts: [ungrounded, safety-handoff]
  - id: responsible-ai-053
    q: A guardrail blocks a restricted topic in an AI assistant used by customers. What can the design offer besides a refusal?
    a: A handoff to a qualified person. The customer's need remains after the AI declines to answer.
    facts: [safety-handoff]
  - id: responsible-ai-054
    q: A regulator asks how one AI-assisted decision was reached. What should the decision record contain?
    a: The inputs, the outcome and its reason, the time and, where a person reviewed it, who that was and what they decided.
    facts: [decision-record]
  - id: responsible-ai-055
    q: Reviewers regularly correct an AI system's outputs. How can the business gain more from those corrections?
    a: Keep them as labeled examples for evaluating and retraining the model. This turns review into a source of improvement.
    facts: [corrections]
  - id: responsible-ai-056
    q: A company publishes an email address for complaints about AI decisions. What would make this an effective way to contest a decision?
    a: An accountable reviewer with authority to change the outcome and a response deadline early enough for the change to matter. Both should exist before launch.
    trap: true
    facts: [contest, approval-waits]
---
Human review works when the right cases reach the right person in time. Decide in advance which cases can run alone, which need a person first and what gets recorded either way.

### How it works

1. Sort cases by impact, reversibility and any rule that requires a person.
2. Let routine, low-risk cases proceed. Send uncertain or high-impact cases to a reviewer before the result takes effect.
3. Add triggers besides confidence, such as a failed grounding check or a restricted topic.
4. Set a response time and a safe default for cases nobody answers.
5. Record the inputs, decision, reason and reviewer.
6. Feed corrections back into evaluation and training, and give affected people a way to contest a result.

| Approach | Effect |
|---|---|
| Review every case | Careful but slow and costly; reviewers tire |
| Route by confidence and impact | Prevents errors where they matter most |
| Sample after the decision | Finds problems but does not prevent them |
| Show a disclaimer | Informs users but does not control the result |

### Exam cues

- If the question says prevent errors without reviewing everything, think routing by confidence and impact, because reviewers see the uncertain cases first.
- If the question says approval is mandatory, think no exceptions for high confidence, because the rule covers every case.
- If the question says people must be able to contest a decision, think a reviewer with authority and a deadline, because an inbox alone changes nothing.

### Remember

- Low-risk and well-defined tasks can run alone; high-risk or unfamiliar ones need a person.
- An unanswered approval request should not let the action proceed.
- Reviewer corrections are useful training data.

> **Trap:** High model confidence does not waive a required human approval.

> **Trap:** Checking a sample after the fact detects errors that have already reached people.
