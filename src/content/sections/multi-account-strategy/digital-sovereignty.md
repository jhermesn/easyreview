---
title: Digital sovereignty options
level: professional
order: 70
facts:
  - id: sovereignty-esc-launch
    text: The AWS European Sovereign Cloud became generally available in January 2026, a cloud physically and logically separate from other AWS Regions, with its first Region in Brandenburg, Germany.
    source: https://aws.amazon.com/blogs/aws/opening-the-aws-european-sovereign-cloud/
  - id: sovereignty-esc-own
    text: The AWS European Sovereign Cloud has its own IAM and billing system and no critical dependencies on non-EU personnel or infrastructure.
    source: https://aws.amazon.com/blogs/aws/opening-the-aws-european-sovereign-cloud/
  - id: sovereignty-esc-operators
    text: Only EU residents located in the EU control day-to-day operations of the AWS European Sovereign Cloud, which AWS is gradually moving to EU citizens only.
    source: https://aws.amazon.com/compliance/europe-digital-sovereignty/faq/
  - id: sovereignty-partition
    text: IAM credentials from one partition cannot interact with resources in another, and features such as S3 Cross-Region Replication work only between Regions of the same partition.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/partitions.html
  - id: sovereignty-nitro
    text: Under the AWS service terms, AWS staff cannot reach customer content held on EC2 instances built on the Nitro System.
    source: https://aws.amazon.com/service-terms/
  - id: sovereignty-enclaves
    text: Nitro Enclaves have no persistent storage, interactive access or external networking, and even root on the parent instance cannot access the data inside.
    source: https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html
  - id: sovereignty-ct
    text: The Control Tower digital sovereignty group covers data residency, granular access, encryption and resiliency, and consists mainly of preventive controls.
    source: https://docs.aws.amazon.com/controltower/latest/controlreference/digital-sovereignty-controls.html
  - id: sovereignty-xks
    text: With an external key store the key material stays in a key manager you run outside AWS, and you are responsible for its availability, durability and latency.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html
  - id: sovereignty-xks-risk
    text: AWS states that for most customers the added operational burden and availability and performance risks of an external key store outweigh the perceived security benefit.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html
  - id: sovereignty-outposts
    text: AWS Outposts runs AWS infrastructure and services on premises, as an extension of a Region.
    source: https://docs.aws.amazon.com/outposts/latest/userguide/what-is-outposts.html
  - id: sovereignty-dlz
    text: Dedicated Local Zones are AWS-managed infrastructure for one customer or community, placed in a location the customer specifies.
    source: https://aws.amazon.com/compliance/europe-digital-sovereignty/
cards:
  - id: multi-account-strategy-052
    q: A European public body requires a cloud operated by EU residents, with identity and billing separate from other AWS Regions. Which option fits?
    a: "The **AWS European Sovereign Cloud**, available since January 2026.\nChoosing an EU Region in the commercial partition does not give that separation."
    facts: [sovereignty-esc-launch, sovereignty-esc-own, sovereignty-esc-operators]
  - id: multi-account-strategy-053
    q: A team moving to the AWS European Sovereign Cloud plans to assume roles there with credentials from its existing commercial AWS accounts. Will this work?
    a: "No. It is a separate partition, and credentials from one partition cannot act in another.\nCreate identities there."
    trap: true
    facts: [sovereignty-partition, sovereignty-esc-own]
  - id: multi-account-strategy-054
    q: Can S3 Cross-Region Replication copy objects from a commercial AWS Region straight into the AWS European Sovereign Cloud?
    a: "No. It works only within one partition.\nYou must move the data with your own transfer process."
    trap: true
    facts: [sovereignty-partition]
  - id: multi-account-strategy-055
    q: A regulator asks whether AWS staff can read data in memory on an EC2 instance built on the Nitro System. What does AWS commit to?
    a: "AWS personnel have **no access to your content** on Nitro System instances, as stated in the AWS service terms."
    facts: [sovereignty-nitro]
  - id: multi-account-strategy-056
    q: Data must be processed on EC2 so that even the instance's own root administrator cannot read it. Which AWS feature fits?
    a: "**Nitro Enclaves**: isolated, with no interactive access, and closed to the parent instance's users.\nThe Nitro System alone concerns AWS personnel, not your administrators."
    trap: true
    facts: [sovereignty-enclaves, sovereignty-nitro]
  - id: multi-account-strategy-057
    q: A law requires encryption keys to stay in hardware the company runs outside AWS, while AWS services still use AWS KMS. What fits, and what is the cost?
    a: "A KMS **external key store**.\nYou own the key manager's availability, durability and latency, so an outage there affects encryption."
    facts: [sovereignty-xks]
  - id: multi-account-strategy-058
    q: A team wants an AWS KMS external key store only because it sounds like the most secure choice. What does AWS advise?
    a: "Do not use it without a concrete requirement: for most customers the operational and availability risks outweigh the benefit."
    trap: true
    facts: [sovereignty-xks-risk]
  - id: multi-account-strategy-059
    q: A government needs AWS-managed infrastructure for its exclusive use, placed in a data center it chooses. Which AWS option fits?
    a: "**AWS Dedicated Local Zones**.\nIt is AWS-managed, for one customer or community, at a location the customer specifies."
    facts: [sovereignty-dlz, sovereignty-outposts]
---

Digital sovereignty is several different demands under one name: where data sits, who can operate the systems, who holds the keys and whether the service survives being cut off. Each demand has its own control, so identify which one the requirement states.

### How it works

1. Name the requirement: location, operator access, key custody or independence.
2. Choose where to run: a commercial Region with guardrails, the European Sovereign Cloud, or infrastructure at your site.
3. Apply guardrails, for example the Control Tower digital sovereignty controls.
4. Choose key custody and compute isolation to match who must not see the data.
5. Plan how identities, tooling and data will work if you use a separate partition.

| Requirement | Option |
| --- | --- |
| Data stays in chosen Regions | Region restrictions and residency controls |
| Operations by EU residents, separate from other Regions | European Sovereign Cloud |
| AWS staff cannot read instance content | Nitro System |
| Your own administrators cannot read the data | Nitro Enclaves |
| Keys held outside AWS | KMS external key store |
| Workloads at your own site | Outposts |
| Exclusive AWS-managed infrastructure at a chosen site | Dedicated Local Zones |

### Exam cues

- If the question says EU operators and independence from other Regions, think European Sovereign Cloud, because an EU Region alone does not change who operates it.
- If the question says hide data from the instance's own administrators, think Nitro Enclaves.
- If the question says keys must never be in AWS, think external key store, and weigh the availability risk.
- If the question says move between partitions, think separate identities and your own data transfer.

### Remember

- The European Sovereign Cloud is its own partition with its own IAM and billing, generally available since January 2026.
- AWS service terms cover no personnel access to content on Nitro instances.
- External key store: you carry availability, durability and latency.

> **Trap:** Data residency is not sovereignty. Keeping data in a Region says nothing about who operates it or who holds the keys.
