---
title: "Runtime settings and trace APIs"
level: associate
order: 90
revised:
  - date: 2026-12-17
    note: "PutTraceSegments takes completed segments, in-progress segments, or arrays of subsegments."
    cards: [xray-048]
facts:
  - id: lambda-context-missing
    text: "Lambda sets AWS_XRAY_CONTEXT_MISSING to LOG_ERROR for X-Ray SDK errors."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime
  - id: cross-account-daemon
    text: "The X-Ray daemon can assume an IAM role specified with --role-arn to upload segments to another account."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon-configuration.html#xray-daemon-configuration-commandline
  - id: tracing-name
    text: "AWS_XRAY_TRACING_NAME sets the service name used for X-Ray SDK segments."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-nodejs-configuration.html#xray-sdk-nodejs-configuration-envvars
  - id: context-missing
    text: "AWS_XRAY_CONTEXT_MISSING controls how the X-Ray SDK handles missing trace context."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-nodejs-configuration.html#xray-sdk-nodejs-configuration-envvars
  - id: lambda-trace-header
    text: "Lambda changes _X_AMZN_TRACE_ID per invocation; OS-only runtimes do not define it and Java 17 and later use a system property instead."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime
  - id: downstream-instrumentation
    text: "X-Ray SDKs support instrumentation of outgoing HTTP calls and SQL database calls."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-instrumenting-your-app.html#xray-instrumenting-xray-sdk
  - id: daemon-upload
    text: The X-Ray daemon requires AWS permissions to upload segment documents to X-Ray.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon.html#xray-daemon-permissions
  - id: otel-backends
    text: "OpenTelemetry instrumentation can send traces to different backends without instrumenting the application again."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-instrumenting-your-app.html#xray-instrumenting-choosing
  - id: summary-api
    text: "GetTraceSummaries returns trace IDs for a time range and accepts an optional filter."
    source: https://docs.aws.amazon.com/xray/latest/api/API_GetTraceSummaries.html
  - id: batch-api
    text: "BatchGetTraces retrieves full traces using their trace IDs."
    source: https://docs.aws.amazon.com/xray/latest/api/API_BatchGetTraces.html
  - id: daemon-batches
    text: "The X-Ray daemon buffers segment documents and uploads them to X-Ray in batches."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-api-sendingdata.html#xray-api-daemon
  - id: direct-upload
    text: "PutTraceSegments uploads segment documents; each can be a completed segment, an in-progress segment, or an array of subsegments."
    source: https://docs.aws.amazon.com/xray/latest/api/API_PutTraceSegments.html
  - id: subsegment-namespace
    text: "X-Ray subsegment namespace is aws for AWS SDK calls and remote for other downstream calls."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-api-segmentdocuments.html#api-segmentdocuments-subsegments
cards:
  - id: xray-054
    q: "What missing-context setting does Lambda provide for the X-Ray SDK?"
    a: "Lambda sets AWS_XRAY_CONTEXT_MISSING to LOG_ERROR."
    facts: [lambda-context-missing]
  - id: xray-040
    q: "How can the X-Ray daemon upload trace segments to another AWS account?"
    a: "Specify an IAM role in the destination account with --role-arn so the daemon can assume it."
    facts: [cross-account-daemon]
  - id: xray-042
    q: "Which X-Ray SDK settings control segment service names and missing context handling?"
    a: "Use AWS_XRAY_TRACING_NAME for the service name and AWS_XRAY_CONTEXT_MISSING for missing context behavior."
    facts: [tracing-name, context-missing]
  - id: xray-043
    q: "Where does Lambda expose its X-Ray trace header to a runtime?"
    a: "Most runtimes use _X_AMZN_TRACE_ID. OS-only runtimes do not define it, and Java 17 and later use a system property."
    facts: [lambda-trace-header]
  - id: xray-044
    q: "How can an existing X-Ray SDK application trace its outbound HTTP and supported SQL calls?"
    a: "Instrument those clients and run a daemon with permission to upload trace segments."
    facts: [downstream-instrumentation, daemon-upload]
  - id: xray-047
    q: "How can an OpenTelemetry collector route traces to X-Ray or other tracing backends?"
    a: "Configure OpenTelemetry to send traces to the chosen backends without reinstrumenting the application."
    facts: [otel-backends]
  - id: xray-051
    q: "Which AWS X-Ray APIs find trace IDs with a filter and then retrieve complete traces?"
    a: "Call GetTraceSummaries with an optional filter, then pass the IDs to BatchGetTraces."
    facts: [summary-api, batch-api]
  - id: xray-055
    q: "How does the X-Ray daemon deliver segment documents it receives?"
    a: "It buffers the documents and uploads them in batches."
    facts: [daemon-batches]
  - id: xray-048
    q: "When an application calls AWS X-Ray PutTraceSegments directly, what trace-document content can the API accept?"
    a: "Segment documents: a completed segment, an in-progress segment, or an array of subsegments."
    facts: [direct-upload]
  - id: xray-050
    q: "Which namespace values identify X-Ray subsegments for AWS SDK and other downstream calls?"
    a: "Use aws for AWS SDK calls and remote for other downstream calls."
    facts: [subsegment-namespace]
---
X-Ray applications can configure SDK behavior, pass trace context through Lambda runtimes, and choose how trace data is uploaded and retrieved.

### How it works

1. Set `AWS_XRAY_TRACING_NAME` to choose the service name on SDK segments. `AWS_XRAY_CONTEXT_MISSING` controls missing-context behavior; Lambda sets it to `LOG_ERROR`.
2. Lambda changes `_X_AMZN_TRACE_ID` for each invocation. OS-only runtimes do not define that variable, and Java 17 and later use a system property instead.
3. Instrument outgoing HTTP and SQL calls to record downstream work. The X-Ray daemon needs AWS permissions to upload segments and buffers documents for batch uploads. For a direct upload path, `PutTraceSegments` accepts completed segments, in-progress segments, or arrays of subsegments.
4. To upload to another account, configure the daemon with `--role-arn` for a role it can assume. OpenTelemetry instrumentation can also send traces to different backends without instrumenting the application again.
5. To retrieve traces, call `GetTraceSummaries` for a time range, optionally with a filter, then use the returned trace IDs with `BatchGetTraces` to get full traces.
6. In subsegments, use the `aws` namespace for AWS SDK calls and `remote` for other downstream calls.

### Exam cues

- If the question says a Lambda runtime needs its invocation trace header, think `_X_AMZN_TRACE_ID`, because Lambda updates it per invocation except for the documented runtime exceptions.
- If the question says missing trace context causes SDK errors, think `AWS_XRAY_CONTEXT_MISSING`, because it controls that behavior and Lambda sets it to `LOG_ERROR`.
- If the question says an X-Ray daemon must upload to another account, think `--role-arn`, because the daemon can assume the specified IAM role.
- If the question says trace outbound HTTP or SQL work, think instrument those clients, because X-Ray SDKs support those calls.
- If the question says route traces to another backend without changing application instrumentation, think OpenTelemetry, because its instrumentation can send traces to different backends.
- If the question says find traces in a time range and fetch their details, think `GetTraceSummaries` followed by `BatchGetTraces`, because the first returns IDs and the second retrieves full traces.
- If the question says upload segments without the daemon, think `PutTraceSegments`; if it says how the daemon uploads, think buffered batches.
- If the question says label a downstream call in a subsegment, think `aws` for AWS SDK calls and `remote` for other downstream calls.

### Remember

- `AWS_XRAY_TRACING_NAME` sets the SDK segment service name.
- Lambda sets `AWS_XRAY_CONTEXT_MISSING` to `LOG_ERROR`.
- `GetTraceSummaries` returns trace IDs; `BatchGetTraces` retrieves full traces by ID.

> **Trap:** Do not assume `_X_AMZN_TRACE_ID` is available as an environment variable in every Lambda runtime. OS-only runtimes do not define it, and Java 17 and later use a system property.
