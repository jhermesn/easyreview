---
title: "PLACEHOLDER vpc/design-details-3"
level: associate
order: 170
facts:
  - id: flow-guardduty
    text: GuardDuty analyzes its own independent stream of EC2 flow data without requiring
      customer-created flow logs; it does not make those logs available for customer retention.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html#guardduty_vpc
  - id: flow-interval
    text: "The aggregation interval is the capture window for combining a flow into a record, not a publication schedule. Its maximum defaults to ten minutes, can be set to one minute, and is one minute or less for Nitro instance interfaces. Processing and delivery take additional time."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-aggregration-interval
  - id: traffic-mirroring
    text: "VPC Traffic Mirroring copies packets from an elastic network interface to a target (another network interface, a Network Load Balancer or a Gateway Load Balancer endpoint) for content inspection; flow logs record only metadata."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-targets.html
  - id: not-logged
    text: "VPC Flow Logs exclude traffic to the Amazon DNS server, instance metadata at 169.254.169.254, Amazon Time Sync at 169.254.169.123, DHCP, Windows license activation, and the reserved default VPC router address. Traffic to a custom DNS server is logged."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
  - id: mirror-cross-vpc-gwlb
    text: "A Traffic Mirroring design can place the mirror source and a Gateway Load Balancer endpoint in a consumer VPC while the Gateway Load Balancer and monitoring appliances run in a provider VPC."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-targets.html#traffic-mirroring-targets-gwlb
cards:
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
  - id: vpc-054
    q: "A security appliance must inspect full packet contents from production instances. Flow logs or Traffic Mirroring?"
    a: "Traffic Mirroring, sending copies to the appliance through an NLB or Gateway Load Balancer endpoint for availability. Flow logs hold no packet payloads."
    facts: [traffic-mirroring]
  - id: vpc-065
    q: "An engineer searches VPC Flow Logs for instance calls to 169.254.169.254 and to the Amazon-provided DNS server and finds none. Why?"
    a: "Flow logs **do not record** traffic to instance metadata, the Amazon DNS server, Amazon Time Sync, DHCP, Windows license activation, or the reserved default VPC router address."
    trap: true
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
