---
title: "Reading NAT traffic in flow logs"
level: professional
order: 260
facts:
  - id: pkt-fields
    text: "The custom-format fields pkt-srcaddr and pkt-dstaddr hold the original source and destination of the packet, while srcaddr and dstaddr can show the address of an interface the traffic passes through."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-fields
  - id: zonal-record
    text: "On a zonal NAT gateway interface, the record for traffic arriving from an instance shows the gateway's private address in dstaddr and the internet host in pkt-dstaddr. The instance-id field is a dash, because the interface is requester-managed."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html#flow-log-example-nat
  - id: regional-record
    text: "Flow log records for a regional NAT gateway identify it in the resource-id field. For traffic arriving from an instance, dstaddr and pkt-dstaddr both show the final internet host."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html#flow-log-example-regional-nat
  - id: tcp-flag-values
    text: "The tcp-flags field is a bitmask: FIN is 1, SYN is 2, RST is 4 and SYN-ACK is 18. ACK and PSH alone are not recorded, so such traffic shows 0."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-fields
  - id: tcp-direction
    text: "TCP flags help tell which side opened a connection: the opener sends the SYN and the other side answers with SYN-ACK. When a short connection opens and closes within one aggregation interval, one record can combine the flags sent in one direction, for example 3 for SYN and FIN."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html#flow-log-example-tcp-flag
  - id: skipped-flows
    text: "A single SKIPDATA record can stand for several flows that were not captured during the aggregation interval."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html#flow-log-example-no-data
  - id: protocol-field
    text: "The protocol field of a flow log record holds the IANA protocol number of the traffic, not a name."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-fields
  - id: protocol-values
    text: "Common protocol numbers are 1 for ICMP, 6 for TCP and 17 for UDP."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
  - id: no-loss-field
    text: "Flow log fields cover items such as addresses, ports, protocol, packet and byte counts, times and the action. None of the listed fields measures packet loss or latency."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-fields
  - id: nat-metric-dimensions
    text: "NAT gateway CloudWatch metrics can be filtered only by NAT gateway ID, plus Availability Zone for a regional gateway. They give totals such as bytes and active connections, not figures per client or destination."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/metrics-dimensions-nat-gateway.html
  - id: accept-meaning
    text: "The action field records whether traffic was accepted or rejected, for example by security groups or network ACLs."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-fields
  - id: nat-inbound
    text: "Instances behind a public NAT gateway cannot receive unsolicited inbound connections from the internet."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html
  - id: nat-timeout
    text: "After a connection times out, a NAT gateway sends an RST packet to a resource that tries to continue it, and never a FIN. A NAT instance sends a FIN packet to close the connection."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-comparison.html
cards:
  - id: vpc-246
    q: "VPC Flow Logs on a zonal NAT gateway interface show only the gateway's private address as the destination of outbound traffic. Which fields must the log format include to see the real internet destination?"
    a: "Add `pkt-dstaddr`, and `pkt-srcaddr` for the original source, in a **custom format**.\nThe plain `dstaddr` field shows the NAT interface that the traffic passes through."
    facts: [pkt-fields, zonal-record]
  - id: vpc-247
    q: "A team must find which private instances send the most data through a NAT gateway. CloudWatch NAT gateway metrics or VPC Flow Logs?"
    a: "**VPC Flow Logs**, grouped by source address.\nNAT gateway metrics are totals per gateway (and per zone for a regional one), with no client or destination dimension."
    trap: true
    facts: [nat-metric-dimensions, pkt-fields]
  - id: vpc-248
    q: "In VPC Flow Logs with the `tcp-flags` field, the inbound record of an interface has value 2 and the outbound record has value 18. Which side opened the connection?"
    a: "The remote side. Value 2 is a SYN, which starts a connection, and 18 is the SYN-ACK reply."
    facts: [tcp-flag-values, tcp-direction]
  - id: vpc-249
    q: "VPC Flow Logs show `ACCEPT` for an internet host sending traffic to a zonal NAT gateway interface. Does that prove an outsider connected to a private instance?"
    a: "No. ACCEPT reflects controls such as security groups and network ACLs.\nInstances behind a public NAT gateway cannot receive unsolicited inbound connections."
    trap: true
    facts: [accept-meaning, nat-inbound]
  - id: vpc-250
    q: "An operator wants to measure packet loss between two hosts with Amazon VPC Flow Logs. Does that work?"
    a: "No. Records hold metadata such as packet and byte counts and the action, and no field measures loss or latency. Use a monitoring tool that sends probes."
    trap: true
    facts: [no-loss-field]
  - id: vpc-251
    q: "A VPC Flow Logs query must return only UDP traffic. What value should it match in the `protocol` field?"
    a: "`17`. The field holds the IANA number: 1 is ICMP, 6 is TCP and 17 is UDP."
    facts: [protocol-field, protocol-values]
  - id: vpc-252
    q: "After replacing a NAT instance with a NAT gateway, an application gets TCP resets on connections that sat idle. What changed?"
    a: "The timeout behavior. A NAT gateway answers an attempt to continue a timed-out connection with **RST**. A NAT instance closes it with **FIN**."
    facts: [nat-timeout]
  - id: vpc-253
    q: "How do VPC Flow Logs identify traffic of a regional NAT gateway?"
    a: "By the `resource-id` field, which holds the NAT gateway ID.\nIts records show the internet host in both `dstaddr` and `pkt-dstaddr`, unlike a zonal NAT gateway interface."
    facts: [regional-record, zonal-record]
---

NAT hides who talks to whom, so a flow log on a NAT gateway needs the right fields before it answers a question. Mental model: `srcaddr` and `dstaddr` describe one hop, while the `pkt-` fields describe the whole trip.

### How it works

1. Create a flow log with a custom format that includes `pkt-srcaddr`, `pkt-dstaddr` and `tcp-flags`.
2. On a zonal NAT gateway interface, compare the pairs. The packet-level fields give the original addresses; the plain fields can show the gateway.
3. On a regional NAT gateway, look for the gateway ID in `resource-id`.
4. Read `tcp-flags` to see which side sent the SYN. Remember that skipped records leave gaps.
5. Use CloudWatch metrics for totals and trends of the gateway, and flow logs for single clients and destinations.

| Question | Source |
|---|---|
| How many bytes and connections does the gateway carry? | NAT gateway metrics |
| Which client or destination uses the most? | Flow logs with packet-level fields |
| Is there packet loss or latency? | A probing monitor, not flow logs |

### Exam cues

- If the question says see the final destination behind a NAT interface, think `pkt-dstaddr`, because `dstaddr` can show the intermediate interface.
- If the question says which side started the connection, think `tcp-flags`, because the opener sends the SYN.
- If the question says idle connections get resets through a NAT gateway, think timeout behavior, because the gateway sends RST and no FIN.

### Remember

- Flag values: FIN 1, SYN 2, RST 4, SYN-ACK 18.
- Protocol numbers: ICMP 1, TCP 6, UDP 17.
- NAT gateway metrics have no client or destination dimension.
- One SKIPDATA record can stand for several missing flows.

> **Trap:** `ACCEPT` on a NAT gateway interface does not mean a private instance received the traffic. Unsolicited inbound connections do not pass a public NAT gateway.
