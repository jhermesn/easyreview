---
title: Data keys and block isolation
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
Amazon EBS isolates logical block devices before customer allocation. Each new empty encrypted volume gets a unique data key; a volume restored from an owned encrypted snapshot can reuse the snapshot data key. AWS KMS protects the stored data key, while Amazon EC2 holds the decrypted plaintext key only in Nitro hardware memory during attachment.

### How it works

1. Before allocating a logical block device for customer use or reuse, Amazon EBS makes it empty using zeroed blocks or cryptographically pseudorandom contents.
2. When you create a new empty encrypted EBS volume, EBS obtains a unique data key from AWS KMS and stores it encrypted under the selected KMS key.
3. When you restore an EBS volume from an owned encrypted snapshot, EBS reuses the snapshot's data key if you select the same KMS key, or creates a new data key if you choose a different KMS key.
4. When an encrypted EBS volume is attached to an EC2 instance, EC2 obtains a KMS grant and has KMS decrypt the data key, keeping the plaintext data key in Nitro hardware memory while the volume is attached.

### Exam cues

- If the question says two new empty encrypted EBS volumes use the same KMS key, think separate unique data keys, because EBS obtains a new data key from AWS KMS for each new empty volume.
- If the question says an EBS volume is restored from an owned encrypted snapshot using a different KMS key, think a new data key, because the snapshot data key is reused only when the KMS key stays the same.
- If the question says what happens to the encryption key when attaching an encrypted EBS volume to EC2, think a KMS grant and Nitro hardware memory, because EC2 decrypts the data key via a grant and keeps the plaintext key in Nitro hardware memory while attached.
- If the question says a security review asks whether a newly allocated EBS volume could expose a previous customer's blocks, think logically empty block devices, because EBS initializes blocks with zeroes or cryptographically pseudorandom contents before use or reuse.

### Remember

- Each new empty encrypted EBS volume gets its own unique data key, stored encrypted under the selected KMS key.
- Restoring an owned encrypted snapshot reuses the snapshot data key with the same KMS key, and creates a new data key with a different KMS key.
- Attaching an encrypted EBS volume requires a KMS grant; EC2 keeps the plaintext data key in Nitro hardware memory while the volume is attached.
- Amazon EBS makes logical block devices empty with zeroed blocks or cryptographically pseudorandom contents before customer use or reuse.

> **Trap:** Using the same KMS key for multiple new empty encrypted volumes does not mean those volumes share a data key. Each new empty volume receives a unique data key, and restoring an owned encrypted snapshot under a different KMS key also creates a new data key.
