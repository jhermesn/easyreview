---
title: "PLACEHOLDER codecommit/operations-in-depth"
level: professional
order: 60
facts:
  - id: repository-encryption
    text: CodeCommit encrypts stored repository data and transmits it over encrypted HTTPS or SSH connections.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/encryption.html
  - id: unsuitable-workloads
    text: Git performance can degrade with frequently changing large files, database data, audit trails, and filesystem or database backups.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html#welcome-alternate-services
  - id: alternative-storage
    text: AWS suggests S3 for versioning large files or storing audit trails and DynamoDB for database workloads rather than using CodeCommit for those tasks.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html#welcome-alternate-services
  - id: temporary-authentication
    text: Federated and temporary access support git-remote-codecommit, which AWS recommends, or the AWS CLI credential helper; static HTTPS Git credentials and SSH cannot use rotating or temporary credentials.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/temporary-access.html
  - id: cross-account-role
    text: Users can access a CodeCommit repository in another AWS account by assuming a role for repository access and using git-remote-codecommit.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/cross-account.html
  - id: role-permissions
    text: A federated identity receives the permissions of its associated IAM role after authenticating.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/temporary-access.html
  - id: default-encryption-key
    text: CodeCommit uses an AWS managed KMS key named aws/codecommit unless a customer managed key is specified.
    source: https://docs.aws.amazon.com/codecommit/latest/userguide/encryption.html
cards:
  - id: codecommit-008
    q: How is CodeCommit data protected, and what is it a poor fit for?
    a: |-
      CodeCommit encrypts repository data at rest and uses HTTPS or SSH in transit.
      Git performance can degrade with frequently changing large files, databases, audit trails, and filesystem or database backups. AWS suggests S3 for large-file versioning and audit trails, and DynamoDB for databases.
    facts: [repository-encryption, unsuitable-workloads, alternative-storage]
  - id: codecommit-011
    q: A federated developer uses temporary credentials to access CodeCommit. Which Git connection method should the team choose?
    a: Use git-remote-codecommit, the AWS recommendation, or the AWS CLI credential helper. Static HTTPS Git credentials and SSH cannot use temporary credentials.
    facts: [temporary-authentication]
    trap: true
  - id: codecommit-012
    q: Developers must clone a CodeCommit repository owned by another AWS account. How can they obtain Git access?
    a: Configure role-based repository access in the repository account. Developers assume that role and use git-remote-codecommit with its credentials.
    facts: [cross-account-role, role-permissions]
  - id: codecommit-013
    q: Which encryption key does CodeCommit use if a team does not specify its own repository key?
    a: The AWS managed KMS key aws/codecommit. A customer managed key can be specified instead.
    facts: [default-encryption-key]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
