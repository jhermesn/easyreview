---
title: Findings reports and remediation
level: associate
order: 45
facts:
  - id: findings-report-export
    text: "Amazon Inspector can export a findings report to an S3 bucket as a CSV or JSON file, encrypted with an AWS KMS key that you choose."
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-managing-exporting-reports.html
cards:
  - id: inspector-015
    q: "A security team needs a CSV or JSON file of its Amazon Inspector findings for review outside the console. What must it provide when it exports the report?"
    a: "An S3 bucket for the report and an AWS KMS key to encrypt it.\nThe export file format is CSV or JSON."
    facts: [findings-report-export]
---
PLACEHOLDER
