---
title: AWS Health operations and troubleshooting
level: associate
order: 900
facts:
  - id: health-api
    text: The AWS Health API lets applications retrieve events and information about affected resources.
    source: https://docs.aws.amazon.com/health/latest/APIReference/Welcome.html
  - id: health-api-plan
    text: AWS Health API access requires an eligible AWS Support plan.
    source: https://docs.aws.amazon.com/health/latest/APIReference/Welcome.html
cards:
  - id: health-023
    q: How can an application retrieve AWS Health events and affected resource information?
    a: Use the AWS Health API with an eligible AWS Support plan.
    facts: [health-api, health-api-plan]
---
AWS Health API integration lets applications retrieve event details and affected resource information.

### How it works

1. Check that the account has an eligible AWS Support plan for AWS Health API access.
2. Use the AWS Health API to retrieve events and information about affected resources.

### Exam cues

- If the question says retrieve AWS Health events programmatically, think the AWS Health API, because it returns events and affected resource information.
- If the question says prepare AWS Health API access, think check the support plan, because API access requires an eligible AWS Support plan.

### Remember

- AWS Health API access requires an eligible AWS Support plan.

> **Trap:** Include support-plan eligibility when planning AWS Health API access.
