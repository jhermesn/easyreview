---
title: Private access and encryption for Bedrock
level: associate
order: 100
facts:
  - id: endpoints
    text: Amazon Bedrock has separate interface VPC endpoint services for its APIs, including bedrock, bedrock-runtime, bedrock-mantle, bedrock-agent and bedrock-agent-runtime.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html
  - id: private-dns
    text: With private DNS enabled on the endpoint, calls to the default Regional Bedrock names from the VPC go through the endpoint without code changes.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html
  - id: sg
    text: The security group of an interface endpoint must allow inbound HTTPS from the resources that send requests to the service.
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html
  - id: endpoint-policy
    text: An endpoint policy limits which principals, actions and resources are allowed through a Bedrock endpoint; the default policy allows full access.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html
  - id: source-vpce
    text: The aws:SourceVpce condition key compares the VPC endpoint of a request with an ID in the policy, and is present only when the request uses an endpoint.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html
  - id: job-vpc
    text: A batch inference job can be given subnets and security groups, so Bedrock creates network interfaces in your VPC; you can add an S3 VPC endpoint and bucket policies to keep its data off the internet.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-vpc.html
  - id: not-shared
    text: Amazon Bedrock does not share user inputs and model outputs with model providers.
    source: https://aws.amazon.com/bedrock/faqs/
  - id: kms-resources
    text: Customer managed KMS keys can encrypt Bedrock resources such as custom models, agents, knowledge base ingestion data and model evaluation jobs.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-encryption.html
  - id: vector-key
    text: A vector store in OpenSearch Service is encrypted through settings chosen when the store is created, separately from the knowledge base data source settings.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-encryption.html
  - id: managed-kb
    text: A fully managed knowledge base uses one KMS key, chosen at creation, for both transient ingestion data and the permanent indexed data.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/encryption-kb.html
  - id: model-key
    text: If you remove Amazon Bedrock's access to the customer managed key of a custom model, Bedrock can no longer access that model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/encryption-custom-job.html
  - id: disable
    text: A disabled KMS key cannot be used in any cryptographic operation until it is enabled again, but data keys already in use are affected only when the KMS key is needed again.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/enabling-keys.html
  - id: customization-vpc
    text: "A Bedrock model customization job can run with your VPC subnets and security groups; an S3 VPC endpoint helps keep its training data off the internet, and the service role needs permissions for the VPC."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-job-access-security.html#vpc-model-customization
cards:
  - id: ai-security-governance-109
    q: A private application calls the Amazon Bedrock Converse API and also retrieves from a knowledge base. It has only the bedrock-runtime interface endpoint. What is missing?
    a: "The **bedrock-agent-runtime** endpoint.\nEach Bedrock API family has its own endpoint service."
    facts: [endpoints]
  - id: ai-security-governance-110
    q: A team adds an interface endpoint for Amazon Bedrock and wants the AWS SDK code to stay unchanged. What should it enable?
    a: "**Private DNS** on the endpoint.\nThe default Regional names then resolve to the endpoint."
    facts: [private-dns]
  - id: ai-security-governance-111
    q: Calls from a private subnet to an Amazon Bedrock interface endpoint time out, though IAM allows them. Which network setting should be checked on the endpoint?
    a: "Its **security group** must allow inbound HTTPS from the application."
    facts: [sg]
  - id: ai-security-governance-112
    q: A new Amazon Bedrock interface endpoint keeps its default policy. Does it restrict which models can be called through it?
    a: "No. The default policy allows **full access**.\nAttach a custom endpoint policy to limit principals, actions and resources."
    trap: true
    facts: [endpoint-policy]
  - id: ai-security-governance-113
    q: A role must use Amazon Bedrock only through one VPC endpoint, never over the public path. What enforces this?
    a: "An IAM deny unless **aws:SourceVpce** equals the endpoint ID.\nAn endpoint policy alone only governs traffic that already uses the endpoint."
    trap: true
    facts: [source-vpce, endpoint-policy]
  - id: ai-security-governance-114
    q: An Amazon Bedrock batch inference job must read and write S3 data through a company's subnets. What should the job request include?
    a: "A **VPC configuration** with subnets and security groups.\nAdd an S3 VPC endpoint so the data does not cross the internet."
    facts: [job-vpc]
  - id: ai-security-governance-115
    q: A team sets a customer managed KMS key on an Amazon Bedrock knowledge base that uses its own OpenSearch vector store. Does the key encrypt the vectors in that store?
    a: "Not by itself. The store has its **own encryption setting**, chosen when it is created."
    trap: true
    facts: [vector-key]
  - id: ai-security-governance-116
    q: A security team removes Amazon Bedrock's access to the KMS key of a custom model. What is the effect?
    a: "Bedrock can **no longer access** the model.\nThis cuts use off at once, and can also cause an outage."
    facts: [model-key]
  - id: ai-security-governance-167
    q: "An Amazon Bedrock fine-tuning job must read sensitive training data from Amazon S3 without the internet. What does the job need besides an S3 VPC endpoint?"
    a: "A **VPC configuration** with subnets and security groups, and a service role with **VPC permissions**.\nThe interface endpoint for Bedrock API calls does not cover the data path of the job."
    trap: true
    facts: [customization-vpc]
---
Private access keeps model traffic off the public internet, and encryption keys decide who can read what Bedrock stores. They are separate controls, and each has its own gaps.

### How it works

1. Create an interface endpoint for each Bedrock API the application calls, with private DNS.
2. Allow HTTPS in the endpoint security group and attach an endpoint policy.
3. Deny other paths in IAM with `aws:SourceVpce`.
4. Give jobs that move training or batch data a VPC configuration.
5. Choose customer managed keys for the resources that need your control.

The endpoint protects the path to Bedrock. It does not place the model inside the VPC.

| Control | What it limits |
|---|---|
| Endpoint policy | What passes through that endpoint |
| `aws:SourceVpce` in IAM | Calls that arrive any other way |
| Job VPC configuration | How a job reaches your data |
| KMS key | Who can use the encrypted resource |

### Exam cues

- If the question says no internet path to Bedrock, think interface endpoints, one per API family.
- If the question says block calls from outside the VPC, think `aws:SourceVpce`.
- If the question says keep fine-tuning data private in transit, think a VPC configuration on the customization job plus an S3 VPC endpoint.
- If the question says revoke access to a custom model quickly, think its KMS key.
- If the question says providers must not see prompts, know that Bedrock does not share them.

### Remember

- Default endpoint policy: full access.
- A fully managed knowledge base uses one key for transient and indexed data.
- A disabled key stops new cryptographic operations; cached data keys last until KMS is needed again.

> **Trap:** A key on the knowledge base does not encrypt a vector store you run yourself.
