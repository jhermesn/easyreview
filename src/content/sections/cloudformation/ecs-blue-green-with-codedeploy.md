---
title: ECS blue/green from a CloudFormation template
level: professional
order: 185
facts:
  - id: hook-and-transform
    text: "To run an ECS blue/green deployment through CodeDeploy from a stack, the template needs the AWS::CodeDeployBlueGreen transform and a Hooks section with an AWS::CodeDeploy::BlueGreen hook."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/blue-green.html
  - id: green-start
    text: "A stack update that replaces the task definition or the task set starts the green deployment. CloudFormation creates the green resources, shifts traffic and then deletes the blue ones."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/about-blue-green-deployments.html#blue-green-how-it-works
  - id: separate-updates
    text: "Changes that start a green deployment and changes to other resources must go in separate stack updates."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/blue-green-considerations.html
  - id: routing-types
    text: "The hook shifts traffic with AllAtOnce, TimeBasedCanary or TimeBasedLinear. Without a choice it uses a canary with a 15% first step and a five-minute bake time."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/blue-green-hook-syntax.html#cfn-blue-green-hook-properties
  - id: canary-values
    text: "For TimeBasedCanary, StepPercentage is the share of traffic in the first of two shifts, and BakeTimeMins is the wait before the second."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/blue-green-hook-syntax.html#cfn-blue-green-hook-properties
  - id: linear-values
    text: "For TimeBasedLinear, StepPercentage is the share that moves in each step and BakeTimeMins is the wait between steps. The step must be at least 14%."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/blue-green-hook-syntax.html#cfn-blue-green-hook-properties
  - id: failure-rollback
    text: "If an error happens before the green deployment is complete, CloudFormation returns the stack to its state from before the deployment."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/about-blue-green-deployments.html#blue-green-how-it-works
  - id: feature-limits
    text: "A template with this hook cannot declare outputs, use Fn::ImportValue, import resources or include nested stacks, and it can target only one ECS service."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/blue-green-considerations.html
  - id: cancel-place
    text: "To stop a green deployment in progress, cancel the stack update in CloudFormation, not in CodeDeploy or ECS."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/blue-green-considerations.html
cards:
  - id: cloudformation-277
    q: "An ECS service is managed only through CloudFormation and needs blue/green deployments through CodeDeploy. What must the template contain?"
    a: "- The `AWS::CodeDeployBlueGreen` transform.\n- An `AWS::CodeDeploy::BlueGreen` hook in the `Hooks` section.\nThe next update that replaces the task definition then starts the green deployment."
    facts: [hook-and-transform, green-start]
  - id: cloudformation-278
    q: "The CloudFormation blue/green hook for ECS must move traffic in equal parts of 20% every 10 minutes. Which settings do that?"
    a: "`TimeBasedLinear` with `StepPercentage: 20` and `BakeTimeMins: 10`.\n`TimeBasedCanary` has only two shifts: the first step, then all the rest."
    facts: [linear-values, canary-values]
  - id: cloudformation-279
    q: "A stack that uses the ECS blue/green hook gets one update with a new task definition and a change to an SQS queue. Why does CloudFormation reject it?"
    a: "A change that starts a green deployment cannot share an update with changes to other resources.\nRun two stack updates."
    trap: true
    facts: [separate-updates]
  - id: cloudformation-280
    q: "An ECS green deployment started by a CloudFormation stack update must stop. Where do you cancel it?"
    a: "In CloudFormation, by cancelling the stack update.\nDo not stop it in CodeDeploy or ECS. CloudFormation controls the whole operation."
    trap: true
    facts: [cancel-place]
  - id: cloudformation-281
    q: "A team wants the `AWS::CodeDeploy::BlueGreen` hook inside a nested stack whose parent reads its outputs. Does this design work?"
    a: "No. The hook does not support nested stacks, and its template cannot declare outputs.\nKeep the ECS service in its own stack."
    trap: true
    facts: [feature-limits]
  - id: cloudformation-282
    q: "What happens to a CloudFormation stack when an ECS green deployment fails before it is complete?"
    a: "CloudFormation rolls the stack back to its state before the deployment began.\nThe blue environment serves the traffic again."
    facts: [failure-rollback]
---

CloudFormation can run a blue/green deployment of an Amazon ECS service through CodeDeploy as part of a stack update. The stack describes the blue and green environments and how traffic moves, and an ordinary update starts the change.

### How it works

1. Add the `AWS::CodeDeployBlueGreen` transform and the `AWS::CodeDeploy::BlueGreen` hook to the template.
2. Create the stack. It creates only the blue environment.
3. Update the task definition. CloudFormation creates the green environment and shifts traffic with the routing type of the hook.
4. When the deployment is complete, CloudFormation deletes the blue resources.

| Routing type | Traffic shift |
| --- | --- |
| `AllAtOnce` | One shift |
| `TimeBasedCanary` | Two shifts, with `BakeTimeMins` between them |
| `TimeBasedLinear` | Equal steps of `StepPercentage`, with `BakeTimeMins` between steps |

### Exam cues

- If the question says ECS blue/green and everything in a CloudFormation template, think the CodeDeploy transform and hook, because they connect the stack update to the traffic shift.
- If the question says equal increments at a fixed interval, think `TimeBasedLinear`, because a canary moves the rest of the traffic in its second shift.

### Remember

- Default: a canary with a 15% first step and a five-minute bake time.
- `StepPercentage` must be 14 or more.
- Cancel in CloudFormation, not in CodeDeploy.

> **Trap:** Do not mix the new task definition with other resource changes in one stack update.
