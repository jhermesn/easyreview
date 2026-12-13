---
title: "PLACEHOLDER config/design-details"
level: associate
order: 80
facts:
  - id: compliance-change-only
    text: "AWS Config sends a compliance change notification when a resource compliance status changes."
    source: https://docs.aws.amazon.com/config/latest/developerguide/how-does-config-work.html
  - id: tag-runbook
    text: "A Systems Manager Automation runbook can add tags to EC2 and managed instances using aws:createTags."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-createtag.html
  - id: disable-ssh-runbook
    text: "The Systems Manager Automation runbook AWS-DisableIncomingSSHOnPort22 removes unrestricted inbound TCP port 22 security group rules."
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/disable-incoming-ssh.html
cards:
  - id: config-074
    q: "Does an unchanged AWS Config compliance result generate a new compliance change notification?"
    a: "No. A compliance change notification follows a change in status."
    facts: [compliance-change-only]
  - id: config-077
    q: "How can an AWS Config remediation add resource tags?"
    a: "Use a Systems Manager Automation runbook with an appropriate tagging action."
    facts: [tag-runbook]
  - id: config-078
    q: "Which Systems Manager runbook can remediate an AWS Config finding for unrestricted SSH on port 22?"
    a: "AWS-DisableIncomingSSHOnPort22 removes unrestricted inbound TCP port 22 rules."
    facts: [disable-ssh-runbook]

---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
