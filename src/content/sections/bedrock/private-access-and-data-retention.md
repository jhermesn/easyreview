---
title: Private access and data retention
level: associate
order: 190
facts:
  - id: runtime-endpoint
    text: Inference from a private VPC uses the bedrock-runtime interface endpoint; the bedrock endpoint covers control plane actions only.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html
  - id: endpoint-policy
    text: An endpoint policy on a Bedrock interface endpoint limits which principals can call which actions on which resources through it; the default policy allows full access.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html
  - id: endpoint-sg
    text: The security group of an interface endpoint must allow inbound HTTPS from the resources that call the service.
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html
  - id: retention-none
    text: The Bedrock data retention mode none keeps inputs and outputs out of durable storage, except for content flagged as potential child sexual abuse material as described in the AWS Service Terms.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
  - id: retention-order
    text: A Bedrock project retention mode takes precedence over the account mode, unless it is inherit; with no setting, the default of the model applies.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
  - id: retention-scope
    text: A Bedrock retention setting covers a single Region, and bedrock-runtime and bedrock-mantle each have a setting of their own.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
  - id: retention-required
    text: With mode none, Bedrock blocks requests to a model that requires data retention; a trusted access program can lift this, for example OpenAI Zero Data Retention.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
cards:
  - id: bedrock-177
    q: A VPC has an interface endpoint for `bedrock`, but model calls still time out in private subnets. What is missing?
    a: "An interface endpoint for `bedrock-runtime`.\nThe `bedrock` endpoint serves control plane actions."
    trap: true
    facts: [runtime-endpoint]
  - id: bedrock-178
    q: An Amazon Bedrock interface endpoint exists, but calls from application instances time out. Which endpoint setting should you check?
    a: The security group of the endpoint. It must allow inbound HTTPS from the instances.
    facts: [endpoint-sg]
  - id: bedrock-179
    q: All roles in a VPC must be able to invoke only approved Amazon Bedrock models through the endpoint. What enforces that at the endpoint itself?
    a: "An endpoint policy that lists the allowed actions and model ARNs.\nA security group filters ports and sources, not models."
    facts: [endpoint-policy]
  - id: bedrock-180
    q: A company forbids storage of prompts and outputs in Amazon Bedrock. Which setting does it use, and where?
    a: Data retention mode `none`, in each Region and for each endpoint that it uses.
    facts: [retention-none, retention-scope]
  - id: bedrock-181
    q: An Amazon Bedrock account has retention mode `none`, but one project has mode `default`. Which one applies to requests through the project?
    a: "The project mode.\nA project follows the account only when its mode is `inherit`."
    facts: [retention-order]
  - id: bedrock-182
    q: With Amazon Bedrock retention mode `none`, calls to one model return an error while others work. Why?
    a: "That model requires data retention.\nBedrock blocks the request instead of ignoring the setting."
    facts: [retention-required]
---
Private access decides how requests reach Amazon Bedrock and who can send them. Data retention decides whether inputs and outputs are kept after the answer. They are separate settings, and a guardrail replaces neither.

### How it works

1. Create an interface endpoint for `bedrock-runtime` in the VPC. Add `bedrock` only for control plane actions.
2. Allow inbound HTTPS in the endpoint security group, then limit actions and models with an endpoint policy.
3. Choose a retention mode, such as `none` to forbid storage. Set it for the account or for a project.
4. Repeat the retention setting in every Region and for both inference endpoints if you use both.

### Exam cues

- If the question says private inference fails although a Bedrock endpoint exists, think `bedrock-runtime`, because inference and control plane have different endpoints.
- If the question says restrict models for everything in the VPC, think an endpoint policy, because it applies to every call through the endpoint.
- If the question says prompts must not be stored, think retention mode `none`, because private connectivity does not affect storage.

### Remember

- Order of retention settings: project, then account, then the default of the model.
- Retention settings are per Region and per endpoint.

> **Trap:** PrivateLink keeps traffic off the internet. It says nothing about how long inputs and outputs are kept.
