---
title: Bridging brokers to AWS services and migrating them
level: professional
order: 20
facts:
  - id: mq-network
    text: "An ActiveMQ network of brokers links brokers with network connectors; duplex connections forward messages both ways and help partial migration from on premises."
    source: https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/network-of-brokers.html
  - id: mq-failover
    text: "Clients of a network of brokers can use the ActiveMQ failover transport to switch to another broker if a connection fails."
    source: https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/network-of-brokers.html
  - id: mq-phased
    text: "A phased migration bridges the old broker to Amazon MQ, moves producers and consumers in steps and decommissions the old broker after all have moved."
    source: https://aws.amazon.com/blogs/compute/migrating-from-ibm-mq-to-amazon-mq-using-a-phased-approach/
  - id: mq-shovel
    text: "Amazon MQ for RabbitMQ supports only dynamic shovels to move messages between brokers, and a shovel cannot have a private broker as destination."
    source: https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/rabbitmq-basic-elements-plugins.html
  - id: mq-federation
    text: "The RabbitMQ federation plugin links queues and exchanges on separate brokers to replicate the flow of messages."
    source: https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/rabbitmq-basic-elements-plugins.html
  - id: mq-definitions
    text: "Queue and exchange definitions exported as JSON from a self-managed RabbitMQ cluster can be imported into Amazon MQ."
    source: https://aws.amazon.com/blogs/compute/migrating-message-driven-applications-to-amazon-mq-for-rabbitmq/
  - id: mq-crdr
    text: "Cross-Region data replication for ActiveMQ copies messages asynchronously to a replica broker, which a switchover or failover request promotes to primary."
    source: https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/crdr-for-active-mq.html
  - id: mq-pipes
    text: "EventBridge Pipes can read an Amazon MQ broker, filter and enrich the records, and keeps their order when sending to the destination."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-mq.html
  - id: mq-pipes-targets
    text: "Pipe targets include SQS queues, Step Functions state machines, Lambda functions and an event bus in the same account and Region, but not a Custom Event Bus."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-event-target.html
  - id: mq-pipes-limits
    text: "A pipe reads only queue destinations of an Amazon MQ broker (virtual topics work), cannot read a broker in another account, and needs VPC access for a private broker."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-mq.html
  - id: mq-lambda-once
    text: "Lambda event source mappings for Amazon MQ process each event at least once, so duplicates can occur."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-mq.html
  - id: mq-lambda-rabbit
    text: "For RabbitMQ, a Lambda event source mapping is limited to 1 concurrent execution environment by default."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-mq.html
  - id: mq-ibm-bridge
    text: AWS describes moving off IBM MQ to Amazon MQ with a JMS bridge, for example Apache Camel on AWS Fargate, that forwards messages between the brokers while applications move.
    source: https://aws.amazon.com/blogs/compute/migrating-from-ibm-mq-to-amazon-mq-using-a-phased-approach/
cards:
  - id: amazon-mq-008
    q: "An on-premises ActiveMQ broker must keep serving some applications while others move to Amazon MQ, with messages flowing both ways. What connects them?"
    a: "A **network of brokers** with duplex network connectors."
    facts: [mq-network]
  - id: amazon-mq-009
    q: "A team fears moving every application off its old broker at once. How should an Amazon MQ migration be ordered?"
    a: "Bridge the old broker to Amazon MQ, move producers and consumers in phases, then decommission the old one."
    facts: [mq-phased]
  - id: amazon-mq-010
    q: "A self-managed RabbitMQ cluster has many queues and exchanges to recreate on Amazon MQ. What avoids creating them by hand?"
    a: "Export the definitions as JSON and import them into the Amazon MQ broker."
    facts: [mq-definitions]
  - id: amazon-mq-011
    q: "A team plans to move messages from an on-premises RabbitMQ broker with a shovel configured on Amazon MQ toward a private destination broker. Does that work?"
    a: "**No.** A shovel cannot target a private broker, and only dynamic shovels are supported."
    trap: true
    facts: [mq-shovel]
  - id: amazon-mq-012
    q: "An Amazon MQ for ActiveMQ workload needs a copy of its messages in another Region for disaster recovery. What fits, and is it synchronous?"
    a: "**Cross-Region data replication**, which is asynchronous. A switchover or failover request promotes the replica."
    facts: [mq-crdr]
  - id: amazon-mq-013
    q: "Messages in an Amazon MQ queue must be filtered and start a Step Functions workflow without custom polling code. What fits?"
    a: "**EventBridge Pipes** with the broker as source and the state machine as target."
    facts: [mq-pipes, mq-pipes-targets]
  - id: amazon-mq-014
    q: "An EventBridge Pipe should consume a plain ActiveMQ topic on Amazon MQ. Is this supported?"
    a: "**No.** Pipes read queue destinations only. A virtual topic can be used."
    trap: true
    facts: [mq-pipes-limits]
  - id: amazon-mq-015
    q: "A Lambda function consuming a RabbitMQ broker on Amazon MQ does not scale beyond one execution environment. Why?"
    a: "The default limit is **1** concurrent environment per RabbitMQ event source mapping."
    facts: [mq-lambda-rabbit]
  - id: amazon-mq-016
    q: "A Lambda function reads an Amazon MQ queue and writes payments. Can it assume each message arrives once?"
    a: "**No.** The mapping processes each event at least once, so the function must be idempotent."
    trap: true
    facts: [mq-lambda-once]
  - id: amazon-mq-020
    q: Applications use IBM MQ through JMS, and the company wants a managed broker on AWS with little code change. Should it move them to Amazon SQS?
    a: "No. Amazon MQ is the closer match, because the applications can keep using JMS.\nA JMS bridge forwards messages between the two brokers while producers and consumers move in phases."
    trap: true
    facts: [mq-ibm-bridge, mq-phased]
---
Moving off your own broker takes two jobs: keep old and new brokers exchanging messages during the move, and connect queues to AWS services without rewriting clients.

### How it works

1. Create the Amazon MQ broker.
2. Bridge old and new: a network of brokers for ActiveMQ, shovel or federation for RabbitMQ.
3. Move producers and consumers in phases.
4. Drain and retire the old broker.
5. Where only a queue must reach AWS services, poll it with Pipes or a Lambda event source mapping.

| Need | Choose |
|---|---|
| ActiveMQ hybrid or gradual move | Network of brokers |
| RabbitMQ message movement | Shovel or federation |
| IBM MQ to Amazon MQ in phases | JMS bridge, such as Apache Camel on Fargate |
| Copy queue and exchange layout | Definitions export and import |
| Filter, enrich, many targets | EventBridge Pipes |
| Run code per batch | Lambda event source mapping |
| Regional recovery for ActiveMQ | Cross-Region data replication |

### Exam cues

- If the question says applications move one at a time, think bridge the brokers, because messages flow between old and new while producers and consumers move in steps.
- If the question says IBM MQ with JMS clients, think Amazon MQ with a JMS bridge, because the applications can keep JMS while they move in phases.
- If the question says send broker messages to AWS services without code, think Pipes, because a pipe reads the broker and delivers to targets such as SQS or Lambda.
- If the question says standby Region for ActiveMQ, think cross-Region data replication, because the replica broker can be promoted to primary.
- If the question says topic consumed by a pipe, think virtual topic, because a pipe reads only queue destinations.

### Remember

- Network connectors can be duplex.
- Pipes read queues, in order, same account.
- Lambda on RabbitMQ: 1 concurrent environment by default.
- Replication across Regions is asynchronous.

> **Trap:** A pipe or an event source mapping polls the broker. It does not remove the need to handle duplicate messages in the consumer.
