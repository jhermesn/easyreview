---
title: "PLACEHOLDER s3/design-details-4"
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
