---
title: Topics, subscriptions, and fan-out
level: associate
order: 10
facts:
  - id: pubsub
    text: SNS asynchronously delivers messages from publishers to subscribers through topics.
    source: https://docs.aws.amazon.com/sns/latest/dg/welcome.html#welcome
  - id: destinations
    text: SNS Standard topic destinations include SQS, Lambda, HTTP(S), email, SMS, mobile push, and Data Firehose.
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-event-destinations.html#sns-event-destinations
  - id: push-poll
    text: SNS pushes notifications; SQS retains messages for applications to process later through polling.
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html#sns-sqs-as-subscriber
  - id: fanout
    text: A topic can deliver a published message to multiple subscribed SQS queues.
    source: https://docs.aws.amazon.com/sns/latest/dg/subscribe-sqs-queue-to-sns-topic.html#subscribe-sqs-queue-to-sns-topic
  - id: email-confirm
    text: Email subscriptions must be confirmed before receiving messages and are supported directly only on
      Standard topics.
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-email-notifications.html
  - id: http-confirm
    text: HTTP(S) endpoints must handle SNS POST requests and confirm the subscription before notifications arrive.
    source: https://docs.aws.amazon.com/sns/latest/dg/SendMessageToHttp.prepare.html#SendMessageToHttp.prepare
  - id: fifo-queues
    text: SNS FIFO topics deliver to SQS FIFO and Standard queues; strict consumer ordering requires a FIFO queue.
    source: https://docs.aws.amazon.com/sns/latest/dg/fifo-message-delivery.html#fifo-message-delivery
  - id: fifo-endpoints
    text: SNS FIFO topics cannot directly deliver to email, HTTP(S), SMS, or mobile push endpoints; Lambda
      integration uses a subscribed SQS queue.
    source: https://docs.aws.amazon.com/sns/latest/dg/fifo-message-delivery.html#fifo-message-delivery
  - id: fifo-group
    text: SNS FIFO publishers set MessageGroupId; ordering is maintained within each message group.
    source: https://docs.aws.amazon.com/sns/latest/dg/fifo-message-grouping.html#fifo-message-grouping
  - id: codedeploy
    text: CodeDeploy deployment-group triggers send deployment events, including failures, to an SNS topic.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/monitoring-sns-event-notifications.html
  - id: standard-delivery
    text: SNS Standard topics provide at-least-once delivery and best-effort ordering, so duplicates and
      out-of-order messages can occur.
    source: https://aws.amazon.com/sns/features/
  - id: endpoint-types
    text: SNS subscription endpoint types are HTTP/HTTPS, email, Amazon SQS, AWS Lambda, Amazon Data Firehose, platform application endpoints (mobile push) and SMS; an EC2 instance is not an endpoint type of its own.
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-create-subscribe-endpoint-to-topic.html
  - id: end-user-messaging
    text: "AWS End User Messaging SMS, the former SMS, MMS and voice features of Amazon Pinpoint, is an application-to-person messaging service for SMS, MMS, RCS and voice."
    source: https://docs.aws.amazon.com/sms-voice/latest/userguide/what-is-sms-mms.html#what-is-sms-mms
  - id: two-way-sms
    text: "With two-way SMS, AWS End User Messaging SMS receives incoming replies from customers, which can feed services such as Lambda or Amazon Lex."
    source: https://docs.aws.amazon.com/sms-voice/latest/userguide/two-way-sms.html#two-way-sms
  - id: max-message-size
    text: "SNS topics accept messages up to 256 KiB by default; the MaximumMessageSize topic attribute raises this to 1 MiB, and topics above 256 KiB support Firehose, SQS and Lambda subscriptions."
    source: https://docs.aws.amazon.com/sns/latest/dg/large-message-payloads.html
  - id: fifo-dedup
    text: "An SNS FIFO topic accepts but does not deliver a message whose deduplication ID was already published within the five-minute deduplication interval."
    source: https://docs.aws.amazon.com/sns/latest/dg/fifo-message-dedup.html
  - id: fifo-durability
    text: "SNS FIFO topics and SQS queues store messages redundantly across multiple Availability Zones."
    source: https://docs.aws.amazon.com/sns/latest/dg/fifo-message-durability.html
  - id: sse-scope
    text: "SNS server-side encryption encrypts message bodies with symmetric KMS keys only; topic metadata and message metadata such as subject, ID and attributes are not encrypted."
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#what-does-sse-encrypt
  - id: delivery-status
    text: "SNS delivery status logging sends delivery outcomes, endpoint responses and message dwell time to CloudWatch Logs for supported endpoints, including SQS, Lambda, Firehose and HTTPS."
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-topic-attributes.html
  - id: "sms-replies-sns"
    text: "AWS End User Messaging SMS can send incoming two-way SMS message bodies to an Amazon SNS topic for processing."
    source: "https://docs.aws.amazon.com/sms-voice/latest/userguide/two-way-sms.html#two-way-sms"
  - id: private-endpoint
    text: "An Amazon SNS interface VPC endpoint connects a VPC privately to SNS without requiring an internet gateway, NAT instance, or VPN connection; it does not support subscriptions targeting a private IP address."
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-internetwork-traffic-privacy.html
  - id: cross-account-topic-policy
    text: "An Amazon SNS topic access policy can authorize another AWS account to publish messages to that topic."
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-access-policy-use-cases.html#sns-grant-aws-account-access-to-topic
  - id: fifo-group-rate
    text: "One message group of an SNS FIFO topic delivers at most 300 messages per second, and different groups are delivered in parallel."
    source: https://docs.aws.amazon.com/sns/latest/dg/fifo-message-grouping.html
  - id: consumer-idempotency
    text: "An idempotent operation has the same effect when it receives an identical request many times, so clients can retry safely."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel04-bp04.html
  - id: ses-purpose
    text: "Amazon SES sends marketing and transactional email, such as offers and order confirmations, from your own addresses and domains."
    source: https://docs.aws.amazon.com/ses/latest/dg/Welcome.html
cards:
  - id: sns-003
    q: What do an Amazon SNS topic and subscription represent?
    a: A topic is the publication channel. A subscription connects a recipient endpoint to that channel for
      message delivery.
    facts:
      - pubsub
  - id: sns-004
    q: Two independent applications must each receive every SNS event and process it when ready. What design
      should the team use?
    a: Subscribe a separate SQS queue for each application to the SNS topic. SNS fans out messages and SQS retains
      them for each application to poll.
    facts:
      - fanout
      - push-poll
  - id: sns-005
    q: An SNS Standard topic must notify people and trigger applications. Which destination types can it use?
    a: SQS, Lambda, HTTP(S), email, SMS, mobile push, and Data Firehose.
    facts:
      - destinations
  - id: sns-006
    q: An SNS email subscription exists but receives no messages. What subscription step should be checked first?
    a: Confirmation. The recipient must confirm the email subscription before receiving notifications.
    facts:
      - email-confirm
  - id: sns-007
    q: Can an SNS FIFO topic directly notify an email address or HTTP endpoint?
    a: No. Those direct endpoints require Standard topics. For Lambda processing from FIFO topics, use a
      subscribed SQS queue as the function event source.
    facts:
      - fifo-endpoints
      - email-confirm
    trap: true
  - id: sns-008
    q: An SNS workflow needs consumer ordering for events belonging to each customer. Which topic, queue, and
      field fit?
    a: Use an SNS FIFO topic with an SQS FIFO queue and assign MessageGroupId by customer. Ordering is within each
      message group.
    facts:
      - fifo-queues
      - fifo-group
  - id: sns-009
    q: A team needs email when a CodeDeploy deployment fails, without adding a polling function. How can SNS be
      used?
    a: Configure a failure-event trigger on the CodeDeploy deployment group with an SNS topic, and confirm the
      email subscription.
    facts:
      - codedeploy
      - email-confirm
  - id: sns-026
    q: An SNS Standard subscriber receives a duplicate message and another message out of publication order. Is
      this outside the topic delivery contract?
    a: No. Standard topics provide at-least-once delivery and best-effort ordering. Subscriber applications must
      be able to process duplicates and out-of-order messages.
    facts:
      - standard-delivery
    trap: true
  - id: sns-027
    q: "A team wants an EC2 instance to subscribe directly to an SNS topic so it can react to alarm notifications. Is that possible?"
    a: "No. SNS delivers to SQS, Lambda, HTTP or HTTPS, email, SMS, mobile push and Data Firehose, not to an instance. Subscribe a Lambda function or an SQS queue the instance polls."
    facts:
      - destinations
  - id: sns-028
    q: Can an Amazon EC2 instance subscribe to an SNS topic directly?
    a: Not as an endpoint type. SNS delivers to HTTP/HTTPS, email, SQS, Lambda, Firehose, mobile push and SMS; an app on EC2 would expose an HTTP endpoint or read from an SQS queue.
    trap: true
    facts: [endpoint-types]
  - id: sns-029
    q: "An application publishes events that several independent workers must process at their own pace. How can Amazon SNS and Amazon SQS support this?"
    a: "Subscribe a separate SQS queue for each worker to an SNS topic. SNS fans out each message, and the queues retain messages for later polling."
    facts: [fanout, push-poll]
  - id: sns-031
    q: "A publisher must send 700 KiB messages through an SNS topic to SQS and Lambda subscribers. Is S3 offloading required?"
    a: "Not necessarily. Set the topic **MaximumMessageSize** attribute, up to **1 MiB**. The default is 256 KiB, and larger topics support Firehose, SQS and Lambda subscriptions."
    facts: [max-message-size]
  - id: sns-032
    q: "An Amazon SNS topic uses server-side encryption. Is a sensitive value placed in a message attribute protected?"
    a: "No. SSE encrypts the message body only; message attributes, subject and topic metadata stay unencrypted."
    trap: true
    facts: [sse-scope]
  - id: sns-033
    q: "A team must confirm whether Amazon SNS messages reached an SQS queue and a Lambda function. Which SNS feature helps?"
    a: "Delivery status logging to CloudWatch Logs. It records delivery outcomes, endpoint responses and message dwell time for supported endpoints."
    facts: [delivery-status]
  - id: sns-035
    q: "An application needs to send each event to several independent SQS queues. How can Amazon SNS support this design?"
    a: "Publish each event to an SNS topic with the SQS queues as subscribers. The topic can deliver the message to each queue."
    facts: [fanout]
  - id: sns-039
    q: "A response application in a private VPC must publish to Amazon SNS without internet connectivity. Which access path fits, and does it make private IP addresses valid topic subscribers?"
    a: "An SNS interface VPC endpoint. It provides private service connectivity, but it does not enable subscriptions to private IP addresses."
    trap: true
    facts: [private-endpoint]
  - id: sns-040
    q: "A security response application in one AWS account must publish notifications to an Amazon SNS topic owned by another account. What should the topic owner configure?"
    a: "A topic access policy granting the publishing account `sns:Publish` on that topic."
    facts: [cross-account-topic-policy]
  - id: sns-043
    q: "An Amazon SNS FIFO topic uses one message group for all messages and can't deliver faster than 300 per second. How can throughput grow and keep the needed order?"
    a: "Use many message group IDs, for example one for each customer.\nGroups are delivered in parallel, and order is kept inside each group."
    facts: [fifo-group-rate]
  - id: sns-044
    q: "A publisher retries a message to an Amazon SNS FIFO topic ten minutes after the first attempt. Does the deduplication ID prevent a duplicate?"
    a: "No. Deduplication covers five minutes.\nMake the consumer idempotent, for example by storing the IDs of processed messages."
    trap: true
    facts: [fifo-dedup, consumer-idempotency]
  - id: sns-045
    q: "When does Amazon SES fit better than an email subscription in Amazon SNS?"
    a: "For email to customers from your own domain, such as order confirmations.\nAn SNS email subscription suits alerts to people who confirmed it."
    facts: [ses-purpose, email-confirm]
diagrams:
  - id: sns-independent-queues
    title: One publication, separate subscriber queues
    width: 900
    height: 400
    nodes:
      - id: publisher
        label: Publisher
        icon: lambda
        x: 25
        y: 150
        w: 170
        h: 86
        tone: compute
        info: A publisher sends a message to the topic.
      - id: topic
        label: SNS topic
        icon: res-simple-notification-service-topic
        x: 335
        y: 150
        w: 170
        h: 86
        tone: integration
        info: SNS pushes a copy to each matching subscription.
      - id: queue-a
        label: Consumer A queue
        icon: res-simple-queue-service-queue
        x: 665
        y: 35
        w: 190
        h: 86
        tone: integration
        info: The queue retains messages for its application to poll later.
      - id: queue-b
        label: Consumer B queue
        icon: res-simple-queue-service-queue
        x: 665
        y: 275
        w: 190
        h: 86
        tone: integration
        info: A separate subscription delivers to a separate queue for the other application.
    edges:
      - from: publisher
        to: topic
        step: 1
        label: publish
      - from: topic
        to: queue-a
        step: 2
        label: copy A
      - from: topic
        to: queue-b
        step: 3
        label: copy B
    steps:
      - The publisher sends one message to SNS.
      - SNS pushes the message to the first subscribed queue.
      - SNS also pushes the message to the other subscribed queue; each application polls its own queue.
revised:
  - date: 2026-12-17
    note: SNS delivery status logs go to CloudWatch Logs and show delivery outcomes, endpoint responses and message dwell time.
    cards: [sns-033]
  - date: 2026-12-11
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [sns-035]
---
Amazon SNS is a publish/subscribe service: a publisher sends a message to a topic, and subscriptions connect that topic to recipient endpoints. Fan-out means delivering a publication to several independent subscribers.

### How it works

1. Choose a topic type and attach subscriptions for the recipients. Standard topics can deliver duplicates and messages out of publication order, so applications must handle both.

   | Destination on a Standard topic | Use |
   |---|---|
   | SQS | Retain messages for later processing |
   | Lambda | Run application logic |
   | HTTP or HTTPS | Send to a web endpoint |
   | Email | Notify people |
   | SMS | Notify a phone number by text |
   | Mobile push | Notify a mobile application |
   | Data Firehose | Send events to a delivery stream |

2. Confirm email and HTTP(S) subscriptions before expecting notifications. HTTP(S) endpoints must accept SNS POST requests, including subscription confirmation.
3. Authorize cross-account publishers with the topic access policy. A publisher in a private VPC can reach SNS through an interface VPC endpoint without an internet gateway, NAT instance, or VPN. Publish to the topic. SNS pushes to subscribers; SQS consumers poll, meaning they ask the queue for waiting messages. Separate queues let independent applications retain and process their own copies.
4. For ordered processing, combine an SNS FIFO topic with an SQS FIFO queue. FIFO means first in, first out. Set `MessageGroupId` to identify events whose order must be preserved. Ordering applies within a group.
5. For deployment notifications, configure a CodeDeploy deployment-group event trigger to send events, including failures, to an SNS topic. Enable delivery status logging for supported endpoints to record outcomes, endpoint responses and message dwell time in CloudWatch Logs.

### Exam cues

- If the question says process replies to a two-way SMS number, think an SNS topic, because AWS End User Messaging SMS can send incoming messages to it.
- If the question says every application needs an independent copy and can be temporarily offline, think SNS with one SQS queue per application, because each queue retains its delivered messages.
- If the question says deployment failure email without polling, think a native CodeDeploy trigger to SNS, because the deployment group can emit the event directly.
- If the question says an email subscription receives nothing, think confirmation, because SNS waits for the recipient to confirm.
- If the question says an EC2 instance should subscribe to an SNS topic, think Lambda, SQS or HTTPS subscribers instead, because an instance is not an SNS subscription type.

### Remember

- Topic policies can authorize cross-account publishers. Interface endpoints provide private access to SNS, but do not enable private-IP subscriptions.
- SNS pushes; SQS consumers poll.
- Standard topics: at-least-once delivery and best-effort ordering.
- SNS FIFO can deliver to Standard queues, but strict consumer ordering requires FIFO queues.
- FIFO topics do not directly support email, HTTP(S), SMS, or mobile push.
- FIFO topics store messages across multiple Availability Zones.
- SSE encrypts message bodies only, with symmetric KMS keys.
- Delivery status logs go to CloudWatch Logs for supported endpoints such as SQS, Lambda, Firehose and HTTPS.
- SNS FIFO: 300 messages per second in each group, five-minute deduplication.

> **Trap:** An SNS FIFO topic alone cannot preserve ordered processing through an SQS Standard queue. Choose a FIFO queue when consumer ordering matters.
