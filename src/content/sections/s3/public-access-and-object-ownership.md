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
    text: "S3 website hosting requires an uploaded index document whose filename exactly matches the configured name, including case; S3 returns it for requests to the website root."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/IndexDocumentSupport.html#configuring-index-document
  - id: website-https
    text: CloudFront can provide HTTPS for a static website hosted on S3.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html#WebsiteEndpoints
  - id: access-analyzer-s3
    text: "IAM Access Analyzer for S3 reports general purpose buckets that allow access to the public or to other AWS accounts, and a public bucket can be blocked from that page with one action."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-analyzer.html#access-analyzer
  - id: cross-account-policies
    text: "S3 bucket policies can grant access to IAM identities in the owning account or in other AWS accounts."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-overview.html#access-mgmt-bucket-policy
  - id: cross-account-both
    text: "A cross-account request needs both the resource-based policy in the resource account and an identity-based policy for the caller in its own account to allow it."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic-cross-account.html
  - id: website-server-side
    text: "S3 website hosting serves static webpages and client-side scripts without running a web server for application code; it does not execute server-side scripts."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/RoutingToS3Bucket.html
  - id: bucket-public-policy
    text: "An S3 bucket policy can grant anonymous object reads when the applicable Block Public Access settings allow public access."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html#example-bucket-policies-anonymous-user
  - id: prefix-mfa-policy
    text: "An S3 bucket policy can deny operations on a selected object prefix when aws:MultiFactorAuthAge is absent, requiring MFA-backed temporary credentials for that prefix."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html#example-bucket-policies-MFA
  - id: bucket-policy-statements
    text: "An S3 bucket policy can contain multiple statements, including a broad read Allow and a separate Deny for a sensitive prefix."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html#example-bucket-policies-MFA
  - id: acl-bucket-write
    text: "S3 bucket ACL WRITE permits object creation; overwriting or deleting existing objects also depends on bucket or object ownership."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#permissions
  - id: lambda-transform
    text: S3 Object Lambda uses Lambda to transform GET, LIST, or HEAD responses.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/transforming-objects.html#transforming-objects
  - id: lambda-transform-access
    text: An Object Lambda Access Point uses a supporting access point to access original data.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/transforming-objects.html#transforming-objects
  - id: lambda-original
    text: Object Lambda can filter or redact returned data without requiring changes to the stored
      original.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/transforming-objects.html#transforming-objects
  - id: lambda-availability
    text: Since November 7, 2025, S3 Object Lambda is limited to existing customers and selected partner
      solutions.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/amazons3-ol-change.html#amazons3-ol-change
  - id: website-error-document
    text: "An S3 website custom error document is optional; when configured, upload an HTML file whose name exactly matches the configured error document name, including case."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/CustomErrorDocSupport.html#custom-error-document
  - id: website-address
    text: "An S3 bucket website uses a Region-specific website hostname that includes the bucket name and differs from the S3 REST API endpoint."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html
  - id: wildcard-principal
    text: "An unrestricted wildcard Principal in an S3 bucket policy includes anyone, including anonymous callers."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-overview.html#access-mgmt-bucket-policy
  - id: put-object-permission
    text: "Adding an object to an S3 general purpose bucket with PutObject requires s3:PutObject permission."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObject.html
  - id: get-object-permission
    text: "Reading the current object from an S3 general purpose bucket with GetObject and no version ID requires s3:GetObject permission."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html
  - id: list-objects-permission
    text: "Listing objects in an S3 general purpose bucket with ListObjectsV2 requires s3:ListBucket permission on the bucket."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListObjectsV2.html
  - id: identity-policy-attachment
    text: "An S3 identity-based policy is attached to an IAM user, group or role in an AWS account."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-overview.html#access-mgmt-id-policy
  - id: require-full-control
    text: "With the Bucket owner preferred setting, AWS recommends a bucket policy that requires the bucket-owner-full-control canned ACL on every PUT request."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/ensure-object-ownership.html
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
    facts: [cross-account-policies, cross-account-both]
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
  - id: s3-255
    q: "An Amazon S3 bucket needs a read grant for one audience and a stricter condition for a sensitive prefix. Must each rule use a separate bucket policy?"
    a: "No. Combine the rules as statements in the bucket policy. A matching explicit Deny overrides an Allow."
    facts: [bucket-policy-statements]
  - id: s3-069
    q: An existing S3 Object Lambda customer needs a redacted GET response without editing the source
      object. Which mechanism fits?
    a: An Object Lambda Access Point invokes Lambda to transform the response through a supporting
      access point. Since November 2025, availability is limited to existing customers and selected
      partner solutions.
    facts:
      - lambda-transform
      - lambda-transform-access
      - lambda-original
      - lambda-availability
  - id: s3-337
    q: "An application uses Amazon S3 to store files. Which IAM actions authorize uploading, reading the current object, and listing objects in a general purpose bucket?"
    a: "s3:PutObject, s3:GetObject and s3:ListBucket, respectively. ListObjectsV2 uses the bucket-level s3:ListBucket permission."
    facts: [put-object-permission, get-object-permission, list-objects-permission]
  - id: s3-338
    q: "An Amazon S3 website needs public reads through a bucket policy. Which principal, action and resources should the read grant address?"
    a: "A wildcard Principal, s3:GetObject and the intended object resources. Applicable Block Public Access settings must also allow the public grant."
    facts: [wildcard-principal, get-object-permission, bucket-public-policy]
  - id: s3-339
    q: "Why can an Amazon S3 bucket policy grant anonymous reads while an IAM identity policy cannot be attached to anonymous website visitors?"
    a: "The bucket policy is attached to the S3 resource and can grant public access. An identity policy is attached to an IAM identity."
    facts: [bucket-public-policy, wildcard-principal, identity-policy-attachment]
  - id: s3-341
    q: "Does an unrestricted wildcard Principal in an Amazon S3 bucket-policy Allow exclude unauthenticated requests?"
    a: "No. It includes anonymous callers as well as authenticated identities."
    facts: [wildcard-principal]
  - id: s3-349
    q: "Can an Amazon S3 bucket policy grant access to IAM identities in its own account as well as another AWS account?"
    a: "Yes. Bucket policies support both. A cross-account caller also needs authorization from its own account."
    facts: [cross-account-policies, cross-account-both]
  - id: s3-432
    q: "An S3 bucket keeps ACLs on and receives uploads from other accounts. How does its owner make sure to own every new object?"
    a: "Set Bucket owner preferred and add a bucket policy that rejects uploads without `bucket-owner-full-control`.\nWith ACLs disabled, the owner has every object without this policy."
    facts: [ownership-preferred, require-full-control]
revised:
  - date: 2026-12-17
    note: "Added website document configuration and API permissions, and clarified anonymous and cross-account access controls."
    cards: []
---
S3 separates public-access safeguards from object ownership. Block Public Access limits public grants; Object Ownership decides who owns uploaded objects and whether access control lists (ACLs) control access.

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

Use the bucket website hostname for its Region. Upload the required index file with the exact configured name. A custom HTML error file is optional; its name must also match exactly, including case. Keep server-side application code on a compute service and static pages or client-side scripts in S3.

For API calls, distinguish object permissions from bucket listing: `PutObject` uses `s3:PutObject`, a current-object `GetObject` uses `s3:GetObject`, and `ListObjectsV2` uses `s3:ListBucket`. An anonymous read grant uses a bucket policy with a wildcard principal and the intended object resources; identity policies attach to IAM identities.

### Exam cues

- If the question says a public bucket policy also grants a trusted external account access, think RestrictPublicBuckets, because that setting can block the cross-account grant too.



- If the question says add server-side logic to an S3 static website, think a separate compute service, because S3 does not run server-side scripts.
- If the question says an external account cannot access an S3 bucket, think check both bucket and identity permissions, because both accounts must grant access in this model.
- If the question says an S3 bucket must stay private even after a public grant, think Block Public Access, because its applicable settings override public permissions.
- If the question says S3 cross-account uploads must belong to the bucket owner without ACL management, think Bucket owner enforced, because it disables ACLs and gives that owner all objects.
- If the question says an S3 website needs HTTPS, think CloudFront, because the website endpoint itself supports HTTP only.

### Remember

- Website index and error document names are case sensitive. The index is required; a custom error document is optional.
- `BlockPublicAcls` rejects new public ACLs; `IgnorePublicAcls` ignores their grants.
- `BlockPublicPolicy` rejects new public policies; `RestrictPublicBuckets` also blocks other cross-account grants when a bucket policy is public.
- Bucket owner enforced accepts no ACL or `bucket-owner-full-control`; other upload ACLs fail with `AccessControlListNotSupported`.

> **Trap:** Turning off Block Public Access does not grant anonymous reads. A bucket policy must also allow them.
