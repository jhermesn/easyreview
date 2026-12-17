---
title: Flow log boundaries and mirroring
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
VPC Flow Logs have limits on which traffic they record and when records appear. Traffic Mirroring copies packets when inspection needs packet contents, while GuardDuty uses a separate flow-data stream.

### How it works

1. A flow's aggregation interval is the capture window used to combine it into a record. It is not a publication schedule.
2. The maximum aggregation interval defaults to ten minutes and can be set to one minute. On Nitro instance interfaces, it is one minute or less.
3. Processing and delivery take additional time after capture, so the aggregation interval does not predict when a record arrives.
4. Flow Logs exclude traffic to the Amazon DNS server, instance metadata at `169.254.169.254`, Amazon Time Sync at `169.254.169.123`, DHCP, Windows license activation, and the reserved default VPC router address. Traffic to a custom DNS server is logged.
5. Traffic Mirroring copies packets from an elastic network interface to another network interface, a Network Load Balancer, or a Gateway Load Balancer endpoint. Flow Logs contain metadata, not packet contents.
6. In a cross-VPC Gateway Load Balancer design, the mirror source and endpoint can be in a consumer VPC, while the Gateway Load Balancer and monitoring appliances are in a provider VPC.
7. GuardDuty analyzes its own independent stream of EC2 flow data. It does not expose customer-retained flow logs, so configure VPC Flow Logs separately when retention is needed.

### Exam cues

- If the question says a one-minute capture interval but records arrive later, think processing and delivery add time, because the interval is not a publication schedule.
- If the question says inspect packet contents, think Traffic Mirroring, because Flow Logs contain metadata only.
- If the question says a GuardDuty account needs retained flow logs, think configure VPC Flow Logs separately, because GuardDuty's stream is independent and not exposed for retention.
- If traffic to an Amazon-provided DNS server or instance metadata is missing, think Flow Logs exclude it, because those destinations are not recorded.
- If a mirror target is behind a Gateway Load Balancer in another VPC, think endpoint in the consumer VPC, because the Gateway Load Balancer and appliances can be in the provider VPC.

### Remember

- Ten minutes is the default maximum aggregation interval; one minute can be selected.
- Nitro instance interfaces aggregate in one minute or less.
- The aggregation interval is a capture window, not a delivery guarantee.

> **Trap:** A one-minute aggregation interval does not mean records arrive every minute. Processing and delivery take additional time.
