---
title: Agent Squad and shared state
level: professional
order: 80
facts:
  - id: squad
    text: AWS describes Agent Squad as an AWS Labs framework in which a classifier, often an LLM, selects the most appropriate agent for each request and context is kept through the interaction.
    source: https://aws.amazon.com/smart-business/resources-for-smb/ai-agent-framework/
  - id: supervisor-agent
    text: Agent Squad includes a SupervisorAgent that exposes team agents as tools, so that a lead agent can coordinate their work.
    source: https://aws.amazon.com/smart-business/resources-for-smb/ai-agent-framework/
  - id: guidance
    text: In an AWS guidance design, a Lambda function starts Agent Squad, an Amazon Bedrock classifier picks the agent, DynamoDB keeps the conversation history and complex cases go to a human agent.
    source: https://docs.aws.amazon.com/solutions/multi-agent-orchestration-on-aws/
  - id: isolation
    text: An AWS blog suggests Agent Squad for many specialized sub-agents with strict context isolation, and Strands for a single agent with tools.
    source: https://aws.amazon.com/blogs/machine-learning/strands-agents-sdk-a-technical-deep-dive-into-agent-architectures-and-observability/
  - id: strands-patterns
    text: Strands Agents offers agents as tools, swarm, graph and workflow patterns for agents that work together.
    source: https://aws.amazon.com/blogs/machine-learning/multi-agent-collaboration-patterns-with-strands-agents-and-amazon-nova/
  - id: overlap
    text: AWS advises giving each agent in a team a clearly designated role and minimizing overlapping responsibilities.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-multi-agent-collaboration.html
  - id: routing-latency
    text: In Bedrock Agents Classic, a supervisor can coordinate the collaborators' responses or only route to one of them, and routing reduces latency.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/create-multi-agent-collaboration.html
  - id: locking
    text: Optimistic locking in DynamoDB checks a version number in a condition expression, so a write fails with ConditionalCheckFailedException when another process changed the item first.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/BestPractices_OptimisticLocking.html
  - id: handoff-memory
    text: AWS advises that collaborating agents share common context through a managed memory layer and pass structured handoffs instead of full transcripts.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentcost01-bp02.html
  - id: propagate
    text: AgentCore observability can propagate a session ID and a trace ID across invocations, through request headers such as the runtime session ID and traceparent.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html
  - id: propagation-error
    text: In multi-agent systems a wrong output can spread when it becomes the input of another agent, and traces help find where the logic broke.
    source: https://aws.amazon.com/blogs/machine-learning/debugging-production-agents-with-amazon-bedrock-agentcore-observability/
  - id: squad-languages
    text: "Agent Squad has quickstarts for Python and TypeScript, ready components, and room for custom agents and message storage."
    source: https://aws.amazon.com/smart-business/resources-for-smb/ai-agent-framework/
  - id: squad-host
    text: "Agent Squad is a framework that you run on your own compute, such as the Lambda function in the AWS guidance."
    source: https://docs.aws.amazon.com/solutions/multi-agent-orchestration-on-aws/
  - id: runtime-host
    text: "AgentCore Runtime is a serverless host for agents built with any framework."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html
cards:
  - id: agentic-ai-066
    q: Each message to an assistant on AWS belongs to one of several specialist agents. Which framework puts a classifier in front to choose the agent?
    a: "**Agent Squad**.\nA classifier picks the agent for each request and context is kept across the conversation."
    facts: [squad]
  - id: agentic-ai-067
    q: An Agent Squad application on AWS must remember conversations across stateless Lambda invocations. Where does the AWS guidance keep them?
    a: "In **DynamoDB**, as conversation history and session data."
    facts: [guidance]
  - id: agentic-ai-068
    q: With Agent Squad on AWS, one request needs the work of several specialists in a single answer. Is classifier routing to one agent enough?
    a: "No. Use a **SupervisorAgent**.\nIt calls the team agents as tools and coordinates their work."
    trap: true
    facts: [supervisor-agent, squad]
  - id: agentic-ai-069
    q: A team needs many specialist agents on AWS whose contexts must stay strictly separate. Which fits better, Agent Squad or a single Strands agent?
    a: "**Agent Squad**.\nA single Strands agent with tools suits cases that lean on one model's reasoning."
    facts: [isolation]
  - id: agentic-ai-070
    q: A supervisor keeps sending requests to the wrong collaborator agent on AWS. What should be fixed first?
    a: "The agents' **roles**.\nDefine each one clearly and remove overlapping responsibilities."
    facts: [overlap]
  - id: agentic-ai-071
    q: Each request to an Agents Classic team needs exactly one specialist, and replies are slow. Which supervisor mode helps?
    a: "**Supervisor with routing**.\nRouting to one collaborator takes less time than coordinating responses."
    facts: [routing-latency]
  - id: agentic-ai-072
    q: Two agents on AWS update the same DynamoDB record, and one silently overwrites the other. What prevents it?
    a: "**Optimistic locking**: a version number checked by a condition expression.\nThe stale write fails and can be retried."
    facts: [locking]
  - id: agentic-ai-073
    q: A supervisor and remote collaborators on AgentCore produce traces that cannot be joined. What must be passed along?
    a: "The **session ID** and **trace ID**, in the request headers of each call."
    facts: [propagate]
  - id: agentic-ai-074
    q: The final answer of a multi-agent system on AWS is wrong, but no call failed. Is the last agent the one to fix?
    a: "Not necessarily. An earlier wrong output may have been passed on.\nFollow the traces to the first step where the logic broke."
    trap: true
    facts: [propagation-error]
  - id: agentic-ai-127
    q: "A team adopts Agent Squad on AWS and expects it to host its agents. Is that right?"
    a: "No. Agent Squad is a **framework**, so the team runs it, for example on Lambda.\nAgentCore Runtime is a managed host."
    trap: true
    facts: [squad-host, runtime-host]
---
When several agents serve one user, something has to pick who answers and keep them consistent. Agent Squad picks with a classifier. A supervisor picks and combines with its own reasoning.

### How it works

1. The classifier reads the request and selects one agent.
2. The agent answers, and the history is stored.
3. Shared data lives in a record or memory service, with writes checked for conflicts.
4. Session and trace IDs travel with every call, so one request can be followed across agents.

| Need | Choose |
|---|---|
| One specialist per message | Classifier routing (Agent Squad) |
| Several specialists in one answer | Supervisor with agents as tools |
| Closer cooperation in code | Strands swarm, graph or workflow |
| Fixed, auditable steps | A workflow |

### Exam cues

- If the question says classify each message and send it to one agent, think Agent Squad.
- If the question says combine several agents in one reply, think a supervisor.
- If the question says wrong agent chosen, think overlapping roles.
- If the question says lost updates to shared state, think optimistic locking.
- If the question says follow a request across agents, think propagated session and trace IDs.

### Remember

- Keep roles distinct.
- Pass structured handoffs, not transcripts.
- Agent Squad: Python and TypeScript, on compute that you run.
- DynamoDB conflict: `ConditionalCheckFailedException`.

> **Trap:** A classifier selects one agent for a turn. It does not merge the work of several.
