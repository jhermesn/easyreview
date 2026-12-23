---
title: Observing agents
level: associate
order: 80
facts:
  - id: transaction-search
    text: "Viewing AgentCore metrics, spans and traces first needs a one-time setup that turns on CloudWatch Transaction Search."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html
  - id: adot
    text: "Seeing spans and custom metrics from agent code needs the AWS Distro for OpenTelemetry (ADOT) SDK, for example by starting a Runtime agent with opentelemetry-instrument."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html
  - id: outside
    text: "An agent hosted outside AgentCore Runtime can send telemetry too, with the ADOT SDK or Lambda layer plus OpenTelemetry environment variables."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html
  - id: hierarchy
    text: "A session is the whole interaction with a user, a trace is one request-response cycle in it, and spans are the discrete units of work inside a trace."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-telemetry.html
  - id: runtime-metrics
    text: "Runtime metrics include invocations, session count, latency, system errors, user errors and throttles, and CPU and memory usage."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-runtime-metrics.html
  - id: gateway-metrics
    text: "Gateway metrics include invocations, errors, latency and target execution time, with dimensions that include the MCP method and the tool name."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-gateway-metrics.html
  - id: alarms
    text: "CloudWatch alarms can watch gateway metrics such as error counts or latency against thresholds."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-gateway-metrics.html
  - id: log-destinations
    text: "AgentCore creates a log group for a runtime by default, but log destinations for memory, gateway and built-in tools must be configured."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html
  - id: per-agent-log
    text: "In supported Regions, newly created Runtime agents send spans to the agent's own log group by default instead of the shared aws/spans group."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html
  - id: content
    text: "The setting AWS_GENAI_CONTENT_EXTRACTION_OPT_OUT=true keeps model payloads and tool request and response data on spans."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html
  - id: captured
    text: "AgentCore observability captures model calls, token usage and tool execution by default."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-get-started.html#best-practices
  - id: trace-tools
    text: "A trace can include each tool call with its input and output parameters and its execution time."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-telemetry.html#traces
cards:
  - id: bedrock-agentcore-063
    q: "A team hosts an agent on its own containers, not on AgentCore Runtime, and wants its traces in AgentCore Observability. What is needed?"
    a: "ADOT instrumentation and the OpenTelemetry environment variables, with Transaction Search on."
    facts: [outside, transaction-search]
  - id: bedrock-agentcore-064
    q: "In AgentCore Observability, one user request made a model call, a tool call and a memory read. What is the request called, and what are the three steps?"
    a: "The request is a trace and each step is a span.\nThe conversation around it is the session."
    facts: [hierarchy]
  - id: bedrock-agentcore-065
    q: "One of many tools behind an AgentCore Gateway has become slow and failing. How can a team find it without reading logs?"
    a: "Look at gateway metrics by tool name, such as errors, latency and target execution time, and alarm on them."
    facts: [gateway-metrics, alarms]
  - id: bedrock-agentcore-066
    q: "A team sees metrics for its AgentCore Gateway but no gateway logs in CloudWatch Logs. Why?"
    a: "Gateway log destinations are not set up automatically. Configure log delivery."
    trap: true
    facts: [log-destinations]
  - id: bedrock-agentcore-067
    q: "Which AgentCore Runtime metric shows that requests are being rejected for exceeding a limit?"
    a: "Throttles, as opposed to system errors or user errors."
    facts: [runtime-metrics]
  - id: bedrock-agentcore-068
    q: "Spans from a newly created agent on AgentCore Runtime are not in the `aws/spans` log group. Where should the team look?"
    a: "In the agent's own log group, the default span destination for new agents in supported Regions."
    facts: [per-agent-log]
  - id: bedrock-agentcore-093
    q: "The answers of an Amazon Bedrock AgentCore agent became slow and expensive. Which data shows if the model or a tool is the cause?"
    a: "**The trace of a slow request.** It shows model calls, tool calls and their times.\nToken usage shows where the cost comes from."
    facts: [captured, trace-tools]
---
An agent can fail without an error: it can loop, pick the wrong tool or take ten steps for a two step job. AgentCore Observability records metrics, logs and traces in CloudWatch so that you can see the path, not only the answer.

### How it works

1. Turn on CloudWatch Transaction Search.
2. Instrument the agent code with ADOT.
3. Turn on log delivery for gateway and memory if you need their logs.
4. Read metrics, traces and logs, and set alarms.

| Level | Covers | Example question |
|---|---|---|
| Session | A whole conversation | How many steps did this user need? |
| Trace | One request | Why was this answer slow? |
| Span | One step | Which tool call failed? |

Comparing tokens, steps and duration per session with a normal baseline is a practical way to notice loops. An alarm is only useful with an action behind it, such as disabling a failing tool, using a fallback or opening an incident.

### Exam cues

- If the question says no spans appear, think Transaction Search and ADOT instrumentation, because spans need both.
- If the question says a specific tool is degrading, think gateway metrics by tool name, because they carry a tool name dimension.
- If the question says follow one request through its steps, think traces and spans, because a trace is one request and each span is one step.
- If the question says agents outside AgentCore, think ADOT with environment variables, because telemetry can be sent without a move to Runtime.

### Remember

- Transaction Search is a one-time setup.
- Gateway and memory logs need a destination.
- Spans can carry prompts and tool data; limit who reads them, or leave content out.
- Traces show model calls, tool calls, times and token usage.

> **Trap:** The default runtime log group does not mean that gateway and memory logs exist.
