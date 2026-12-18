---
title: Log groups and retention
level: associate
order: 60
facts:
  - id: log-event
    text: A CloudWatch log event contains a timestamp and message describing an activity.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html#CloudWatchLogsConcepts
  - id: log-stream
    text: A log stream is a sequence of events from the same source.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html#Working-with-log-groups-and-streams
  - id: log-group
    text: A log group contains streams with shared retention, monitoring, and access controls.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html#Working-with-log-groups-and-streams
  - id: stream-limit
    text: A log group has no limit on its number of log streams.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html#Working-with-log-groups-and-streams
  - id: retention-default
    text: CloudWatch Logs stores data indefinitely by default unless retention is configured or an
      applicable account policy overrides it.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html#SttingLogRetention
  - id: account-retention
    text: An applicable account-level retention policy overrides a log group retention setting.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html#account-level-retention-policies
  - id: retention-modes
    text: Account-level retention supports RETROACTIVE for matching existing and future groups or
      NEW_ONLY for groups created after the policy.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html#account-level-retention-policies
  - id: retention-overlap
    text: When account-level retention policies overlap, the longest retention applies; NEVER_EXPIRE is
      treated as the longest.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html#account-level-retention-policies
  - id: deletion-protection
    text: "CloudWatch Logs deletion protection is off by default and prevents deletion of the log group until protection is disabled."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/protecting-log-groups-from-deletion.html#enabling-deletion-protection
  - id: log-classes
    text: "CloudWatch Logs Standard provides the full feature set; Essentials (formerly Infrequent Access, noted November 2026) lowers ingestion cost but excludes Live Tail and subscription filters. Storage and Logs Insights query prices are the same, and a log group's class is fixed at creation."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html#CloudWatch_Logs_Log_Classes
  - id: private-ingestion
    text: "An interface VPC endpoint powered by AWS PrivateLink lets resources in a VPC send logs to CloudWatch Logs over private IP addresses."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/cloudwatch-logs-and-interface-VPC.html
  - id: logs-regional-endpoints
    text: "CloudWatch Logs exposes HTTPS service endpoints for individual AWS Regions and also supports VPC endpoints."
    source: https://docs.aws.amazon.com/general/latest/gr/cwl_region.html#cwl_region
  - id: subscription-targets
    text: "CloudWatch Logs subscription filters forward matching incoming log events to Kinesis Data Streams, Amazon Data Firehose, or AWS Lambda for further processing."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Subscriptions.html#Subscriptions
cards:
  - id: cloudwatch-057
    q: What is the difference between a CloudWatch Logs log stream and a log group?
    a: A stream holds events from one source. A group shares retention, monitoring and access settings across its streams. A group has no limit on its number of streams.
    facts:
      - log-stream
      - log-group
      - stream-limit
  - id: cloudwatch-058
    q: A fleet writes application logs to separate CloudWatch streams but requires the same retention
      and access settings. How should operators organize the streams?
    a: Put the streams in one log group. Retention, monitoring, and access settings are shared at the
      group level.
    facts:
      - log-stream
      - log-group
  - id: cloudwatch-059
    q: A CloudWatch log group has long retention, but an applicable account-level policy specifies
      shorter retention. Which setting applies?
    a: The account-level retention policy overrides the group setting. If several account policies
      overlap, the longest applicable account policy wins.
    trap: true
    facts:
      - account-retention
      - retention-overlap
  - id: cloudwatch-061
    q: An organization wants an account-level CloudWatch retention policy to affect existing matching
      log groups. Which enforcement mode fits?
    a: RETROACTIVE. NEW_ONLY applies only to log groups created after the policy.
    facts:
      - retention-modes
  - id: cloudwatch-117
    q: "A team wants to cut ingestion cost for logs it only keeps for occasional cross-account analysis. Which log class fits, and can an existing log group switch to it?"
    a: "The Essentials log class (formerly Infrequent Access), which has a lower ingestion price and fewer features. A log group's class is fixed at creation, so it needs a new log group."
    facts: [log-classes]
  - id: cloudwatch-128
    q: "A CloudWatch Logs design needs Live Tail and subscription filters. Can it use the cheaper Essentials log class?"
    a: "Use Standard. Live Tail and subscription filters are unavailable in Essentials, formerly called Infrequent Access."
    facts: [log-classes]
  - id: cloudwatch-131
    q: "EC2 instances in private subnets with no internet access must send logs to Amazon CloudWatch Logs. What should the VPC add?"
    a: "An interface VPC endpoint for CloudWatch Logs (AWS PrivateLink)."
    facts: [private-ingestion]
  - id: cloudwatch-199
    q: "An application sends logs to Amazon CloudWatch Logs in a chosen AWS Region. Which endpoint does it use, and how can a VPC application keep that traffic off the internet?"
    a: "Use the CloudWatch Logs endpoint for that Region. For private connectivity from a VPC, use an interface VPC endpoint powered by AWS PrivateLink."
    facts: [logs-regional-endpoints, private-ingestion]
  - id: cloudwatch-202
    q: "An application must process matching Amazon CloudWatch Logs events as they arrive. Which feature forwards them, and which AWS services can receive them?"
    a: "A subscription filter. Send matching events to Kinesis Data Streams, Amazon Data Firehose, or AWS Lambda."
    facts: [subscription-targets]
revised:
  - date: 2026-12-18
    note: "Added subscription filters and their stream and function destinations for incoming application logs."
    cards: []
  - date: 2026-12-18
    note: "Added regional service endpoint selection alongside private log ingestion."
    cards: []
---
CloudWatch Logs stores timestamped events from applications and infrastructure. A log stream holds events from one source; a log group collects streams that need the same retention, monitoring, and access settings.

### How it works

1. Create a log group for streams with a shared storage and access policy. Each producer writes its events to a stream using the CloudWatch Logs HTTPS endpoint for that Region. VPC producers can use an interface VPC endpoint to send logs privately.
2. Choose how long to retain events. Without configured retention or an overriding account policy, storage does not expire.
3. For continuous processing of new events, attach a subscription filter to a Standard log group. Its pattern selects events for Kinesis Data Streams, Amazon Data Firehose, or AWS Lambda.
4. For a common account rule, apply an account-level retention policy. RETROACTIVE includes matching existing groups; NEW_ONLY applies to groups created after the policy.

### Exam cues

- If the question says many application instances need common retention, think streams in a shared group, because retention belongs to the group.
- If the question says existing groups must inherit a common account retention policy, think RETROACTIVE, because NEW_ONLY covers future groups.
- If the question says protect a log group from accidental deletion, think deletion protection, because deletion remains blocked until protection is disabled.
- If the question says cheaper ingestion for rarely queried logs, think the Essentials log class (formerly Infrequent Access), chosen when the log group is created. Choose Standard when Live Tail or subscription filters are required.

### Remember

- Default retention: indefinite. Streams per group: no limit.
- An applicable account-level policy overrides the group's own retention setting.
- Among overlapping account policies, the longest retention wins; NEVER_EXPIRE is longest.
- Deletion protection is off by default. It protects the log group; event retention remains a separate setting.
- Private subnets reach CloudWatch Logs through an interface VPC endpoint.

> **Trap:** A longer group retention value does not defeat a shorter applicable account policy. The account policy overrides the group value.
