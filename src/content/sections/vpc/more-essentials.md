---
title: "Default security groups and custom ACLs"
level: foundational
order: 100
facts:
  - id: sg-sources
    text: "A security group rule source or destination is an IPv4 or IPv6 CIDR range, a single address written as a /32 or /128, a prefix list ID, or another security group; an internet gateway ID is not a valid source."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html#security-group-rule-components
  - id: acl-subnet
    text: "Each VPC subnet has one network ACL, and one ACL can serve multiple subnets. Creating a custom ACL does not attach it to a subnet; associate it explicitly to apply its rules."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/create-network-acl.html#CreateACL
  - id: default-security-group
    text: "When an EC2 instance is launched without a specified security group, EC2 associates the VPC default security group."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/default-security-group.html
  - id: default-sg-inbound
    text: "The default security group initially allows inbound traffic from resources associated with that same security group."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/default-security-group.html#default-security-group-default-rules
  - id: acl-cidr-ranges
    text: "A VPC network ACL rule identifies inbound sources and outbound destinations using CIDR address ranges."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/nacl-rules.html
  - id: default-sg-outbound
    text: "The default security group of a VPC starts with an outbound rule that allows all IPv4 traffic."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/default-security-group.html#default-security-group-default-rules
cards:
  - id: vpc-045
    q: "Which of these cannot be the source of a security group inbound rule: a CIDR block, a single IP, another security group, or an internet gateway ID?"
    a: "An internet gateway ID. Sources are CIDR ranges (including single addresses), prefix lists and security groups."
    facts: [sg-sources]
  - id: vpc-102
    q: "A team creates a custom Amazon VPC network ACL but does not associate a subnet. Do its rules affect an existing subnet?"
    a: "No. Associate the custom ACL with the subnet to apply its rules; creation alone changes no subnet association."
    facts: [acl-subnet]
  - id: vpc-108
    q: "Which security group does Amazon EC2 associate with an instance launched without a specified security group?"
    a: "The VPC default security group."
    facts: [default-security-group]
  - id: vpc-114
    q: "What inbound traffic does a new Amazon VPC default security group allow?"
    a: "Traffic from resources associated with the same security group."
    facts: [default-sg-inbound]
  - id: vpc-162
    q: "Can both security groups and network ACLs in Amazon VPC filter traffic using CIDR address ranges?"
    a: "Yes. Both accept CIDR ranges for inbound sources and outbound destinations."
    facts: [acl-cidr-ranges, sg-sources]
  - id: vpc-278
    q: "What outbound traffic does the default security group of a VPC allow before anyone edits it?"
    a: "All outbound IPv4 traffic.\nOnly inbound traffic is limited, to resources in the same security group."
    facts: [default-sg-outbound, default-sg-inbound]
---
Every VPC comes with a default security group, and every subnet uses one network ACL. Knowing what valid security group rule sources look like, what the default security group allows, and how custom network ACLs take effect helps you avoid accidental access or rules that never apply.

### How it works

1. When you launch an EC2 instance without choosing a security group, EC2 attaches the VPC default security group to it.
2. By default, that default security group allows inbound traffic from any resource associated with the same default security group.
3. When you add a rule to a security group, the source or destination can be an IPv4 or IPv6 CIDR range, a single IP address written as `/32` or `/128`, a prefix list ID, or another security group.
4. Each VPC subnet has one network ACL, and one network ACL can serve multiple subnets. Creating a custom network ACL leaves it unassociated until you explicitly attach it to one or more subnets.

### Exam cues

- If the question says filter traffic by CIDR address range, think both security groups and network ACLs, because both support address ranges in their rules.
- If the question says an EC2 instance was launched without specifying a security group, think the VPC default security group, because EC2 associates it automatically.
- If the question says resources in the default security group can talk to each other, think the default inbound rule referencing the same security group, because it initially allows traffic from associated members.
- If the question asks which value is invalid as a security group rule source, think an internet gateway ID, because sources must be CIDR ranges, single `/32` or `/128` addresses, prefix list IDs, or security groups.
- If the question says a newly created custom network ACL is not blocking or allowing subnet traffic, think missing subnet association, because creating an ACL does not attach it to any subnet.

### Remember

- Single IP addresses in security group rules use `/32` (IPv4) or `/128` (IPv6).
- Valid security group rule sources and destinations: CIDR ranges, single `/32` or `/128` addresses, prefix list IDs, and security groups.
- Default security group: attached when no security group is specified at launch; initially allows inbound traffic from the same security group.
- Network ACLs: one ACL per subnet; one ACL can serve multiple subnets.
- Default security group: inbound from its own members, outbound to anywhere.

> **Trap:** Creating a custom network ACL does not apply its rules to any subnet. You must explicitly associate the custom ACL with a subnet for its rules to take effect.
