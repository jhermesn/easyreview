---
title: AWS Quick agents, connectors and controls
level: professional
order: 71
facts:
  - id: system-agent
    text: "Every AWS Quick user has the system agent, called Quick. Custom agents have their own instructions, knowledge sources and tools."
    source: https://docs.aws.amazon.com/quick/latest/userguide/working-with-agents.html
  - id: user-access
    text: "A Quick agent reaches only content and actions that its current user has access to, so two people can get different answers from the same agent."
    source: https://docs.aws.amazon.com/quick/latest/userguide/working-with-agents.html
  - id: create-permission
    text: "Creating a Quick agent needs a permission. A new agent is private until its creator publishes and shares it."
    source: https://docs.aws.amazon.com/quick/latest/userguide/custom-agents.html
  - id: focus
    text: "Adding spaces or connectors to a Quick custom agent makes them its first sources. It does not stop the agent from using other resources that the user can access."
    source: https://docs.aws.amazon.com/quick/latest/userguide/custom-agents.html
  - id: memory
    text: "Quick can save details about how a person works as memories and use them to personalize later answers."
    source: https://docs.aws.amazon.com/quick/latest/userguide/chat-in-aws-quick.html
  - id: flow-memory
    text: "Runs of a Quick flow do not use memory."
    source: https://docs.aws.amazon.com/quick/latest/userguide/flows-creating.html
  - id: connectors
    text: "A Quick connector links an outside application, such as Jira or Salesforce, so that agents can read its data and act in it."
    source: https://docs.aws.amazon.com/quick/latest/userguide/integrations-connectors.html
  - id: mcp
    text: "Quick is a client for remote Model Context Protocol (MCP) servers and registers the tools of a server as actions. The server can be public, or private through a VPC connection."
    source: https://docs.aws.amazon.com/quick/latest/userguide/mcp-integration.html
  - id: openapi
    text: "Quick can also build actions from an OpenAPI specification, version 3.0.0 or later, for any API that provides one."
    source: https://docs.aws.amazon.com/quick/latest/userguide/openapi-integration.html
  - id: surfaces
    text: "People use Quick on the web, desktop and mobile, and inside Chrome, Slack, Microsoft Teams and Microsoft 365."
    source: https://docs.aws.amazon.com/quick/latest/userguide/what-is.html
  - id: no-training
    text: "Quick does not use conversations, files or personal context to train or improve AI models."
    source: https://docs.aws.amazon.com/quick/latest/userguide/ai-and-agent-security.html
  - id: blocked-words
    text: "The models in Quick are designed to refuse harmful requests, and administrators can also block words and phrases in chat agents and flows on the web. The block matches whole words and phrases, not meaning."
    source: https://docs.aws.amazon.com/quick/latest/userguide/ai-and-agent-security.html
  - id: audit
    text: "CloudTrail records API activity in Quick, and vended logs record what was said in chats. Logging shows what happened and does not prevent it."
    source: https://docs.aws.amazon.com/quick/latest/userguide/ai-and-agent-security.html
  - id: regions
    text: "The agentic features of Quick exist only in some Regions. In December 2026, AWS GovCloud (US-West) has them and AWS GovCloud (US-East) does not."
    source: https://docs.aws.amazon.com/quick/latest/userguide/regions-and-ip-ranges.html
cards:
  - id: quicksight-076
    q: "Two employees ask the same AWS Quick agent the same question and get different answers. Is the agent broken?"
    a: "Not necessarily. An agent reaches only what its **current user** has access to.\nPeople with different access can get different answers."
    trap: true
    facts: [user-access]
  - id: quicksight-077
    q: "An administrator adds one space to an AWS Quick custom agent. Does this stop the agent from using the user's other content?"
    a: "No. The space becomes a first source, but the agent can still use other resources the user has access to.\nControl access on the resources themselves."
    trap: true
    facts: [focus]
  - id: quicksight-078
    q: "AWS Quick has no built-in connector for an internal system, but the system has a remote MCP server. Is custom integration code needed?"
    a: "No. Quick connects to remote **MCP** servers and registers their tools as actions.\nAn API with an OpenAPI specification can be connected too."
    facts: [mcp, openapi]
  - id: quicksight-079
    q: "An MCP server must stay private in a VPC. Can AWS Quick still use it?"
    a: "Yes, through a Quick **VPC connection** that can reach the server.\nIt does not have to be on the public internet."
    facts: [mcp]
  - id: quicksight-080
    q: "Which AWS Quick feature lets an agent create a ticket in Jira: a knowledge base or a connector?"
    a: "A **connector**. It lets agents act in an outside application.\nA knowledge base only supplies content for answers."
    facts: [connectors]
  - id: quicksight-081
    q: "An AWS Quick administrator blocks a project code name. A user asks about the project in other words. Is the request blocked?"
    a: "No. Blocked words match whole words and phrases, **not meaning**.\nLimit access to the content as well."
    trap: true
    facts: [blocked-words]
  - id: quicksight-082
    q: "Does AWS Quick use a company's chats and files to train its AI models?"
    a: "No. Conversations, files and personal context are not used to train or improve AI models."
    facts: [no-training]
  - id: quicksight-083
    q: "A company plans AWS Quick agents in a Region where it already runs Quick Sight dashboards. What must it check first?"
    a: "That the Region has the **agentic features** of Quick.\nSome Regions do not have them."
    facts: [regions]
  - id: quicksight-084
    q: "Someone builds a custom agent in AWS Quick. Who can use it before it is published and shared?"
    a: "Only its creator. A new agent is **private**.\nCreating one also needs a permission."
    facts: [create-permission]
  - id: quicksight-085
    q: "Should an AWS Quick flow rely on what Quick remembers about the user?"
    a: "No. Flow runs do not use memory.\nPut the needed facts in the inputs or the step instructions."
    trap: true
    facts: [flow-memory, memory]
---
AWS Quick agents answer and act for employees. An agent works like an assistant who borrows your badge: it opens only the doors you can open.

### How it works

1. A user chats with the system agent, or with a custom agent that someone shared.
2. The agent looks in the spaces and knowledge bases that the user has access to.
3. To act in another application, it uses a connector, a remote MCP server or an API described by an OpenAPI specification.
4. Administrators decide who may create agents and which words are blocked.
5. CloudTrail and the chat logs show afterwards what happened.

| Need | Feature |
|---|---|
| Answer from company documents | Knowledge base |
| Read or change data in an application | Connector |
| Reach a system with its own tool server | Remote MCP server |
| Reach an API that has a specification | OpenAPI integration |

### Exam cues

- If the question says an agent might show data that a user should not see, think of the user's own access to the resource, and of ACL support for permissions on each document.
- If the question says a system has no built-in connector, think MCP or OpenAPI, because Quick supports both.
- If the question says employees want help inside Slack or Microsoft Teams, Quick still fits, because it works in those applications.
- If the question says block a topic by meaning, blocked words are not enough, because they match text only.

### Remember

- A new custom agent is private.
- Flow runs do not use memory.
- Agentic features are not in every Region.
- Customer content does not train the models.

> **Trap:** Adding a space to an agent focuses it. It is not a security boundary.
