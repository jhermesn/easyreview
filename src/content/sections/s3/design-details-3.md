---
title: Object Encryption Keys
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
Amazon S3 server-side encryption with S3-managed keys (SSE-S3) and the Amazon S3 Encryption Client use a unique key for each object. Each also protects that key with another key.

### How it works

1. With SSE-S3, S3 encrypts each object with its own key, then encrypts that key with a root key that S3 rotates regularly.
2. With the S3 Encryption Client, the client generates a unique symmetric data key locally and encrypts the object before upload.
3. The client encrypts the data key with a wrapping key. Supported wrapping keys include AWS Key Management Service (KMS) keys and raw AES or RSA keys, depending on the client language.

### Exam cues

- If the question asks whether SSE-S3 objects share one encryption key, think a unique key per object, because S3 encrypts each object with its own key.
- If the question asks how to encrypt an object before upload, think the S3 Encryption Client, because it generates a local data key for each object.
- If the question asks how the client protects its data key, think a wrapping key, because the client encrypts the data key with it.

### Remember

- S3 rotates the SSE-S3 root key regularly.
- The S3 Encryption Client supports KMS, raw AES and raw RSA wrapping keys, subject to client language support.

> **Trap:** A wrapping key protects the data key; the client uses the unique symmetric data key to encrypt the object.
