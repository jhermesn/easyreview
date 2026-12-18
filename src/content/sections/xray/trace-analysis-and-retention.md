---
title: Trace analysis and retention
level: associate
order: 50
revised:
  - date: 2026-12-17
    note: "The trace map Metrics display shows average response time and traces per minute."
    cards: []
facts:
  - id: map
    text: The X-Ray trace map identifies services with errors, high-latency connections, and
      unsuccessful requests; its Metrics display shows average response time and traces per minute
      for the selected time range.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-servicemap.html#xray-console-servicemap-view
  - id: timeline
    text: Trace details show a service-node map and a timeline of segments and subsegments.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-traces.html
  - id: search
    text: The X-Ray console can filter traces by response code, URL, and other trace-summary data, or
      find a trace by its ID.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-traces.html
  - id: error
    text: X-Ray categorizes HTTP 4xx responses as client errors.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-errors
  - id: fault
    text: X-Ray categorizes HTTP 5xx responses as server faults.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-errors
  - id: throttle
    text: X-Ray categorizes HTTP 429 responses as throttling errors.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-errors
  - id: colors
    text: The X-Ray service map uses green for success, yellow for client errors, red for server faults,
      and purple for throttling.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-servicemap.html#xray-console-servicemap-view
  - id: trace-retention
    text: X-Ray retains trace data for 30 days.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-traces
  - id: graph-retention
    text: X-Ray retains service graph data for 30 days.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-servicegraph
  - id: readonly
    text: AWSXrayReadOnlyAccess is the AWS managed policy for read-only X-Ray access.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/AWSXrayReadOnlyAccess.html
  - id: logs
    text: Supported trace-map nodes can link to associated CloudWatch logs; this is not supported for
      every node type.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-servicemap.html
cards:
  - id: xray-020
    q: How does X-Ray classify HTTP failures, and what colors indicate them on the service map?
    a: Client errors are 4xx and yellow; server faults are 5xx and red; throttling is 429 and purple.
      Successful calls are green.
    facts:
      - error
      - fault
      - throttle
      - colors
  - id: xray-021
    q: A checkout request is slow across several services. How should the team investigate it with
      X-Ray?
    a: Select a high-latency node or connection on the trace map, filter the trace list, and inspect a
      trace timeline for the slow segment or subsegment. Open associated logs where supported.
    facts:
      - map
      - timeline
      - search
      - logs
  - id: xray-022
    q: "An application has intermittent server errors. How can AWS X-Ray help an operator narrow down their source?"
    a: "Use the trace map to identify services with errors, then inspect a trace timeline of segments and subsegments."
    facts:
      - map
      - timeline
  - id: xray-033
    q: An analyst needs to inspect one failed X-Ray request with a known trace ID. What should the
      analyst open?
    a: Search by trace ID, select the matching trace, and inspect its service map and segment timeline.
    facts:
      - search
      - timeline
  - id: xray-058
    q: "Which AWS X-Ray trace map metrics help compare service latency and traffic during an incident?"
    a: "Average response time and traces per minute. Compare them over the selected time range alongside error information."
    facts: [map]
---
X-Ray analysis connects an application's symptoms to the service work recorded for a request. The trace map shows dependencies and their health; the timeline shows where a selected request spent its time.

### How it works

1. Select a service node or connection with high latency or failures on the trace map.
   Use its Metrics display to compare average response time and traces per minute over the selected time range.
2. Narrow the trace list by URL, response code, or other summary fields. Search by trace ID when investigating a known request.
3. Open a trace and inspect the segment and subsegment timeline for the slow operation or failing call.
4. Open associated CloudWatch logs where the node supports them.

| Classification | HTTP response | Service-map color |
|---|---|---|
| Error | 4xx client response | Yellow |
| Fault | 5xx server response | Red |
| Throttle | 429 | Purple |

Successful calls appear green on the service map.

### Exam cues

- If the question says locate the slow downstream operation, think trace timeline, because segment and subsegment durations show the recorded work.
- If the question says an analyst only needs to inspect traces, think AWSXrayReadOnlyAccess, because it is the read-only X-Ray managed policy.

### Remember

- Trace data retention: 30 days.
- Service graph retention: 30 days.
- Error: 4xx. Fault: 5xx. Throttle: 429.
- Associated logs are available for supported node types, not every node.

> **Trap:** Throttling is a 429 client error, but the service map shows it in purple rather than the yellow used for client errors.
