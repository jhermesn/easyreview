---
title: Applying guardrails at runtime
level: professional
order: 20
facts:
  - id: converse
    text: "Converse and ConverseStream take guardrailConfig with the guardrail ID, version and optional trace. On intervention the stopReason is guardrail_intervened and the output holds the configured blocked message."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-converse-api.html
  - id: masked
    text: "A masked response reports the same guardrail_intervened stopReason as a blocked one. The trace action tells them apart (ANONYMIZED or BLOCKED), and the trace holds the original unmasked values."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-converse-api.html
  - id: guardcontent
    text: "Once any guardContent block appears in the messages, the guardrail evaluates only guardContent blocks. A system prompt is checked only when it is in a guardContent block."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-converse-api.html
  - id: tools-skipped
    text: "A guardrail set in guardrailConfig does not evaluate tool results, tool definitions or the tool call arguments the model generates."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-converse-api.html
  - id: apply
    text: "ApplyGuardrail assesses any text without invoking a foundation model, with source INPUT or OUTPUT, so it can run anywhere in the flow, such as before retrieval."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html
  - id: sync
    text: "Synchronous streaming, the default, buffers chunks and applies the guardrail before sending them, which adds latency."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-streaming.html
  - id: async
    text: "Asynchronous streaming sends chunks at once while scanning in the background, so inappropriate text can reach the user before later chunks are blocked. It does not support masking sensitive information."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-streaming.html
  - id: metrics
    text: "Guardrail metrics include InvocationsIntervened with dimensions GuardrailPolicyType (content, topic, word, sensitive information, contextual grounding) and GuardrailContentSource (Input or Output)."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-guardrails-cw-metrics.html
  - id: gateway
    text: "Since 2026, Policy in Amazon Bedrock AgentCore can apply guardrails at the AgentCore gateway to the input of calls to its targets and to the output of authorized actions, including tool results."
    source: https://aws.amazon.com/blogs/machine-learning/enforce-content-safety-with-guardrails-with-policy-in-amazon-bedrock-agentcore/
  - id: tag-suffix
    text: "With InvokeModel, the XML tags around guarded user text need a tagSuffix value. AWS recommends a new random suffix for each request, because with a static tag a malicious user can close the tag and add content after it."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-tagging.html
  - id: inline-checks
    text: InvokeGuardrailChecks evaluates messages against checks written in the request itself and returns severity or confidence scores for each check.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeGuardrailChecks.html
  - id: invoke-headers
    text: InvokeModel takes the guardrail ID and version as request headers; an ID without a version causes an error.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModel.html
  - id: invoke-config
    text: For InvokeModelWithResponseStream, amazon-bedrock-guardrailConfig in the JSON body can set streamProcessingMode, and it causes an error when the request headers carry no guardrail ID.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html
cards:
  - id: bedrock-guardrails-011
    q: A guardrail blocks a request sent with the Amazon Bedrock Converse API. Will the code see an exception?
    a: "Expect a normal response with stopReason `guardrail_intervened`.\nThe output holds the configured blocked message, so check stopReason."
    trap: true
    facts: [converse]
  - id: bedrock-guardrails-012
    q: An Amazon Bedrock Converse response has stopReason guardrail_intervened. How can code tell masked text from a blocked answer?
    a: "Enable the trace and read the action: `ANONYMIZED` or `BLOCKED`.\nThe stopReason is the same for both."
    trap: true
    facts: [masked]
  - id: bedrock-guardrails-013
    q: A chat app on Amazon Bedrock resends the whole history, and the guardrail should check only the newest user message. What does the Converse API offer?
    a: "Put that message in a **guardContent** block.\nThe other content blocks are then skipped."
    facts: [guardcontent]
  - id: bedrock-guardrails-014
    q: An application runs a self-hosted model and needs Amazon Bedrock Guardrails on text returned by a search step before the model reads it. Which call fits?
    a: "`ApplyGuardrail` with source `INPUT`.\nIt needs no Bedrock model, and retrieved text can carry hidden instructions."
    facts: [apply]
  - id: bedrock-guardrails-015
    q: An Amazon Bedrock agent loop passes guardrailConfig to Converse. Are the results returned by its tools checked?
    a: "No. Screen tool arguments and results yourself, for example with `ApplyGuardrail`."
    trap: true
    facts: [tools-skipped, apply]
  - id: bedrock-guardrails-016
    q: An Amazon Bedrock streaming app must mask PII in the answer. Which guardrail stream processing mode should it use?
    a: "**Synchronous**.\nAsynchronous mode cannot mask sensitive information."
    facts: [async, sync]
  - id: bedrock-guardrails-017
    q: An Amazon Bedrock chat accepts a brief display of unsafe text to get the lowest delay. Which guardrail streaming mode fits?
    a: "**Asynchronous**.\nChunks are sent immediately and later ones are blocked once a problem is found."
    facts: [async]
  - id: bedrock-guardrails-018
    q: Amazon Bedrock Guardrails intervene often, and a team must know if user prompts or model answers cause it. Which dimension of the CloudWatch metric separates them?
    a: "`GuardrailContentSource`, with the values Input and Output, on `InvocationsIntervened`.\n`GuardrailPolicyType` shows which kind of policy fired."
    facts: [metrics]
  - id: bedrock-guardrails-045
    q: "An application calls InvokeModel on Amazon Bedrock and wraps user text in guardrail input tags with a fixed tag suffix. Why is that weak, and what fixes it?"
    a: "A user who learns the suffix can **close the tag early** and add text outside the guarded part.\nSend a new random `tagSuffix` with every request."
    trap: true
    facts: [tag-suffix]
  - id: bedrock-guardrails-048
    q: "An InvokeModel call to Amazon Bedrock names a guardrail ID but fails. The model ID and permissions are right. What is missing?"
    a: "The **guardrail version**, which goes in its own request header.\n- Use a version number, or `DRAFT` for tests."
    facts: [invoke-headers]
  - id: bedrock-guardrails-049
    q: "An application calls InvokeGuardrailChecks in Amazon Bedrock and gets a high severity score. Has the text been blocked?"
    a: "No. The API **returns scores**, and the application decides what to do.\n- A configured guardrail with block actions is the managed alternative."
    trap: true
    facts: [inline-checks]
  - id: bedrock-guardrails-050
    q: "A streaming InvokeModel request sets `streamProcessingMode` in `amazon-bedrock-guardrailConfig` but sends no guardrail header. What happens?"
    a: "The request **fails**. The body object only configures a guardrail that the headers name."
    trap: true
    facts: [invoke-config]
---
A guardrail can run inside a model call or on its own. The choice decides what text it sees, and so what it can miss.

| Path | Use when |
|---|---|
| guardrailConfig in Converse | The model runs on Amazon Bedrock |
| ApplyGuardrail | Any other model, retrieved text, tool arguments and results |
| InvokeGuardrailChecks | Scores from checks defined in the request, with your own decision logic |
| AgentCore gateway policy | Agent tools sit behind the gateway |

### How it works

1. Check the user input, or let the inference call do it.
2. Screen retrieved passages and tool results as input, a defense against indirect injection (instructions hidden in data).
3. Check the final answer.
4. In code, handle three results: passed, masked, or blocked with the configured message.

### Exam cues

- If the question says no model is invoked or the model is hosted elsewhere, think ApplyGuardrail, because it assesses text without a model call.
- If the question says only the latest message, think guardContent, because once it appears, only guardContent blocks are evaluated.
- If the question says tool output in an agent, think a separate check, because the model-call guardrail skips it.
- If the question says stream and redact PII, think synchronous mode, because asynchronous mode cannot mask sensitive information.
- If the question says lowest latency while streaming, think asynchronous mode, because chunks are sent while the scan runs. The user may see unsafe text briefly.
- If the question says which policy fires, think the GuardrailPolicyType dimension, because InvocationsIntervened is split by it.

### Remember

- InvokeModel: guardrail ID and version in headers, tag suffix and stream mode in the body.
- Synchronous streaming is the default.
- Asynchronous mode does not mask.
- The trace contains the unmasked values: keep it out of user responses and ordinary logs.
- Input tags for InvokeModel: use a new random suffix per request.

> **Trap:** guardrail_intervened does not mean the answer was blocked. It may have been masked and still be usable.

> **Trap:** A guardrail on the Converse call does not check what tools return.
