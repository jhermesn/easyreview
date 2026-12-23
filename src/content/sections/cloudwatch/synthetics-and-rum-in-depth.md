---
title: Canaries, RUM and failover on what users see
level: professional
order: 270
facts:
  - id: multi-checks
    text: The multi checks blueprint runs up to 10 HTTP, DNS, SSL and TCP checks from a JSON configuration, with authentication that can use Secrets Manager.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints.html
  - id: deprecated
    text: Canaries on a deprecated Synthetics runtime keep running, but no new canary can use that runtime.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Runtime_Support_Policy.html
  - id: vpc
    text: A VPC canary needs DNS resolution and DNS hostnames enabled, and a path to CloudWatch and S3 through internet access or a CloudWatch interface endpoint and an S3 gateway endpoint.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html
  - id: multilocation
    text: "A multilocation canary runs from a primary Region and replica Regions and publishes SuccessPercent for each location and as an aggregate across all of them."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_MultiLocation_Monitoring.html
  - id: multilocation-launch
    text: "CloudWatch Synthetics multilocation canaries, which run the same canary in several Regions from one point of management, launched in June 2026."
    source: https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-cloudwatch-synthetics-multilocation/
  - id: multi-alarm
    text: AWS describes alarming only on problems seen from several locations as a way to reduce false positives from isolated network glitches.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_MultiLocation.html
  - id: r53-alarm
    text: A Route 53 health check can follow the data stream of a CloudWatch alarm in the same account; it does not wait for the alarm to enter ALARM.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-types.html
  - id: r53-limits
    text: Route 53 alarm health checks do not support high-resolution metrics, extended statistics, M out of N alarms or multi-metric math.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-types.html
  - id: r53-failover
    text: With active-passive failover, Route 53 returns healthy primary records and switches to healthy secondary records when all primary resources are unhealthy.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-types.html
  - id: secrets
    text: Canary code passed as a zip file can be seen in CloudTrail logs, so AWS advises keeping secrets out of the source and using AWS Secrets Manager.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html
  - id: artifact-kms
    text: Canary artifacts in S3 are encrypted by default with an AWS managed key; SSE-S3 or a customer managed KMS key can be chosen.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html
  - id: tracing
    text: "Canary X-Ray active tracing works with Node.js Puppeteer and Java runtimes and shows the canary on the trace map, and in Application Signals once that is enabled for the application."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html
  - id: rum-custom
    text: "The CloudWatch RUM web client, version 1.12.0 or later, can send custom events, which are ingested only if the app monitor has custom events enabled."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-RUM-custom-events.html
cards:
  - id: cloudwatch-229
    q: A CloudWatch Synthetics canary runs in private subnets with no NAT gateway and cannot publish results. What must the VPC add?
    a: |-
      A `monitoring` interface endpoint and an S3 gateway endpoint, with VPC DNS options on.
      The canary must reach CloudWatch for metrics and S3 for artifacts.
    facts: [vpc]
  - id: cloudwatch-230
    q: A team wants one CloudWatch canary definition to check a site from several AWS Regions and to avoid paging on a single network glitch. What fits?
    a: |-
      A multilocation canary, with the alarm set to require problems from several locations.
      It replicates from a primary Region and reports each location.
    facts: [multilocation, multilocation-launch, multi-alarm]
  - id: cloudwatch-231
    q: A payment provider outside AWS can fail. A CloudWatch canary calls its API. How can DNS move traffic to a second provider automatically?
    a: |-
      Alarm on the canary metric, create a Route 53 health check on that alarm, and use it for DNS failover.
      With active-passive records, Route 53 returns the secondary when the primary is unhealthy.
    facts: [r53-alarm, r53-failover]
  - id: cloudwatch-232
    q: A Route 53 health check must follow a CloudWatch alarm that combines two metrics with metric math. Will this work?
    a: |-
      No. Route 53 does not support alarms that query several metrics with math.
      Base the health check on an alarm over one standard-resolution metric.
    trap: true
    facts: [r53-limits]
  - id: cloudwatch-233
    q: A Route 53 health check follows a CloudWatch alarm. Does it turn unhealthy only after the alarm shows ALARM?
    a: |-
      No. It reads the alarm's metric data stream with the alarm's criteria and does not wait for the state change.
    trap: true
    facts: [r53-alarm]
  - id: cloudwatch-234
    q: A CloudWatch canary still uses a deprecated runtime version. Does monitoring stop?
    a: |-
      No. It keeps running, but new canaries cannot use that runtime.
      Move it to a supported runtime to stay current.
    trap: true
    facts: [deprecated]
  - id: cloudwatch-235
    q: A CloudWatch canary script needs an API key. Where should the key go?
    a: |-
      In AWS Secrets Manager, read at run time.
      Code passed as a zip file is visible in CloudTrail logs.
    facts: [secrets]
  - id: cloudwatch-236
    q: A canary must check DNS resolution, certificate validity, a TCP port and an HTTP endpoint without writing a script. Which CloudWatch Synthetics blueprint fits?
    a: |-
      Multi checks.
      A JSON configuration holds up to 10 HTTP, DNS, SSL and TCP checks.
    facts: [multi-checks]
  - id: cloudwatch-237
    q: A team wants a Python CloudWatch canary to appear on the X-Ray trace map by enabling active tracing. Will that work?
    a: |-
      No. Canary tracing supports Node.js Puppeteer and Java runtimes.
      Choose one of those to see the canary's traces.
    trap: true
    facts: [tracing]
---
A canary tests a path on a schedule even when nobody is using it. CloudWatch RUM shows what real users experience. Use both: the canary says a path is broken, RUM says who is affected.

### How it works

1. Choose a canary blueprint or script, on a supported runtime.
2. Run it from the places that matter: in the VPC for private endpoints, in several Regions for global users.
3. Keep secrets outside the code and protect the artifacts with the encryption you need.
4. Alarm on success or duration; for an external dependency, let a Route 53 health check follow the alarm and drive failover.
5. Turn on active tracing to join canary runs and RUM sessions to backend traces.

For RUM, session sampling limits how much is collected, and custom events record business actions.

### Exam cues

- If the question says fail over when a third-party API is down, think canary, alarm, Route 53 health check, failover record, because the health check can follow the alarm that watches the canary.
- If the question says one region sees failures, think multilocation canaries, because they report each location.
- If the question says private endpoint, think VPC canary with a route to CloudWatch and S3, because the canary must send its results out of the VPC.

### Remember

- Multi checks: up to 10 checks.
- Route 53 alarm health checks: same account, one standard-resolution metric, no M out of N.
- Canary tracing: Puppeteer or Java runtimes.

> **Trap:** A Route 53 alarm health check watches the alarm's data, not its state.
