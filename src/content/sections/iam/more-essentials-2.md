---
title: "PLACEHOLDER iam/more-essentials-2"
level: foundational
order: 140
facts:
  - id: session-credential-parts
    text: "Temporary AWS security credentials have three parts: access key ID, secret access key and session token."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_request.html
  - id: ec2-refresh
    text: EC2 updates temporary credentials before expiration; SDK instance profile credential providers can
      retrieve and refresh them.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html#roles-usingrole-ec2instance-roles
  - id: s3-putobject
    text: "The s3:PutObject permission is required to add an object to an S3 bucket."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObject.html
  - id: user-credentials
    text: "An IAM user is an identity in one AWS account with a name and credentials; you choose a console password, access keys or both, and a user created through the CLI or API starts with no credentials."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users.html#id_users_creds
cards:
  - id: iam-130
    q: "Which three values make up temporary AWS role credentials?"
    a: "A session token, plus an access key ID and its secret access key."
    facts: [session-credential-parts]
  - id: iam-017
    q: "How are temporary IAM role credentials refreshed for an EC2 application?"
    a: "EC2 updates credentials before expiration; SDK instance profile credential providers can retrieve and refresh them."
    facts: [ec2-refresh]

  - id: iam-138
    q: "Which IAM permission is required to add an object to an Amazon S3 bucket?"
    a: "s3:PutObject."
    facts: [s3-putobject]
  - id: iam-126
    q: "Does every IAM user need a console password?"
    a: "No. An IAM user can have a console password, access keys or both.\nA user created through the CLI or API starts with no credentials."
    facts: [user-credentials]
revised:
  - date: 2026-11-23
    note: The EC2 role card now tests credential refresh.
    cards: [iam-017]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
