---
title: Flow Logs
level: associate
order: 40
facts:
  - id: flow-filter
    text: Flow logs can capture accepted traffic, rejected traffic, or all traffic.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-basics.html#flow-logs-basics
  - id: flow-action
    text: ACCEPT means accepted traffic; REJECT can indicate security group or ACL rejection or packets
      arriving after connection closure.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-fields
  - id: flow-interval
    text: "The aggregation interval is the capture window for combining a flow into a record, not a publication schedule. Its maximum defaults to ten minutes, can be set to one minute, and is one minute or less for Nitro instance interfaces. Processing and delivery take additional time."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-aggregration-interval
  - id: flow-delayed
    text: Flow logs are not real-time streams and can take several minutes to begin collecting and
      publishing.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-basics.html#flow-logs-basics
  - id: flow-no-payload
    text: VPC Flow Logs do not capture packet contents.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/application.html
  - id: flow-guardduty
    text: GuardDuty analyzes its own independent stream of EC2 flow data without requiring
      customer-created flow logs; it does not make those logs available for customer retention.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html#guardduty_vpc
  - id: flow-reply-reject
    text: An accepted request and rejected response can reveal a stateless subnet ACL that permits only
      one direction.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html#flow-log-example-security-groups
  - id: contributor-insights
    text: "CloudWatch Contributor Insights analyzes log data, such as flow logs in CloudWatch Logs, to show the top-N contributors, for example the hosts sending the most traffic."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html
  - id: traffic-mirroring
    text: "VPC Traffic Mirroring copies packets from an elastic network interface to a target (another network interface, a Network Load Balancer or a Gateway Load Balancer endpoint) for content inspection; flow logs record only metadata."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-targets.html
  - id: athena-query
    text: "Flow logs published to S3 can be queried with SQL in Amazon Athena to investigate traffic patterns and threats."
    source: https://docs.aws.amazon.com/athena/latest/ug/vpc-flow-logs.html
  - id: not-logged
    text: "VPC Flow Logs exclude traffic to the Amazon DNS server, instance metadata at 169.254.169.254, Amazon Time Sync at 169.254.169.123, DHCP, Windows license activation, and the reserved default VPC router address. Traffic to a custom DNS server is logged."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
  - id: nlb-endpoint-not-logged
    text: Flow logs skip the traffic that passes between the network interfaces of a VPC endpoint and of a Network Load Balancer.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
  - id: cwl-insights-flow-query
    text: CloudWatch Logs Insights discovers VPC flow log fields such as srcAddr, dstAddr, action and bytes on its own, so queries can filter and aggregate on them.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html#CWL_AnalyzeLogData-discoverable-fields
  - id: mirror-non-vpc-filter
    text: "A Traffic Mirroring filter can isolate non-VPC traffic by rejecting egress packets destined for the local VPC CIDR and ingress packets sourced from it, then accepting remaining traffic."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/Traffic_Mirroring_Scenarios.html#tm-example-non-vpc
  - id: mirror-source-requester-managed
    text: "Among requester-managed network interfaces, only those created by Amazon RDS or Amazon ElastiCache are supported as Traffic Mirroring sources."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-network-limitations.html
  - id: flow-delivery-role
    text: "Publishing VPC Flow Logs to CloudWatch Logs requires an IAM role in the flow log owner's account with permission to publish to the log group and a trust policy that allows the flow logs service to assume it."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-iam-role.html
  - id: mirror-flow-log-exclusion
    text: "VPC Flow Logs omit Traffic Mirroring source traffic but record mirrored traffic at the mirror target."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
  - id: mirror-cross-vpc-gwlb
    text: "A Traffic Mirroring design can place the mirror source and a Gateway Load Balancer endpoint in a consumer VPC while the Gateway Load Balancer and monitoring appliances run in a provider VPC."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-targets.html#traffic-mirroring-targets-gwlb
cards:
  - id: vpc-021
    q: A team wants to inspect HTTP request bodies from historical VPC Flow Logs. Can it do that?
    a: No. Flow Logs contain traffic metadata and do not capture packet contents.
    trap: true
    facts:
      - flow-no-payload
  - id: vpc-022
    q: A GuardDuty-enabled account needs retained EC2 network records for an audit. Must it configure
      its own VPC Flow Logs?
    a: Yes. GuardDuty uses an independent flow-data stream and does not expose it as customer-retained
      flow logs.
    facts:
      - flow-guardduty
  - id: vpc-024
    q: What aggregation intervals are available for VPC Flow Logs, and what happens on Nitro instance
      interfaces?
    a: "Ten minutes by default, or one minute when selected. Nitro instance interfaces aggregate in one minute or less. This capture window does not guarantee delivery at that interval."
    facts:
      - flow-interval
  - id: vpc-053
    q: "Which IP addresses generate the most rejected traffic in a VPC? What gives a quick top-N view from flow logs?"
    a: "Send the flow logs to CloudWatch Logs and use Contributor Insights rules on them."
    facts: [contributor-insights]
  - id: vpc-054
    q: "A security appliance must inspect full packet contents from production instances. Flow logs or Traffic Mirroring?"
    a: "Traffic Mirroring, sending copies to the appliance through an NLB or Gateway Load Balancer endpoint for availability. Flow logs hold no packet payloads."
    facts: [traffic-mirroring]
  - id: vpc-064
    q: "A security team wants to run ad hoc SQL queries over months of VPC Flow Logs without loading a database. Which design fits?"
    a: "Publish the flow logs to **S3** and query them with **Amazon Athena**."
    facts: [athena-query]
  - id: vpc-065
    q: "An engineer searches VPC Flow Logs for instance calls to 169.254.169.254 and to the Amazon-provided DNS server and finds none. Why?"
    a: "Flow logs **do not record** traffic to instance metadata, the Amazon DNS server, Amazon Time Sync, DHCP, Windows license activation, or the reserved default VPC router address."
    trap: true
    facts: [not-logged]
  - id: vpc-123
    q: "A team inspects VPC Flow Logs for traffic between a PrivateLink endpoint network interface and a Network Load Balancer network interface, but finds no records. Why?"
    a: "VPC Flow Logs exclude traffic between an endpoint network interface and an NLB network interface."
    trap: true
    facts: [nlb-endpoint-not-logged]
  - id: vpc-124
    q: "How can a team aggregate VPC Flow Logs stored in CloudWatch Logs by source IP, destination IP, and time window?"
    a: "Run a **CloudWatch Logs Insights** query against the flow log group."
    facts: [cwl-insights-flow-query]
  - id: vpc-125
    q: "How should a VPC Traffic Mirroring filter capture only traffic entering from or leaving to outside the local VPC?"
    a: "Reject egress to the local VPC CIDR and ingress from the local VPC CIDR in lower-numbered rules, then accept all other traffic."
    facts: [mirror-non-vpc-filter]
  - id: vpc-126
    q: "Which requester-managed network interfaces can serve as VPC Traffic Mirroring sources?"
    a: "Only requester-managed network interfaces created by **Amazon RDS** or **Amazon ElastiCache**."
    facts: [mirror-source-requester-managed]
  - id: vpc-151
    q: "Amazon VPC Flow Logs cannot publish to a CloudWatch Logs group. Which IAM role requirements should the team check?"
    a: "Check a role in the flow log owner's account with log-publishing permissions and a trust policy allowing the flow logs service to assume it."
    facts: [flow-delivery-role]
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
  - id: vpc-159
    q: "An Amazon VPC Traffic Mirroring design must send packet copies to monitoring appliances hosted behind a Gateway Load Balancer in another VPC. Which mirror target fits?"
    a: "A Gateway Load Balancer endpoint in the source's consumer VPC. The Gateway Load Balancer and monitoring appliances can reside in the provider VPC."
    facts: [mirror-cross-vpc-gwlb]
revised:
  - date: 2026-12-10
    note: "Added delivery-role requirements and clarified custom DNS, router-address, and mirrored-traffic logging."
    cards: [vpc-065]
---

VPC Flow Logs record information about IP traffic at network interfaces. They help investigate allowed and rejected connections without collecting packet contents. A network interface is the virtual network attachment through which a resource sends and receives traffic.

### How it works

1. Choose VPC, subnet, or network-interface scope. Choose accepted traffic, rejected traffic, or all traffic.
2. Select CloudWatch Logs, S3, or Data Firehose as the destination. Collection happens outside the traffic path.
3. Aggregate traffic into flow records containing addresses, ports, protocol, counts, times, an action, and a logging status. Metadata describes a connection; it does not contain the application data inside packets.
4. Compare request and response records. An accepted request followed by a rejected reply can point to a subnet ACL missing its return-path rule. Use CloudWatch Logs Insights to query and aggregate flow logs by source, destination, and time.
5. For full packet inspection, use Traffic Mirroring on supported interfaces (including requester-managed interfaces from RDS or ElastiCache). Mirror filters can reject local-VPC CIDR traffic and accept the rest to mirror only non-VPC traffic.

For monitoring appliances in another VPC, a mirror source can send packet copies to a Gateway Load Balancer endpoint in its consumer VPC. The Gateway Load Balancer and its monitoring appliances reside in the provider VPC.

| Field value | Meaning |
|---|---|
| `ACCEPT` | Traffic was accepted |
| `REJECT` | Traffic was rejected, including by a group or ACL, or after connection closure |

For CloudWatch Logs delivery, supply an IAM role in the flow log owner's account with publishing permissions and a trust policy allowing the flow logs service to assume it. Missing delivery permissions can prevent publication.

Flow Logs exclude traffic to the reserved default VPC router address and to the Amazon DNS server. Traffic to custom DNS servers is logged. Mirrored source traffic is excluded; mirrored traffic is visible at the mirror target.

### Exam cues

- If the question says diagnose accepted versus rejected network connections, think Flow Logs, because they record flow metadata and actions.
- If the question says read an HTTP body, think packet contents are unavailable in Flow Logs, because records contain metadata only.
- If the question says GuardDuty already runs but audit logs need retention, think configure your own flow logs, because GuardDuty's separate stream is not exposed for retention.
- If the question says query and group CloudWatch flow logs by source, destination, and time, think CloudWatch Logs Insights, because it aggregates flow log fields.
- If the question says mirror only non-local VPC traffic, think mirror filter rules that reject local-VPC CIDR egress and ingress before accepting remaining traffic.

### Remember

- Router-address and Amazon DNS traffic are excluded, while custom DNS traffic is logged.
- Mirrored traffic is recorded at the target, not the source.

- Default maximum aggregation interval: ten minutes. One minute is selectable. This is a capture window; publication adds delay.
- Nitro instance interfaces aggregate in one minute or less. Nitro is the EC2 platform used by those instances.
- Collection and publication can take several minutes; this is not a real-time stream.
- Out-of-path collection does not affect traffic throughput or latency.
- Flow logs exclude traffic between an endpoint network interface and a Network Load Balancer network interface.
- Only requester-managed interfaces created by RDS or ElastiCache are supported as Traffic Mirroring sources.

> **Trap:** `REJECT` alone does not name a particular security rule or prove that an ACL caused the rejection. Examine both directions and the applicable controls.
