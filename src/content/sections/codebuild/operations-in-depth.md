---
title: Local runs, metrics and build events
level: professional
order: 110
facts:
  - id: local-agent
    text: The CodeBuild local agent runs builds locally using Docker and requires Git and Docker.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/use-codebuild-agent.html
  - id: local-run
    text: The local build script selects a container image and artifact output directory and can select
      a source directory.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/use-codebuild-agent.html#use-codebuild-agent.run-agent
  - id: metrics
    text: CloudWatch exposes build counts, successes, failures, and build duration.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/monitoring-builds.html
  - id: project-metrics
    text: The ProjectName CloudWatch dimension selects project metrics; omitting dimensions selects
      account metrics.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/monitoring-builds.html
  - id: metric-names
    text: FailedBuilds counts client-error or timeout failures and Duration measures build durations in
      seconds.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/cloudwatch_metrics-codebuild.html
  - id: state-events
    text: CodeBuild sends CodeBuild Build State Change and CodeBuild Build Phase Change events directly
      to EventBridge.
    source: https://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-codebuild.html
cards:
  - id: codebuild-042
    q: A team wants to reproduce a CodeBuild build on a developer machine to diagnose build commands.
      Which tool fits?
    a: The CodeBuild local agent. Install Git and Docker, select the build image, and run the local
      build script with source and output locations.
    facts:
      - local-agent
      - local-run
  - id: codebuild-043
    q: A team needs to compare CodeBuild failures and build duration for one project over time. What
      should it inspect?
    a: CloudWatch metrics with the `ProjectName` dimension, including `FailedBuilds` and `Duration`.
      Omitting dimensions selects account metrics.
    facts:
      - metrics
      - project-metrics
      - metric-names
  - id: codebuild-044
    q: Which CodeBuild event can EventBridge match to react to a build result?
    a: "`CodeBuild Build State Change`. CodeBuild also sends `CodeBuild Build Phase Change` events for
      phase transitions."
    facts:
      - state-events
---
CodeBuild gives you three ways to see and reproduce what builds do: a local agent that runs a build on your own machine, CloudWatch metrics that track results over time, and EventBridge events that announce each build's progress. Use the agent to debug commands, metrics to spot trends, and events to automate a reaction.

### How it works

1. To reproduce a build locally, install Git and Docker and use the CodeBuild local agent. It runs builds with Docker.
2. Run the local build script. It selects the container image and the artifact output directory, and it can also select a source directory.
3. For trends, read the CloudWatch metrics CodeBuild publishes: build counts, successes, failures, and build duration.
4. Select project metrics with the `ProjectName` dimension. Leave out the dimensions to get account-wide metrics.
5. `FailedBuilds` counts failures caused by client errors or timeouts. `Duration` measures build time in seconds.
6. To react to a build, match events in EventBridge. CodeBuild sends `CodeBuild Build State Change` and `CodeBuild Build Phase Change` events directly to it.

### Exam cues

- If the question says developers need to reproduce build commands on their own machines, think the CodeBuild local agent, because it runs builds locally with Docker.
- If the question says failures or build time for one project are rising, think CloudWatch metrics with `ProjectName`, `FailedBuilds` and `Duration`, because they record results and timing over time.
- If the question says an account-wide view of builds is needed, think CloudWatch metrics with no dimensions, because omitting them selects account metrics.
- If the question says something must happen when a build finishes or changes phase, think EventBridge, because CodeBuild sends state and phase change events straight to it.

### Remember

- Local agent prerequisites: Git and Docker.
- `ProjectName` selects one project; no dimensions selects the account.
- `FailedBuilds` counts client-error or timeout failures.
- `Duration` is in seconds.
- Events: `CodeBuild Build State Change` for results, `CodeBuild Build Phase Change` for phase transitions.

> **Trap:** Phase change events are not the build result event. To react to a build's outcome, match `CodeBuild Build State Change`.
