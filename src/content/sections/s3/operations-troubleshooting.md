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
  - id: pricing-estimate
    text: AWS Pricing Calculator estimates costs for planned AWS usage.
    source: https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html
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
  - id: s3-297
    q: Which AWS tool estimates the cost of planned Amazon S3 usage?
    a: AWS Pricing Calculator estimates planned AWS costs.
    facts: [pricing-estimate]
---
Enable S3 request metrics to monitor 5xxErrors in CloudWatch. Server access logs also support error monitoring. Operators also need to distinguish S3 objects from archives in the standalone Amazon Glacier service.

### How it works

1. Enable S3 request metrics to receive 5xxErrors in CloudWatch.
2. Monitor 5xxErrors for HTTP 5xx responses. Server access logs also support error monitoring.
3. For a standalone Amazon Glacier archive, recognize that its vault is separate from S3 and cannot be accessed through Amazon S3. The Glacier console does not upload or download archive data.

4. For a locked standalone Glacier Vault Lock policy, account for its immutable conditions.
5. Use a byte-range GET with the Range header to read only part of an S3 object; concurrent range requests can raise aggregate throughput.
6. Check that an S3 website bucket name matches the DNS record used to route traffic to it.
7. Configure AWS Budgets for actual or forecast cost alerts. Use AWS Pricing Calculator to estimate planned usage.

### Exam cues

- If the question says monitor S3 5xxErrors in CloudWatch, think enable S3 request metrics, because the metric must be enabled.
- If the question says monitor S3 errors, remember server access logs also support error monitoring.
- If the question says a Glacier vault archive cannot be accessed through S3, think the standalone Glacier service, because its archives are separate from S3 objects.

- If the question says change a locked standalone Glacier Vault Lock policy, think immutable conditions, because the locked policy cannot be changed.
- If the question says read only part of an S3 object, think a byte-range GET, because the Range header selects part of the object.
- If the question says an S3 website alias has a bucket naming problem, think match the DNS record name, because the bucket name must match it.
- If the question says alert on actual or forecast S3 costs, think AWS Budgets, because it alerts against a configured budget.
- If the question says estimate planned S3 usage costs, think AWS Pricing Calculator, because it estimates planned AWS usage.

### Remember

- Monitor 5xxErrors for HTTP 5xx responses.
- The standalone Glacier console has no archive-data upload or download.

- A locked standalone Glacier Vault Lock policy cannot be changed.
- An S3 website bucket name must match its DNS record.

> **Trap:** A standalone Glacier vault archive cannot be accessed as an S3 object.
