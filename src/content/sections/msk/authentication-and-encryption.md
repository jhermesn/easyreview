---
title: "Authentication and encryption"
level: associate
order: 50
facts:
  - id: iam-auth
    text: "MSK IAM access control authenticates clients and authorizes their Kafka operations through IAM policies; Kafka ACLs do not control IAM identities."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/iam-access-control.html
  - id: scram
    text: "MSK supports username and password authentication with credentials stored in Secrets Manager; MSK periodically synchronizes associated secrets."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-password.html
  - id: mtls
    text: "MSK mutual TLS client authentication requires AWS Private CA, which can be in the cluster account or a different account."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-authentication.html
  - id: acl-auth
    text: "With TLS client authentication or SASL/SCRAM, Kafka ACLs allow or deny Kafka operations."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/kafka_apis_iam.html
  - id: acl-default
    text: "The default allow.everyone.if.no.acl.found value is true, allowing resource access when no matching ACL exists."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-default-configuration.html
  - id: revocation
    text: "MSK does not support certificate revocation lists; Kafka ACLs and security groups can restrict access when a client certificate is compromised."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-authentication.html
  - id: ports
    text: "For IPv4 access within AWS, MSK uses ports 9092 for plaintext, 9094 for TLS, 9096 for SCRAM and 9098 for IAM; public TLS, SCRAM and IAM ports are 9194, 9196 and 9198."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/port-info.html
  - id: encryption
    text: "MSK always encrypts stored data with KMS (an AWS managed key unless you specify one at creation); client traffic defaults to TLS only and broker-to-broker encryption is on by default and fixed at creation."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-encryption.html
  - id: scram-secret
    text: "A SCRAM secret must have a name starting with AmazonMSK_, use a customer managed symmetric KMS key rather than the default one, and be in the cluster's account and Region."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-password-limitations.html
  - id: iam-resources
    text: "IAM access control uses kafka-cluster actions such as Connect, ReadData and AlterGroup on cluster, topic, group and transactional ID ARNs."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/kafka-actions.html
  - id: iam-consume
    text: "An IAM client consuming data needs Connect, DescribeTopic, DescribeGroup, AlterGroup and ReadData."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/iam-access-control-use-cases.html
  - id: public-gates
    text: "Public access is enabled after MSK Provisioned cluster creation and requires public subnets, authenticated access, inter-broker encryption and no plaintext client traffic; SCRAM or mutual TLS also requires ACLs and allow.everyone.if.no.acl.found=false."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/public-access.html
cards:
  - id: msk-031
    q: "An IAM-authenticated Amazon MSK client should lose topic access. Should its Kafka ACL be changed?"
    a: "Change its IAM policy. Kafka ACLs do not authorize IAM identities."
    facts: ["iam-auth"]
    trap: true
  - id: msk-032
    q: "An Amazon MSK application uses usernames and passwords. Which AWS service stores the associated credentials?"
    a: "AWS Secrets Manager. MSK periodically synchronizes associated credential secrets."
    facts: ["scram"]
  - id: msk-033
    q: "An Amazon MSK client must authenticate with a certificate. What certificate authority is required?"
    a: "AWS Private CA. It may be in the cluster account or another account."
    facts: ["mtls"]
  - id: msk-034
    q: "An Amazon MSK SCRAM-authenticated client reaches a topic without a matching ACL. Does the default setting deny access?"
    a: "No. allow.everyone.if.no.acl.found defaults to true. Set it to false for denial when no ACL matches."
    facts: ["acl-default", "acl-auth"]
    trap: true
  - id: msk-035
    q: "An Amazon MSK mutual TLS client certificate is compromised. Can a certificate revocation list block it?"
    a: "No. MSK does not support CRLs. Restrict access using Kafka ACLs and security groups."
    facts: ["revocation"]
    trap: true
  - id: msk-036
    q: "Which IPv4 port serves IAM clients within AWS on Amazon MSK, and which serves public IAM clients?"
    a: "9098 within AWS and 9198 for public access."
    facts: ["ports"]
  - id: msk-038
    q: "An Amazon MSK cluster has encrypted client connections. Does this alone prove inter-broker encryption is enabled?"
    a: "No. Inter-broker encryption is a separate creation setting, although it defaults to enabled."
    facts: ["encryption"]
    trap: true
  - id: msk-039
    q: "An Amazon MSK Provisioned cluster was created without inter-broker encryption. Can public access simply be enabled later?"
    a: "No. Public access requires inter-broker encryption, and that choice cannot be turned on after creation."
    facts: ["encryption", "public-gates"]
    trap: true
  - id: msk-068
    q: "A secret named kafka-app, encrypted with the default Secrets Manager key, will not associate with an Amazon MSK cluster for SCRAM. What must change?"
    a: "The name must start with `AmazonMSK_` and the secret must use a customer managed KMS key."
    facts: ["scram-secret"]
  - id: msk-069
    q: "An IAM client of Amazon MSK has Connect, DescribeTopic and ReadData but cannot consume as a group. Which permissions are missing?"
    a: "DescribeGroup and AlterGroup on the consumer group."
    facts: ["iam-consume", "iam-resources"]
---
Amazon MSK security combines client identity, operation permissions and encryption. Choose the authorization model alongside authentication so that a successful connection grants only the intended Kafka access.

### How it works

1. Select a client authentication method and its authorization control.

| Authentication | Identity material | Authorization |
| --- | --- | --- |
| IAM | IAM identity | IAM policy |
| SASL/SCRAM | Credentials in Secrets Manager | Kafka ACLs |
| Mutual TLS | Certificate from AWS Private CA | Kafka ACLs |

2. With ACL-based clients, set `allow.everyone.if.no.acl.found=false` to deny resource access when no ACL matches. The MSK default is true; IAM identities use policies independently of this setting.
3. Choose encryption settings at creation. Stored data always uses KMS; client traffic and inter-broker traffic have separate encryption settings.
4. Enable public access after creation only when the subnet, authentication and encryption conditions are satisfied. Restrict security group ingress to the required client addresses.

### Exam cues

- If the question says an IAM client ignores Kafka ACL changes, think IAM policy, because ACLs do not govern IAM identities.
- If the question says certificate authentication, think mutual TLS and AWS Private CA, because MSK uses a private CA for client certificates.
- If the question says public access cannot be enabled, check inter-broker encryption, because a cluster created without it cannot meet that prerequisite later.

### Remember

- A SCRAM secret name starts with `AmazonMSK_` and needs a customer managed key.
- An IAM consumer needs Connect, DescribeTopic, ReadData, DescribeGroup and AlterGroup.
- IPv4 within AWS: plaintext `9092`, TLS `9094`, SCRAM `9096`, IAM `9098`.
- Public IPv4: TLS `9194`, SCRAM `9196`, IAM `9198`.
- IPv6 uses different ports; do not reuse this IPv4 list for IPv6 clients.
- At-rest encryption always uses KMS.
- TLS-only clients and encrypted inter-broker traffic are defaults.

> **Trap:** Authentication proves identity. SCRAM and mutual TLS still need Kafka ACLs to restrict operations, and the default no-ACL setting permits access.
