---
title: Structured outputs and schema enforcement
level: professional
order: 120
facts:
  - id: what
    text: Structured outputs constrains a model's response to a user-defined JSON schema or tool definition, so the output is valid and parseable.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html
  - id: fields
    text: Converse uses outputConfig.textFormat; InvokeModel uses output_config.format for Claude models and response_format for open weight models.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html
  - id: strict
    text: Adding strict true to a tool definition enables schema validation on tool names and inputs, alone or together with a JSON output schema.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html
  - id: compile
    text: A new schema is compiled into a grammar on first use, which can take up to about 90 seconds, then cached for 24 hours from first access; AWS advises a client read timeout of at least 120 seconds.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html
  - id: unsupported
    text: An unsupported schema feature returns a 400 error; recursive schemas, external references and numeric or string length constraints are not supported.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html
  - id: closed
    text: Every object in the schema must set additionalProperties to false, or Bedrock returns a 400 ValidationException.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html
  - id: truncated
    text: If the response reaches the token limit, the model stops with max_tokens and returns incomplete JSON even with structured outputs on.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html
  - id: claude56
    text: On Claude Opus 5.6 and Sonnet 5.6, a response that can't be completed to match the schema returns a 400 ValidationException, or an error event if streaming has started, and resending can succeed.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/claude-messages-structured-outputs.html
  - id: forced
    text: Forcing a tool with toolChoice any or tool works only on some models, and an unsupported setting fails with a ValidationException.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html
  - id: validate
    text: AWS notes that schema enforcement doesn't replace application validation, such as business rules on the values.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec02-bp02.html
cards:
  - id: bedrock-134
    q: A service on Amazon Bedrock parses model replies as JSON. Its prompt says to return only JSON, yet some replies fail to parse. What fixes this at the source?
    a: "Use **structured outputs** with a JSON schema, on a model that supports it.\nA prompt asks; structured outputs constrains the response."
    facts: [what]
  - id: bedrock-135
    q: An application calls the Amazon Bedrock Converse API and needs the answer to follow a JSON schema. Which request field carries it?
    a: "`outputConfig.textFormat`.\n`response_format` and `output_config.format` belong to InvokeModel bodies."
    facts: [fields]
  - id: bedrock-136
    q: The first Amazon Bedrock request after a release with a new output schema times out, and later ones are fast. What explains it, and what helps?
    a: "The schema is **compiled** on first use, up to about 90 seconds.\nSet a read timeout of at least 120 seconds or send a warm-up request first."
    facts: [compile]
  - id: bedrock-137
    q: An Amazon Bedrock structured output schema sets minimum and maximum on a number field, and the request returns a 400 error. Why?
    a: "Numeric constraints are **not supported**.\nRemove them from the schema and check the range in code."
    facts: [unsupported, validate]
  - id: bedrock-138
    q: Amazon Bedrock rejects a structured output schema whose nested object does not mention additionalProperties. What is required?
    a: "Set `additionalProperties` to **false** on every object."
    facts: [closed]
  - id: bedrock-139
    q: With Amazon Bedrock structured outputs enabled, a response is still invalid JSON. Which field should be checked before parsing?
    a: "`stopReason`. With **max_tokens** the JSON is incomplete.\nRaise the output limit."
    trap: true
    facts: [truncated]
  - id: bedrock-140
    q: An Amazon Bedrock response matches the JSON schema exactly, with an order total that the business rules forbid. Should the schema have prevented it?
    a: "Not for that. Schema enforcement covers **shape**, not business rules.\nValidate the values after parsing."
    trap: true
    facts: [validate]
  - id: bedrock-141
    q: A model on Amazon Bedrock lacks structured outputs, and a team plans to force a tool call with the schema instead. What must it check first?
    a: "That the model supports `toolChoice` **any** or **tool**.\nThen validate the tool input in code and retry a limited number of times."
    trap: true
    facts: [forced, validate]
---
Structured outputs makes a model's response follow a JSON schema that you define, so code can parse it without guessing. It controls the shape of the answer, not whether the values are right.

### How it works

1. Put the schema in the request, or mark a tool with `strict: true`.
2. Bedrock checks the schema against its supported subset of JSON Schema.
3. A new schema is compiled and cached.
4. The model generates within the schema.
5. The application checks `stopReason`, parses and applies its own rules.

| Approach | Guarantee |
|---|---|
| "Return JSON" in the prompt | Likely, not enforced |
| Structured outputs | Response follows the schema |
| Strict tool use | Tool name and input follow the schema |
| Forced tool call without `strict` | Validate in code; model support varies |

### Exam cues

- If the question says downstream code needs a fixed JSON shape, think structured outputs, because the response is constrained to your schema.
- If the question says the first request after deployment is slow, think schema compilation and read timeout, because a new schema is compiled on first use, for up to about 90 seconds.
- If the question says values break a rule, think validation in code, because the schema does not know the business.
- If the question says no structured output support, think a forced tool call or prompt, then validate and retry with a limit, because nothing else enforces the schema.

### Remember

- Compile: up to about 90 seconds; cached 24 hours; read timeout 120 seconds or more.
- `additionalProperties: false` on every object.
- No recursion, external `$ref`, numeric or length constraints.

> **Trap:** Structured outputs does not protect against truncation. Check for `max_tokens` first.
