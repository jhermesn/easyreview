---
title: Organizations operations and troubleshooting
level: associate
order: 105
facts:
  - id: tag-iac-hook
    text: "To enforce required tag keys through CloudFormation, configure the tag policy and activate the tagging compliance hook in each relevant account and Region."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/enforce-required-tag-keys-iac.html
cards:
  - id: organizations-050
    q: "How can AWS Organizations enforce required tag keys in CloudFormation deployments?"
    a: "Define required keys in the tag policy and activate the tagging compliance hook in each relevant account and Region. Configure fail mode to block noncompliant deployments."
    facts: [tag-iac-hook]
---
Enforcing required tag keys through CloudFormation needs both an Organizations tag policy and activation of the tagging compliance hook.

### How it works

1. Configure the Organizations tag policy for the required tag keys.
2. Activate the tagging compliance hook in each relevant account and Region.

### Exam cues

- If the question says enforce required tag keys through CloudFormation, think tag policy plus tagging compliance hook, because the hook must be activated in each relevant account and Region.

### Remember

- Configure the tag policy and activate the hook.
- Hook activation is required in each relevant account and Region.

> **Trap:** A configured tag policy alone does not complete the setup; the tagging compliance hook must also be activated.
