---
title: "Stream access, encryption keys and private connectivity"
level: associate
order: 35
facts:
  - id: stream-policy
    text: "A resource-based policy on a data stream can grant access to principals in another account, such as the execution role of a Lambda function that reads the stream."
    source: https://docs.aws.amazon.com/streams/latest/dev/resource-based-policy-examples.html
  - id: consumer-policy
    text: "Sharing a registered enhanced fan-out consumer with another account needs a policy on the data stream and a policy on the consumer."
    source: https://docs.aws.amazon.com/streams/latest/dev/controlling-access.html#sharing-data-streams
  - id: shared-key
    text: "To share a stream that uses server-side encryption through a resource policy, the stream needs a customer managed KMS key, and the other account needs permission to use it. The AWS managed key does not work for sharing."
    source: https://docs.aws.amazon.com/streams/latest/dev/what-is-sse.html
  - id: sse-kms-only
    text: "Server-side encryption in Kinesis Data Streams uses keys in AWS KMS: the AWS managed key, a customer managed key, or a key whose material was imported into KMS."
    source: https://docs.aws.amazon.com/streams/latest/dev/what-is-sse.html
  - id: sse-scope
    text: "Server-side encryption encrypts records before they are written to the storage layer of the stream and decrypts them after retrieval, so producers and consumers manage no cryptography."
    source: https://docs.aws.amazon.com/streams/latest/dev/what-is-sse.html
  - id: vpc-endpoint
    text: "An interface VPC endpoint, powered by AWS PrivateLink, keeps traffic between a VPC and Kinesis Data Streams on the Amazon network, with no internet gateway, NAT device or VPN."
    source: https://docs.aws.amazon.com/streams/latest/dev/vpc.html
  - id: kcl-permissions
    text: "The role of a KCL application needs permission to read the stream, to create and use its DynamoDB metadata tables, and to call cloudwatch:PutMetricData."
    source: https://docs.aws.amazon.com/streams/latest/dev/kcl-iam-permissions.html
  - id: client-side
    text: "Besides server-side encryption, a producer can write encrypted data to a stream by encrypting records on the client side, and the consumer decrypts them."
    source: https://aws.amazon.com/kinesis/data-streams/faqs/
cards:
  - id: kinesis-data-streams-058
    q: "A Lambda function in account B must read a Kinesis data stream in account A. What does account A add?"
    a: "A resource-based policy on the stream that names the Lambda execution role as principal and allows the read actions."
    facts: [stream-policy]
  - id: kinesis-data-streams-059
    q: "An account shares its Kinesis data stream through a resource policy, but a consumer in another account cannot use a registered enhanced fan-out consumer. What is missing?"
    a: "A second resource policy, on the registered consumer. Shared enhanced fan-out needs a policy on both the stream and the consumer."
    trap: true
    facts: [consumer-policy]
  - id: kinesis-data-streams-060
    q: "A Kinesis data stream encrypted with the AWS managed key must be shared with another account. What has to change?"
    a: "Switch the stream to a customer managed KMS key and let the other account use that key. The AWS managed key does not work for sharing."
    trap: true
    facts: [shared-key]
  - id: kinesis-data-streams-061
    q: "Producers in private subnets without a NAT gateway must write to Kinesis Data Streams. Which network feature fits?"
    a: "An interface VPC endpoint for Kinesis Data Streams. Traffic stays on the Amazon network."
    facts: [vpc-endpoint]
  - id: kinesis-data-streams-062
    q: "A new KCL application may read the Kinesis data stream but fails at startup with an access error. Which other permissions does its role need?"
    a: "Access to create and use its DynamoDB metadata tables, and `cloudwatch:PutMetricData`.\nThe KCL keeps leases and checkpoints in DynamoDB."
    trap: true
    facts: [kcl-permissions]
  - id: kinesis-data-streams-073
    q: "Records in Amazon Kinesis Data Streams must stay encrypted from producer to consumer, with keys that are never stored in AWS. What fits?"
    a: "Client-side encryption: the producer encrypts each record and the consumer decrypts it.\nServer-side encryption works only with keys in AWS KMS, and imported key material is in KMS too."
    trap: true
    facts: [client-side, sse-kms-only]
---
Access to a stream has several layers: who may call it, which KMS key protects the data, and which network path the calls take. A consumer can fail at any one of them.

### How it works

1. Inside one account, IAM policies on roles are enough.
2. For another account, attach a resource-based policy to the stream. For enhanced fan-out, attach one to the registered consumer as well.
3. If the stream is encrypted and shared, use a customer managed KMS key and give the other account access to it.
4. For clients in private subnets, create an interface VPC endpoint.

| Failing consumer | Check |
|---|---|
| Lambda function in another account | Stream resource policy, then KMS key access |
| Enhanced fan-out in another account | Policy on the registered consumer too |
| KCL application in the same account | DynamoDB and CloudWatch permissions |
| Client in a private subnet | Interface VPC endpoint |

### Exam cues

- If the question says read a stream from another account with little setup, think a resource-based policy, because it can name the external role directly.
- If the question says share an encrypted stream, think a customer managed key, because the AWS managed key does not support sharing.
- If the question says reach the stream without internet access, think an interface VPC endpoint, because it needs no NAT device.
- If the question says KCL and access denied, think DynamoDB permissions, because the lease table lives there.

- If the question says the encryption keys must never be in AWS, think encryption in the producer, because server-side encryption uses keys in AWS KMS.

### Remember

- Enhanced fan-out across accounts: two policies, stream and consumer.
- Server-side encryption uses KMS keys only.

> **Trap:** Imported key material still sits in AWS KMS. If keys must stay outside AWS, server-side encryption does not fit; encrypt records in the producer.
