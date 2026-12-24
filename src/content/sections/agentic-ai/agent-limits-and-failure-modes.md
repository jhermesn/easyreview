---
title: Agent limits and failure modes
level: associate
order: 60
facts:
  - id: stop-conditions
    text: AWS advises stopping conditions for long-running agent workflows, such as a maximum duration with timeouts, and notes that token limits on responses can stop very long output.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost05-bp01.html
  - id: repeats
    text: AWS advises tracking tool invocations and reasoning steps and forcing termination after three identical repeated actions.
    source: https://aws.amazon.com/blogs/machine-learning/debugging-production-agents-with-amazon-bedrock-agentcore-observability/
  - id: loop-signs
    text: A looping agent shows a sharp rise in token use and session duration while the error rate stays low, so an alarm on tokens per session catches it early.
    source: https://aws.amazon.com/blogs/machine-learning/debugging-production-agents-with-amazon-bedrock-agentcore-observability/
  - id: handoffs
    text: A Strands swarm can cap handoffs and execution time and detect repetitive handoffs, which stops two agents from passing a task back and forth.
    source: https://aws.amazon.com/blogs/machine-learning/multi-agent-social-intelligence-with-strands-agents-and-amazon-bedrock/
  - id: handoff-state
    text: AWS advises handoff messages that are structured summaries with the task specification, relevant facts and constraints, instead of full transcripts.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentcost01-bp02.html
  - id: tool-failure
    text: When a tool fails, AWS advises retrying transient errors with exponential backoff, degrading to an alternative when the tool is unavailable and telling the user clearly.
    source: https://aws.amazon.com/blogs/machine-learning/debugging-production-agents-with-amazon-bedrock-agentcore-observability/
  - id: checkpoint
    text: AWS advises saving workflow state at checkpoints so that an interrupted agent resumes from the last completed one, with idempotency to avoid repeated side effects.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentrel03-bp03.html
  - id: lambda
    text: A standard Lambda function can run for at most 1,800 seconds (30 minutes).
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
  - id: apigw
    text: The API Gateway REST integration timeout is 29 seconds by default and can be raised for Regional and private APIs, possibly in exchange for a lower throttle quota.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html
  - id: agentcore-time
    text: AgentCore Runtime limits a synchronous request to 15 minutes and a streaming connection to 60 minutes, while asynchronous jobs can run 8 hours on microVMs and 14 days on Instances.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/bedrock-agentcore-limits.html
  - id: idle
    text: AgentCore Runtime ends a session after 15 idle minutes by default, and a server that reports HealthyBusy on /ping while working is not treated as idle.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html#session-lifecycle
  - id: sfn-timeout
    text: Without TimeoutSeconds a Step Functions task waiting for a callback or a .sync job can be stuck, and HeartbeatSeconds detects a silent task sooner.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/sfn-best-practices.html
  - id: heartbeat
    text: "AWS advises that agents report status through heartbeats, so that missed heartbeats are detected and the orchestration layer can reassign their tasks."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentrel04-bp04.html
  - id: deadlock
    text: "Two agents can wait for each other with no visible error; AWS advises treating a wait beyond a set timeout as a suspected deadlock and automatically reassigning the task, notifying a person, or both."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentops01-bp02.html
  - id: breaker
    text: "A circuit breaker stops calls to a service after repeated failures, returns an immediate failure instead, and detects when the service works again; retry with backoff suits transient errors."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html
cards:
  - id: agentic-ai-046
    q: An agent on AWS keeps calling one tool with the same arguments. What stops this reliably?
    a: "**Loop detection** in the agent framework.\nTrack the calls and force termination after a few identical ones, such as three."
    facts: [repeats]
  - id: agentic-ai-047
    q: The token use and session length of an agent on AWS jump, but its error rate stays near zero. Is the agent healthy?
    a: "Not necessarily. That is the pattern of a **loop**.\nAlarm on tokens per session, not on errors alone."
    trap: true
    facts: [loop-signs]
  - id: agentic-ai-048
    q: Two agents in a Strands swarm keep handing the same task to each other. Which controls end it?
    a: "**Repetitive handoff detection** with a cap on handoffs and on execution time."
    facts: [handoffs]
  - id: agentic-ai-049
    q: An agent on AWS delegates to another and sends it the whole conversation each time. What is the better handoff?
    a: "A **structured summary**: the task, the relevant facts and the constraints."
    facts: [handoff-state]
  - id: agentic-ai-050
    q: A tool used by an agent on AWS returns a temporary error. Should the whole agent run fail at once?
    a: "No. **Retry with exponential backoff**.\nIf the tool stays unavailable, use an alternative and tell the user."
    facts: [tool-failure]
  - id: agentic-ai-051
    q: A long agent workflow on AWS is interrupted near its end. What avoids redoing everything and repeating its actions?
    a: "**Checkpoints** of the state, with **idempotent** actions."
    facts: [checkpoint]
  - id: agentic-ai-052
    q: An agent behind an API Gateway REST API needs longer than 29 seconds to answer. Is 29 seconds a fixed ceiling?
    a: "No. It can be **raised for Regional and private APIs**.\nA throttle quota reduction may be required."
    trap: true
    facts: [apigw]
  - id: agentic-ai-053
    q: An agent on AgentCore Runtime needs two hours to finish a job. Can one synchronous request wait for it?
    a: "No. A synchronous request ends at **15 minutes**.\nRun it as an asynchronous job."
    trap: true
    facts: [agentcore-time]
  - id: agentic-ai-055
    q: A Step Functions task waits for a callback from an agent that may never answer. What bounds the wait?
    a: "**TimeoutSeconds**, with **HeartbeatSeconds** to notice a silent worker sooner."
    facts: [sfn-timeout]
  - id: agentic-ai-092
    q: "A worker agent on AWS stops responding after a handoff, and no error is raised. What should the orchestration have?"
    a: "**Heartbeats and a timeout** for each handoff.\nMissed heartbeats show the stall, and the task is reassigned or escalated to a person."
    facts: [heartbeat, deadlock]
  - id: agentic-ai-093
    q: "A tool that an agent on AWS uses has been down for an hour, and each request retries it several times. Is a longer backoff enough?"
    a: "No. Backoff suits short errors.\nA **circuit breaker** stops the calls, fails at once and tries again later, which saves load and tokens."
    trap: true
    facts: [breaker, tool-failure]
---
An agent decides its own next step, so it needs limits that it cannot change. Each limit also needs a planned ending: what the user is told and what is kept to resume.

### How it works

1. Cap steps and tokens in the agent loop, and watch for repeated actions.
2. Cap handoffs between agents and pass them structured state.
3. Put a timeout on each tool, each handoff and the whole run. Stop calling a tool that keeps failing.
4. Check the limits of every service on the path.
5. On a limit, return what is done, say what is missing and save the state.

| Symptom | Look at |
|---|---|
| Tokens and duration climb, few errors | A loop |
| A worker goes silent, no errors | Heartbeats and handoff timeout |
| A tool fails on every call | Circuit breaker |
| Work bounces between agents | Handoff limits and state |
| Answer stops mid-sentence | Stop reason and token limit |
| Request fails after a fixed time | Timeout of a service on the path |
| Session disappears during background work | Idle timeout and `/ping` |

### Exam cues

- If the question says the agent repeats itself, think loop detection and an iteration cap.
- If the question says a long job is cut after a set time, think the request limit of the host, then asynchronous work.
- If the question says a workflow waits forever, think TimeoutSeconds.
- If the question says a dependency keeps failing, think circuit breaker, because retries only add load.
- If the question says an agent stops reporting, think heartbeats and reassignment.
- If the question says resume after a failure, think checkpoints and idempotency.

### Remember

- Lambda: 30 minutes.
- API Gateway REST integration: 29 seconds by default.
- AgentCore Runtime: 15 minutes synchronous, 60 minutes streaming, 15 minutes idle by default.

> **Trap:** A cut answer is not always a network fault. Check why the model stopped and which limit on the path was reached.
