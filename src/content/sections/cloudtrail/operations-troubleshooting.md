---
title: AWS CloudTrail operations and troubleshooting
level: associate
order: 120
facts:
  - id: source-identity
    text: When configured, source identity in CloudTrail role session events identifies the original user, including
      a federated user.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-user-identity.html#STS-API-source-identity
cards:
  - id: cloudtrail-076
    q: "How can AWS CloudTrail identify a federated user who made a request through an assumed role?"
    a: "Check the sourceIdentity in the role session event when source identity has been configured."
    facts: [source-identity]
---
AWS CloudTrail source identity helps trace role session activity to the original user, including a federated user, when source identity is configured.

### How it works

1. Configure source identity for role sessions.
2. Inspect source identity in CloudTrail role session events to identify the original user.

### Exam cues

- If the question says trace an assumed-role request to a federated user, think source identity, because CloudTrail role session events identify the original user when it is configured.

### Remember

- Source identity must be configured for this identification.
- The original user can be a federated user.

> **Trap:** Identifying the original user through source identity depends on having configured it.
