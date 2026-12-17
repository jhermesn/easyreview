---
title: Object Lambda and access controls
level: associate
order: 240
facts:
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
  - id: acl-authenticated
    text: The authenticated-read canned ACL grants object READ access to the AuthenticatedUsers group,
      which includes any authenticated AWS account.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl
  - id: mrap-access-controls
    text: "An S3 Multi-Region Access Point has an access policy that works with the destination bucket policy and its own Block Public Access settings; applicable account and bucket public-access blocks still apply."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/MultiRegionAccessPointPermissions.html#MultiRegionAccessPointPublicAccess
cards:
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
  - id: s3-061
    q: A legacy S3 object uses authenticated-read. Does this restrict readers to the bucket owner
      organization?
    a: No. Its AuthenticatedUsers grant includes any authenticated AWS account, subject to other
      applicable controls.
    trap: true
    facts:
      - acl-authenticated
  - id: s3-269
    q: "An Amazon S3 Multi-Region Access Point has its own access policy and Block Public Access settings. Can these bypass a public-access block on the destination bucket?"
    a: "No. The access point policy works with the destination bucket policy, and applicable account and bucket Block Public Access settings still restrict the request."
    trap: true
    facts: [mrap-access-controls]
---
S3 Object Lambda can transform responses while leaving the stored original unchanged. S3 also applies access controls to objects and to requests through Multi-Region Access Points.

### How it works

1. An Object Lambda Access Point uses a supporting access point to reach the original data. Lambda transforms `GET`, `LIST`, or `HEAD` responses, including filtering or redacting returned data.
2. The `authenticated-read` canned access control list (ACL) grants object `READ` to the AuthenticatedUsers group, which includes any authenticated AWS account.
3. A Multi-Region Access Point policy works with the destination bucket policy. Its own Block Public Access settings and applicable account and bucket blocks also apply.

### Exam cues

- If the question says an existing Object Lambda customer needs a redacted response without changing the original, think an Object Lambda Access Point, because Lambda can transform returned data.
- If the question says an S3 object uses `authenticated-read`, think any authenticated AWS account, because the grant is not limited to the owner's organization.
- If the question says a Multi-Region Access Point has its own access controls, think check the destination bucket and account blocks too, because those settings still apply.

### Remember

- Since November 7, 2025, S3 Object Lambda is limited to existing customers and selected partner solutions.
- Object Lambda transforms `GET`, `LIST`, and `HEAD` responses through a supporting access point.

> **Trap:** An authenticated AWS account is not necessarily in the bucket owner's organization. The `authenticated-read` grant includes any authenticated AWS account.
