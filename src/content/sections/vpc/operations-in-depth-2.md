---
title: "PLACEHOLDER vpc/operations-in-depth-2"
level: professional
order: 110
facts:
  - id: nlb-endpoint-not-logged
    text: Flow logs skip the traffic that passes between the network interfaces of a VPC endpoint and of a Network Load Balancer.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
  - id: mirror-source-requester-managed
    text: "Among requester-managed network interfaces, only those created by Amazon RDS or Amazon ElastiCache are supported as Traffic Mirroring sources."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-network-limitations.html
  - id: mirror-flow-log-exclusion
    text: "VPC Flow Logs omit Traffic Mirroring source traffic but record mirrored traffic at the mirror target."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
  - id: not-logged
    text: "VPC Flow Logs exclude traffic to the Amazon DNS server, instance metadata at 169.254.169.254, Amazon Time Sync at 169.254.169.123, DHCP, Windows license activation, and the reserved default VPC router address. Traffic to a custom DNS server is logged."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
  - id: sg-ingress-api
    text: "EC2 provides AuthorizeSecurityGroupIngress and RevokeSecurityGroupIngress to add and remove inbound security group rules."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/changing-security-group.html
  - id: alb-untracked-connections
    text: "For public Application Load Balancers, security group rules that allow untracked connections help avoid connection tracking table exhaustion during high-volume traffic."
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-best-practices-ddos-resiliency/elastic-load-balancing-bp6.html
  - id: sg-untracked-rule-change
    text: "An EC2 flow without connection tracking stops immediately when a security group rule change removes its permission; tracked traffic can continue until its connection expires."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#untracked-connections
cards:
  - id: vpc-123
    q: "A team inspects VPC Flow Logs for traffic between a PrivateLink endpoint network interface and a Network Load Balancer network interface, but finds no records. Why?"
    a: "VPC Flow Logs exclude traffic between an endpoint network interface and an NLB network interface."
    trap: true
    facts: [nlb-endpoint-not-logged]
  - id: vpc-126
    q: "Which requester-managed network interfaces can serve as VPC Traffic Mirroring sources?"
    a: "Only requester-managed network interfaces created by **Amazon RDS** or **Amazon ElastiCache**."
    facts: [mirror-source-requester-managed]
  - id: vpc-152
    q: "Where do Amazon VPC Flow Logs record Traffic Mirroring traffic: at the mirror source or at the mirror target?"
    a: "At the mirror target. Flow Logs exclude mirrored source traffic."
    facts: [mirror-flow-log-exclusion]
  - id: vpc-153
    q: "Why are Amazon VPC Flow Logs missing traffic to the reserved default VPC router address?"
    a: "Traffic to the reserved default VPC router address is excluded from Flow Logs."
    facts: [not-logged]
  - id: vpc-154
    q: "Does the Amazon DNS traffic exclusion in VPC Flow Logs also exclude requests to a team's own DNS server?"
    a: "No. Traffic to a custom DNS server is logged; traffic to the Amazon DNS server is excluded."
    facts: [not-logged]
  - id: vpc-112
    q: "Which Amazon EC2 API operations add and remove security group ingress rules?"
    a: "AuthorizeSecurityGroupIngress adds rules, and RevokeSecurityGroupIngress removes them."
    facts: [sg-ingress-api]
  - id: vpc-132
    q: "How can a public Application Load Balancer avoid connection tracking table exhaustion under heavy traffic?"
    a: "Configure its security group to allow untracked connections rather than relying on tracked connection state."
    facts: [alb-untracked-connections]
  - id: vpc-161
    q: "An EC2 SSH connection uses an untracked flow. What happens when its security group rule is removed?"
    a: "The connection stops immediately. Only tracked flows can continue under existing connection state after a rule change."
    trap: true
    facts: [sg-untracked-rule-change]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
