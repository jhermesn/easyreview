---
title: "Policy findings and suppression"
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
Amazon Macie policy findings tell responders that a bucket became less private after Macie was enabled. Two of them matter for access changes: one for public exposure and one for sharing outside the organization. Suppression rules then keep known noise out of the active list without deleting it.

### How it works

1. Macie is enabled and watches bucket ACLs and bucket policies. Policy findings cover security or privacy reductions caused by changes after that point, not conditions that were already there.
2. A change that grants anonymous access, or access to all authenticated IAM identities, produces S3BucketPublic.
3. A change that shares the bucket with an account outside the centrally managed Macie organization produces S3BucketSharedExternally.
4. Sensitive data findings are a separate kind: they report sensitive data detected in objects.
5. A suppression rule archives matching findings automatically. The suppressed findings stay available for review for up to 90 days.

| Finding | Change reported |
|---|---|
| S3BucketPublic | ACL or bucket policy grants anonymous access or access to all authenticated IAM identities |
| S3BucketSharedExternally | ACL or policy shares access with an account outside the Macie organization |

### Exam cues

- If the question says a bucket policy was changed to allow anonymous access, think S3BucketPublic, because it reports grants to anonymous users or all authenticated IAM identities.
- If the question says a bucket now shares data with an account outside the Macie organization, think S3BucketSharedExternally, because it reports external sharing changes.
- If the question says where to review findings hidden by a suppression rule, think archived findings, because suppression archives them and keeps them for up to 90 days.

### Remember

- S3BucketPublic: anonymous users or all authenticated IAM identities.
- S3BucketSharedExternally: an account outside the Macie organization.
- Policy findings follow changes made after Macie is enabled.
- Suppressed findings remain reviewable for up to 90 days.

> **Trap:** A suppression rule does not delete a finding. It archives it, and it stays reviewable for up to 90 days.
