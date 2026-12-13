---
title: Dedicated HSM workloads
level: associate
order: 10
revised:
  - date: 2026-12-10
    note: KMS keys in a CloudHSM key store can be used with AWS services that support symmetric encryption KMS keys.
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [cloudhsm-016, cloudhsm-017]
facts:
  - id: dedicated
    text: CloudHSM provides single-tenant hardware security modules that process cryptographic operations and store cryptographic keys.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html#introduction
  - id: fips-level
    text: HSMs in FIPS-mode clusters are validated to either FIPS 140-2 level 3 or FIPS 140-3 level 3.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html#introduction
  - id: control
    text: CloudHSM data plane traffic is end-to-end encrypted and not visible to AWS.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html#introduction
  - id: user-control
    text: Customers manage CloudHSM users outside IAM.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html#introduction
  - id: setup
    text: CloudHSM operates in a VPC; create a cluster, add HSMs, create users and keys, and integrate the application using client SDKs.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/whatis-concepts.html#whatis-concepts
  - id: vpc-definition
    text: A VPC is a logically isolated virtual network in which AWS resources can be launched.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html#what-is-amazon-vpc
  - id: pkcs11
    text: PKCS 11 is a standard for performing cryptographic operations on HSMs.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/pkcs11-library.html#pkcs11-library
  - id: users
    text: HSM users are distinct from IAM users; HSM operations require HSM user credentials.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/manage-hsm-users.html#manage-hsm-users
  - id: cluster-sync
    text: CloudHSM keeps HSMs in a cluster synchronized.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/clusters.html#clusters
  - id: cluster-redundancy
    text: Spreading HSMs across Availability Zones provides redundancy.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/clusters.html#clusters
  - id: durability
    text: AWS recommends at least three HSMs across different Availability Zones for durability of newly generated keys.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/bp-cluster-management.html#bp-new-key-durability
  - id: backups
    text: CloudHSM periodically backs up cluster users, keys and policies; the HSM encrypts its data before sending a backup.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/backups.html#backups
  - id: kms-choice
    text: KMS is an option for managed encryption keys when operating HSMs is not required.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html#introduction
  - id: custom-store
    text: A KMS CloudHSM key store uses a customer-owned CloudHSM cluster to generate and store non-extractable KMS key material and perform cryptographic operations. Its keys also work with AWS services that support symmetric encryption KMS keys.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-cloudhsm.html#keystore-cloudhsm
  - id: custom-minimum
    text: Creating KMS keys in a CloudHSM key store requires at least two active HSMs in the associated cluster.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-cloudhsm.html#concept-cluster
  - id: custom-disconnect
    text: A disconnected CloudHSM key store cannot create KMS keys or perform cryptographic operations with its KMS keys.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-cloudhsm.html#concept-cluster
  - id: custom-limits
    text: CloudHSM key stores support symmetric encryption KMS keys but not asymmetric keys, imported key material, automatic rotation or multi-Region keys.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-cloudhsm.html#keystore-cloudhsm
  - id: asymmetric
    text: An asymmetric KMS key represents a mathematically related public and private key pair.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html#symmetric-asymmetric
  - id: login-lockout
    text: "A CloudHSM user who exceeds five incorrect login attempts is locked out until an admin resets the password; clusters created before February 2018 allow 20 attempts."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/cloudhsm_cli-login.html#cloudhsm_cli-login
  - id: ssl-offload
    text: "CloudHSM can offload the SSL/TLS private-key work of web servers and keep those keys in the HSM."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/use-cases.html#use-cases
  - id: tde
    text: "For Oracle Database running on Amazon EC2, AWS CloudHSM can keep the transparent data encryption (TDE) master key in the cluster through its PKCS #11 library."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/oracle-tde.html#oracle-tde-prerequisites
  - id: backup-recovery
    text: A new CloudHSM cluster can be created from a backup containing the required keys.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/backups-using.html
  - id: cluster-sg
    text: "CloudHSM creates a cluster security group allowing TCP ports 2223 to 2225 within the group so attached client instances can reach the HSMs."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/configure-sg.html
  - id: ca-signing-key
    text: "An issuing certificate authority can store the private key used to sign certificates in an AWS CloudHSM cluster."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/use-cases.html
  - id: s3-symmetric-kms
    text: "Amazon S3 server-side encryption with AWS KMS (SSE-KMS) requires a symmetric encryption KMS key."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html#aws-managed-customer-managed-keys
  - id: audit-cloudwatch
    text: "CloudHSM sends each HSM audit log to CloudWatch Logs in the customer account."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/get-audit-logs-from-cloudwatch.html
  - id: unwrap-import
    text: "CloudHSM CLI can import wrapped symmetric or private keys using key unwrap."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/cloudhsm_cli-key-unwrap.html
cards:
  - id: cloudhsm-015
    q: A team needs to recover CloudHSM keys in a new cluster. What should it use?
    a: Create the cluster from a backup containing the required keys.
    facts: [backup-recovery]
  - id: cloudhsm-001
    q: A security team requires dedicated hardware security modules under its control. Which AWS service fits?
    a: AWS CloudHSM provides single-tenant HSMs and customer control of HSM users and keys.
    trap: true
    facts: [dedicated, user-control]
  - id: cloudhsm-002
    q: A team needs KMS integration while controlling the hardware that stores its KMS key material. What can it use?
    a: A KMS CloudHSM key store backed by its own CloudHSM cluster.
    facts: [custom-store]
  - id: cloudhsm-003
    q: A CloudHSM key store is disconnected from its cluster. Can AWS KMS use its keys for encryption?
    a: No. Cryptographic operations using keys in the disconnected store are unavailable.
    trap: true
    facts: [custom-disconnect]
  - id: cloudhsm-004
    q: What credentials authenticate operations on an AWS CloudHSM HSM?
    a: HSM user credentials. HSM users are distinct from IAM users.
    facts: [users]
  - id: cloudhsm-005
    q: How many active HSMs are required to create KMS keys in a CloudHSM key store?
    a: At least two active HSMs in the associated cluster.
    facts: [custom-minimum]
  - id: cloudhsm-006
    q: A workload needs newly generated CloudHSM keys to be durable across Availability Zones. What does AWS recommend?
    a: At least three HSMs spread across different Availability Zones.
    facts: [durability]
  - id: cloudhsm-007
    q: Can a KMS CloudHSM key store create asymmetric KMS keys?
    a: No. CloudHSM key stores support symmetric encryption KMS keys.
    trap: true
    facts: [custom-limits]
  - id: cloudhsm-011
    q: "A CloudHSM user mistypes the password repeatedly. What happens to the account?"
    a: "After five incorrect login attempts the account is locked out, and an admin must reset its password. The keys are not deleted."
    trap: true
    facts: [login-lockout]
  - id: cloudhsm-012
    q: "An Oracle database on EC2 must keep its TDE master key in a single-tenant HSM the company controls. What service fits?"
    a: "AWS CloudHSM, which stores the TDE master encryption key."
    facts: [tde]
  - id: cloudhsm-016
    q: "A workload requires FIPS 140-2 or 140-3 level 3 validated hardware and end-to-end encrypted data plane traffic that AWS cannot see. Which service meets this requirement?"
    a: "AWS CloudHSM in FIPS mode.\nIf you do not need to operate dedicated HSMs, AWS KMS provides managed encryption keys."
    facts: [fips-level, control, kms-choice]
  - id: cloudhsm-017
    q: "Which AWS service lets web servers offload SSL/TLS private-key operations while keeping the keys in a dedicated HSM?"
    a: "AWS CloudHSM."
    facts: [ssl-offload]
  - id: cloudhsm-018
    q: "A company operates an issuing certificate authority and needs dedicated HSM storage for its certificate-signing private key. How can AWS CloudHSM help?"
    a: "Store the certificate authority signing key in the CloudHSM cluster."
    facts: [ca-signing-key]
  - id: cloudhsm-019
    q: "Amazon S3 objects must use SSE-KMS while the company controls the dedicated HSMs holding the KMS key material. Which AWS CloudHSM integration fits?"
    a: "A symmetric KMS key in a CloudHSM key store. S3 uses the key through KMS, and the customer-owned HSM cluster holds its key material."
    facts: [s3-symmetric-kms, custom-store]
  - id: cloudhsm-021
    q: "Where does AWS CloudHSM deliver HSM audit logs?"
    a: "CloudWatch Logs in the customer account."
    facts: [audit-cloudwatch]
  - id: cloudhsm-022
    q: "How can AWS CloudHSM import a wrapped private key?"
    a: "Use the CloudHSM CLI key unwrap operation."
    facts: [unwrap-import]
diagrams:
  - id: cloudhsm-kms-store
    title: KMS CloudHSM key store
    width: 700
    height: 160
    nodes:
      - { id: client, label: Application, x: 20, y: 30, w: 170, h: 72, tone: user, icon: res-client }
      - { id: kms, label: KMS, x: 265, y: 30, w: 170, h: 72, tone: security, icon: key-management-service }
      - { id: hsm, label: CloudHSM, x: 510, y: 30, w: 170, h: 72, tone: security, icon: cloudhsm }
    edges:
      - { from: client, to: kms, step: 1 }
      - { from: kms, to: hsm, step: 2 }
    steps:
      - Request a cryptographic operation using a KMS key in the CloudHSM key store.
      - KMS uses the connected cluster for the operation.
---
AWS CloudHSM provides dedicated hardware security modules (HSMs), devices that store cryptographic keys and perform cryptographic operations. It suits workloads that need control of their HSMs and keys.

### How it works

1. Create a cluster in a virtual private cloud (VPC), an isolated virtual network, and add HSMs. CloudHSM synchronizes the HSMs in the cluster.
2. Create HSM users and keys, then attach the cluster security group (which allows TCP ports 2223 to 2225 within the group) to client instances and integrate applications using the client software development kits (SDKs). HSM user credentials, not AWS Identity and Access Management (IAM) user credentials, authenticate operations on the HSM. CloudHSM periodically backs up users, keys and policies.
3. Optionally connect a KMS CloudHSM key store to a customer-owned cluster. KMS generates non-extractable key material there and sends cryptographic operations to the HSMs.

| Need | Choice |
|---|---|
| Dedicated HSMs and direct cryptographic interfaces | CloudHSM |
| Managed keys without operating HSMs | KMS |
| KMS integration with a customer-managed HSM cluster | KMS CloudHSM key store |

### Exam cues

- If the question says how can AWS CloudHSM import a wrapped private key, think use the CloudHSM CLI key unwrap operation, because cloudHSM CLI can import wrapped symmetric or private keys using key unwrap.

- If the question says where does AWS CloudHSM deliver HSM audit logs, think cloudWatch Logs in the customer account, because cloudHSM sends each HSM audit log to CloudWatch Logs in the customer account.

- If the question says dedicated hardware under customer control, think CloudHSM, because it provides single-tenant HSMs and customer-managed users.
- If the question says KMS integration and customer-controlled HSMs, think a CloudHSM key store, because its KMS key material and operations use the customer's cluster.
- If the question says newly generated keys need durability across zones, think at least three HSMs in different Availability Zones, because AWS recommends that configuration.
- If the question says recover keys in a new CloudHSM cluster, think a backup containing those keys, because a new cluster can be created from it.
- If the question says a CloudHSM client instance cannot reach the cluster, think the cluster security group, because it allows TCP ports 2223 to 2225 within the group.

### Remember

- Amazon S3 SSE-KMS uses symmetric encryption KMS keys. A CloudHSM key store supplies HSM-backed KMS keys for that integration.

- An issuing certificate authority can keep its certificate-signing private key in CloudHSM.
- The documented Oracle transparent data encryption (TDE) integration uses Oracle Database on EC2 and the CloudHSM PKCS #11 library.

- AWS recommends at least three HSMs across different Availability Zones for durability of newly generated keys.
- Creating KMS keys in a CloudHSM key store requires at least two active HSMs.
- CloudHSM key stores support symmetric encryption KMS keys, not asymmetric KMS keys, imported key material, automatic rotation or multi-Region keys.
- An asymmetric KMS key uses a related public and private key pair.

> **Trap:** A disconnected CloudHSM key store cannot perform cryptographic operations with its KMS keys, even though the KMS keys still exist.
