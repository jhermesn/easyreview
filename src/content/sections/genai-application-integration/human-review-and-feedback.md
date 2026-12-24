---
title: "Human review and user feedback"
level: associate
order: 50
facts:
  - id: a2i-closed
    text: "Amazon A2I is no longer open to new customers; existing customers can continue to use it."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/a2i-use-augmented-ai-a2i-human-review-loops.html#a2i-use-augmented-ai-a2i-human-review-loops
  - id: token-wait
    text: "A Step Functions task with .waitForTaskToken pauses until the token is returned with SendTaskSuccess or SendTaskFailure."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-to-resource
  - id: heartbeat
    text: "HeartbeatSeconds on a task that waits for a token avoids an execution stuck until the one-year quota."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-to-resource
  - id: feedback-store
    text: "The Generative AI Lens advises simple feedback such as thumbs up or down, captured in the application and stored in a database such as DynamoDB."
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genops01-bp02.html#genops01-bp02
  - id: feedback-no-truth
    text: "Collecting user feedback helps surface performance problems of foundation models without ground truth data."
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genops01-bp02.html#genops01-bp02
  - id: feedback-trace
    text: "User feedback should be linked to the trace of the interaction, including prompt and model versions, so it can feed new evaluation sets."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-feedback.html#prod-monitoring-feedback
  - id: stratified
    text: "AWS advises periodic evaluation against ground truth with stratified sampling, updating the ground truth set as real usage changes."
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genops01-bp01.html#genops01-bp01
  - id: corrections
    text: "Corrections that reviewers make to AI outputs become ground truth data for improving later model versions."
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlops02-bp05.html#mlops02-bp05
  - id: a2i-event
    text: "For existing customers, Amazon A2I sends an EventBridge event when a human loop is completed, fails or is stopped, and the event has the S3 URI of the review output."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/a2i-cloudwatch-events.html
cards:
  - id: genai-application-integration-039
    q: "A new customer wants people to check uncertain model outputs before use. What replaces the usual Amazon A2I design?"
    a: "A Step Functions workflow that waits for a task token, with a table or queue of tasks and a small review page.\nA2I takes no new customers."
    facts:
      - a2i-closed
      - token-wait
  - id: genai-application-integration-040
    q: "A Step Functions review step can stay open because no reviewer picks up the task. What prevents it from waiting up to a year?"
    a: "A heartbeat or task timeout, with a path that escalates or rejects."
    facts:
      - heartbeat
  - id: genai-application-integration-041
    q: "Users of a generative AI application should rate answers. What is a simple serverless way to collect and keep this?"
    a: "An API that takes thumbs up or down and a reason, with a Lambda function writing to DynamoDB."
    facts:
      - feedback-store
  - id: genai-application-integration-042
    q: "A thumbs-down arrives for an answer from a generative AI application. What must be stored with it to find the cause?"
    a: "The ID of the response, linked to its trace with prompt and model versions and sources."
    facts:
      - feedback-trace
  - id: genai-application-integration-043
    q: "A team has no correct reference answers for a live assistant. How can it notice that quality is getting worse?"
    a: "Collect and monitor user feedback. It can reveal problems without ground truth."
    facts:
      - feedback-no-truth
  - id: genai-application-integration-044
    q: "Feedback from users of an assistant is mostly positive. Is that enough to prove quality?"
    a: "No. Also evaluate a stratified sample against ground truth on a schedule.\nPeople who rate answers may not represent all users."
    trap: true
    facts:
      - stratified
      - feedback-no-truth
  - id: genai-application-integration-045
    q: "Reviewers only see model outputs that had low confidence, and confident wrong answers go unnoticed. What should be added to review?"
    a: "A random sample of other outputs, stratified across the kinds of input."
    facts:
      - stratified
  - id: genai-application-integration-046
    q: "Reviewers fix model outputs every day. How can those fixes improve the application later?"
    a: "Keep them as ground truth: add failures to the evaluation set and good corrections to examples or tuning data."
    facts:
      - corrections
  - id: genai-application-integration-074
    q: "An existing Amazon A2I customer polls for finished human reviews. What starts the next step without polling?"
    a: "An **EventBridge rule** on the human loop status change.\nThe event gives the S3 location of the reviewer's output."
    facts: [a2i-event]
---

People catch what automated checks miss, and users tell you what they disliked. Both only help if the result is tied to the response and fed back.

### How it works

1. Route by rule: low confidence, high value or sensitive subject, plus a random sample.
2. Pause the workflow with a task token and list the task for reviewers.
3. The reviewer approves, corrects, rejects or escalates. A timeout covers no answer.
4. Users send a rating, reason and text with the response ID.
5. Join both to prompt version, model, sources and trace, and add bad cases to the test set.

Give reviewers a guide with examples and measure how often they agree with each other.

| Signal | Tells you | Limit |
| --- | --- | --- |
| Human review by rule | Whether risky cases are right | Only what the rules pick |
| Random sample | Errors nobody expected | Costs reviewer time |
| User feedback | Where users are unhappy | Not all users answer |

### Exam cues

- If the question says a new customer needs human review, think Step Functions with a task token, because A2I is closed to new customers.
- If the question says collect ratings from users, think an API Gateway endpoint, Lambda and DynamoDB, because the rating is stored with the ID of the answer.
- If the question says trace a complaint to a cause, think response ID and trace.
- If the question says no ground truth, think user feedback as an early warning.

### Remember

- A2I: existing customers only.
- Callback completion: `SendTaskSuccess` or `SendTaskFailure`.

> **Trap:** User ratings are a signal, not the only quality measure. Keep evaluating a sample against known answers.
