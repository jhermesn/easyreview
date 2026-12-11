---
title: "PLACEHOLDER s3/design-details-3"
level: associate
order: 230
facts:
  - id: sse-s3-unique-key
    text: "SSE-S3 encrypts each object with its own unique key and encrypts that key with a root key that S3 rotates regularly."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingServerSideEncryption.html#UsingServerSideEncryption
  - id: client-wrapping-key
    text: "The Amazon S3 Encryption Client supports wrapping keys including AWS KMS keys and raw AES or RSA keys, subject to client language support."
    source: https://docs.aws.amazon.com/amazon-s3-encryption-client/latest/developerguide/concepts.html
  - id: client-unique-data-key
    text: "The Amazon S3 Encryption Client generates a unique symmetric data key locally to encrypt each object before upload."
    source: https://docs.aws.amazon.com/amazon-s3-encryption-client/latest/developerguide/concepts.html
cards:
  - id: s3-152
    q: "With SSE-S3, does every object in a bucket share one encryption key?"
    a: "No. Each object gets its own unique key, and S3 encrypts those keys with a root key that it rotates regularly."
    facts: [sse-s3-unique-key]
  - id: s3-222
    q: "Which wrapping keys can the Amazon S3 Encryption Client use?"
    a: "AWS KMS keys or raw AES or RSA keys, subject to client language support."
    facts: [client-wrapping-key]
  - id: s3-243
    q: "How does the Amazon S3 Encryption Client encrypt each object before uploading it to Amazon S3?"
    a: "It generates a unique symmetric data key locally per object, encrypts the data, and wraps that data key with the configured wrapping key."
    facts: [client-unique-data-key, client-wrapping-key]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
