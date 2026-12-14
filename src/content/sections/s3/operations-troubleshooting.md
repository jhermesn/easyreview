---
title: S3 operations and troubleshooting
level: associate
order: 270
facts:
  - id: glacier-separate
    text: "The standalone Amazon Glacier service stores archives in vaults that cannot be accessed through Amazon S3."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html#glacier-storage-vs-service
  - id: glacier-console
    text: "The standalone Amazon Glacier service has no console upload or download for archive data."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html#glacier-storage-vs-service
  - id: request-5xx
    text: "The S3 request metric 5xxErrors measures HTTP 5xx responses."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/metrics-dimensions.html#s3-request-cloudwatch-metrics
  - id: request-metrics-opt-in
    text: "S3 request metrics must be enabled to receive the 5xxErrors metric."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/cloudwatch-monitoring.html
cards:
  - id: s3-289
    q: "Can an Amazon Glacier vault archive be accessed as an S3 object or uploaded through the Glacier console?"
    a: "No. Standalone Glacier vaults are separate from S3, and its console does not upload or download archive data."
    facts: [glacier-separate, glacier-console]
  - id: s3-285
    q: "How can an S3 team monitor server error responses for a bucket?"
    a: "Enable request metrics and monitor 5xxErrors in CloudWatch."
    facts: [request-5xx, request-metrics-opt-in]
---
S3 server-error monitoring requires request metrics. Operators also need to distinguish S3 objects from archives in the standalone Amazon Glacier service.

### How it works

1. Enable S3 request metrics for the bucket.
2. Monitor 5xxErrors in CloudWatch to count HTTP 5xx responses.
3. For a standalone Amazon Glacier archive, recognize that its vault is separate from S3 and cannot be accessed through Amazon S3. The Glacier console does not upload or download archive data.

### Exam cues

- If the question says S3 server-error metrics are needed, think enable request metrics, because 5xxErrors requires them.
- If the question says a Glacier vault archive cannot be accessed through S3, think the standalone Glacier service, because its archives are separate from S3 objects.

### Remember

- 5xxErrors measures HTTP 5xx responses.
- The standalone Glacier console has no archive-data upload or download.

> **Trap:** A standalone Glacier vault archive cannot be accessed as an S3 object.
