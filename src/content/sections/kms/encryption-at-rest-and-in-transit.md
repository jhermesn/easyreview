---
title: Encryption at rest and in transit
level: foundational
order: 5
facts:
  - id: at-rest
    text: Data at rest is data persisted in non-volatile storage, such as block storage, object storage, databases and archives; encryption and access controls reduce the risk of unauthorized access to it.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec08.html
  - id: in-transit
    text: "Data in transit is data moving between systems, inside a workload or between it and its users and services; protecting it keeps it confidential and intact."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec09.html
  - id: encryption
    text: "Encryption makes data unreadable to anyone who does not have the key."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec08.html
  - id: kms
    text: AWS Key Management Service (AWS KMS) creates and controls the keys used to encrypt and sign data; KMS keys are protected by FIPS 140-3 Security Level 3 validated HSMs and never leave AWS KMS unencrypted.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/overview.html#overview
  - id: kms-integration
    text: AWS KMS integrates with other AWS services to encrypt data at rest or in transit; common uses are encrypting Amazon EBS volumes, Amazon S3 buckets and Amazon RDS databases.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/service-integration.html#service-integration
  - id: acm
    text: AWS Certificate Manager (ACM) creates, stores and renews public and private SSL/TLS certificates that protect AWS websites and applications.
    source: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html#acm-overview
  - id: privatelink
    text: "AWS PrivateLink provides private connectivity through interface VPC endpoints. For AWS KMS, communication stays within the AWS network and instances do not need public IP addresses."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/kms-vpc-endpoint.html#kms-vpc-endpoint
  - id: rds-at-create
    text: Encryption is chosen when an Amazon RDS DB instance is created; to encrypt an existing one, create a new instance through a restore, a blue/green deployment, or a same-Region encrypted read replica that you promote.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html
  - id: launch-wizard-sap
    text: AWS Launch Wizard for SAP supports customer managed KMS keys for EBS volume encryption.
    source: https://docs.aws.amazon.com/launchwizard/latest/userguide/launch-wizard-security.html
  - id: key-control
    text: You control the policy, rotation and deletion of a customer managed KMS key; an AWS owned key is managed by the AWS service, and you cannot change or audit it.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html
cards:
  - id: kms-050
    q: "How does AWS PrivateLink help protect data in transit between a VPC and AWS services?"
    a: "It keeps traffic on the Amazon backbone network instead of sending it over the public internet."
    facts: [privatelink]
  - id: kms-038
    q: How does AWS encryption at rest differ from encryption in transit?
    a: "- At rest: protects stored data, such as in Amazon S3, Amazon EBS or a database\n- In transit: protects data moving between systems, usually with TLS"
    facts: [at-rest, in-transit]
  - id: kms-039
    q: Which AWS service creates and controls the keys used to encrypt data in services such as Amazon S3, Amazon EBS and Amazon RDS?
    a: AWS Key Management Service (AWS KMS). Its keys stay inside FIPS 140-3 validated HSMs and never leave unencrypted.
    facts: [kms, kms-integration]
  - id: kms-040
    q: A website on AWS needs a TLS certificate for HTTPS that renews automatically. Which AWS service provides it?
    a: AWS Certificate Manager (ACM). It creates, stores and renews SSL/TLS certificates, which encrypt data in transit.
    facts: [acm]
  - id: kms-042
    q: Why is encrypting data stored on AWS one of the benefits of cloud security?
    a: Encrypted data is unreadable without the key, so a stolen copy of storage is useless; AWS services make encryption a setting, managed with AWS KMS.
    facts: [encryption, kms-integration]
  - id: kms-043
    q: "Which AWS service creates and controls encryption keys that can protect an Amazon RDS database?"
    a: "AWS Key Management Service (AWS KMS) creates and controls keys and integrates with Amazon RDS encryption."
    facts: [kms, kms-integration]
  - id: kms-137
    q: An AI team must be able to disable and audit the key that protects its training data. Which AWS KMS key type fits?
    a: "A customer managed key.\nAWS owned keys are free and need no work, but the customer cannot control or audit them."
    facts: [key-control]
revised:
  - date: 2026-12-17
    note: An unencrypted RDS instance can also be replaced by an encrypted read replica in the same Region.
    cards: []
  - date: 2026-12-17
    note: "Private connectivity notes now include an AWS KMS interface endpoint as an example that needs no public instance IP addresses."
    cards: []
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [kms-050]
---
Encryption protects data in two states. Data at rest sits in storage; data in transit moves between systems. AWS services offer encryption for both, and the customer decides how to use it. Data at rest · Data in transit

### How it works

1. **At rest:** storage services encrypt data with keys. AWS KMS creates and controls those keys and integrates with services such as Amazon S3, Amazon EBS and Amazon RDS.
2. **In transit:** TLS encrypts connections. AWS Certificate Manager issues and renews the TLS certificates.
3. **Private paths:** AWS PrivateLink keeps traffic on the Amazon network through interface VPC endpoints. An application can use an AWS KMS endpoint without giving its instances public IP addresses.

| State | Protects | AWS tools |
|---|---|---|
| At rest | Data in storage | AWS KMS keys, server-side encryption in S3, EBS, RDS |
| In transit | Data moving between systems | TLS with ACM certificates, AWS PrivateLink |

### Exam cues

- If the question says encrypt EBS volumes for a Launch Wizard for SAP deployment with a customer managed key, think AWS KMS, because Launch Wizard supports those keys.
- If the question says manage the keys that encrypt stored data, think AWS KMS.
- If the question says HTTPS certificates, think ACM.
- If the question says protect data moving over the network, think encryption in transit (TLS).
- If the question says encrypt an existing unencrypted RDS instance, think restore, blue/green deployment, or a same-Region encrypted read replica that you promote, because RDS encryption is set at creation.

### Remember

- KMS keys never leave AWS KMS unencrypted.
- RDS encryption is set at creation; encrypt a snapshot copy and restore it to encrypt an existing unencrypted instance.

> **Trap:** TLS certificates protect data in transit, not at rest. For stored data, the answer is server-side encryption with AWS KMS keys.
