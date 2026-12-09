---
title: Network Access Analyzer and Reachability Analyzer
level: associate
order: 90
facts:
  - id: naa-purpose
    text: Network Access Analyzer identifies unintended network access to your resources by comparing network paths with the access requirements you define in Network Access Scopes.
    source: https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/what-is-network-access-analyzer.html
  - id: naa-scope
    text: A Network Access Scope has one or more match conditions and zero or more exclusion conditions. Findings are paths that match at least one match condition and none of the exclusions.
    source: https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/working-with-network-access-scopes.html
  - id: naa-static
    text: Network Access Analyzer does a static analysis of the network configuration using automated reasoning, so no packets are sent.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/network.html
  - id: ra-purpose
    text: Reachability Analyzer tests connectivity between a source and a destination in your VPCs. It shows the hop-by-hop path, or the blocking component such as a security group, network ACL or route table.
    source: https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html
  - id: ra-static
    text: Reachability Analyzer builds a model of the network configuration and checks reachability. It sends no packets and does not analyze the data plane.
    source: https://docs.aws.amazon.com/vpc/latest/reachability/how-reachability-analyzer-works.html
  - id: inspector-reach
    text: Inspector network reachability findings focus on EC2 instances and their internet accessibility.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/network.html
cards:
  - id: vpc-118
    q: A security team must prove that production VPCs cannot reach development VPCs and find every resource reachable from an internet gateway. Which VPC feature fits?
    a: Network Access Analyzer with Network Access Scopes. It reports paths that violate the stated requirements.
    facts: [naa-purpose]
  - id: vpc-119
    q: An application cannot connect to its RDS database on port 3306. Which tool shows which security group, network ACL or route is blocking the path?
    a: Reachability Analyzer. It reports the blocking component for an unreachable path.
    facts: [ra-purpose]
  - id: vpc-120
    q: Does VPC Reachability Analyzer send test packets between the source and destination?
    a: No. It models the configuration and does not send packets or analyze the data plane.
    trap: true
    facts: [ra-static]
  - id: vpc-121
    q: In a Network Access Scope, how are findings selected?
    a: Paths that match at least one match condition and none of the exclusion conditions.
    facts: [naa-scope]
  - id: vpc-122
    q: Which check reports EC2 instances reachable from the internet as Amazon Inspector findings rather than as scope-based path findings?
    a: Amazon Inspector network reachability, which focuses on EC2 instances and internet accessibility.
    facts: [inspector-reach]
---
Two analyzers reason about VPC configuration without sending traffic. Network Access Analyzer asks "what access exists that I did not intend?". Reachability Analyzer asks "can A reach B, and if not, why?".

### How it works

1. Network Access Analyzer: define a Network Access Scope with match and exclusion conditions.
2. Run the analysis. It reasons over security groups, route tables, gateways and firewalls together.
3. Review findings that show the full unintended path.
4. Reachability Analyzer: define source, destination, protocol and port, then run the path analysis.
5. Fix the blocking component it names.

### Exam cues

- If the question says verify segmentation or find unintended internet exposure, think Network Access Analyzer.
- If the question says troubleshoot why two resources cannot connect, think Reachability Analyzer.
- If the question says EC2 internet accessibility as an Inspector finding, think Inspector network reachability.

### Remember

- Both are static analyses: no packets are sent.
- Scope = match conditions minus exclusions.

> **Trap:** Neither tool tests live traffic or content. Use VPC Flow Logs to see real traffic.
