---
title: An isolated environment for ML work
level: associate
order: 280
facts:
  - id: default-internet
    text: "By default, SageMaker Studio has internet access through a VPC that SageMaker AI manages; the VPC only network access type disables it, and it requires private subnets."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/studio-updated-and-internet-access.html
  - id: endpoints
    text: "A VPC only domain without a NAT gateway needs VPC endpoints for the SageMaker API and runtime, S3 and other services it uses, plus STS and CloudWatch Logs to run remote training jobs from the SDK."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/studio-updated-and-internet-access.html
  - id: isolation
    text: "With network isolation, training and inference containers cannot make any outbound network call, including to S3; SageMaker AI itself moves data with the execution role."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mkt-algo-model-internet-free.html
  - id: vpc-config
    text: "With VpcConfig (subnets and security groups), SageMaker AI attaches network interfaces to the containers, which reach private resources in the VPC without an internet connection."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html
  - id: conditions
    text: "IAM policies can use condition keys such as sagemaker:VpcSubnets and sagemaker:NetworkIsolation to allow creating jobs only with a VPC or with isolation."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/security_iam_id-based-policy-examples.html
  - id: scp
    text: "Service control policies set the maximum permissions for accounts in an organization and grant no permissions themselves."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: passrole
    text: "Creating SageMaker AI resources such as training jobs, models and domains passes an execution role, so the caller needs iam:PassRole."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html
  - id: s3-kms
    text: "With SSE-KMS, uploading an object needs kms:GenerateDataKey on the key and downloading it needs kms:Decrypt."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
  - id: kms-cross
    text: "Using a KMS key from another account needs permission both in the key policy and in an IAM policy in the other account."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html
  - id: s3-gateway
    text: "An S3 gateway endpoint is added to route tables at no additional charge, and its endpoint policy controls access through it."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html
  - id: inter-container
    text: "Inter-container traffic encryption protects data between the instances of a distributed training job and can increase training time and cost."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/train-encrypt.html
  - id: codeartifact
    text: "A CodeArtifact repository can connect to a public repository and serve its packages on demand to package managers such as pip."
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/welcome.html
  - id: ecr-scan
    text: "ECR enhanced scanning uses Amazon Inspector to find operating system and programming language package vulnerabilities in images, on push or continuously."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning-enhanced.html
  - id: registry-cross
    text: "To deploy a registered model version from another account, cross-account resource policies are needed on the model group, the ECR repository of the inference image and the S3 bucket of the model, and the training output must be encrypted with a KMS key."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-deploy.html
  - id: lake-formation
    text: "Lake Formation gives fine-grained access to data lake data in S3 and its Data Catalog metadata through grants and revokes."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html
  - id: access-grants
    text: "S3 Access Grants defines granular access to S3 data for many principals, where IAM and bucket policies no longer scale."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-grants.html
  - id: macie
    text: "Macie discovers sensitive data in S3 with machine learning and pattern matching, and integrates with Security Hub CSPM to process its findings."
    source: https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html
  - id: cloudtrail
    text: "CloudTrail records SageMaker AI API calls, with the requester, source IP address and time."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html
  - id: config
    text: "AWS Config rules evaluate resource configuration settings and flag noncompliant resources."
    source: https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html
  - id: securityhub
    text: "Security Hub CSPM runs security checks against standards and generates findings."
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html
diagrams:
  - id: secure-ml-environment
    title: Studio and training run without an internet route and reach services only through endpoints
    facts: [default-internet, endpoints, isolation, conditions, scp, passrole, s3-kms, kms-cross, s3-gateway, codeartifact, ecr-scan, registry-cross, lake-formation, macie, cloudtrail, config, securityhub]
    width: 1240
    height: 740
    groups:
      - { label: Tooling account, x: 20, y: 180, w: 200, h: 540, tone: devtools, icon: group-aws-account }
      - { label: ML account, x: 240, y: 20, w: 700, h: 700, tone: mgmt, icon: group-aws-account }
      - { label: VPC with private subnets, x: 280, y: 200, w: 420, h: 500, tone: network, icon: group-virtual-private-cloud-vpc }
      - { label: Data account, x: 960, y: 20, w: 260, h: 700, tone: storage, icon: group-aws-account }
    nodes:
      - { id: artifact, label: CodeArtifact, sub: approved packages, x: 40, y: 240, w: 160, h: 86, tone: devtools, icon: codeartifact }
      - { id: ecr, label: ECR repository, sub: scanned images, x: 40, y: 420, w: 160, h: 86, tone: devtools, icon: elastic-container-registry, info: "Inspector scans can also run inside the build, which then stops on critical findings by a rule you write." }
      - { id: registry, label: Model Registry, sub: models and artifacts, x: 40, y: 600, w: 160, h: 86, tone: devtools, icon: sagemaker-ai }
      - { id: scp, label: SCP and IAM, sub: require a VPC, x: 300, y: 60, w: 160, h: 86, tone: security, icon: organizations }
      - { id: config, label: Config rules, sub: drift from policy, x: 540, y: 60, w: 160, h: 86, tone: mgmt, icon: config }
      - { id: hub, label: Security Hub CSPM, sub: findings, x: 750, y: 60, w: 160, h: 86, tone: security, icon: security-hub }
      - { id: studio, label: Studio domain, sub: VPC only, x: 300, y: 240, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: training, label: Training job, sub: network isolation, x: 300, y: 420, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: eps3, label: S3 gateway, sub: endpoint policy, x: 520, y: 240, w: 160, h: 86, tone: network, icon: virtual-private-cloud }
      - { id: epapi, label: SageMaker API, sub: and Runtime endpoints, x: 520, y: 420, w: 160, h: 86, tone: network, icon: privatelink }
      - { id: epsts, label: STS and Logs, sub: interface endpoints, x: 520, y: 600, w: 160, h: 86, tone: network, icon: privatelink }
      - { id: trail, label: CloudTrail, sub: API and denials, x: 750, y: 420, w: 160, h: 86, tone: mgmt, icon: cloudtrail }
      - { id: role, label: Execution role, sub: one per team, x: 750, y: 600, w: 160, h: 86, tone: security, icon: res-identity-access-management-role }
      - { id: macie, label: Macie, sub: finds PII, x: 1010, y: 60, w: 160, h: 86, tone: security, icon: macie }
      - { id: data, label: Data bucket, sub: SSE-KMS, x: 1010, y: 240, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: kms, label: KMS key, sub: cross-account policy, x: 1010, y: 420, w: 160, h: 86, tone: security, icon: key-management-service }
      - { id: lake, label: Lake Formation, sub: table grants, x: 1010, y: 600, w: 160, h: 86, tone: database, icon: lake-formation }
    edges:
      - { from: scp, to: studio, step: 1, dashed: true }
      - { from: studio, to: eps3, step: 2 }
      - { from: studio, to: epapi, step: 3 }
      - { from: artifact, to: studio, step: 4 }
      - { from: ecr, to: training, step: 5 }
      - { from: training, to: epsts, step: 6 }
      - { from: role, to: training, step: 7 }
      - { from: eps3, to: data, step: 8 }
      - { from: data, to: kms, step: 9 }
      - { from: lake, to: role, step: 10 }
      - { from: macie, to: data, step: 11 }
      - { from: macie, to: hub, step: 12, dashed: true }
      - { from: config, to: hub, step: 13, dashed: true }
      - { from: trail, to: role, step: 14, dashed: true }
      - { from: training, to: registry, step: 15 }
    steps:
      - "Policies deny SageMaker jobs that lack VPC settings. An SCP sets the limit, and IAM still grants the permission."
      - "The domain uses VPC only access, so S3 traffic goes through a gateway endpoint with a policy."
      - "Calls to the SageMaker API and runtime use interface endpoints."
      - "Notebooks install packages from a CodeArtifact repository instead of the internet."
      - "Training uses images from ECR, scanned for vulnerabilities."
      - "Jobs started from the SDK need STS and CloudWatch Logs endpoints."
      - "SageMaker AI works with the team's execution role. The person who starts the job needs permission to pass it."
      - "Data in the data account is read through the endpoint."
      - "The bucket uses SSE-KMS, so the role needs key permissions in both the key policy and IAM."
      - "Lake Formation grants give the team role access to tables."
      - "Macie scans the bucket for sensitive data."
      - "Macie findings go to Security Hub CSPM."
      - "Config flags resources that break a rule, and Security Hub CSPM collects the security findings."
      - "When a call is denied, CloudTrail shows who called which API, so you check endpoint, KMS and PassRole."
      - "Models are registered in the tooling account. Another account can deploy them only with policies on the model group, the ECR repository and the S3 bucket."
cards:
  - id: reference-architectures-459
    q: "A design for an ML account must close every path to the internet. If SageMaker Studio runs in VPC only mode, is network isolation on the jobs still useful?"
    a: "Yes. They cover different paths.\n**VPC only** turns off the internet access that Studio has by default. **Network isolation** stops the training and inference containers from making any outbound call."
    trap: true
    facts: [default-internet, isolation]
  - id: reference-architectures-460
    q: "A SageMaker training job in a VPC only setup, started from the SDK, cannot report its status. Which endpoints are likely missing?"
    a: "**STS** and **CloudWatch Logs**, besides the SageMaker API and runtime and S3."
    facts: [endpoints]
  - id: reference-architectures-461
    q: "In one ML environment, a trusted SageMaker model must query a private database, and a third-party container must reach nothing. Can both use the same network setting?"
    a: "No. Give the trusted model a **VPC configuration**, so it reaches private resources.\nGive the third-party container **network isolation**. SageMaker AI still moves its S3 data with the execution role."
    trap: true
    facts: [vpc-config, isolation]
  - id: reference-architectures-462
    q: "No one may create a SageMaker training job outside a VPC in any account of an organization. How do you enforce it?"
    a: "An **SCP** that uses the `sagemaker:VpcSubnets` condition key to deny such requests.\nAn SCP limits permissions and does not grant them."
    facts: [scp, conditions]
  - id: reference-architectures-463
    q: "Teams share one ML account, and each SageMaker execution role reads only its own team's data. What keeps a user from starting a job with another team's role?"
    a: "**iam:PassRole** limited to the role of the user's own team.\nSeparate roles divide the data only if users cannot pass the others."
    facts: [passrole]
  - id: reference-architectures-464
    q: "An ML design keeps an SSE-KMS data bucket and its key in a data account, and SageMaker jobs in an ML account. Where must use of the key be allowed?"
    a: "In both accounts: the **key policy** in the data account and an **IAM policy** on the execution role in the ML account.\nAccess to the bucket is a separate permission."
    facts: [s3-kms, kms-cross]
  - id: reference-architectures-465
    q: "Data scientists need Python packages in an ML VPC with no internet access. What gives them a controlled source?"
    a: "A **CodeArtifact** repository with a connection to the public repository."
    facts: [codeartifact]
  - id: reference-architectures-466
    q: "A security review wants inter-container traffic encryption on every SageMaker training job in the design. Is that a good default?"
    a: "No. It protects traffic **between instances**, so a single-instance job gains nothing.\nTurn it on for distributed jobs with sensitive data, and expect longer training and higher cost."
    trap: true
    facts: [inter-container]
  - id: reference-architectures-467
    q: "Container images for SageMaker jobs must be checked for library vulnerabilities continuously, not only once. What do you turn on?"
    a: "**ECR enhanced scanning**, which uses Amazon Inspector."
    facts: [ecr-scan]
  - id: reference-architectures-468
    q: "Which service finds personal data sitting in the S3 training buckets of an ML project?"
    a: "**Amazon Macie**, using machine learning and pattern matching."
    facts: [macie]
---
ML work touches sensitive data and installs third-party code, so the environment has to decide what can talk to what, and prove it.

### How it works

1. Studio runs in VPC only mode, and jobs run in private subnets.
2. Services are reached through VPC endpoints, packages through CodeArtifact, images from ECR.
3. Each team has an execution role; SCPs and IAM conditions require VPC settings.
4. KMS keys and grants protect data; Macie, Config, Security Hub CSPM and CloudTrail watch.

| Choice | Option | Fits when |
|---|---|---|
| Network access | Default | Internet access from Studio is acceptable |
| Network access | VPC only | All traffic must follow your network controls |
| Container egress | VPC settings | Containers may reach chosen resources |
| Container egress | Network isolation | Containers must call nothing |
| Data access | IAM and bucket policies | Few datasets and principals |
| Data access | S3 Access Grants | Many principals need prefix-level access |
| Data access | Lake Formation | Fine-grained access to catalog tables |
| Traffic between nodes | Encrypt | Distributed jobs under strict rules |
| Traffic between nodes | Leave off | Single instance, or speed and cost matter more |

| Denied call | Look at |
|---|---|
| Timeout reaching a service | Missing endpoint, route or security group |
| Failure reading encrypted objects | Key policy and `kms:Decrypt` |
| Failure creating a job or model | `iam:PassRole`, SCP or condition keys |

### Exam cues

- If the question says no internet access for Studio, think VPC only mode with endpoints.
- If the question says containers must not call out, think network isolation.
- If the question says enforce for all accounts, think an SCP with condition keys.
- If the question says find PII in S3, think Macie.

### Remember

- Default Studio has internet access.
- Network isolation also blocks S3 from the container.
- SCPs never grant permissions.

> **Trap:** Putting a job in a private subnet does not by itself restrict S3. Use an endpoint policy, bucket policy and role permissions.
