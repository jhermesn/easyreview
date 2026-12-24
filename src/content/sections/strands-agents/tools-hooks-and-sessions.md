---
title: Tools, hooks and sessions in Strands
level: professional
order: 20
facts:
  - id: tool-decorator
    text: The Strands `@tool` decorator turns a plain Python function into a tool the model can call, using the function's docstring and type hints as the tool's contract.
    source: https://aws.amazon.com/blogs/security/extend-amazon-bedrock-guardrails-to-tool-interactions-using-the-strands-agents-sdk/
  - id: explicit-schema
    text: AWS Prescriptive Guidance recommends giving a tool a name, description and input schema that follow the MCP tool specification (shown with the Strands tool decorator), and warns that docstrings enforce no schema or format, so results can be inconsistent.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/mcp-strategies/mcp-tool-strategy-definitions.html
  - id: mcp-client
    text: A Strands agent connects to a remote MCP server through `MCPClient`, lists its tools with `list_tools_sync()` and passes them to the agent as its tools.
    source: https://aws.amazon.com/blogs/compute/effectively-building-ai-agents-on-aws-serverless/
  - id: hooks
    text: Strands hooks register callbacks for lifecycle events such as `BeforeInvocationEvent`, `BeforeToolCallEvent` and `AfterToolCallEvent`; they are passed to the agent through `hooks` and need no changes to tools or agent logic.
    source: https://aws.amazon.com/blogs/security/extend-amazon-bedrock-guardrails-to-tool-interactions-using-the-strands-agents-sdk/
  - id: hook-control
    text: A `BeforeToolCallEvent` hook can cancel a call before the real action happens by setting `cancel_tool` to a message, and an `AfterToolCallEvent` hook can replace a tool's result, for example with an error status.
    source: https://aws.amazon.com/blogs/security/extend-amazon-bedrock-guardrails-to-tool-interactions-using-the-strands-agents-sdk/
  - id: streaming
    text: The `stream_async` method streams agent events such as text, tool use and reasoning steps in real time, with cancellation support for when users navigate away.
    source: https://aws.amazon.com/blogs/opensource/introducing-strands-agents-1-0-production-ready-multi-agent-orchestration-made-simple/
  - id: sessions
    text: A Strands `SessionManager` persists and restores conversations and state, with local file and Amazon S3 backends built in and custom backends possible, so conversations can resume after compute restarts.
    source: https://aws.amazon.com/blogs/opensource/introducing-strands-agents-1-0-production-ready-multi-agent-orchestration-made-simple/
  - id: agentcore-sessions
    text: The `AgentCoreMemorySessionManager` integration lets a Strands agent use AgentCore Memory, configured with a memory ID, session ID and actor ID.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/strands-sdk-memory.html
  - id: sliding-window
    text: The `SlidingWindowConversationManager` keeps a window of recent messages, for example the last 10 with `window_size=10`.
    source: https://aws.amazon.com/blogs/machine-learning/build-a-drug-discovery-research-assistant-using-strands-agents-and-amazon-bedrock/
  - id: summarizing
    text: The `SummarizingConversationManager` handles context overflow by having the model summarize older messages while keeping a set number of recent ones.
    source: https://aws.amazon.com/blogs/machine-learning/four-layers-of-context-engineering-for-production-ai-agents-how-deep-insight-applies-them-in-working-code/
  - id: agent-state
    text: Hooks and tools can read and write key-value data in agent state, for example to remember for the rest of a session that a user trusted a tool.
    source: https://aws.amazon.com/blogs/machine-learning/human-in-the-loop-constructs-for-agentic-workflows-in-healthcare-and-life-sciences/
  - id: providers
    text: Strands offers many model providers, including Amazon SageMaker AI, whose provider runs agents against models on SageMaker AI endpoints that should support OpenAI-compatible chat completions.
    source: https://aws.amazon.com/blogs/machine-learning/build-strands-agents-with-sagemaker-ai-models-and-mlflow/
  - id: prebuilt
    text: "Strands provides pre-built tools, for example for file handling, API requests, calls to AWS APIs and retrieval from a Bedrock knowledge base, next to MCP servers and your own functions."
    source: https://aws.amazon.com/blogs/opensource/introducing-strands-agents-an-open-source-ai-agents-sdk/
  - id: default-provider
    text: "The Amazon Bedrock model provider is the default for a basic Strands agent, and a model ID can be passed to choose the model."
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/strands-agents.html
cards:
  - id: strands-agents-004
    q: A Strands agent often calls a `@tool` function for the wrong kind of request. The code itself works. What should the developer improve first?
    a: "The function's **docstring and type hints**.\nStrands builds the tool's contract from them, so they guide when and how the model calls it."
    facts: [tool-decorator]
  - id: strands-agents-005
    q: Several teams write Strands tools, and docstring styles differ so much that parameters are often filled wrongly. What makes the definitions consistent?
    a: "Declare an explicit **name, description and input schema** that follow the MCP tool specification.\nDocstrings enforce no schema or format."
    facts: [explicit-schema]
  - id: strands-agents-006
    q: A Strands agent must use tools that a remote MCP server already exposes. Does each one need to be rewritten as a `@tool` function?
    a: "No. Connect with **`MCPClient`**, list the tools and pass them to the agent."
    trap: true
    facts: [mcp-client]
  - id: strands-agents-007
    q: A Strands agent must never run a delete tool with a forbidden argument, even if the model asks for it. Where does the check go?
    a: "In a **`BeforeToolCallEvent` hook** that sets `cancel_tool`.\nIt stops the call before the action happens; a prompt instruction only asks the model."
    trap: true
    facts: [hooks, hook-control]
  - id: strands-agents-008
    q: A web search tool in a Strands agent can return content that breaks policy. How can it be screened without editing the tool?
    a: "With an **`AfterToolCallEvent` hook** that checks the result and replaces it when it fails.\nHooks attach to the agent, so the tool stays unchanged."
    facts: [hooks, hook-control]
  - id: strands-agents-009
    q: A chat UI shows nothing until a Strands agent finishes a long, multi-step answer. What should the backend use?
    a: "**`stream_async`**, forwarding events as they arrive.\nIt streams text, tool use and reasoning steps."
    facts: [streaming]
  - id: strands-agents-010
    q: A Strands agent runs on AWS Lambda and forgets earlier turns when a new execution environment serves the user. What fixes it with little code?
    a: "A **session manager** with Amazon S3 or AgentCore Memory behind it.\nIt restores the conversation and state after compute restarts."
    facts: [sessions, agentcore-sessions]
  - id: strands-agents-011
    q: Long Strands conversations overflow the context window, but facts from early turns still matter. Sliding window or summarizing conversation manager?
    a: "**Summarizing**.\nIt condenses older messages and keeps recent ones; a sliding window just keeps the latest messages."
    trap: true
    facts: [summarizing, sliding-window]
  - id: strands-agents-012
    q: A user of a Strands agent approves a sensitive tool "for the rest of this session". Where can the approval hook keep that choice?
    a: "In **agent state**.\nHooks and tools can read and write key-value data there and check it on the next call."
    facts: [agent-state]
  - id: strands-agents-013
    q: A team wants its Strands agent to run on a fine-tuned model hosted on a SageMaker AI endpoint. Does that require another agent framework?
    a: "No. Use the **SageMaker AI model provider**.\nThe model should support OpenAI-compatible chat completions."
    trap: true
    facts: [providers]
  - id: strands-agents-014
    q: "A Strands agent needs file access, HTTP requests and knowledge base search. Must the team write each one as a custom tool?"
    a: "No. Use the **pre-built tools** first and write only what is missing.\nGive tools that touch files or run commands tight limits."
    trap: true
    facts: [prebuilt, tool-decorator]
  - id: strands-agents-015
    q: "A Strands agent is created without a model setting. Where do its model calls go, and what should production code do?"
    a: "To the default provider, **Amazon Bedrock**.\nSet the model ID explicitly, so a changed default does not change the agent."
    facts: [default-provider]
---
Building a Strands agent is mostly deciding what surrounds the model loop: which tools it gets, what code checks each call, and what is remembered between requests.

### How it works

1. Take pre-built tools where they exist, and define the rest: `@tool` on a function, an explicit schema when the docstring is not enough, or tools listed from an MCP server.
2. Attach hooks for checks that must always run, before the model is called and before or after each tool.
3. Stream events to the caller with `stream_async`.
4. Choose a conversation manager to control how much history stays in context.
5. Add a session manager so another host can restore the conversation and state.

| Need | Strands feature |
|---|---|
| Block or screen a tool call | Hooks |
| Partial output in a UI | `stream_async` |
| Resume after a restart | Session manager |
| Smaller context | Conversation manager |
| Values that tools and hooks share | Agent state |

### Exam cues

- If the question says block a tool call in code, think `BeforeToolCallEvent` hook.
- If the question says stateless compute must remember the chat, think session manager (S3 or AgentCore Memory).
- If the question says the context window overflows but old facts matter, think summarizing conversation manager.
- If the question says self-hosted model on SageMaker AI, think model provider, same framework.

### Remember

- Docstring and type hints are read by the model; an explicit input schema is more consistent.
- Session manager persists; conversation manager trims what goes into context.
- Hooks enforce; prompts only ask.
- Default model provider: Amazon Bedrock. Name the model explicitly.

> **Trap:** A conversation manager does not save anything across hosts. It controls context size. Use a session manager to persist and restore.
