---
title: Encryption and Regional copies
level: associate
order: 60
facts:
  - id: defaults
    text: Encryption by default is an account setting per Region that applies to new volumes and
      snapshot copies; it does not change existing resources.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/encryption-by-default.html#encryption-by-default
  - id: inherit
    text: A snapshot from an encrypted volume inherits encryption and its KMS key; data restored from an
      encrypted snapshot remains encrypted.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html#create-snapshot-encryption
  - id: no-decrypt
    text: EBS cannot remove encryption when copying an encrypted snapshot or restoring a volume from it.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption.html#new-encrypted-volumes
  - id: symmetric-key
    text: Amazon EBS supports symmetric encryption KMS keys and cannot encrypt a volume with an asymmetric KMS key.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/services-ebs.html
  - id: key-permissions
    text: Using an encrypted EBS volume requires the applicable KMS key permissions in IAM and a compatible KMS key policy.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption-requirements.html
  - id: transparent-encryption
    text: "EBS handles volume encryption and decryption without changes to the EC2 operating system or applications using the volume."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/services-ebs.html#ebs-encrypt
  - id: encryption-performance
    text: "Encrypted EBS volumes are expected to deliver the same IOPS as unencrypted volumes, with a small latency impact."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption-requirements.html#ebs-encryption-volume-types
  - id: default-key
    text: "Each Region has an EBS default KMS key, initially the AWS managed key aws/ebs; the account can select a customer managed key as that Regional default."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/encryption-by-default.html#ebs-default-encryption-key
  - id: root-encryption
    text: "An EBS root volume can be encrypted."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/replace-root.html
cards:
  - id: ebs-060
    q: Can an asymmetric AWS KMS key encrypt an Amazon EBS volume?
    a: No. Amazon EBS uses symmetric encryption KMS keys.
    trap: true
    facts: [symmetric-key]
  - id: ebs-068
    q: An IAM user has EC2 permissions to create and attach an encrypted EBS volume using a customer managed KMS key, but volume use fails. What else is required?
    a: Applicable KMS key permissions in IAM and a compatible KMS key policy allowing cryptographic actions on the key.
    facts: [key-permissions]
  - id: ebs-037
    q: An account enables EBS encryption by default in one Region. Are its existing volumes encrypted
      and its other Regions covered automatically?
    a: No. The setting is Region-specific and does not modify existing volumes or snapshots.
    trap: true
    facts:
      - defaults
  - id: ebs-040
    q: Can an encrypted EBS snapshot be copied into an unencrypted snapshot to simplify regional
      recovery?
    a: No. EBS preserves encryption for copies and restored volumes from encrypted snapshots.
    trap: true
    facts:
      - no-decrypt
  - id: ebs-070
    q: "An application on Amazon EC2 moves to an encrypted Amazon EBS volume. Must its operating system or application implement EBS decryption?"
    a: "No. EBS handles encryption and decryption transparently to the operating system and applications."
    facts: [transparent-encryption]
  - id: ebs-075
    q: "A team is considering Amazon EBS encryption for an IOPS-sensitive workload. What performance impact does AWS describe?"
    a: "The same expected IOPS as an unencrypted volume, with a small effect on latency."
    facts: [encryption-performance]
  - id: ebs-076
    q: "A team wants new Amazon EBS volumes in one Region to use its customer managed KMS key by default. What should it configure?"
    a: "Set that customer managed key as the Region's EBS default KMS key. The initial default is the AWS managed key aws/ebs."
    facts: [default-key]
  - id: ebs-092
    q: "Can an EC2 instance use an encrypted EBS root volume?"
    a: "Yes. EBS root volumes can be encrypted."
    facts: [root-encryption]
diagrams:
  - id: ebs-encrypted-regional-recovery
    title: Copy an encrypted snapshot before regional recovery
    width: 1160
    height: 280
    nodes:
      - id: source
        label: Source snapshot
        icon: res-elastic-block-store-snapshot
        x: 60
        y: 105
        w: 180
        h: 72
        tone: storage
      - id: copy
        label: Snapshot copy
        icon: res-elastic-block-store-snapshot
        x: 480
        y: 105
        w: 180
        h: 72
        tone: storage
      - id: volume
        label: Restored volume
        icon: res-elastic-block-store-volume
        x: 900
        y: 105
        w: 180
        h: 72
        tone: storage
    edges:
      - from: source
        to: copy
        step: 1
        label: copy with key
      - from: copy
        to: volume
        step: 2
        label: restore
    steps:
      - Copy the completed snapshot into the recovery Region with an accessible destination key.
      - Create an encrypted volume in the recovery instance AZ and attach it there.
    groups:
      - label: Source Region
        icon: group-region
        x: 20
        y: 20
        w: 300
        h: 230
        tone: mgmt
      - label: Recovery Region
        icon: group-region
        x: 430
        y: 20
        w: 710
        h: 230
        tone: mgmt
revised:
  - date: 2026-11-21
    note: A snapshot encrypted with the default AWS managed key can now be shared after associating a customer managed key with it; before, it had to be copied first.
    cards: []
---
Amazon EBS supports symmetric AWS KMS keys for encryption. EBS handles encryption and decryption transparently to the operating system and applications using a volume.

### How it works

1. Use a symmetric KMS key for EBS encryption. Using an encrypted volume requires applicable IAM permissions and a compatible KMS key policy.
2. Encryption by default is an account setting for one Region. It applies to new volumes and snapshot copies, but does not change existing resources.
3. A snapshot from an encrypted volume inherits its encryption and KMS key. A volume restored from an encrypted snapshot remains encrypted, and EBS cannot remove encryption when copying that snapshot or restoring a volume from it.
4. For a Regional default key, an account can select a customer managed key. The initial EBS default key in each Region is the AWS managed key `aws/ebs`.

| Requirement | Mechanism | Constraint |
|---|---|---|
| Encrypt new volumes and snapshot copies | EBS encryption by default | Per account and Region; existing resources stay unchanged |
| Restore from an encrypted snapshot | Snapshot retains its encryption and KMS key | EBS cannot remove encryption during copy or restore |
| Use a KMS key with an encrypted volume | Symmetric key with IAM and key-policy permissions | Asymmetric KMS keys are not supported |
| Set the Regional default key | Select a customer managed key | The initial default is `aws/ebs` |

### Exam cues

- If the question says encrypt the EC2 boot disk, think an encrypted EBS root volume, because root volumes can be encrypted.
- If the question says choose a KMS key for EBS encryption, think a symmetric key, because EBS does not support asymmetric keys for volume encryption.
- If the question says creating or attaching an encrypted EBS volume fails despite EC2 permissions, think applicable KMS permissions and a compatible key policy, because both are required to use the key.
- If the question says enabling encryption by default should encrypt existing EBS volumes, think no change to existing resources, because the setting applies to new volumes and snapshot copies in that Region.
- If the question says an encrypted EBS snapshot should restore as unencrypted, think encryption remains, because snapshots from encrypted volumes and their restored volumes stay encrypted.
- If the question says an application must implement EBS encryption, think transparent encryption and decryption, because EBS handles it without operating-system or application changes.
- If the question says choose the Regional default EBS KMS key, think a customer managed key, because `aws/ebs` is the initial default and can be changed.
- If the question says an IOPS-sensitive workload uses encrypted EBS, think the same expected IOPS with a small latency impact, because encryption has that performance profile.

### Remember

- EBS encryption uses symmetric KMS keys, not asymmetric keys.
- Encryption by default is Region-specific and does not change existing resources.
- The Regional EBS default key starts as `aws/ebs` and can be changed to a customer managed key.
- Encryption preserves expected IOPS, with a small latency impact.
- A snapshot from an encrypted volume and a volume restored from it remain encrypted.
- EBS root volumes can be encrypted.

> **Trap:** Encryption by default does not change existing volumes. Also, an encrypted snapshot remains encrypted when copied or restored.
