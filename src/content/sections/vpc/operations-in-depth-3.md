---
title: "PLACEHOLDER vpc/operations-in-depth-3"
level: professional
order: 120
facts:
  - id: secondary-cidr
    text: "An additional IPv4 CIDR must not overlap an existing VPC CIDR. A VPC with a CIDR from 10.0.0.0/8 cannot add a CIDR from 172.16.0.0/12 or 192.168.0.0/16."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html#add-cidr-block-restrictions
  - id: default-vpc-recreate
    text: "After deleting a default VPC you can create a new default VPC, provided the Region has none; an existing nondefault VPC cannot be designated as the default."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/work-with-default-vpc.html#create-default-vpc
  - id: dhcp-association
    text: "One DHCP option set can serve multiple VPCs, but each VPC can use only one set at a time or none; choosing no option set disables domain name resolution in that VPC."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/DHCPOptionSet.html#ChangingDHCPOptionsofaVPC
cards:
  - id: vpc-074
    q: "An Amazon VPC uses 10.20.0.0/16. Can it expand with a secondary CIDR from 172.16.0.0/12?"
    a: "No. A VPC with a CIDR from 10.0.0.0/8 cannot add a CIDR from either of the other RFC 1918 ranges."
    facts: [secondary-cidr]
  - id: vpc-082
    q: "A team deleted its default Amazon VPC. Can it mark an existing custom VPC as the default?"
    a: "No. Create a new default VPC if the Region has none; an existing custom VPC cannot become the default."
    facts: [default-vpc-recreate]
  - id: vpc-158
    q: "A network team wants several Amazon VPCs to use the same DHCP configuration. Must it create a separate option set for each VPC?"
    a: "No. One DHCP option set can serve multiple VPCs; each VPC can associate with at most one set at a time."
    facts: [dhcp-association]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
