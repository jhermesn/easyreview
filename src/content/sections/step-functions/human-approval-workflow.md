---
title: Human approval with callback, authorization and timeout
level: professional
order: 130
facts:
  - id: pause-year
    text: A callback task can pause a workflow for up to the one-year execution quota while it waits for its task token to come back.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token
  - id: transition-billing
    text: Standard workflows are billed by state transition, not by the time an execution stays open.
    source: https://aws.amazon.com/step-functions/pricing/
  - id: token-account
    text: A task token must be returned by a principal in the same AWS account as the workflow.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token
  - id: email-sample
    text: The AWS sample sends approve and reject links by SNS email and resumes the workflow through API Gateway and Lambda.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/tutorial-human-approval.html
  - id: token-delivery
    text: A task token can be delivered to reviewers or an approval application through Amazon SNS, Amazon SES or a webhook.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html
  - id: express-no-callback
    text: Express workflows do not support the .waitForTaskToken callback pattern.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html
  - id: approval-app
    text: AWS advises that an approval application hold the credentials and call SendTaskSuccess or SendTaskFailure for the reviewer, who does not call Step Functions directly.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html
  - id: cognito-authorizer
    text: An API Gateway Cognito user pool authorizer lets a call through only with a valid token of a signed-in user.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-integrate-with-cognito.html
  - id: timeout-route
    text: TimeoutSeconds or HeartbeatSeconds on the waiting task, with a Catch, can route to escalation or a safe fallback, typically blocking the operation.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html
  - id: review-context
    text: Reviewers should get the proposed action with its reasoning, data sources and consequences, stored durably such as in S3 before they are notified.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html
  - id: risk-tiers
    text: Review should follow risk, with a deterministic classifier, because reviewing every action leads to rubber-stamp approvals.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html
  - id: audit-fields
    text: Approval records should capture the reviewer identity, timestamps, the operation, the decision and any escalation.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html
  - id: object-lock
    text: S3 Object Lock stores objects in a write-once-read-many model.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html
  - id: a2i-closed
    text: "Amazon Augmented AI (A2I) no longer accepts new customers, and existing customers can keep using it."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/a2i-use-augmented-ai-a2i-human-review-loops.html
  - id: ssm-approve
    text: The Systems Manager Automation action aws:approve pauses a runbook until designated principals approve or reject, with a default timeout of 7 days and a maximum of 30.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html
cards:
  - id: step-functions-083
    q: A Step Functions process must wait several days for a person's decision without running compute meanwhile. Which design fits?
    a: "A **Standard workflow with `.waitForTaskToken`**.\nIt can wait up to a year, and billing follows transitions, not waiting time.\nDo not poll or keep a Lambda function running."
    facts: [pause-year, transition-billing]
  - id: step-functions-084
    q: Reviewers approve Step Functions tasks from a web application and have no AWS credentials. Who should call SendTaskSuccess?
    a: "The **approval application's backend**, on the reviewer's behalf.\nIt signs the reviewer in first, for example with a Cognito authorizer on API Gateway."
    facts: [approval-app, cognito-authorizer]
  - id: step-functions-085
    q: A Step Functions approval step may get no answer. What should happen when its timeout expires?
    a: "`Catch` the timeout and **escalate or reject**.\nDo not treat silence as approval."
    facts: [timeout-route]
    trap: true
  - id: step-functions-086
    q: An agent's risky tool calls go through a Step Functions approval, and reviewers approve everything without reading. What should change?
    a: "**Send only risky cases to people, with full context.**\nLet deterministic rules classify risk, and show the action, reasons, sources and effects."
    facts: [risk-tiers, review-context]
  - id: step-functions-087
    q: A new customer wants human review of low-confidence model predictions. Should the design start with Amazon A2I?
    a: "**No**. A2I is closed to new customers.\nBuild the review step yourself, for example with a Step Functions callback and a review application."
    facts: [a2i-closed, approval-app]
    trap: true
  - id: step-functions-088
    q: A Systems Manager Automation runbook must stop before a destructive step until an authorized person agrees. Is a Step Functions workflow needed?
    a: "**No**, use the **`aws:approve`** action.\nIt pauses the runbook for the named principals, 7 days by default and 30 at most."
    facts: [ssm-approve]
  - id: step-functions-089
    q: An auditor asks who approved a Step Functions action and what they saw. What should the approval application keep?
    a: "**A record with reviewer identity, times, the operation and the decision**, plus the context shown.\nS3 Object Lock can protect it from being changed."
    facts: [audit-fields, review-context, object-lock]
  - id: step-functions-090
    q: A Step Functions workflow waits for approval in one account, and a tool in a second account tries to return the task token. Does it work?
    a: "**No**.\nThe token must come back from a principal in the workflow's own account.\nPut the callback API there."
    facts: [token-account]
    trap: true
---
Some actions need a person to say yes first. A callback task holds the workflow until the answer arrives, while your application decides who may answer and what happens if nobody does.

### How it works

1. The workflow reaches a `.waitForTaskToken` task and stores the context for review.
2. A notification goes out by SNS, SES or a webhook.
3. The reviewer signs in to the approval application and reads the request.
4. The application calls `SendTaskSuccess` or `SendTaskFailure` with the token.
5. A `Choice` state follows the decision: approve, reject, or continue with edited values.
6. If time runs out, `Catch` escalates or blocks.

Keep the token on the server side and give the browser only a request ID. The sample with email links is a starting point, not an authorization design.

### Exam cues

- If the question says wait days for a person, think a Standard callback, because Express does not support callbacks.
- If it says only authorized approvers, think an authenticated API in front of the callback, because a link alone does not show who clicked.
- If it says a runbook needs approval, think `aws:approve`.
- If it says agent actions with side effects, think an approval gate before the tool runs, scoped by risk.

### Remember

- Wait limit: one year. Token returns from the same account.
- Timeout means escalate or block, never approve.
- `aws:approve`: 7 days default, 30 maximum.
- A2I: closed to new customers.

> **Trap:** An approval link sent by email proves only that someone had the link. Authenticate the approver.
