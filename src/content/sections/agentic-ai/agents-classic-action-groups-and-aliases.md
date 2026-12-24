---
title: Action groups, knowledge bases and aliases in Agents Classic
level: professional
order: 104
facts:
  - id: function-params
    text: "In Bedrock Agents Classic, function details describe each parameter of an action by name, description, data type and whether it is required. The agent uses them to know what to ask the user for."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-function.html
  - id: schema
    text: "An OpenAPI schema for an action group needs a description, an operationId and responses for each operation. The agent uses the description to decide when to call it and the responses to process the result."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-api-schema.html
  - id: schema-source
    text: "The OpenAPI schema of an action group can be written in the console editor or selected by its Amazon S3 URI."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-add.html
  - id: schema-role
    text: "When the OpenAPI schema is in Amazon S3, the agent service role needs permission to read the object."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-permissions.html
  - id: reprompt
    text: "In a function details action group, a Lambda response with responseState REPROMPT passes its text to the model for another try. It is meant for invalid input."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-lambda.html
  - id: failure-state
    text: "In a function details action group, responseState FAILURE ends in a DependencyFailedException. It is meant for a failed dependency."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-lambda.html
  - id: kb-instruction
    text: "Each knowledge base linked to an agent can carry an instruction that says when and how to query it. The agent puts it in its prompt to decide whether to search."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-kb-add.html
  - id: code
    text: "Code interpretation is an option that lets the agent write and run code in a secure test environment, for calculations, data analysis and charts."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-code-interpretation.html
  - id: prepare
    text: "After a change to the working draft you must prepare the agent (PrepareAgent) before a test uses the change. The test alias TSTALIASID points to the draft."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-test.html
  - id: throughput
    text: "An agent alias runs the model on demand within the account quotas, or on a Provisioned Throughput named in its routing configuration."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-agent-proc.html
  - id: invoke
    text: "Applications call InvokeAgent on the bedrock-agent-runtime endpoint with the agent ID, the alias ID and a session ID."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-invoke-agent.html
  - id: memory
    text: "Agent memory keeps summaries of past sessions for each memoryId, for 1 to 365 days. The application must send the same memoryId for the same user."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-memory.html
  - id: guardrail
    text: "A guardrail linked to an agent covers both user messages and model responses."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-guardrail.html
  - id: masked-input
    text: "When a guardrail masks personal data in a prompt, the model receives the masked text."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html
cards:
  - id: agentic-ai-113
    q: "A Lambda function of a Bedrock Agents Classic action group gets a date in the wrong format. How can the agent correct it and try again?"
    a: "Return `responseState` **REPROMPT** with a message about the invalid value.\nThe message goes back to the model. `FAILURE` would end in an exception."
    facts: [reprompt, failure-state]
  - id: agentic-ai-114
    q: "The database behind a Bedrock Agents Classic function is down. Should its Lambda function return REPROMPT or FAILURE?"
    a: "**FAILURE**. It is meant for a failed dependency, and the caller gets a `DependencyFailedException`.\nNew input from the model would not help."
    trap: true
    facts: [failure-state, reprompt]
  - id: agentic-ai-115
    q: "A Bedrock Agents Classic agent with two knowledge bases often searches the wrong one. What should be improved first?"
    a: "The **instruction** of each knowledge base, which says when to query it.\nThe agent uses it to decide whether to search."
    facts: [kb-instruction]
  - id: agentic-ai-116
    q: "A developer edits the instructions of a Bedrock Agents Classic agent, but the test still shows the old behavior. What step is missing?"
    a: "**Prepare** the agent.\nTests use the change only after the draft is prepared."
    trap: true
    facts: [prepare]
  - id: agentic-ai-117
    q: "A Bedrock Agents Classic agent must keep a steady rate above the on-demand quotas. Where is Provisioned Throughput set?"
    a: "On the **alias**, in its routing configuration.\nAn alias without it uses on-demand throughput."
    facts: [throughput]
  - id: agentic-ai-118
    q: "A returning user of a Bedrock Agents Classic agent is treated as a stranger, although memory is on. What should the application check?"
    a: "That it sends the **same memoryId** for the same user, and that the retention period has not passed.\nMemory holds summaries for 1 to 365 days."
    facts: [memory]
  - id: agentic-ai-119
    q: "A guardrail that masks addresses is linked to a Bedrock Agents Classic agent. A tool that needs the city now fails. Why?"
    a: "The model receives the **masked** text, so it has no city to pass on.\nChange the filter for that data type."
    trap: true
    facts: [guardrail, masked-input]
  - id: agentic-ai-121
    q: "Which IDs does an application pass to InvokeAgent for a Bedrock Agents Classic agent?"
    a: "The **agent ID**, the **alias ID** and a **session ID**, on the `bedrock-agent-runtime` endpoint."
    facts: [invoke]
---
A Bedrock Agents Classic agent is only as good as the descriptions it reads. Parameter, operation and knowledge base texts all go to the model, and the model decides from them.

### How it works

1. Define the actions with function details or an OpenAPI schema.
2. Link knowledge bases, each with an instruction that says when to use it.
3. Prepare the draft and test it through the test alias.
4. Create an alias for the application, with on-demand or provisioned throughput.
5. The application calls `InvokeAgent` with the agent, alias and session IDs.

| The function finds | Return |
|---|---|
| A value the model can correct | `REPROMPT` with a clear message |
| A dependency that does not work | `FAILURE` |

### Exam cues

- If the question says the model passed a bad value, think `REPROMPT`, because the message returns to the model.
- If the question says the agent searches when it should not, think the knowledge base instruction, because the agent reads it to decide.
- If the question says exact calculations or charts, think code interpretation, because the agent then runs code. In new work, think AgentCore Code Interpreter.
- If the question says a change has no effect in tests, think prepare, because tests use the prepared draft.

### Remember

- Memory: summaries, 1 to 365 days, one `memoryId` per user.
- Test alias: `TSTALIASID`.

> **Trap:** `FAILURE` does not ask the model to try again. It ends in an exception.
