---
title: Containing and investigating a compromised instance
level: associate
order: 10
facts:
  - id: memory-first
    text: Before you shut down a compromised EC2 instance, capture its volatile memory in a memory dump, because RAM holds the in-progress operations that help find the root cause.
    source: https://aws.amazon.com/blogs/security/how-to-automatically-build-forensic-kernel-modules-for-amazon-linux-ec2-instances/
  - id: minimal-actions
    text: Limit what you run on the instance under investigation to keep the artifacts you create small, and build capture tools outside the instance.
    source: https://aws.amazon.com/blogs/security/how-to-automatically-build-forensic-kernel-modules-for-amazon-linux-ec2-instances/
  - id: snapshot-timing
    text: Take the point-in-time snapshot of the instance as close to the incident as possible, because delay can change or delete data and make the evidence unusable.
    source: https://aws.amazon.com/blogs/security/how-to-automate-forensic-disk-collection-in-aws/
  - id: isolate-sg
    text: A first containment step for a compromised instance is to isolate it by replacing its security groups with an isolation security group.
    source: https://aws.amazon.com/blogs/publicsector/detect-and-investigate-amazon-ec2-malware-with-amazon-guardduty-and-amazon-detective/
  - id: afo
    text: Automated Forensics Orchestrator for Amazon EC2 automates isolation of affected resources and capture of memory and disk images, across multi-account and multi-Region environments.
    source: https://docs.aws.amazon.com/solutions/automated-forensics-orchestrator-for-amazon-ec2/
  - id: afo-accounts
    text: The Orchestrator is deployed with CloudFormation templates across workload accounts, a security account that captures memory and artifacts, and a forensic account where the evidence is analyzed.
    source: https://aws.amazon.com/blogs/publicsector/cloud-incident-response-at-unsw-with-digital-forensics-powered-by-aws/
cards:
  - id: incident-response-001
    q: An EC2 instance is suspected of being compromised. Which evidence must be captured before the instance is stopped?
    a: Its volatile memory (a memory dump). Disk snapshots alone lose the in-progress operations held in RAM.
    trap: true
    facts: [memory-first]
  - id: incident-response-002
    q: A GuardDuty finding says an EC2 instance runs malware. What is the first containment action that preserves the instance for investigation?
    a: Isolate it by moving it to an isolation security group, then snapshot its volumes. Do not terminate it first.
    facts: [isolate-sg, snapshot-timing]
  - id: incident-response-003
    q: A company runs hundreds of instances in many accounts and wants containment and memory and disk capture automated, with analysis in a separate account. Which solution fits?
    a: Automated Forensics Orchestrator for Amazon EC2, deployed in workload, security and forensic accounts.
    facts: [afo, afo-accounts]
  - id: incident-response-004
    q: Why should forensic snapshots of a compromised instance be taken as soon as possible after the incident?
    a: Delays let data change or disappear, which can make the evidence unusable.
    facts: [snapshot-timing]
---
Incident response on AWS means containing the resource, preserving evidence and finding the cause, in that order, without destroying what you need. Mental model: quarantine, then copy, then analyze elsewhere.

### How it works

1. A finding from GuardDuty or Security Hub triggers the response.
2. Isolate the instance with an isolation security group and a minimal role.
3. Capture memory first, then snapshot the volumes.
4. Share the evidence to a separate forensic account and analyze it there.
5. Use Amazon Detective to trace the root cause, then recover from a known-good image.

### Exam cues

- If the question says preserve evidence, think memory dump and snapshots before termination.
- If the question says automate forensics at scale, think Automated Forensics Orchestrator.
- If the question says contain without losing evidence, think isolation security group, not stop or terminate.

### Remember

- Memory before shutdown.
- Snapshot close to the incident.
- Analyze in a dedicated forensic account.

> **Trap:** Terminating the instance removes the memory and may destroy evidence. Isolate first.
