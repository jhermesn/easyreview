---
title: Cross-Region actions
level: professional
order: 100
facts:
  - id: regional-action
    text: A cross-Region action runs an AWS action provider in a Region different from the pipeline
      Region.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-create-cross-region.html#actions-create-cross-region
  - id: regional-buckets
    text: A pipeline needs an artifact bucket in its own Region and in every Region where it runs an
      action.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-create-cross-region.html#actions-create-cross-region
  - id: regional-owner
    text: The artifact bucket and encryption key for a cross-Region action must be in that action Region
      and the pipeline account.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-create-cross-region.html#actions-create-cross-region
  - id: regional-stores
    text: Use the artifactStores mapping to configure Region-specific artifact stores.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-create-cross-region.html#actions-create-cross-region-cli
  - id: regional-copy
    text: CodePipeline copies only the input artifacts needed by a cross-Region action from the pipeline
      Region to the action Region.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-create-cross-region.html#actions-create-cross-region
  - id: regional-restrictions
    text: Source, third-party, and custom actions cannot be cross-Region.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-create-cross-region.html#actions-create-cross-region
  - id: regional-pipeline
    text: Adding a cross-Region action does not move the pipeline or its change detection resources to
      another Region.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-create-cross-region.html#actions-create-cross-region
  - id: regional-lambda-result
    text: For a cross-Region Lambda action, send PutJobSuccessResult or PutJobFailureResult to the
      Lambda function Region.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-create-cross-region.html#actions-create-cross-region
  - id: console-default-buckets
    text: "A pipeline created in the CodePipeline console gets default artifact buckets in the Regions that have actions; with the CLI, CloudFormation or an SDK you supply an artifact bucket for each of those Regions."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-create-cross-region.html
  - id: service-role-buckets
    text: "The policy of the pipeline service role must allow it to read and write objects in the artifact buckets that the pipeline uses, so each new Region adds a bucket to that policy."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/how-to-custom-role.html#how-to-custom-role-policy
diagrams:
  - id: pipeline-regional-artifacts
    title: CodePipeline copies inputs to the action Region
    width: 1000
    height: 260
    nodes:
      - id: home
        label: Artifact bucket
        icon: res-simple-storage-service-bucket
        x: 40
        y: 90
        w: 180
        h: 86
        tone: storage
        sub: pipeline Region
      - id: remote
        label: Artifact bucket
        icon: res-simple-storage-service-bucket
        x: 400
        y: 90
        w: 180
        h: 86
        tone: storage
        sub: action Region
      - id: deploy
        label: Deploy action
        icon: codedeploy
        x: 760
        y: 90
        w: 180
        h: 86
        tone: devtools
        sub: action Region
    edges:
      - from: home
        to: remote
        step: 1
        label: copy inputs
      - from: remote
        to: deploy
        step: 2
        label: read inputs
    steps:
      - CodePipeline copies the action input artifacts into the action Region bucket.
      - The cross-Region action uses its regional artifact store.
cards:
  - id: codepipeline-013
    q: A CodePipeline pipeline must deploy through actions in another Region. What artifact storage is
      required?
    a: Provide an artifact bucket and encryption key in each action Region, in the pipeline account, and
      configure `artifactStores`. CodePipeline copies the cross-Region action input artifacts there.
    facts:
      - regional-buckets
      - regional-owner
      - regional-stores
      - regional-copy
  - id: codepipeline-049
    q: "A CodePipeline deploys workloads in multiple Regions. Where must it have artifact buckets?"
    a: "In the pipeline Region and in every Region where it runs an action."
    facts:
      - regional-buckets
  - id: codepipeline-050
    q: Which CodePipeline action types cannot be cross-Region?
    a: Source, third-party, and custom actions.
    facts:
      - regional-restrictions
  - id: codepipeline-059
    q: "A team defines a CodePipeline pipeline with a cross-Region action in AWS CloudFormation. What must it provide that the console would have created for it?"
    a: "An artifact bucket in each Region where the pipeline has actions."
    facts: [console-default-buckets]
  - id: codepipeline-086
    q: "A cross-Region action is added to an AWS CodePipeline pipeline with an artifact bucket in the new Region, and the action fails with an S3 access error. What was forgotten?"
    a: "**The pipeline service role policy.** It must allow read and write on the new artifact bucket too, plus use of the KMS key that encrypts it."
    facts: [service-role-buckets, regional-owner]
---
A cross-Region action lets a pipeline deploy or run other supported AWS actions outside its home Region. CodePipeline moves the required input files to a regional artifact store, the S3 location holding action files.

### How it works

1. Keep an artifact bucket in the pipeline Region.
2. Provide a bucket and encryption key in each action Region. Those resources belong to the pipeline account.
3. Declare regional stores in `artifactStores` and configure the action's Region.
4. CodePipeline copies that action's input artifacts to its regional bucket before running it.
5. The pipeline and change detection resources remain in their original Region.

### Exam cues

- If the question says a pipeline with cross-Region actions is defined in CloudFormation or the CLI, think an artifact bucket per action Region, because only the console creates them for you.
- If the question says deploy to multiple Regions from one pipeline, think regional artifact buckets and keys, because each action needs its inputs in its own Region.
- If the question says a cross-Region Lambda result never completes the job, think the function's Region, because its result must go to that Region's CodePipeline endpoint.

### Remember

- Artifact storage: pipeline Region plus each action Region, in the pipeline account.
- Only the cross-Region action's input artifacts are copied for that action.
- Source, third-party, and custom actions cannot be cross-Region.
- Add each new artifact bucket to the pipeline service role policy.

> **Trap:** A bucket in the pipeline Region alone is insufficient for a deployment action in another Region. Adding that action also does not relocate the pipeline.
