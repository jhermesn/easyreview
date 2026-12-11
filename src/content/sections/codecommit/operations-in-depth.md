---
title: Access, encryption and storage choices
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
CodeCommit protects repository data with encryption and supports role-based access for federated users and users in other AWS accounts. Choosing the right Git connection and storage service matters when credentials rotate or workloads change frequently.

### How it works

1. CodeCommit encrypts stored repository data and uses HTTPS or SSH to encrypt connections. It uses the AWS managed KMS key `aws/codecommit` unless a customer managed key is specified.
2. A federated identity receives the permissions of its associated IAM role after authentication. For temporary or federated access, use git-remote-codecommit, which AWS recommends, or the AWS CLI credential helper.
3. To access a repository in another account, assume a role for repository access and use git-remote-codecommit.
4. Consider the workload before storing it in Git. Frequently changing large files, database data, audit trails and backups can degrade Git performance. AWS suggests Amazon S3 for large-file versioning or audit trails and Amazon DynamoDB for database workloads.

### Exam cues

- If the question says a federated developer has temporary credentials, think git-remote-codecommit or the AWS CLI credential helper, because both support temporary access.
- If the question says a repository is in another account, think assume a role for repository access and use git-remote-codecommit, because the role provides repository permissions.
- If the question says large files change frequently or audit trails need storage, think Amazon S3, because Git performance can degrade with those workloads.
- If the question says database workload, think Amazon DynamoDB, because AWS suggests it for database workloads instead of CodeCommit.

### Remember

- The default encryption key is the AWS managed key `aws/codecommit`; a customer managed key can be specified instead.
- Repository data is encrypted at rest and sent over encrypted HTTPS or SSH connections.

> **Trap:** Static HTTPS Git credentials and SSH cannot use rotating or temporary credentials. Choose git-remote-codecommit or the AWS CLI credential helper for temporary access.
