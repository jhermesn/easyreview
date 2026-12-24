---
title: Versions, endpoints and agent delivery
level: associate
order: 30
facts:
  - id: versions
    text: "Creating an AgentCore Runtime creates version 1, and every update creates a new immutable version holding the complete configuration."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html
  - id: default-endpoint
    text: "The DEFAULT endpoint is updated automatically to the latest version, while other endpoints point to a given version until you explicitly update them."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html
  - id: repoint
    text: "Endpoints can be updated without downtime to point to a new version or back to an earlier one, with UpdateAgentRuntimeEndpoint."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html
  - id: digest
    text: "An Amazon ECR image can be pulled by digest instead of by tag, using the repository@digest form."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html
  - id: scan
    text: "Amazon ECR image scanning identifies software vulnerabilities in container images."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html
  - id: cfn
    text: "AWS CloudFormation has resource types for AgentCore, such as AWS::BedrockAgentCore::Runtime, Gateway and Memory."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-bedrockagentcore-runtime.html
  - id: cli
    text: "The AgentCore CLI uses AWS CDK to provision a project's resources, and you can edit the generated CDK stack to add more."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/develop-agents.html
  - id: exec-role
    text: "The runtime execution role is the IAM role that AgentCore Runtime assumes to run the agent, with permissions such as pulling the image, writing logs and traces and invoking models."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-permissions.html
  - id: caller
    text: "A caller needs permission for InvokeAgentRuntime, and the policies are evaluated on both the agent runtime and the endpoint being invoked."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/resource-based-policies.html
  - id: harness
    text: "With AgentCore harness, AgentCore runs the agent loop from a configuration of model, prompt, tools and memory; with Runtime you write the loop as code."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-vs-runtime.html
  - id: harness-limits
    text: "The harness does not support a choice of agent framework, graph or workflow orchestration patterns, or bidirectional streaming."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-vs-runtime.html
  - id: skills
    text: "A skill is a bundle of instructions and optional scripts for the AgentCore harness, taken from AWS skills, Git, Amazon S3 or the container's file system."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-skills.html
  - id: skills-demand
    text: "The harness puts only a skill's metadata in the system prompt and loads its full instructions when the agent needs them, which keeps the context small."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-skills.html
  - id: cli-flow
    text: "The AgentCore CLI creates a project with agentcore create, runs the agent locally with agentcore dev, provisions it with agentcore deploy and calls it with agentcore invoke."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-get-started-cli.html
  - id: cli-remove
    text: "agentcore remove changes only the project specification. A following agentcore deploy deletes the resources in AWS."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-cli-get-started.html
cards:
  - id: bedrock-agentcore-021
    q: "A team updates the container image of an agent on AgentCore Runtime. What happens to the previous configuration?"
    a: "It stays as an earlier immutable version. The update creates a new one."
    facts: [versions]
  - id: bedrock-agentcore-022
    q: "Production clients call the DEFAULT endpoint of an AgentCore runtime, and the team wants to test an update before users get it. What is wrong with this setup?"
    a: "DEFAULT moves to every new version at once.\nPoint production at a named endpoint and move it after the tests."
    trap: true
    facts: [default-endpoint]
  - id: bedrock-agentcore-023
    q: "A new agent version behind a named AgentCore Runtime endpoint misbehaves. What is the fastest rollback?"
    a: "Update the endpoint to the previous version.\nThe version still exists, so nothing is rebuilt."
    facts: [versions, repoint]
  - id: bedrock-agentcore-024
    q: "A pipeline for an AgentCore Runtime agent must deploy exactly the image that was built and scanned in Amazon ECR, even if someone pushes the same tag again. How should it refer to the image?"
    a: "By its digest (`repository@digest`) instead of a tag."
    facts: [digest, scan]
  - id: bedrock-agentcore-025
    q: "A company wants AgentCore runtimes, gateways and memory resources reviewed and deployed as templates. What can it use?"
    a: "AWS CloudFormation resource types, or AWS CDK as the AgentCore CLI does."
    facts: [cfn, cli]
  - id: bedrock-agentcore-026
    q: "An application can invoke an agent on AgentCore Runtime, but the agent gets access denied when it calls an Amazon Bedrock model. Which IAM identity needs the permission?"
    a: "The runtime's execution role, which the agent runs with. The caller's permission only covers the invocation."
    facts: [exec-role, caller]
  - id: bedrock-agentcore-027
    q: "A team wants an agent defined only by its model, instructions and tools, with no orchestration code. Which AgentCore option fits?"
    a: "AgentCore harness, which runs the agent loop from configuration."
    facts: [harness]
  - id: bedrock-agentcore-028
    q: "An agent needs a graph of fixed steps written with a chosen framework. Does the AgentCore harness or AgentCore Runtime fit?"
    a: "Runtime, with your own code.\nThe harness has no framework choice and no graph patterns."
    facts: [harness, harness-limits]
  - id: bedrock-agentcore-098
    q: "An AgentCore harness agent needs long instructions for several rare tasks, but they would fill the context on every request. What should the team use?"
    a: "**Skills**.\nOnly short metadata is in the prompt, and the full instructions load on demand."
    facts: [skills, skills-demand]
  - id: bedrock-agentcore-109
    q: "A developer runs agentcore remove all, but the AgentCore resources still exist in the AWS account. What is missing?"
    a: "A run of **agentcore deploy**.\nRemove only empties the project specification. Deploy applies it to the account."
    trap: true
    facts: [cli-remove]
  - id: bedrock-agentcore-110
    q: "Which AgentCore CLI command runs an agent on the developer's machine before anything is deployed?"
    a: "`agentcore dev`. It starts the runtime locally.\n`agentcore deploy` provisions the resources in AWS."
    facts: [cli-flow]
---
Agent releases work like other releases: an immutable version for each change and an endpoint that decides which version users reach. This lets you test a new prompt, image or setting before it takes traffic, and go back without a rebuild.

### How it works

1. Build the image, scan it and push it to Amazon ECR.
2. Create or update the runtime with the image digest. A new version appears.
3. Test that version through a test endpoint.
4. Update the production endpoint to the same version. To roll back, point it at the earlier one.

| Endpoint | Follows | Use |
|---|---|---|
| DEFAULT | Latest version, automatically | Development |
| Named (test) | The version you set | Checks before release |
| Named (production) | The version you set | Stable traffic |

### Exam cues

- If the question says test an update without affecting users, think named endpoint for production, because DEFAULT follows every update.
- If the question says roll back quickly, think update the endpoint to the previous version.
- If the question says no orchestration code, think harness; if it says own framework or graph, think Runtime.
- If the question says add expertise to a harness agent without a longer system prompt, think skills. A tool performs an action; a skill supplies instructions.
- If the question says the agent is denied a model or tool call, think execution role, not the caller.

### Remember

- Every update makes a new immutable version.
- Only DEFAULT moves by itself.
- The CLI builds on CDK; CloudFormation has AgentCore resource types.
- CLI order: create, dev, deploy, invoke. To delete: remove, then deploy.

> **Trap:** Pushing a new image with the same tag is not a release plan. Deploy by digest and move an endpoint.
