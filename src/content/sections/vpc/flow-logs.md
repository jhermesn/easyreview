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
  - id: flow-delayed
    text: "VPC Flow Logs deliver records after capture and processing, with best-effort delivery that can be delayed. The maximum aggregation window defaults to ten minutes or can be set to one minute; Nitro instance interfaces use one minute or less."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-aggregration-interval
  - id: flow-no-payload
    text: VPC Flow Logs do not capture packet contents.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/application.html
  - id: flow-reply-reject
    text: An accepted request and rejected response can reveal a stateless subnet ACL that permits only
      one direction.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html#flow-log-example-security-groups
  - id: contributor-insights
    text: "CloudWatch Contributor Insights analyzes log data, such as flow logs in CloudWatch Logs, to show the top-N contributors, for example the hosts sending the most traffic."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html
  - id: athena-query
    text: "Flow logs published to S3 can be queried with SQL in Amazon Athena to investigate traffic patterns and threats."
    source: https://docs.aws.amazon.com/athena/latest/ug/vpc-flow-logs.html
  - id: cwl-insights-flow-query
    text: CloudWatch Logs Insights discovers VPC flow log fields such as srcAddr, dstAddr, action and bytes on its own, so queries can filter and aggregate on them.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html#CWL_AnalyzeLogData-discoverable-fields
  - id: flow-delivery-role
    text: "Publishing VPC Flow Logs to CloudWatch Logs requires an IAM role in the flow log owner's account with permission to publish to the log group and a trust policy that allows the flow logs service to assume it."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-iam-role.html
  - id: flow-needs-traffic
    text: "A new VPC flow log does not show flow data until the monitored interface, subnet or VPC has active traffic."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
  - id: flow-fields
    text: "The default VPC Flow Logs record layout uses the version 2 fields in a fixed order, including source and destination addresses and ports, protocol, traffic counts, timestamps, action and logging status."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-fields
  - id: flow-custom-format
    text: "When creating a VPC flow log with a custom record format, you choose the fields to include and their sequence."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-custom
  - id: flow-fixed-config
    text: "The settings of an existing flow log are fixed. To use another IAM role or another record format, delete the flow log and create a new one."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
  - id: flow-original-address
    text: "The fields pkt-srcaddr and pkt-dstaddr give the original addresses of a packet, while srcaddr and dstaddr can show an intermediate interface, such as that of a NAT gateway. They are not in the default format, so choose them in a custom one."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-fields
  - id: ena-allowance-metrics
    text: "Packets queued or dropped because an instance goes over its network limits appear in ENA driver metrics such as bw_in_allowance_exceeded and conntrack_allowance_exceeded."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-network-performance-ena.html#network-performance-metrics
cards:
  - id: vpc-021
    q: A team wants to inspect HTTP request bodies from historical VPC Flow Logs. Can it do that?
    a: No. Flow Logs contain traffic metadata and do not capture packet contents.
    trap: true
    facts:
      - flow-no-payload
  - id: vpc-053
    q: "Which IP addresses generate the most rejected traffic in a VPC? What gives a quick top-N view from flow logs?"
    a: "Send the flow logs to CloudWatch Logs and use Contributor Insights rules on them."
    facts: [contributor-insights]
  - id: vpc-064
    q: "A security team wants to run ad hoc SQL queries over months of VPC Flow Logs without loading a database. Which design fits?"
    a: "Publish the flow logs to **S3** and query them with **Amazon Athena**."
    facts: [athena-query]
  - id: vpc-124
    q: "How can a team aggregate VPC Flow Logs stored in CloudWatch Logs by source IP, destination IP, and time window?"
    a: "Run a **CloudWatch Logs Insights** query against the flow log group."
    facts: [cwl-insights-flow-query]
  - id: vpc-151
    q: "Amazon VPC Flow Logs cannot publish to a CloudWatch Logs group. Which IAM role requirements should the team check?"
    a: "Check a role in the flow log owner's account with log-publishing permissions and a trust policy allowing the flow logs service to assume it."
    facts: [flow-delivery-role]
  - id: vpc-175
    q: "Why might a new Amazon VPC flow log have no flow data for an idle subnet?"
    a: "There must be active traffic on the monitored resource before flow data appears."
    facts: [flow-needs-traffic]
  - id: vpc-190
    q: "Can an application use Amazon VPC Flow Logs as an immediate signal that a network request failed?"
    a: "No. Records arrive after capture and processing; delivery can be delayed."
    trap: true
    facts: [flow-delayed]
  - id: vpc-271
    q: "A VPC flow log was created with the wrong IAM role. How do you give it another role?"
    a: "Delete the flow log and create a new one with the right role.\nAn existing flow log cannot take a different role. If the role itself is right and only its permissions or trust policy are wrong, fix the role."
    trap: true
    facts: [flow-fixed-config, flow-delivery-role]
  - id: vpc-272
    q: "VPC flow log records for traffic through a NAT gateway show the gateway address instead of the address of the instance. What shows the real source?"
    a: "A flow log with a custom format that includes `pkt-srcaddr` and `pkt-dstaddr`.\nCreate a new flow log, because the format of an existing one cannot change."
    facts: [flow-original-address, flow-fixed-config]
  - id: vpc-273
    q: "Packets are dropped when an EC2 instance passes its network allowance. Do VPC Flow Logs show the cause?"
    a: "No. Flow logs record IP traffic, not the counters of the network driver.\nRead the ENA metrics, such as `bw_out_allowance_exceeded` or `conntrack_allowance_exceeded`."
    trap: true
    facts: [ena-allowance-metrics, flow-fields]
revised:
  - date: 2026-12-17
    note: "Added default and custom record formats and clarified capture windows versus delivery delay."
    cards: []
  - date: 2026-12-10
    note: "Added delivery-role requirements and clarified custom DNS, router-address, and mirrored-traffic logging."
    cards: []
---

VPC Flow Logs record information about IP traffic at network interfaces. They help investigate allowed and rejected connections without collecting packet contents. A network interface is the virtual network attachment through which a resource sends and receives traffic.

### How it works

1. Choose VPC, subnet, or network-interface scope. Choose accepted traffic, rejected traffic, or all traffic.
2. Select CloudWatch Logs, S3, or Data Firehose as the destination. Collection happens outside the traffic path.
3. Use the default fixed version 2 format for addresses, ports, protocol, counts, times, action and logging status. Choose a custom format at creation to select fields and their order. Metadata describes a connection; it does not contain the application data inside packets.
4. Compare request and response records. An accepted request followed by a rejected reply can point to a subnet ACL missing its return-path rule. Use CloudWatch Logs Insights to query and aggregate flow logs by source, destination, and time.

| Field value | Meaning |
|---|---|
| `ACCEPT` | Traffic was accepted |
| `REJECT` | Traffic was rejected, including by a group or ACL, or after connection closure |

For CloudWatch Logs delivery, supply an IAM role in the flow log owner's account with publishing permissions and a trust policy allowing the flow logs service to assume it. Missing delivery permissions can prevent publication.

### Exam cues

- If the question says a new flow log is empty for an idle subnet, think generate traffic, because flow data needs active traffic on the monitored resource.
- If the question says diagnose accepted versus rejected network connections, think Flow Logs, because they record flow metadata and actions.
- If the question says read an HTTP body, think packet contents are unavailable in Flow Logs, because records contain metadata only.
- If the question says query and group CloudWatch flow logs by source, destination, and time, think CloudWatch Logs Insights, because it aggregates flow log fields.

### Remember

- The maximum capture window defaults to ten minutes; one minute is optional. Nitro instance interfaces use one minute or less. Processing and delivery follow capture.
- The default record format has a fixed field order; a custom format chooses both fields and order.
- Collection and publication can take several minutes; this is not a real-time stream.
- Role and record format of a flow log are fixed after creation: delete and create again.

> **Trap:** `REJECT` alone does not name a particular security rule or prove that an ACL caused the rejection. Examine both directions and the applicable controls.
