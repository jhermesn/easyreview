---
title: "PLACEHOLDER ebs/operations-in-depth-2"
level: professional
order: 80
facts:
  - id: snapshot-data-key
    text: "An EBS volume restored from an owned encrypted snapshot reuses the snapshot data key when it uses the same KMS key; choosing another KMS key creates a new data key."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/how-ebs-encryption-works.html#how-ebs-encryption-works-encrypted-snapshot
  - id: fresh-volume-key
    text: "For a new empty encrypted EBS volume, EBS obtains a unique data key from AWS KMS and stores it encrypted under the selected KMS key."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/services-ebs.html#ebs-cmk
  - id: attachment-key
    text: "Attaching an encrypted EBS volume requires a KMS grant and decryption of its data key; EC2 keeps the plaintext data key in Nitro hardware memory while the volume is attached."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/how-ebs-encryption-works.html#how-ebs-encryption-works-encrypted-snapshot
  - id: empty-before-reuse
    text: "Amazon EBS makes its logical block devices empty before allocating them for customer use or reuse, using zeroed blocks or cryptographically pseudorandom contents."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/data-protection.html#data-security
cards:
  - id: ebs-072
    q: "An Amazon EBS volume is restored from an owned encrypted snapshot. How does the choice of KMS key affect the data key?"
    a: "The same KMS key reuses the snapshot data key. Selecting a different KMS key generates a new data key."
    facts: [snapshot-data-key]
  - id: ebs-073
    q: "Two new empty encrypted Amazon EBS volumes use the same KMS key. Do they share a data key?"
    a: "No. Each new volume receives a unique data key, stored encrypted under the selected KMS key."
    facts: [fresh-volume-key]
  - id: ebs-074
    q: "What must happen to the data key when an encrypted Amazon EBS volume is attached to Amazon EC2?"
    a: "EC2 obtains a KMS grant and has KMS decrypt the data key. The plaintext key stays in Nitro hardware memory while the volume is attached."
    facts: [attachment-key]
  - id: ebs-077
    q: "A security review asks whether a newly allocated Amazon EBS volume can expose a previous customer's stored blocks. What isolation does EBS provide?"
    a: "Logically empty block devices before customer use or reuse. The raw blocks contain zeroes or cryptographically pseudorandom data."
    facts: [empty-before-reuse]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
