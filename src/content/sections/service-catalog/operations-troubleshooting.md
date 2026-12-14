---
title: Service Catalog operations and troubleshooting
level: associate
order: 90
facts:
  - id: required-tags-remediation
    text: "The AWS Config required-tags rule can use a custom Systems Manager Automation runbook to remediate tag errors."
    source: https://docs.aws.amazon.com/config/latest/developerguide/required-tags.html
  - id: getresources-untagged
    text: "The Resource Groups Tagging API GetResources operation excludes resources that have never been tagged."
    source: https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html
cards:
  - id: service-catalog-040
    q: "How can AWS Config remediate missing tags detected by its required-tags rule?"
    a: "Configure a custom Systems Manager Automation runbook for remediation."
    facts: [required-tags-remediation]
  - id: service-catalog-042
    q: "Can Resource Groups Tagging API GetResources find resources that have never had tags?"
    a: "No. GetResources excludes resources that have never been tagged."
    facts: [getresources-untagged]
---
Tag troubleshooting involves both remediation and discovery. AWS Config can remediate tag errors, while Resource Groups Tagging API has a limit on which untagged resources it returns.

### How it works

1. Use the AWS Config required-tags rule to detect tag errors.
2. Configure a custom Systems Manager Automation runbook for remediation.
3. When using GetResources, account for its exclusion of resources that have never been tagged.

### Exam cues

- If the question says remediate errors detected by required-tags, think a custom Automation runbook, because the Config rule can use it for remediation.
- If the question says GetResources misses a resource that never had tags, think its discovery limit, because the operation excludes never-tagged resources.

### Remember

- required-tags can use a custom Systems Manager Automation runbook.
- GetResources excludes resources that have never been tagged.

> **Trap:** GetResources does not discover every resource without tags. Never-tagged resources are excluded.
