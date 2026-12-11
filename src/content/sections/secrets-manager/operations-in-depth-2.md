---
title: "Secret selection, references, and limits"
level: professional
order: 70
facts:
  - id: rotation-start
    text: "Secrets Manager RotateSecret starts rotation immediately by default; RotateImmediately set to false defers rotation to the next scheduled window and tests the Lambda rotation configuration with testSecret."
    source: https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_RotateSecret.html#SecretsManager-RotateSecret-request-RotateImmediately
  - id: labels
    text: AWSCURRENT identifies the current secret version, AWSPREVIOUS the previous version, and
      AWSPENDING a pending rotation version.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/whats-in-a-secret.html#term_version
  - id: version-selector
    text: GetSecretValue can select VersionId or VersionStage; if both are provided they must identify
      the same version.
    source: https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html#API_GetSecretValue_RequestParameters
  - id: size
    text: The Secrets Manager secret value size quota is 65,536 bytes.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_limits.html
  - id: reference
    text: Parameter Store can retrieve a Secrets Manager secret through the reserved
      /aws/reference/secretsmanager/ path using GetParameter or GetParameters; it enforces the
      secret permissions and does not retain secret data.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/integration-ps-secretsmanager.html#integration-ps-secretsmanager-restrictions
  - id: discovery
    text: CodeGuru Reviewer works with Secrets Manager to detect secrets left unprotected in code and
      guide moving hardcoded values into Secrets Manager.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/integrating-codeguru.html
  - id: discovery-date
    text: Since November 7, 2025, CodeGuru Reviewer cannot create new repository associations and can be
      used only with existing associations.
    source: https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/codeguru-reviewer-availability-change.html
cards:
  - id: secrets-manager-037
    q: "A team configures AWS Secrets Manager Lambda rotation but wants the credential change to wait until the scheduled window. Which RotateSecret option should it use?"
    a: "Set `RotateImmediately` to `false`. The default is `true`; deferral still runs `testSecret` to test the rotation configuration."
    facts: [rotation-start]
  - id: secrets-manager-012
    q: An application must retrieve the previous Secrets Manager value for troubleshooting. Which
      selector should it use?
    a: VersionStage set to AWSPREVIOUS. If VersionId is also provided, both selectors must identify the
      same version.
    facts:
      - labels
      - version-selector
  - id: secrets-manager-015
    q: What is the Secrets Manager secret value size quota?
    a: 65,536 bytes.
    facts:
      - size
  - id: secrets-manager-016
    q: A deployment tool supports Parameter Store references but the credential is in Secrets Manager.
      What reference can it use?
    a: Use /aws/reference/secretsmanager/ followed by the secret name with GetParameter or
      GetParameters. Secrets Manager permissions still apply.
    facts:
      - reference
  - id: secrets-manager-017
    q: Can a team create a new CodeGuru Reviewer repository association to discover hardcoded secrets?
    a: No. Since November 7, 2025, only existing repository associations can use CodeGuru Reviewer.
      Those associations can use its Secrets Manager integration to find exposed secrets.
    facts:
      - discovery
      - discovery-date
    trap: true
---
Secrets Manager provides additional controls for scheduling rotation, targeting specific secret versions, staying within payload limits, and integrating with other AWS services. Understanding these options helps you handle operational edge cases, bridge Parameter Store integrations, and avoid deprecated secret-scanning paths.

### How it works

1. Calling `RotateSecret` starts rotation immediately by default. Setting `RotateImmediately` to `false` defers the rotation to the next scheduled window while still running `testSecret` to test the Lambda rotation configuration.
2. Calling `GetSecretValue` lets you select a specific version with `VersionId` or a staging label with `VersionStage`, where `AWSCURRENT` marks the current version, `AWSPREVIOUS` marks the previous version, and `AWSPENDING` marks a pending rotation version. If you provide both `VersionId` and `VersionStage`, they must identify the same version.
3. Keep each secret value within the Secrets Manager size quota of 65,536 bytes.
4. For tools that use Parameter Store, retrieve a Secrets Manager secret through the reserved `/aws/reference/secretsmanager/` path using `GetParameter` or `GetParameters`. Parameter Store enforces the secret's permissions and does not retain secret data.
5. Existing CodeGuru Reviewer repository associations can integrate with Secrets Manager to find unprotected secrets in code and guide replacing hardcoded values. Since November 7, 2025, CodeGuru Reviewer cannot create new repository associations and works only with existing ones.

### Exam cues

- If the question says Lambda rotation should wait until the scheduled window rather than changing credentials immediately, think `RotateSecret` with `RotateImmediately` set to `false`, because deferral waits for the next window while testing the configuration with `testSecret`.
- If the question says an application needs the previous secret version for troubleshooting, think `VersionStage` set to `AWSPREVIOUS`, because `AWSPREVIOUS` identifies the previous version.
- If the question says a deployment tool only accepts Parameter Store references for a credential stored in Secrets Manager, think `/aws/reference/secretsmanager/` with `GetParameter` or `GetParameters`, because Parameter Store enforces the secret permissions and does not retain the data.
- If the question says a team wants to create a new CodeGuru Reviewer repository association to scan for hardcoded secrets, think no, because since November 7, 2025, CodeGuru Reviewer can be used only with existing repository associations.

### Remember

- `RotateSecret` starts rotation immediately by default; `RotateImmediately: false` defers to the next scheduled window and runs `testSecret`.
- `GetSecretValue` accepts `VersionId` or `VersionStage` (`AWSCURRENT`, `AWSPREVIOUS`, `AWSPENDING`), and both must identify the same version if provided together.
- Secret value size quota: 65,536 bytes.
- Parameter Store `/aws/reference/secretsmanager/` references enforce Secrets Manager permissions and do not retain secret data.
- Since November 7, 2025, CodeGuru Reviewer cannot create new repository associations.

> **Trap:** You cannot create a new CodeGuru Reviewer repository association to discover hardcoded secrets as of November 7, 2025; only existing associations can use its Secrets Manager integration. Also, if you provide both `VersionId` and `VersionStage` to `GetSecretValue`, they must identify the same version.
