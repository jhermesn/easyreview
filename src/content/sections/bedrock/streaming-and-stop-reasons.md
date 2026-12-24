---
title: Streaming responses and stop reasons
level: associate
order: 100
facts:
  - id: stream-ops
    text: ConverseStream and InvokeModelWithResponseStream return a model response as a stream, and each model reports whether it supports streaming in the responseStreamingSupported field of GetFoundationModel.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-api.html
  - id: events
    text: ConverseStream sends messageStart, then contentBlockStart (tool use only), contentBlockDelta and contentBlockStop for each content block, then messageStop with the stopReason and metadata with token usage and metrics.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: iam
    text: Calling ConverseStream requires permission for the bedrock:InvokeModelWithResponseStream action.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: stop-values
    text: Converse stopReason values include end_turn, tool_use, max_tokens, stop_sequence, guardrail_intervened and content_filtered, among others such as model_context_window_exceeded.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html
  - id: max-tokens
    text: If maxTokens is not set, Bedrock applies a model-specific default that is often lower than the model's maximum; a response that reaches the limit has stopReason max_tokens.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: stop-sequences
    text: A stop sequence is a set of characters that makes the model stop generating further tokens when it produces them.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html
  - id: sampling
    text: Temperature, top K and top P control randomness and diversity by changing how the next token is sampled.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html
  - id: stream-errors
    text: A ConverseStream stream can itself carry exceptions, such as modelStreamErrorException and throttlingException, and a streaming error is one to retry.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStreamOutput.html
  - id: ttft
    text: Bedrock's InvocationLatency metric runs until the last output token is produced, and the TimeToFirstToken metric is published only for ConverseStream and InvokeModelWithResponseStream.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-otps.html
  - id: disconnect
    text: A Lambda streaming response is not stopped when the calling client's connection breaks, and you are billed for the full function duration.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html
  - id: invoke-stream-errors
    text: "An InvokeModelWithResponseStream response can carry an internal server error or a model stream error as an event, and AWS says to retry the request in both cases."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html
cards:
  - id: bedrock-080
    q: Users of an Amazon Bedrock chat app stare at a blank screen until long answers are complete. What change shows text sooner?
    a: "Use **ConverseStream** (or InvokeModelWithResponseStream) and forward each delta.\nFirst text arrives early; the answer still has to be generated in full."
    facts: [stream-ops, events, ttft]
  - id: bedrock-081
    q: In an Amazon Bedrock ConverseStream response, which events tell the application why the model stopped and how many tokens were used?
    a: "`messageStop` carries the **stopReason**; the `metadata` event carries **token usage**."
    facts: [events]
  - id: bedrock-082
    q: An Amazon Bedrock Converse reply ends in the middle of a sentence with stopReason max_tokens. Did the model fail?
    a: "No. It hit the output limit.\nSet a higher `maxTokens`, ask for a shorter answer or continue in another turn."
    trap: true
    facts: [max-tokens]
  - id: bedrock-083
    q: An application must end an Amazon Bedrock model's output as soon as it writes a chosen marker. Should it lower the temperature?
    a: "No. Set a **stop sequence**.\nTemperature changes how tokens are sampled, not where the output ends."
    trap: true
    facts: [stop-sequences, sampling]
  - id: bedrock-084
    q: An Amazon Bedrock ConverseStream call returned its stream successfully and some text has arrived. Can the request still fail?
    a: "Yes. The stream can carry errors such as throttling or a model stream error.\nHandle the partial answer and decide whether to retry."
    trap: true
    facts: [stream-errors]
  - id: bedrock-085
    q: A Converse response from Amazon Bedrock has stopReason guardrail_intervened. Should the application treat the text as a normal finished answer?
    a: "No. A guardrail acted on the exchange. A normal finish is `end_turn`.\nBranch on the stopReason before using the output."
    facts: [stop-values]
  - id: bedrock-086
    q: A user closes the browser while an AWS Lambda function streams an Amazon Bedrock answer. Does the disconnect stop the function and its charges?
    a: "No. The streamed response is not stopped by a broken connection.\nYou pay for the full duration, so keep the function timeout sensible."
    trap: true
    facts: [disconnect]
  - id: bedrock-156
    q: "An Amazon Bedrock response stream fails after half of the text was shown. Should the application append the output of a retry to that text?"
    a: "No. A retry is a **new request** that starts its answer again.\nReplace the partial text, or readers see parts twice."
    trap: true
    facts: [invoke-stream-errors, stream-errors]
  - id: bedrock-157
    q: "Code retries only the call that opens an Amazon Bedrock response stream. Which failures does it miss?"
    a: "Errors that arrive as **events inside the stream**.\nHandle them while reading. If no text was sent on yet, retry on the server with backoff."
    trap: true
    facts: [invoke-stream-errors, stream-errors]
---
Streaming sends a model's answer in pieces while it is generated, so a person can start reading early. The stop reason then tells the application whether the answer is complete or needs action.

### How it works

1. Call `ConverseStream` with `bedrock:InvokeModelWithResponseStream` allowed.
2. Read `messageStart`, the content block events, `messageStop` and `metadata`.
3. Branch on `stopReason`.
4. Pass each piece on. If a function, API or client on the way buffers, the user waits for the whole answer again.

| stopReason | What the application does |
|---|---|
| `end_turn` | Use the answer |
| `tool_use` | Run the tool and send the result |
| `max_tokens` | Treat as truncated: raise the limit, shorten or continue |
| `stop_sequence` | Use the text up to the marker |
| `guardrail_intervened`, `content_filtered` | Show a safe message; do not treat it as a normal answer |

### Exam cues

- If the question says users wait too long to see anything, think streaming, because the first tokens arrive before the last.
- If the question says answers are cut off, think `maxTokens`, because the model default is often below its maximum.
- If the question says output must end at a marker, think stop sequences, not sampling settings.
- If the question says alarm on time to first token, think the streaming operations, because only they publish `TimeToFirstToken`.

### Remember

- Temperature, top P and top K shape sampling.
- Errors can arrive inside an open stream.
- After a stream error, start a new request and replace the partial answer.
- Lambda keeps running and billing when the client disconnects.

> **Trap:** An HTTP success at the start of a stream does not mean the answer will be complete.
