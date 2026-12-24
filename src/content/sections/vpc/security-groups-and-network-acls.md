---
title: Security groups and network ACLs
level: associate
order: 10
facts:
  - id: sg-stateful
    text: Security groups track connections and automatically allow response traffic for allowed
      requests regardless of opposite-direction rules.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html#security-group-basics
  - id: sg-defaults
    text: A newly created custom security group has no inbound rules and an allow-all outbound rule.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html#security-group-rule-characteristics
  - id: sg-reference
    text: "A security group reference allows the specified protocol and ports involving private addresses of interfaces in the referenced group, including the same group. It does not inherit that group's rules or automatically allow all traffic."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html#security-group-referencing
  - id: acl-stateless
    text: "Network ACLs do not track connections. Traffic between subnets must pass the source outbound and destination inbound rules; replies must pass both subnet ACLs in the reverse direction."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html#nacl-basics
  - id: acl-unmatched
    text: The unremovable asterisk ACL rules deny traffic that matches no numbered rule.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html#custom-network-acl
  - id: ephemeral-reply
    text: "Network ACL return rules must allow the client ephemeral ports, whose range depends on its operating system. For mixed public clients, 1024 through 65535 covers the possible ranges; narrower deny rules must precede that broad allow."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html#nacl-ephemeral-ports
  - id: reply-log
    text: An accepted request followed by a rejected response can indicate that the subnet ACL blocks
      the response despite stateful security-group permission.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html#flow-log-example-security-groups
  - id: cidr-sources
    text: "Network ACL rules match protocol, applicable ports and a source CIDR for inbound traffic or destination CIDR for outbound traffic. They do not take security group IDs as the address range."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/nacl-rules.html
  - id: common-ports
    text: "Common security group rules open TCP 22 for SSH to Linux instances, 3389 for RDP to Windows instances, 80 for HTTP and 443 for HTTPS."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html#security-group-rules-reference
  - id: acl-defaults
    text: "The default network ACL allows all inbound and outbound traffic, while a new custom network ACL denies everything until you add allow rules."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/default-network-acl.html#default-network-acl
  - id: alb-instance-sg-source
    text: "Using an Application Load Balancer's security group as the source in target EC2 security group rules limits direct inbound access to traffic from that load balancer."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-update-security-groups.html
  - id: sg-auto-tracked
    text: "Connections through NAT gateways, Network Load Balancers, PrivateLink interface endpoints, Network Firewall endpoints, egress-only internet gateways, Global Accelerator, or Lambda Hyperplane interfaces are automatically tracked regardless of security group rules."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html
  - id: sg-new-outbound
    text: "A new connection requires permission from the sender security groups' combined outbound rules and the receiver security groups' inbound rules, including when both resources share a VPC."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html#security-group-rule-characteristics
  - id: sg-group-by-requirements
    text: "AWS recommends using each security group for resources with similar functions and access requirements, while keeping the number of groups to the minimum needed."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html#security-group-basics
  - id: acl-default-association
    text: "A subnet that you do not associate with a network ACL uses the default network ACL of the VPC. Associating another ACL replaces the earlier one."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html#nacl-basics
  - id: admin-port-source
    text: "For administration, an inbound rule should allow SSH (22) or RDP (3389) only from a known address or range, such as the addresses of your network."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html
  - id: bastion-purpose
    text: "A bastion host is a server that gives one point of access from an external network to resources in a private network."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/access-a-bastion-host-by-using-session-manager-and-amazon-ec2-instance-connect.html
cards:
  - id: vpc-002
    q: A VPC subnet ACL allows inbound HTTPS, but a client gets no response. What return-path rule may
      be missing?
    a: An outbound allow rule for the client ephemeral port range. ACLs are stateless, so allowing the
      inbound request does not automatically allow its response.
    trap: true
    facts:
      - acl-stateless
      - ephemeral-reply
  - id: vpc-008
    q: VPC Flow Logs show an accepted inbound request followed by a rejected response. Which control
      should the team inspect first?
    a: The subnet network ACL. It needs an explicit return-path allow rule, while the stateful security
      group automatically permits responses to allowed requests.
    facts:
      - reply-log
      - acl-stateless
      - sg-stateful
  - id: vpc-009
    q: A new custom VPC security group has not been edited. What traffic do its initial rules allow?
    a: No inbound connections and all outbound traffic. Responses to allowed outbound requests are
      permitted by connection tracking.
    facts:
      - sg-defaults
      - sg-stateful
  - id: vpc-010
    q: A database security group references the application security group. Does it inherit the
      application group rules?
    a: No. The reference permits matching traffic involving the application group network interfaces; it
      does not copy that group rules.
    trap: true
    facts:
      - sg-reference
  - id: vpc-034
    q: "How do Amazon VPC network ACL rules specify the remote network for inbound and outbound traffic?"
    a: "An inbound rule uses a source CIDR; an outbound rule uses a destination CIDR. Rules also match protocol and applicable ports, and cannot use security group IDs."
    facts: [cidr-sources]
  - id: vpc-046
    q: "Which inbound ports does a security group open for SSH to a Linux instance, RDP to a Windows instance, and HTTPS?"
    a: "TCP 22 for SSH, 3389 for RDP and 443 for HTTPS (80 for plain HTTP)."
    facts: [common-ports]
  - id: vpc-051
    q: "A new custom network ACL is associated with a subnet and all traffic stops. Why?"
    a: "A custom network ACL denies all inbound and outbound traffic until allow rules are added; only the default ACL allows everything."
    trap: true
    facts: [acl-defaults]
  - id: vpc-069
    q: "What happens when traffic matches no numbered rule in an Amazon VPC network ACL?"
    a: "The unremovable asterisk rule denies the traffic."
    trap: true
    facts: [acl-unmatched]
  - id: vpc-100
    q: "Amazon EC2 cluster members share one VPC security group. How can the group permit the required member-to-member port?"
    a: "Add an inbound rule for that protocol and port with the same security group as its source. Sharing a group alone does not grant all traffic."
    facts: [sg-reference]
  - id: vpc-101
    q: "Amazon EC2 instances in two VPC subnets exchange requests and responses. Which network ACL directions must allow the traffic?"
    a: "Source outbound and destination inbound for the request; destination outbound and source inbound for the response."
    facts: [acl-stateless]
  - id: vpc-130
    q: "How should EC2 instances behind an Application Load Balancer block direct internet or VPC access while allowing ALB traffic?"
    a: "Reference the ALB security group as the source in the instance security group's inbound rule."
    facts: [alb-instance-sg-source]
  - id: vpc-150
    q: "A public Amazon VPC application serves clients with different operating systems. How should its network ACL allow response traffic to client ephemeral ports?"
    a: "Choose return-port rules for the client operating systems. The range 1024 through 65535 covers mixed clients; place any narrower deny rules before the broad allow."
    facts: [ephemeral-reply]
  - id: vpc-181
    q: "Which Amazon VPC security group rules must allow an application to initiate a database connection?"
    a: "The combined outbound rules of the application security groups must allow the connection to the database."
    facts: [sg-new-outbound]
  - id: vpc-192
    q: "How should a developer organize Amazon VPC security groups when application components need different network access?"
    a: "Group resources by similar function and access requirements, using only as many security groups as needed."
    facts: [sg-group-by-requirements]
  - id: vpc-193
    q: "An application and a database share an Amazon VPC. Does that alone let the application open a new database connection?"
    a: "No. The application security groups must allow the outbound connection, and the database security groups must allow the incoming traffic."
    trap: true
    facts: [sg-new-outbound]
  - id: vpc-274
    q: "A new VPC subnet was created without choosing a network ACL. Which ACL filters its traffic?"
    a: "The default network ACL of the VPC, which allows all traffic until someone changes its rules.\nA subnet always has exactly one ACL."
    facts: [acl-default-association, acl-defaults]
  - id: vpc-280
    q: "Where does a bastion host go in a VPC, and which traffic do the security groups allow?"
    a: "In a public subnet, with SSH or RDP allowed only from the addresses of the organization.\nThe private instances allow that port only from the security group of the bastion."
    facts: [bastion-purpose, admin-port-source, sg-reference]
revised:
  - date: 2026-12-17
    note: "Clarified security group permissions for connections within a VPC and grouping by access requirements."
    cards: []
  - date: 2026-11-23
    note: The network ACL card now covers the rule for traffic that matches no numbered rule.
    cards: [vpc-069]
---

Security groups and network ACLs build on the VPC security basics with rule evaluation and return-path details.

### How it works

1. A custom ACL's unremovable asterisk rules deny traffic that matches no numbered rule.
2. Security groups track connections and automatically allow response traffic. Connections through NAT gateways, Network Load Balancers, PrivateLink interface endpoints, Network Firewall endpoints, egress-only internet gateways, Global Accelerator, and Lambda Hyperplane interfaces are automatically tracked regardless of security group rules.
3. Allow new connections in the sender security groups' outbound rules and the receiver security groups' inbound rules, even inside one VPC. Group resources with similar functions and access requirements together, using the minimum number of groups needed.
4. Allow the client's ephemeral ports in ACL return-path rules. The client selects these temporary ports when it opens a connection.

ACL rules match protocol, applicable ports and a source CIDR inbound or destination CIDR outbound. They do not accept security group IDs.

A group reference permits matching traffic involving interfaces in the referenced group, including its own group. It does not copy that group's rules. For example, a database can allow its application tier by referring to the application's group.

For mixed client operating systems, the ACL return-port range can cover 1024 through 65535. Put any narrower deny rules before the broad allow.

### Exam cues

- If the question says an application initiates a database connection, think allow its outbound traffic, because security groups control new outbound connections.
- If the question says inbound access works but replies fail, think the ACL return path, because responses need their own allow rule and the correct client ports.
- If the question says allow only ALB traffic to reach EC2 instances, think referencing the ALB security group as the source in the instance security group.

### Remember

- Between subnets, allow source outbound and destination inbound traffic, then both reverse directions for replies.
- The unremovable ACL asterisk rules deny unmatched traffic.
- A new custom security group starts with no inbound rules and an allow-all outbound rule.
- Security groups belong to network interfaces, not to subnets.
- No explicit association means the default network ACL.

> **Trap:** An inbound allow rule on a stateless ACL does not permit the response automatically. Choose return-path ports for the actual client, whose ephemeral range can vary.
