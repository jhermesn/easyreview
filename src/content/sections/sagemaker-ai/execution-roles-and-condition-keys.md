---
title: Roles, conditions and access errors
level: associate
order: 120
facts:
  - id: job-perms
    text: "Execution role policies for jobs cover S3 data, ECR image pulls and CloudWatch logs, plus KMS actions when keys are used and EC2 network interface actions for VPC jobs."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html#sagemaker-roles-createtrainingjob-perms
  - id: passrole
    text: "An execution role trusts sagemaker.amazonaws.com, and the caller of APIs such as CreateTrainingJob or CreateModel needs iam:PassRole for it, which iam:PassedToService can limit to SageMaker AI."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html#sagemaker-roles-pass-role
  - id: domain-roles
    text: "A SageMaker AI domain, a space and a user profile have execution roles, and changing a role affects every identity that assumes it."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html#sagemaker-roles-change-execution-role
  - id: full-access
    text: "The AmazonSageMakerFullAccess managed policy limits some S3 actions to buckets or objects whose names contain SageMaker or aws-glue; finer needs call for your own role policy."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html#sagemaker-roles-create-execution-role
  - id: keys
    text: "SageMaker AI condition keys such as sagemaker:VpcSubnets, VpcSecurityGroupIds, VolumeKmsKeyArn, OutputKmsKeyArn and InstanceTypes control how resources may be created."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonsagemaker.html
  - id: isolation-key
    text: "A policy can require network isolation for training jobs with the sagemaker:NetworkIsolation condition key."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/security_iam_id-based-policy-examples.html#sagemaker-condition-isolation
  - id: invoke
    text: "A policy can allow sagemaker:InvokeEndpoint on a single endpoint ARN."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/interface-vpc-endpoint.html
  - id: config-internet
    text: "The AWS Config rule sagemaker-notebook-no-direct-internet-access flags notebook instances that are internet-enabled."
    source: https://docs.aws.amazon.com/config/latest/developerguide/sagemaker-notebook-no-direct-internet-access.html
  - id: config-kms
    text: "The AWS Config rule sagemaker-endpoint-configuration-kms-key-configured flags endpoint configurations that have no KMS key."
    source: https://docs.aws.amazon.com/config/latest/developerguide/sagemaker-endpoint-configuration-kms-key-configured.html
  - id: kms-download
    text: "Downloading an S3 object encrypted with a KMS key also needs kms:Decrypt on that key."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
  - id: layers
    text: "An access denied error can come from several policy types, including identity policies, resource policies, VPC endpoint policies and service control policies."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html
  - id: trail
    text: "CloudTrail records carry errorCode and errorMessage for requests that failed, including authorization failures."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-record-contents.html
  - id: read-only
    text: "The AmazonSageMakerReadOnly managed policy grants read-only access to SageMaker AI through the console and SDK, while AmazonSageMakerFullAccess grants full access to SageMaker AI resources without unrestricted S3 access."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/security-iam-awsmanpol.html
cards:
  - id: sagemaker-ai-076
    q: "A data scientist can call `sagemaker:CreateTrainingJob` but gets an error that `iam:PassRole` is not authorized. What is missing?"
    a: "Permission to **pass the execution role** to SageMaker AI.\nLimit it to that role and to `iam:PassedToService` for SageMaker."
    facts: [passrole]
  - id: sagemaker-ai-077
    q: "Which service principal must the trust policy of a SageMaker AI execution role name?"
    a: "`sagemaker.amazonaws.com`, which assumes the role to run the work."
    facts: [passrole]
  - id: sagemaker-ai-078
    q: "Every new SageMaker AI training job must use approved VPC subnets and security groups. What enforces this at creation?"
    a: "IAM conditions on `sagemaker:VpcSubnets` and `sagemaker:VpcSecurityGroupIds`."
    facts: [keys]
  - id: sagemaker-ai-079
    q: "An AWS Config rule reports SageMaker AI notebooks with internet access. Does it stop a user from creating one?"
    a: "The rule only **detects** it.\nTo block creation, restrict the create action with IAM conditions."
    trap: true
    facts: [config-internet, keys]
  - id: sagemaker-ai-080
    q: "A SageMaker AI training role can read the S3 bucket, but reading objects encrypted with a customer managed key fails with access denied. What is likely missing?"
    a: "`kms:Decrypt` on the key, in the role and as the key policy allows.\nS3 permission alone does not decrypt."
    trap: true
    facts: [kms-download, job-perms]
  - id: sagemaker-ai-081
    q: "An application only needs predictions from one SageMaker AI endpoint. What permission does it get?"
    a: "`sagemaker:InvokeEndpoint` on that endpoint's ARN, not the full access managed policy."
    facts: [invoke, full-access]
  - id: sagemaker-ai-082
    q: "A SageMaker AI role with `AmazonSageMakerFullAccess` cannot read a bucket named `sales-data`. Why can that happen?"
    a: "The managed policy limits some S3 actions to names containing `SageMaker` or `aws-glue`.\nAdd a policy for that bucket."
    trap: true
    facts: [full-access]
  - id: sagemaker-ai-083
    q: "Two teams share one SageMaker AI domain and must not have the same data access. How are their permissions separated?"
    a: "Give their **user profiles or spaces** different execution roles.\nA shared role gives all its users the same rights."
    facts: [domain-roles]
  - id: sagemaker-ai-084
    q: "A SageMaker AI workflow fails with access denied and it is unclear which call was refused. Where is it recorded?"
    a: "In **CloudTrail**: the event's `errorCode` and `errorMessage`."
    facts: [trail]
  - id: sagemaker-ai-146
    q: "An auditor must view SageMaker AI resources in the console but change nothing. Which AWS managed policy fits?"
    a: "**AmazonSageMakerReadOnly**.\n`AmazonSageMakerFullAccess` would also allow changes. Write your own policy when the auditor should see less."
    facts: [read-only]
---
SageMaker AI works on your behalf through an execution role, while people and applications need their own permissions. Most access errors come from mixing up the two.

### How it works

1. A person calls a SageMaker AI API and passes an execution role.
2. SageMaker AI assumes the role.
3. The job uses it to reach S3, ECR, logs, KMS keys and VPC networking.
4. Applications that only predict call InvokeEndpoint with their own permissions.

| Who | Needs |
|---|---|
| Person starting work | SageMaker create actions and `iam:PassRole` |
| Execution role | Data, images, logs, keys, network |
| Predicting application | `sagemaker:InvokeEndpoint` on one ARN |

### Exam cues

- If the question says not authorized to pass a role, think `iam:PassRole` on the caller.
- If the question says force encryption, VPC or instance types at creation, think condition keys, because Config only reports afterwards.
- If the question says access denied on encrypted data although S3 is allowed, think KMS permissions.
- When denied, check identity policy, PassRole, bucket policy, key policy, VPC endpoint policy and SCP.

### Remember

- Trust principal: `sagemaker.amazonaws.com`.
- Domain, space and user profile can have roles.
- CloudTrail names the failed request.
- Managed policies: `AmazonSageMakerReadOnly` to view, `AmazonSageMakerFullAccess` for broad use.

> **Trap:** PassRole belongs to the person or pipeline that creates the job, not to the execution role being passed.
