---
title: CloudHSM operations and troubleshooting
level: associate
order: 30
facts:
  - id: audit-cloudwatch
    text: "CloudHSM sends each HSM audit log to CloudWatch Logs in the customer account."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/get-audit-logs-from-cloudwatch.html
  - id: unwrap-import
    text: "CloudHSM CLI can import wrapped symmetric or private keys using key unwrap."
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/cloudhsm_cli-key-unwrap.html
cards:
  - id: cloudhsm-021
    q: "Where does AWS CloudHSM deliver HSM audit logs?"
    a: "CloudWatch Logs in the customer account."
    facts: [audit-cloudwatch]
  - id: cloudhsm-022
    q: "How can AWS CloudHSM import a wrapped private key?"
    a: "Use the CloudHSM CLI key unwrap operation."
    facts: [unwrap-import]
---
CloudHSM operators use CloudWatch Logs for HSM audit records and the CloudHSM CLI to import wrapped keys.

### How it works

1. Find each HSM's audit log in CloudWatch Logs in the customer account.
2. Use the CloudHSM CLI key unwrap operation to import a wrapped symmetric or private key.

### Exam cues

- If the question says locate CloudHSM audit records, think CloudWatch Logs in the customer account, because that is where CloudHSM sends them.
- If the question says import a wrapped private key, think CLI key unwrap, because that operation imports wrapped keys.

### Remember

- Each HSM's audit log goes to CloudWatch Logs.
- key unwrap supports wrapped symmetric and private keys.

> **Trap:** Audit records are delivered to CloudWatch Logs in the customer account.
