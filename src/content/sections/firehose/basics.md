---
title: "Firehose basics"
level: foundational
order: 5
facts:
  - id: delivery
    text: "Amazon Data Firehose is a fully managed service that delivers real-time streaming data to destinations such as Amazon S3, Amazon Redshift and Amazon OpenSearch Service."
    source: https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html#what-is-this-service
  - id: scales
    text: "Firehose scales by itself to match the data throughput, so there is no capacity to provision."
    source: https://aws.amazon.com/firehose/faqs/
  - id: own-consumers
    text: "Applications built with the Kinesis Client Library or an AWS SDK read from Kinesis Data Streams, and Firehose is itself one of the consumers of a data stream."
    source: https://docs.aws.amazon.com/streams/latest/dev/building-consumers.html
cards:
  - id: firehose-022
    q: "Streaming logs must be loaded into Amazon S3 continuously without writing consumer code. Which service fits?"
    a: "Amazon Data Firehose."
    facts: [delivery]
  - id: firehose-033
    q: "A custom application must read each streaming record itself. Should it read from Amazon Data Firehose or from Amazon Kinesis Data Streams?"
    a: "**Kinesis Data Streams**.\nYour own consumers read a data stream. Firehose only delivers records to its configured destination."
    trap: true
    facts: [own-consumers, delivery]
---
Amazon Data Firehose loads streaming data into storage and analytics services for you.

### How it works

1. Create a Firehose stream with a destination.
2. Send data to it.
3. Firehose delivers the data to the destination.

### Exam cues

- If the question says deliver streaming data to S3 or Redshift with no code, think Firehose.
- If the question says your own application must read the stream, think Kinesis Data Streams, because Firehose only delivers to its destinations.
- If the question says streaming delivery with no capacity to plan, think Firehose, because it scales with the data.

### Remember

- Fully managed delivery to destinations.
- No shards or capacity to set.

> **Trap:** Firehose delivers data; Kinesis Data Streams is for custom real-time consumers.
