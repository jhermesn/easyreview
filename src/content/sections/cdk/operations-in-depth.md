---
title: Deployment operations
level: professional
order: 100
facts:
  - id: execution
    text: CloudFormationExecutionRole is the service role CloudFormation uses to provision resources.
    source: https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html#bootstrapping-env-default
  - id: deployment
    text: DeploymentActionRole is assumed by the CDK CLI for deployment and can be assumed across
      accounts.
    source: https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html#bootstrapping-env-default
  - id: files
    text: FilePublishingRole uploads and deletes file assets in the bootstrap S3 bucket.
    source: https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html#bootstrapping-env-default
  - id: images
    text: ImagePublishingRole publishes image assets to the bootstrap ECR repository.
    source: https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html#bootstrapping-env-default
  - id: lookup
    text: LookupRole grants read-only access for context lookups.
    source: https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html#bootstrapping-env-default
  - id: scale
    text: cdk bootstrap --show-template exports the bootstrap template for deployment with
      CloudFormation tools such as StackSets or Control Tower.
    source: https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html#bootstrapping-howto
  - id: protect
    text: Deleting a bootstrap stack breaks its pipeline and has no general recovery solution.
    source: https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html#bootstrapping-env-pipelines
  - id: termination
    text: --termination-protection protects the bootstrap stack against accidental deletion.
    source: https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html#bootstrapping-env-pipelines
  - id: updates
    text: Re-running cdk bootstrap upgrades the bootstrap stack if needed and otherwise makes no change.
    source: https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html#bootstrapping-env-when
  - id: lifecycle
    text: The synthesis lifecycle is construction, preparation with Aspects, validation, then synthesis
      triggered by app.synth().
    source: https://docs.aws.amazon.com/cdk/v2/guide/deploy.html#deploy-how-synth
  - id: runtime
    text: The CDK app has exited before CloudFormation deployment starts.
    source: https://docs.aws.amazon.com/cdk/v2/guide/deploy.html#deploy-how-deploy
  - id: custom-resource
    text: Deploy-time code can be represented by a CloudFormation custom resource.
    source: https://docs.aws.amazon.com/cdk/v2/guide/deploy.html#deploy-how-deploy
  - id: alarm-limit
    text: --rollback-trigger-alarm-arns accepts up to 5 CloudWatch metric alarms.
    source: https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-deploy.html#ref-cli-cmd-deploy-options
  - id: alarms
    text: An alarm entering ALARM during rollback monitoring causes CloudFormation to roll back the
      deployment.
    source: https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-deploy.html#ref-cli-cmd-deploy-options
  - id: monitoring
    text: --monitoring-time-minutes accepts whole numbers from 0 to 180 when used with rollback trigger
      alarms.
    source: https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-deploy.html#ref-cli-cmd-deploy-options
  - id: monitoring-default
    text: The monitoring-time default is 0, so alarms are monitored only during deployment.
    source: https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-deploy.html#ref-cli-cmd-deploy-options
  - id: bootstrap-boundary
    text: "cdk bootstrap --custom-permissions-boundary attaches a permissions boundary to the CloudFormationExecutionRole, which limits what CDK deployments can do."
    source: https://docs.aws.amazon.com/cdk/v2/guide/customize-permissions-boundaries.html
  - id: app-boundary
    text: "The CDK PermissionsBoundary class applies a permissions boundary by default to the IAM roles and users created in a scope such as an app or a stage."
    source: https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.PermissionsBoundary.html
cards:
  - id: cdk-007
    q: What are the five default AWS CDK bootstrap roles used for?
    a: "CloudFormationExecutionRole: provision resources. DeploymentActionRole: submit deployments.
      FilePublishingRole: S3 assets. ImagePublishingRole: ECR assets. LookupRole: read-only context
      lookups."
    facts:
      - execution
      - deployment
      - files
      - images
      - lookup
  - id: cdk-012
    q: Many AWS accounts need identical CDK bootstrap resources. How can a team distribute the template
      and protect the stacks?
    a: Export it with cdk bootstrap --show-template and deploy with StackSets or Control Tower. Enable
      --termination-protection and upgrade existing stacks rather than deleting them.
    facts:
      - scale
      - protect
      - termination
      - updates
  - id: cdk-002
    q: What are the AWS CDK synthesis lifecycle phases, and when does deployment start?
    a: Construction, preparation with Aspects, validation, then synthesis. The CDK app exits before
      CloudFormation deployment; deploy-time code can use a custom resource.
    facts:
      - lifecycle
      - runtime
      - custom-resource
  - id: cdk-022
    q: An AWS CDK team wants CloudFormation to roll back when application alarms fire. Which deployment
      options apply?
    a: Use --rollback-trigger-alarm-arns with up to 5 metric alarms. Set --monitoring-time-minutes from
      0 to 180 for monitoring after completion; the default is 0.
    facts:
      - alarm-limit
      - alarms
      - monitoring
      - monitoring-default
  - id: cdk-060
    q: "How can a platform team limit what AWS CDK deployments may do in an account, whatever a developer writes in the app?"
    a: "Bootstrap the account with `--custom-permissions-boundary`.\nThe boundary is attached to the CloudFormation execution role that provisions the resources."
    facts: [bootstrap-boundary]
---
AWS CDK deployment operations involve bootstrap roles, synthesis and CloudFormation monitoring. Knowing which role or phase handles each task helps diagnose deployment issues and protect pipelines.

### How it works

1. Export the bootstrap template with `cdk bootstrap --show-template` for deployment with CloudFormation tools such as StackSets or Control Tower. Enable `--termination-protection` and re-run `cdk bootstrap` when an upgrade is needed.
2. The CDK app goes through construction, preparation with Aspects, validation and synthesis triggered by `app.synth()`. The app exits before CloudFormation deployment starts.
3. The CDK CLI assumes `DeploymentActionRole` for deployment, including across accounts. CloudFormation uses `CloudFormationExecutionRole` to provision resources.
4. `FilePublishingRole` uploads and deletes file assets in the bootstrap S3 bucket, `ImagePublishingRole` publishes image assets to the bootstrap ECR repository, and `LookupRole` provides read-only access for context lookups.
5. Configure `--rollback-trigger-alarm-arns` and `--monitoring-time-minutes` to monitor CloudWatch metric alarms. An alarm entering ALARM during rollback monitoring causes CloudFormation to roll back the deployment.

### Exam cues

- If the question says many accounts need bootstrap resources, think export the template for StackSets or Control Tower, because CloudFormation tools can deploy it.
- If the question says code must run during deployment, think a CloudFormation custom resource, because the CDK app has already exited.
- If the question says an application alarm should trigger rollback, think rollback trigger alarms and a monitoring period, because CloudFormation rolls back when an alarm enters ALARM during monitoring.

### Remember

- Rollback triggers accept up to 5 CloudWatch metric alarms.
- The monitoring period accepts whole minutes from 0 to 180. The default is 0, which monitors alarms only during deployment.
- Re-running `cdk bootstrap` upgrades the stack if needed and otherwise makes no change.
- `--custom-permissions-boundary` limits the CloudFormation execution role.

> **Trap:** Do not delete a bootstrap stack to upgrade it. Deletion breaks its pipeline and has no general recovery solution. Use termination protection against accidental deletion.
