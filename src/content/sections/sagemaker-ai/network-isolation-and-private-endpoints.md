---
title: VPC, isolation and private endpoints
level: associate
order: 130
facts:
  - id: vpc-config
    text: "With VpcConfig (subnets and security groups) on a model, SageMaker AI attaches network interfaces to the model containers, which reach private resources in the VPC without an internet connection."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html
  - id: subnets
    text: "A model's VPC configuration needs at least two subnets in different Availability Zones, even with one hosting instance."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html
  - id: s3-endpoint
    text: "Containers in a VPC without internet access need an S3 VPC endpoint to reach S3; other services need interface endpoints, or a NAT gateway if they have none."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html
  - id: train-sg
    text: "For distributed training in a VPC, the security group must allow inbound connections between members of the same group."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/train-vpc.html
  - id: private-api
    text: "Interface endpoints for the SageMaker API and for SageMaker AI Runtime let clients in a VPC manage resources and invoke endpoints without crossing the internet, also from on premises over VPN or Direct Connect."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/interface-vpc-endpoint.html
  - id: studio-mode
    text: "By default Studio has internet access through a VPC managed by SageMaker AI; the VPC only mode turns it off and needs private subnets with interface endpoints or a NAT gateway."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/studio-notebooks-and-internet-access.html
  - id: nfs
    text: "In VPC only mode, security groups must allow NFS on TCP port 2049 between the domain and its EFS volume."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/studio-notebooks-and-internet-access.html
  - id: canvas
    text: "SageMaker Canvas in a VPC only domain has no public internet access and reaches services such as S3 through VPC endpoints."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-vpc.html
  - id: isolation
    text: "Network isolation blocks all outbound calls from training and inference containers and gives them no AWS credentials, while SageMaker AI still does the S3 downloads and uploads with the execution role."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mkt-algo-model-internet-free.html#mkt-algo-model-internet-free-isolation
  - id: isolation-vpc
    text: "With both network isolation and a VPC, the data transfers go through the VPC subnet, but the containers still cannot reach any resource."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mkt-algo-model-internet-free.html
  - id: encrypt
    text: "Inter-container traffic encryption protects data between instances of distributed training and can increase training time and cost."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/train-encrypt.html
  - id: ha
    text: "For availability, AWS recommends several instances per production endpoint and, in a VPC, at least two subnets in different Availability Zones."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-best-practices.html
  - id: domain-vpcs
    text: "By default a SageMaker AI domain uses two VPCs: one managed by SageMaker AI that provides internet access, and the one you specify, which carries the encrypted traffic between the domain and its EFS volume."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/onboard-vpc.html
  - id: notebook-internet
    text: "A SageMaker notebook instance with direct internet access reaches the internet through a VPC managed by SageMaker AI. With that access disabled, it cannot train or host models unless your VPC has interface endpoints or a NAT gateway and the security groups allow outbound connections."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/appendix-notebook-and-internet-access.html
cards:
  - id: sagemaker-ai-085
    q: "A SageMaker AI model must query a database in private subnets while serving predictions. What is configured?"
    a: "**VpcConfig** on the model: subnets and security groups.\nIts containers get network interfaces in the VPC."
    facts: [vpc-config]
  - id: sagemaker-ai-086
    q: "A SageMaker AI model in a VPC without internet access cannot reach Amazon S3. What is added?"
    a: "An **S3 VPC endpoint** with routes from the subnets."
    facts: [s3-endpoint]
  - id: sagemaker-ai-087
    q: "An application in a VPC must call a SageMaker AI endpoint without using the internet. Is VpcConfig on the model the answer?"
    a: "No. Create an **interface endpoint for SageMaker AI Runtime** in the application's VPC.\nVpcConfig is about what the containers reach."
    trap: true
    facts: [private-api, vpc-config]
  - id: sagemaker-ai-088
    q: "Code in a SageMaker AI training container must not be able to send data anywhere, yet training data must still come from S3. What is set?"
    a: "**Network isolation**.\nContainers make no outbound calls; SageMaker AI moves the S3 data itself."
    facts: [isolation]
  - id: sagemaker-ai-089
    q: "A SageMaker AI model uses network isolation and a VPC. Can its container still call a database in that VPC?"
    a: "No. The S3 transfers go through the VPC, but the container stays cut off from every resource."
    trap: true
    facts: [isolation-vpc]
  - id: sagemaker-ai-090
    q: "SageMaker Studio traffic must not leave through the AWS managed internet access. What is chosen?"
    a: "**VPC only** network access, with private subnets and the needed VPC endpoints or a NAT gateway."
    facts: [studio-mode]
  - id: sagemaker-ai-091
    q: "After moving SageMaker Studio to VPC only mode, the EFS home volume cannot be reached. Which security group rule is checked?"
    a: "**NFS on TCP 2049** between the domain and the EFS volume."
    facts: [nfs]
  - id: sagemaker-ai-092
    q: "Model weights exchanged between instances of a SageMaker AI distributed training job must be encrypted. What is enabled, and what is the cost?"
    a: "**Inter-container traffic encryption**.\nTraining can take longer and cost more."
    facts: [encrypt]
  - id: sagemaker-ai-144
    q: "Direct internet access was disabled on a SageMaker notebook instance in a VPC, and it can no longer start training jobs. What is missing?"
    a: "A path from the VPC to the SageMaker API: **interface endpoints** or a **NAT gateway**, with security groups that allow outbound connections."
    facts: [notebook-internet]
  - id: sagemaker-ai-145
    q: "A SageMaker AI domain uses the default network access and you specify a VPC. Does all domain traffic go through that VPC?"
    a: "No. By default it carries only the traffic to the **EFS volume**; the rest uses a VPC managed by SageMaker AI with internet access.\nChoose **VPC only** to send everything through yours."
    trap: true
    facts: [domain-vpcs, studio-mode]
---
Private networking for SageMaker AI answers two separate questions: what the containers may reach, and how clients reach SageMaker AI.

### How it works

| Goal | Setting |
|---|---|
| Containers reach private data | VpcConfig on the job or model |
| Containers reach S3 without internet | S3 VPC endpoint |
| Containers reach nothing at all | Network isolation |
| Clients invoke or manage privately | Interface endpoints for Runtime and the API |
| Studio and Canvas without managed internet | VPC only mode |
| Notebook instance without managed internet | Direct internet access disabled, plus endpoints or a NAT gateway |
| Protect traffic between training nodes | Inter-container encryption |

### Exam cues

- If the question says no outbound access from the container, think network isolation.
- If the question says invoke without the public internet, think a Runtime interface endpoint.
- If the question says distributed training hangs inside a VPC, think a security group that allows its own members.
- If the question says a notebook instance must not use the public internet, think disabling direct internet access and adding interface endpoints, because training and hosting calls still need a path.
- If the question says survive an Availability Zone failure, think two or more instances and subnets in two zones.

### Remember

- A model VPC configuration needs two subnets in different zones.
- Studio NFS port: 2049.
- Default domain network: your VPC carries only the EFS traffic.
- Isolation removes AWS credentials from the container.

> **Trap:** A security group on the model does not decide who may invoke the endpoint. That is IAM, and on a private path also the VPC endpoint policy.
