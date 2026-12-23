---
title: CloudHSM across accounts and Regions
level: professional
order: 40
facts:
  - id: ha
    text: "AWS recommends at least two HSMs in two Availability Zones for production, and at least three for mission-critical workloads."
    source: https://aws.amazon.com/cloudhsm/faqs/
  - id: daily
    text: "AWS backs up a cluster daily; for the time between backups you are responsible for the durability of new keys, so keys should be synchronized to two HSMs."
    source: https://aws.amazon.com/cloudhsm/faqs/
  - id: share
    text: "A CloudHSM backup can be shared through AWS RAM, and the consumer account can restore a cluster containing its keys and users."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/sharing.html
  - id: network
    text: "An application outside the cluster's VPC needs network reachability to all HSMs, for example through VPC peering, VPN or Direct Connect."
    source: https://aws.amazon.com/cloudhsm/faqs/
  - id: copy
    text: "Backups can be copied to another Region in the same partition, and clusters restored there are not linked to the source cluster."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/copy-backup-to-region.html
  - id: replicate
    text: "Changes made after a cluster was cloned from a copied backup can be synchronized with the CloudHSM CLI key replicate and user replicate commands."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/cloned-clusters.html
  - id: credentials
    text: "AWS has no access to your keys or HSM credentials and cannot recover keys if you lose the credentials."
    source: https://aws.amazon.com/cloudhsm/faqs/
  - id: quorum
    text: "Quorum authentication requires approvals from several users before controlled operations, so no single user can perform them."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/quorum-auth-chsm-cli.html
  - id: retention
    text: "Backup retention policy belongs to a cluster; a backup copied to another Region has none and must be deleted manually."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/manage-backup-retention.html
  - id: mode
    text: "A backup from a FIPS mode cluster restores only into FIPS mode, and a non-FIPS backup only into non-FIPS mode."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/cluster-hsm-types.html
  - id: key-store-region
    text: "An AWS KMS key store backed by CloudHSM needs a cluster in the same account and Region as the key store."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-cloudhsm.html
  - id: no-multi-region-keys
    text: "AWS KMS multi-Region keys cannot be created in a custom key store, which includes CloudHSM key stores."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html
cards:
  - id: cloudhsm-025
    q: "Another account needs the same AWS CloudHSM keys in its own cluster. What can the owner share through AWS RAM?"
    a: "A cluster backup.\nThe other account restores its own cluster from it."
    facts: [share]
  - id: cloudhsm-026
    q: "An application in a different VPC must use an existing AWS CloudHSM cluster. What must the network provide?"
    a: "Reachability to all HSMs in the cluster, for example through VPC peering."
    facts: [network]
  - id: cloudhsm-027
    q: "A recovery AWS CloudHSM cluster in another Region was restored from a copied backup. Do keys created later in the source appear in it?"
    a: "No, the clusters are not linked.\nReplicate the new keys and users, or copy a newer backup."
    trap: true
    facts: [copy, replicate]
  - id: cloudhsm-028
    q: "A single-HSM AWS CloudHSM cluster fails hours after new keys were created. Are those keys guaranteed to be in a backup?"
    a: "No. Backups are daily.\nSynchronize new keys to at least two HSMs in different Availability Zones."
    trap: true
    facts: [daily, ha]
  - id: cloudhsm-029
    q: "A company lost every credential for its AWS CloudHSM users. Can AWS Support recover the keys?"
    a: "No. AWS has no access to keys or credentials."
    trap: true
    facts: [credentials]
  - id: cloudhsm-030
    q: "No single administrator should be able to change users on an AWS CloudHSM cluster. What feature enforces this?"
    a: "Quorum authentication, which needs several approvals."
    facts: [quorum]
  - id: cloudhsm-031
    q: "A team copies AWS CloudHSM backups to a second Region and expects the source cluster's retention policy to clean them up. Will it?"
    a: "No. Copied backups have no retention policy and must be deleted manually."
    trap: true
    facts: [retention]
  - id: cloudhsm-032
    q: "A backup from a FIPS mode AWS CloudHSM cluster is restored to gain non-FIPS algorithms. Can the new cluster be non-FIPS?"
    a: "No. The backup restores only into FIPS mode."
    facts: [mode]
---
CloudHSM clusters live in one VPC and Region, so sharing keys across accounts or surviving a Region failure relies on networking and backups. The mental model is that a backup can travel but a cluster does not.

### How it works

1. Run the production cluster across Availability Zones.
2. For another account or VPC, choose: network access to your cluster, or a shared backup so that the account runs its own.
3. For another Region, copy a backup, then create a cluster from it there. You can add HSMs when you need them.
4. Keep the standby current by replicating new keys and users or by copying newer backups.
5. Protect the credentials, because only you can.

| Need | Approach | Catch |
| --- | --- | --- |
| Other VPC uses the same keys | Network path to the cluster | Must reach every HSM |
| Other account owns its own cluster | Share a backup | Later keys are not included |
| Region recovery | Copy the backup and restore | Manual sync and retention |

KMS keys in a CloudHSM key store are Regional too. The key store needs a cluster in its own Region, and it cannot hold multi-Region KMS keys.

### Exam cues

- If the question says give another account the keys, think RAM sharing of a backup, because the cluster itself stays with its owner.
- If the question says lowest standby cost for a Region failure, think copied backups with HSMs created at recovery, because a cluster can be restored from the copy.
- If the question says keys created today must survive, think two or more HSMs, because backups are daily.
- If the question says AWS should recover a lost password, think not possible, because AWS has no access to HSM credentials.

### Remember

- At least 2 HSMs in 2 AZs for production, 3 for mission-critical.
- Backups are daily and restore only into the same cluster mode.
- A copied backup has no retention policy.

> **Trap:** A restored cluster in another Region is a separate copy that does not follow the source.
