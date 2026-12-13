---
title: Public access and object ownership
level: associate
order: 100
facts:
  - id: bpa-purpose
    text: S3 Block Public Access overrides public grants in policies and ACLs when a blocking setting
      applies.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html#access-control-block-public-access
  - id: bpa-scope
    text: Block Public Access can be managed at organization, account, bucket, and access point levels;
      S3 uses the most restrictive applicable combination.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html#access-control-block-public-access
  - id: bpa-acls
    text: BlockPublicAcls rejects requests that set public ACLs without changing existing ACLs.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html#access-control-block-public-access-options
  - id: bpa-ignore
    text: IgnorePublicAcls disregards public ACL grants without preventing those ACLs from being stored.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html#access-control-block-public-access-options
  - id: bpa-policy
    text: BlockPublicPolicy rejects new public bucket policies without changing existing policies.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html#access-control-block-public-access-options
  - id: bpa-restrict
    text: RestrictPublicBuckets limits a bucket with a public policy to AWS service principals and
      authorized users in the owner account, blocking other cross-account access.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html#access-control-block-public-access-options
  - id: ownership-default
    text: "Bucket owner enforced is the default Object Ownership setting: ACLs are disabled and the
      bucket owner owns all objects."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html#about-object-ownership
  - id: ownership-policy
    text: With ACLs disabled, policies determine access rather than ACL grants.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html#about-object-ownership
  - id: ownership-preferred
    text: Bucket owner preferred transfers ownership of a new cross-account upload to the bucket owner
      when it uses bucket-owner-full-control.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html#about-object-ownership
  - id: ownership-writer
    text: "With Object writer ownership, the uploading account owns the object and manages its ACL grants. Access requires permission from that object owner, and an explicit deny in the bucket policy still applies."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/how-s3-evaluates-access-control.html
  - id: ownership-acl-error
    text: Bucket owner enforced accepts uploads without an ACL or with bucket-owner-full-control; other
      ACL uploads fail with AccessControlListNotSupported.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html#about-object-ownership
  - id: transport-deny
    text: A bucket policy deny with aws:SecureTransport false rejects insecure client requests.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/amazon-s3-policy-keys.html#example-object-tls-version
  - id: transport-service
    text: Using aws:PrincipalIsAWSService false in a network-based deny excludes AWS service principals
      whose network context can be redacted.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/amazon-s3-policy-keys.html#amazon-s3-policy-keys
  - id: website-public
    text: S3 website endpoints support only publicly readable content and do not support HTTPS.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html#WebsiteEndpoints
  - id: website-index
    text: A website endpoint returns its configured index document at the bucket root rather than the
      REST endpoint object listing.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html#WebsiteEndpoints
  - id: website-https
    text: CloudFront can provide HTTPS for a static website hosted on S3.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html#WebsiteEndpoints
  - id: access-analyzer-s3
    text: "IAM Access Analyzer for S3 reports general purpose buckets that allow access to the public or to other AWS accounts, and a public bucket can be blocked from that page with one action."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-analyzer.html#access-analyzer
  - id: cross-account-policies
    text: "Cross-account S3 access can require permission from both the bucket owner and the caller account."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-walkthroughs-managing-access-example2.html
  - id: website-server-side
    text: "S3 static website hosting supports static pages and client-side scripts but does not run server-side scripts."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/RoutingToS3Bucket.html
  - id: bucket-public-policy
    text: "A bucket policy can allow anonymous reads when applicable Block Public Access settings permit public access."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html#example-bucket-policies-anonymous-user
  - id: prefix-mfa-policy
    text: "An S3 bucket policy can deny operations on a selected object prefix when aws:MultiFactorAuthAge is absent, requiring MFA-backed temporary credentials for that prefix."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html#example-bucket-policies-MFA
  - id: acl-permission-scope
    text: "S3 ACLs offer READ, WRITE, READ_ACP, WRITE_ACP, and FULL_CONTROL. Bucket READ lists objects; object READ retrieves data and metadata. Bucket WRITE allows object creation, while WRITE does not apply to object ACLs."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#permissions
  - id: bucket-policy-statements
    text: "An S3 bucket policy can contain multiple statements, including a broad read Allow and a separate Deny for a sensitive prefix."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html#example-bucket-policies-MFA
  - id: acl-canned-policy
    text: "An S3 bucket policy can grant named accounts object upload or ACL actions only when the request uses a specified canned ACL."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html#example-bucket-policies-acl-1
  - id: acl-canned-grants
    text: "The S3 public-read canned ACL grants public read access, while bucket-owner-full-control grants the bucket owner full control."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl
  - id: acl-bucket-write
    text: "S3 bucket ACL WRITE permits object creation; overwriting or deleting existing objects also depends on bucket or object ownership."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#permissions
  - id: acl-bucket-control
    text: "S3 bucket ACL WRITE_ACP permits changing the bucket ACL; FULL_CONTROL includes READ, WRITE, READ_ACP and WRITE_ACP."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#permissions
  - id: acl-owner-grant
    text: "With S3 ACLs enabled, an object owner with permission to write its ACL can grant the bucket owner access using PutObjectAcl."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObjectAcl.html
cards:
  - id: s3-017
    q: How can an S3 administrator block public access even when bucket-level permissions grant it?
    a: Enable Block Public Access at the account level, or enforce it through an organization policy.
      The most restrictive applicable organization, account, bucket, and access point settings
      apply.
    facts:
      - bpa-purpose
      - bpa-scope
  - id: s3-018
    q: What is the default S3 Object Ownership setting for a new bucket?
    a: Bucket owner enforced. ACLs are disabled, the bucket owner owns all objects, and policies control
      access.
    facts:
      - ownership-default
      - ownership-policy
  - id: s3-062
    q: An S3 client can upload without an ACL but fails with AccessControlListNotSupported when sending
      a custom ACL. What setting explains this?
    a: Bucket owner enforced Object Ownership. It accepts uploads without ACLs or with
      bucket-owner-full-control, and rejects other ACLs.
    facts:
      - ownership-acl-error
  - id: s3-063
    q: An S3 security requirement says to reject unencrypted network transport from clients. What policy
      condition fits?
    a: An explicit deny when aws:SecureTransport is false. Exclude AWS service principals with
      aws:PrincipalIsAWSService false when service-to-service network context could be redacted.
    facts:
      - transport-deny
      - transport-service
  - id: s3-064
    q: An S3 static website must accept HTTPS at its website endpoint. Is that endpoint sufficient?
    a: No. S3 website endpoints support HTTP and publicly readable content. Use CloudFront for HTTPS
      delivery.
    trap: true
    facts:
      - website-public
      - website-https
  - id: s3-158
    q: "A security team wants a list of S3 buckets that are public or shared with other AWS accounts, reviewed from the S3 console. Which feature fits?"
    a: "IAM Access Analyzer for S3. It lists buckets with public or cross-account access and can block public access on a bucket in one step."
    facts: [access-analyzer-s3]
  - id: s3-231
    q: "In the standard cross-account Amazon S3 bucket access model, which accounts must grant permission?"
    a: "The bucket owner grants access in its bucket policy, and the caller account grants its identity permission."
    facts: [cross-account-policies]
  - id: s3-239
    q: "Can Amazon S3 static website hosting run server-side application scripts?"
    a: "No. Use a separate compute service for server-side logic."
    facts: [website-server-side]
  - id: s3-251
    q: "An Amazon S3 bucket uses Object writer ownership, and another account uploaded an object. Can the bucket owner ignore the object owner's grants or prevent access?"
    a: "Object access still needs the object owner's permission. The bucket owner can prevent access with an explicit bucket-policy deny, even for an object it does not own."
    facts: [ownership-writer]
  - id: s3-252
    q: "An Amazon S3 static site must allow anonymous object reads through a bucket policy. What must be considered besides the Allow statement?"
    a: "Applicable Block Public Access settings must permit public access. Removing a block alone does not create the read grant."
    facts: [bucket-public-policy, bpa-purpose]
  - id: s3-253
    q: "An Amazon S3 bucket needs MFA-protected access to one sensitive prefix while other prefixes follow different rules. Which control fits?"
    a: "A prefix-scoped bucket-policy deny when aws:MultiFactorAuthAge is absent. Obtain temporary credentials through AWS STS with MFA for the protected requests."
    facts: [prefix-mfa-policy]
  - id: s3-254
    q: "A legacy Amazon S3 application can list a bucket through an ACL READ grant. Does that grant also authorize reading each object?"
    a: "No. Bucket READ authorizes listing; object READ authorizes retrieving object data and metadata. Bucket WRITE permits creating objects."
    facts: [acl-permission-scope]
  - id: s3-255
    q: "An Amazon S3 bucket needs a read grant for one audience and a stricter condition for a sensitive prefix. Must each rule use a separate bucket policy?"
    a: "No. Combine the rules as statements in the bucket policy. A matching explicit Deny overrides an Allow."
    facts: [bucket-policy-statements]
  - id: s3-286
    q: "What do S3 bucket ACL WRITE_ACP and FULL_CONTROL permit?"
    a: "WRITE_ACP permits changing the bucket ACL. FULL_CONTROL also includes READ, WRITE and READ_ACP."
    facts: [acl-bucket-control]
  - id: s3-287
    q: "With S3 ACLs enabled and Object writer ownership, how can an authorized object owner grant the bucket owner access?"
    a: "Use PutObjectAcl to grant the bucket owner the needed object permission."
    facts: [acl-owner-grant, ownership-writer]
  - id: s3-288
    q: "How do S3 public-read and bucket-owner-full-control canned ACLs differ?"
    a: "public-read grants public read access; bucket-owner-full-control grants the bucket owner full control."
    facts: [acl-canned-grants]
  - id: s3-292
    q: "How can an S3 bucket policy restrict named accounts to uploads that use a particular canned ACL?"
    a: "Grant the object actions with a condition on the request canned ACL."
    facts: [acl-canned-policy]
---
S3 separates public-access safeguards from object ownership. Block Public Access limits public grants; Object Ownership decides who owns uploaded objects and whether access control lists (ACLs), lists of grants attached to resources, are used.

### How it works

1. Apply Block Public Access at the account level or through an organization policy for a shared baseline. Turning off a block does not itself grant access. S3 combines it with bucket and access point settings using the most restrictive result.
2. Keep Bucket owner enforced for policy-based access. It makes the bucket owner own all objects and disables ACL authorization.
3. For a legacy ACL workflow, distinguish Bucket owner preferred from Object writer. Preferred needs `bucket-owner-full-control` on a new cross-account upload to transfer ownership. Object writer leaves grants with the uploading account; a bucket-policy deny still applies to its objects.
4. Deny insecure client requests with `aws:SecureTransport: false`. When appropriate, exclude AWS service principals using `aws:PrincipalIsAWSService: false` so redacted service network context does not block delivery.
5. Treat website endpoints separately from REST endpoints: they serve publicly readable website content over HTTP, including the configured index document. Use CloudFront when HTTPS delivery is required.

6. Combine bucket-policy statements for different principals, resources, and conditions. An anonymous read grant depends on public-access settings. For a sensitive prefix, require MFA-backed temporary credentials with `aws:MultiFactorAuthAge`.

| Object Ownership | Who owns an uploaded object? | ACLs |
|---|---|---|
| Bucket owner enforced | Bucket owner | Disabled; default |
| Bucket owner preferred | Bucket owner for new cross-account uploads with `bucket-owner-full-control` | Enabled |
| Object writer | Uploading account | Enabled |

### Exam cues

- If the question says an S3 object writer must grant the bucket owner access, think `PutObjectAcl` with ACLs enabled, because the object owner can grant permissions.
- If the question says require a canned ACL on S3 uploads, think a bucket policy condition, because the policy can restrict the permitted request ACL.
- If the question says edit the bucket ACL, think `WRITE_ACP` or `FULL_CONTROL`, because those grants include ACL write permission.

- If the question says add server-side logic to an S3 static website, think a separate compute service, because S3 does not run server-side scripts.
- If the question says an external account cannot access an S3 bucket, think check both bucket and identity permissions, because both accounts must grant access in this model.
- If the question says an S3 bucket must stay private even after a public grant, think Block Public Access, because its applicable settings override public permissions.
- If the question says S3 cross-account uploads must belong to the bucket owner without ACL management, think Bucket owner enforced, because it disables ACLs and gives that owner all objects.
- If the question says an S3 website needs HTTPS, think CloudFront, because the website endpoint itself supports HTTP only.

### Remember

- ACL permissions are `READ`, `WRITE`, `READ_ACP`, `WRITE_ACP`, and `FULL_CONTROL`. Bucket `READ` lists objects; object `READ` retrieves data and metadata. Bucket `WRITE` permits object creation.
- `BlockPublicAcls` rejects new public ACLs; `IgnorePublicAcls` ignores their grants.
- `BlockPublicPolicy` rejects new public policies; `RestrictPublicBuckets` restricts access when a policy is public.
- Bucket owner enforced accepts no ACL or `bucket-owner-full-control`; other upload ACLs fail with `AccessControlListNotSupported`.

> **Trap:** Turning off Block Public Access does not grant anonymous reads. A bucket policy must also allow them.
