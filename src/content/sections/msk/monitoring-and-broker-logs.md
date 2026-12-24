---
title: "Monitoring levels and broker logs"
level: associate
order: 35
facts:
  - id: levels
    text: "An MSK Provisioned cluster sends metrics to CloudWatch every minute at one of four levels: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER or PER_TOPIC_PER_PARTITION."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/metrics-details.html
  - id: levels-price
    text: "DEFAULT level metrics are free; the metrics that the higher levels add follow CloudWatch pricing."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/metrics-details.html
  - id: partition-level
    text: "Consumer lag for a single partition needs the PER_TOPIC_PER_PARTITION level."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/metrics-details.html
  - id: prometheus
    text: "Open monitoring exposes the metrics of a Provisioned cluster to Prometheus and compatible tools; it is free, but data transfer between Availability Zones is charged."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/open-monitoring.html
  - id: broker-logs
    text: "MSK can deliver broker logs at INFO level to CloudWatch Logs, Amazon S3 or Amazon Data Firehose, and through Firehose to OpenSearch Service."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-logging.html
  - id: log-destination
    text: "You create the log destination first, because MSK does not create it for you."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-logging.html
  - id: authorizer-logs
    text: "Authorizer logs record the authorization decisions of the cluster and can go to the same three kinds of destination."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-logging.html
  - id: api-calls
    text: "CloudTrail records MSK API calls."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-logging.html
cards:
  - id: msk-086
    q: "An operator needs the consumer lag of each single partition of an Amazon MSK topic in CloudWatch. Which monitoring level is needed?"
    a: "**`PER_TOPIC_PER_PARTITION`**.\nLower levels do not show single partitions. Only the `DEFAULT` metrics are free."
    facts: [levels, partition-level, levels-price]
  - id: msk-087
    q: "Which destinations can receive the broker logs of an Amazon MSK cluster?"
    a: "**CloudWatch Logs, Amazon S3 and Amazon Data Firehose**.\nKinesis Data Streams is not a direct destination."
    trap: true
    facts: [broker-logs]
  - id: msk-088
    q: "A client is refused by an Amazon MSK cluster, and the team wants a record of each access decision. Which logs does it turn on?"
    a: "**Authorizer logs**.\nBroker logs help with Kafka errors, and CloudTrail records calls to the MSK API."
    facts: [authorizer-logs, broker-logs, api-calls]
  - id: msk-089
    q: "A team already uses Prometheus and wants the metrics of an Amazon MSK Provisioned cluster there. What does it turn on?"
    a: "**Open monitoring**.\nPrometheus-compatible tools read the metrics from the cluster. Only data transfer between Availability Zones costs extra."
    facts: [prometheus]
  - id: msk-090
    q: "Amazon MSK broker logs must be searchable in Amazon OpenSearch Service. Which path fits?"
    a: "Deliver the broker logs to an **Amazon Data Firehose** stream whose destination is the OpenSearch Service domain."
    facts: [broker-logs, log-destination]
---
Amazon MSK reports on a cluster in several ways. Metrics show load and lag, broker logs show Kafka errors, authorizer logs show who was allowed in, and CloudTrail shows who changed the cluster.

### How it works

1. Choose a monitoring level. Each higher level adds detail: by broker, by topic and by partition.
2. Turn on open monitoring if Prometheus should read the metrics as well.
3. Create a log group, an S3 bucket or a Firehose stream, and then turn on log delivery to it.
4. Use CloudTrail for API calls such as a change to the cluster.

| Question to answer | Source |
|---|---|
| Is a broker or topic overloaded? | CloudWatch metrics at the right level |
| Why does a Kafka client fail? | Broker logs |
| Was a client allowed or denied? | Authorizer logs |
| Who changed the cluster? | CloudTrail |

### Exam cues

- If the question says lag for each partition, think the `PER_TOPIC_PER_PARTITION` level, because lower levels report lag for a whole topic.
- If the question says keep broker logs for later analysis, think delivery to S3, because MSK writes the logs to a bucket you own.
- If the question says Prometheus, think open monitoring, because it exposes the cluster metrics in that format.

### Remember

- Free: the `DEFAULT` level.
- Log destinations: CloudWatch Logs, S3, Firehose.
- MSK does not create the destination for you.

> **Trap:** CloudTrail does not show Kafka broker errors. It records calls to the MSK API.
