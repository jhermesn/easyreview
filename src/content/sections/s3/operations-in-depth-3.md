---
title: "Bucket quotas, Vault Lock validation, and presigned GETs"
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
Operational edge cases in Amazon S3 and Amazon Glacier involve service quotas, lock validation windows, and how signed requests behave when permissions or objects are missing. Understanding these defaults and status codes prevents unexpected failures in automated workflows and compliance setups.

### How it works

1. **General purpose bucket quota:** An AWS account can create up to 10,000 general purpose buckets by default, and you can request a quota increase when needed.
2. **Amazon Glacier Vault Lock validation:** Initiating Vault Lock starts an in-progress validation period and returns a lock ID. Test the policy and complete the lock with that lock ID within 24 hours before it expires.
3. **Presigned URL signing and evaluation:** Valid AWS credentials are enough to generate a presigned URL, because signing does not verify object existence or signer permissions. When a client uses the URL, the operation succeeds only if the signer has permission for the requested action.
4. **Missing-object GetObject responses:** For a missing object in a general purpose S3 bucket, `GetObject` returns 404 when the caller has `s3:ListBucket`, and returns 403 when `s3:ListBucket` is absent.

### Exam cues

- If the question says an account hits a limit creating general purpose buckets, think adjustable 10,000-bucket quota, because 10,000 is the default per account and can be increased.
- If the question says a team is configuring immutable retention on an existing Amazon Glacier vault, think testing the in-progress policy and completing it with the lock ID within 24 hours, because the lock ID expires after 24 hours.
- If the question says an application successfully signs a presigned GET URL for an absent key, think 404 with `s3:ListBucket` or 403 without it, because signing does not check whether the object exists or whether the signer has read permission.

### Remember

- Default general purpose bucket quota: 10,000 per account, increasable.
- Glacier Vault Lock validation lock ID expires after 24 hours.
- Creating a presigned URL requires valid AWS credentials; using it succeeds only if the signer has permission for the requested operation.
- Missing-object `GetObject` in a general purpose bucket: 404 with `s3:ListBucket`, 403 without `s3:ListBucket`.

> **Trap:** Generating a presigned GET URL without errors does not mean the object exists or that the download will succeed. Signing only requires valid AWS credentials; at request time, the signer still needs permission, and a missing key returns 404 with `s3:ListBucket` or 403 without it.
