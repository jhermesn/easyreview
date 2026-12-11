---
title: "PLACEHOLDER vpc/more-essentials"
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

---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
