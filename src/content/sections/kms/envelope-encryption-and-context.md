---
title: Envelope encryption and context
level: associate
order: 20
revised:
  - date: 2026-12-10
    note: The AWS Encryption SDK generates a new data key for each encryption operation unless data key caching is enabled.
facts:
  - id: key-types
    text: AWS KMS provides symmetric encryption keys and asymmetric keys for supported cryptographic operations.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html
  - id: random-bytes
    text: The KMS GenerateRandom operation returns a cryptographically secure random byte string.
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateRandom.html
  - id: data-key
    text: A data key is a symmetric key used outside KMS to encrypt application data.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/data-keys.html
  - id: generate-copies
    text: GenerateDataKey normally returns a plaintext data key and a copy encrypted under a specified symmetric
      encryption KMS key.
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html
  - id: local-encrypt
    text: The application encrypts data locally with the plaintext data key and removes that key from memory after
      use.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/data-keys.html
  - id: store-wrapped
    text: Store the encrypted data key with the encrypted application data.
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html
  - id: local-decrypt
    text: Call KMS Decrypt on the encrypted data key, decrypt data locally with the returned plaintext key, then
      erase the plaintext key.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/data-keys.html
  - id: kms-no-data-store
    text: KMS does not store, manage, or track the application data keys it generates.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/data-keys.html
  - id: encrypt-limit
    text: Encrypt with SYMMETRIC_DEFAULT supports at most 4096 bytes of plaintext.
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html
  - id: asymmetric-limit
    text: The Encrypt plaintext limit for asymmetric encryption keys depends on the selected key type and
      algorithm.
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html
  - id: context-definition
    text: Encryption context is optional non-secret key-value data authenticated with symmetric-key ciphertext.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/encrypt_context.html
  - id: context-match
    text: Decrypting a ciphertext or encrypted data key requires the same encryption context used during
      encryption, with exact case-sensitive matching.
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html
  - id: context-logs
    text: Encryption context is not encrypted and appears in plaintext in CloudTrail logs.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/encrypt_context.html
  - id: context-policy
    text: Encryption context can restrict access through policy conditions and grant constraints.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/encrypt_context.html
  - id: context-key-types
    text: Asymmetric and HMAC KMS operations do not support encryption context.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/encrypt_context.html
  - id: asymmetric-outside
    text: "With an asymmetric KMS key, the private key never leaves KMS, while the public key can be downloaded so users who cannot call KMS encrypt data outside AWS."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html#symmetric-asymmetric
  - id: service-encryption-key
    text: "For data encryption through an AWS service integrated with KMS, select a symmetric encryption KMS key; those integrations do not support asymmetric KMS keys."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html#symmetric-asymmetric
  - id: shared-request-quota
    text: "The symmetric cryptographic request quota covers applicable operations across keys within one AWS account and Region; adding keys there does not create separate request quotas."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/requests-per-second.html#rps-shared-limit
diagrams:
  - id: kms-envelope-encryption
    title: Encrypt locally and retain only the encrypted data key
    width: 1130
    height: 200
    nodes:
      - id: app
        label: Application
        sub: requests a data key
        icon: res-generic-application
        x: 30
        y: 60
        w: 200
        h: 86
        tone: user
      - id: kms
        label: AWS KMS
        sub: returns both key copies
        icon: key-management-service
        x: 320
        y: 60
        w: 200
        h: 86
        tone: security
      - id: encrypt
        label: Application
        sub: encrypts data locally
        icon: res-generic-application
        x: 610
        y: 60
        w: 200
        h: 86
        tone: user
      - id: stored
        label: Stored data
        sub: ciphertext + wrapped key
        icon: res-identity-access-management-encrypted-data
        x: 900
        y: 60
        w: 200
        h: 86
        tone: security
    edges:
      - from: app
        to: kms
        step: 1
        label: request
      - from: kms
        to: encrypt
        step: 2
        label: data key
      - from: encrypt
        to: stored
        step: 3
        label: store
    steps:
      - The application calls GenerateDataKey under a symmetric encryption KMS key.
      - KMS returns plaintext and encrypted copies; the application encrypts locally and erases the plaintext
        key.
      - The application stores ciphertext alongside the encrypted data key.
  - id: kms-envelope-decryption
    title: Recover the data key before decrypting local data
    width: 840
    height: 200
    nodes:
      - id: key
        label: Encrypted key
        sub: stored beside ciphertext
        icon: res-identity-access-management-encrypted-data
        x: 30
        y: 60
        w: 200
        h: 86
        tone: security
      - id: kms
        label: AWS KMS
        sub: Decrypt with context
        icon: key-management-service
        x: 320
        y: 60
        w: 200
        h: 86
        tone: security
      - id: app
        label: Application
        sub: decrypts data locally
        icon: res-generic-application
        x: 610
        y: 60
        w: 200
        h: 86
        tone: user
    edges:
      - from: key
        to: kms
        step: 1
      - from: kms
        to: app
        step: 2
    steps:
      - The application sends the encrypted data key and original encryption context to KMS Decrypt.
      - KMS returns the plaintext data key for local decryption; the application erases it after use.
cards:
  - id: kms-094
    q: Which key types does AWS KMS provide for supported cryptographic operations?
    a: Symmetric encryption KMS keys and asymmetric KMS keys.
    facts: [key-types]
  - id: kms-091
    q: What does the AWS KMS GenerateRandom operation return?
    a: A cryptographically secure string of random bytes.
    facts: [random-bytes]
  - id: kms-005
    q: An application must encrypt a large file that exceeds AWS KMS Encrypt capacity. What design fits?
    a: "Use envelope encryption: call `GenerateDataKey`, encrypt locally with its plaintext data key, erase that
      key, and store the encrypted data key with the ciphertext. Symmetric `Encrypt` supports only 4096
      plaintext bytes."
    facts:
      - generate-copies
      - local-encrypt
      - store-wrapped
      - encrypt-limit
  - id: kms-006
    q: What is AWS KMS encryption context and what must a decrypting caller supply?
    a: Non-secret key-value data authenticated with the ciphertext. Supply exactly the original context, including
      case. It can restrict policies and grants and is visible in CloudTrail.
    facts:
      - context-definition
      - context-match
      - context-policy
      - context-logs
  - id: kms-019
    q: A team wants to put a secret identifier value in AWS KMS encryption context to hide it from logs. What
      should it do?
    a: Keep sensitive values out of the context. It is not encrypted and appears in plaintext in CloudTrail logs.
    trap: true
    facts:
      - context-logs
  - id: kms-020
    q: What steps decrypt application data protected with AWS KMS envelope encryption?
    a: Send the encrypted data key to KMS `Decrypt`, using the original context if one was supplied. Use the
      returned plaintext data key locally, then erase it.
    facts:
      - local-decrypt
      - context-match
  - id: kms-047
    q: "Partners without AWS credentials must encrypt files that only your application can decrypt. Which KMS key type fits?"
    a: "An asymmetric KMS key. Partners encrypt with the downloaded public key; decryption happens in KMS with the private key, which never leaves it."
    facts: [asymmetric-outside]
  - id: kms-063
    q: "An application stores data in an AWS service integrated with AWS KMS for encryption at rest. Should it choose a symmetric or asymmetric KMS key?"
    a: "A symmetric encryption KMS key. AWS service integrations for data encryption do not support asymmetric KMS keys."
    facts: [service-encryption-key]
  - id: kms-071
    q: "An application hits an AWS KMS symmetric cryptographic request quota. Will distributing its calls across more symmetric KMS keys in the same account and Region remove the bottleneck?"
    a: "No. Applicable symmetric cryptographic operations share the account-and-Region quota across keys. Reduce request volume or request a quota increase."
    trap: true
    facts: [shared-request-quota]
---
Envelope encryption protects data with a data key and protects that data key with a KMS key. A data key is a symmetric key, one secret used for both encryption and decryption. The file stays in the application; KMS protects the smaller key.

### How it works

1. Call `GenerateDataKey` with a symmetric encryption KMS key. The normal response includes the data key in plaintext, its readable form, and an encrypted copy.
2. Encrypt application data locally with the plaintext data key. The encrypted result is ciphertext. Remove the plaintext key from memory after use.
3. Store the encrypted data key alongside the ciphertext. KMS does not store or track those data keys for the application.
4. To read the data, send the encrypted data key to KMS `Decrypt`. If encryption context was supplied, provide exactly the same key-value pairs, including case.
5. Use the returned plaintext data key to decrypt the application data locally, then erase the key from memory again.

Encryption context is optional non-secret key-value information authenticated with symmetric-key ciphertext. It binds meaning to the encrypted value: changing or omitting the original context prevents decryption. Context can also limit access in policies and grants. It appears in plaintext in CloudTrail, so keep secrets out of it.

Choose a symmetric KMS key for data encryption through integrated AWS services, because those integrations do not support asymmetric KMS keys.

Applicable symmetric cryptographic operations share a request quota across keys in each account and Region. Creating more keys in the same account and Region does not provide separate quotas; reduce calls or request a quota increase.

### Exam cues

- If the question says choose a KMS key type, think symmetric or asymmetric, because KMS supports both for suitable operations.
- If the question says obtain random bytes from KMS, think GenerateRandom, because it returns a cryptographically secure byte string.
- If the question says encrypt a large file, think envelope encryption, because symmetric KMS `Encrypt` accepts only 4096 plaintext bytes.
- If the question says decrypt is authorized but fails after context changes, think an exact context mismatch, because context is authenticated with the ciphertext.
- If the question says partners lack AWS credentials but need to encrypt, think an asymmetric public key, because they can encrypt outside AWS while the private key stays in KMS.

### Remember

- `GenerateDataKey`: plaintext data key plus encrypted copy in a normal response.
- Keep the encrypted data key; erase its plaintext after local use.
- Symmetric `Encrypt`: 4096 bytes; asymmetric limits depend on the algorithm and key type.
- Encryption context works with symmetric encryption keys, not asymmetric or HMAC keys.

> **Trap:** Encryption context is not a secret channel. CloudTrail logs it in plaintext.
