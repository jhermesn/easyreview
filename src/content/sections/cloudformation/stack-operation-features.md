---
title: Choosing a stack operation feature
level: associate
order: 75
facts:
  - id: custom-resource-response
    text: "A custom resource provider must answer each request with SUCCESS or FAILED at the presigned S3 URL that CloudFormation sends. Without an answer the stack operation waits until the timeout and then fails."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html#how-custom-resources-work
  - id: service-timeout
    text: "A custom resource waits up to 3,600 seconds by default. ServiceTimeout sets a shorter limit, so a function that hangs fails the stack sooner."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html#response-timeout
  - id: git-sync
    text: "CloudFormation Git sync watches a connected repository for commits to two files, the stack template and a stack deployment file with the parameters, and updates the stack when either one changes."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync.html
  - id: git-sync-hosts
    text: "Git sync works with GitHub, GitHub Enterprise, GitLab, GitLab self-managed and Bitbucket repositories."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/git-sync.html
  - id: iac-generator
    text: "IaC generator scans the resources in a Region and builds a template from the ones you select, including resources that no stack manages. The template can then import them into a stack."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/generate-IaC.html
  - id: policy-update-only
    text: "A stack policy works only during stack updates. It guards chosen resources from accidental change and does not replace IAM permissions."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html
  - id: rollback-trigger
    text: "A rollback trigger names a CloudWatch alarm. If the alarm goes to ALARM during a stack create or update, or during the monitoring time after it, CloudFormation rolls back the whole operation."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html
  - id: monitoring-time
    text: "The monitoring time after a deployment is 0 minutes by default and 180 at most. In an update, CloudFormation removes the old resources only after it ends."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html
  - id: monitoring-without-trigger
    text: "A monitoring time with no rollback trigger only delays the removal of old resources. The team can use the wait to check the stack and cancel the operation by hand."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RollbackConfiguration.html#API_RollbackConfiguration_Contents
  - id: drift-explicit
    text: "Drift detection compares only property values that the template or its parameters set. A property left at its default is not checked, so write the value in the template to track it."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html#what-is-drift
  - id: drift-events
    text: "CloudFormation sends an event to Amazon EventBridge when a stack is created, updated, deleted or checked for drift. A rule can pass the event to a target such as a notification topic."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/eventbridge-integration.html#supported-events
  - id: termination-protection
    text: "With termination protection on a CloudFormation stack, an attempt to delete the stack fails and the stack stays unchanged."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html
cards:
  - id: cloudformation-284
    q: "A CloudFormation stack stays in progress for an hour and then fails at a Lambda-backed custom resource. The function had stopped with an error. What went wrong, and how do you fail faster?"
    a: "The function never sent SUCCESS or FAILED to the response URL.\nSend a response on every path, and set `ServiceTimeout` below its default of 3,600 seconds."
    facts: [custom-resource-response, service-timeout]
  - id: cloudformation-285
    q: "A team wants a CloudFormation stack to update when a commit to a GitHub branch changes the template, with no pipeline to maintain. Which feature fits?"
    a: "CloudFormation Git sync.\nIt watches the template and the stack deployment file in the repository and updates the stack when a commit changes one of them."
    facts: [git-sync, git-sync-hosts]
  - id: cloudformation-286
    q: "An account has many resources that were created by hand. Which CloudFormation feature writes a template for them?"
    a: "IaC generator. It scans the Region and builds a template from the resources you select.\nDrift detection is different: it checks resources that a stack already manages."
    trap: true
    facts: [iac-generator, drift-explicit]
  - id: cloudformation-287
    q: "A CloudFormation stack policy denies all updates to a database. An operator deletes the whole stack. Does the policy protect the database?"
    a: "No. A stack policy applies only during stack updates.\nTermination protection on the stack makes the deletion fail."
    trap: true
    facts: [policy-update-only, termination-protection]
  - id: cloudformation-288
    q: "A CloudFormation update must roll back by itself if errors rise in the 30 minutes after the deployment. What do you configure?"
    a: "A rollback trigger on a CloudWatch alarm, with a monitoring time of 30 minutes.\nThe old resources stay until that time ends."
    facts: [rollback-trigger, monitoring-time]
  - id: cloudformation-289
    q: "A CloudFormation update sets a monitoring time of 20 minutes but no rollback trigger. A CloudWatch alarm in the account fires during that time. What happens to the stack?"
    a: "Nothing automatic. CloudFormation watches only the alarms named as rollback triggers.\nThe wait delays the cleanup of old resources, so a person can still cancel the update."
    trap: true
    facts: [monitoring-without-trigger, rollback-trigger]
  - id: cloudformation-290
    q: "Someone changed a property of a resource by hand, and CloudFormation drift detection still reports IN_SYNC. The template does not mention the property. Why?"
    a: "Drift detection checks only values that the template or its parameters set.\nAdd the property to the template, even with its default value, to track it."
    trap: true
    facts: [drift-explicit]
  - id: cloudformation-272
    q: "Operators want a message when a drift check finishes on a CloudFormation stack. What sends it?"
    a: "An Amazon EventBridge rule that matches CloudFormation drift detection events and targets an SNS topic.\nCloudFormation publishes these events by itself, so no polling is needed."
    facts: [drift-events]
---

CloudFormation has several features around the basic create and update. Each one answers a different need.

### How it works

1. Start from the need in the first column below.
2. Check what the feature does not do before you choose it.

| Need | Feature | What it does not do |
| --- | --- | --- |
| Run your own code in a stack operation | Custom resource | Finish without a response from your code |
| Update a stack from a Git commit | Git sync | Build or test the application |
| Write a template for existing resources | IaC generator | Watch for later changes |
| Stop accidental updates of a resource | Stack policy | Block stack deletion or direct API calls |
| Roll back when an alarm fires | Rollback trigger | React to alarms that are not listed |
| Find changes made outside the stack | Drift detection | Correct the resource |

### Exam cues

- If the question says update the stack on every commit to the template, think Git sync, because it needs only a connected repository.
- If the question says bring resources created by hand under CloudFormation, think IaC generator and then an import, because it writes the template first.
- If the question says roll back when a metric gets worse after the deployment, think a rollback trigger with a monitoring time, because the alarm is watched after the resources are in place.
- If the question says a stack hangs on a custom resource, think a missing response, because CloudFormation waits for SUCCESS or FAILED.

### Remember

- `ServiceTimeout`: 3,600 seconds by default.
- Monitoring time: 0 to 180 minutes, 0 by default.
- Drift detection covers only properties set in the template or its parameters.

> **Trap:** A stack policy does not stop someone from deleting the stack or from changing the resource through its own API.
