---
title: Tool use with the Converse API
level: associate
order: 110
facts:
  - id: who-runs
    text: A model in Amazon Bedrock doesn't call a tool directly; it decides when a tool is needed, and in client-side tool use your application code runs it and returns the result.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use.html
  - id: server-side
    text: In server-side tool use Amazon Bedrock itself invokes a registered Lambda function or AgentCore Gateway, and this is currently available on the Responses API.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use.html
  - id: spec
    text: A tool specification in toolConfig has a name, a description and an input schema in JSON.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ToolSpecification.html
  - id: description
    text: AWS advises making the tool's name, description and input schema explicit about what the tool does, including what tells it apart for deciding when to use it.
    source: https://docs.aws.amazon.com/nova/latest/userguide/tool-use-definition.html
  - id: result-id
    text: Each tool request carries a toolUseId, and the matching toolResult block sends the same value back so the model can match result to request.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html
  - id: multiple
    text: A response can contain multiple tool calls, so the application should take this into account.
    source: https://docs.aws.amazon.com/nova/latest/userguide/tool-use-invocation.html
  - id: status
    text: A toolResult block can set status to success or error; the field is supported only by Amazon Nova and Anthropic Claude 3 and 4 models.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ToolResultBlock.html
  - id: choice
    text: toolChoice auto (the default) lets the model decide; any requires at least one tool and tool requires a named one, but only some models support those two, and an unsupported setting fails with a ValidationException.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html
  - id: validate
    text: AWS advises validating every parameter passed to a tool against a defined schema, and notes that schema enforcement doesn't replace application validation.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec02-bp02.html
  - id: idempotent
    text: AWS advises writing idempotent Lambda code so that duplicate events are handled the same way.
    source: https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html
  - id: too-many
    text: Presenting all tools on every reasoning step consumes context window capacity and degrades tool selection accuracy.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf06-bp01.html
  - id: billed
    text: For Claude models on Bedrock, tool use input tokens, including those in the tools parameter, count toward the price of the request.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages-tool-use.html
  - id: required
    text: "A tool's JSON input schema can list required properties, which marks the values that a call must contain."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-add-target-lambda.html
  - id: ask-user
    text: "When the user has not given a parameter, a model may make up a value for the call, so an agent should be set up to ask the user for the missing information."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-user-input.html
  - id: session-only
    text: "Data that an agent keeps in its AgentCore Runtime session, such as conversation history, lasts by default only as long as the session's compute; AgentCore Memory holds what must outlive it."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html
cards:
  - id: bedrock-087
    q: A Converse request to Amazon Bedrock defines a tool that updates a database. The model returns a toolUse block. Has the database changed?
    a: "No. In client-side tool use the model only asks.\nYour code runs the tool and sends back a `toolResult`."
    trap: true
    facts: [who-runs]
  - id: bedrock-088
    q: An application using the Amazon Bedrock Converse API has run the tool that the model requested. What does it send next?
    a: "A `toolResult` with the **same toolUseId**, along with the conversation so far.\nThe model uses it to continue its answer."
    facts: [result-id, who-runs]
  - id: bedrock-089
    q: A model on Amazon Bedrock keeps picking the wrong one of two similar tools. What should be improved first?
    a: "The tools' **names, descriptions and input schemas**.\nSay what each does and when to use one and not the other."
    facts: [description, spec]
  - id: bedrock-090
    q: A tool called by a Claude model through the Amazon Bedrock Converse API fails because of a bad input value. What should the application return?
    a: "A `toolResult` with `status` set to **error** and the reason.\nThe model then sees the failure instead of the conversation just ending."
    facts: [status, result-id]
  - id: bedrock-091
    q: An Amazon Bedrock application must make the model call one particular tool. Is setting toolChoice to that tool safe on every model?
    a: "No. Only some models support `any` or a named `tool`.\nUnsupported settings fail with a ValidationException; `auto` works on tool-capable models."
    trap: true
    facts: [choice]
  - id: bedrock-092
    q: An Amazon Bedrock tool call reaches a function that issues payments. The input schema is defined in toolConfig. May the function trust the values?
    a: "No. **Validate** them in the function.\nSchema enforcement does not replace application checks, and a repeated call must not pay twice."
    trap: true
    facts: [validate, idempotent]
  - id: bedrock-093
    q: An Amazon Bedrock assistant is given dozens of tools on every request and often chooses badly. What design change helps?
    a: "Send only the **relevant tools** for the step.\nA long list uses context and lowers selection accuracy."
    facts: [too-many, billed]
  - id: bedrock-094
    q: A team wants Amazon Bedrock itself to run a Lambda tool, with no tool loop in the application. Does Converse do this?
    a: "No. **Server-side tool use** is currently on the Responses API.\nWith Converse, the application runs the tool."
    trap: true
    facts: [server-side, who-runs]
  - id: bedrock-143
    q: "An Amazon Bedrock agent calls a booking tool with a date that the user never mentioned. What two changes reduce this?"
    a: "Mark the date as **required** in the tool's input schema, and tell the agent to **ask the user** for missing values before the call.\nA schema alone does not stop a made-up value."
    trap: true
    facts: [required, ask-user, validate]
  - id: bedrock-144
    q: "An agent on Amazon Bedrock AgentCore collects form answers over several turns, and they must not be kept after the conversation. Session context or long-term memory?"
    a: "**Session context**. By default it goes away with the session's compute.\nLong-term memory is for data needed in later conversations."
    facts: [session-only]
---
Tool use (function calling) lets a model ask for data or actions that it cannot produce itself. The mental model is: the model requests, your code acts.

### How it works

1. Send the messages with `toolConfig`, one tool specification per tool.
2. If `stopReason` is `tool_use`, read each `toolUse` block: tool name, input and `toolUseId`.
3. Check the input and run the tool.
4. Append the model's message, then a user message with a `toolResult` for each call.
5. Call again and repeat until the model finishes with `end_turn`.

| toolChoice | Effect | Support |
|---|---|---|
| `auto` | Model decides: tool or text | Models with tool use |
| `any` | At least one tool | Some models |
| `tool` | The named tool | Some models |

### Exam cues

- If the question says the model must look up or change something in a system, think tool use, because the model only asks and your code makes the call with its own permissions.
- If the question says force a structured action, think `toolChoice`, because any or tool requires a call. Check first that the model supports it.
- If the question says the model should recover from a tool failure, think an error `toolResult`, because an unhandled exception ends the loop.
- If the question says costs and wrong picks grow with the tool list, think send fewer tools, because every tool uses context and lowers selection accuracy.
- If the question says the agent guesses missing inputs, think required fields plus an instruction to ask the user, because a model may fill gaps with invented values.

### Remember

- The `toolUseId` links each result to its request.
- One response can ask for several tools.
- `status` works on Amazon Nova and Claude 3 and 4 models only.
- Partial answers for one conversation belong in the session.

> **Trap:** A schema describes the input you expect. Your function must still validate it and be safe to call twice.
