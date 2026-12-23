---
title: "Device data in, and targets Firehose cannot reach"
level: professional
order: 50
facts:
  - id: iot-action
    text: "An AWS IoT rule can have an action that sends messages to a Firehose stream. It needs an IAM role that AWS IoT can assume, and it can add a separator between records."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/kinesis-firehose-rule-action.html
  - id: iot-batch
    text: "The AWS IoT rule action for Firehose has a batch mode that sends a JSON array of up to 500 records with PutRecordBatch."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/kinesis-firehose-rule-action.html
  - id: basic-ingest
    text: "AWS IoT Core Basic Ingest sends device messages straight to a rule without the publish/subscribe message broker, so there is no messaging cost."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/iot-basic-ingest.html
  - id: basic-ingest-topic
    text: "Basic Ingest messages use topics that start with $aws/rules/ and the rule name. Devices and rules cannot subscribe to those topics, so data that several subscribers need still goes through the message broker."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/iot-basic-ingest.html
  - id: no-dynamodb
    text: "The Firehose destination settings list stores such as S3, Redshift, OpenSearch, Apache Iceberg tables, Splunk and HTTP endpoints. DynamoDB is not among them."
    source: https://docs.aws.amazon.com/firehose/latest/dev/create-destination.html
  - id: lambda-kinesis
    text: "A Lambda function can process records from a Kinesis data stream in batches, so its code can write to a store that Firehose does not support."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html
  - id: iot-dynamodb
    text: "The DynamoDBv2 action of an AWS IoT rule writes a message to a DynamoDB table, with each payload attribute in its own column."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/dynamodb-v2-rule-action.html
  - id: scaling
    text: "Firehose provisions and scales compute, memory and network resources on its own, without ongoing administration by you."
    source: https://aws.amazon.com/firehose/
cards:
  - id: firehose-027
    q: "Devices send telemetry through AWS IoT Core, and the only consumer is a rule that stores it in Amazon S3 through Amazon Data Firehose. How can the messaging cost be removed?"
    a: "Use **Basic Ingest**: publish to `$aws/rules/<rule name>`.\nThe message goes straight to the rule and skips the message broker."
    facts: [basic-ingest, basic-ingest-topic, iot-action]
  - id: firehose-028
    q: "Several devices must subscribe to the same AWS IoT Core messages that a rule sends to Amazon Data Firehose. Does Basic Ingest fit?"
    a: "No. Nobody can subscribe to Basic Ingest topics. Publish through the message broker on a normal topic."
    trap: true
    facts: [basic-ingest-topic]
  - id: firehose-029
    q: "AWS IoT Core messages must land in Amazon S3 as buffered files, with no servers or code to run. Which path fits?"
    a: "An AWS IoT rule with a **Firehose action**, and S3 as the Firehose destination. Firehose scales on its own."
    facts: [iot-action, no-dynamodb, scaling]
  - id: firehose-030
    q: "A streaming design sends records to Amazon Data Firehose and expects them in a DynamoDB table. What is wrong?"
    a: "DynamoDB is not a Firehose destination.\nPut the records in Kinesis Data Streams and let a **Lambda** consumer write to the table."
    trap: true
    facts: [no-dynamodb, lambda-kinesis]
  - id: firehose-031
    q: "Device messages in AWS IoT Core must be written to a DynamoDB table item by item. Is a stream needed in between?"
    a: "No. A rule with the **DynamoDBv2 action** writes each message to the table."
    facts: [iot-dynamodb]
  - id: firehose-032
    q: "Each device message in AWS IoT Core holds an array of readings for Amazon Data Firehose. How can a rule send them as separate records in one call?"
    a: "Turn on **batch mode** in the Firehose rule action. It sends up to 500 records of the array with PutRecordBatch."
    facts: [iot-batch]
---

Firehose loads streams into a fixed list of destinations. Device data can enter it through an AWS IoT rule, and a store outside the list needs a consumer of its own.

### How it works

1. A device publishes a message to AWS IoT Core. With Basic Ingest it goes straight to a rule; otherwise the message broker passes it to all subscribers.
2. The rule's Firehose action puts the message in the stream, one by one or in batches.
3. Firehose buffers the records and delivers them to a supported destination.
4. For DynamoDB, use the rule's own DynamoDB action, or a Lambda consumer on a Kinesis data stream.

| Target of the stream | Way in |
|---|---|
| S3, Redshift, OpenSearch, Iceberg tables, Splunk, HTTP endpoint | Firehose |
| DynamoDB from any stream | Kinesis Data Streams with a Lambda consumer |
| DynamoDB from devices | AWS IoT rule with the DynamoDBv2 action |

### Exam cues

- If the question says lower IoT messaging cost with a rule as the only consumer, think Basic Ingest, because it removes the broker from the path.
- If the question says devices to S3 with no code, think an AWS IoT rule with a Firehose action, because both are managed.
- If the question says stream into DynamoDB, rule out Firehose, because it has no DynamoDB destination.

### Remember

- Basic Ingest topics start with `$aws/rules/` and the rule name.
- The batch mode of the Firehose rule action takes up to 500 records.

> **Trap:** Basic Ingest is not a cheaper message broker. Nobody can subscribe to its topics.
