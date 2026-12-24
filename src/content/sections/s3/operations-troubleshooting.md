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
  - id: vault-lock-policy
    text: A locked standalone Amazon Glacier Vault Lock policy enforces its conditions and cannot be changed.
    source: https://docs.aws.amazon.com/amazonglacier/latest/dev/vault-lock.html
  - id: byte-range
    text: A GET with the Range header fetches only part of an object, and concurrent range requests on one object
      raise aggregate throughput.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance-guidelines.html#optimizing-performance-guidelines-get-range
  - id: website-bucket-name
    text: An S3 website bucket name must match the DNS record used to route traffic to it.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-s3-bucket-website-hosting.html
  - id: budget-cost-alert
    text: AWS Budgets can alert on actual or forecast costs against a configured budget.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
  - id: notification-permissions
    text: "Before S3 can deliver event notifications, it needs permission to publish to the SNS topic or SQS queue or to invoke the Lambda function. The console adds the Lambda permission when it configures the notification; with the API or CLI the operator adds it."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/grant-destinations-permissions-to-s3.html
  - id: storage-request-metrics
    text: "S3 reports bucket storage metrics such as BucketSizeBytes and NumberOfObjects to CloudWatch once per day at no extra cost; request metrics come at 1-minute intervals only after they are enabled and are billed like custom metrics."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/cloudwatch-monitoring.html
  - id: expired-delete-marker
    text: "In a versioned bucket, the lifecycle ExpiredObjectDeleteMarker action removes delete markers that have no noncurrent versions left."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html#intro-lifecycle-rules-actions
  - id: public-read-runbook
    text: "The AWSSupport-TroubleshootS3PublicRead Automation runbook diagnoses why objects in a public S3 bucket can't be read; it checks settings such as Block Public Access and does not evaluate AWS Organizations service control policies."
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-troubleshoots3publicread.html
  - id: notification-save-check
    text: "When a notification is added to an S3 bucket, S3 also checks the destinations of its other notifications, so one that was deleted or lacks permission blocks the change."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-s3-example.html
cards:
  - id: s3-289
    q: "Can an Amazon Glacier vault archive be accessed as an S3 object or uploaded through the Glacier console?"
    a: "No. Standalone Glacier vaults are separate from S3, and its console does not upload or download archive data."
    facts: [glacier-separate, glacier-console]
  - id: s3-285
    q: "How can an S3 team monitor server error responses for a bucket?"
    a: "Enable S3 request metrics to monitor 5xxErrors in CloudWatch. Server access logs also support error monitoring."
    facts: [request-5xx, request-metrics-opt-in, server-access-logs-errors]
  - id: s3-300
    q: Can a locked standalone Amazon Glacier Vault Lock policy be changed?
    a: No. The locked policy enforces its conditions and cannot be changed.
    facts: [vault-lock-policy]
  - id: s3-290
    q: "An application downloads entire large S3 objects but only needs part of each object. Which request should the operator use to reduce the data read?"
    a: "Use a byte-range GET with the Range header to retrieve only the required part of the object."
    facts: ["byte-range"]
  - id: s3-299
    q: "What naming requirement must an S3 website bucket meet for a Route 53 alias record?"
    a: The bucket name must exactly match the DNS record name.
    facts: [website-bucket-name]
  - id: s3-296
    q: Which AWS tool alerts on actual or forecast Amazon S3 costs against a budget?
    a: AWS Budgets tracks costs against a configured budget and sends alerts.
    facts: [budget-cost-alert]
  - id: s3-302
    q: "An S3 event notification to a Lambda function was configured with the AWS CLI, and the function is never invoked. What should the operator check first?"
    a: "The function resource-based policy: it must allow Amazon S3 to invoke the function. The console adds this permission automatically, but the CLI does not."
    facts: [notification-permissions]
  - id: s3-303
    q: "An Amazon S3 BucketSizeBytes graph in CloudWatch changes only once a day, and the team needs per-minute request activity. What should the operator do?"
    a: "Enable S3 request metrics on the bucket. Storage metrics are reported daily; request metrics arrive every minute once enabled and are billed like custom metrics."
    facts: [storage-request-metrics]
  - id: s3-304
    q: "A versioned Amazon S3 bucket keeps delete markers whose noncurrent versions have all expired. Which lifecycle action removes them?"
    a: "ExpiredObjectDeleteMarker. It removes delete markers that have no noncurrent versions left."
    facts: [expired-delete-marker]
  - id: s3-407
    q: "Anonymous users can't read objects in an S3 bucket that should be public. Which AWS-owned Automation runbook helps to find the cause?"
    a: "`AWSSupport-TroubleshootS3PublicRead`.\nIt does not evaluate service control policies, so check those separately."
    facts: [public-read-runbook]
  - id: s3-408
    q: "A new S3 event notification with a valid AWS Lambda function fails with \"Unable to validate the following destination configurations\". What should be checked?"
    a: "The other notifications of the bucket. One may point to a deleted resource or one without permission.\nS3 checks every destination when the configuration changes."
    trap: true
    facts: [notification-save-check]
---
Enable S3 request metrics to monitor 5xxErrors in CloudWatch. Server access logs also support error monitoring. Operators also need to distinguish S3 objects from archives in the standalone Amazon Glacier service.

### How it works

1. Enable S3 request metrics to receive 5xxErrors in CloudWatch.
2. Monitor 5xxErrors for HTTP 5xx responses. Server access logs also support error monitoring.
3. For a standalone Amazon Glacier archive, recognize that its vault is separate from S3 and cannot be accessed through Amazon S3. The Glacier console does not upload or download archive data.

4. For a locked standalone Glacier Vault Lock policy, account for its immutable conditions.
5. Use a byte-range GET with the Range header to read only part of an S3 object; concurrent range requests can raise aggregate throughput.
6. Check that an S3 website bucket name matches the DNS record used to route traffic to it.
7. Configure AWS Budgets for actual or forecast cost alerts.

### Exam cues

- If the question says monitor S3 5xxErrors in CloudWatch, think enable S3 request metrics, because the metric must be enabled.
- If the question says monitor S3 errors, remember server access logs also support error monitoring.
- If the question says a Glacier vault archive cannot be accessed through S3, think the standalone Glacier service, because its archives are separate from S3 objects.

- If the question says change a locked standalone Glacier Vault Lock policy, think immutable conditions, because the locked policy cannot be changed.
- If the question says read only part of an S3 object, think a byte-range GET, because the Range header selects part of the object.
- If the question says an S3 website alias has a bucket naming problem, think match the DNS record name, because the bucket name must match it.
- If the question says alert on actual or forecast S3 costs, think AWS Budgets, because it alerts against a configured budget.
- If the question says an S3 notification configured with the CLI never invokes Lambda, think the function's resource-based policy, because only the console adds the S3 invoke permission.
- If the question says S3 storage graphs update once a day, think daily storage metrics, because per-minute request metrics must be enabled separately.
- If the question says leftover delete markers in a versioned bucket, think the ExpiredObjectDeleteMarker lifecycle action, because it removes markers with no noncurrent versions.

### Remember

- Monitor 5xxErrors for HTTP 5xx responses.
- The standalone Glacier console has no archive-data upload or download.

- A locked standalone Glacier Vault Lock policy cannot be changed.
- An S3 website bucket name must match its DNS record.
- A stale destination in one S3 notification blocks changes to all of them.

> **Trap:** A standalone Glacier vault archive cannot be accessed as an S3 object.
