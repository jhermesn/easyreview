---
title: "PLACEHOLDER systems-manager/operations-in-depth-2"
level: professional
order: 200
facts:
  - id: hierarchies
    text: "Parameter Store names can form hierarchies of up to 15 levels separated by forward slashes, and GetParametersByPath returns all parameters under a chosen level."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-hierarchies.html#ps-hierarchy-queries
  - id: parameter-tier
    text: A standard parameter can become advanced; an advanced parameter cannot be changed back to
      standard.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html#parameter-store-tiers-limitations
  - id: secure-standard
    text: Standard SecureString values are encrypted directly with KMS Encrypt.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html#kms-encryption-securestring-standard
  - id: secure-advanced
    text: Advanced SecureString uses the AWS Encryption SDK and envelope encryption, with a data key
      encrypting the value and a KMS key encrypting the data key.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html#secure-string-parameter-kms-encryption
  - id: secure-reference
    text: Parameter Store can retrieve Secrets Manager secrets through names beginning
      /aws/reference/secretsmanager/.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/integration-ps-secretsmanager.html#integration-ps-secretsmanager
  - id: secure-reference-apis
    text: Secrets Manager references support GetParameter and GetParameters, but not GetParametersByPath.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/integration-ps-secretsmanager.html#integration-ps-secretsmanager-restrictions
  - id: secure-reference-apis-history
    text: Secrets Manager references do not support Parameter Store version history.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/integration-ps-secretsmanager.html#integration-ps-secretsmanager-restrictions
  - id: secure-reference-auth
    text: Parameter Store Secrets Manager references honor the secret access policies and do not retain
      the secret data or metadata.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/integration-ps-secretsmanager.html#integration-ps-secretsmanager-restrictions
cards:
  - id: systems-manager-071
    q: How many levels can an AWS Systems Manager Parameter Store hierarchy contain?
    a: Up to 15 levels, separated by forward slashes.
    facts: [hierarchies]
  - id: systems-manager-030
    q: Can a Systems Manager Parameter Store advanced parameter be changed to standard after its value
      becomes smaller?
    a: No. Standard can be upgraded to advanced, but an advanced parameter cannot be downgraded.
    trap: true
    facts:
      - parameter-tier
  - id: systems-manager-077
    q: How do standard and advanced Systems Manager SecureString encryption differ?
    a: "Standard values use KMS Encrypt directly. Advanced values use envelope encryption: a data key
      encrypts the value and a KMS key protects that data key."
    facts:
      - secure-standard
      - secure-advanced
  - id: systems-manager-078
    q: An application already reads Systems Manager parameters but needs a Secrets Manager secret. How
      can it retrieve the secret through that interface?
    a: Use GetParameter or GetParameters with /aws/reference/secretsmanager/ followed by the secret
      name. Secret access policies still apply; GetParametersByPath and Parameter Store history are
      unsupported for these references.
    facts:
      - secure-reference
      - secure-reference-apis
      - secure-reference-apis-history
      - secure-reference-auth
revised:
  - date: 2026-11-23
    note: The hierarchy card now tests the maximum number of levels in a parameter name.
    cards: [systems-manager-071]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
