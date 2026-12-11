---
title: "PLACEHOLDER codebuild/operations-in-depth"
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
