---
title: "PLACEHOLDER macie/operations-in-depth"
level: professional
order: 30
facts:
  - id: bucket-public-change
    text: "Macie reports S3BucketPublic when a bucket ACL or bucket policy changes to grant access to anonymous users or to all authenticated IAM identities."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-policy-types
  - id: finding-types
    text: Policy findings report bucket security or privacy reductions caused by changes after Macie is enabled, not unchanged pre-existing conditions; sensitive data findings report sensitive data detected in objects.
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-policy-types
  - id: bucket-external-sharing
    text: "Macie reports S3BucketSharedExternally when a bucket ACL or policy changes to share access with an account outside the centrally managed Macie organization."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-policy-types
  - id: suppressed-findings
    text: "A Macie suppression rule archives matching findings automatically; the suppressed findings remain available for review for up to 90 days."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-suppression-view-findings.html
cards:
  - id: macie-017
    q: "An S3 bucket policy is changed after Amazon Macie is enabled to allow anonymous access. Which Macie finding identifies this change?"
    a: "S3BucketPublic, a policy finding for an ACL or bucket policy change granting anonymous access or access to all authenticated IAM identities."
    facts: [bucket-public-change, finding-types]
  - id: macie-018
    q: "An S3 bucket policy starts sharing data with an account outside the Amazon Macie organization. Which Macie finding should responders investigate?"
    a: "S3BucketSharedExternally, the policy finding for a change that shares the bucket outside the Macie organization."
    facts: [bucket-external-sharing, finding-types]
  - id: macie-022
    q: "An Amazon Macie suppression rule matches a finding. Where can investigators review it, and for how long?"
    a: "Review archived findings. Suppression archives the finding automatically, and it remains available for up to 90 days."
    facts: [suppressed-findings]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
