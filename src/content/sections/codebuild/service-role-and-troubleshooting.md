---
title: Service role and troubleshooting
level: associate
order: 100
facts:
  - id: role
    text: CodeBuild uses its service role for operations on the user behalf; grant only required
      permissions.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/setting-up-service-role.html
  - id: trust
    text: The service role trust policy must allow codebuild.amazonaws.com to assume the role.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/setting-up-service-role.html
  - id: pipeline-role-override
    text: A CodePipeline CodeBuild action can override the project service role with a role in the
      project's account; the role must trust codebuild.amazonaws.com.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodeBuild.html#action-reference-CodeBuild-config
  - id: pipeline-pass-role
    text: The identity creating or updating the pipeline and the CodePipeline service role both need
      iam:PassRole for a CodeBuild action service role override.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodeBuild.html#action-reference-CodeBuild-config
  - id: s3-read
    text: The service role can be granted s3:GetObject and s3:GetObjectVersion for required S3 objects.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/setting-up-service-role.html
  - id: logs-role
    text: CloudWatch logging permissions include logs:CreateLogGroup, logs:CreateLogStream, and
      logs:PutLogEvents.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/setting-up-service-role.html
  - id: build-details
    text: Build details are available in the console or with BatchGetBuilds.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/view-build-details.html
  - id: phase-details
    text: Build phase details include the phase type, status, and error contexts.
    source: https://docs.aws.amazon.com/codebuild/latest/APIReference/API_BuildPhase.html
  - id: logs
    text: CodeBuild builds can write logs to CloudWatch Logs and S3.
    source: https://docs.aws.amazon.com/codebuild/latest/APIReference/API_LogsConfig.html
  - id: endpoint-policy
    text: An S3 bucket policy can restrict requests to a particular VPC endpoint using aws:sourceVpce.
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html#bucket-policies-s3
  - id: artifact-write
    text: "For CodeBuild to put build output objects in an S3 bucket, its service role needs s3:PutObject on that bucket."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/tutorials-serverlessrepo-auto-publish.html
  - id: ecr-pull-role
    text: "For a cross-account ECR build image, CodeBuild must use its service role as image pull credentials."
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/sample-ecr.html
  - id: ecr-pull-access
    text: "The ECR repository needs added permissions when a CodeBuild project pulls its image with CODEBUILD credentials or uses an image from another account through its service role."
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/sample-ecr.html
  - id: debug-breakpoint
    text: "With session connections enabled, codebuild-breakpoint pauses a build for inspection through Systems Manager Session Manager."
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html
  - id: execution-timeout
    text: "CodeBuild stops an unfinished build when its build timeout expires."
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/create-project.html
  - id: queue-timeout
    text: "CodeBuild stops a build that remains queued beyond its queued timeout."
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/create-project.html
diagrams: []
cards:
  - id: codebuild-017
    q: Where should a team start when a CodeBuild build fails?
    a: Inspect build phase details and the configured CloudWatch Logs or S3 logs. Phase status and error
      context identify the failing operation; compare it with the service role permissions and
      network path.
    facts:
      - build-details
      - phase-details
      - logs
      - role
  - id: codebuild-021
    q: A CodeBuild build needs deployment scripts from private S3 without embedded access keys. What
      should the team configure?
    a: Grant its service role `s3:GetObject` and `s3:GetObjectVersion` for the required objects. If the
      bucket restricts access with `aws:sourceVpce`, the build must use the permitted VPC endpoint.
    facts:
      - role
      - s3-read
      - endpoint-policy
    trap: true
  - id: codebuild-046
    q: A shared CodeBuild project needs a separate least-privilege role for each CodePipeline pipeline.
      How can the pipeline use an override role?
    a: Set `ServiceRoleArnOverride` on the CodeBuild action. The role must be in the project account
      and trust CodeBuild; both the pipeline editor and pipeline service role need `iam:PassRole`.
    facts:
      - pipeline-role-override
      - pipeline-pass-role
  - id: codebuild-064
    q: "A CodeBuild project cannot upload its output to an S3 bucket. Which identity and permission should be checked?"
    a: "Check the CodeBuild service role for permission to write the output objects to the bucket."
    facts: [artifact-write]
  - id: codebuild-065
    q: "Which image pull credentials should a CodeBuild project use for a cross-account private ECR build image?"
    a: "Select SERVICE_ROLE and grant the role access to the ECR repository."
    facts: [ecr-pull-role, ecr-pull-access]
  - id: codebuild-067
    q: "How can a developer inspect a paused CodeBuild container?"
    a: "Enable session connections and insert codebuild-breakpoint, then connect with Systems Manager Session Manager."
    facts: [debug-breakpoint]
  - id: codebuild-068
    q: "What do the CodeBuild build timeout and queued timeout control?"
    a: "The build timeout stops an unfinished build. The queued timeout stops a build that waits too long to start."
    facts: [execution-timeout, queue-timeout]
---
The CodeBuild service role is the permission identity used for operations CodeBuild performs on your behalf. Troubleshooting starts by finding the failed phase, then checking its permissions and network access.

### How it works

1. Allow `codebuild.amazonaws.com` to assume the service role through its trust policy, the policy naming who may use the role. Grant only the required permissions.
2. Open the build details in the console or call `BatchGetBuilds`. Inspect phase type, status, and error context alongside CloudWatch Logs or S3 logs.
3. For S3 reads, inspect `s3:GetObject` and `s3:GetObjectVersion` on the required objects. If the bucket requires `aws:sourceVpce`, use that permitted VPC endpoint. For CloudWatch logging, inspect `logs:CreateLogGroup`, `logs:CreateLogStream`, and `logs:PutLogEvents`.
4. For a shared project, a CodePipeline action can override its service role with a role in the project account. The pipeline editor and pipeline service role both need `iam:PassRole`, and the override role must trust CodeBuild.

### Exam cues


- If the question says inspect a paused CodeBuild container, think a breakpoint and enabled session connections, because Session Manager can connect to the paused build.
- If the question says a CodeBuild request expires before starting, think queued timeout, because it measures time waiting for a build to begin.
- If the question says CodeBuild cannot upload an S3 artifact, think service role S3 write access, because CodeBuild uses that role for the upload.
- If the question says a CodeBuild build image is in another account, think SERVICE_ROLE image pull credentials and repository access, because the service role pulls that image.
- If the question says a build cannot read private S3 scripts, think the CodeBuild service role and bucket restrictions, because that role authorizes the read and an endpoint restriction also controls its path.
- If the question says shared CodeBuild projects need separate pipeline permissions, think `ServiceRoleArnOverride`, because each pipeline can pass its own scoped role.

### Remember

- Service role trust principal: `codebuild.amazonaws.com`.
- Override role: in the project account, trusts CodeBuild, and `iam:PassRole` is needed by the pipeline editor and pipeline service role.

> **Trap:** Adding permissions to a developer identity does not add them to the CodeBuild service role. Inspect the identity actually used by the build.
