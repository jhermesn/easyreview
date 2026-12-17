---
title: Root account essentials
level: foundational
order: 210
facts:
  - id: tasks-account
    text: Root-only account tasks include changing a standalone account's email address, root password and root access keys, closing a standalone account, reopening a closed account, and restoring permissions when the only IAM administrator revoked their own.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-tasks.html#root-user-tasks
  - id: group-email
    text: "AWS recommends a business-managed group email address for the root user, so messages from AWS reach several people even when someone is away."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html#ru-bp-group
  - id: central-root
    text: With AWS Organizations, centralized root access lets the management account remove root user credentials from member accounts; new member accounts then have no root user credentials by default.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-tasks.html#id_root-user-access-management
cards:
  - id: iam-074
    q: Which identity must close a standalone AWS account that is not in AWS Organizations?
    a: The root user.
    facts: [tasks-account]
  - id: iam-076
    q: "What kind of email address does AWS recommend for a business account's root user?"
    a: "A business-managed group email address so AWS messages reach multiple people."
    facts: [group-email]
  - id: iam-103
    q: "How can AWS Organizations centrally remove root user credentials from member accounts?"
    a: "Use centralized root access. New member accounts then have no root user credentials by default."
    facts: [central-root]
revised:
  - date: 2026-11-23
    note: The root credential card now tests centralized root access.
    cards: [iam-103]
---
Some AWS account tasks require the root user. AWS recommends a business-managed group email address so messages reach several people, and centralized root access in AWS Organizations can remove root credentials from member accounts.

### How it works

1. Use the root user for root-only account tasks, such as closing or reopening a standalone account.
2. Use AWS's recommended business-managed group email address for the root user, so messages reach several people.
3. In AWS Organizations, use centralized root access to remove root credentials from member accounts. New member accounts then have no root credentials by default.

### Exam cues

- If the question asks who can close a standalone account outside AWS Organizations, think the root user, because this is a root-only task.
- If the question asks what email address to use for a business account's root user, think a business-managed group address, because AWS messages can reach several people.
- If the question asks how to remove member-account root credentials centrally, think centralized root access in AWS Organizations.

### Remember

- AWS recommends a business-managed group email for the root user.
- New member accounts have no root user credentials by default when centralized root access is used.

> **Trap:** Do not assume a new member account has root user credentials when centralized root access is enabled.
