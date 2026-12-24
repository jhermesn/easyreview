---
title: Gateway targets and tool discovery
level: associate
order: 50
facts:
  - id: one-endpoint
    text: "AgentCore Gateway combines the tools of all its MCP targets into one virtual MCP server, so agents reach many sources through one endpoint."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-core-concepts.html
  - id: targets
    text: "MCP targets include Lambda functions, API Gateway REST API stages, OpenAPI schemas, Smithy models, MCP servers, integration provider templates and built-in connectors."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-targets-mcp.html
  - id: lambda
    text: "For a Lambda target you give a tool schema; the arguments arrive as the event object and the context object carries the tool name in bedrockAgentCoreToolName."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-add-target-lambda.html
  - id: naming
    text: "A gateway tool name is the target name, three underscores and the tool name, so the function must strip the prefix before matching its own tool."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-tool-naming.html
  - id: description
    text: "Each tool in a tool schema requires a name and a description of its purpose and usage, besides its input schema."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-add-target-lambda.html
  - id: inbound
    text: "Gateway inbound authorization decides who may call it, with IAM identities or JSON Web Tokens from an identity provider."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-inbound-auth.html
  - id: outbound
    text: "Outbound authorization to a target can use the gateway service role with SigV4, the caller's IAM credentials, OAuth or an API key, depending on the target type."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-outbound-auth.html
  - id: credentials
    text: "For Lambda and Smithy targets the gateway uses its execution role; for OpenAPI and MCP server targets you can attach a credential provider that stores the API key or OAuth credentials."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-core-concepts.html
  - id: search
    text: "A gateway with semantic search offers a tool that finds tools from a natural language query, which helps when there are many tools."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-using-mcp-semantic-search.html
  - id: search-benefit
    text: "Semantic tool selection lets agents work with thousands of tools while keeping the prompt small and latency lower."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html
  - id: sync
    text: "When the tools of an MCP server target in the default listing mode change, call SynchronizeGatewayTargets to refresh the gateway's catalog."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-target-MCPservers.html
  - id: output-schema
    text: "In the tool definition of a Lambda target, the output schema is optional; the name, description and input schema are required."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-add-target-lambda.html
cards:
  - id: bedrock-agentcore-038
    q: "Several agents need the same internal tools: a few Lambda functions and a REST API described by OpenAPI. How can they share them without an adapter in each agent?"
    a: "Add them as targets of one AgentCore Gateway.\nAgents see them as MCP tools at one endpoint."
    facts: [one-endpoint, targets]
  - id: bedrock-agentcore-039
    q: "A Lambda function behind an AgentCore Gateway serves several tools. How does the function learn which tool was called?"
    a: "From `bedrockAgentCoreToolName` in the context object, not from the event.\nThe event holds only the arguments."
    trap: true
    facts: [lambda]
  - id: bedrock-agentcore-040
    q: "A Lambda target of an AgentCore Gateway compares the received tool name with its own tool names and never matches. What is missing?"
    a: "Stripping the target name prefix.\nThe name arrives as `target___tool`."
    facts: [naming, lambda]
  - id: bedrock-agentcore-041
    q: "An AgentCore Gateway exposes hundreds of tools, and sending them all to the model is costly. What helps?"
    a: "Semantic search on the gateway, so the agent looks up the tools that fit the task."
    facts: [search, search-benefit]
  - id: bedrock-agentcore-042
    q: "Only signed-in users of a company's identity provider may call an AgentCore Gateway. Which setting controls this?"
    a: "Inbound authorization with JWT.\nOutbound authorization concerns how the gateway calls targets."
    facts: [inbound, outbound]
  - id: bedrock-agentcore-043
    q: "A target of an AgentCore Gateway is a third-party API, described by OpenAPI, that accepts an API key. Where should the key live?"
    a: "In an AgentCore credential provider attached to the target."
    facts: [credentials]
  - id: bedrock-agentcore-044
    q: "An MCP server registered as an AgentCore Gateway target in default listing mode gets a new tool, but agents do not see it. What should be done?"
    a: "Call `SynchronizeGatewayTargets` to refresh the catalog."
    facts: [sync]
  - id: bedrock-agentcore-045
    q: "What does an agent's model need from each tool in an AgentCore Gateway Lambda tool schema, besides the input schema?"
    a: "A clear name and a description of its purpose and usage."
    facts: [description]
  - id: bedrock-agentcore-103
    q: "A team wants to publish a Lambda function as an AgentCore Gateway tool, but its output fields are not final. Must it wait?"
    a: "No. The **output schema is optional**.\nThe tool needs a name, a description and an input schema."
    facts: [output-schema]
---
Every API an agent calls would otherwise need its own wrapper, login and catalog entry. AgentCore Gateway publishes existing APIs and functions as MCP tools behind one endpoint, with authorization on both sides.

### How it works

1. Create a gateway and choose who may call it (inbound).
2. Add targets and say how the gateway authenticates to each (outbound).
3. The agent lists or searches the tools and calls one.
4. The gateway translates the call, invokes the target and returns the result.

| Target | Good for |
|---|---|
| Lambda function | Your own logic, with a tool schema |
| OpenAPI or Smithy | Existing APIs with a definition |
| API Gateway stage | REST APIs already published there |
| MCP server | Tools that already speak MCP |
| Built-in connector | Ready-made integrations |

### Exam cues

- If the question says share tools across agents with central control, think Gateway, because it offers one endpoint and one place for authorization.
- If the question says one private tool for one agent, think a function inside the agent code, because a gateway is for reaching many sources through one endpoint.
- If the question says too many tools in the prompt, think semantic search, because the agent finds the tools it needs and the prompt stays small.
- If the question says who may use the tools, think inbound authorization, because it decides who may call the gateway. Outbound authorization is how the gateway logs in to a target.

### Remember

- Lambda target: arguments in the event, tool name in the context, prefixed `target___`.
- Tool names and descriptions are part of the schema, so write them for the model.
- Lambda target: input schema required, output schema optional.
- MCP server targets in default mode need a sync when tools change.

> **Trap:** Passing inbound authorization does not give the gateway a way into the target. Configure outbound authorization too.
