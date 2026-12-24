---
title: "Encryption, private access and record size"
level: associate
order: 30
facts:
  - id: record-size
    text: "A record sent to Firehose can be at most 1,000 KiB before base64 encoding."
    source: https://docs.aws.amazon.com/firehose/latest/dev/limits.html
  - id: batch-size
    text: "One PutRecordBatch call takes up to 500 records or 4 MiB, whichever is smaller, and this quota cannot be changed."
    source: https://docs.aws.amazon.com/firehose/latest/dev/limits.html
  - id: msk-size
    text: "With Amazon MSK as the source, a record can be up to 10 MB, or 6 MB when a Lambda transformation is on."
    source: https://docs.aws.amazon.com/firehose/latest/dev/limits.html
  - id: in-transit
    text: "Firehose encrypts all data in transit with TLS."
    source: https://docs.aws.amazon.com/firehose/latest/dev/encryption.html
  - id: sse-direct
    text: "For Direct PUT and sources such as AWS IoT or CloudWatch Logs, you turn on server-side encryption on the Firehose stream itself."
    source: https://docs.aws.amazon.com/firehose/latest/dev/encryption.html
  - id: sse-kinesis
    text: "With a Kinesis data stream as the source, encryption at rest is set on the data stream; Firehose buffers the data in memory and does not store it unencrypted at rest."
    source: https://docs.aws.amazon.com/firehose/latest/dev/encryption.html
  - id: sse-cmk
    text: "With a customer managed key, both the IAM policy of the caller and the key policy must allow kms:GenerateDataKey and kms:Decrypt; Firehose supports only symmetric keys."
    source: https://docs.aws.amazon.com/firehose/latest/dev/encryption.html
  - id: sse-key-lost
    text: "If Firehose cannot use the key, it waits up to 24 hours for a fix and then discards the records it could not decrypt."
    source: https://docs.aws.amazon.com/firehose/latest/dev/encryption.html
  - id: private-link
    text: "An interface VPC endpoint lets producers in a VPC reach Firehose with no internet gateway or NAT gateway, and an endpoint policy can limit the access."
    source: https://docs.aws.amazon.com/firehose/latest/dev/vpc.html
cards:
  - id: firehose-035
    q: "A producer calls `PutRecord` on Amazon Data Firehose with a 3 MiB record and plans to shrink it with a Lambda transformation. Does it work?"
    a: "No. A record can be at most **1,000 KiB** when it is sent.\nThe transformation runs after that. Split the record, or store the payload in S3 and send a reference."
    trap: true
    facts: [record-size]
  - id: firehose-036
    q: "Applications send records with Direct PUT to Amazon Data Firehose, and the data must be encrypted at rest with your own key. Where do you set it?"
    a: "On the **Firehose stream**: turn on server-side encryption with a customer managed KMS key.\nThe caller and the key policy need `kms:GenerateDataKey` and `kms:Decrypt`."
    facts: [sse-direct, sse-cmk]
  - id: firehose-037
    q: "Amazon Data Firehose reads from a Kinesis data stream, and the data must be encrypted at rest on the way. Which resource needs the setting?"
    a: "The **Kinesis data stream**.\nKinesis decrypts the records for Firehose, which buffers them in memory and does not store them unencrypted at rest."
    trap: true
    facts: [sse-kinesis]
  - id: firehose-038
    q: "Producers in private subnets must send records to Amazon Data Firehose with no NAT gateway. What do you create?"
    a: "An **interface VPC endpoint** for Firehose.\nAn endpoint policy can limit which actions and streams it allows."
    facts: [private-link]
  - id: firehose-039
    q: "The KMS key of an encrypted Amazon Data Firehose stream is disabled by mistake. How long is there to fix it before records are lost?"
    a: "Up to **24 hours**.\nAfter that, Firehose skips and discards the records it could not decrypt."
    facts: [sse-key-lost]
  - id: firehose-040
    q: "How many records can one `PutRecordBatch` call send to Amazon Data Firehose?"
    a: "Up to **500 records or 4 MiB**, whichever comes first.\nEach record still has its own limit of 1,000 KiB."
    facts: [batch-size, record-size]
---
Three design questions come up before a producer sends its first record to Firehose: how large a record can be, where encryption at rest is set, and how the producer reaches the service.

### How it works

1. The producer sends records of up to 1,000 KiB each, one by one or in a batch.
2. From a VPC, the calls can go through an interface VPC endpoint and stay off the internet.
3. TLS protects the records in transit.
4. The source decides who encrypts at rest. For Direct PUT it is the Firehose stream. For a Kinesis source it is the data stream.
5. Firehose then transforms and delivers the records.

| Source | Where to turn on encryption at rest |
|---|---|
| Direct PUT, AWS IoT, CloudWatch Logs | The Firehose stream |
| Kinesis Data Streams | The Kinesis data stream |

### Exam cues

- If the question says a record above 1,000 KiB with Direct PUT, think split it or send a reference, because the limit applies before any transformation.
- If the question says encrypt Direct PUT data with your own key, think server-side encryption on the Firehose stream, because no data stream sits in front of it.
- If the question says private subnets without NAT, think an interface VPC endpoint, because Firehose supports AWS PrivateLink.

### Remember

- One record: 1,000 KiB. One batch call: 500 records or 4 MiB.
- Amazon MSK source: records up to 10 MB, or 6 MB with Lambda.
- Only symmetric KMS keys.
- Key problems: 24 hours to fix them.

> **Trap:** Encryption on the destination bucket does not cover the time that records wait inside Firehose. Set encryption at the source side as well.
