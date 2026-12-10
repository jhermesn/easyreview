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
  - id: waf-auto-remediate
    text: A Firewall Manager WAF policy set to identify noncompliant resources without auto remediation creates its web ACLs but leaves them unassociated.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/create-policy.html#creating-firewall-manager-policy-for-waf
  - id: waf-replace-acl
    text: With auto remediation, a Firewall Manager WAF policy can also drop a resource's existing web ACL association, but never one that another active Firewall Manager policy manages.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/create-policy.html#creating-firewall-manager-policy-for-waf
cards:
  - id: firewall-manager-010
    q: "A company must apply the same AWS WAF rules to every account in its organization automatically. Which service fits?"
    a: "AWS Firewall Manager."
    facts: [central-rules]
  - id: firewall-manager-011
    q: "How can AWS Firewall Manager apply AWS WAF rule groups to protected resources across an organization?"
    a: "Use an AWS WAF policy to manage web ACLs and their rule groups for in-scope resources."
    facts: [waf-web-acls]
  - id: firewall-manager-013
    q: "An AWS Firewall Manager WAF policy is set to identify noncompliant resources without auto remediation. What happens to in-scope resources?"
    a: "Firewall Manager reports them as noncompliant and creates the policy's web ACL, but does not associate it with them."
    facts: [waf-auto-remediate]
  - id: firewall-manager-014
    q: "An AWS Firewall Manager WAF policy auto remediates and is set to remove existing web ACL associations. Which existing associations does it leave in place?"
    a: "Associations with web ACLs that another active Firewall Manager policy manages."
    trap: true
    facts: [waf-replace-acl]
---
AWS Firewall Manager applies firewall protections across the accounts of an organization from one place.

### How it works

1. Define a policy, for example a set of AWS WAF rules.
2. Firewall Manager checks matching resources in every account. With auto remediation, it associates the policy web ACL, and it can also remove existing associations unless another active Firewall Manager policy manages them.
3. New resources and accounts get the policy too.

### Exam cues

- If the question says apply WAF rule groups across protected resources, think a Firewall Manager WAF policy, because it manages their web ACLs.
- If the question says Firewall Manager flags resources without attaching a web ACL, think auto remediation is off, because the identify-only option does not associate ACLs.
- If the question says remediation left an existing web ACL association in place, think another active Firewall Manager policy, because the policy never removes associations another policy manages.
- If the question says the same firewall rules across many accounts, think Firewall Manager.

### Remember

- Covers WAF, Shield Advanced, security groups, network ACLs and Network Firewall.

> **Trap:** Firewall Manager does not filter traffic itself; it manages services such as AWS WAF that do.
