---
title: "Flow log gaps and connection tracking"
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
  - id: mirror-nlb-target
    text: "A Network Load Balancer can be a Traffic Mirroring target and spread mirrored traffic over a fleet of appliances. It needs UDP listeners on port 4789, and mirroring fails without an error if they are removed."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-targets.html
  - id: mirror-cross-zone
    text: "AWS recommends cross-zone load balancing for a Network Load Balancer that receives mirrored traffic. Without it, a Network or Gateway Load Balancer cannot send that traffic to appliances in another Availability Zone when all targets of a zone are unhealthy."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-targets.html
  - id: mirror-connectivity
    text: "A mirror source and its target can be in different VPCs, also in different accounts, connected by intra-Region VPC peering, a transit gateway or a Gateway Load Balancer endpoint."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-connection.html
  - id: flow-parquet
    text: "Flow logs sent to S3 can be written as Parquet instead of plain text. AWS states that queries on Parquet run 10 to 100 times faster and that Gzip-compressed Parquet takes 20 percent less space than Gzip-compressed text."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-s3-path.html
  - id: flow-parquet-small
    text: "When a flow log produces less than 100 KB of Gzip-compressed Parquet per aggregation period, Parquet can take more space than Gzip-compressed text."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-s3-path.html
  - id: flow-s3-path
    text: "The S3 path of flow log files includes the account ID, Region and date. Optional hourly partitions add the hour, and Hive-compatible prefixes use a name=value form."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-s3-path.html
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
  - id: vpc-262
    q: "A VPC Traffic Mirroring design must keep inspecting packets when every appliance in one Availability Zone fails. Which target setup fits?"
    a: "A Network Load Balancer or a Gateway Load Balancer endpoint in front of appliances in two or more zones, with **cross-zone load balancing** on.\nWithout it, mirrored traffic cannot go to healthy targets in another zone."
    facts: [mirror-nlb-target, mirror-cross-zone]
  - id: vpc-263
    q: "VPC Traffic Mirroring to a Network Load Balancer stopped delivering packets, and no error appears. Which load balancer setting should be checked first?"
    a: "The **UDP listeners on port 4789**. If they are removed, mirroring fails without an error indication."
    facts: [mirror-nlb-target]
  - id: vpc-264
    q: "Traffic Mirroring sources sit in many VPCs and accounts, and the appliances sit in one security VPC. How can they connect?"
    a: "With intra-Region VPC peering, a transit gateway or a Gateway Load Balancer endpoint. The target can belong to another account."
    facts: [mirror-connectivity]
  - id: vpc-265
    q: "VPC Flow Logs in S3 are queried with Amazon Athena, usually for one specific hour. Which delivery options cut the data scanned?"
    a: "**Parquet** files with **hourly partitions**, and Hive-compatible prefixes if the tool expects name=value paths.\nThe path also separates accounts, Regions and dates."
    facts: [flow-parquet, flow-s3-path]
  - id: vpc-266
    q: "A quiet VPC writes very small VPC Flow Logs files to S3. Does Parquet always use less storage than compressed text?"
    a: "No. Below 100 KB per aggregation period, Parquet can take more space than Gzip text. Its gain comes with larger volumes."
    trap: true
    facts: [flow-parquet-small, flow-parquet]
---
Some VPC traffic never shows up in Flow Logs, and a few security group behaviors surprise teams during incidents. This section covers the blind spots of flow logging, which interfaces Traffic Mirroring accepts, and how connection tracking decides whether a rule change takes effect at once. A useful model: flow logs show most traffic, not all of it, so a missing record is not proof that nothing happened.

### How it works

1. Flow Logs skip several kinds of traffic. These include traffic to the Amazon DNS server, instance metadata at 169.254.169.254, Amazon Time Sync at 169.254.169.123, DHCP, Windows license activation, and the reserved default VPC router address. Traffic to a custom DNS server is logged.
2. Flow Logs also skip traffic between the network interfaces of a VPC endpoint and a Network Load Balancer.
3. Traffic Mirroring copies packets from a source interface. Flow Logs omit the mirror source traffic but record the mirrored traffic at the mirror target. Among requester-managed network interfaces, only those created by Amazon RDS or Amazon ElastiCache can be mirror sources.
4. Security group rules are managed through the EC2 operations `AuthorizeSecurityGroupIngress` (add inbound rules) and `RevokeSecurityGroupIngress` (remove them).
5. A flow that has no connection tracking stops at once when a rule change removes its permission. Tracked traffic can continue until its connection expires. For public Application Load Balancers, rules that allow untracked connections help avoid exhausting the connection tracking table during high-volume traffic.

### Exam cues

- If the question says flow logs show no records between a PrivateLink endpoint and a Network Load Balancer, think a documented exclusion, because that traffic is not logged.
- If the question says which requester-managed interfaces can be mirrored, think RDS or ElastiCache, because only those are supported.
- If the question says where mirrored traffic appears in flow logs, think the mirror target, because the source side is omitted.
- If the question says logs are missing router address or Amazon DNS traffic, think excluded traffic, because Flow Logs omit the reserved router address and Amazon DNS traffic but log custom DNS traffic.
- If the question says add or remove inbound security group rules by API, think `AuthorizeSecurityGroupIngress` and `RevokeSecurityGroupIngress`, because they add and remove inbound rules, respectively.
- If the question says a public Application Load Balancer risks connection tracking exhaustion, think security group rules that allow untracked connections, because they help avoid exhausting the tracking table during high-volume traffic.
- If the question says a removed rule must cut a connection right away, think an untracked flow, because it stops immediately.
- If the question says cheaper and faster Athena queries on flow logs, think Parquet with hourly partitions, because queries read less data.
- If the question says mirrored traffic must survive the loss of a zone, think a load balancer target with cross-zone load balancing, because it can reach healthy appliances elsewhere.

### Remember

- Not logged: Amazon DNS server, 169.254.169.254, 169.254.169.123, DHCP, Windows license activation, default VPC router address.
- Custom DNS server traffic is logged.
- Endpoint to Network Load Balancer interface traffic is not logged.
- Mirrored traffic is recorded at the target, not the source.
- Requester-managed mirror sources: RDS or ElastiCache only.
- Untracked flows end immediately on rule removal. Tracked flows can last until expiry.
- Mirroring to a Network Load Balancer uses UDP port 4789.
- Parquet can be larger than text below 100 KB per aggregation period.

> **Trap:** An empty flow log search does not prove no traffic flowed. Check the exclusions first, and do not assume that removing a security group rule always ends an open connection, because tracked connections can outlast the change.
