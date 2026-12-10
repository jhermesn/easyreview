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
  - id: revoke-role-sessions
    text: "Revoking IAM role sessions attaches an inline deny policy using aws:TokenIssueTime to block temporary credentials issued before the cutoff while allowing newer sessions; policy propagation is not instantaneous."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html
  - id: quarantine-policy
    text: AWS can attach the AWSCompromisedKeyQuarantineV2 managed policy to restrict an IAM user after suspected key exposure; review the related AWS Support case, replace the compromised credentials, and investigate activity before detaching it.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/AWSCompromisedKeyQuarantineV2.html
  - id: isolation-vpc-relaunch
    text: An EC2 instance can't be moved into an isolation VPC as it is; it has to be shut down and launched again inside that VPC.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-security-incident-response-guide/destination-containment.html
  - id: abuse-notice-response
    text: When you receive an AWS abuse notice, investigate and remediate the affected resource, then reply to the notice with the steps taken to prevent recurrence; AWS Trust & Safety does not provide technical support.
    source: https://aws.amazon.com/premiumsupport/knowledge-center/aws-abuse-report/
  - id: automated-ir-tags
    text: Automated EC2 incident response workflows can capture instance configuration and state, isolate the instance, and use resource tags to coordinate workflow steps.
    source: https://aws.amazon.com/blogs/security/how-to-automate-incident-response-in-aws-cloud-for-ec2-instances/
  - id: suspect-termination-protection
    text: Turning on termination protection for a suspect EC2 instance stops anyone from terminating it through the console or API while the investigation runs; Auto Scaling can still terminate it.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingDisableAPITermination.html#Using_ChangingDisableAPITermination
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
  - id: incident-response-005
    q: Temporary credentials for an IAM role are suspected of compromise before they expire. How can you block existing sessions without blocking newly assumed ones?
    a: "Use IAM Revoke sessions on the role.\n- AWS attaches an inline deny policy conditioned on aws:TokenIssueTime before the cutoff.\n- Sessions issued after the cutoff are unaffected once the policy propagates."
    facts: [revoke-role-sessions]
  - id: incident-response-006
    q: An IAM user has the AWSCompromisedKeyQuarantineV2 managed policy attached. What does this indicate and what should you do first?
    a: "AWS detected suspected key exposure and restricted high-risk actions.\n- Check the AWS Support case, inspect CloudTrail, and deactivate or replace the exposed credentials before removing the policy."
    trap: true
    facts: [quarantine-policy]
  - id: incident-response-007
    q: Can you move a running compromised EC2 instance directly into an isolation VPC for containment?
    a: "No. Existing EC2 instances cannot be moved between VPCs while running.\n- Use an isolation security group in place, or shut down and relaunch in the isolation VPC."
    trap: true
    facts: [isolation-vpc-relaunch, isolate-sg]
  - id: incident-response-008
    q: You receive an AWS abuse notice about a compromised EC2 instance. How should you respond to AWS Trust & Safety?
    a: "Investigate and remediate the resource, then reply to the notice detailing the remediation and prevention steps.\n- AWS Trust & Safety handles abuse enforcement and does not provide technical support."
    facts: [abuse-notice-response]
  - id: incident-response-009
    q: During an investigation, a compromised EC2 instance must not be terminated by mistake through the console or API. What setting helps?
    a: Turn on EC2 termination protection (DisableApiTermination). It blocks console and API termination, but Auto Scaling can still terminate the instance.
    facts: [suspect-termination-protection]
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
- If the question says revoke compromised temporary role credentials, think IAM Revoke sessions, because it denies tokens issued before the cutoff while allowing newer sessions once propagated.
- If the question says AWSCompromisedKeyQuarantineV2 is attached, think suspected key exposure, because AWS restricts high-risk actions until you investigate and replace the credentials.
- If the question says move a running instance to an isolation VPC, think relaunch in the isolation VPC or use an isolation security group, because running instances cannot move VPCs.
- If the question says respond to an AWS abuse notice, think remediate and reply with prevention steps, because AWS Trust & Safety enforces abuse policies and does not provide technical support.

### Remember

- Memory before shutdown.
- Snapshot close to the incident.
- Analyze in a dedicated forensic account.

> **Trap:** Terminating the instance removes the memory and may destroy evidence. Isolate first.
