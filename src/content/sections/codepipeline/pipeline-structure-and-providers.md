---
title: Pipeline structure and action providers
level: associate
order: 15
facts:
  - id: two-stages
    text: "A CodePipeline pipeline has at least two stages, and at least one of them has an action that is not a source action."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipeline-requirements.html#pipeline.stages
  - id: source-stage
    text: "The first stage holds one or more source actions and nothing else, and no later stage can hold a source action."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipeline-requirements.html#pipeline.stages
  - id: one-branch
    text: "A CodeCommit source action watches one repository and one branch, set in `RepositoryName` and `BranchName`."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodeCommit.html#action-reference-CodeCommit-config
  - id: categories
    text: "Action categories include source, build, test, deploy, approval and invoke, and each category has its own list of providers."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/actions.html
  - id: deploy-providers
    text: "Deploy providers include CodeDeploy, Amazon ECS, Amazon EKS, Amazon EC2, Amazon S3, Elastic Beanstalk, AWS AppConfig, Service Catalog, CloudFormation and CloudFormation StackSets."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/integrations-action-type.html#integrations-deploy
  - id: s3-deploy
    text: "The S3 deploy action writes files to a bucket for static website hosting or archive, and its Extract setting decides if the files are unzipped first."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-S3Deploy.html
  - id: v2-deploy
    text: "The Amazon EKS deploy action is available only in V2 pipelines."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-EKS.html
  - id: v2-ec2-deploy
    text: "The Amazon EC2 deploy action works only in V2 pipelines."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-EC2Deploy.html
  - id: commands
    text: "The Commands action, in V2 pipelines only, runs shell commands without a CodeBuild project of your own."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-Commands.html
  - id: jenkins
    text: "CodePipeline can use an existing Jenkins project for build or test actions, with the CodePipeline Plugin for Jenkins installed on each Jenkins instance."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/integrations-action-type.html#integrations-build-jenkins
  - id: jenkins-access
    text: "AWS advises a dedicated IAM user or role for the permissions between Jenkins and CodePipeline; on EC2, an instance role does this."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/tutorials-four-stage-pipeline.html#tutorials-four-stage-pipeline-prerequisites
  - id: eks-private
    text: "The EKS deploy action works with public and private clusters. You can give it the subnets and security groups of the cluster VPC, and it installs a Helm chart or Kubernetes manifests."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-EKS.html
cards:
  - id: codepipeline-077
    q: "A CodePipeline pipeline must fetch a second repository in the middle of the release. Can a source action go in the third stage?"
    a: "**No.** Source actions are allowed only in the first stage.\nPut both source actions there and pass the second artifact to the later stage."
    trap: true
    facts: [source-stage]
  - id: codepipeline-078
    q: "What is the smallest valid AWS CodePipeline pipeline?"
    a: "**Two stages:** a first stage with only source actions, and one with another kind of action, such as build or deploy."
    facts: [two-stages, source-stage]
  - id: codepipeline-079
    q: "A team keeps `develop` and `main` in one AWS CodeCommit repository and releases each to a different environment. How should CodePipeline be set up?"
    a: "**One pipeline per branch.**\nA CodeCommit source action watches a single branch, so each flow has its own source action."
    facts: [one-branch]
  - id: codepipeline-080
    q: "A static website is built by AWS CodeBuild and must be published to an Amazon S3 bucket. Does CodePipeline need AWS CodeDeploy for that?"
    a: "**No.** Use the S3 deploy action with Extract enabled, so the files are unzipped in the bucket.\nCodePipeline has its own deploy actions for several services."
    trap: true
    facts: [s3-deploy, deploy-providers]
  - id: codepipeline-081
    q: "A company has tested build jobs in Jenkins and wants AWS CodePipeline to run the release. How does it keep the jobs?"
    a: "**Add Jenkins as the build or test action provider.**\nInstall the CodePipeline Plugin for Jenkins on each Jenkins instance and give it AWS permissions through a role."
    facts: [jenkins, jenkins-access]
  - id: codepipeline-082
    q: "A CodePipeline stage only has to run two shell commands. What avoids creating an AWS CodeBuild project?"
    a: "**The Commands action in a V2 pipeline.**"
    facts: [commands]
  - id: codepipeline-083
    q: "An older V1 CodePipeline pipeline must deploy manifests with the Amazon EKS deploy action. What has to change first?"
    a: "**The pipeline type.** The EKS and EC2 deploy actions need a V2 pipeline."
    facts: [v2-deploy, v2-ec2-deploy]
  - id: codepipeline-092
    q: "CodePipeline must deploy a Helm chart to an Amazon EKS cluster that has only a private endpoint. Do you need a public endpoint or a CodeBuild project?"
    a: "No. The EKS deploy action supports private clusters.\nUse a V2 pipeline and give the action the subnets and security groups of the cluster VPC."
    trap: true
    facts: [eks-private, v2-deploy]
---
A pipeline is a list of stages, and each stage holds actions. An action has a category, such as build or deploy, and a provider that does the work. Many releases need only the providers that CodePipeline already has.

### How it works

1. The first stage gets the source: a repository branch, an S3 object or an image.
2. Later stages build, test, ask for approval and deploy, each with a provider.
3. Artifacts from the source stage are available to the later stages.

| Need | Provider |
|---|---|
| Containers built and run with your own buildspec | CodeBuild |
| A few shell commands, no build project | Commands (V2) |
| Existing Jenkins jobs | Jenkins with the CodePipeline plugin |
| Static files to a bucket | S3 deploy |
| Rollout to EC2, on-premises servers or Lambda with traffic control | CodeDeploy |
| Web application on a managed platform | Elastic Beanstalk |
| New version of a catalog product | Service Catalog |
| Infrastructure stacks in one account, or in many | CloudFormation, or CloudFormation StackSets |

### Exam cues

- If the question says keep existing Jenkins builds under a managed pipeline, think Jenkins as an action provider, because CodePipeline starts the jobs through its plugin.
- If the question says publish static files after a build, think S3 deploy action, because no CodeDeploy setup is needed.
- If the question says one CodeCommit repository with a branch per environment, think one pipeline per branch, because a CodeCommit source action names one branch.

### Remember

- At least two stages; source actions only in the first.
- EC2 deploy, EKS deploy and Commands actions need a V2 pipeline.
- The EKS deploy action reaches private clusters through the subnets and security groups you name.

> **Trap:** Not every deployment needs CodeDeploy. CodePipeline deploys directly to S3, ECS, EKS, Elastic Beanstalk, Service Catalog and CloudFormation.
