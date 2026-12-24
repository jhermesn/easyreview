---
title: MCP and A2A
level: associate
order: 30
facts:
  - id: discover
    text: MCP servers host tools that clients discover and invoke over JSON-RPC 2.0, so tools are packaged and updated apart from the agent that uses them.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-strategies/what-is-mcp.html
  - id: stdio
    text: With the stdio transport, the MCP client launches the server as a subprocess on the same machine and exchanges messages through its standard input and output.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-deployment-patterns-on-aws/faq.html
  - id: remote
    text: A remote MCP server is reached over HTTP or HTTPS by any connected client, which allows central control of authentication, authorization and server versions.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-strategies/mcp-hosting-strategy.html
  - id: local-auth
    text: Local MCP hosting needs no authentication between client and server, and the tools inherit the network access of the user's machine and can use locally stored credentials.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-strategies/mcp-hosting-strategy.html
  - id: split
    text: MCP connects a single agent to its tools and data, while A2A lets multiple agents coordinate with one another, and one system can use both.
    source: https://aws.amazon.com/blogs/machine-learning/introducing-agent-to-agent-protocol-support-in-amazon-bedrock-agentcore-runtime/
  - id: independent
    text: With A2A, agents built with different frameworks and hosted on different systems can work together, and each can be developed, deployed and upgraded as an independent unit.
    source: https://aws.amazon.com/blogs/machine-learning/introducing-agent-to-agent-protocol-support-in-amazon-bedrock-agentcore-runtime/
  - id: task
    text: In A2A each unit of work is a task with a unique ID and a lifecycle; it can run for a long time, take several turns and produce artifacts as output.
    source: https://aws.amazon.com/blogs/machine-learning/introducing-agent-to-agent-protocol-support-in-amazon-bedrock-agentcore-runtime/
  - id: no-shared-memory
    text: A2A agents collaborate over standard HTTP and JSON without sharing memory, and an agent doing a lengthy job can report progress.
    source: https://aws.amazon.com/blogs/big-data/build-a-data-foundation-for-agentic-ai-on-aws-from-lakehouse-to-mcp/
  - id: card
    text: An A2A agent card is a JSON document that advertises an agent's identity, skills, endpoint and authentication requirements, so that others can discover it.
    source: https://aws.amazon.com/blogs/machine-learning/introducing-agent-to-agent-protocol-support-in-amazon-bedrock-agentcore-runtime/
  - id: contract
    text: In AgentCore Runtime an A2A server listens on port 9000 at the root path and serves its card at /.well-known/agent-card.json, while an MCP server is expected on port 8000 at /mcp by default.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-a2a.html
  - id: auth
    text: AgentCore Runtime authenticates A2A requests with AWS SigV4 or OAuth 2.0.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-a2a.html
  - id: agent-tool
    text: A specialized agent can also be used as a tool of another agent; this is distinct from A2A, which provides interoperability between agents of any framework.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-strategies/mcp-tool-strategy-scope.html
  - id: mcp-lambda
    text: "An MCP server on AWS Lambda behind Amazon API Gateway suits variable workloads with no idle compute cost, but it has cold starts and limits on time and memory, and durable state must be stored outside the function."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-deployment-patterns-on-aws/deployment-pattern-2-aws-lambda-amazon-api-gateway.html
  - id: mcp-containers
    text: "Each Lambda invocation handles one request. For an MCP server that needs a GPU or shares compute across concurrent requests, AWS points to Amazon ECS or Amazon EKS on GPU-enabled EC2 instances."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-deployment-patterns-on-aws/deployment-pattern-2-aws-lambda-amazon-api-gateway.html
  - id: mcp-runtime
    text: "AgentCore Runtime can host MCP servers, both stateless and stateful."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-mcp.html
cards:
  - id: agentic-ai-017
    q: An agent must get the current stock level from a function with a fixed input schema. Is this a job for MCP or for A2A?
    a: "**MCP**.\nIt connects an agent to tools and data. A2A is for coordinating with another agent."
    facts: [split, discover]
  - id: agentic-ai-018
    q: An agent must hand a goal to another team's agent, built with a different framework and deployed on its own. Which protocol fits?
    a: "**A2A**.\nIt lets independently deployed agents of different frameworks work together."
    facts: [split, independent]
  - id: agentic-ai-019
    q: A job delegated to a remote agent over A2A takes a long time. Must the protocol treat it as one short request and reply?
    a: "No. The work is an A2A **task** with an ID and a lifecycle.\nIt can be long-running, report progress and end with artifacts."
    trap: true
    facts: [task, no-shared-memory]
  - id: agentic-ai-020
    q: How does a client learn what a remote A2A agent can do and how to authenticate to it?
    a: "It reads the agent's **agent card**.\nThe JSON document lists identity, skills, endpoint and authentication."
    facts: [card]
  - id: agentic-ai-021
    q: An MCP server is configured with the stdio transport. Can a teammate on another computer connect to that running server?
    a: "No. The client starts it as a **local subprocess** and talks over standard input and output.\nFor shared access, host it remotely over HTTP."
    trap: true
    facts: [stdio, remote]
  - id: agentic-ai-022
    q: A local MCP server worked without any authentication. It is now to be offered to many clients over the network. What must be added?
    a: "**Authentication and authorization** for the remote server.\nLocal hosting needed none between client and server."
    facts: [local-auth, remote]
  - id: agentic-ai-023
    q: "An MCP server and an A2A server both run on AgentCore Runtime. On which port is each expected by default?"
    a: "The MCP server on port **8000**, at `/mcp`.\nThe A2A server on port **9000**, at the root path."
    facts: [contract]
  - id: agentic-ai-024
    q: A procurement agent queries its own product database and also places orders with a supplier's agent. Must one protocol be chosen for both links?
    a: "No. Use **MCP** to the database and **A2A** to the supplier agent.\nThe two protocols work together."
    trap: true
    facts: [split]
  - id: agentic-ai-025
    q: A supervisor and its specialist agents run in one program owned by one team. Is A2A needed between them?
    a: "No. The specialists can be **agents as tools** in code.\nA2A pays off for interoperability between separately deployed agents."
    trap: true
    facts: [agent-tool, independent]
  - id: agentic-ai-094
    q: "Your own MCP server gets short requests with long quiet periods and keeps no state. Which AWS hosting has no idle compute cost?"
    a: "**AWS Lambda behind Amazon API Gateway**.\nIf state is needed later, keep it in a store such as DynamoDB."
    facts: [mcp-lambda]
  - id: agentic-ai-095
    q: "An MCP server must load a model on a GPU and share it across concurrent requests. Does AWS Lambda fit?"
    a: "No. Each Lambda invocation handles one request, so nothing is shared.\nUse **Amazon ECS or EKS on GPU instances**."
    trap: true
    facts: [mcp-containers, mcp-lambda]
---
MCP and A2A are two open protocols with different ends. MCP is how an agent reaches a tool. A2A is how an agent reaches another agent that works on its own side.

### How it works

1. With MCP, a client asks a server which tools it has and then calls them.
2. A local server runs as a subprocess over stdio. A remote server is reached over HTTP and needs authentication.
3. With A2A, a client reads the remote agent's card, then sends it a task.
4. The remote agent does the work with its own setup, may report progress and returns artifacts.

| Need | Choose |
|---|---|
| Call a function with a known schema | MCP |
| Delegate a goal to an independent agent | A2A |
| Specialists inside one program | Agents as tools, no protocol |
| Agent that both uses tools and asks peers | MCP and A2A |

| Your MCP server | Host |
|---|---|
| Variable traffic, short requests | Lambda behind API Gateway |
| GPU or compute shared across requests | ECS or EKS |
| Managed hosting next to your agents | AgentCore Runtime |

| On AgentCore Runtime | MCP server | A2A server |
|---|---|---|
| Default port and path | 8000, `/mcp` | 9000, `/` |
| Discovery | Tool list | Agent card |

### Exam cues

- If the question says tools, data or APIs for one agent, think MCP.
- If the question says agents of different teams or frameworks must cooperate, think A2A, because each stays independently deployed.
- If the question says discover another agent's skills, think agent card.
- If the question says a server on the developer's own machine, think stdio.
- If the question says host an MCP server for uneven traffic, think Lambda with API Gateway, because it scales with requests.
- If the question says many clients share one server, think a remote HTTP server with authentication.

### Remember

- A2A card path: `/.well-known/agent-card.json`.
- A2A work is a task that can be long-running.
- AgentCore Runtime accepts SigV4 or OAuth 2.0 for A2A.

> **Trap:** Moving a local server to the network is not only a transport change. It also gains callers you must authenticate and authorize.
