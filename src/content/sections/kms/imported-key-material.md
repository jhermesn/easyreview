---
title: Imported key material
level: associate
order: 95
facts:
  - id: you-generate
    text: With imported key material you generate the key material yourself, and AWS KMS does not keep it as durable as key material that KMS generates.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/importing-keys-considerations.html
  - id: delete-expire
    text: Imported key material can be deleted or set to expire, which makes the KMS key unusable until you reimport the same key material.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/importing-keys-considerations.html
  - id: origin
    text: A KMS key for imported material has origin EXTERNAL, and the origin cannot be changed to KMS-generated material or the reverse.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/importing-keys-considerations.html
  - id: no-auto-rotate
    text: Automatic key rotation cannot be enabled for a KMS key with imported key material, but you can rotate it manually.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/importing-keys-considerations.html
  - id: on-demand
    text: "For an EXTERNAL symmetric KMS key, on-demand rotation lets you make newly imported material current for encryption and decryption. Previous material remains available for decryption only."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/importing-keys-considerations.html
  - id: no-export
    text: AWS KMS can't hand back key material you imported in any form, so you must keep your own copy of it.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/importing-keys-considerations.html#importing-keys-considerations
  - id: supported-import-types
    text: "KMS accepts imported material for symmetric encryption keys, HMAC keys, and supported asymmetric keys; ML-DSA and ML-KEM keys cannot use imported material."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/importing-keys.html
  - id: symmetric-ciphertext-binding
    text: "KMS symmetric ciphertext is tied to its encrypting KMS key: a separate key with the same imported bytes cannot decrypt it, and a copy of the material cannot decrypt it outside KMS."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/importing-keys-considerations.html
cards:
  - id: kms-051
    q: A compliance rule requires the company to generate its own key material and be able to make a KMS key unusable immediately. What should the team use?
    a: A KMS key with imported key material (origin EXTERNAL). Deleting the material makes the key unusable until the same material is reimported.
    facts: [you-generate, delete-expire, origin]
  - id: kms-052
    q: Can automatic rotation be enabled on a KMS key whose key material was imported?
    a: No. Rotate it manually, or use on-demand rotation for symmetric encryption keys.
    trap: true
    facts: [no-auto-rotate, on-demand]
  - id: kms-053
    q: Imported key material in a KMS key expired. How is the key restored?
    a: Reimport the same key material.
    facts: [delete-expire]
  - id: kms-054
    q: Can an existing KMS key with KMS-generated material be converted to use imported material?
    a: No. The origin cannot be changed.
    facts: [origin]
  - id: kms-060
    q: A team imported its own key material into an AWS KMS key. Can it export that material from KMS later as a backup?
    a: No. KMS never returns imported key material, so the team must keep its own copy outside KMS.
    facts: [no-export]
  - id: kms-084
    q: "A team imports key material into AWS KMS and sets it to expire. What happens when the material expires, and how can the team restore the key?"
    a: "The KMS key becomes unusable. Reimport the same key material to restore it, so keep a copy outside KMS."
    facts: [delete-expire, no-export]
  - id: kms-085
    q: "A team backs up imported symmetric AWS KMS material and imports the same bytes into an unrelated KMS key. Can that key or the external backup decrypt the original KMS ciphertext?"
    a: "No. Symmetric KMS ciphertext is bound to its original KMS key and is not portable to an unrelated key or an external decryptor."
    trap: true
    facts: [symmetric-ciphertext-binding]
revised:
  - date: 2026-12-14
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [kms-084]
---
Imported key material lets you bring your own key bytes into a KMS key. You gain control over the material and take on responsibility for its availability.

### How it works

1. Create a KMS key with origin EXTERNAL.
2. Download the wrapping public key and import token.
3. Wrap your key material and import it, optionally with an expiration.
4. To rotate a symmetric key, import new material and use on-demand rotation.

Importing is available for symmetric encryption, HMAC, and supported asymmetric keys; ML-DSA and ML-KEM keys are excluded. Symmetric KMS ciphertext remains bound to its encrypting key. Importing the same bytes into an unrelated key cannot recover that ciphertext, and keeping an external copy of the bytes does not allow decryption outside KMS.

### Exam cues

- If the question says bring your own key material, think origin EXTERNAL.
- If the question says make the key unusable immediately, think deleting the imported material.
- If the question says automatic rotation for imported material, think no, manual or on-demand.

### Remember

- You keep the original, because KMS durability is lower for imported material.
- Reimport the same material to restore a key.
- Key material cannot be exported from KMS.

> **Trap:** Origin cannot be changed in either direction.
