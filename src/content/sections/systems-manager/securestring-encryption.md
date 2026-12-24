---
title: SecureString encryption
level: associate
order: 140
facts:
  - id: secure-value
    text: SecureString encrypts the parameter value.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/param-create-cli.html#param-create-cli-securestring
  - id: secure-value-plaintext
    text: SecureString parameter names and descriptions remain plaintext.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/param-create-cli.html#param-create-cli-securestring
  - id: secure-key
    text: Parameter Store supports symmetric KMS encryption keys, not asymmetric keys.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html#secure-string-parameter-kms-encryption
  - id: secure-default
    text: SecureString uses the AWS managed aws/ssm key if no KMS key is specified.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html#kms-encryption-securestring-standard
  - id: secure-read
    text: GetParameter with WithDecryption true returns the decrypted plaintext value.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html#parameter-policy-kms-encryption
  - id: secure-read-permissions
    text: Reading decrypted SecureString values requires parameter retrieval permission and kms:Decrypt.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html#parameter-policy-kms-encryption
  - id: secure-write
    text: Standard SecureString encryption requires kms:Encrypt.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html#parameter-policy-kms-encryption
  - id: secure-write-advanced
    text: Advanced SecureString encryption requires kms:GenerateDataKey.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html#parameter-policy-kms-encryption
  - id: secure-custom
    text: The aws/ssm key policy cannot be changed; use a customer managed key for custom key access
      controls.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html#parameter-policy-kms-encryption
  - id: secure-share
    text: Sharing a SecureString across accounts requires an advanced parameter and a customer managed
      KMS key shared separately with consumers.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-shared-parameters.html#prereqs
  - id: term-symmetric-key
    text: "Symmetric key: A cryptographic key that uses the same secret material to encrypt and decrypt."
    source: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/concepts.html#symmetric-key-encryption
  - id: term-envelope-encryption
    text: "Envelope encryption: Encryption where a data key protects the value and a KMS key protects
      that data key."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html#secure-string-parameter-kms-encryption
  - id: history-not-audit
    text: "Parameter history in Parameter Store shows the details and values of all versions of a parameter."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-versions.html
  - id: decrypt-audit
    text: "AWS CloudTrail records calls to AWS KMS, including the Decrypt calls that AWS services make on your behalf."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/logging-using-cloudtrail.html
  - id: shared-read-only
    text: "Accounts that receive a shared Parameter Store parameter get read-only access and can't update or delete it."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-shared-parameters.html
  - id: shared-full-arn
    text: "To read a parameter shared from another account, GetParameter must be given the full parameter ARN."
    source: https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_GetParameter.html
diagrams:
  - id: ssm-securestring-read
    title: A decrypted read also needs permission to use the KMS key
    width: 940
    height: 190
    nodes:
      - id: n0
        label: Caller
        sub: GetParameter
        icon: res-client
        tone: user
        x: 25
        y: 45
        w: 270
        h: 86
      - id: n1
        label: Parameter Store
        sub: WithDecryption true
        icon: res-systems-manager-parameter-store
        tone: mgmt
        x: 335
        y: 45
        w: 270
        h: 86
      - id: n2
        label: KMS
        sub: Decrypt authorization
        icon: key-management-service
        tone: security
        x: 645
        y: 45
        w: 270
        h: 86
    edges:
      - from: n0
        to: n1
        step: 1
      - from: n1
        to: n2
        step: 2
    steps:
      - The caller requests the SecureString with WithDecryption and parameter retrieval permission.
      - Parameter Store uses KMS decryption on behalf of the caller; kms:Decrypt must also be
        allowed.
cards:
  - id: systems-manager-006
    q: How is a Systems Manager Parameter Store SecureString encrypted, and what permissions does a
      reader need?
    a: Use a symmetric KMS key, defaulting to aws/ssm. A reader requests WithDecryption and needs
      permission to retrieve the parameter and kms:Decrypt. Use a customer managed key for custom
      key-policy controls.
    facts:
      - secure-key
      - secure-default
      - secure-read
      - secure-read-permissions
      - secure-custom
  - id: systems-manager-075
    q: An application can retrieve a Systems Manager SecureString but gets AccessDenied when requesting
      plaintext. What should the team check?
    a: Check kms:Decrypt access to the parameter encryption key in addition to parameter retrieval
      permission.
    facts:
      - secure-read
      - secure-read-permissions
  - id: systems-manager-076
    q: A team needs to share a Systems Manager SecureString with another account. Can it use the default
      aws/ssm key?
    a: No. Use an advanced parameter with a customer managed KMS key and grant consumers access to that
      key separately.
    trap: true
    facts:
      - secure-share
  - id: systems-manager-168
    q: "Who decrypted a Parameter Store SecureString last week? Does the parameter history show it?"
    a: "No. History shows the versions of the parameter.\nLook for AWS KMS `Decrypt` events in AWS CloudTrail."
    trap: true
    facts: [history-not-audit, decrypt-audit]
  - id: systems-manager-169
    q: "An application reads a Parameter Store parameter that another account shares with it. How does it name the parameter, and can it change the value?"
    a: "It passes the full parameter ARN to `GetParameter`.\nAccess is read-only, so only the owner account can update the value."
    facts: [shared-full-arn, shared-read-only]
---
A SecureString is a Parameter Store value encrypted with a symmetric AWS KMS key, a key that uses the same secret material to encrypt and decrypt. The parameter name and description remain readable.

### How it works

1. Choose the default AWS managed `aws/ssm` key or a customer managed key, whose policy you control.
2. Writing a standard `SecureString` requires `kms:Encrypt`; writing an advanced `SecureString` requires `kms:GenerateDataKey`.
3. Retrieve with `GetParameter` and `WithDecryption: true` when plaintext is needed. Authorize both parameter retrieval and `kms:Decrypt`.

### Exam cues

- If the question says parameter retrieval works but decryption fails, think KMS permissions, because retrieval and decryption are separate permissions.
- If the question says custom key policy or cross-account SecureString sharing is required, think a customer managed key, because the `aws/ssm` key policy cannot be changed.

### Remember

- Only symmetric KMS encryption keys are supported.
- Standard writes need `kms:Encrypt`; advanced writes need `kms:GenerateDataKey`; decrypted reads need `kms:Decrypt`.
- Cross-account SecureString sharing requires an advanced parameter and separate customer managed key access.
- Shared parameters: read-only for the consumer, addressed by full ARN.
- Parameter history lists versions; AWS CloudTrail lists `Decrypt` calls.

> **Trap:** Encrypting a SecureString does not hide its parameter name or description.
