---
title: Findings reports and remediation
level: associate
order: 45
facts:
  - id: findings-report-export
    text: "Amazon Inspector can export a findings report to an S3 bucket as a CSV or JSON file, encrypted with an AWS KMS key that you choose."
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-managing-exporting-reports.html
  - id: findings-report-default
    text: Without filters, an Inspector findings report contains the current Region's active findings.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-managing-exporting-reports.html#findings-managing-exporting-console
  - id: findings-report-bucket-region
    text: The report destination bucket must share the AWS Region of the Inspector findings being exported.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-managing-exporting-reports.html#findings-managing-exporting-bucket-perms
  - id: findings-report-key-region
    text: The encryption key for an Inspector report must share the destination bucket's AWS Region.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-managing-exporting-reports.html#findings-managing-exporting-KMS
  - id: findings-report-bucket-policy
    text: The destination bucket policy must permit Inspector to write report objects.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-managing-exporting-reports.html#findings-managing-exporting-bucket-perms
  - id: findings-report-key-policy
    text: The report encryption key's policy must grant Inspector permission to use that key.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-managing-exporting-reports.html#findings-managing-exporting-KMS
  - id: findings-remediation-details
    text: Inspector findings describe affected resources, severity, and remediation guidance for the detected vulnerability.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-understanding.html
  - id: report-api
    text: "The Inspector CreateFindingsReport API creates a findings report."
    source: https://docs.aws.amazon.com/inspector/v2/APIReference/API_CreateFindingsReport.html
  - id: closed-after-fix
    text: "Amazon Inspector marks a finding Closed when it has been remediated, and closes findings for a resource that is deleted or no longer eligible for scanning."
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-understanding.html
cards:
  - id: inspector-015
    q: "A security team needs a CSV or JSON file of its Amazon Inspector findings for review outside the console. What must it provide when it exports the report?"
    a: "An S3 bucket for the report and an AWS KMS key to encrypt it.\nThe export file format is CSV or JSON."
    facts: [findings-report-export]
  - id: inspector-016
    q: An Amazon Inspector findings report cannot be exported to S3. What should an operator check about the
      destination bucket and encryption key?
    a: Check Region alignment and resource policies. The bucket must share the findings' Region, the KMS key
      must share the bucket's Region, and both policies must allow Inspector to write and encrypt the report.
    facts:
    - findings-report-bucket-region
    - findings-report-key-region
    - findings-report-bucket-policy
    - findings-report-key-policy
  - id: inspector-017
    q: "An operator patched the vulnerable package that an Amazon Inspector finding reported. What happens to the finding?"
    a: "Amazon Inspector marks it Closed once the finding has been remediated."
    facts: [closed-after-fix]
---
Amazon Inspector findings describe affected resources, severity, and how to remediate a detected vulnerability. Export a findings report when a team needs a CSV or JSON file for review outside the console. The export goes to Amazon S3 and uses the AWS KMS key you select for encryption.

### How it works

1. Review the finding's affected resources, severity, and remediation guidance to determine the work needed for the vulnerability.
2. Check the report scope. Without filters, the export includes active findings in the current AWS Region.
3. Select an S3 destination in the findings' Region and a KMS encryption key in the bucket's Region.
4. Check both resource policies. The bucket policy must allow Inspector to write report objects, and the key policy must allow Inspector to use the encryption key.
5. Export in CSV or JSON format. If export fails, investigate Region alignment and those resource policies.

### Exam cues

- If the question says which Amazon Inspector API can automation call to create a findings report, think createFindingsReport, because the Inspector CreateFindingsReport API creates a findings report.

- If the question says review Inspector findings outside the console, think an encrypted report in S3, because Inspector exports CSV or JSON using a selected KMS key.
- If the question says the report omits non-active findings, think the default scope, because an unfiltered export includes active findings in the current Region.
- If the question says export fails despite selecting a bucket and key, think Regions and resource policies, because the destination and key need the required Region placement and Inspector access.
- If the question says decide what to fix, think the finding's remediation guidance, because the finding describes the affected resource and vulnerability.
- If the question says what happens to a finding after the fix, think Closed, because Inspector closes remediated findings.

### Remember

- Formats: CSV or JSON. Destination: S3. Encryption: your selected KMS key.
- Default scope: active findings in the current Region.
- Align the findings, destination bucket, and encryption key in the same Region.
- Bucket and key policies must both allow Inspector access.

> **Trap:** Selecting an S3 bucket and KMS key is not enough for a successful export. Their Regions must align with the findings, and their resource policies must allow Inspector to write and encrypt the report.
