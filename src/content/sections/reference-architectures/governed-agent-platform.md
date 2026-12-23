---
title: Agents on AgentCore with identity, policy and human approval
level: professional
order: 240
facts:
  - id: session
    text: AgentCore Runtime gives each session its own microVM with isolated compute, memory and filesystem, and on microVMs a session lasts up to 8 hours.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html
  - id: lambda-limit
    text: A standard Lambda function can run for at most 1,800 seconds (30 minutes).
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
  - id: inbound
    text: AgentCore Runtime can accept JWT bearer tokens from an identity provider and validates the issuer, signature and expiry.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-oauth.html
  - id: targets
    text: AgentCore Gateway presents targets such as Lambda functions, API Gateway REST API stages, OpenAPI schemas, Smithy models and MCP servers as tools of one MCP server.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-targets-mcp.html
  - id: cross-account
    text: For a Lambda target in another account, the function needs a resource-based policy that lets the gateway service role invoke it.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-prerequisites-permissions.html
  - id: outbound
    text: A gateway can reach a target with its service role, or exchange the user's access token for a scoped token that carries the identities of user and agent.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-outbound-auth.html
  - id: policy
    text: Policy in AgentCore intercepts agent traffic through a gateway and evaluates each request against Cedar policies, outside the agent's code, before the tool is reached.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html
  - id: memory
    text: AgentCore short-term memory keeps the raw events of a session, and long-term memory extracts facts, preferences and summaries asynchronously and keeps them across sessions.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-types.html
  - id: namespace
    text: Long-term memory is organized in namespaces, whose path can include the actor ID that says who the memory belongs to.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-organization.html
  - id: vpc
    text: AgentCore Runtime can be configured for a VPC, so it reaches private databases and internal APIs through network interfaces in your subnets.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-vpc.html
  - id: traces
    text: AgentCore Observability emits OpenTelemetry-compatible telemetry and stores metrics, spans and logs in CloudWatch.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html
  - id: online-eval
    text: AgentCore online evaluation continuously scores a sample of live production sessions.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html
  - id: callback
    text: A Step Functions task can wait for a human approval until its task token comes back with SendTaskSuccess or SendTaskFailure.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html
  - id: timeout
    text: A callback wait has no default timeout, and with TimeoutSeconds set, a task that gets no answer in time fails with States.Timeout.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-task.html
  - id: caps
    text: The AgentCore harness can cap reasoning cycles (maxIterations, default 75) and wall-clock time (timeoutSeconds, default 3600) per invocation.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-operations.html
  - id: tool-error
    text: A tool result sent back to a model can carry the status error, on supported models.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ToolResultBlock.html
  - id: breaker
    text: A circuit breaker stops a caller from retrying a service that has repeatedly failed or timed out, and detects when it works again.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html
diagrams:
  - id: governed-agent
    title: A signed-in user, an isolated agent session, tools behind a policy check and a person for risky actions
    facts: [session, inbound, targets, cross-account, outbound, policy, memory, namespace, vpc, traces, online-eval, callback, timeout, tool-error, breaker]
    width: 1350
    height: 700
    groups:
      - { label: Agent account, x: 230, y: 10, w: 830, h: 680, tone: neutral, icon: group-aws-account }
      - { label: VPC, x: 250, y: 345, w: 220, h: 140, tone: network, icon: group-virtual-private-cloud-vpc }
      - { label: Tool account A, x: 1085, y: 20, w: 240, h: 150, tone: neutral, icon: group-aws-account }
      - { label: Tool account B, x: 1085, y: 360, w: 240, h: 150, tone: neutral, icon: group-aws-account }
    nodes:
      - { id: idp, label: Identity provider, sub: issues JWT, x: 20, y: 40, w: 180, h: 86, tone: security, icon: cognito }
      - { id: user, label: User, x: 40, y: 180, w: 140, h: 86, tone: user, icon: res-users }
      - { id: model, label: Model, sub: Amazon Bedrock, x: 20, y: 340, w: 180, h: 86, tone: integration, icon: bedrock }
      - { id: approver, label: Approver, x: 40, y: 570, w: 140, h: 86, tone: user, icon: res-users }
      - { id: memory, label: Memory, sub: per user namespace, x: 270, y: 40, w: 180, h: 86, tone: database, icon: bedrock-agentcore }
      - { id: rt, label: Runtime session, sub: one microVM, x: 270, y: 180, w: 180, h: 86, tone: compute, icon: bedrock-agentcore }
      - { id: private, label: Private system, sub: internal API, x: 270, y: 380, w: 180, h: 86, tone: neutral, icon: res-server }
      - { id: aapi, label: Approval API, sub: signed-in approvers, x: 270, y: 570, w: 180, h: 86, tone: integration, icon: api-gateway }
      - { id: policy, label: Policy, sub: Cedar rules, x: 520, y: 40, w: 180, h: 86, tone: security, icon: bedrock-agentcore }
      - { id: gw, label: Gateway, sub: tools as MCP, x: 520, y: 180, w: 180, h: 86, tone: integration, icon: bedrock-agentcore }
      - { id: sfn, label: Step Functions, sub: approval wait, x: 520, y: 420, w: 180, h: 86, tone: integration, icon: step-functions }
      - { id: ident, label: Identity, sub: tool credentials, x: 720, y: 40, w: 170, h: 86, tone: security, icon: bedrock-agentcore }
      - { id: cb, label: Tool state, sub: circuit breaker, x: 720, y: 350, w: 180, h: 86, tone: database, icon: dynamodb }
      - { id: obs, label: CloudWatch, sub: traces and scores, x: 880, y: 180, w: 165, h: 86, tone: mgmt, icon: cloudwatch }
      - { id: fn, label: Tool function, sub: Lambda, x: 1115, y: 55, w: 180, h: 86, tone: compute, icon: lambda }
      - { id: mcp, label: MCP server, sub: team tools, x: 1115, y: 400, w: 180, h: 86, tone: compute, icon: res-server }
    edges:
      - { from: user, to: idp, step: 1 }
      - { from: user, to: rt, step: 2 }
      - { from: rt, to: memory, step: 3 }
      - { from: rt, to: model, step: 4 }
      - { from: rt, to: gw, step: 5 }
      - { from: gw, to: policy, step: 6 }
      - { from: gw, to: ident, step: 7 }
      - { from: gw, to: fn, step: 8 }
      - { from: gw, to: mcp, step: 8 }
      - { from: rt, to: private, step: 9 }
      - { from: gw, to: sfn, step: 10 }
      - { from: sfn, to: approver, step: 11 }
      - { from: approver, to: aapi, step: 12 }
      - { from: aapi, to: sfn, step: 12 }
      - { from: sfn, to: rt, step: 13, dashed: true }
      - { from: rt, to: cb, step: 14, dashed: true }
      - { from: gw, to: obs, step: 15 }
    steps:
      - "The user signs in and gets a token."
      - "The user calls the agent with the token, and the request runs in an isolated session."
      - "The agent loads the conversation and the long-term records in this user's namespace."
      - "The model plans the next action."
      - "The agent asks the gateway to call a tool."
      - "Policy checks the call against Cedar rules and can deny it."
      - "The gateway gets the credential for the target."
      - "It calls the tool in another account, where a resource policy admits the gateway role."
      - "The session reaches private systems through the VPC."
      - "A risky action starts a workflow that waits."
      - "The workflow notifies an authorized approver."
      - "The approver answers through an authenticated API, which returns the task token as success or failure."
      - "A rejection, or no answer before the timeout, ends the action and the agent is told."
      - "A tool error goes back to the model as an error result, and a tool that keeps failing is cut off."
      - "Traces and logs go to CloudWatch, where sampled sessions are scored."
cards:
  - id: reference-architectures-410
    q: "An agent on AWS holds a conversation and working files for up to a few hours per user, and one user's data must never be visible to another's session. Lambda or AgentCore Runtime?"
    a: "**AgentCore Runtime**.\n- Each session gets its own microVM, for up to 8 hours.\n- A standard Lambda function stops at 30 minutes."
    facts: [session, lambda-limit]
  - id: reference-architectures-411
    q: "An agent on AgentCore Gateway must use a Lambda function that another team owns in a different AWS account. What permission is needed on that function?"
    a: "A **resource-based policy** that lets the gateway service role invoke it."
    facts: [cross-account, targets]
  - id: reference-architectures-412
    q: "A downstream API must know which user an agent is acting for, instead of trusting one shared service role. What does AgentCore Gateway offer?"
    a: "**Token exchange** (on behalf of).\n- The user's token is exchanged for a scoped one that carries the user and the agent."
    facts: [outbound]
  - id: reference-architectures-413
    q: "A team puts 'never refund over 500 dollars' in an agent's system prompt on AWS. Why is that not enough, and what enforces it?"
    a: "A prompt can be ignored by the model. Use **Policy in AgentCore** with a Cedar rule on the gateway.\n- It is checked outside the agent's code before the tool runs."
    trap: true
    facts: [policy]
  - id: reference-architectures-414
    q: "Cedar policies allow an agent's refund tool only up to a limit, but larger refunds are still valid when a manager agrees. Can the policy alone wait for the manager on AWS?"
    a: "No. Policy decides allow or deny. Use a **Step Functions callback** for the pause.\n- The approver's answer returns the task token."
    trap: true
    facts: [policy, callback]
  - id: reference-architectures-415
    q: "An AWS Step Functions approval step for an agent waits for a manager. Unanswered requests must be rejected after one day. What is configured?"
    a: "**TimeoutSeconds** on the callback task, with a catch of `States.Timeout` that rejects.\n- A callback wait has no default timeout."
    facts: [callback, timeout]
  - id: reference-architectures-416
    q: "An agent on AgentCore must recall a user's preferences in a new session next week without showing them to other users. What is used?"
    a: "**Long-term memory** in a namespace that includes the actor ID.\n- Short-term memory holds the events of one session."
    facts: [memory, namespace]
  - id: reference-architectures-417
    q: "An agent in AgentCore Runtime must query an internal database that has no public address. What changes?"
    a: "Configure the runtime for the **VPC**.\n- It gets network interfaces in your subnets and reaches private resources."
    facts: [vpc]
  - id: reference-architectures-418
    q: "An agent run by the AgentCore harness sometimes loops for a long time and runs up cost. What bounds one invocation?"
    a: "**maxIterations** and **timeoutSeconds**.\n- The defaults are 75 cycles and 3600 seconds, so set lower caps for short tasks."
    facts: [caps]
  - id: reference-architectures-419
    q: "A tool used by an agent on AWS has been timing out for minutes and the agent keeps calling it. What should the design do?"
    a: "Open a **circuit breaker** for that tool and return an **error result** to the model.\n- The model can then answer or choose another way."
    facts: [breaker, tool-error]
---
An agent acts, so the design has to say who it acts for, what it may call and who approves what it should not decide alone. Each user gets an isolated session, every tool call passes one checked entry point, and risky actions wait for a person.

### How it works

1. The user's token starts an isolated session.
2. The agent reads memory and asks the model for the next step.
3. Tool calls go to the gateway, where policy decides and credentials are added.
4. Risky actions pause in a workflow until a person answers.
5. Errors return to the model, caps bound the loop and traces record it.

| Host for the agent | When it fits |
|---|---|
| AgentCore Runtime | Isolated sessions, long runs, any framework |
| Lambda | Short stateless steps within 30 minutes |
| ECS or Fargate | You want to run and scale the containers yourself |

| Gateway target | When it fits |
|---|---|
| Lambda function | Custom tool code |
| REST API stage or OpenAPI schema | An existing HTTP API |
| Smithy model | A service described by that model |
| MCP server | Tools that already speak MCP |

| Shape | When it fits |
|---|---|
| Single agent | One domain and a small set of tools |
| Multiple agents | Distinct specialties that need their own instructions and tools |

### Exam cues

- If the question says isolate users' sessions, think AgentCore Runtime.
- If the question says block a tool call whatever the model decides, think Policy at the gateway.
- If the question says act with the user's permissions downstream, think token exchange.
- If the question says wait for an approval, think a callback with a timeout.
- If the question says remember preferences next time, think long-term memory with a namespace per user.

### Remember

- Policy allows or denies. It does not wait for a person.
- A callback wait needs a timeout you set.
- A tool failure should reach the model as an error.

> **Trap:** A session ID that the client chooses is not identity. The backend must tie the session, the memory namespace and the tool credentials to the verified user.
