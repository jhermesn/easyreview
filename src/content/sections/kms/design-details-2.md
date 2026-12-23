---
title: Data-key retrieval and service conditions
level: associate
order: 135
facts:
  - id: encrypted-data-key
    text: GenerateDataKeyWithoutPlaintext returns an encrypted data key without a plaintext copy; KMS Decrypt can recover the plaintext key later.
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKeyWithoutPlaintext.html
  - id: root-key
    text: In envelope encryption, the root key is the top-level key encryption key that remains in plaintext to permit decryption.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html#enveloping
  - id: via-service
    text: The kms:ViaService condition can limit KMS key operations to requests through a named AWS service in a specified Region.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/conditions-kms.html#conditions-kms-via-service
  - id: generate-permission
    text: "GenerateDataKey needs the kms:GenerateDataKey permission on the KMS key; kms:Encrypt does not cover it."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html
  - id: iam-enabled
    text: "An IAM policy can allow a KMS operation only when the key policy enables IAM policies for the account."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
cards:
  - id: kms-090
    q: Which AWS KMS operation creates an encrypted data key without returning its plaintext copy?
    a: GenerateDataKeyWithoutPlaintext. Call Decrypt later when the plaintext key is needed.
    facts: [encrypted-data-key]
  - id: kms-092
    q: What role does the root key play in an envelope encryption hierarchy using AWS KMS?
    a: It is the top-level key encryption key, available in plaintext to permit decryption.
    facts: [root-key]
  - id: kms-093
    q: How can a key policy limit AWS KMS key use to requests made through Amazon EC2 in a particular Region?
    a: Use the kms:ViaService condition with the Regional EC2 service name.
    facts: [via-service]
  - id: kms-127
    q: "A client encrypts files with AWS KMS envelope encryption. Its role is allowed `kms:Encrypt` and `kms:Decrypt`, but the first call fails. Which permission is missing?"
    a: "`kms:GenerateDataKey`.\nThe key policy must allow it directly or let an IAM policy grant it."
    trap: true
    facts: [generate-permission, iam-enabled]
---
AWS KMS can return an encrypted data key without its plaintext copy, and a key policy can limit operations to requests through a named AWS service. In envelope encryption, a root key sits at the top of the key hierarchy and remains in plaintext so protected keys can be decrypted.

### How it works

1. Call `GenerateDataKeyWithoutPlaintext` to receive an encrypted data key without a plaintext copy.
2. When the plaintext data key is needed, call KMS `Decrypt` with the encrypted key to recover it.
3. In an envelope encryption hierarchy, the root key is the top-level key encryption key and remains in plaintext to permit decryption.
4. Use the `kms:ViaService` condition in a key policy to limit KMS key operations to requests through a named AWS service in a specified Region.

### Exam cues

- If the question says create a data key without returning plaintext, think `GenerateDataKeyWithoutPlaintext`, because KMS can recover the plaintext later with `Decrypt`.
- If the question says identify the top-level key encryption key in envelope encryption, think root key, because it remains in plaintext to permit decryption.
- If the question says limit key use to requests through a service in a Region, think `kms:ViaService`, because it scopes KMS key operations to that service and Region.

### Remember

- `GenerateDataKeyWithoutPlaintext` returns an encrypted data key; KMS `Decrypt` can recover the plaintext key later.
- The root key is the top-level key encryption key and remains in plaintext.
- `kms:ViaService` names the service and Region for allowed requests.
- Envelope encryption clients need `kms:GenerateDataKey` to write and `kms:Decrypt` to read.

> **Trap:** `GenerateDataKeyWithoutPlaintext` does not return a plaintext data key. Call KMS `Decrypt` when the plaintext key is needed.
