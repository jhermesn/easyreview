---
title: Hosting MCP servers
level: professional
order: 70
facts:
  - id: lambda
    text: In the serverless pattern API Gateway triggers a Lambda function that runs the MCP server, which scales from zero and keeps durable state outside the execution environment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-deployment-patterns-on-aws/deployment-pattern-2-aws-lambda-amazon-api-gateway.html
  - id: lambda-limits
    text: AWS lists cold starts, external state and limited runtime customization as drawbacks of the Lambda pattern, and points GPU work to ECS or EKS.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-deployment-patterns-on-aws/deployment-pattern-2-aws-lambda-amazon-api-gateway.html
  - id: payload
    text: A synchronous Lambda invocation allows 6 MB for request and response, and a streamed response up to 200 MB.
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
  - id: ecs
    text: In the ECS pattern API Gateway is the only public entry and reaches a private load balancer and service; when tools outlast its timeout AWS suggests making them asynchronous, and for tools designed to run long, a public Application Load Balancer instead of API Gateway.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-deployment-patterns-on-aws/deployment-pattern-3-amazon-ecs-containerized.html
  - id: sticky
    text: Application Load Balancer sticky sessions bind a user's session to one target for servers that keep state, and they require a client that supports cookies.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#sticky-sessions
  - id: runtime
    text: AgentCore Runtime hosts custom MCP servers over streamable HTTP and routes requests with the same session ID to the same microVM.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-mcp.html
  - id: gateway
    text: AgentCore Gateway exposes existing Lambda functions and APIs as MCP tools without a standalone server, and AWS suggests Runtime only for custom server behavior.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-deployment-patterns-on-aws/deployment-pattern-1-amazon-bedrock-agent-core.html
  - id: url-auth
    text: A Lambda function URL with AuthType AWS_IAM authenticates callers with IAM, while NONE performs no authentication.
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html
  - id: apigw-auth
    text: Function URLs offer only IAM or public access, while API Gateway also offers Lambda authorizers, Amazon Cognito and OAuth 2.0 flows.
    source: https://docs.aws.amazon.com/lambda/latest/dg/furls-http-invoke-decision.html
  - id: least
    text: AWS advises giving each function or container only the permissions its task needs, through a workload-specific IAM role.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-deployment-patterns-on-aws/best-practices-for-mcp-deployments.html
  - id: brittle
    text: Agents that register MCP tools by name can break when the tools offered by the server change.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-strategies/mcp-tool-strategy-discovery.html
  - id: local
    text: A local stdio server is launched by its client as a subprocess, and remote access uses HTTP or HTTPS.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-strategies/mcp-hosting-strategy.html
  - id: url-permissions
    text: "Function URLs created since October 2025 need two permissions for the caller: lambda:InvokeFunctionUrl and lambda:InvokeFunction."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html
  - id: list-tools
    text: "An agent can request the list of tools from an MCP server and register all of them, or filter the list so that fewer definitions take up context."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-strategies/mcp-tool-strategy-discovery.html
cards:
  - id: agentic-ai-056
    q: An MCP server has short, stateless tools and very uneven traffic. Which AWS hosting keeps idle cost away?
    a: "**Lambda** behind API Gateway or a function URL.\nIt scales from zero. Keep any durable state outside the function."
    facts: [lambda, url-auth]
  - id: agentic-ai-058
    q: A company already has Lambda functions and REST APIs and wants agents to use them over MCP on AWS. Must it write and host an MCP server?
    a: "No. **AgentCore Gateway** presents them as MCP tools.\nHost a server on Runtime only for custom behavior."
    trap: true
    facts: [gateway]
  - id: agentic-ai-059
    q: An MCP server on ECS keeps session state in memory behind an Application Load Balancer. Stickiness is on, but clients send no cookies. Is state safe?
    a: "No. ALB sticky sessions **require cookie support**.\nStore the state outside the tasks."
    trap: true
    facts: [sticky]
  - id: agentic-ai-060
    q: Tools of an MCP server on ECS run for several minutes and API Gateway cuts the calls. What does AWS suggest for the front door?
    a: "A public **Application Load Balancer** in place of API Gateway, or asynchronous tools."
    facts: [ecs]
  - id: agentic-ai-061
    q: An MCP server is exposed on a Lambda function URL with AuthType NONE so that agents can reach it easily. What is wrong?
    a: "Anyone allowed by the public policy can call it with **no authentication**.\nUse `AWS_IAM` and sign the requests."
    trap: true
    facts: [url-auth]
  - id: agentic-ai-062
    q: Clients of an MCP server on Lambda log in with an OAuth 2.0 provider. Is a function URL enough?
    a: "No. A function URL offers IAM or public access only.\nPut **API Gateway** in front for OAuth or a custom authorizer."
    facts: [apigw-auth]
  - id: agentic-ai-063
    q: A team plans one MCP server on AWS with every company tool and a single IAM role. What is the risk?
    a: "The role carries the **union of all permissions**.\nSplit servers so each has a role for its own tools."
    facts: [least]
  - id: agentic-ai-064
    q: A tool is renamed on a shared MCP server, and an agent on AWS that registered its tools by name stops working. How can the agent avoid this?
    a: "**List the tools from the server** at run time and register what it returns.\nWith a long list, filter it, because each tool definition takes context."
    facts: [brittle, list-tools]
  - id: agentic-ai-065
    q: A tool on an MCP server in Lambda returns a 20 MB result and the invocation fails. Which limit is hit, and what allows it?
    a: "The **6 MB** synchronous response limit.\nA streamed response allows up to 200 MB."
    facts: [payload]
  - id: agentic-ai-125
    q: "An MCP server runs on a new Lambda function URL with AuthType AWS_IAM. The agent role has lambda:InvokeFunctionUrl but is denied. What is missing?"
    a: "`lambda:InvokeFunction`.\nFunction URLs created since October 2025 need **both** permissions."
    trap: true
    facts: [url-permissions]
---
A remote MCP server is an ordinary web service with tools behind it. Where it runs depends on state, duration and how callers authenticate.

### How it works

1. Change a local stdio server to an HTTP transport.
2. Choose the host from how long tools run, whether state lives in memory and the traffic shape.
3. Put authentication in front and give the server a narrow IAM role.
4. Publish tool definitions as an interface that callers depend on.

| Host | When it fits | Watch |
|---|---|---|
| AgentCore Gateway | Existing Lambda functions and APIs | No custom server logic |
| AgentCore Runtime | Custom server with session routing | Send the same session ID |
| Lambda | Stateless, short tools, uneven traffic | Cold starts and payload limits |
| ECS or Fargate | Long tools, steady traffic, private network | You run the containers |

### Exam cues

- If the question says existing APIs as MCP tools with the least work, think AgentCore Gateway.
- If the question says stateless and spiky, think Lambda.
- If the question says long-running tools or containers, think ECS behind a load balancer.
- If the question says authenticate callers with IAM on a function URL, think `AWS_IAM`.
- If the question says OAuth or custom authorization, think API Gateway.

### Remember

- Synchronous Lambda payload: 6 MB. Streamed response: 200 MB.
- ALB stickiness needs cookies.
- New function URLs: `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction`.

> **Trap:** A public endpoint for a tool server lets strangers run your tools with its permissions.
