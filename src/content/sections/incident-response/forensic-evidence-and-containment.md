---
title: Containing and investigating a compromised instance
level: associate
order: 10
revised:
  - date: 2026-12-10
    note: Revoking a compromised role's sessions also denies legitimate sessions issued before the cutoff, which must be replaced.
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
    text: "Revoking an exposed IAM role's sessions attaches an inline deny policy using aws:TokenIssueTime to block every session issued before the cutoff, including legitimate sessions, while allowing newer sessions. Legitimate users must obtain new temporary credentials; policy propagation is not instantaneous."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html#revoke-session
  - id: quarantine-policy
    text: AWS attaches the AWSCompromisedKeyQuarantineV2 managed policy to an IAM user whose credentials appear exposed. It denies certain actions, and AWS says to keep it attached and follow the Support case opened for the event.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/AWSCompromisedKeyQuarantineV2.html
  - id: isolation-vpc-relaunch
    text: Moving an EC2 instance to another subnet or VPC means creating an AMI of it and launching a new instance from that AMI in the target; the AWSSupport-CopyEC2Instance runbook automates this for EBS-backed instances.
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-copyec2instance.html#automation-awssupport-copyec2instance
  - id: suspect-termination-protection
    text: Turning on termination protection for a suspect EC2 instance stops anyone from terminating it through the console or API while the investigation runs; Auto Scaling can still terminate it.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingDisableAPITermination.html#Using_ChangingDisableAPITermination
  - id: health-response-events
    text: "Amazon EventBridge rules can route matching AWS Health events to response targets such as Lambda functions or Amazon SNS topics."
    source: https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html
  - id: finding-automation
    text: An EventBridge rule can match GuardDuty findings and start automated containment and forensic collection, such as disk snapshots, through a Step Functions workflow.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-cyber-forensics/forensics-account.html
  - id: record-metadata
    text: Before you change a suspect EC2 instance, record its metadata, such as instance ID, IP address, VPC, AMI, security groups and launch time, and tag it as under investigation.
    source: https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-security-incident-response-guide/aws-security-incident-response-guide.pdf
  - id: detach-resources
    text: Containing an instance includes detaching it from its Auto Scaling group and deregistering it from load balancers.
    source: https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-security-incident-response-guide/aws-security-incident-response-guide.pdf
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
    a: "AWS found the user's credentials exposed and denied certain actions.\n- Keep the policy attached and follow the instructions in the AWS Support case opened for the event."
    trap: true
    facts: [quarantine-policy]
  - id: incident-response-007
    q: Can a compromised EC2 instance be moved as it is into an isolation VPC for containment?
    a: "No. A new instance has to be launched in the target VPC from an AMI of the original.\n- To contain it in place, swap its security groups for an isolation security group."
    trap: true
    facts: [isolation-vpc-relaunch, isolate-sg]
  - id: incident-response-009
    q: During an investigation, a compromised EC2 instance must not be terminated by mistake through the console or API. What setting helps?
    a: Turn on EC2 termination protection (DisableApiTermination). It blocks console and API termination, but Auto Scaling can still terminate the instance.
    facts: [suspect-termination-protection]
  - id: incident-response-010
    q: "An Amazon EC2 instance is isolated after its IAM role credentials were exposed. How should responders deny use of those temporary credentials?"
    a: "Revoke the IAM role sessions issued before the cutoff. The deny applies to every affected session of that role, so legitimate users also need new temporary credentials."
    facts: [revoke-role-sessions, isolate-sg]
  - id: incident-response-011
    q: "A response team must receive AWS Health events and start automated follow-up. What should it configure?"
    a: "An Amazon EventBridge rule matching the relevant AWS Health events, with an SNS topic or Lambda function as its target."
    facts: [health-response-events]
  - id: incident-response-012
    q: A GuardDuty finding must isolate an instance and take EBS snapshots within minutes, with no person involved. Which services connect the steps?
    a: An Amazon EventBridge rule that matches the finding and starts a workflow, such as AWS Step Functions.
    facts: [finding-automation]
  - id: incident-response-013
    q: Responders are about to change the security groups of a suspect EC2 instance. What should they record first?
    a: "The instance metadata, including its current security groups, IP address and launch time.\nTag the instance as under investigation too, because later changes overwrite the original state."
    facts: [record-metadata]
  - id: incident-response-014
    q: A suspect EC2 instance has an isolation security group but belongs to an Auto Scaling group behind a load balancer. What else belongs to containment?
    a: "Detach it from the Auto Scaling group and deregister it from the load balancer.\nOtherwise the group can replace and terminate it."
    facts: [detach-resources, suspect-termination-protection]
---
Incident response on AWS means containing the resource, preserving evidence and finding the cause, in that order, without destroying what you need. Mental model: quarantine, then copy, then analyze elsewhere.

### How it works

1. A finding from GuardDuty or Security Hub triggers the response.
2. Isolate the instance with an isolation security group. If role credentials were exposed, revoke the role sessions issued before the cutoff. This denies legitimate sessions too, so legitimate users need new credentials.
3. Capture memory first, then snapshot the volumes.
4. Share the evidence to a separate forensic account and analyze it there.
5. Use Amazon Detective to trace the root cause, then recover from a known-good image.


### Exam cues

- If the question says preserve evidence, think memory dump and snapshots before termination.
- If the question says automate forensics at scale, think Automated Forensics Orchestrator.
- If the question says contain without losing evidence, think isolation security group, not stop or terminate.
- If the question says revoke compromised temporary role credentials, think IAM Revoke sessions, because it denies tokens issued before the cutoff while allowing newer sessions once propagated.
- If the question says notify responders about AWS Health events, think an EventBridge rule targeting SNS or Lambda, because matching events can trigger notifications or response actions.
- If the question says AWSCompromisedKeyQuarantineV2 is attached, think exposed credentials, because AWS applies it and its Support case says what to do; don't remove it.
- If the question says move a compromised instance to an isolation VPC, think an AMI and a new instance in that VPC, or an isolation security group in place, because an instance can't change VPCs.
- If the question says respond to findings with no manual step, think an EventBridge rule that starts a workflow, because findings arrive there as events.
- If the question says isolate a member of an Auto Scaling group, think detach first, because the group can terminate an instance that fails its checks.

### Remember

- Memory before shutdown.
- Snapshot close to the incident.
- Analyze in a dedicated forensic account.
- Revocation affects every session of the role issued before the cutoff, including legitimate sessions.

> **Trap:** Terminating the instance removes the memory and may destroy evidence. Isolate first.
