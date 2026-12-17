---
title: Network Access Analyzer and Reachability Analyzer
level: associate
order: 90
facts:
  - id: naa-purpose
    text: Network Access Analyzer identifies unintended network access to your resources by comparing network paths with the access requirements you define in Network Access Scopes.
    source: https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/what-is-network-access-analyzer.html
  - id: naa-use-cases
    text: Network Access Analyzer can check isolation between networks and identify resources exposed through internet gateways.
    source: https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/what-is-network-access-analyzer.html
  - id: naa-scope
    text: Each Network Access Scope needs a match condition and may include further matches or exclusions. A path becomes a finding when any match selects it and no exclusion removes it.
    source: https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/working-with-network-access-scopes.html
  - id: naa-static
    text: Network Access Analyzer does a static analysis of the network configuration using automated reasoning, so no packets are sent.
    source: https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/how-network-access-analyzer-works.html
  - id: naa-firewalls
    text: Network Access Analyzer can report paths through network firewalls but does not evaluate their rules, so a reported path may actually be blocked by the firewall.
    source: https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/how-network-access-analyzer-works.html
  - id: ra-purpose
    text: Reachability Analyzer tests connectivity between a source and a destination in your VPCs. It shows the hop-by-hop path, or the blocking component such as a security group, network ACL or route table.
    source: https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html
  - id: ra-static
    text: Reachability Analyzer builds a model of the network configuration and checks reachability. It sends no packets and does not analyze the data plane.
    source: https://docs.aws.amazon.com/vpc/latest/reachability/how-reachability-analyzer-works.html
  - id: inspector-reach
    text: Inspector reports exposed TCP or UDP paths to EC2 instances from VPC edges, including internet gateways, peering connections and VPNs.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-types.html
cards:
  - id: vpc-118
    q: A security team needs to check production-to-development segmentation and identify unintended paths from an internet gateway. Which VPC feature and scope settings fit?
    a: Network Access Analyzer. Define Network Access Scope match conditions for the unwanted paths and exclude approved exceptions; findings match a condition and no exclusions.
    facts: [naa-purpose, naa-use-cases, naa-scope]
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
    q: A security team wants to find AWS network paths that expose resources through an internet gateway. Which tool can help?
    a: Use Network Access Analyzer to identify unintended access by comparing network paths with defined access requirements.
    facts: [naa-purpose, naa-use-cases]
  - id: vpc-122
    q: A security team needs security findings for EC2 instances with exposed ports reachable through an internet gateway or VPC peering. Which service capability should it enable?
    a: Amazon Inspector network reachability scanning. It identifies exposed TCP and UDP paths from VPC edges to EC2 instances.
    facts: [inspector-reach]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [vpc-121]
---
Two analyzers reason about VPC configuration without sending traffic. Network Access Analyzer asks "what access exists that I did not intend?". Reachability Analyzer asks "can A reach B, and if not, why?".

### How it works

1. Network Access Analyzer: define a Network Access Scope with match and exclusion conditions.
2. Run the analysis against the network configuration. A reported path through a network firewall does not mean its rules allow that traffic.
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
- Network Access Analyzer does not evaluate network firewall rules.

> **Trap:** Neither tool tests live traffic or content. Use VPC Flow Logs to see real traffic.
