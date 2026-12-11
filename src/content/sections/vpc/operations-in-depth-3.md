---
title: CIDR growth, default VPC and DHCP set limits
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
Three VPC settings have limits that surprise people late in a design: which secondary IPv4 CIDRs a VPC accepts, how a default VPC comes back, and how DHCP option sets attach to VPCs.

### How it works

1. A secondary IPv4 CIDR must not overlap an existing VPC CIDR. A VPC whose CIDR is in 10.0.0.0/8 cannot add a CIDR from 172.16.0.0/12 or 192.168.0.0/16.
2. After you delete a default VPC, you can create a new default VPC if the Region has none. An existing nondefault VPC cannot be designated as the default.
3. One DHCP option set can serve multiple VPCs. Each VPC uses only one set at a time, or none. Choosing none disables domain name resolution in that VPC.

### Exam cues

- If the question says a VPC in 10.0.0.0/8 needs a secondary CIDR from 172.16.0.0/12 or 192.168.0.0/16, think no, because that combination is not allowed.
- If the question says a deleted default VPC must be restored, think create a new default VPC, because a custom VPC cannot be promoted.
- If the question says several VPCs need the same DHCP settings, think one shared option set, because a set can serve multiple VPCs.

### Remember

- Secondary IPv4 CIDRs cannot overlap an existing VPC CIDR, and cannot come from a different RFC 1918 range than a 10.0.0.0/8 CIDR.
- A new default VPC is possible only when the Region has none.
- A VPC has at most one DHCP option set, and no set means no domain name resolution.

> **Trap:** Making a custom VPC the default is not possible. The only route back to a default VPC is creating a new one after the old one is gone.
