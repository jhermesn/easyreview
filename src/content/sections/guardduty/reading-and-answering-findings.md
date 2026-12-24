---
title: Reading and answering findings
level: associate
order: 15
facts:
  - id: portscan
    text: "Recon:EC2/Portscan means that one of your EC2 instances scans ports on a remote host."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-types-ec2.html#recon-ec2-portscan
  - id: portscan-false
    text: "A vulnerability scanner that you run on EC2 can cause this finding. AWS then suggests a suppression rule."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-types-ec2.html#recon-ec2-portscan_description
  - id: reachability
    text: "VPC Reachability Analyzer studies the network configuration to say whether a source can reach a destination. It is a configuration analysis tool."
    source: https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html
  - id: runtime-agent
    text: "Runtime Monitoring uses a GuardDuty security agent to observe the operating system, network and file activity of a workload, such as the processes and commands that run in it."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/runtime-monitoring.html
  - id: eks-protection
    text: "EKS Protection reads the Kubernetes audit logs of EKS clusters through its own stream, so it shows actions in the cluster API and needs no agent or setup."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/kubernetes-protection.html
  - id: findings-events
    text: "GuardDuty sends findings to Amazon EventBridge, where a rule can start a Lambda function or notify an SNS topic."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html
  - id: suppression
    text: "A suppression rule archives new findings that match its criteria, such as finding type plus instance. The findings stay visible as archived for 90 days."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/findings_suppression-rule.html
  - id: suppression-width
    text: "Broad suppression rules weaken Extended Threat Detection, because archived findings are not used to correlate attack sequences."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/findings_suppression-rule.html#using-suppression-rules-with-extended-threat-detection
  - id: tracked-connections
    text: "Moving an instance to an isolation security group blocks only future traffic. Existing tracked connections stay open."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/compromised-ec2.html
cards:
  - id: guardduty-048
    q: "GuardDuty reports `Recon:EC2/Portscan`. Is your EC2 instance the target or the source of the scan?"
    a: "The source. The instance scans a remote host and may be compromised.\nFirst check whether it runs a vulnerability scanner of your own."
    trap: true
    facts: [portscan, portscan-false]
  - id: guardduty-049
    q: "A security team must know whether an EC2 instance is scanning other hosts right now. Does VPC Reachability Analyzer show it?"
    a: "No. It analyzes the network configuration and shows whether a path is possible.\nGuardDuty watches activity and reports the scan."
    trap: true
    facts: [reachability, portscan]
  - id: guardduty-051
    q: "GuardDuty must report a suspicious process that starts inside a container. Which protection sees it: EKS Protection or Runtime Monitoring?"
    a: "Runtime Monitoring. Its agent sees processes, files and connections.\nEKS Protection reads Kubernetes audit logs, which show API actions in the cluster."
    trap: true
    facts: [runtime-agent, eks-protection]
  - id: guardduty-052
    q: "An approved scanner on one EC2 instance keeps causing the same GuardDuty finding. How do you silence only these findings?"
    a: "A suppression rule with the finding type and that instance as criteria.\nSuppressing the whole finding type would also hide a real scan from another instance."
    facts: [suppression, portscan-false]
  - id: guardduty-053
    q: "A GuardDuty finding must start an automatic response within minutes. What connects them?"
    a: "An EventBridge rule that matches GuardDuty findings and targets, for example, a Lambda function.\nGuardDuty publishes the findings there by itself."
    facts: [findings-events]
---

A GuardDuty finding tells you what looks suspicious. The next questions are who did it, whether it is expected, and which action stops it.

### How it works

1. Read the finding type and the affected resource.
2. Check whether a tool of your own explains the activity. If so, write a narrow suppression rule.
3. Otherwise, contain the resource. An EventBridge rule can start this step.

| Question | Tool |
| --- | --- |
| Is an instance doing something suspicious? | GuardDuty |
| What happens inside the instance or container? | Runtime Monitoring |
| Who did what in the Kubernetes API? | EKS Protection |
| Can A reach B with this configuration? | Reachability Analyzer |

### Exam cues

- If the question says process, file or command inside a workload, think Runtime Monitoring, because its agent runs next to the workload.
- If the question says Kubernetes API activity, think EKS Protection, because it reads the audit logs.
- If the question says archive only known harmless findings, think a suppression rule with several criteria, because a wide rule hides real threats.

### Remember

- Portscan findings name your instance as the source.
- New security groups do not close tracked connections.

> **Trap:** Reachability Analyzer shows what the configuration allows, not what happened.
