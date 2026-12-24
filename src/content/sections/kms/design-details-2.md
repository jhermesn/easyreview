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
  - id: throttle-backoff
    text: AWS KMS throttles requests above the account and Region quota; reduce the call rate and retry with backoff.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/throttling.html
  - id: caching-fit
    text: Data key caching in the AWS Encryption SDK lowers the number of KMS calls by reusing data keys, within security thresholds that limit the reuse.
    source: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/data-key-caching.html
  - id: describe-key
    text: Reading key metadata with DescribeKey needs the kms:DescribeKey permission; a permission to encrypt or decrypt does not include it.
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html
  - id: new-grant-token
    text: A new KMS grant can take a short time to become effective; a request that carries its grant token can use it immediately.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/using-grant-token.html
  - id: retire-who
    text: RetireGrant can be called by the retiring principal of the grant, by the grantee if the grant allows it, by the account in which the grant was created or by a principal with delegated permission.
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_RetireGrant.html
  - id: policy-resource-star
    text: In a KMS key policy, Principal names who gets access, and Resource "*" means only the key that the policy is attached to.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-overview.html
  - id: keyrings
    text: The AWS Encryption SDK encrypts in the application with data keys that a keyring, for example of KMS keys, protects; its language versions can decrypt each other's data.
    source: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/introduction.html
  - id: replica-account
    text: A KMS multi-Region replica key is always in the same AWS account as its primary key.
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_ReplicateKey.html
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
  - id: kms-129
    q: An application creates a KMS grant, uses it at once and gets AccessDeniedException. A minute later it works. What avoids the error?
    a: "Send the grant token with the first requests.\nThe token works before the grant has spread through KMS."
    facts: [new-grant-token]
  - id: kms-130
    q: "An AWS KMS key policy has `Resource: \"*\"`. Does it give access to all keys in the account?"
    a: No. In a key policy it means only the key that the policy is attached to.
    trap: true
    facts: [policy-resource-star]
  - id: kms-131
    q: An application that encrypts thousands of small files gets ThrottlingException from AWS KMS. What are the two fixes in the code?
    a: "Retry with backoff, and reuse data keys with data key caching in the AWS Encryption SDK.\nSet limits on the reuse, because it lowers security."
    facts: [throttle-backoff, caching-fit]
  - id: kms-132
    q: A role can encrypt and decrypt with a KMS key, but a script fails when it reads the key state. Which permission is missing?
    a: "`kms:DescribeKey`."
    facts: [describe-key]
  - id: kms-133
    q: A service creates KMS grants for workers. Can it also retire them because it created them?
    a: Not automatically. It must be the retiring principal of the grant or have a delegated permission.
    trap: true
    facts: [retire-who]
  - id: kms-134
    q: A Java service encrypts data with the AWS Encryption SDK, and a Python service must decrypt it. Does this work?
    a: "Yes. The language versions are compatible when both use compatible keyrings.\nOther encryption libraries cannot read the format."
    facts: [keyrings]
  - id: kms-135
    q: Can AWS KMS create a multi-Region replica key in another account for a partner?
    a: "No. Replicas stay in the account of the primary key.\nGive the partner access through the key policy."
    facts: [replica-account]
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
- If the question says KMS throttling, think backoff and data key caching, because both lower the request rate.
- If the question says a grant fails right after creation, think the grant token, because the grant may not be effective yet.

### Remember

- `GenerateDataKeyWithoutPlaintext` returns an encrypted data key; KMS `Decrypt` can recover the plaintext key later.
- The root key is the top-level key encryption key and remains in plaintext.
- `kms:ViaService` names the service and Region for allowed requests.
- Envelope encryption clients need `kms:GenerateDataKey` to write and `kms:Decrypt` to read.

> **Trap:** `GenerateDataKeyWithoutPlaintext` does not return a plaintext data key. Call KMS `Decrypt` when the plaintext key is needed.
