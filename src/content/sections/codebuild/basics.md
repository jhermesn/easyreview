---
title: "CodeBuild basics"
level: foundational
order: 5
facts:
  - id: build
    text: "AWS CodeBuild is a fully managed build service that compiles source code, runs unit tests and produces deployable artifacts, with no build servers to manage."
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html#welcome
  - id: auto-scale
    text: "CodeBuild automatically scales to meet build demand."
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html
  - id: parallel-builds
    text: "CodeBuild runs builds concurrently when possible, subject to concurrency limits."
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/builds-working.html
  - id: build-minutes
    text: "With CodeBuild you pay only for the build minutes you use, so there is no charge for a build server that waits for work."
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html
cards:
  - id: codebuild-062
    q: "A team wants to compile code and run unit tests on each commit without managing build servers. Which service fits?"
    a: "AWS CodeBuild."
    facts: [build]
  - id: codebuild-069
    q: "Can AWS CodeBuild run multiple builds at the same time?"
    a: "Yes. Builds run concurrently when possible, subject to concurrency limits."
    facts: [parallel-builds]
  - id: codebuild-070
    q: "A self-managed build server runs all day but builds only a few times. How does AWS CodeBuild change the cost?"
    a: "You pay only for the **build minutes** used, with no server to run between builds."
    facts: [build-minutes, build]
---
AWS CodeBuild compiles and tests code on demand.

### How it works

1. A build starts from source code.
2. CodeBuild runs the build and test commands.
3. It produces artifacts ready to deploy.

### Exam cues

- If the question says several CodeBuild jobs should run at once, think concurrent builds, because CodeBuild scales automatically and runs builds in parallel within its limits.
- If the question says compile and test code without build servers, think CodeBuild.

### Remember

- Fully managed builds.
- Pay for build minutes used.

> **Trap:** CodeBuild builds; CodePipeline orchestrates the whole release.
