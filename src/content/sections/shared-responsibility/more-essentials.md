---
title: "PLACEHOLDER shared-responsibility/more-essentials"
level: foundational
order: 20
facts:
  - id: pentest-unlisted
    text: Amazon S3, IAM and AWS STS are absent from the AWS permitted services list for security assessments without prior approval.
    source: https://aws.amazon.com/security/penetration-testing/
  - id: pentest
    text: Customers may run security assessments and penetration tests on their own resources for permitted services without prior AWS approval; DoS and DDoS tests are prohibited outside AWS's simulated DDoS testing policy.
    source: https://aws.amazon.com/security/penetration-testing/
  - id: pentest-c2
    text: "AWS requires prior approval for security testing that includes command and control."
    source: https://aws.amazon.com/security/penetration-testing/
  - id: pentest-databases
    text: "AWS lists Amazon RDS and Aurora as permitted services for assessments of customer resources without prior approval, subject to its testing policy."
    source: https://aws.amazon.com/security/penetration-testing/
cards:
  - id: shared-responsibility-017
    q: "Are Amazon S3, IAM and AWS STS on the AWS list of services permitted for security assessments without prior approval?"
    a: "No. Consult AWS Support or your account representative about testing services outside the permitted list."
    facts: [pentest-unlisted, pentest]
  - id: shared-responsibility-015
    q: "When does AWS require prior approval for security testing that includes command and control?"
    a: "Before conducting the test. The AWS penetration testing policy requires prior approval."
    facts: [pentest-c2]
  - id: shared-responsibility-016
    q: "Can customers assess their own Amazon RDS and Aurora resources without prior AWS approval?"
    a: "Yes, subject to the AWS penetration testing policy and its conditions."
    facts: [pentest-databases]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
