---
title: Guardrail integration details
level: associate
order: 200
facts:
  - id: tool-results
    text: The Bedrock prompt attack filter does not evaluate tool results or tool definitions.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html
  - id: invoke-needs-tags
    text: With InvokeModel and InvokeModelWithResponseStream, prompt attacks are filtered only in content inside input tags; with no tags, nothing is filtered for them.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html
  - id: random-suffix
    text: AWS recommends a new random tag suffix for every request, so that a user cannot guess the tag and close it.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-tagging.html
  - id: apply-source
    text: ApplyGuardrail takes a source of INPUT or OUTPUT and returns the action NONE or GUARDRAIL_INTERVENED; the application decides what to do with the result.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ApplyGuardrail.html
  - id: blocked-messages
    text: "A guardrail has two configured messages: blockedInputMessaging for a blocked prompt and blockedOutputsMessaging for a blocked response."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_CreateGuardrail.html
  - id: converse-trace
    text: With trace enabled in the Converse guardrail configuration, the input and output assessments show which policies acted. When the guardrail blocks or masks content, stopReason is guardrail_intervened.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-converse-api.html
  - id: pii-actions
    text: "In a guardrail sensitive information policy, each PII entity type has its own action: Block rejects the whole content, and Mask replaces only the detected value."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html
  - id: pii-tool-gap
    text: The sensitive information filter does not check PII in tool call arguments, tool results or tool definitions.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html
cards:
  - id: bedrock-183
    q: An Amazon Bedrock agent reads web pages through a tool, and the guardrail has a prompt attack filter. Are malicious instructions in the tool result filtered?
    a: "No. The filter does not evaluate tool results.\nValidate tool output in the application, and require user approval for sensitive actions."
    trap: true
    facts: [tool-results]
  - id: bedrock-184
    q: An application calls `InvokeModel` with a guardrail, but prompt attacks pass unnoticed. What is the likely cause?
    a: "The user input has no input tags.\nWith `InvokeModel`, only tagged content is checked for prompt attacks."
    facts: [invoke-needs-tags]
  - id: bedrock-158
    q: Why should the `tagSuffix` for Amazon Bedrock Guardrails change on every request?
    a: "A fixed suffix can be guessed.\nA user who knows it could close the tag and hide text from the check."
    facts: [random-suffix]
  - id: bedrock-159
    q: An application uses `ApplyGuardrail` on the answer of a self-hosted model. Which `source` does it set, and who blocks the answer?
    a: "`OUTPUT`.\nThe application blocks it when the action is `GUARDRAIL_INTERVENED`."
    facts: [apply-source]
  - id: bedrock-160
    q: Users of an Amazon Bedrock app must see a friendly text when a guardrail blocks their prompt. Where is it set?
    a: "In the guardrail, as the blocked input message.\nBlocked responses have a separate message."
    facts: [blocked-messages]
  - id: bedrock-161
    q: A developer must learn which Amazon Bedrock guardrail policy blocked a Converse request. What helps?
    a: Enable the guardrail trace and read the input and output assessments.
    facts: [converse-trace]
  - id: bedrock-162
    q: One Amazon Bedrock guardrail must hide phone numbers in summaries but reject any text with a password. Is that possible?
    a: Yes. Each PII type has its own action, so mask phone numbers and block passwords.
    facts: [pii-actions]
---
A guardrail checks only the content that the application gives it, in the way the application calls it. Most gaps come from content that is never evaluated, such as tool results or untagged input.

### How it works

1. Mark the user input. With InvokeModel, wrap it in input tags with a random suffix.
2. Set an action for each kind of content, such as mask for phone numbers and block for passwords, and write the two messages for blocked prompts and responses.
3. For models outside Bedrock, call ApplyGuardrail twice: with source `INPUT` before the model and with source `OUTPUT` after it.
4. Handle tool results in the application, because the prompt attack and sensitive information filters skip them.
5. Turn on the trace during tests to see which policy acted.

### Exam cues

- If the question says a guardrail misses injected text from a tool, think application checks, because the prompt attack filter skips tool results.
- If the question says find out why a guardrail intervened, think the trace, because it lists the policies and their actions.
- If the question says different handling for different PII, think one action per entity type, because Block and Mask can be combined in one guardrail.

### Remember

- No input tags with InvokeModel means no prompt attack filtering.
- Block stops the whole content; Mask changes only the value.

> **Trap:** A guardrail filters content. It is not an approval step, so a sensitive tool action still needs its own confirmation.
