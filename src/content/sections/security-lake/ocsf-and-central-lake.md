---
title: OCSF and the central security data lake
level: associate
order: 10
facts:
  - id: ocsf
    text: The Open Cybersecurity Schema Framework (OCSF) is an open-source effort by AWS and security partners that defines a standard schema for common security events.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/open-cybersecurity-schema-framework.html
  - id: auto-convert
    text: Security Lake automatically converts logs and events from natively supported AWS services to the OCSF schema, then stores them in an S3 bucket in your own account, one bucket per Region.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/open-cybersecurity-schema-framework.html
  - id: custom-sources
    text: Data written to Security Lake from a custom source must follow the OCSF schema and the Apache Parquet format.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/open-cybersecurity-schema-framework.html
  - id: third-party
    text: Security Lake can also hold data from third-party security solutions, other clouds and internal applications, provided it has been converted to OCSF.
    source: https://aws.amazon.com/security-lake/features/
cards:
  - id: security-lake-001
    q: Which schema does Amazon Security Lake normalize AWS logs and security findings into?
    a: The Open Cybersecurity Schema Framework (OCSF), stored as Apache Parquet in S3.
    facts: [ocsf, auto-convert]
  - id: security-lake-002
    q: A security team wants CloudTrail, VPC Flow Logs, Route 53 Resolver logs and findings from a third-party tool in one queryable store that they own, in a common format. What should they use?
    a: Amazon Security Lake. It normalizes native AWS sources to OCSF automatically and accepts third-party data that is already in OCSF.
    facts: [auto-convert, third-party]
  - id: security-lake-003
    q: An application writes its own logs into Amazon Security Lake as a custom source. What must the data look like?
    a: It must follow the OCSF schema and be in Apache Parquet format. Security Lake does not convert custom data for you.
    trap: true
    facts: [custom-sources]
  - id: security-lake-004
    q: In which account and in what layout does Amazon Security Lake keep the normalized data it collects?
    a: In S3 buckets in your own AWS account, one bucket per Region.
    facts: [auto-convert]
---
Amazon Security Lake builds a security data lake from many sources and normalizes it, so one query works across them. Mental model: a purpose-built S3 lake where every record already speaks OCSF.

### How it works

1. Enable Security Lake and choose the sources and Regions.
2. Native AWS sources are converted to OCSF automatically.
3. Custom sources must send data using OCSF and Apache Parquet.
4. Data lands in S3 in your account, one bucket per Region, ready for analytics tools.

### Exam cues

- If the question says normalize logs from many sources into one open schema, think Security Lake and OCSF, because the conversion is built in.
- If the question says custom log source, think OCSF plus Parquet, because Security Lake only converts native sources.
- If the question says integrate with third-party security tools, think OCSF, because it is the common format.

### Remember

- OCSF is open source and shared by AWS and partners.
- One S3 bucket per Region, in your account.
- Custom sources: OCSF and Parquet.

> **Trap:** Security Lake is not a detection service. GuardDuty and Security Hub detect; Security Lake stores and normalizes.
