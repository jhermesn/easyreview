---
title: Daemon networking and downstream filters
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
X-Ray trace collection and analysis depend on the collection path and the scope of a filter. ECS daemon networking determines how the application reaches the daemon, while downstream filters help find errors handled by an upstream application.

### How it works

1. Run an X-Ray daemon container alongside the ECS application and use the task role to authorize trace uploads.
2. For the documented bridge setup, link the application to the daemon and set `AWS_XRAY_DAEMON_ADDRESS` to the daemon address. The documented awsvpc setup omits the link, `hostPort`, and address variable.
3. The daemon receives raw segment data on UDP port 2000 and relays it to the X-Ray API. OpenTelemetry collectors and the CloudWatch agent are alternatives with their own configured trace receivers.
4. When an upstream application handles a downstream error, search for downstream issues with `service()` or `edge()` filters. A trace-level error filter can miss the handled error.

### Exam cues

- If the question says an ECS application uses bridge networking with the daemon, think container link and `AWS_XRAY_DAEMON_ADDRESS`, because the documented bridge setup uses both.
- If the question says an OpenTelemetry collector receives traces, think its configured receivers, because UDP port 2000 describes the X-Ray daemon receiver.
- If the question says an upstream application handled a dependency error, think `service()` or `edge()` filters, because a trace-level error filter can miss it.

### Remember

- X-Ray daemon receiver: UDP port 2000.
- ECS task role: authorizes daemon trace uploads.
- Documented awsvpc setup: no bridge link, `hostPort`, or `AWS_XRAY_DAEMON_ADDRESS`.

> **Trap:** A trace-level error filter can miss a downstream error handled by an upstream application. Use `service()` or `edge()` filters to search for the downstream issue.
