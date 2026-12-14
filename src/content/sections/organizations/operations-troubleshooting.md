---
title: Organizations operations and troubleshooting
level: associate
order: 105
facts:
  - id: tag-iac-hook
    text: "Define required tag keys in the tag policy, activate AWS::TagPolicies::TaggingComplianceValidator in every relevant account and Region, and select Fail mode to block deployments missing required tags."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/enforce-required-tag-keys-iac.html
cards:
  - id: organizations-050
    q: "How can AWS Organizations enforce required tag keys in CloudFormation deployments?"
    a: "Define required tag keys in the tag policy, activate AWS::TagPolicies::TaggingComplianceValidator in every relevant account and Region, and select Fail mode to block deployments missing required tags."
    facts: [tag-iac-hook]
---
Enforcing required tag keys through CloudFormation needs a tag policy and the AWS::TagPolicies::TaggingComplianceValidator hook configured to block noncompliant deployments.

### How it works

1. Define required tag keys in the Organizations tag policy.
2. Activate AWS::TagPolicies::TaggingComplianceValidator in each relevant account and Region and configure Fail mode to block deployments missing required tags.

### Exam cues

- If the question says block CloudFormation deployments missing required tag keys, think tag policy plus AWS::TagPolicies::TaggingComplianceValidator in Fail mode, because Warn mode allows noncompliant deployments.

### Remember

- Define required tag keys in the tag policy.
- Activate the hook in each relevant account and Region and configure Fail mode.

> **Trap:** Hook activation in Warn mode allows noncompliant deployments; select Fail mode to block them.
