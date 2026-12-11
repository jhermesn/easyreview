---
title: "PLACEHOLDER secrets-manager/operations-in-depth-2"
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
    text: CodeGuru Reviewer integrates with Secrets Manager to find unprotected secrets in code and
      guide replacement of hardcoded values.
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
