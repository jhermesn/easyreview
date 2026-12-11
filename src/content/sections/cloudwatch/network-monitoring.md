---
title: Network monitoring
level: associate
order: 155
facts:
  - id: internet-scope
    text: Internet Monitor measures internet availability and performance between AWS applications and their users using AWS connectivity data.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-InternetMonitor.html
  - id: internet-setup
    text: Configure Internet Monitor by associating application resources, such as VPCs or CloudFront distributions, with a monitor.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-InternetMonitor.what-is-cwim.html
  - id: internet-events
    text: Internet Monitor publishes health events to EventBridge for notification workflows.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-InternetMonitor.what-is-cwim.html
  - id: synthetic-probes
    text: Network Synthetic Monitor sends probes from configured VPC subnets to on-premises destination addresses to measure round-trip time and packet loss.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/nw-monitor-how-it-works.html#nw-monitor-perf
  - id: synthetic-agentless
    text: Network Synthetic Monitor manages the probe infrastructure, so operators do not install monitoring agents on either end.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/what-is-network-monitor.html#nw-monitor-features
  - id: synthetic-hybrid-links
    text: Network Synthetic Monitor can test hybrid connections carried over AWS Direct Connect or AWS Site-to-Site VPN.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/monitor-hybrid-connectivity-with-amazon-cloudwatch-network-monitor/
  - id: flow-metrics
    text: Network Flow Monitor reports TCP round-trip time, retransmissions, retransmission timeouts, and transferred bytes from workload connections.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-NetworkFlowMonitor-What-is-NetworkFlowMonitor.html
  - id: flow-agents
    text: Network Flow Monitor requires agents on AWS compute resources such as EC2 instances and EKS nodes.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-NetworkFlowMonitor-inside-network-flow-monitor.html
cards:
  - id: cloudwatch-149
    q: Users in some locations cannot reliably reach an AWS application over the internet. Which CloudWatch network monitor fits, and how is it configured?
    a: Internet Monitor. Associate application resources with a monitor; use its internet health events and EventBridge notifications.
    facts: [internet-scope, internet-setup, internet-events]
  - id: cloudwatch-150
    q: A team needs CloudWatch packet loss and latency measurements over Direct Connect or Site-to-Site VPN without installing agents. Which feature fits?
    a: Network Synthetic Monitor. Configure source subnets and destination addresses for AWS-managed probes.
    facts: [synthetic-probes, synthetic-agentless, synthetic-hybrid-links]
  - id: cloudwatch-151
    q: A team needs CloudWatch TCP retransmission and round-trip measurements from actual EC2 workload connections. Which network monitor fits?
    a: Network Flow Monitor. Install its agents on the compute resources to collect connection statistics.
    facts: [flow-metrics, flow-agents]
---
Amazon CloudWatch network monitoring separates internet user experience, hybrid path testing, and performance of workload connections. Choose the feature by the traffic you need to observe.

### How it works

1. For internet users, associate the application's AWS resources with Internet Monitor. It uses AWS connectivity measurements and publishes health events to Amazon EventBridge.
2. For hybrid paths over AWS Direct Connect or AWS Site-to-Site VPN, configure Network Synthetic Monitor probes with source VPC subnets and destination addresses. A probe is test traffic sent to measure a path. AWS manages its infrastructure.
3. For workload TCP connections, install Network Flow Monitor agents on Amazon EC2 instances or Amazon EKS nodes. TCP round-trip time measures the delay for a response; retransmissions indicate data had to be sent again.

| Feature | Measures | Setup |
|---|---|---|
| Internet Monitor | Internet performance, availability, and health events affecting users | Associate application resources |
| Network Synthetic Monitor | Hybrid path round-trip time and packet loss | Configure probes; no agent installation |
| Network Flow Monitor | Workload TCP statistics, including retransmissions | Install agents on compute resources |

### Exam cues

- If the question says internet users in particular locations see disruption, think Internet Monitor, because it observes internet availability and performance.
- If the question says test a hybrid path without installing agents, think Network Synthetic Monitor, because AWS manages the probes.
- If the question says inspect actual workload TCP retransmissions, think Network Flow Monitor, because its agents collect connection statistics.

### Remember

- Internet Monitor requires application resources associated with a monitor.
- Network Synthetic Monitor requires configured source subnets and destination addresses.
- Network Flow Monitor requires installed agents.

> **Trap:** Network Synthetic Monitor tests paths with probes. Network Flow Monitor observes TCP connections from running workloads.
