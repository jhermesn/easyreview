---
title: "Firewall Manager basics"
level: foundational
order: 5
facts:
  - id: central-rules
    text: "AWS Firewall Manager manages protections such as AWS WAF, Shield Advanced, security groups, network ACLs and Network Firewall across many accounts and resources from one place."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html#fms-chapter
  - id: "waf-web-acls"
    text: "Firewall Manager AWS WAF policies manage web ACLs and insert policy rule groups for in-scope resources."
    source: "https://docs.aws.amazon.com/waf/latest/developerguide/how-fms-manages-web-acls.html"
  - id: waf-replace-acl
    text: With auto remediation, a Firewall Manager WAF policy can also drop a resource's existing web ACL association, but never one that another active Firewall Manager policy manages.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/create-policy.html#creating-firewall-manager-policy-for-waf
  - id: administrator-replacement
    text: "To change the default Firewall Manager administrator, each other administrator revokes itself first, then the default administrator revokes itself, and the Organizations management account designates the replacement."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/fms-change-administrator.html
  - id: administrator-policy-deletion
    text: "Revoking a Firewall Manager administrator deletes the Firewall Manager policies created by that account."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/fms-deleting-administrators.html
cards:
  - id: firewall-manager-010
    q: "A company must apply the same AWS WAF rules to every account in its organization automatically. Which service fits?"
    a: "AWS Firewall Manager."
    facts: [central-rules]
  - id: firewall-manager-011
    q: "How can AWS Firewall Manager apply AWS WAF rule groups to protected resources across an organization?"
    a: "Use an AWS WAF policy to manage web ACLs and their rule groups for in-scope resources."
    facts: [waf-web-acls]
  - id: firewall-manager-014
    q: "Does AWS Firewall Manager inspect and filter incoming network traffic directly?"
    a: "No. AWS Firewall Manager centrally manages protections such as AWS WAF, Shield Advanced, security groups, network ACLs and Network Firewall across accounts."
    trap: true
    facts: [central-rules]
  - id: firewall-manager-015
    q: "How does an organization replace its default AWS Firewall Manager administrator?"
    a: "Other administrators revoke themselves first, then the default administrator revokes itself. The Organizations management account designates the replacement."
    facts: [administrator-replacement]
  - id: firewall-manager-016
    q: "What happens to Firewall Manager policies created by an administrator account when that account revokes its Firewall Manager administrator privileges?"
    a: "Firewall Manager deletes the policies created by that administrator account."
    facts: [administrator-policy-deletion]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [firewall-manager-014]
---
AWS Firewall Manager applies firewall protections across the accounts of an organization from one place.

### How it works

1. Define a policy, for example a set of AWS WAF rules.
2. Firewall Manager manages web ACLs and rule groups for in-scope resources.
3. With auto remediation, it can remove existing web ACL associations unless another active Firewall Manager policy manages them.

### Exam cues

- If the question says replace the default Firewall Manager administrator, think revoke other administrators first, because the default administrator must leave last.
- If the question says revoke a Firewall Manager administrator, think policy deletion, because its Firewall Manager policies are deleted.
- If the question says apply WAF rule groups across protected resources, think a Firewall Manager WAF policy, because it manages their web ACLs.
- If the question says remediation left an existing web ACL association in place, think another active Firewall Manager policy, because the policy never removes associations another policy manages.
- If the question says the same firewall rules across many accounts, think Firewall Manager.

### Remember

- Covers WAF, Shield Advanced, security groups, network ACLs and Network Firewall.

> **Trap:** Firewall Manager does not filter traffic itself; it manages services such as AWS WAF that do.
