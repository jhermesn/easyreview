---
title: Key types, data key reuse and grant limits
level: professional
order: 105
facts:
  - id: generate-data-key-pair
    text: GenerateDataKeyPair requires a symmetric encryption KMS key and cannot use an asymmetric key or a key in a custom key store.
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKeyPair.html
  - id: cache-security-thresholds
    text: "The AWS Encryption SDK caching cryptographic materials manager requires a maximum cache-entry age and also enforces message-count and byte-count limits, which use defaults unless configured."
    source: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/thresholds.html
  - id: decrypt-key-identification
    text: "For symmetric ciphertext created by KMS, Decrypt can recover the key identifier from ciphertext metadata, but specifying the intended key is recommended and kms:Decrypt authorization is still required."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_Decrypt.html#KMS-Decrypt-request-KeyId
  - id: public-key-download
    text: "Downloading an asymmetric KMS public key through GetPublicKey requires kms:GetPublicKey permission; the downloaded key can be shared for compatible operations outside KMS."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_GetPublicKey.html
  - id: ecc-key-agreement
    text: "A NIST elliptic-curve KMS key pair configured for KEY_AGREEMENT can derive a shared secret using the peer public key; ECC is not limited to digital signatures."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_DeriveSharedSecret.html
  - id: key-type-and-usage
    text: "KeySpec selects KMS key material and KeyUsage selects its allowed purpose; both are fixed at creation, so an RSA key serves encryption/decryption or signing/verification, not both."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html#KMS-CreateKey-request-KeyUsage
  - id: data-key-caching
    text: "The AWS Encryption SDK normally creates a new data key for each encryption operation. Optional data key caching reuses keys to reduce KMS requests, latency, and cost; use it only when the benefit justifies the security cost of reuse."
    source: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/data-key-caching.html
  - id: grant-purpose
    text: "A grant allows selected operations on one KMS key without editing policies, for exactly one grantee: either an IAM principal or an AWS service principal."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/grants.html#grants
  - id: grant-lifecycle
    text: "Retiring or revoking a grant removes its permissions; retirement is performed by an authorized principal specified in the grant, while revocation is typically performed by a key administrator."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/grants.html#terms-retire-grant
  - id: grant-no-expiry
    text: "KMS grants do not expire on their own; a grant that nobody retires or revokes keeps giving access to the key."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/grant-best-practices.html
cards:
  - id: kms-061
    q: Can you call GenerateDataKeyPair using a KMS key stored in an AWS KMS custom key store?
    a: No. `GenerateDataKeyPair` requires a symmetric encryption KMS key outside a custom key store.
    trap: true
    facts:
      - generate-data-key-pair
  - id: kms-064
    q: "An application uses AWS Encryption SDK data key caching to reduce AWS KMS requests. Which controls limit reuse of a cached key?"
    a: "Set a maximum cache-entry age, and configure message-count and byte-count limits as needed. Age is required; the other thresholds have defaults."
    facts: [cache-security-thresholds]
  - id: kms-065
    q: "An application omits KeyId when calling AWS KMS Decrypt on KMS-produced symmetric ciphertext. Can decryption work without identifying the key in the request?"
    a: "Yes, with kms:Decrypt permission. KMS can identify the key from the ciphertext metadata, though supplying the intended key is recommended."
    trap: true
    facts: [decrypt-key-identification]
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
  - id: kms-089
    q: "An application uses the AWS Encryption SDK without data key caching. Does each encryption operation reuse the previous data key?"
    a: "No. The SDK generates a new data key for each encryption operation by default. Caching is an optional choice that permits reuse."
    facts: [data-key-caching]
  - id: kms-078
    q: "An AWS KMS administrator must grant key access to several unrelated IAM roles. Can one grant list all those roles as grantees?"
    a: "No. Each grant has exactly one grantee, either an IAM principal or an AWS service principal. Use separate grants for separate grantees."
    facts: [grant-purpose]
  - id: kms-083
    q: "An AWS KMS service grant is no longer needed after a task finishes. How do grant retirement and revocation differ?"
    a: "Both remove the grant and its permissions. A principal specified in the grant retires it; an authorized key administrator typically revokes it."
    facts: [grant-lifecycle]
  - id: kms-128
    q: "A KMS grant was created for a one-day job a year ago and nobody touched it. Does it still give access to the key?"
    a: "Yes. Grants do not expire on their own.\nRetire or revoke a grant when its task ends."
    trap: true
    facts: [grant-no-expiry]
---
A few KMS details decide whether a design works: which key type each API accepts, how long the Encryption SDK reuses a data key, how Decrypt finds its key, and how grants end. Each is fixed by a rule that is easy to assume wrongly.

### How it works

1. Pick the key type at creation. `KeySpec` selects the key material and `KeyUsage` selects the allowed purpose. Both are fixed afterward, so an RSA key serves either encryption/decryption or signing/verification, never both. A NIST elliptic-curve key pair set to `KEY_AGREEMENT` derives a shared secret with a peer public key, so ECC is not only for signatures.
2. Match the API to the key. `GenerateDataKeyPair` needs a symmetric encryption KMS key. It cannot use an asymmetric key or a key in a custom key store.
3. Share an asymmetric public key by calling `GetPublicKey`, which needs `kms:GetPublicKey`. The downloaded key can be used outside KMS for compatible operations.
4. For symmetric ciphertext that KMS produced, `Decrypt` can recover the key identifier from the ciphertext metadata. Naming the intended key is still recommended, and the caller needs `kms:Decrypt` either way.
5. The AWS Encryption SDK normally creates a new data key for every encryption operation. Optional data key caching reuses keys to cut KMS requests, latency, and cost, and is worth using only when that gain justifies the security cost of reuse.
6. When caching is on, the caching cryptographic materials manager requires a maximum cache-entry age. It also enforces message-count and byte-count limits, which use defaults unless configured.
7. A grant allows chosen operations on one KMS key without a policy edit, for exactly one grantee: an IAM principal or an AWS service principal. Several grantees need several grants. Retiring or revoking a grant removes its permissions. A principal named in the grant retires it, and a key administrator typically revokes it.

### Exam cues

- If the question says one RSA key must both encrypt and sign, think two keys, because KeyUsage cannot change after creation.
- If the question says derive a shared secret with a peer, think an elliptic-curve key with `KEY_AGREEMENT`, because that usage combines the KMS private key with the peer public key.
- If the question says generate a data key pair from a custom key store key, think it fails, because the API needs a symmetric encryption key outside a custom store.
- If the question says external verifiers need a public key, think `kms:GetPublicKey`, because the downloaded key works outside KMS.
- If the question says Decrypt omits the key ID for symmetric ciphertext produced by KMS, think it can still work with `kms:Decrypt`, because KMS reads the key from the ciphertext metadata.
- If the question says limit reuse of cached data keys, think cache-entry age plus message and byte limits, because caching trades security for fewer KMS calls.
- If the question says one grant should cover several unrelated roles, think separate grants, because a grant has one grantee.

### Remember

- Caching: maximum cache-entry age is required; message-count and byte-count limits have defaults.
- Without caching, the SDK makes a new data key for each encryption operation.
- `KeySpec` and `KeyUsage` cannot be changed after creation.
- One grantee per grant; retire and revoke both remove the permissions. A grant has no expiry.

> **Trap:** Omitting the key ID from Decrypt does not remove the permission requirement. For symmetric ciphertext produced by KMS, KMS can find the key in the ciphertext metadata, but the caller still needs `kms:Decrypt`.
