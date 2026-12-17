---
title: AppSpec and file handling
level: associate
order: 20
facts:
  - id: ecs-network-optional
    text: An ECS AppSpec NetworkConfiguration is optional; when omitted, CodeDeploy uses the current ECS network settings.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-resources.html#reference-appspec-file-structure-resources-ecs
  - id: appspec
    text: An AppSpec file describes deployment resources or file installation and optional lifecycle
      hooks.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/application-specification-files.html#application-specification-files
  - id: server-format
    text: For a normal EC2/On-Premises deployment, AppSpec must be YAML named appspec.yml at the
      revision root.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file.html#appspec-reference-server
  - id: managed-format
    text: Lambda and ECS AppSpec files accept YAML or JSON and can be entered directly in the console.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/application-specification-files.html#application-specification-files
  - id: files-copy
    text: The EC2/On-Premises files section maps revision sources to instance destinations during
      Install.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-files.html#reference-appspec-file-structure-files
  - id: source-path
    text: A files source path is relative to the AppSpec file; destination is a fully qualified instance
      path.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-files.html#reference-appspec-file-structure-files
  - id: permissions
    text: EC2/On-Premises AppSpec can specify permissions for deployed files.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/application-specification-files.html#appspec-files-on-server-compute-platform
  - id: lambda-resource
    text: Lambda AppSpec resources specify the function name, alias, current version, and target version.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-resources.html#reference-appspec-file-structure-resources-lambda
  - id: ecs-resource
    text: ECS AppSpec resources specify the task definition ARN, container name, and container port.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-resources.html#reference-appspec-file-structure-resources-ecs
  - id: disallow
    text: DISALLOW is the default file_exists_behavior and fails on conflicting files outside the
      previous successful deployment.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-files.html#reference-appspec-file-structure-files
  - id: overwrite
    text: OVERWRITE replaces a conflicting file on the instance with the revision copy.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-files.html#reference-appspec-file-structure-files
  - id: retain
    text: RETAIN keeps the conflicting instance file and uses it in the deployment.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-files.html#reference-appspec-file-structure-files
  - id: cleanup
    text: Before redeployment, CodeDeploy uses its cleanup file to remove files it installed, but leaves
      files created by hook scripts.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html#deployments-rollback-and-redeploy-workflow
  - id: task-definition
    text: An ECS task definition describes how the application containers run.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-steps-ecs.html#deployment-steps-prerequisites-ecs
  - id: arn-definition
    text: An ARN uniquely identifies an AWS resource.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html#reference-arns
cards:
  - id: codedeploy-077
    q: What network settings does CodeDeploy use when an ECS AppSpec omits NetworkConfiguration?
    a: CodeDeploy uses the current ECS service network settings.
    facts: [ecs-network-optional]
  - id: codedeploy-012
    q: A CodeDeploy EC2 deployment finds a conflicting file that was not installed by the previous
      successful deployment. Which AppSpec setting controls the result?
    a: "Use `file_exists_behavior`: `DISALLOW` fails by default, `OVERWRITE` replaces the file, and
      `RETAIN` keeps the instance copy."
    facts:
      - disallow
      - overwrite
      - retain
  - id: codedeploy-014
    q: What AppSpec formats and locations does CodeDeploy support for EC2/On-Premises compared with
      Lambda and ECS?
    a: Normal EC2/On-Premises deployments require YAML named `appspec.yml` at the revision root. Lambda
      and ECS accept YAML or JSON, including console input.
    facts:
      - server-format
      - managed-format
  - id: codedeploy-041
    q: Does a CodeDeploy EC2 rollback delete files that a hook script created outside the installed
      revision files?
    a: No. The cleanup file tracks files CodeDeploy installed; script-created files need script logic to
      reconcile them.
    facts:
      - cleanup
---
An AppSpec file is CodeDeploy's deployment instruction file. It tells the service which resources to update or tells the instance agent which files to copy and which scripts to run.

### How it works

1. Package EC2/On-Premises content with a YAML file named `appspec.yml` at the revision root. Lambda and ECS also accept JSON and direct console input.
2. Describe what changes. EC2 uses `files` mappings and optional file permissions; Lambda names the function, alias, and versions; ECS names the task definition, container, and port. A task definition is the configuration used to run containers. Its ARN is its AWS resource identifier.
3. During EC2 `Install`, resolve each source relative to AppSpec and copy it to the fully qualified destination on the instance.
4. Apply `file_exists_behavior` to conflicting files outside the previous successful deployment.
5. On redeployment, remove files recorded in CodeDeploy's cleanup file. Hook scripts must handle the files they created themselves.

| AppSpec value | Conflicting file behavior |
|---|---|
| `DISALLOW` | Fail the deployment; default |
| `OVERWRITE` | Replace the instance file with the revision copy |
| `RETAIN` | Keep and use the instance copy |

### Exam cues

- If the question says an ECS AppSpec omits network settings, think current ECS settings, because NetworkConfiguration is optional.
- If the question says files already exist on a server being adopted into CodeDeploy, think file conflict behavior, because unmanaged files cause the default deployment to fail.
- If the question says a rollback left files created by a hook script, think the cleanup file, because CodeDeploy leaves hook-created files in place.

### Remember

- Normal EC2/On-Premises: YAML, `appspec.yml`, revision root.
- Lambda and ECS: YAML or JSON.
- File mappings apply to EC2/On-Premises, with `DISALLOW` as the default conflict policy.

> **Trap:** CodeDeploy's cleanup file does not remove files created by hook scripts.
