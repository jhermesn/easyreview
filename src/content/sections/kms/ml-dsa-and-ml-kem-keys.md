---
title: ML-DSA signatures and ML-KEM in KMS
level: professional
order: 160
facts:
  - id: two-types
    text: "KMS offers two post-quantum key types: ML-DSA (FIPS 204) for digital signatures and ML-KEM (FIPS 203) for establishing a shared secret."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/pqkeys.html
  - id: specs
    text: "ML-DSA key specs are ML_DSA_44, ML_DSA_65 and ML_DSA_87, for signing and verification, all with the ML_DSA_SHAKE_256 signing algorithm."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html
  - id: message
    text: "A RAW message can be signed up to 4 KB; for larger messages the client computes a 64-byte representation and sends it with the EXTERNAL_MU message type."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/pqkeys.html#mldsa
  - id: offline
    text: "The private key never leaves KMS unencrypted, and the public key can be downloaded to verify signatures outside AWS, for example with OpenSSL 3.5."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/offline-operations.html#mldsa-offline-verification
  - id: size
    text: "ML-DSA signatures are 2,420, 3,309 and 4,627 bytes for the 44, 65 and 87 key specs."
    source: https://aws.amazon.com/blogs/security/how-to-create-post-quantum-signatures-using-aws-kms-and-ml-dsa/
  - id: long-lived
    text: "Post-quantum roots of trust matter most for signatures on software, firmware and documents that must be trusted for years and are hard to update."
    source: https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/
  - id: kem
    text: "With ML-KEM, the sender uses only the recipient's public key to create a random 32-byte secret and its encapsulated form; the recipient recovers the secret with Decapsulate."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/pqkeys.html#mlkem
  - id: rotate
    text: "Asymmetric KMS keys support neither automatic nor on-demand rotation and are rotated manually by creating a new key."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html
  - id: pca
    text: "Since November 2025, AWS Private CA can create certificate authorities and issue certificates that use ML-DSA."
    source: https://aws.amazon.com/about-aws/whats-new/2025/11/aws-private-ca-post-quantum-digital-certificates/
cards:
  - id: kms-111
    q: "Firmware signed today must still be verifiable and trusted against quantum attackers for 15 years. Which AWS KMS key type fits?"
    a: "An ML-DSA key for sign and verify.\nML-KEM only agrees secrets and cannot sign."
    facts: [two-types, specs, long-lived]
  - id: kms-112
    q: "Can an AWS KMS ML-KEM key be used to sign release artifacts?"
    a: "No. ML-KEM establishes shared secrets.\nUse ML-DSA for signatures."
    trap: true
    facts: [two-types]
  - id: kms-113
    q: "An application must sign a 20 MB file with an AWS KMS ML-DSA key. How is this done?"
    a: "Compute the 64-byte representation locally and call Sign with `EXTERNAL_MU`.\n`RAW` stops at 4 KB."
    facts: [message]
  - id: kms-114
    q: "Offline devices must verify signatures made with an AWS KMS ML-DSA key. What do they need?"
    a: "The public key and a library that supports ML-DSA.\nThe private key stays in KMS."
    facts: [offline]
  - id: kms-115
    q: "A protocol reserves a small fixed field sized for ECDSA signatures and will switch to AWS KMS ML-DSA. What must be checked?"
    a: "The field and storage limits.\nML-DSA signatures take about 2.4 to 4.6 KB."
    facts: [size]
  - id: kms-116
    q: "How can two parties use an AWS KMS ML-KEM key to obtain a common secret?"
    a: "The sender encapsulates with the public key and sends the result.\nThe key owner calls Decapsulate to recover the same secret."
    facts: [kem]
  - id: kms-117
    q: "A policy requires yearly rotation of an AWS KMS ML-DSA signing key. Can automatic key rotation be enabled?"
    a: "No. Create a new key and switch to it.\nVerifiers then need the new public key."
    trap: true
    facts: [rotate, offline]
  - id: kms-118
    q: "A team needs privately trusted certificates signed with a post-quantum algorithm. Which AWS service can issue them?"
    a: "AWS Private CA with ML-DSA."
    facts: [pca]
---
KMS can hold post-quantum keys so that signatures and shared secrets resist a future quantum computer. The mental model is that ML-DSA proves who wrote something and ML-KEM lets two sides agree on a secret.

### How it works

1. Create an asymmetric KMS key with an ML-DSA or ML-KEM key spec. The key usage is fixed at creation.
2. To sign, call Sign. Small messages go as they are; large ones are first reduced on the client.
3. Verify in KMS, or download the public key and verify elsewhere.
4. To agree a secret, the sender encapsulates with the public key and the key owner decapsulates.
5. To rotate, create a new key, move your alias (a friendly name for a key) and publish the new public key.

| Need | Choose | Not this |
| --- | --- | --- |
| Signature that must last beyond quantum computers | ML-DSA key | RSA or elliptic curve signing keys |
| Shared secret with a recipient | ML-KEM key | ML-DSA, which only signs |
| Encrypting data at rest | Symmetric key | Either post-quantum type |

### Exam cues

- If the question says long-lived firmware or document signing, think ML-DSA, because those signatures are hard to replace later.
- If the question says sign a large file, think `EXTERNAL_MU`, because a raw message is limited in size.
- If the question says verify without calling AWS, think download the public key.
- If the question says rotate the signing key automatically, think manual rotation, because asymmetric keys do not support it.

### Remember

- ML-DSA: `ML_DSA_44`, `ML_DSA_65`, `ML_DSA_87`; algorithm `ML_DSA_SHAKE_256`.
- `RAW` limit 4 KB; `EXTERNAL_MU` for longer messages.
- Signatures are 2,420 to 4,627 bytes.
- ML-KEM yields a 32-byte shared secret.

> **Trap:** ML-KEM is not a signature algorithm and not a way to encrypt bulk data directly.
