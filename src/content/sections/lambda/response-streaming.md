---
title: "Response streaming from functions"
level: associate
order: 65
facts:
  - id: furl-invoke-modes
    text: "A Lambda function URL has two invoke modes: BUFFERED, the default, returns the response when the payload is complete, and RESPONSE_STREAM lets the function stream results as they become available."
    source: https://docs.aws.amazon.com/lambda/latest/dg/config-rs-invoke-furls.html
  - id: streamify-handler
    text: "A Node.js Lambda function streams by wrapping its handler with awslambda.streamifyResponse(), which passes it a responseStream object to write to."
    source: https://docs.aws.amazon.com/lambda/latest/dg/config-rs-write-functions.html
  - id: stream-end
    text: "AWS recommends the pipeline() method to write to a Lambda response stream; a handler that doesn't use it calls responseStream.end() to end the stream properly."
    source: https://docs.aws.amazon.com/lambda/latest/dg/config-rs-write-functions.html
  - id: streaming-runtimes
    text: "Response streaming is built into the Lambda Node.js managed runtimes; Python and other languages need a custom runtime integration or the Lambda Web Adapter."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html
  - id: streaming-size
    text: "A streamed Lambda response can be up to 200 MB, compared with 6 MB for a buffered response."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html
  - id: streaming-callers
    text: "Lambda can stream a response through a function URL, the InvokeWithResponseStream API, or an Amazon API Gateway proxy integration."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html
cards:
  - id: lambda-214
    q: "An AWS Lambda function URL returns a long text only after the whole text is generated. Which setting lets the caller read it as it is produced?"
    a: "Set the function URL invoke mode to `RESPONSE_STREAM`.\nThe default, `BUFFERED`, waits for the complete payload."
    facts: [furl-invoke-modes]
  - id: lambda-215
    q: "A Node.js AWS Lambda function URL is set to `RESPONSE_STREAM`, and its handler still returns one object at the end. What must change in the code?"
    a: "Wrap the handler with `awslambda.streamifyResponse()` and write to `responseStream`.\nThe invoke mode allows streaming; the handler has to produce the stream."
    trap: true
    facts: [streamify-handler, furl-invoke-modes]
  - id: lambda-216
    q: "A Node.js AWS Lambda streaming handler writes to the response stream without `pipeline()`. What must it do after the last write?"
    a: "Call `responseStream.end()` to end the stream."
    facts: [stream-end]
  - id: lambda-217
    q: "An AWS Lambda function must return a 40 MB result directly to its caller. Why does a normal synchronous response fail, and what fits?"
    a: "A buffered response is limited to 6 MB. Response streaming allows up to 200 MB."
    facts: [streaming-size]
  - id: lambda-218
    q: "A Python AWS Lambda function needs response streaming. What does it need that a Node.js function does not?"
    a: "A custom runtime integration or the Lambda Web Adapter.\nThe Node.js managed runtimes support streaming natively."
    facts: [streaming-runtimes]
  - id: lambda-219
    q: "Besides a function URL, how can a caller receive a streamed AWS Lambda response?"
    a: "Through the `InvokeWithResponseStream` API, or through an Amazon API Gateway proxy integration."
    facts: [streaming-callers]
---
By default a caller gets a Lambda response only when the whole payload is ready. Response streaming sends parts of the payload as the function writes them, which lets the caller start reading early and allows larger responses.

### How it works

1. Set the function URL invoke mode to `RESPONSE_STREAM`, or call the function with `InvokeWithResponseStream` or through an API Gateway proxy integration.
2. In Node.js, wrap the handler with `awslambda.streamifyResponse()`. The handler receives a `responseStream` next to the event.
3. Write each part to `responseStream`, with `pipeline()` or with separate writes followed by `responseStream.end()`.

### Exam cues

- If the question says show output as it is generated from a function URL, think `RESPONSE_STREAM`, because `BUFFERED` waits for the whole payload.
- If the question says a response is larger than 6 MB, think response streaming, because its limit is 200 MB.
- If the question says a Python function must stream, think a custom runtime or the Lambda Web Adapter, because native support covers Node.js.

### Remember

- Default invoke mode: `BUFFERED`.
- Limits: 6 MB buffered, 200 MB streamed.
- Node.js handler wrapper: `awslambda.streamifyResponse()`.

> **Trap:** Changing the invoke mode is half of the work. The handler must also write to the response stream.
