---
title: EC2, ECR, and Lambda scanning
level: associate
order: 10
facts:
  - id: purpose
    text: Amazon Inspector finds software vulnerabilities and unintended network exposure in supported workloads.
    source: https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html
  - id: ecr-enhanced
    text: ECR enhanced scanning uses Inspector to find operating system and programming language package vulnerabilities in private registry images.
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-ecr.html
  - id: ecr-rescans
    text: ECR enhanced scanning supports scan on push and continuous scanning; continuous scanning rescans eligible images when relevant new CVEs appear.
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-ecr.html#ecr-scan-behavior
  - id: lambda-types
    text: Lambda standard scanning checks dependencies in functions and layers; optional Lambda code scanning checks custom code and requires standard scanning.
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-lambda.html
  - id: network-reachability
    text: "Amazon Inspector network reachability findings identify EC2 instances with TCP or UDP ports exposed from VPC edges, scanning every 12 hours."
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-types.html
  - id: ec2-methods
    text: "EC2 scans compare collected software metadata with security advisories; agent-based scanning uses Systems Manager Agent and agentless scanning uses EBS snapshots."
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-ec2.html#agent-based
  - id: hybrid-default
    text: "Hybrid is the default EC2 scanning mode and uses agent-based scanning for managed instances and agentless scanning for eligible unmanaged instances."
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-ec2.html#agentless
  - id: cis-scans
    text: "Amazon Inspector CIS scans assess EC2 operating system configuration against Center for Internet Security benchmarks; target instances must be managed by Systems Manager, and a scan configuration selects tagged instances and a one-time or recurring schedule."
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-cis.html#running-cis-scans
cards:
  - id: inspector-002
    q: How does Amazon Inspector collect EC2 software information, and what scan mode is the default?
    a: Systems Manager Agent or EBS snapshots. The default hybrid mode combines agent-based scanning for managed instances with agentless scanning for eligible unmanaged instances.
    facts:
      - ec2-methods
      - hybrid-default
  - id: inspector-001
    q: Which AWS service finds vulnerable packages in EC2 instances, private ECR images, and Lambda functions?
    a: Amazon Inspector. Select the scan type for each workload; findings identify software vulnerabilities and unintended network exposure.
    facts:
      - purpose
      - ecr-enhanced
      - lambda-types
  - id: inspector-006
    q: A team wants private ECR images reassessed when new relevant CVEs appear after image push. Which Inspector setting fits?
    a: ECR enhanced continuous scanning. It rescans images that remain eligible when relevant new CVEs appear.
    facts:
      - ecr-enhanced
      - ecr-rescans
  - id: inspector-007
    q: A team enabled Amazon Inspector Lambda standard scanning and wants flaws in its own function code detected. What must it add?
    a: Lambda code scanning. Standard scanning checks dependencies; code scanning checks custom application code.
    facts:
      - lambda-types
  - id: inspector-013
    q: "How does Amazon Inspector detect exposed TCP or UDP paths to EC2 instances, and how often does that scan run?"
    a: "Network reachability findings report TCP and UDP ports reachable from VPC edges for EC2 instances.\nInspector runs network reachability scans every 12 hours."
    facts:
      - purpose
      - network-reachability
  - id: inspector-014
    q: "A team needs Amazon Inspector to assess EC2 operating system hardening against CIS benchmarks. What should it configure?"
    a: "A CIS scan configuration targeting tagged Systems Manager managed instances. Choose a one-time or recurring scan to assess operating system configuration against the benchmarks."
    facts: [cis-scans]
---

Amazon Inspector finds vulnerable software and unintended network exposure. A finding is a report of a detected issue. A CVE, or Common Vulnerabilities and Exposures entry, identifies a publicly known vulnerability.

### How it works

1. For EC2 package vulnerabilities, the default hybrid mode uses Systems Manager Agent on managed instances and EBS snapshots for eligible unmanaged instances. Network reachability scans run every 12 hours and report TCP or UDP ports reachable from VPC edges.
2. For operating system hardening, configure CIS scans against the Center for Internet Security benchmarks. Target tagged Systems Manager managed instances with a one-time or recurring scan configuration.
3. For private ECR images, use enhanced scanning and choose scan on push or continuous scanning. Continuous scans respond to relevant new CVEs while images remain eligible.
4. For Lambda, scan dependencies in functions and layers. Add code scanning to inspect custom application code.

| Workload | Scan method | Selection cue |
|---|---|---|
| EC2 instance | Hybrid package scanning and network reachability | Vulnerable software and exposed ports |
| Private ECR image | Enhanced scanning | Operating system and language packages |
| Lambda function | Standard plus optional code scanning | Dependencies plus custom code |

### Exam cues

- If the question says identify EC2 instances with exposed TCP or UDP ports from VPC edges, think Inspector network reachability findings, because they scan network paths every 12 hours.

- If the question says container images need rescanning for new CVEs, think ECR enhanced continuous scanning, because it reassesses eligible images.
- If the question says Lambda dependencies are covered but custom code is not, think Lambda code scanning, because standard scanning covers dependencies.

### Remember

- Hybrid package scanning uses Systems Manager Agent or EBS snapshots; CIS scans require Systems Manager managed instances.
- EC2 network reachability scans run every 12 hours.
- ECR enhanced scanning offers scan on push and continuous scanning.
- Lambda code scanning requires standard scanning.

> **Trap:** Lambda standard scanning checks dependencies, not custom application code. Add Lambda code scanning to inspect custom code.
