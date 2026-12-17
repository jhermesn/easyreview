---
title: Penetration testing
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
Customers can run security assessments and penetration tests on their own resources for permitted AWS services without prior AWS approval, subject to the AWS penetration testing policy. Not every service or test method is permitted without approval: some services are absent from the permitted list, DoS and DDoS tests are prohibited outside AWS's simulated DDoS testing policy, and tests that include command and control require prior approval.

### How it works

1. **Check the permitted services list:** Customers can assess their own resources for permitted services, such as Amazon RDS and Aurora, without prior AWS approval, subject to the testing policy.
2. **Check for unlisted services:** Services absent from the permitted list, including Amazon S3, IAM and AWS STS, are not covered for security assessments without prior approval.
3. **Check prohibited and approval-required activities:** AWS requires prior approval for security testing that includes command and control, and prohibits DoS and DDoS tests outside AWS's simulated DDoS testing policy.

### Exam cues

- If the question says assess Amazon S3, IAM or AWS STS, think the AWS permitted services list, because these services are absent from it for testing without prior approval.
- If the question says assess owned Amazon RDS or Aurora resources, think permitted without prior AWS approval, because AWS lists both on the permitted services list subject to its testing policy.
- If the question says a security test includes command and control, think prior AWS approval, because the AWS penetration testing policy requires it.
- If the question says DoS or DDoS testing, think prohibited outside AWS's simulated DDoS testing policy, because general DoS and DDoS tests are not permitted.

### Remember

- Permitted services (including Amazon RDS and Aurora): test customer-owned resources without prior AWS approval, subject to the testing policy.
- Absent from the permitted list: Amazon S3, IAM and AWS STS.
- Prior approval required: security testing that includes command and control.
- Prohibited: DoS and DDoS tests outside AWS's simulated DDoS testing policy.

> **Trap:** Permission to test your own resources on permitted services does not cover every AWS service or test method. Amazon S3, IAM and AWS STS are absent from the permitted list, and security testing that includes command and control requires prior AWS approval.
