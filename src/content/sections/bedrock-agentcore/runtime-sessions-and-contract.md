---
title: Runtime sessions and service contract
level: associate
order: 20
facts:
  - id: microvm
    text: "Each AgentCore Runtime session runs in a dedicated microVM with isolated CPU, memory and filesystem, and when the session ends the microVM is terminated and its memory sanitized."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html
  - id: session-id
    text: "The application passes a runtimeSessionId of at least 33 characters and reuses it on related calls, so that they reach the same session and keep its context."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html
  - id: lifecycle
    text: "On microVMs a session's compute stops after 15 minutes idle by default or at a maximum lifetime of 8 hours; both values are configurable from 60 to 28,800 seconds."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-lifecycle-settings.html
  - id: ephemeral
    text: "What a session keeps in memory or on disk lasts only as long as its compute, unless session storage is configured for files; AgentCore Memory is the service for data that must outlive the session."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html
  - id: http
    text: "With the HTTP protocol, the container listens on port 8080 by default and serves POST /invocations for requests and /ping for health, with an optional /ws WebSocket path."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-http-protocol-contract.html
  - id: protocols
    text: "Besides HTTP, the runtime accepts MCP servers (default port 8000, path /mcp), A2A servers (port 9000, root path) and the AG-UI protocol."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-service-contract.html
  - id: agent-card
    text: "An A2A server must publish an Agent Card at /.well-known/agent-card.json so that other agents can discover its capabilities."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-a2a-protocol-contract.html
  - id: sdk
    text: "For runtime, you bring agent code in any framework or none, wrap it with the AgentCore SDK's BedrockAgentCoreApp entrypoint and keep the orchestration loop yourself."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-vs-runtime.html
  - id: artifacts
    text: "An agent can be deployed as a container image or as a .zip code package; direct code packages are limited to 250 MB."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-get-started-code-deploy.html
  - id: arch
    text: "The default CPU architecture is ARM64, x86_64 can be chosen only on platform version V2, and the architecture cannot be changed after the runtime is created."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html
  - id: busy
    text: "An agent doing background work answers /ping with the status HealthyBusy, which keeps the session alive past the idle timeout; the maximum lifetime still applies."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-long-run.html
  - id: billing
    text: "Runtime consumption pricing bills the CPU and memory that a session consumes, with no CPU charge while the agent only waits on I/O such as a model response; memory is still billed."
    source: https://aws.amazon.com/bedrock/agentcore/pricing/
  - id: pinning
    text: "On platform version V2 microVMs, a session created with a user identity is pinned to that user, and requests from other users with the same session ID are rejected. On V1 or Instances, the application must check which user owns a session."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html#runtime-session-pinning
  - id: shared-files
    text: "A file system that you attach, such as Amazon EFS, is shared by the sessions and agents that mount it, so the microVM does not isolate that data; managed session storage is separate for each session."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-filesystem-configurations.html
  - id: durations
    text: "A synchronous request can last 15 minutes and a streaming or WebSocket connection 60 minutes; an asynchronous job on microVMs can run for up to 8 hours."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/bedrock-agentcore-limits.html#invocation-limits
cards:
  - id: bedrock-agentcore-013
    q: "Two users call the same agent on AgentCore Runtime in two different sessions. Can one session read files that the other wrote to its local disk?"
    a: "No. Each session has its own microVM with isolated CPU, memory and filesystem."
    facts: [microvm]
  - id: bedrock-agentcore-014
    q: "An application calls an agent on AgentCore Runtime for several turns of one conversation, and the agent must keep its in-memory context. What must the application send?"
    a: "The same `runtimeSessionId` on every turn.\nIt routes the calls to the same session while its compute lives."
    facts: [session-id, ephemeral]
  - id: bedrock-agentcore-015
    q: "A user returns a day later to an agent on AgentCore Runtime (microVMs) with the same session ID. Is the data the agent held only in memory still there?"
    a: "No. The compute stops after idle time or at its maximum lifetime, and memory goes with it.\nKeep durable data in AgentCore Memory or another store."
    trap: true
    facts: [lifecycle, ephemeral]
  - id: bedrock-agentcore-016
    q: "A team writes its own HTTP server, without the AgentCore SDK, to host an agent on AgentCore Runtime. Which port and paths must it serve by default?"
    a: "Port 8080, with `POST /invocations` and `/ping`."
    facts: [http]
  - id: bedrock-agentcore-017
    q: "An agent on AgentCore Runtime must be discoverable by other agents over the A2A protocol. What must its server publish?"
    a: "An Agent Card at `/.well-known/agent-card.json`."
    facts: [agent-card]
  - id: bedrock-agentcore-018
    q: "A Python agent must run on AgentCore Runtime with the least server code to write. What should the team use?"
    a: "The AgentCore SDK's `BedrockAgentCoreApp` entrypoint around its own agent code.\nA hand-written server or an ECS service adds work."
    facts: [sdk, http]
  - id: bedrock-agentcore-019
    q: "An agent on AgentCore Runtime starts a background job that runs for an hour and then receives no more calls. What keeps the session from ending as idle?"
    a: "Reporting `HealthyBusy` on `/ping` while the job runs.\nThe maximum lifetime still ends the compute."
    facts: [busy, lifecycle]
  - id: bedrock-agentcore-020
    q: "An AgentCore Runtime agent with consumption pricing spends most of each request waiting for a model response. Is it charged for CPU during that wait?"
    a: "Not for CPU if nothing else runs, but the session's memory is still billed.\nStop sessions that are no longer needed."
    trap: true
    facts: [billing]
  - id: bedrock-agentcore-090
    q: "An AgentCore Runtime agent on platform version V1 gets a session ID from the client. Another user guesses that ID. Does the runtime reject the call?"
    a: "**No. On V1 the application must match users to their sessions.**\nPlatform version V2 on microVMs pins a session to the user identity that created it."
    trap: true
    facts: [pinning]
  - id: bedrock-agentcore-091
    q: "Sessions of an AgentCore Runtime agent mount one Amazon EFS file system. Does session isolation keep the files of each user apart?"
    a: "**No.** Attached file systems are shared by the sessions that mount them.\nUse managed session storage, or separate paths and permissions for each user."
    trap: true
    facts: [shared-files, microvm]
  - id: bedrock-agentcore-092
    q: "An agent on AgentCore Runtime needs three hours for a report, and its streaming connection drops after one hour. How should the work run?"
    a: "**As an asynchronous job that reports `HealthyBusy`**, with the result stored for a later call.\nA streaming connection lasts at most 60 minutes; a job on microVMs can last 8 hours."
    facts: [durations, busy]
---
AgentCore Runtime hosts your agent code and gives every conversation its own isolated environment. It does not write the agent loop: you bring the framework and the model, and follow a small contract so that the service can call your code.

### How it works

1. You package the agent as a container image or a code package and create a runtime.
2. The application calls it with a `runtimeSessionId`. The first call starts a microVM for that session.
3. Later calls with the same ID reach the same environment while it lives.
4. The compute stops when idle, at its maximum lifetime or when you stop it. In-memory state is gone.

| Protocol | Default port and path | Use |
|---|---|---|
| HTTP | 8080, `/invocations` and `/ping` | Requests from applications |
| MCP | 8000, `/mcp` | Tool servers |
| A2A | 9000, `/` plus an Agent Card | Agent to agent |
| AG-UI | 8080, `/invocations` and `/ws` | Interactive user interfaces |

### Exam cues

- If the question says host agent code with per-user isolation and no servers, think AgentCore Runtime, because each session gets a microVM.
- If the question says long background work is cut off as idle, think `HealthyBusy` on `/ping`, because it marks the session as active.
- If the question says keep data after the session ends, think AgentCore Memory or a database, not the microVM, because the microVM is terminated and its memory sanitized.
- If the question says least code to meet the contract in Python, think the SDK entrypoint, because it wraps agent code written in any framework.
- If the question says a stream ends after an hour, think an asynchronous job, because streaming connections have a 60 minute maximum.

### Remember

- Defaults: 15 minutes idle, 8 hours maximum lifetime on microVMs.
- Session ID: at least 33 characters, reused for one conversation.
- ARM64 by default. Direct code packages up to 250 MB.
- Consumption pricing: no CPU charge during pure I/O wait, memory still billed.
- Maximum times on microVMs: 15 minutes for a synchronous request, 60 minutes for a stream, 8 hours for an asynchronous job.

> **Trap:** A container built only for x86 fails on a default runtime, which is ARM64.

> **Trap:** MicroVM isolation covers the session environment, not a file system or database that many sessions share.
