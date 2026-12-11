---
title: "Credentials, refresh, and S3 upload"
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
Temporary role credentials and IAM user credentials work differently, and basic AWS actions like uploading to Amazon S3 depend on specific permissions. Knowing what each credential set includes and how EC2 refreshes temporary credentials helps keep applications and users working without unnecessary long-term keys.

### How it works

1. Temporary AWS security credentials have three parts: a session token plus an access key ID and its secret access key.
2. On EC2, the instance updates temporary credentials before they expire, and SDK instance profile credential providers retrieve and refresh them for your application.
3. An IAM user is an identity in one AWS account and can use a console password, access keys, or both; a user created through the CLI or API starts with no credentials.
4. To add an object to an Amazon S3 bucket, the caller needs the `s3:PutObject` permission.

### Exam cues

- If the question says identify the three parts of temporary AWS role credentials, think access key ID, secret access key, and session token, because temporary security credentials include all three values.
- If the question says keep temporary IAM role credentials fresh for an EC2 application, think EC2 credential updates and SDK instance profile credential providers, because EC2 updates credentials before expiration and the SDK retrieves and refreshes them.
- If the question says add an object to an Amazon S3 bucket, think `s3:PutObject`, because that permission is required to upload an object.
- If the question says an IAM user is created through the CLI or API without a console password, think no credentials at creation, because you choose a console password, access keys, or both.

### Remember

- Temporary AWS security credentials have three parts: access key ID, secret access key, and session token.
- EC2 updates temporary credentials before expiration; SDK instance profile credential providers retrieve and refresh them.
- An IAM user belongs to one AWS account and can have a console password, access keys, or both.
- An IAM user created through the CLI or API starts with no credentials.
- Adding an object to an S3 bucket requires `s3:PutObject`.

> **Trap:** Not every IAM user has a console password or access keys by default. An IAM user created through the CLI or API starts with no credentials until you configure a console password, access keys, or both.
