---
title: Scan coverage and Classic assessments
level: professional
order: 30
facts:
  - id: classic-model
    text: Historically, Inspector Classic assessed EC2 instances launched from golden AMIs using an Inspector agent, tag-selected assessment targets, and assessment templates.
    source: https://aws.amazon.com/blogs/security/how-to-set-up-continuous-golden-ami-vulnerability-assessments-with-amazon-inspector/
  - id: classic-retired
    text: Amazon Inspector Classic reached end of support on May 20, 2026.
    source: https://docs.aws.amazon.com/managedservices/latest/onboardingguide/inspector.html
  - id: initial-types
    text: First activation enables EC2, ECR, and Lambda standard scanning; Lambda code scanning and machine image scanning require separate activation.
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-resources.html
  - id: lambda-eligibility
    text: Eligible Lambda functions use a supported runtime, are $LATEST, were invoked or updated within 90 days, and are not excluded by tags.
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-lambda.html#supported-functions
cards:
  - id: inspector-005
    q: An older Amazon Inspector design uses tag-selected assessment targets, assessment templates, and an Inspector agent. Which version is this?
    a: Inspector Classic. Its support ended May 20, 2026. Current Inspector uses workload scan types.
    trap: true
    facts:
      - classic-model
      - classic-retired
      - initial-types
  - id: inspector-008
    q: An Amazon Inspector Lambda function has not been invoked or updated for more than 90 days. Why might it be outside scan coverage?
    a: Lambda scan eligibility requires an invocation or update within 90 days, a supported runtime, $LATEST, and no exclusion tag.
    trap: true
    facts:
      - lambda-eligibility
---
Amazon Inspector uses workload scan types to assess resources. Understanding which Lambda functions qualify helps explain scan coverage. First activation enables EC2, ECR, and Lambda standard scanning.

### How it works

1. For Lambda, check the function's eligibility: a supported runtime, `$LATEST`, recent invocation or update, and no exclusion tag.
2. Recognize the historical Inspector Classic assessment model: EC2 instances launched from golden AMIs used an Inspector agent, tag-selected assessment targets, and assessment templates.

### Exam cues

- If the question says a Lambda function has not been invoked or updated for more than 90 days, think scan eligibility, because recent activity is required.
- If the question says an Inspector agent, assessment targets, and templates, think Inspector Classic, because those describe its historical assessment model.

### Remember

- Lambda eligibility requires a supported runtime, `$LATEST`, an invocation or update within 90 days, and no exclusion tag.
- Lambda code scanning and machine image scanning require separate activation.
- Inspector Classic support ended May 20, 2026.

> **Trap:** An Inspector agent and tag-selected assessment targets describe Inspector Classic. Current Inspector uses workload scan types, and Classic support has ended.
