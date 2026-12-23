---
title: "MSK Connect and delivery to AWS services"
level: associate
order: 40
facts:
  - id: directions
    text: "MSK Connect source connectors bring external data into Kafka topics (including Debezium database change logs); sink connectors send topic data to systems such as S3 and OpenSearch."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-connect.html
  - id: plugin
    text: "A custom plugin is connector code (JAR or ZIP) uploaded from S3; one plugin can serve many connectors and cannot be updated in place."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-connect-plugins.html
  - id: capacity
    text: "Connector capacity is the number of workers and MCUs per worker (1 vCPU and 4 GiB each), either provisioned or autoscaled on CPU between minimum and maximum workers."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-connect-capacity.html
  - id: role
    text: "A connector needs a service execution role that MSK Connect can assume, with kafka-cluster permissions for IAM clusters and access to targets such as an S3 bucket."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-connect-service-execution-role.html
  - id: firehose
    text: "Amazon Data Firehose reads an MSK topic and delivers data to S3 without connector applications; it can aggregate records and convert them to Parquet."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/integrations-kinesis-data-firehose.html
  - id: firehose-private
    text: "For Firehose to read through private brokers, the MSK cluster needs IAM access control, multi-VPC private connectivity for IAM and a cluster policy that admits Firehose."
    source: https://docs.aws.amazon.com/firehose/latest/dev/writing-with-msk.html
  - id: firehose-iceberg
    text: "Firehose does not support an MSK Serverless source when the destination is Apache Iceberg Tables."
    source: https://docs.aws.amazon.com/firehose/latest/dev/apache-iceberg-considerations.html
  - id: lambda-group
    text: "A Lambda MSK event source mapping joins a consumer group whose ID you can set; if that group already exists, Lambda resumes from its committed offsets and ignores StartingPosition."
    source: https://docs.aws.amazon.com/lambda/latest/dg/kafka-consumer-group-id.html
  - id: lambda-batch
    text: "For Kafka sources, Lambda invokes on a full batch, the batching window (500 ms by default, up to 300 seconds) or a 6 MB payload."
    source: https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventsourcemapping.html
  - id: lambda-network
    text: "For a private MSK cluster with on-demand pollers, the VPC needs a NAT gateway or PrivateLink endpoints for Lambda, STS and, if used, Secrets Manager."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-msk-cluster-network.html
  - id: dms
    text: "AWS DMS can publish full-load and change-data-capture records to MSK as JSON, but its Kafka endpoints support neither MSK IAM access control nor MSK Serverless."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html
  - id: flink
    text: "Managed Service for Apache Flink applications can read an MSK topic, apply filtering, aggregation or enrichment, and write to a sink."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/how-it-works.html
cards:
  - id: msk-023
    q: "An Amazon MSK topic must feed an external search index through Kafka Connect. Which connector direction applies?"
    a: "A sink connector. It reads topic data and writes it to the external system."
    facts: ["directions"]
  - id: msk-024
    q: "A database change log must enter Amazon MSK using an existing Debezium connector. What managed runtime fits?"
    a: "MSK Connect. It can run Debezium connectors for database change logs."
    facts: ["directions"]
  - id: msk-025
    q: "Amazon MSK needs simple topic-to-S3 delivery with Parquet conversion and no connector application. Which service fits?"
    a: "Amazon Data Firehose. It reads the topic, converts records and writes to S3."
    facts: ["firehose"]
  - id: msk-027
    q: "A Lambda function must process batches from Amazon MSK. What resource connects the two?"
    a: "An event source mapping. It joins a consumer group and invokes the function with batches."
    facts: ["lambda-group", "lambda-batch"]
  - id: msk-028
    q: "A DMS task must publish database changes to Amazon MSK. Is an IAM-only Serverless target supported?"
    a: "No. DMS Kafka targets support neither MSK IAM access control nor MSK Serverless."
    facts: ["dms"]
    trap: true
  - id: msk-030
    q: "An Amazon MSK pipeline needs aggregation and enrichment in a streaming application. Which processing service fits?"
    a: "Amazon Managed Service for Apache Flink. An application can read an MSK source, process it and write a sink."
    facts: ["flink"]
  - id: msk-064
    q: "New code is ready for an MSK Connect custom plugin. Can the existing plugin be updated in place?"
    a: "No. Create a new plugin and update the connectors to use it."
    facts: ["plugin"]
    trap: true
  - id: msk-065
    q: "An MSK Connect workload varies and its size is hard to predict. Which capacity mode fits?"
    a: "Autoscaled. Set minimum and maximum workers, CPU thresholds and MCUs per worker."
    facts: ["capacity"]
  - id: msk-066
    q: "Firehose must read a private Amazon MSK cluster that only offers SASL/SCRAM. Is that enough?"
    a: "No. Private delivery needs IAM access control, multi-VPC private connectivity for IAM and a cluster policy for Firehose."
    facts: ["firehose-private"]
    trap: true
  - id: msk-067
    q: "A Lambda on-demand event source mapping reads a private Amazon MSK cluster but the VPC has no NAT gateway. What else gives the needed path?"
    a: "PrivateLink endpoints for Lambda and STS, plus Secrets Manager if the mapping uses it."
    facts: ["lambda-network"]
---
Amazon MSK integrations separate data movement from application processing. A source brings records into topics; a sink sends them out. Choose the runtime according to the work between those endpoints.

### How it works

1. Identify the direction of movement and whether an existing Kafka Connect connector fits.
2. Select the integration according to the required processing.

| Requirement | Integration | Reason |
| --- | --- | --- |
| Database change logs through Debezium | MSK Connect source | Runs existing Kafka Connect code |
| Kafka connector to an external data store | MSK Connect sink | Manages workers |
| Topic delivery to S3 with Parquet conversion | Amazon Data Firehose | Needs no connector application |
| Function logic on message batches | AWS Lambda | Event source mapping invokes the function |
| Stream aggregation or enrichment | Managed Service for Apache Flink | Application operators process the stream |
| Database full load and CDC | AWS DMS | Publishes database records to Kafka |

3. For MSK Connect, upload the plugin, size workers and MCUs, and give the service role access to the cluster and target.
4. For Lambda and Firehose, check the network path as well as permissions. A role alone does not establish it.

### Exam cues

- If the question says topic to S3 without a connector, think Firehose, because it provides direct managed delivery.
- If the question says reuse Debezium, think MSK Connect, because it runs the existing connector.
- If the question says DMS with an IAM-only Kafka target, think unsupported combination, because DMS Kafka endpoints do not support MSK IAM authentication.

### Remember

- One MCU is 1 vCPU and 4 GiB.
- Lambda batching window: 500 ms by default, up to 300 seconds; payload cap 6 MB.
- An existing Lambda consumer group resumes from committed offsets.
- Firehose cannot use MSK Serverless as a source for Iceberg Tables.

> **Trap:** S3 delivery does not require MSK Connect. Firehose can read an MSK topic and deliver directly to S3.
