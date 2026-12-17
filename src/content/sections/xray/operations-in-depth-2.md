---
title: Daemon receivers and downstream filters
level: professional
order: 70
facts:
  - id: udp
    text: The X-Ray daemon receives raw segment data on UDP port 2000 and relays it to the X-Ray API.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon.html
  - id: not-otel
    text: OpenTelemetry collectors and the CloudWatch agent are alternatives to the X-Ray daemon; they
      have their own configured trace receivers.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html#xray-Daemon-migration
  - id: downstream
    text: A trace-level error filter can miss errors handled by an upstream application; service() and
      edge() filters can search downstream issues.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-filters.html#console-filters-complex
cards:
  - id: xray-031
    q: Must an OpenTelemetry collector use the X-Ray daemon UDP 2000 protocol?
    a: No. UDP 2000 describes the X-Ray daemon receiver. An OpenTelemetry collector uses its configured
      receivers; choose a matching exporter and collection path.
    facts:
      - udp
      - not-otel
    trap: true
  - id: xray-032
    q: A service handles downstream failures and returns success, so an X-Ray error filter misses the
      failing dependency. How should the team refine its search?
    a: Use service() or edge() conditions for downstream issues. A trace-level error condition does not
      necessarily capture an error handled before the final response.
    facts:
      - downstream
    trap: true
  - id: xray-034
    q: "An upstream application handles a downstream error, so an AWS X-Ray trace-level error filter misses it. How can an operator find the downstream issue?"
    a: "Use service() or edge() filters to search for downstream issues."
    facts:
      - downstream
---
X-Ray trace collection and analysis depend on the collection path and the scope of a filter. The receiver decides which protocol carries segments, while downstream filters help find errors handled by an upstream application.

### How it works

1. The daemon receives raw segment data on UDP port 2000 and relays it to the X-Ray API. OpenTelemetry collectors and the CloudWatch agent are alternatives with their own configured trace receivers.
2. When an upstream application handles a downstream error, search for downstream issues with `service()` or `edge()` filters. A trace-level error filter can miss the handled error.

### Exam cues

- If the question says an OpenTelemetry collector receives traces, think its configured receivers, because UDP port 2000 describes the X-Ray daemon receiver.
- If the question says an upstream application handled a dependency error, think `service()` or `edge()` filters, because a trace-level error filter can miss it.

### Remember

- X-Ray daemon receiver: UDP port 2000.

> **Trap:** A trace-level error filter can miss a downstream error handled by an upstream application. Use `service()` or `edge()` filters to search for the downstream issue.
