---
title: WAF policies and policy scope
level: professional
order: 15
facts:
  - id: all-features
    text: "Firewall Manager works only in an organization enabled for all features; an organization with consolidated billing features alone must enable all features first."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/join-aws-orgs.html
  - id: scope-accounts
    text: "A Firewall Manager policy covers the whole organization, only the listed accounts and organizational units (OUs), or everything except the listed ones. Listing an OU also covers its child OUs and accounts added to them later."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/create-policy.html#creating-firewall-manager-policy-for-waf
  - id: scope-tags
    text: "Within the accounts in scope, resource tags can include or exclude resources of the type that the policy protects."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/policy-scope.html
  - id: scope-new
    text: "Firewall Manager applies a policy to new accounts and resources that fall within its scope as they are added."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/policy-scope.html
  - id: scope-leave
    text: "Protections stay on an account or resource that leaves the policy scope unless the policy has automatic removal selected. That option does not exist for Shield Advanced and AWS WAF Classic policies."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/policy-scope.html
  - id: waf-remediate
    text: "A Firewall Manager WAF policy with auto remediation associates its web ACL with noncompliant in-scope resources. Without it, the policy only identifies them."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/create-policy.html#creating-firewall-manager-policy-for-waf
  - id: waf-rule-order
    text: "In a web ACL managed by Firewall Manager, AWS WAF evaluates the policy's first rule groups, then the rules added by the account, then the policy's last rule groups."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-policies-rule-groups.html
  - id: waf-rule-groups
    text: "A Firewall Manager WAF policy accepts rule groups, either managed or your own, and not individual rules. Your own rule groups must exist before the policy."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-policies-rule-groups.html
  - id: waf-retrofit
    text: "By default a Firewall Manager WAF policy creates new web ACLs. With retrofitting it adds its rule groups to web ACLs already in use, if they belong to a customer account and are associated only with in-scope resources."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/how-fms-manages-web-acls.html
  - id: successor
    text: "AWS Network Security Manager is replacing Firewall Manager. Both services run side by side for now, and existing Firewall Manager policies keep working."
    source: https://docs.aws.amazon.com/network-security-manager/latest/devguide/firewall-manager.html
  - id: successor-date
    text: "AWS Network Security Manager became generally available on September 24, 2026, first in US East (N. Virginia), with support for AWS WAF and Shield Advanced."
    source: https://aws.amazon.com/about-aws/whats-new/2026/09/network-security-manager-us-east-va/
cards:
  - id: firewall-manager-018
    q: "An organization in AWS Organizations uses only consolidated billing. It wants AWS Firewall Manager to enforce AWS WAF rules in every account. What must change first?"
    a: "Enable all features in the organization.\nFirewall Manager does not work with consolidated billing features alone."
    trap: true
    facts: [all-features]
  - id: firewall-manager-019
    q: "New accounts join an OU every week, and each new Application Load Balancer there needs the same AWS WAF rule groups with no manual step. What should be configured?"
    a: "A Firewall Manager WAF policy scoped to the OU, with auto remediation.\nIt covers accounts and resources added later and associates the web ACL for them."
    facts: [scope-accounts, scope-new, waf-remediate]
  - id: firewall-manager-020
    q: "A Firewall Manager WAF policy includes a fixed list of account IDs. A new account is created in the same organization. Is it protected?"
    a: "No. A list covers only the accounts on it.\nScope the policy to the organization or to an OU so that new accounts are covered."
    trap: true
    facts: [scope-accounts, scope-new]
  - id: firewall-manager-021
    q: "Account teams add their own rules to web ACLs managed by an AWS Firewall Manager policy. Can those rules run before the central baseline rules?"
    a: "Not when the baseline is in the policy's first rule groups.\nOrder: first rule groups, account rules, last rule groups."
    facts: [waf-rule-order]
  - id: firewall-manager-022
    q: "Applications already have tuned AWS WAF web ACLs. A central team wants to add mandatory rule groups through Firewall Manager without replacing them. Which setting fits?"
    a: "Retrofit existing web ACLs.\nThe policy adds its first and last rule groups around the existing rules. The default setting creates new web ACLs."
    facts: [waf-retrofit, waf-rule-order]
  - id: firewall-manager-023
    q: "An account moves out of the scope of an AWS Firewall Manager WAF policy. Does its load balancer lose the web ACL?"
    a: "Not by default.\nFirewall Manager removes protections only when the policy is set to remove them from resources that leave its scope."
    trap: true
    facts: [scope-leave]
---
An AWS Firewall Manager WAF policy gives every in-scope resource the same baseline of AWS WAF rule groups. The policy scope decides which accounts and resources get it, today and later. Mental model: the scope is a standing query, and the policy acts on whatever matches it.

### How it works

1. Enable all features in the organization and choose the Firewall Manager administrator account.
2. Create the rule groups you own, or choose managed ones. The policy takes rule groups, not single rules.
3. Set the scope: the organization, a list of accounts and OUs, or everything except a list. Narrow it with resource tags.
4. Choose what happens to web ACLs already in use: create new ones, or retrofit the existing ones.
5. Turn on auto remediation so that the web ACL is associated with noncompliant resources.

| Scope choice | A new account in the organization |
|---|---|
| Whole organization | Covered |
| Listed OU | Covered when it joins the OU or a child OU |
| Listed accounts | Not covered |
| All except listed accounts and OUs | Covered unless it belongs to a listed OU |

### Exam cues

- If the question says the same WAF rules for every account, present and future, think a Firewall Manager WAF policy with auto remediation, because it applies to resources as they are added.
- If the question says teams keep their own rules under a central baseline, think first and last rule groups, because account rules run between them.
- If the question says keep existing web ACLs, think retrofitting, because the default creates new ones.

### Remember

- All features must be enabled in the organization.
- An OU in the scope includes its child OUs and later accounts.
- Evaluation order: first rule groups, account rules, last rule groups.
- Leaving the scope keeps the protection unless automatic removal is selected.
- AWS Network Security Manager (September 2026) is the successor. Existing Firewall Manager policies keep working.

> **Trap:** A policy that only identifies noncompliant resources protects nothing new. Association needs auto remediation.
