---
title: Parameter Store internals and references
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
Parameter Store organizes configuration values into slash-separated hierarchies, separates standard and advanced tiers with distinct encryption mechanisms, and can proxy reads to AWS Secrets Manager. Understanding these internals prevents unexpected access failures, irreversible tier choices, and unsupported API calls.

### How it works

1. Organize parameter names into hierarchies of up to 15 levels separated by forward slashes, and use `GetParametersByPath` to return all parameters under a chosen level.
2. Upgrade a standard parameter to advanced when needed; once a parameter is in the advanced tier, it cannot be changed back to standard.
3. Encrypt `SecureString` values according to their tier: standard `SecureString` parameters encrypt values directly with KMS `Encrypt`, while advanced `SecureString` parameters use the AWS Encryption SDK and envelope encryption (a data key encrypts the value and a KMS key encrypts that data key).
4. Retrieve Secrets Manager secrets through Parameter Store using names starting with `/aws/reference/secretsmanager/`. Parameter Store passes through `GetParameter` and `GetParameters` requests, honors the secret access policies, and retains neither secret data nor metadata.

### Exam cues

- If the question says an application must read a Secrets Manager secret through its existing Parameter Store interface, think `/aws/reference/secretsmanager/` with `GetParameter` or `GetParameters`, because Parameter Store resolves the reference while enforcing the secret access policies.
- If the question says a Secrets Manager reference fails when listing a path or querying old versions, think unsupported reference operations, because references do not support `GetParametersByPath` or Parameter Store version history.
- If the question says an advanced parameter's value becomes smaller and a team wants to revert to standard, think no downgrade possible, because standard parameters can become advanced but advanced parameters cannot change back to standard.
- If the question asks how standard and advanced `SecureString` encryption differ, think direct KMS `Encrypt` versus envelope encryption with the AWS Encryption SDK, because only advanced `SecureString` uses a data key protected by a KMS key.

### Remember

- Parameter hierarchies support up to 15 levels separated by forward slashes.
- Standard parameters can become advanced, but advanced parameters cannot be changed back to standard.
- Standard `SecureString` uses KMS `Encrypt` directly; advanced `SecureString` uses the AWS Encryption SDK and envelope encryption.
- Secrets Manager references (`/aws/reference/secretsmanager/`) support `GetParameter` and `GetParameters`, not `GetParametersByPath` or Parameter Store version history, and do not retain secret data or metadata.

> **Trap:** Shrinking an advanced parameter's value does not allow downgrading it to standard, and reading a Secrets Manager secret through `/aws/reference/secretsmanager/` neither bypasses the secret access policies nor works with `GetParametersByPath`.
