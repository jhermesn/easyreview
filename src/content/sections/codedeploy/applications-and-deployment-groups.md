---
title: Applications and deployment groups
level: associate
order: 10
facts:
  - id: agent-user-data
    text: EC2 user data can install the CodeDeploy agent on instances in an Auto Scaling group.
    source: https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.aws_codedeploy.ServerDeploymentGroupProps.html#installagent
  - id: launch-template-user-data
    text: An EC2 launch template can supply user data to an instance.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-properties-ec2-launchtemplate-launchtemplatedata.html#cfn-ec2-launchtemplate-launchtemplatedata-userdata
  - id: revision-version-optional
    text: A CodeDeploy deployment can identify an S3 revision without specifying an object version ID.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-create-console-s3.html
  - id: application
    text: An application groups the revisions, deployment groups, and deployment configurations used to
      release an application.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/primary-components.html#primary-components-application
  - id: revision
    text: An EC2/On-Premises revision is an archive containing application content and an AppSpec file.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/primary-components.html#primary-components-revision
  - id: configuration
    text: A deployment configuration defines rollout rules and success or failure conditions.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/primary-components.html#primary-components-deployment-configuration
  - id: platforms
    text: The compute platforms are EC2/On-Premises, AWS Lambda, and Amazon ECS.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/primary-components.html#primary-components-compute-platform
  - id: in-place
    text: In-place deployment stops, updates, starts, and validates an application on existing EC2 or
      on-premises instances.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/primary-components.html#primary-components-deployment-type
  - id: ec2-bluegreen
    text: Blue/green deployment on the EC2/On-Premises platform replaces EC2 instances; on-premises
      instances are not supported.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/primary-components.html#primary-components-deployment-type
  - id: managed-bluegreen
    text: Lambda deployments shift traffic between function versions, and ECS deployments shift traffic
      between original and replacement task sets.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/primary-components.html#primary-components-compute-platform
  - id: instance-targets
    text: An EC2/On-Premises deployment group selects instances using tags, Auto Scaling group names, or
      both.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/primary-components.html#primary-components-deployment-group
  - id: lambda-group
    text: A Lambda deployment group identifies AppSpec files and stores deployment options such as
      alarms and rollback settings.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-steps-lambda.html#deployment-steps-registering-app-deployment-groups-lambda
  - id: ecs-group
    text: An ECS deployment group identifies a cluster, service, production listener, optional test
      listener, and two target groups.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-steps-ecs.html#deployment-steps-prerequisites-ecs
  - id: tag-or
    text: An instance matches a tag group when it matches at least one tag in that group.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/instances-tagging.html#instances-tagging
  - id: tag-and
    text: With multiple tag groups, an instance must match at least one tag in every group.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/instances-tagging.html#instances-tagging
  - id: tag-limits
    text: A deployment group supports up to three tag groups with up to ten tags each.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/instances-tagging.html#instances-tagging
  - id: service-role
    text: A CodeDeploy service role authorizes operations on target resources, publishing SNS
      notifications, and reading CloudWatch alarms.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/primary-components.html#primary-components-service-role
  - id: agent-platform
    text: Only EC2/On-Premises deployments require the CodeDeploy agent.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/codedeploy-agent.html#codedeploy-agent
  - id: task-set-definition
    text: An ECS task set runs an application version as a group of tasks.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/primary-components.html#primary-components-compute-platform
  - id: appspec-definition
    text: AppSpec is the deployment instruction file used to describe deployment resources or file
      installation and hooks.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/application-specification-files.html#application-specification-files
  - id: app-content
    text: CodeDeploy deploys application content, such as code, packages, scripts and configuration files, to EC2 instances, on-premises servers, Lambda functions and ECS services.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html
  - id: cfn-resources
    text: AWS CloudFormation provisions and configures the AWS resources described in a template.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html
  - id: service-role-policies
    text: "The CodeDeploy service role uses the AWSCodeDeployRole policy for EC2/On-Premises deployments, AWSCodeDeployRoleForECS or its Limited version for Amazon ECS, and AWSCodeDeployRoleForLambda for Lambda."
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/getting-started-create-service-role.html
cards:
  - id: codedeploy-075
    q: How can new EC2 instances install the CodeDeploy agent at startup?
    a: Put the agent installation commands in instance user data, such as user data supplied by an Auto Scaling launch template.
    facts: [agent-user-data, launch-template-user-data]
  - id: codedeploy-076
    q: Does CodeDeploy require an S3 object version ID to locate a deployment revision?
    a: No. A revision location can omit the version ID.
    facts: [revision-version-optional]
  - id: codedeploy-029
    q: "A team wants CodeDeploy to release a new version by replacing EC2 instances. Which deployment method fits?"
    a: "Use an EC2 blue/green deployment. In-place deployment updates the application on existing instances."
    facts:
      - ec2-bluegreen
      - in-place
  - id: codedeploy-034
    q: Which CodeDeploy platforms support in-place and blue/green deployment?
    a: In-place supports EC2 and on-premises instances. Blue/green supports EC2, Lambda, and ECS; it
      does not support on-premises instances.
    trap: true
    facts:
      - in-place
      - ec2-bluegreen
      - managed-bluegreen
  - id: codedeploy-038
    q: What is the difference between a CodeDeploy application, deployment group, and deployment
      configuration?
    a: The application groups release resources; the deployment group identifies targets and settings;
      the configuration defines rollout and success rules.
    facts:
      - application
      - instance-targets
      - lambda-group
      - ecs-group
      - configuration
  - id: codedeploy-039
    q: A CodeDeploy application must deploy to an Auto Scaling group as instances are replaced. How
      should the deployment group identify it?
    a: Specify the Auto Scaling group name. CodeDeploy selects Auto Scaling groups by name rather than
      their instance tags.
    facts:
      - instance-targets
  - id: codedeploy-078
    q: A team wants one tool to create its VPC, database and EC2 fleet for a new environment, and picks AWS CodeDeploy. Is that the right service?
    a: "No. CodeDeploy releases application content onto compute targets.\nUse AWS CloudFormation to create the infrastructure, then CodeDeploy to release the application on it."
    trap: true
    facts: [app-content, cfn-resources]
  - id: codedeploy-082
    q: "A CodeDeploy service role for deployments to EC2 instances has the `AWSCodeDeployRoleForECS` policy and fails. Which managed policy does it need?"
    a: "`AWSCodeDeployRole`, the policy for EC2/On-Premises deployments."
    facts: [service-role-policies]
---
CodeDeploy uses an application to keep release resources together. A revision is a version to deploy; a deployment group identifies where it goes; a deployment configuration defines the rollout rules.

### How it works

1. Create an application for its compute platform, meaning the type of resource that runs the application.
2. Supply a revision. For EC2/On-Premises, this is an archive with application files and an AppSpec file, the deployment instructions.
3. Select a deployment group and its targets. Use the platform table below to distinguish them.
4. Give CodeDeploy a service role, an IAM role that authorizes the service to act on AWS resources, and choose a deployment configuration.

CodeDeploy releases the application, not the environment. Networks, databases and the fleet itself come from a service such as CloudFormation.

| Platform | Deployment targets | Deployment type | CodeDeploy agent |
|---|---|---|---|
| EC2/On-Premises | Tagged instances or named Auto Scaling groups | In-place; blue/green for EC2 only | Required |
| Lambda | Function versions described by AppSpec files | Blue/green traffic shift | Not required |
| ECS | Cluster and service, listeners, and two target groups | Blue/green task set replacement | Not required |

In-place updates existing servers. Blue/green moves traffic from an original environment to a replacement. An ECS task set is a group of tasks running a particular application version.

### Exam cues

- If the question says install the CodeDeploy agent on new instances, think launch template user data, because startup commands can install the agent.
- If the question says create or change infrastructure, think CloudFormation, because CodeDeploy releases application content.
- If the question says locate an S3 revision without a version ID, think an ordinary revision location, because the ID is optional.
- If the question says instances must match several independent tag conditions, think separate tag groups, because a match is required in every group.
- If the question says deploy to an Auto Scaling group, think group name, because CodeDeploy identifies that group by name.
- If the question says update on-premises servers, think in-place, because EC2/On-Premises blue/green supports EC2 instances only.

### Remember

- Three compute platforms: EC2/On-Premises, Lambda, and ECS.
- Up to three tag groups, each with up to ten tags.
- Tags use OR within a group and AND across groups.
- Deployment configurations govern both rollout pace and success conditions.
- Service role policy by platform: `AWSCodeDeployRole` for EC2/On-Premises, `AWSCodeDeployRoleForECS`, `AWSCodeDeployRoleForLambda`.

> **Trap:** Putting every tag in one group broadens selection: an instance needs only one matching tag in that group.
