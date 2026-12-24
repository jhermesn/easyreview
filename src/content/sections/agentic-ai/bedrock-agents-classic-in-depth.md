---
title: Bedrock Agents Classic
level: professional
order: 100
facts:
  - id: status
    text: Amazon Bedrock Agents Classic closed to new customers on July 30, 2026; existing agents keep working in maintenance mode with no new features, and AWS recommends AgentCore.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html
  - id: frozen
    text: The model catalog of Agents Classic is frozen as of July 30, 2026, so models released later are offered through AgentCore.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html
  - id: user-input
    text: Without the built-in user input action group, an agent may use default values or make up a missing parameter; with it the agent asks the user.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-user-input.html
  - id: confirm
    text: User confirmation is enabled per action; the user answers CONFIRM or DENY, and a denied action is not run.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-userconfirmation.html
  - id: roc
    text: With return of control the application runs the action and sends the result in sessionState of a new InvokeAgent request, using the same invocationId.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-returncontrol.html
  - id: attributes
    text: sessionAttributes persist across the requests of one session, while promptSessionAttributes last for a single turn.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-session-state.html
  - id: trace-steps
    text: With trace enabled, InvokeAgent returns pre-processing, orchestration and post-processing traces, plus failure and guardrail traces where they apply.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: orchestration-trace
    text: An orchestration trace holds the rationale, the invocation input for an action group or knowledge base, and the observation that came back.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
  - id: alias
    text: An alias points to an immutable agent version, so an application can be moved back to an earlier version by changing the alias.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-agent.html
  - id: history
    text: In multi-agent collaboration, sharing the session's conversation history can be turned on for each collaborator.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/create-multi-agent-collaboration.html
  - id: eval-goal
    text: The AgentCore Evaluations goal success rate evaluator judges whether all user goals of a session were met.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/prompt-templates-builtin.html
  - id: eval-tool
    text: AgentCore Evaluations also has tool-level evaluators for tool selection accuracy and tool parameter accuracy.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/prompt-templates-builtin.html
cards:
  - id: agentic-ai-096
    q: A company already runs Amazon Bedrock Agents Classic agents. Did they stop working when the service closed to new customers in July 2026?
    a: "No. Existing agents continue in **maintenance mode**.\nNo new features are added, and AWS recommends AgentCore for new work."
    trap: true
    facts: [status]
  - id: agentic-ai-097
    q: A team wants a model released in late 2026 inside an existing Agents Classic agent. Can they select it?
    a: "No. The Agents Classic model catalog is **frozen**.\nMove the agent to AgentCore to use it."
    facts: [frozen]
  - id: agentic-ai-098
    q: An Agents Classic agent invents a date that the user never gave when it calls an API. What should be added?
    a: "The **user input** action group.\nThe agent then asks the user for the missing parameter."
    facts: [user-input]
  - id: agentic-ai-099
    q: An Agents Classic application must run an action itself and then let the agent continue. How does the result get back?
    a: "In **sessionState** of a new `InvokeAgent` request, with the same `invocationId`."
    facts: [roc]
  - id: agentic-ai-100
    q: An Agents Classic application passes a time zone that should apply to one turn only. Session attributes or prompt session attributes?
    a: "**promptSessionAttributes**.\nSession attributes persist for the whole session."
    facts: [attributes]
  - id: agentic-ai-101
    q: An Agents Classic agent chose the right action but sent a wrong parameter. Where in the trace is this visible?
    a: "In the **orchestration trace**, in the invocation input for the action group.\nThe rationale before it shows why."
    facts: [orchestration-trace, trace-steps]
  - id: agentic-ai-102
    q: A new version of an Agents Classic agent behaves badly in production. How is it rolled back without changing the application?
    a: "Point the **alias** back to the earlier version."
    facts: [alias]
  - id: agentic-ai-103
    q: A collaborator in Agents Classic answers as if it had not heard the earlier turns. What can be turned on?
    a: "**Conversation history sharing** for that collaborator."
    facts: [history]
  - id: agentic-ai-104
    q: A user of an Agents Classic application answers DENY to a confirmation request. Does the action still run?
    a: "No. The function or API is **not** invoked."
    facts: [confirm]
  - id: agentic-ai-105
    q: An agent on AWS reaches the user's goal in the end but often picks a wrong tool on the way. Does a goal success score alone show it?
    a: "No. Add **tool selection accuracy**, and parameter accuracy for the values passed."
    trap: true
    facts: [eval-goal, eval-tool]
---
Agents Classic is the earlier managed agent of Amazon Bedrock: you give it instructions and action groups, and it runs the loop. It is closed to new customers, but existing agents keep running.

### How it works

1. Action groups define what the agent can call.
2. For a missing value it can ask the user. For a sensitive action it can ask for confirmation.
3. A Lambda function runs the action, or control returns to the application.
4. The trace records each step, and an alias serves a fixed version.

| Need | Feature |
|---|---|
| Ask for a missing value | User input |
| Approve before an action | User confirmation |
| Run the action in your own application | Return of control |
| Facts for the whole session | Session attributes |
| Facts for one turn | Prompt session attributes |

### Exam cues

- If the question says the agent guesses parameters, think user input.
- If the question says debug why the agent did something, think the trace and its first wrong step.
- If the question says roll back an agent, think alias and version.
- If the question says new development of agents, think AgentCore.

### Remember

- Closed to new customers: July 30, 2026.
- Alias points to a version.

> **Trap:** "Closed to new customers" is not a shutdown. Accounts that already use the service keep it.
