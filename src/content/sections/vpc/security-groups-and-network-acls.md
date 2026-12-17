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
    text: "The combined outbound rules of the associated security groups must allow a new connection initiated by a resource."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
revised:
  - date: 2026-11-23
    note: The network ACL card now covers the rule for traffic that matches no numbered rule.
    cards: [vpc-069]
---

Security groups and network ACLs build on the VPC security basics with rule evaluation and return-path details.

### How it works

1. An ACL evaluates rule numbers from lowest to highest and stops at the first match. Every subnet associates with one ACL at a time, and an ACL change affects every subnet associated with it, including subnets sharing the default ACL.
2. Security group permissions combine across attached groups. A stateless subnet ACL deny in either direction immediately interrupts existing connections, even when a stateful security group still tracks them. Some paths (such as NAT gateways, NLBs, PrivateLink interface endpoints, and Network Firewall endpoints) are automatically tracked regardless of security group rules.
3. Allow the client's ephemeral ports in ACL return-path rules. The client selects these temporary ports when it opens a connection.

ACL rules match protocol, applicable ports and a source CIDR inbound or destination CIDR outbound. They do not accept security group IDs.

A group reference permits matching traffic involving interfaces in the referenced group, including its own group. It does not copy that group's rules. For example, a database can allow its application tier by referring to the application's group.

Before retiring an environment, preserve the replacement application's access and remove references to the retiring environment's group. Beanstalk can fail to delete an environment-managed security group while another group depends on it; a separately managed group avoids that lifecycle dependency.

For mixed client operating systems, the ACL return-port range can cover 1024 through 65535. Put any narrower deny rules before the broad allow.

Use AWS-managed prefix lists for changing AWS service ranges, such as S3 or CloudFront origin-facing addresses. Use customer-managed prefix lists for your own approved CIDRs; shared lists let other accounts reference the same ranges and referencing resources use the latest version.

A VPC owner can also share its eligible security groups through AWS RAM with accounts in the same Organization and Region. Default groups and groups in a default VPC are excluded.

### Exam cues

- If the question says an application initiates a database connection, think allow its outbound traffic, because security groups control new outbound connections.
- If the question says block inbound internet traffic to a VPC that has an internet gateway, with the least effort, think VPC Block Public Access in ingress-only mode, because NAT gateways and egress-only internet gateways keep outbound access working.
- If the question says allow RDP administration, think trusted administrator IP ranges, because broad inbound access exposes the service.
- If the question says block an IP range for an entire subnet, think an early ACL deny rule, because security groups cannot express deny rules.
- If the question says inbound access works but replies fail, think the ACL return path, because responses need their own allow rule and the correct client ports.
- If the question says editing the default ACL broke another subnet, think shared ACL association, because an ACL affects every subnet associated with it.
- If the question says allow only ALB traffic to reach EC2 instances, think referencing the ALB security group as the source in the instance security group.
- If the question says immediately terminate an active tracked connection, think a subnet network ACL deny, because stateless ACLs interrupt existing connections in either direction.

### Remember

- AWS maintains service prefix lists; customers maintain and can share their own CIDR lists.
- Security group sharing requires the sharing account to own both the VPC and the group.
- Between subnets, allow source outbound and destination inbound traffic, then both reverse directions for replies.
- Numbered ACL rules: 1 to 32766. The asterisk rule denies unmatched traffic.
- A new custom security group starts with no inbound rules and an allow-all outbound rule.

> **Trap:** An inbound allow rule on a stateless ACL does not permit the response automatically. Choose return-path ports for the actual client, whose ephemeral range can vary.
