---
title: Encryption and Bucket Keys
level: associate
order: 90
revised:
  - date: 2026-12-17
    note: "Clarified first-use creation of aws/s3, symmetric KMS key requirements, transport protection, and object encryption key handling."
    cards: ["s3-177"]
facts:
  - id: encryption-at-rest
    text: Server-side encryption protects object data stored on disk; S3 encrypts uploads and decrypts
      authorized reads.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/ServerSideEncryptionCustomerKeys.html#ServerSideEncryptionCustomerKeys
  - id: sse-base
    text: Since January 2023, all new S3 uploads receive server-side encryption.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html#default-encryption-faq
  - id: sse-base-default
    text: SSE-S3 is the base default when no other encryption is selected.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html#default-encryption-faq
  - id: sse-base-cost
    text: Default SSE-S3 encryption adds no encryption charge.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html#default-encryption-faq
  - id: sse-aes
    text: SSE-S3 uses AES-256 with S3-managed encryption keys.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html#default-encryption-faq
  - id: sse-mandatory
    text: Base encryption for new uploads cannot be disabled.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html#default-encryption-faq
  - id: sse-existing
    text: Automatic encryption of new uploads does not encrypt previously stored unencrypted objects.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html#default-encryption-faq
  - id: kms-control
    text: Customer managed KMS keys allow control of key access, rotation, disablement, and auditing.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html#UsingKMSEncryption
  - id: kms-cross-account
    text: Cross-account sharing of SSE-KMS objects requires a customer managed key rather than the AWS
      managed S3 key.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html#sse-kms-cross-account-operations
  - id: kms-upload-policy
    text: A bucket policy can deny PutObject when s3:x-amz-server-side-encryption is not aws:kms.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/S3-artifact-encryption.html#S3-artifact-encryption
  - id: kms-specific-key
    text: A bucket policy can require a specific KMS key with
      s3:x-amz-server-side-encryption-aws-kms-key-id.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html#require-sse-kms
  - id: kms-default-override
    text: Upload-request encryption settings can override the bucket default encryption configuration.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html#require-sse-kms
  - id: bucket-key-cost
    text: Bucket Keys use short-lived bucket-level keys to reduce SSE-KMS calls to KMS.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html#bucket-key
  - id: bucket-key-cost-saving
    text: Bucket Keys can cut KMS request costs by as much as 99%.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html#bucket-key
  - id: bucket-key-existing
    text: "Turning on Bucket Keys for a bucket does not change existing objects. For eligible SSE-KMS objects, UpdateObjectEncryption enables a Bucket Key without copying object data."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/update-sse-encryption.html
  - id: bucket-key-context
    text: Bucket Keys use the bucket ARN as encryption context, so policies expecting an object ARN must
      be updated.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html#bucket-key-policies
  - id: bucket-key-dsse
    text: Bucket Keys do not support DSSE-KMS.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html#bucket-key
  - id: ssec-keys
    text: "SSE-C requires the caller's key for uploads and reads; S3 does not store it. Since April 2026, new general purpose buckets normally block SSE-C, as do existing buckets in accounts without SSE-C objects. Explicitly enable SSE-C when the bucket blocks it."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/ServerSideEncryptionCustomerKeys.html
  - id: ssec-loss
    text: Losing an SSE-C key means losing access to its object.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/ServerSideEncryptionCustomerKeys.html#ServerSideEncryptionCustomerKeys
  - id: ssec-https
    text: SSE-C requests require HTTPS.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/ServerSideEncryptionCustomerKeys.html#ServerSideEncryptionCustomerKeys
  - id: arn-definition
    text: An Amazon Resource Name (ARN) uniquely identifies an AWS resource.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html#reference-arns
  - id: context-definition
    text: An encryption context supplies additional identifying information to KMS and can be used in
      key access policies.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html#encryption-context
  - id: kms-quota
    text: Each upload or download of an SSE-KMS object calls KMS and counts against the Region's KMS request quota, so heavy traffic can be throttled; SSE-S3 makes no KMS calls.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/requests-per-second.html
  - id: sse-s3-unique-key
    text: "SSE-S3 encrypts each object with its own unique key and encrypts that key with a root key that S3 rotates regularly."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingServerSideEncryption.html#UsingServerSideEncryption
  - id: client-side
    text: "Client-side encryption encrypts data before it is sent to S3, for example with the Amazon S3 Encryption Client, so S3 only ever stores ciphertext and never sees the keys."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingClientSideEncryption.html#UsingClientSideEncryption
  - id: sse-kms-permissions
    text: "SSE-KMS adds KMS authorization to S3 permissions: uploads require kms:GenerateDataKey and downloads require kms:Decrypt on the key."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html#UsingKMSEncryption
  - id: kms-same-region
    text: "SSE-KMS requires a symmetric encryption KMS key in the same AWS Region as the S3 bucket."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html#UsingKMSEncryption
  - id: bucket-key-audit
    text: "S3 Bucket Keys reduce the number of KMS CloudTrail records for SSE-KMS objects because S3 reuses temporary key material instead of contacting KMS for every request."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html#bucket-key-cloudtrail
  - id: aws-managed-s3-key
    text: "When SSE-KMS needs an AWS managed key and none exists, S3 creates aws/s3 in the uploading account on its first SSE-KMS object upload."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html#sse-kms-cross-account-operations
  - id: default-encryption-existing
    text: "Setting bucket default encryption leaves the encryption of objects already stored in the bucket unchanged."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
  - id: sse-s3-header
    text: "An S3 upload can explicitly request SSE-S3 with the x-amz-server-side-encryption header set to AES256."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/specifying-s3-encryption.html
  - id: sse-c-headers
    text: "SSE-C uses customer algorithm, customer key and customer key MD5 request headers."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/specifying-s3-c-encryption.html
  - id: explicit-sse-s3-policy
    text: "An S3 bucket policy can require an explicit SSE-S3 request header, rejecting uploads that omit it even when bucket default encryption is enabled."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingServerSideEncryption.html
  - id: aws-managed-key-rotation
    text: "AWS KMS automatically rotates AWS managed key material every year."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html
  - id: batch-encryption-role
    text: "An S3 Batch Operations job uses an IAM role for its operation, manifest reads, and requested completion-report writes; processing KMS-encrypted objects also requires access to their KMS keys."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/batch-ops-iam-role-policies.html#batch-ops-iam-role-policies-perm
  - id: ssec-regional-exceptions
    text: "The April 2026 default SSE-C block for newly created general purpose buckets excludes Middle East (Bahrain) and Middle East (UAE)."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-s3-c-encryption-setting-faq.html
  - id: specific-key-policy
    text: "An S3 bucket policy can require a specific KMS key for object writes while allowing the bucket default encryption to supply it."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html#example-bucket-policies-encryption-2
  - id: tls-in-transit
    text: "HTTPS encrypts data moving between an S3 client and S3 with TLS; HTTP sends that data without transport encryption."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryptionInTransit.html
  - id: kms-object-data-keys
    text: "SSE-KMS uses data keys to encrypt object data; even with S3 Bucket Keys, objects receive unique data keys derived from a temporary bucket-level key."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html#sse-kms-bucket-keys
  - id: kms-transport-signing
    text: "SSE-KMS GET and PUT requests require TLS or SSL and signed credentials."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html#aws-signature-version-4-sse-kms
  - id: kms-multipart-permissions
    text: "SSE-KMS multipart upload requires kms:GenerateDataKey and kms:Decrypt permissions on the KMS key."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html#mpuAndPermissions
  - id: kms-header-managed
    text: "An S3 upload specifying aws:kms without a KMS key ID uses the AWS managed aws/s3 key."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/specifying-kms-encryption.html#s3-kms-key-id-api
  - id: ssec-validation-hmac
    text: "S3 retains a salted HMAC of an SSE-C key to validate requests; it cannot recover the key or decrypt the object."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/specifying-s3-c-encryption.html
  - id: kms-imported-material
    text: "A customer can import key material into a KMS key and let AWS KMS use a copy of that material."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/importing-keys.html
  - id: dsse-two-layers
    text: "DSSE-KMS encrypts an object twice on the server side with AES-256, for compliance standards that demand multilayer encryption, while SSE-KMS encrypts it once; DSSE-KMS costs more."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingDSSEncryption.html
  - id: client-wrapping-key
    text: "The Amazon S3 Encryption Client protects its data keys with a wrapping key: an AWS KMS key, or a raw AES-GCM or RSA key that the application holds. Not every language version supports raw keys."
    source: https://docs.aws.amazon.com/amazon-s3-encryption-client/latest/developerguide/concepts.html
cards:
  - id: s3-014
    q: What encryption does S3 apply to a new upload with no encryption settings?
    a: SSE-S3 using AES-256 and S3-managed keys. It has applied to new uploads since January 2023 at no
      extra charge and cannot be disabled. It does not retroactively encrypt older objects.
    facts:
      - sse-base
      - sse-base-default
      - sse-base-cost
      - sse-aes
      - sse-mandatory
      - sse-existing
  - id: s3-015
    q: "An Amazon S3 bucket uses SSE-KMS. What do Bucket Keys change, and how can existing eligible objects use them?"
    a: "Bucket Keys reduce KMS calls, with up to 99% request-cost savings. UpdateObjectEncryption can enable them on existing eligible SSE-KMS objects without copying. The context becomes the bucket ARN; DSSE-KMS is unsupported."
    facts: [bucket-key-cost, bucket-key-cost-saving, bucket-key-context, bucket-key-existing, bucket-key-dsse]
  - id: s3-016
    q: An S3 bucket must reject uploads that do not explicitly request SSE-KMS. What enforces this?
    a: A bucket-policy deny on PutObject when s3:x-amz-server-side-encryption is not aws:kms. Default
      encryption alone can be overridden. A strict header requirement also rejects uploads that omit
      the header.
    facts:
      - kms-upload-policy
      - kms-default-override
  - id: s3-059
    q: An S3 team wants another account to read SSE-KMS objects. Is the AWS managed S3 key sufficient?
    a: No. Use a customer managed KMS key with access configured for the other account.
    trap: true
    facts:
      - kms-cross-account
  - id: s3-060
    q: What must a caller retain to read an S3 object encrypted with SSE-C?
    a: The original encryption key and the mapping to its object or version. Supply the key over HTTPS
      on retrieval; S3 does not keep it, and losing it loses access.
    facts:
      - ssec-keys
      - ssec-loss
      - ssec-https
  - id: s3-131
    q: S3 requests on an SSE-KMS bucket start failing with throttling at high request rates. Why?
    a: Each SSE-KMS object request calls KMS and counts against the KMS request quota. S3 Bucket Keys or SSE-S3 cut those calls.
    facts: [kms-quota, bucket-key-cost]
  - id: s3-151
    q: "Data must be encrypted with a company-specific algorithm and keys before AWS ever receives it. Which S3 encryption option fits?"
    a: "Client-side encryption. The client encrypts the data before upload, so S3 stores only ciphertext. SSE-S3, SSE-KMS and SSE-C all encrypt on the S3 side with AES-256."
    facts: [client-side]
  - id: s3-167
    q: "S3 administrators must manage a bucket of SSE-KMS objects without being able to read the data. How?"
    a: "Give them S3 permissions but no kms:Decrypt on the KMS key. Reading an SSE-KMS object needs both S3 access and kms:Decrypt."
    facts: [sse-kms-permissions]
  - id: s3-174
    q: "A bucket in eu-west-1 must use SSE-KMS with a customer managed key that lives in us-east-1. Will that work?"
    a: "No. The KMS key must be in the **same Region as the bucket**. Use a KMS key in eu-west-1."
    trap: true
    facts: [kms-same-region]
  - id: s3-175
    q: "An Amazon S3 audit sees fewer AWS KMS CloudTrail records after Bucket Keys are enabled for SSE-KMS. What explains the change?"
    a: "Bucket Keys reduce calls to KMS, so fewer corresponding KMS events appear in CloudTrail."
    facts: [bucket-key-audit]
  - id: s3-177
    q: "An Amazon S3 application needs SSE-KMS within one account without creating a customer managed key. Which key can it use?"
    a: "The AWS managed KMS key aws/s3. S3 creates it in the uploading account on the first SSE-KMS upload if needed."
    facts: [aws-managed-s3-key]
  - id: s3-178
    q: "An Amazon S3 bucket changes its default encryption to SSE-KMS. Does that change objects already stored there?"
    a: "No. Existing objects keep their encryption settings; changing the default does not update them."
    facts: [default-encryption-existing]
  - id: s3-226
    q: "Which request header value explicitly selects SSE-S3 for an Amazon S3 upload?"
    a: "Set x-amz-server-side-encryption to AES256."
    facts: [sse-s3-header]
  - id: s3-227
    q: "Which request headers identify an SSE-C key in an Amazon S3 request?"
    a: "The customer algorithm, customer key and customer key MD5 headers."
    facts: [sse-c-headers]
  - id: s3-228
    q: "Why might an Amazon S3 upload fail when default SSE-S3 encryption is enabled?"
    a: "A bucket policy can require an explicit SSE-S3 header and deny requests that omit it."
    facts: [explicit-sse-s3-policy]
  - id: s3-229
    q: "How often does AWS KMS rotate AWS managed key material used with Amazon S3?"
    a: "Every year. S3 describes its SSE-S3 root key rotation as regular."
    facts: [aws-managed-key-rotation, sse-s3-unique-key]
  - id: s3-259
    q: "A new Amazon S3 general purpose bucket rejects SSE-C uploads even though the client supplies its key. Which default should the architect check?"
    a: "The bucket's SSE-C block. Since April 2026, new buckets block SSE-C by default outside Middle East (Bahrain) and Middle East (UAE); explicitly enable it when required."
    facts: [ssec-keys, ssec-regional-exceptions]
  - id: s3-260
    q: "An Amazon S3 Batch Operations encryption job can read its manifest but fails on KMS-encrypted objects. Which permissions should be reviewed?"
    a: "The Batch Operations job role's object permissions and KMS key access. Manifest access alone does not authorize the job's object operations."
    facts: [batch-encryption-role]
  - id: s3-282
    q: "S3 uploads must use one approved KMS key, including uploads that inherit bucket encryption settings. Which settings should the operator align?"
    a: "Configure the approved key as the bucket default and require that key in the bucket policy. Request encryption settings can override the default, so the default alone does not enforce the key."
    facts: ["specific-key-policy", "kms-default-override"]
  - id: s3-306
    q: "An Amazon S3 application encrypts stored objects with SSE-KMS. How should it protect object data while sending it to S3?"
    a: "Use HTTPS with TLS. Server-side encryption protects stored data; HTTPS encrypts the connection."
    facts: [tls-in-transit, encryption-at-rest]
  - id: s3-307
    q: "An Amazon S3 bucket uses S3 Bucket Keys for SSE-KMS. Do all objects then share one object data key?"
    a: "No. Objects still receive unique data keys; a temporary bucket-level key reduces calls to KMS."
    facts: [kms-object-data-keys, bucket-key-cost]
  - id: s3-310
    q: "An Amazon S3 application can read an object encrypted with SSE-S3 but cannot read an SSE-KMS object despite having S3 read access. Which extra permission should it check?"
    a: "kms:Decrypt on the KMS key. SSE-KMS adds KMS authorization to the S3 permissions."
    facts: [sse-kms-permissions, sse-aes]
  - id: s3-311
    q: "An Amazon S3 upload requests SSE-KMS without a customer managed key, and the uploading account has no aws/s3 key. What happens?"
    a: "S3 creates the AWS managed aws/s3 key on the first such upload and uses it."
    facts: [aws-managed-s3-key]
  - id: s3-312
    q: "An Amazon S3 application selects an asymmetric KMS key in the bucket Region for SSE-KMS. Is that supported?"
    a: "No. SSE-KMS requires a symmetric encryption KMS key in the same Region as the bucket."
    facts: [kms-same-region]
  - id: s3-326
    q: "What transport and authorization does an S3 SSE-KMS object request need?"
    a: "Use TLS and signed credentials, with the required S3 and KMS permissions."
    facts: [kms-transport-signing, sse-kms-permissions]
  - id: s3-327
    q: "Which KMS permissions does an S3 SSE-KMS multipart upload need?"
    a: "kms:GenerateDataKey and kms:Decrypt on the key."
    facts: [kms-multipart-permissions]
  - id: s3-328
    q: "Which key protects an S3 upload that specifies aws:kms without a key ID?"
    a: "The AWS managed aws/s3 KMS key."
    facts: [kms-header-managed]
  - id: s3-329
    q: "Can S3 recover a lost SSE-C key from its stored validation value?"
    a: "No. The salted HMAC cannot recover the key or decrypt the object."
    facts: [ssec-validation-hmac]
  - id: s3-330
    q: "Can S3 SSE-KMS use customer-provided key material?"
    a: "Yes. Import the material into a customer managed KMS key; KMS uses a copy."
    facts: [kms-imported-material, kms-control]
  - id: s3-399
    q: "A standard demands two layers of encryption for objects at rest in Amazon S3, with keys in AWS KMS. Which server-side option fits?"
    a: "DSSE-KMS. SSE-KMS applies a single layer. DSSE-KMS costs more and cannot use S3 Bucket Keys."
    facts: [dsse-two-layers, bucket-key-dsse]
  - id: s3-429
    q: "With the Amazon S3 Encryption Client, which kind of wrapping key keeps the main key outside AWS?"
    a: "A raw AES-GCM or RSA key that the application holds."
    facts: [client-wrapping-key]
---
S3 server-side encryption protects object data at rest, meaning while stored on disk. S3 encrypts data during storage and decrypts it for authorized reads; the encryption option determines who controls the keys.

### How it works

1. Choose S3-managed keys for the base encryption behavior or AWS Key Management Service (KMS) keys for key access control and auditing. Automatic encryption of new uploads does not encrypt previously stored unencrypted objects.
2. Use a customer managed KMS key when sharing SSE-KMS objects across accounts. The AWS managed S3 key cannot provide that cross-account sharing.
3. Set bucket default encryption for uploads without explicit encryption settings. Enforce strict requirements with a bucket-policy deny, because request settings can override the default.
4. Enable Bucket Keys for SSE-KMS request savings. Existing eligible SSE-KMS objects can use `UpdateObjectEncryption` to enable Bucket Keys without a data copy. Fewer KMS calls also mean fewer KMS CloudTrail events.
5. If SSE-C is required, check the bucket's SSE-C block and explicitly enable it when necessary. Since April 2026, new general purpose buckets block SSE-C by default outside Middle East (Bahrain) and Middle East (UAE); existing buckets in accounts without SSE-C objects were also blocked. Provide the key over HTTPS and retain it yourself.
6. Use HTTPS for transport encryption with TLS. Server-side encryption protects the stored object data.
7. For Batch Operations encryption work, authorize the job role for its object operation, manifest, optional completion report, and required KMS keys.

| Option | Key control |
|---|---|
| SSE-S3 | S3 manages keys |
| SSE-KMS | KMS manages keys with key policies and auditing |
| SSE-C | Caller supplies and retains the key |

### Exam cues

- If the question says an SSE-KMS request lacks permissions, think S3 and KMS authorization, because an encryption header does not grant access. Use TLS and signed credentials.
- If the question says an SSE-KMS multipart upload fails on key access, think both kms:GenerateDataKey and kms:Decrypt, because multipart uploads need both.
- If the question says an upload specifies aws:kms without a key ID, think the AWS managed aws/s3 key.
- If the question says SSE-C key recovery, think the retained salted HMAC cannot recover the key or decrypt the object.
- If the question says use supplied key material with SSE-KMS, think an imported customer managed KMS key, because KMS uses a copy of that material.
- If the question says enforce a particular KMS key without requiring upload headers, think a matching bucket default and a key-specific policy, because a policy can allow the default to supply the key.
- If the question asks about rotation of AWS managed KMS keys, think annual rotation, because KMS rotates their key material every year.
- If the question says uploads fail despite default SSE-S3 encryption, think a policy requiring the explicit header, because a request without it is denied.
- If the question says an S3 request supplies its own encryption key, think SSE-C customer algorithm, key and key MD5 headers.
- If the question says explicitly request SSE-S3 on upload, think the encryption header with AES256, because that value selects SSE-S3.
- If the question says encrypt data before sending it to S3, think client-side encryption, because S3 receives ciphertext.
- If the question says S3 KMS request costs are high, think Bucket Keys, because a short-lived bucket-level key reduces calls to KMS.
- If the question says S3 uploads must explicitly request KMS encryption, think a bucket-policy deny for a missing or different encryption header, because a default is overridable.
- If the question says S3 encrypted objects must be shared across accounts, think a customer managed KMS key, because the AWS managed S3 key cannot support that sharing.
- If the question says multilayer or dual-layer encryption on the S3 side, think DSSE-KMS, because the other server-side options do not add a second layer.

### Remember

- SSE-C needs both a bucket that permits it and the caller-supplied key; S3 does not retain that key.
- Changing bucket default encryption leaves existing objects unchanged.
- SSE-KMS requires a symmetric encryption KMS key in the bucket Region. Downloads need `kms:Decrypt` as well as S3 read access.
- SSE-KMS can use the AWS managed `aws/s3` key, which S3 creates on first use if needed; cross-account sharing requires a customer managed key.
- New uploads have base SSE-S3 encryption using AES-256 since January 2023; it cannot be disabled and adds no encryption charge.
- Bucket Keys can cut KMS request costs by as much as 99%; each workload may see different savings.
- Bucket Keys do not support DSSE-KMS.

> **Trap:** Default SSE-KMS does not require every caller to send a KMS header. A policy that requires that header also rejects an upload that would otherwise inherit the default.
