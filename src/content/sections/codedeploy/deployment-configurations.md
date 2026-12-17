---
title: Deployment configurations
level: associate
order: 60
facts:
  - id: configuration
    text: An EC2/On-Premises deployment configuration controls rollout rules and required healthy
      instance counts.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html#deployment-configuration-server
  - id: default
    text: CodeDeployDefault.OneAtATime is the default EC2/On-Premises deployment configuration.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html#deployment-configuration-server
  - id: all
    text: CodeDeployDefault.AllAtOnce attempts all instances concurrently and succeeds if at least one
      instance succeeds.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html#deployment-configurations-predefined
  - id: half-batch
    text: CodeDeployDefault.HalfAtATime updates up to half the instances in each batch, rounding down.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html#deployment-configurations-predefined
  - id: half-success
    text: CodeDeployDefault.HalfAtATime succeeds when at least half the instances succeed, rounding up.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html#deployment-configurations-predefined
  - id: one
    text: CodeDeployDefault.OneAtATime deploys to one instance at a time and tolerates failure on the
      last instance when the group contains more than one instance.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html#deployment-configurations-predefined
  - id: single
    text: With a single instance, OneAtATime succeeds only if that instance deployment succeeds.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html#deployment-configurations-predefined
  - id: minimum
    text: Custom configurations specify minimum healthy hosts as an instance count or percentage.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations-create.html#deployment-configurations-create
  - id: zonal
    text: Zonal deployment requires a custom configuration and supports EC2 in-place deployments only,
      excluding on-premises and blue/green.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations-create.html#deployment-configurations-create
  - id: zone-monitor
    text: Zonal configurations can wait for a monitor duration after each zone; without one, deployment
      starts in the next zone immediately.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations-create.html#zonal-config
  - id: zone-rollback
    text: A zonal deployment rollback operates on random hosts rather than one zone at a time.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations-create.html#deployment-configurations-create
  - id: bluegreen-rate
    text: For EC2 blue/green, the configuration controls installation on replacements and the rate of
      registering replacements for traffic.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html#deployment-configurations-predefined
  - id: availability-zone
    text: An Availability Zone is a separate location within an AWS Region.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html#using-regions-availability-zones
  - id: group-concurrency
    text: A CodeDeploy deployment group permits one concurrent deployment.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/limits.html
cards:
  - id: codedeploy-005
    q: Which predefined EC2/On-Premises deployment configurations does CodeDeploy provide, and which is
      the default?
    a: CodeDeployDefault.AllAtOnce, CodeDeployDefault.HalfAtATime, and CodeDeployDefault.OneAtATime.
      OneAtATime is the default.
    facts:
      - default
      - all
      - half-batch
      - one
  - id: codedeploy-024
    q: "A CodeDeploy team wants to limit simultaneous changes by updating EC2 instances one at a time. Which built-in EC2/On-Premises deployment configuration fits?"
    a: "Use `CodeDeployDefault.OneAtATime`. It deploys to one instance at a time and is the default configuration."
    facts:
      - configuration
      - one
      - default
  - id: codedeploy-047
    q: "An EC2 CodeDeploy rollout must preserve a minimum number of healthy hosts while replacing instances. Which deployment setting controls that requirement?"
    a: "Set the minimum healthy hosts in a custom deployment configuration, using a count or percentage."
    facts:
      - configuration
      - minimum
  - id: codedeploy-067
    q: "What does a deployment configuration control during an EC2 blue/green CodeDeploy deployment?"
    a: "It controls installation on replacement instances and the rate at which replacements are registered for traffic."
    facts:
      - bluegreen-rate
revised:
  - date: 2026-12-16
    note: "The deployment cards now test rollout pace and minimum healthy host capacity."
    cards: [codedeploy-024, codedeploy-047]
---
A deployment configuration defines how quickly CodeDeploy updates instances and when it calls the release successful. Minimum healthy hosts means the number or percentage of instances that must stay available during deployment.

### How it works

1. Choose a predefined configuration or create one with a required healthy instance count or percentage.
2. CodeDeploy updates batches allowed by that configuration and evaluates its success rules.
3. For EC2 blue/green, apply the rules when installing on replacements and registering them with the load balancer.
4. If the rollout must progress by Availability Zone, a separate AWS location within a Region, use a custom zonal configuration. Optionally wait after each zone before progressing.

| EC2/On-Premises configuration | Deployment pace | Success rule |
|---|---|---|
| `CodeDeployDefault.AllAtOnce` | Attempt all at once | At least one succeeds |
| `CodeDeployDefault.HalfAtATime` | Up to half per batch, rounded down | At least half succeed, rounded up |
| `CodeDeployDefault.OneAtATime` | One instance at a time | All succeed, except a last-instance failure in a group with multiple instances |

### Exam cues

- If the question says protect each Availability Zone during an EC2 in-place release, think custom zonal configuration, because predefined configurations do not support it.
- If the question says minimize simultaneous updates, think OneAtATime, because it deploys to one instance at a time.

### Remember

- Default: `CodeDeployDefault.OneAtATime`.
- A single-instance deployment must succeed even with OneAtATime.
- Zonal configuration supports EC2 in-place deployments only.
- Without a zonal monitor duration, the next zone starts immediately.
- A deployment group permits one concurrent deployment.

> **Trap:** A successful AllAtOnce deployment can still contain failed instances. Its success threshold is one instance.

> **Trap:** Zonal rollback uses random hosts; it does not replay the deployment one zone at a time.
