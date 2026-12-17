---
title: Network filters and shared access
level: associate
order: 160
facts:
  - id: acl-order
    text: ACL rules allow or deny traffic in ascending rule-number order; the first match wins, and
      numbered rules range from 1 to 32766.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html#nacl-basics
  - id: sg-allows
    text: Security groups have allow rules only; rules across multiple attached groups combine into one
      set of permissions.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html#security-group-rule-characteristics
  - id: sg-retirement-dependency
    text: Referencing an Elastic Beanstalk environment security group from another group can prevent
      deletion during environment termination; a separately managed group avoids tying access to
      that environment lifecycle.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.ec2.console.html#using-features.managing.ec2.securitygroups
  - id: sg-reference
    text: "A security group reference allows the specified protocol and ports involving private addresses of interfaces in the referenced group, including the same group. It does not inherit that group's rules or automatically allow all traffic."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html#security-group-referencing
  - id: peer-sg-reference
    text: "A security group can reference a security group in a peered VPC in the same Region, even in another account (account-id/sg-id); for a peer in another Region use its CIDR block."
    source: https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-security-groups.html#vpc-peering-security-groups
  - id: acl-within-subnet
    text: "Network ACL rules are evaluated at the subnet boundary, when traffic enters or leaves. They are not evaluated for traffic routed within the same subnet."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html#nacl-basics
  - id: rdp-trusted
    text: "AWS recommends limiting RDP security group access to specific trusted IP addresses or ranges."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html
  - id: acl-subnet-association
    text: "A network ACL governs every subnet associated with it, including all subnets sharing the default network ACL; each subnet associates with one ACL at a time."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html#nacl-basics
  - id: acl-breaks-tracked-connection
    text: "Because network ACLs are stateless, blocking traffic in either direction at the subnet ACL immediately interrupts existing connections even when a stateful security group still tracks them."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html
  - id: security-group-sharing
    text: "A VPC owner can use AWS RAM to share a security group it owns with accounts in the same AWS Organization and Region. Default security groups and groups in a default VPC cannot be shared."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-sharing.html#share-sg-org
  - id: aws-prefix-lists
    text: "AWS maintains service prefix lists, including Amazon S3 and CloudFront origin-facing address ranges, for use in network controls. Customers cannot edit AWS-managed prefix lists."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-aws-managed-prefix-lists.html#available-aws-managed-prefix-lists
  - id: customer-prefix-lists
    text: "Customer-managed prefix lists group CIDRs for security group rules and routes and can be shared across accounts. Referencing resources use the latest list version after entries change."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/managed-prefix-lists.html#managed-prefix-lists-concepts
  - id: vpc-bpa-modes
    text: "VPC Block Public Access blocks internet gateway traffic for a whole Region of an account: bidirectional mode blocks traffic in and out, and ingress-only mode blocks inbound internet traffic while NAT gateways and egress-only internet gateways keep outbound connections working."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa.html
  - id: vpc-bpa-exclusions
    text: "A VPC Block Public Access exclusion exempts a chosen VPC or subnet from the account setting and allows it bidirectional or egress-only internet access."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa.html
cards:
  - id: vpc-003
    q: A team must block one abusive IP range from reaching a VPC subnet. Which network control fits?
    a: An ACL deny rule placed before any matching allow rule. Security groups have no deny rules.
    facts:
      - acl-order
      - sg-allows
  - id: vpc-025
    q: An old Elastic Beanstalk environment cannot terminate because a database security group
      references its security group. How should the team remove the dependency without cutting
      replacement access?
    a: Permit the replacement application through a suitable independent security group, then remove the
      retiring environment group reference. References to an environment-managed group can block its
      deletion.
    facts:
      - sg-retirement-dependency
      - sg-reference
  - id: vpc-052
    q: "Can an inbound rule reference a security group in a peered VPC in another Region?"
    a: "No. Cross-account references work within the same Region; for an inter-Region peer, use the peer VPC CIDR block."
    trap: true
    facts: [peer-sg-reference]
  - id: vpc-061
    q: "Two instances in the same subnet cannot talk. Can the subnet network ACL be the cause?"
    a: "No. Network ACLs only filter traffic entering or leaving the subnet; check the security groups and the hosts."
    trap: true
    facts: [acl-within-subnet]
  - id: vpc-113
    q: "What source should an Amazon EC2 security group allow for RDP administration?"
    a: "The trusted administrator IP address or range."
    facts: [rdp-trusted]
  - id: vpc-129
    q: "An engineer edits the default VPC network ACL to block an IP in one subnet, and a second subnet stops receiving traffic from that IP too. Why?"
    a: "A network ACL applies to every subnet associated with it, including all subnets sharing the default network ACL."
    trap: true
    facts: [acl-subnet-association]
  - id: vpc-131
    q: "An administrator removes a security group allow rule, yet an active TCP connection continues until timeout. How can the connection be cut immediately?"
    a: "Block the traffic in either direction with the subnet's stateless network ACL, which interrupts existing tracked connections."
    facts: [acl-breaks-tracked-connection]
  - id: vpc-147
    q: "An Amazon VPC owner wants accounts in its AWS Organization to use a centrally managed security group in shared subnets. Which sharing mechanism fits?"
    a: "Share the security group through AWS RAM within the same Organization and Region. The owner must own both the VPC and the group; default groups and groups in a default VPC are ineligible."
    facts: [security-group-sharing]
  - id: vpc-148
    q: "How can an Amazon VPC security group allow CloudFront origin-facing addresses without a team maintaining the service CIDRs?"
    a: "Reference the AWS-managed CloudFront origin-facing prefix list. AWS maintains its entries; customers cannot edit them."
    facts: [aws-prefix-lists]
  - id: vpc-149
    q: "How can a team reuse an approved set of CIDRs across Amazon VPC security group rules and routes in multiple accounts?"
    a: "Create and share a customer-managed prefix list. Referencing resources use the latest version when its CIDR entries change."
    facts: [customer-prefix-lists]
  - id: vpc-164
    q: "A VPC has an internet gateway and NAT gateways. A CloudOps engineer must block all inbound internet traffic while instances keep outbound access, with the least effort. What should the engineer turn on?"
    a: "VPC Block Public Access in ingress-only mode. It blocks inbound internet traffic, while NAT gateways and egress-only internet gateways still allow outbound connections."
    facts: [vpc-bpa-modes]
  - id: vpc-165
    q: "VPC Block Public Access is on for an account, but one public subnet must stay reachable from the internet. What allows it?"
    a: "An exclusion for that subnet (or its VPC), which exempts it from the account setting."
    facts: [vpc-bpa-exclusions]
---
Security groups and network ACLs filter VPC traffic in different ways. Prefix lists and VPC Block Public Access provide additional options for reusable network controls and internet access.

### How it works

1. Security group rules allow traffic only, and rules from attached groups combine. A group reference permits the specified protocol and ports involving private addresses of interfaces in the referenced group, including the same group. It does not copy that group's rules or allow all traffic.
2. A security group can reference a group in a peered VPC in the same Region, including another account. For a peer in another Region, use its CIDR block.
3. A network ACL evaluates numbered rules in ascending order and applies the first match. It filters traffic entering or leaving a subnet, not traffic routed within that same subnet. Each subnet associates with one ACL at a time, and an ACL applies to every subnet associated with it.
4. Because network ACLs are stateless, a deny in either direction can interrupt an active connection, even when a stateful security group tracks it.
5. A VPC owner can share an eligible security group through AWS RAM with accounts in the same AWS Organization and Region. Default security groups and groups in a default VPC cannot be shared.
6. AWS-managed prefix lists contain AWS service ranges, such as CloudFront origin-facing addresses, and customers cannot edit them. Customer-managed prefix lists group CIDRs for security group rules and routes, can be shared across accounts, and update referencing resources to the latest version when entries change.
7. VPC Block Public Access can block internet gateway traffic for an account across a Region. Bidirectional mode blocks traffic in and out; ingress-only mode blocks inbound internet traffic while NAT gateways and egress-only internet gateways keep outbound connections working. An exclusion exempts a chosen VPC or subnet and allows bidirectional or egress-only internet access.

### Exam cues

- If the question says block an abusive IP range from reaching a subnet, think an ACL deny before any matching allow, because security groups have allow rules only.
- If an environment cannot be deleted because another security group references its environment-managed group, think move access to a separately managed group, because that avoids tying the access rule to the environment lifecycle.
- If the question says reference a security group in a peered VPC in another Region, think use the peer VPC CIDR, because security group references work across peering only within the same Region.
- If instances in one subnet cannot communicate, do not blame the subnet ACL, because ACLs do not evaluate traffic routed within that subnet.
- If the question says allow RDP administration, think specific trusted IP addresses or ranges, because AWS recommends limiting RDP access to them.
- If changing a default ACL affects a second subnet, think both subnets share that ACL, because it applies to every associated subnet.
- If an active connection must stop despite a stateful security group, think block its traffic with the subnet ACL, because an ACL deny in either direction interrupts the connection.
- If accounts in the same Organization need to use a centrally managed security group, think share it through AWS RAM in the same Region, because default groups and groups in a default VPC cannot be shared.
- If a security group needs CloudFront origin-facing ranges without manual updates, think use the AWS-managed prefix list, because AWS maintains its entries.
- If multiple accounts need the same approved CIDRs in security group rules and routes, think a shared customer-managed prefix list, because referencing resources use its latest version.
- If inbound internet traffic must be blocked while outbound NAT connections continue, think VPC Block Public Access in ingress-only mode, because it preserves those outbound connections.
- If one subnet needs internet access despite account-level VPC Block Public Access, think add a VPC or subnet exclusion, because exclusions exempt the chosen resource.

### Remember

- ACL numbered rules range from 1 to 32766; the first matching rule wins.
- A subnet has one network ACL association at a time, but an ACL can govern every subnet associated with it.
- AWS-managed prefix lists cannot be edited by customers; customer-managed prefix lists can be shared.
- VPC Block Public Access exclusions allow bidirectional or egress-only internet access.

> **Trap:** A security group reference does not inherit the referenced group's rules or allow all traffic. A reference to a peered VPC group is not available across Regions; use the peer's CIDR block.
