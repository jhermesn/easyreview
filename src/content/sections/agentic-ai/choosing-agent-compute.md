---
title: Where to run an agent
level: professional
order: 90
facts:
  - id: runtime
    text: AgentCore Runtime is serverless hosting with a dedicated microVM per session; sessions last up to 8 hours on microVMs or 14 days on Instances.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html
  - id: auth
    text: AgentCore Runtime authenticates callers with AWS IAM (SigV4) or OAuth 2.0 before a request is processed.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html
  - id: ephemeral
    text: AgentCore Runtime session state is ephemeral, so durable context belongs in AgentCore Memory.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html
  - id: harness
    text: With AgentCore Runtime you write the orchestration loop; the AgentCore harness provides the loop and takes model, tools and limits as configuration.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-vs-runtime.html
  - id: runtime-cost
    text: On AgentCore Runtime microVMs, CPU is not charged while the agent only waits for a model or tool, and billing covers the CPU and memory the session consumes.
    source: https://aws.amazon.com/bedrock/agentcore/pricing/
  - id: lambda-limit
    text: A standard Lambda function can run for at most 1,800 seconds (30 minutes).
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
  - id: lambda-cost
    text: Lambda function duration is billed from the time the code starts until it returns or terminates, according to the memory allocated.
    source: https://aws.amazon.com/lambda/pricing/
  - id: fargate-cost
    text: Fargate is priced on the vCPU and memory requested, from the start of the image download until the task or Pod terminates.
    source: https://aws.amazon.com/fargate/pricing/
  - id: task-isolation
    text: Each Fargate task has its own isolation boundary and does not share the kernel, CPU or memory with another task.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html
  - id: gpu
    text: For GPU-backed processing, AWS points to Amazon ECS or EKS on GPU-enabled EC2 instances instead of Lambda.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-deployment-patterns-on-aws/deployment-pattern-2-aws-lambda-amazon-api-gateway.html
  - id: standard
    text: Standard Step Functions workflows run up to one year, keep execution history for audit and are billed by state transition.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html
  - id: retry
    text: Step Functions states can define Retry and Catch rules, so errors are handled step by step.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
  - id: serverless-many
    text: "Step Functions fits work that coordinates several AWS services in steps, with error handling, parallel work or human approval."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html
cards:
  - id: agentic-ai-075
    q: An agent on AWS spends most of each turn waiting for model and tool replies. How do AgentCore Runtime and Lambda differ in what that wait costs?
    a: "On **AgentCore Runtime** microVMs, waiting incurs no CPU charge; consumed memory is still billed.\n**Lambda** bills the whole duration of the function."
    facts: [runtime-cost, lambda-cost]
  - id: agentic-ai-076
    q: A team runs an agent on Fargate that sits idle between user messages. Do idle periods stop the charges?
    a: "No. Fargate charges for the requested vCPU and memory **while the task runs**."
    trap: true
    facts: [fargate-cost]
  - id: agentic-ai-077
    q: One Fargate task serves the agent sessions of many tenants. Does Fargate isolate those tenants from each other?
    a: "No. The boundary is between **tasks**, not between sessions inside one.\nAgentCore Runtime gives each session its own microVM."
    trap: true
    facts: [task-isolation, runtime]
  - id: agentic-ai-078
    q: An agent needs a model that runs on a GPU inside its own compute on AWS. Lambda or containers?
    a: "**ECS or EKS** on GPU-enabled EC2 instances."
    facts: [gpu]
  - id: agentic-ai-079
    q: A team wants an agent on AWS by declaring the model, prompt and tools, with no loop code. Which AgentCore option fits?
    a: "The **AgentCore harness**.\nRuntime is for your own agent code and loop."
    facts: [harness]
  - id: agentic-ai-080
    q: An agent on AgentCore Runtime keeps user preferences only in session memory, and they vanish. Why?
    a: "Session state is **ephemeral**.\nStore context that must last in AgentCore Memory."
    facts: [ephemeral]
  - id: agentic-ai-081
    q: A process on AWS has known steps, must record each one for auditors and retry a failed step alone. What should drive it?
    a: "A Step Functions **Standard** workflow.\nIt keeps history and has Retry and Catch per state."
    facts: [standard, retry]
  - id: agentic-ai-082
    q: One step of an otherwise fixed business process on AWS needs open-ended judgment. Must the whole process become an agent?
    a: "No. Keep a **Step Functions workflow** and call an agent in that one step, for example an AgentCore harness."
    trap: true
    facts: [standard, harness]
  - id: agentic-ai-083
    q: A chat agent on AWS needs signed-in users and isolated sessions with no servers to manage. Which host fits best?
    a: "**AgentCore Runtime**.\nIt authenticates with IAM or OAuth and runs each session in its own microVM."
    facts: [runtime, auth]
  - id: agentic-ai-084
    q: A small event-driven agent on AWS finishes in under a minute and keeps no state between events. Which compute is enough?
    a: "**Lambda**.\nThe run is far below its 30-minute limit and needs no long session."
    facts: [lambda-limit, lambda-cost]
  - id: agentic-ai-128
    q: "An AI application on AWS must be serverless, and no other need is given. Does that point to Step Functions?"
    a: "Not by itself. AgentCore Runtime and Lambda are serverless too.\nLook for audit, retries, approvals or several services before you choose **Step Functions**."
    trap: true
    facts: [serverless-many, runtime]
---
The same agent code can run on several kinds of compute. What differs is how long it may run, who isolates users, what an idle wait costs and who recovers a failed step.

### How it works

1. Decide whether the steps are known. Known steps point to a workflow.
2. For an agent, look at how long a session lasts and what isolation it needs.
3. Compare what you pay while it waits.
4. Keep durable state outside the compute.

| Host | When it fits | You own |
|---|---|---|
| AgentCore Runtime or harness | Interactive agents with isolated sessions | Agent code, or only configuration |
| Lambda | Short, stateless, event-driven | State outside the function |
| ECS or EKS | GPUs, sidecars, an existing platform | Scaling, patching, user separation |
| Step Functions | Known steps, long waits, audit | The workflow definition |

### Exam cues

- If the question says isolated session per user without servers, think AgentCore Runtime, because each session gets its own microVM.
- If the question says short event handler, think Lambda, because a function is billed only while its code runs, up to 30 minutes.
- If the question says GPU or a custom platform, think ECS or EKS, because Lambda has no GPU and these run on GPU-enabled EC2 instances.
- If the question says each step visible and retried, think Step Functions, because it keeps execution history and each state can define Retry and Catch.
- If the only need is serverless, keep looking, because AgentCore Runtime, Lambda and Step Functions all are.

### Remember

- Lambda: 30 minutes. Runtime microVM session: 8 hours.
- Lambda bills the wait. Runtime does not charge CPU for it.

> **Trap:** Containers do not separate your users for you. A task that serves many sessions shares its memory among them.
