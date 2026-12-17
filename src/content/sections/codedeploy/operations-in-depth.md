---
title: Deployment operations
level: professional
order: 120
facts:
  - id: half-nine-example
    text: For nine instances, HalfAtATime deploys to up to four together and requires at least five
      successes.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html#deployment-configurations-predefined
  - id: half-groups
    text: HalfAtATime counts instances across all Auto Scaling groups in the deployment group, not
      separately per Auto Scaling group.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html#deployment-configurations-predefined
  - id: restart-mode
    text: CreateDeployment RESTART mode restarts the last successful revision without downloading a new
      revision and supports only EC2/On-Premises in-place deployments.
    source: https://docs.aws.amazon.com/codedeploy/latest/APIReference/API_CreateDeployment.html#CodeDeploy-CreateDeployment-request-deploymentMode
  - id: restart-restrictions
    text: RESTART mode rejects a specified revision and updateOutdatedInstancesOnly set to true.
    source: https://docs.aws.amazon.com/codedeploy/latest/APIReference/API_CreateDeployment.html#CodeDeploy-CreateDeployment-request-deploymentMode
  - id: inplace-duration
    text: EC2/On-Premises in-place deployments using predefined configurations or custom configurations
      created in June 2023 or later have a 12-hour limit; older custom configurations have eight hours.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/limits.html
  - id: choose
    text: I will choose whether to reroute traffic waits for manual rerouting and marks the deployment
      Stopped if its wait expires.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-create-blue-green.html#deployment-groups-create-blue-green
  - id: alarm-poll-default
    text: ignorePollAlarmFailure defaults to false, stopping deployment if CodeDeploy cannot retrieve
      CloudWatch alarm status; true allows it to continue.
    source: https://docs.aws.amazon.com/codedeploy/latest/APIReference/API_AlarmConfiguration.html#CodeDeploy-Type-AlarmConfiguration-ignorePollAlarmFailure
  - id: alarm-override
    text: CreateDeployment can override a deployment group's alarm configuration, and the caller needs
      the UpdateDeploymentGroup IAM permission to specify the override.
    source: https://docs.aws.amazon.com/codedeploy/latest/APIReference/API_CreateDeployment.html#CodeDeploy-CreateDeployment-request-overrideAlarmConfiguration
  - id: manual
    text: Manual rollback creates a deployment using a previously deployed application revision.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html#deployments-rollback-and-redeploy-manual-rollbacks
cards:
  - id: codedeploy-046
    q: A CodeDeploy HalfAtATime deployment targets nine EC2 instances. How many can be updated together,
      and how many must succeed?
    a: Up to four in a batch; at least five must succeed. Batch size rounds down and the success
      requirement rounds up.
    facts:
      - half-nine-example
  - id: codedeploy-048
    q: A CodeDeploy HalfAtATime deployment targets two Auto Scaling groups. Is half the capacity
      preserved in each group?
    a: No. The calculation spans the whole deployment group, so a batch may be concentrated in one Auto
      Scaling group.
    trap: true
    facts:
      - half-groups
  - id: codedeploy-065
    q: A CodeDeploy EC2 in-place deployment must restart the last successful application revision
      without downloading a new bundle. Which deployment mode applies?
    a: Use RESTART. Do not supply a revision or set updateOutdatedInstancesOnly to true. RESTART is not
      supported for ECS or Lambda deployments.
    facts:
      - restart-mode
      - restart-restrictions
  - id: codedeploy-066
    q: An EC2 in-place CodeDeploy deployment uses a custom configuration created before June 2023 and
      exceeds eight hours. Why can it time out sooner than a newer configuration?
    a: Older custom configurations have an eight-hour limit. Custom configurations created in June 2023
      or later and predefined configurations have a 12-hour limit.
    facts:
      - inplace-duration
  - id: codedeploy-051
    q: A CodeDeploy EC2 blue/green deployment installed successfully but became Stopped without moving
      users. Which setting explains this?
    a: The manual traffic-rerouting wait expired. Choose whether to reroute traffic before that wait
      runs out.
    trap: true
    facts:
      - choose
  - id: codedeploy-063
    q: A CodeDeploy deployment cannot retrieve its CloudWatch alarm status. What happens by default,
      and which option allows it to continue?
    a: The deployment stops by default. Set ignorePollAlarmFailure to true to continue when alarm
      status cannot be retrieved.
    facts:
      - alarm-poll-default
  - id: codedeploy-064
    q: A CodeDeploy operator must deploy a known working revision while overriding a deployment group's
      CloudWatch alarm configuration. What permission is required for the override?
    a: The CreateDeployment caller also needs codedeploy:UpdateDeploymentGroup. Specify
      overrideAlarmConfiguration for that deployment.
    facts:
      - alarm-override
      - manual
---
CodeDeploy deployment operations control how releases proceed and how operators recover a previous revision. The configuration, deployment mode, traffic choice, and alarm settings each affect a different part of the release.

### How it works

1. For `HalfAtATime`, count instances across the deployment group, including all its Auto Scaling groups. With nine instances, CodeDeploy deploys to up to four together and requires at least five successes.
2. To restart the last successful revision without downloading a new one, use `RESTART` for an EC2/On-Premises in-place deployment. Do not specify a revision or set `updateOutdatedInstancesOnly` to true.
3. For an EC2 blue/green deployment, the manual rerouting choice waits for an operator. If the wait expires, CodeDeploy marks the deployment `Stopped`.
4. If CodeDeploy cannot retrieve CloudWatch alarm status, it stops the deployment by default. Set `ignorePollAlarmFailure` to true to let it continue.
5. For manual rollback, create a deployment using a previously deployed revision. To override the deployment group's alarm configuration in `CreateDeployment`, the caller also needs `codedeploy:UpdateDeploymentGroup`.

### Exam cues

- If the question says nine instances use `HalfAtATime`, think up to four together and at least five successes, because the batch and success counts differ.
- If the question says restart the last successful revision without a download, think `RESTART`, because it supports EC2/On-Premises in-place deployments.
- If the question says a blue/green deployment stopped before traffic moved, think an expired manual rerouting wait, because CodeDeploy stops when that wait expires.
- If the question says deploy a previous revision with a different alarm configuration, think manual rollback with an alarm override, because `CreateDeployment` supports the override when the caller has the required permission.

### Remember

- `HalfAtATime` counts across the deployment group, not separately per Auto Scaling group.
- EC2/On-Premises in-place deployments have a 12-hour limit with predefined configurations and custom configurations created in June 2023 or later. Older custom configurations have an eight-hour limit.
- `ignorePollAlarmFailure` defaults to false. Set it to true to continue when alarm status is unavailable.

> **Trap:** `HalfAtATime` does not calculate half separately for each Auto Scaling group. `RESTART` also rejects a specified revision and `updateOutdatedInstancesOnly` set to true.
