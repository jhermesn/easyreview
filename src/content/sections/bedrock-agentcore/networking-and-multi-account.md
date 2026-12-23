---
title: Networking and multi-account agents
level: professional
order: 100
facts:
  - id: eni
    text: "In VPC mode, AgentCore creates elastic network interfaces in your subnets so that Runtime and built-in tools can reach private resources, controlled by security groups."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-vpc.html
  - id: shared-eni
    text: "Network interfaces are shared by agents that use the same subnet and security group configuration, and each takes a private IP address from the subnets."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-vpc.html
  - id: nat
    text: "A VPC mode agent gets internet access through private subnets with a route to a NAT gateway; placing it in a public subnet gives none."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-vpc.html
  - id: vpce
    text: "A VPC without internet access needs VPC endpoints for the services used, including Amazon ECR and Amazon S3 for container images."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-vpc.html
  - id: az
    text: "VPC subnets for Runtime and built-in tools must be in supported Availability Zones, otherwise resource creation fails."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-vpc.html
  - id: privatelink
    text: "Interface VPC endpoints (AWS PrivateLink) let callers reach AgentCore privately, including a separate endpoint for Gateway, and endpoint policies can restrict access."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/vpc-interface-endpoints.html
  - id: oauth-endpoint
    text: "VPC endpoint policies can restrict only IAM principals, so OAuth requests through an endpoint need the policy principal set to *."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/vpc-interface-endpoints.html
  - id: rbp
    text: "Runtime, Gateway and Memory support resource-based policies that can grant another account access."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/resource-based-policies.html
  - id: both
    text: "Cross-account invocation of a runtime needs resource-based policies on both the agent runtime and the agent endpoint."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/resource-based-policies.html
  - id: monitoring
    text: "CloudWatch cross-account observability shows agent metrics, traces and sessions from linked source accounts in one monitoring account."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-cross-account.html
  - id: trail
    text: "AgentCore Gateway records API calls in CloudTrail, with data event logging available for gateway resources."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html
  - id: quotas
    text: "AgentCore has per account quotas, such as agents and active session workloads, and some of them can be increased."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/bedrock-agentcore-limits.html
cards:
  - id: bedrock-agentcore-076
    q: "An agent on AgentCore Runtime must query a database that has only a private address. How is this set up?"
    a: "Run the runtime in VPC mode, with network interfaces in your subnets and security groups that allow the database."
    facts: [eni]
  - id: bedrock-agentcore-077
    q: "An agent on AgentCore Runtime in VPC mode is placed in public subnets but cannot reach a public API. Why?"
    a: "A public subnet gives its interface no internet access.\nUse private subnets with a route to a NAT gateway."
    trap: true
    facts: [nat]
  - id: bedrock-agentcore-078
    q: "A container agent on AgentCore Runtime runs in a VPC with no internet access. Which access must exist for its image?"
    a: "VPC endpoints for Amazon ECR and an Amazon S3 gateway endpoint."
    facts: [vpce]
  - id: bedrock-agentcore-079
    q: "Applications inside a VPC must invoke agents on AgentCore without crossing the internet. What should be created?"
    a: "Interface VPC endpoints for AgentCore, restricted by endpoint policies."
    facts: [privatelink]
  - id: bedrock-agentcore-080
    q: "A role in another account must invoke an agent on AgentCore Runtime without assuming a role in the agent's account. Which policies are needed on the AgentCore side?"
    a: "Resource-based policies on both the runtime and the endpoint."
    trap: true
    facts: [rbp, both]
  - id: bedrock-agentcore-081
    q: "A company runs agents in many workload accounts and wants one place to view their traces and sessions. What fits?"
    a: "CloudWatch cross-account observability with a monitoring account and linked source accounts."
    facts: [monitoring]
  - id: bedrock-agentcore-082
    q: "OAuth users fail to call an AgentCore Gateway through a VPC interface endpoint whose policy lists only IAM roles. What explains this?"
    a: "Endpoint policies can only name IAM principals.\nOAuth requests need `\"Principal\": \"*\"`."
    facts: [oauth-endpoint]
---
Agents often need private data and belong to different teams. Two questions decide the design: how traffic reaches the agent and its targets, and which account owns each piece.

### How it works

1. Choose public or VPC network mode for the runtime.
2. In VPC mode, give it private subnets in supported Availability Zones, security groups and the endpoints or NAT path it needs.
3. Let private callers in through interface endpoints.
4. Share runtimes, gateways or memory across accounts with resource-based policies.

A common layout is agents in workload accounts, a gateway with approved tools in a platform account, and a monitoring account for metrics and traces. Separate accounts also give each heavy workload its own quotas.

| Need | Use |
|---|---|
| Agent reaches a private database | VPC mode |
| Agent in a VPC reaches the internet | NAT gateway |
| Caller reaches AgentCore privately | Interface endpoint |
| Another account calls a resource | Resource-based policy |
| One view across accounts | Cross-account observability |

### Exam cues

- If the question says the agent needs private resources, think VPC mode, because it creates network interfaces in your subnets. For callers that must stay private, think PrivateLink endpoints.
- If the question says no internet, think VPC endpoints for every AWS service the agent calls, because without them the agent cannot reach services such as Amazon ECR and Amazon S3.
- If the question says cross-account invoke without role switching, think resource-based policies, because they grant the other account access to the runtime and its endpoint.

### Remember

- Public subnets do not give an agent internet access.
- Runtime plus endpoint: both need a policy for cross-account calls.
- Agents with the same subnets and security groups share network interfaces.

> **Trap:** VPC mode changes where the agent can connect. It does not decide who can invoke it.
