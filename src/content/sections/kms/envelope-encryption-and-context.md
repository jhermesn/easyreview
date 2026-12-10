---
title: Envelope encryption and context
level: associate
order: 20
revised:
  - date: 2026-12-10
    note: The AWS Encryption SDK generates a new data key for each encryption operation unless data key caching is enabled.
facts:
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
  - id: cache-security-thresholds
    text: "The AWS Encryption SDK caching cryptographic materials manager requires a maximum cache-entry age and also enforces message-count and byte-count limits, which use defaults unless configured."
    source: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/thresholds.html
  - id: decrypt-key-identification
    text: "For symmetric ciphertext created by KMS, Decrypt can recover the key identifier from ciphertext metadata, but specifying the intended key is recommended and kms:Decrypt authorization is still required."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_Decrypt.html#KMS-Decrypt-request-KeyId
  - id: data-key-caching
    text: "The AWS Encryption SDK normally creates a new data key for each encryption operation. Optional data key caching reuses keys to reduce KMS requests, latency, and cost; use it only when the benefit justifies the security cost of reuse."
    source: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/data-key-caching.html
  - id: public-key-download
    text: "Downloading an asymmetric KMS public key through GetPublicKey requires kms:GetPublicKey permission; the downloaded key can be shared for compatible operations outside KMS."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_GetPublicKey.html
  - id: ecc-key-agreement
    text: "A NIST elliptic-curve KMS key pair configured for KEY_AGREEMENT can derive a shared secret using the peer public key; ECC is not limited to digital signatures."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_DeriveSharedSecret.html
  - id: key-type-and-usage
    text: "KeySpec selects KMS key material and KeyUsage selects its allowed purpose; both are fixed at creation, so an RSA key serves encryption/decryption or signing/verification, not both."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html#KMS-CreateKey-request-KeyUsage
  - id: signature-verification
    text: "A KMS asymmetric digital signature uses the private key; the matching public key and signing algorithm let a verifier check message integrity and authenticity in KMS or outside it."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_Verify.html
  - id: shared-request-quota
    text: "The symmetric cryptographic request quota covers applicable operations across keys within one AWS account and Region; adding keys there does not create separate request quotas."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/requests-per-second.html#rps-shared-limit
  - id: sdk-wrapping-keys
    text: "The AWS Encryption SDK can wrap data keys with KMS keys or other supported wrapping keys, including raw AES-GCM and RSA keys; AWS KMS is not required."
    source: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/concepts.html#master-key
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
    q: An application stored a large encrypted file and its encrypted data key. How should it decrypt the file
      with AWS KMS?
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
  - id: kms-064
    q: "An application uses AWS Encryption SDK data key caching to reduce AWS KMS requests. Which controls limit reuse of a cached key?"
    a: "Set a maximum cache-entry age, and configure message-count and byte-count limits as needed. Age is required; the other thresholds have defaults."
    facts: [cache-security-thresholds]
  - id: kms-065
    q: "An application omits KeyId when calling AWS KMS Decrypt on KMS-produced symmetric ciphertext. Can decryption work without identifying the key in the request?"
    a: "Yes, with kms:Decrypt permission. KMS can identify the key from the ciphertext metadata, though supplying the intended key is recommended."
    trap: true
    facts: [decrypt-key-identification]
  - id: kms-066
    q: "An AWS Encryption SDK application is limited by frequent AWS KMS data-key requests. Which optional design can reduce those calls, and what security tradeoff does it introduce?"
    a: "Data key caching. It can reduce KMS calls, latency, and cost, but reuses data keys, so bound reuse with cache security thresholds."
    facts: [data-key-caching]
  - id: kms-067
    q: "A build system must download an asymmetric AWS KMS public key to distribute to external verifiers. Which KMS permission does the downloader need?"
    a: "`kms:GetPublicKey`. Once downloaded, the public key can be shared for compatible verification outside KMS."
    facts: [public-key-download]
  - id: kms-068
    q: "An application needs AWS KMS to derive a shared secret with a peer using a NIST elliptic-curve key pair. Which key usage should it select?"
    a: "`KEY_AGREEMENT`. DeriveSharedSecret combines the KMS private key with the peer public key."
    facts: [ecc-key-agreement]
  - id: kms-069
    q: "An application needs an RSA AWS KMS key for encryption and another for digital signatures. Can it reuse one key by changing KeyUsage after creation?"
    a: "No. Choose separate RSA keys with ENCRYPT_DECRYPT and SIGN_VERIFY. KeyUsage fixes the purpose, while KeySpec fixes the material type; neither can be changed."
    trap: true
    facts: [key-type-and-usage]
  - id: kms-070
    q: "A software distributor signs releases with an asymmetric AWS KMS key. How can customers check authenticity and detect modified releases without calling KMS?"
    a: "Verify the signature with the downloaded public key and matching signing algorithm. KMS signs with the private key; public-key verification checks authenticity and integrity."
    facts: [signature-verification]
  - id: kms-071
    q: "An application hits an AWS KMS symmetric cryptographic request quota. Will distributing its calls across more symmetric KMS keys in the same account and Region remove the bottleneck?"
    a: "No. Applicable symmetric cryptographic operations share the account-and-Region quota across keys. Reduce request volume or request a quota increase."
    trap: true
    facts: [shared-request-quota]
  - id: kms-072
    q: "An application needs AWS Encryption SDK client-side encryption while retaining wrapping keys outside AWS KMS. Is a KMS key mandatory?"
    a: "No. The SDK supports other wrapping keys, including raw AES-GCM and RSA keys. The application must protect and manage those keys."
    trap: true
    facts: [sdk-wrapping-keys]
  - id: kms-089
    q: "An application uses the AWS Encryption SDK without data key caching. Does each encryption operation reuse the previous data key?"
    a: "No. The SDK generates a new data key for each encryption operation by default. Caching is an optional choice that permits reuse."
    facts: [data-key-caching]
---
Envelope encryption protects data with a data key and protects that data key with a KMS key. A data key is a symmetric key, one secret used for both encryption and decryption. The file stays in the application; KMS protects the smaller key.

### How it works

1. Call `GenerateDataKey` with a symmetric encryption KMS key. The normal response includes the data key in plaintext, its readable form, and an encrypted copy.
2. Encrypt application data locally with the plaintext data key. The encrypted result is ciphertext. Remove the plaintext key from memory after use.
3. Store the encrypted data key alongside the ciphertext. KMS does not store or track those data keys for the application.
4. To read the data, send the encrypted data key to KMS `Decrypt`. If encryption context was supplied, provide exactly the same key-value pairs, including case.
5. Use the returned plaintext data key to decrypt the application data locally, then erase the key from memory again.

Encryption context is optional non-secret key-value information authenticated with symmetric-key ciphertext. It binds meaning to the encrypted value: changing or omitting the original context prevents decryption. Context can also limit access in policies and grants. It appears in plaintext in CloudTrail, so keep secrets out of it.

Choose a symmetric KMS key for data encryption through integrated AWS services. For asymmetric keys, choose the key type and usage at creation: `KeySpec` selects the material, and `KeyUsage` fixes the purpose. An RSA key handles encryption/decryption or signing/verification. A NIST elliptic-curve key configured for `KEY_AGREEMENT` can derive a shared secret with a peer.

For signatures, KMS uses the private signing key. A verifier checks authenticity and integrity with the matching public key and signing algorithm, either in KMS or externally. Downloading the public key requires `kms:GetPublicKey`; recipients can then use the shared public key outside KMS.

For symmetric ciphertext created by KMS, `Decrypt` can identify the key from ciphertext metadata. Providing the intended key is recommended, and the caller still needs `kms:Decrypt` permission.

The AWS Encryption SDK supports client-side envelope encryption with KMS wrapping keys or other supported keys, including raw AES-GCM and RSA keys. A wrapping key protects a data key. By default, the SDK generates a new data key for each encryption operation. Optional data key caching reduces KMS calls, latency, and cost by reusing keys. Its caching cryptographic materials manager requires a maximum cache-entry age and enforces message-count and byte-count limits; the latter use defaults unless configured. Use caching only when its benefits justify key reuse.

Applicable symmetric cryptographic operations share a request quota across keys in each account and Region. Creating more keys in the same account and Region does not provide separate quotas; reduce calls or request a quota increase.

### Exam cues

- If the question says encrypt a large file, think envelope encryption, because symmetric KMS `Encrypt` accepts only 4096 plaintext bytes.
- If the question says decrypt is authorized but fails after context changes, think an exact context mismatch, because context is authenticated with the ciphertext.
- If the question says partners lack AWS credentials but need to encrypt, think an asymmetric public key, because they can encrypt outside AWS while the private key stays in KMS.

### Remember

- `GenerateDataKey`: plaintext data key plus encrypted copy in a normal response.
- Keep the encrypted data key; erase its plaintext after local use.
- Symmetric `Encrypt`: 4096 bytes; asymmetric limits depend on the algorithm and key type.
- Encryption context works with symmetric encryption keys, not asymmetric or HMAC keys.

> **Trap:** Encryption context is not a secret channel. CloudTrail logs it in plaintext.
