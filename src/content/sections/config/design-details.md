---
title: Compliance notifications and remediation examples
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
AWS Config sends a notification when a resource's compliance status changes. Systems Manager Automation runbooks can also add tags or remove unrestricted SSH rules.

### How it works

1. When a resource's compliance status changes, AWS Config sends a compliance change notification.
2. For tagging, a Systems Manager Automation runbook can use `aws:createTags` to add tags to EC2 or managed instances.
3. For unrestricted SSH, the `AWS-DisableIncomingSSHOnPort22` runbook removes unrestricted inbound TCP port 22 rules from security groups.

### Exam cues

- If the question says a compliance status stays the same, think no new compliance change notification, because the status did not change.
- If the question says add tags to an EC2 or managed instance, think `aws:createTags` in an Automation runbook, because it can add those tags.
- If the question says remove unrestricted inbound SSH on port 22, think `AWS-DisableIncomingSSHOnPort22`, because it removes those security group rules.

### Remember

- Compliance change notifications follow a change in resource compliance status.
- `AWS-DisableIncomingSSHOnPort22` removes unrestricted inbound TCP port 22 rules.

> **Trap:** An unchanged compliance result does not generate a new compliance change notification.
