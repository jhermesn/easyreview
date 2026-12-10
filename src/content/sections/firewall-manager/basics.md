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
    text: "With automatic remediation disabled, a Firewall Manager WAF policy flags noncompliant resources without associating its web ACL."
    source: "https://aws.amazon.com/premiumsupport/knowledge-center/waf-web-acl-association-behavior/"
  - id: waf-replace-acl
    text: "Automatic remediation associates a Firewall Manager web ACL only when no web ACL is present unless replacement is enabled and allowed by the existing web ACL's ownership and type."
    source: "https://aws.amazon.com/premiumsupport/knowledge-center/waf-web-acl-association-behavior/"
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
    q: "An AWS Firewall Manager WAF policy shows noncompliant resources, but no web ACL is attached to them. Why?"
    a: "Automatic remediation is disabled on the policy.\nFirewall Manager only flags noncompliance until automatic remediation is enabled."
    facts: [waf-auto-remediate]
  - id: firewall-manager-014
    q: "Automatic remediation is enabled on an AWS Firewall Manager WAF policy, yet resources with an existing custom web ACL stay noncompliant. Why?"
    a: "Remediation alone does not replace an existing web ACL.\nReplacement depends on enabling the policy's replace setting and on the existing ACL's ownership and type."
    trap: true
    facts: [waf-replace-acl]
---
AWS Firewall Manager applies firewall protections across the accounts of an organization from one place.

### How it works

1. Define a policy, for example a set of AWS WAF rules.
2. Firewall Manager checks matching resources in every account. With automatic remediation enabled, it associates the policy web ACL; replacing an existing web ACL also requires the replace setting and compatible ownership or type.
3. New resources and accounts get the policy too.

### Exam cues

- If the question says apply WAF rule groups across protected resources, think a Firewall Manager WAF policy, because it manages their web ACLs.
- If the question says Firewall Manager flags resources without attaching a web ACL, think automatic remediation is off, because detection alone does not associate ACLs.
- If the question says remediation did not overwrite an existing web ACL, think the policy's replace setting and existing ACL ownership, because remediation alone only covers unprotected resources.
- If the question says the same firewall rules across many accounts, think Firewall Manager.

### Remember

- Covers WAF, Shield Advanced, security groups, network ACLs and Network Firewall.

> **Trap:** Firewall Manager does not filter traffic itself; it manages services such as AWS WAF that do.
