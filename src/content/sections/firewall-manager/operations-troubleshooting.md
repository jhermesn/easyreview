---
title: Firewall Manager operations and troubleshooting
level: associate
order: 20
facts:
  - id: administrator-replacement
    text: "To change the default Firewall Manager administrator, each other administrator revokes itself first, then the default administrator revokes itself, and the Organizations management account designates the replacement."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/fms-change-administrator.html
  - id: administrator-policy-deletion
    text: "Revoking a Firewall Manager administrator deletes the Firewall Manager policies created by that account."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/fms-deleting-administrators.html
  - id: central-waf
    text: AWS Firewall Manager can apply AWS WAF protections across multiple accounts and resources.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html
cards:
  - id: firewall-manager-017
    q: How can an organization apply AWS WAF protections across multiple AWS accounts?
    a: Use AWS Firewall Manager to manage and apply protections across the accounts and resources.
    facts: [central-waf]
  - id: firewall-manager-015
    q: "How does an organization replace its default AWS Firewall Manager administrator?"
    a: "Other administrators revoke themselves first, then the default administrator revokes itself. The Organizations management account designates the replacement."
    facts: [administrator-replacement]
  - id: firewall-manager-016
    q: "What happens to Firewall Manager policies created by an administrator account when that account revokes its Firewall Manager administrator privileges?"
    a: "Firewall Manager deletes the policies created by that administrator account."
    facts: [administrator-policy-deletion]
---
Replacing the default Firewall Manager administrator requires an ordered revocation process. Revoking an administrator also deletes the policies that account created.

### How it works

1. Have each administrator other than the default administrator revoke its own privileges.
2. Have the default administrator revoke its own privileges after the others.
3. Use the Organizations management account to designate the replacement. Account for deletion of the policies created by each revoked administrator.

### Exam cues

- If the question says manage WAF protections across accounts, think Firewall Manager, because it applies protections across accounts and resources.

- If the question says replace the default Firewall Manager administrator, think revoke the other administrators first, because the default administrator revokes itself last.
- If the question says revoke an administrator with existing policies, think policy deletion, because Firewall Manager deletes policies that account created.

### Remember

- The Organizations management account designates the replacement.
- Revocation deletes the revoked administrator's policies.

> **Trap:** Revocation is not just a change of administrator privileges: policies created by that account are deleted.
