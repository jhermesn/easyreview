---
title: Service instrumentation
level: associate
order: 40
facts:
  - id: ec2-user-data
    text: "EC2 user data can install and run the X-Ray daemon at instance launch."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon-ec2.html
  - id: instrumentation
    text: Instrumentation adds tracing code or configuration that records application work for
      collection.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html#migration-to-opentelemetry
  - id: otel
    text: AWS recommends OpenTelemetry for application instrumentation and supports sending its traces
      to X-Ray.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html
  - id: maintenance
    text: X-Ray SDKs and daemon entered maintenance on February 25, 2026; subsequent releases address
      security issues only.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html
  - id: udp
    text: The X-Ray daemon receives raw segment data on UDP port 2000 and relays it to the X-Ray API.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon.html
  - id: managed-daemon
    text: Lambda runs the X-Ray daemon for sampled invocations.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon.html
  - id: beanstalk
    text: The XRayEnabled option lets Elastic Beanstalk run the X-Ray daemon.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon.html
  - id: cloudwatch
    text: The CloudWatch agent can collect OpenTelemetry or X-Ray SDK traces from EC2 and on-premises
      servers and send them to X-Ray.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon.html
  - id: active
    text: Lambda Active tracing automatically sends segments for sampled requests.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html
  - id: pass
    text: Lambda defaults to PassThrough, which forwards context but does not automatically send traces,
      even if the upstream decision samples the request.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html#services-xray-default
  - id: role
    text: Lambda requires xray:PutTraceSegments and xray:PutTelemetryRecords on its execution role;
      AWSXRayDaemonWriteAccess includes them.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html#services-xray-permissions
  - id: cfn
    text: "Lambda CloudFormation configuration uses TracingConfig with Mode: Active; SAM functions use
      Tracing: Active."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html#services-xray-cloudformation
  - id: ecs
    text: An ECS application can run an X-Ray daemon container alongside the application and authorize
      trace uploads through the task role.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon-ecs.html
  - id: api
    text: API Gateway supports X-Ray for REST APIs; enable tracing on the stage and redeploy the API.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-services-apigateway.html
  - id: api-passive
    text: API Gateway can record a segment for a request already sampled upstream even with stage active
      tracing disabled.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-services-apigateway.html
  - id: daemon-upload
    text: The X-Ray daemon requires AWS permissions to upload segment documents to X-Ray.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon.html#xray-daemon-permissions
  - id: alb-trace-header
    text: "Application Load Balancers add an X-Ray trace header but do not send trace data to X-Ray or appear as trace map nodes."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-services-elb.html
  - id: s3-sdk-tracing
    text: "An application instrumented with the X-Ray SDK can trace calls made to Amazon S3 through an AWS SDK."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-services-s3.html
  - id: bridge
    text: For the documented ECS bridge setup, link the app to the daemon and set
      AWS_XRAY_DAEMON_ADDRESS to its address.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon-ecs.html
  - id: awsvpc
    text: The documented ECS awsvpc setup omits the bridge link, hostPort, and AWS_XRAY_DAEMON_ADDRESS.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon-ecs.html
  - id: ecs-2
    text: An ECS application can run an X-Ray daemon container alongside the application and authorize
      trace uploads through the task role.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon-ecs.html
  - id: messaging-trace-context
    text: "Amazon SNS and Amazon SQS can pass tracing headers from X-Ray SDK-instrumented publishers or senders so downstream consumers can continue the original trace ID."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-services.html
diagrams:
  - id: xray-ecs-upload
    title: Existing SDK trace upload from an ECS task
    width: 1000
    height: 230
    groups:
      - label: ECS task
        x: 10
        y: 10
        w: 650
        h: 205
        tone: devtools
    nodes:
      - id: app
        label: Application
        icon: res-elastic-container-service-task
        sub: X-Ray SDK segments
        x: 30
        y: 75
        w: 270
        h: 86
        tone: compute
      - id: daemon
        label: Daemon sidecar
        icon: res-elastic-container-service-task
        sub: UDP 2000 receiver
        x: 360
        y: 75
        w: 270
        h: 86
        tone: compute
      - id: xray
        label: X-Ray
        icon: x-ray
        sub: task role authorizes API
        x: 690
        y: 75
        w: 270
        h: 86
        tone: devtools
    edges:
      - from: app
        to: daemon
        step: 1
      - from: daemon
        to: xray
        step: 2
    steps:
      - The instrumented application sends raw segments to the daemon over UDP 2000.
      - The daemon relays the segments to the X-Ray API using the task role.
cards:
  - id: xray-045
    q: "How can an EC2 instance start the X-Ray daemon at launch?"
    a: "Install and run it using EC2 user data, and grant the instance profile permission to upload."
    facts: [ec2-user-data, daemon-upload]
  - id: xray-001
    q: An ECS application using the X-Ray SDK needs to upload traces. What should the team deploy and
      authorize?
    a: Run the X-Ray daemon alongside the app, expose UDP 2000, and give the ECS task role X-Ray write
      permissions. OpenTelemetry is the recommended instrumentation path for new work.
    facts:
      - ecs
      - udp
      - otel
  - id: xray-012
    q: How should a team enable native X-Ray tracing for a Lambda function?
    a: Set Active tracing and grant xray:PutTraceSegments and xray:PutTelemetryRecords on the execution
      role. AWSXRayDaemonWriteAccess includes those permissions; Lambda runs the daemon.
    facts:
      - active
      - role
      - managed-daemon
      - beanstalk
  - id: xray-013
    q: API Gateway has a sampled request trace but the invoked Lambda function has no automatic
      segments. What Lambda setting should the team check?
    a: Check for default PassThrough mode and enable Active tracing. PassThrough forwards context
      without automatically sending traces, even when the upstream request was sampled.
    facts:
      - pass
      - active
    trap: true
  - id: xray-016
    q: A team needs X-Ray sampling and traces from an API Gateway REST API stage. What configuration is
      required?
    a: Enable X-Ray tracing on the stage and redeploy the API. X-Ray support here is for REST APIs. An
      already sampled upstream request can still generate a segment with stage active tracing
      disabled.
    facts:
      - api
      - api-passive
  - id: xray-017
    q: How can an instrumented EC2 or on-premises application send traces to X-Ray?
    a: Use an OpenTelemetry collection path or the CloudWatch agent. Existing X-Ray SDK applications can
      send raw segments to the X-Ray daemon on UDP 2000. The daemon needs permission to upload.
    facts:
      - otel
      - cloudwatch
      - udp
      - managed-daemon
      - beanstalk
      - daemon-upload
  - id: xray-019
    q: "A Lambda function forwards trace context but does not automatically send sampled traces to AWS X-Ray. What tracing mode should the team configure?"
    a: "Enable Active tracing. The default PassThrough mode forwards context without automatically sending traces."
    facts:
      - active
      - pass
  - id: xray-038
    q: "Does an Application Load Balancer appear as an AWS X-Ray trace map node when it adds a trace header?"
    a: "No. It adds the header but does not send trace data to X-Ray."
    facts: [alb-trace-header]
  - id: xray-039
    q: "How can an application trace its AWS SDK calls to Amazon S3 with AWS X-Ray?"
    a: "Instrument the application with the X-Ray SDK."
    facts: [s3-sdk-tracing]
  - id: xray-018
    q: An ECS team uses the X-Ray daemon in bridge mode. How does its configuration differ from the
      documented awsvpc example?
    a: Bridge mode uses a container link and AWS_XRAY_DAEMON_ADDRESS. The awsvpc example omits that
      link, address variable, and hostPort. The task role authorizes trace uploads.
    facts: [bridge, awsvpc, ecs-2]
  - id: xray-059
    q: "How can an application preserve AWS X-Ray trace context when sending work through Amazon SNS or Amazon SQS?"
    a: "Instrument the publisher or sender with the X-Ray SDK and propagate the messaging service's tracing header to downstream consumers, preserving the trace ID."
    facts: [messaging-trace-context]
---
Instrumentation adds tracing code or configuration that records application work for collection. AWS recommends OpenTelemetry for application instrumentation and supports sending its traces to X-Ray.

### How it works

1. Instrument the application with OpenTelemetry, the framework AWS recommends for producing tracing data. Existing applications may use X-Ray tracing libraries, also called X-Ray SDKs.
2. Choose the collection path. The X-Ray daemon receives SDK segments over UDP, the network protocol used for segment delivery, on port 2000. The CloudWatch agent can also collect traces from EC2 and on-premises servers.
3. Give the uploader permission to send traces. An ECS daemon uses the task role, the identity assigned to application containers. Lambda uses its execution role.
4. Enable managed tracing where needed: Active for Lambda, and stage tracing plus redeployment for API Gateway REST APIs.
5. On Amazon ECS, run the X-Ray daemon as a container beside the application and let the task role authorize trace uploads. In the documented bridge setup, link the application to the daemon and set `AWS_XRAY_DAEMON_ADDRESS`; the awsvpc setup needs neither the link, `hostPort` nor that variable.

| Platform | Configuration to recognize |
|---|---|
| Lambda | Active tracing; execution-role upload permissions; managed daemon |
| API Gateway REST API | Stage tracing and redeployment |
| ECS with existing X-Ray SDK | Daemon sidecar, UDP 2000, task-role write access |
| EC2 or on-premises | CloudWatch agent can collect OpenTelemetry or X-Ray SDK traces |
| Elastic Beanstalk | XRayEnabled runs the daemon |

A sidecar is a supporting container alongside the application.

Amazon SNS and Amazon SQS can carry the tracing header from an X-Ray SDK-instrumented publisher or sender. Downstream consumers propagate that header to continue the original trace ID.

Since February 25, 2026, the X-Ray SDKs and daemon are in maintenance with security fixes only. AWS recommends OpenTelemetry. This support notice concerns the instrumentation components.

### Exam cues

- If the question says run the X-Ray daemon when EC2 starts, think user data and an instance profile, because launch scripts can install it and the profile grants upload access.
- If the question says an Application Load Balancer adds an X-Ray header, think header propagation, because the load balancer does not send trace data or appear as a trace map node.
- If the question says trace an application AWS SDK call to S3, think X-Ray SDK instrumentation, because the instrumented call carries trace context.
- If the question says API Gateway has traces but Lambda does not, think Lambda Active tracing and role permissions, because default PassThrough forwards context without automatic segments.
- If the question says an ECS daemon cannot upload, think task-role permissions, because that role authorizes its API calls.
- If the question says choose new application instrumentation, think OpenTelemetry, because AWS recommends it following SDK and daemon maintenance.
- If the question says an ECS task in bridge networking sends traces to a daemon container, think a container link plus `AWS_XRAY_DAEMON_ADDRESS`, because the documented bridge setup uses both.

### Remember

- Lambda permissions: xray:PutTraceSegments and xray:PutTelemetryRecords, included in AWSXRayDaemonWriteAccess.
- CloudFormation Lambda: TracingConfig with Mode: Active. SAM: Tracing: Active.
- X-Ray daemon receiver: UDP 2000.
- API Gateway X-Ray support is for REST APIs.
- ECS awsvpc tasks reach the daemon without a link, `hostPort` or `AWS_XRAY_DAEMON_ADDRESS`.

> **Trap:** PassThrough does not automatically emit Lambda traces even when the upstream header requests sampling. Enable Active tracing for native Lambda segments.
