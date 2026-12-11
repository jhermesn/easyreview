---
title: "PLACEHOLDER s3/operations-in-depth-3"
level: professional
order: 220
facts:
  - id: bucket-quota
    text: "An account can create 10,000 general purpose buckets by default, and the quota can be increased."
    source: https://docs.aws.amazon.com/general/latest/gr/s3.html
  - id: vault-lock-validation
    text: "Initiating Amazon Glacier Vault Lock starts an in-progress validation period and returns a lock ID that expires after 24 hours; test the policy and complete the lock with that ID within the window."
    source: https://docs.aws.amazon.com/amazonglacier/latest/dev/vault-lock.html#vault-lock-overview
  - id: missing-object-get
    text: "For a missing object in a general purpose S3 bucket, GetObject returns 404 when the caller has s3:ListBucket and 403 when that permission is absent."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html
  - id: presign-creator
    text: "Valid AWS credentials are sufficient to create a presigned URL, but using it succeeds only when its signer has permission for the requested operation."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html#who-presigned-url
cards:
  - id: s3-206
    q: "How many Amazon S3 general purpose buckets can an account create by default, and is that fixed?"
    a: "10,000, and the quota can be increased."
    facts: [bucket-quota]
  - id: s3-264
    q: "A team is configuring immutable retention on an existing Amazon Glacier vault. What validation step belongs before completing Vault Lock?"
    a: "Test the in-progress policy and complete the lock with its lock ID within 24 hours. The lock ID expires, so validation must precede the final lock."
    facts: [vault-lock-validation]
  - id: s3-268
    q: "An application generates an Amazon S3 presigned GET URL for an absent key. Does successful signing prove that the object can be downloaded?"
    a: "No. Signing does not establish object existence. The GET fails for an absent key: 404 with s3:ListBucket, or 403 without it."
    facts: [missing-object-get, presign-creator]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
