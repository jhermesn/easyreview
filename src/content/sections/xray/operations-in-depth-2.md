---
title: "PLACEHOLDER xray/operations-in-depth-2"
level: professional
order: 70
facts:
  - id: bridge
    text: For the documented ECS bridge setup, link the app to the daemon and set
      AWS_XRAY_DAEMON_ADDRESS to its address.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon-ecs.html
  - id: awsvpc
    text: The documented ECS awsvpc setup omits the bridge link, hostPort, and AWS_XRAY_DAEMON_ADDRESS.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon-ecs.html
  - id: ecs
    text: An ECS application can run an X-Ray daemon container alongside the application and authorize
      trace uploads through the task role.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon-ecs.html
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
  - id: xray-018
    q: An ECS team uses the X-Ray daemon in bridge mode. How does its configuration differ from the
      documented awsvpc example?
    a: Bridge mode uses a container link and AWS_XRAY_DAEMON_ADDRESS. The awsvpc example omits that
      link, address variable, and hostPort. The task role authorizes trace uploads.
    facts:
      - bridge
      - awsvpc
      - ecs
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
