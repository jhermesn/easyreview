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
    text: "Monitor 5xxErrors for HTTP 5xx responses."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/metrics-dimensions.html#s3-request-cloudwatch-metrics
  - id: request-metrics-opt-in
    text: "S3 request metrics must be enabled to receive the 5xxErrors metric."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/cloudwatch-monitoring.html
  - id: server-access-logs-errors
    text: "S3 server access logs also support error monitoring."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance-guidelines.html#optimizing-performance-guidelines-get-range
cards:
  - id: s3-289
    q: "Can an Amazon Glacier vault archive be accessed as an S3 object or uploaded through the Glacier console?"
    a: "No. Standalone Glacier vaults are separate from S3, and its console does not upload or download archive data."
    facts: [glacier-separate, glacier-console]
  - id: s3-285
    q: "How can an S3 team monitor server error responses for a bucket?"
    a: "Enable S3 request metrics to monitor 5xxErrors in CloudWatch. Server access logs also support error monitoring."
    facts: [request-5xx, request-metrics-opt-in, server-access-logs-errors]
---
Enable S3 request metrics to monitor 5xxErrors in CloudWatch. Server access logs also support error monitoring. Operators also need to distinguish S3 objects from archives in the standalone Amazon Glacier service.

### How it works

1. Enable S3 request metrics to receive 5xxErrors in CloudWatch.
2. Monitor 5xxErrors for HTTP 5xx responses. Server access logs also support error monitoring.
3. For a standalone Amazon Glacier archive, recognize that its vault is separate from S3 and cannot be accessed through Amazon S3. The Glacier console does not upload or download archive data.

### Exam cues

- If the question says monitor S3 5xxErrors in CloudWatch, think enable S3 request metrics, because the metric must be enabled.
- If the question says monitor S3 errors, remember server access logs also support error monitoring.
- If the question says a Glacier vault archive cannot be accessed through S3, think the standalone Glacier service, because its archives are separate from S3 objects.

### Remember

- Monitor 5xxErrors for HTTP 5xx responses.
- The standalone Glacier console has no archive-data upload or download.

> **Trap:** A standalone Glacier vault archive cannot be accessed as an S3 object.
