---
title: DR runbooks that run from the recovery Region
level: professional
order: 70
facts:
  - id: regional-roles
    text: "AWS multi-Region guidance advises isolating IAM roles by Region and putting the permissions in place before a standby Region goes live."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-multi-region-fundamentals/fundamental-4.html
  - id: kms-replicas
    text: "KMS never creates multi-Region key replicas by itself, and each replica is managed independently."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html
  - id: ami-copy
    text: "An AMI is copied from its source Region to each target Region where it is needed."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/CopyingAMIs.html
  - id: outside-view
    text: "Health checks and canaries should run from the standby Region, with alarms in both Regions, because monitoring in an impaired primary may be impaired too."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-multi-region-fundamentals/fundamental-4.html
  - id: approve-step
    text: "The aws:approve action pauses an automation until designated principals approve or reject, with a default timeout of 7 days, and it does not support multi-account and multi-Region automations."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html
  - id: api-and-wait
    text: "Runbooks call AWS API operations with aws:executeAwsApi, wait for a resource state with aws:waitForAwsResourceProperty and choose a path with aws:branch."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-actions.html
  - id: on-failure
    text: "A step's onFailure property can stop the automation, continue or go to another step, and stopping is the default."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-actions.html
  - id: multi-account-roles
    text: "Multi-account and multi-Region automation needs an administration role in the central account and an execution role in every target account, and rate controls limit concurrency."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-multiple-accounts-regions.html
  - id: aurora-choice
    text: "Aurora Global Database switchover is for healthy, planned operations with no data loss; failover is for unplanned outages and can lose data."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html
  - id: write-fencing
    text: "Aurora's attempt to stop writes in the old primary during a managed failover is best effort, so applications should be stopped from writing first to avoid split brain."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html
  - id: rds-promote
    text: "A promoted RDS read replica reboots and becomes a standalone instance, which can take several minutes or longer."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Promote.html
  - id: isolation-test
    text: "The FIS Cross-Region Connectivity scenario blocks application traffic going out from the experiment Region to a destination Region, to show that the application works when the destination is unreachable. Stateless inbound traffic and traffic from AWS managed services may not be blocked."
    source: https://docs.aws.amazon.com/fis/latest/userguide/cross-region-scenario.html
cards:
  - id: disaster-recovery-041
    q: "A Systems Manager Automation runbook for Regional failover pauses at an aws:approve step, and no approver answers. What happens with the default settings?"
    a: "The automation keeps waiting, for up to 7 days.\nSet a timeout on the step that matches the recovery time the workload needs."
    trap: true
    facts: [approve-step]
  - id: disaster-recovery-042
    q: "A DR runbook must start a database promotion and continue only when the resource is ready. Which Systems Manager Automation actions do this?"
    a: "`aws:executeAwsApi` to start it, then `aws:waitForAwsResourceProperty`.\nUse `aws:branch` or `onFailure` for the other paths."
    facts: [api-and-wait, on-failure]
  - id: disaster-recovery-043
    q: "A DR runbook in Systems Manager Automation must fail over resources in several accounts from one place. Which roles are needed?"
    a: "An administration role centrally and an execution role in each target account.\nRate controls limit how many run at once."
    facts: [multi-account-roles]
  - id: disaster-recovery-044
    q: "A DR runbook uses Aurora managed failover. Why should it first stop the application from writing to the old primary?"
    a: "Write fencing is best effort.\nWrites accepted in the old Region cause split brain."
    trap: true
    facts: [write-fencing]
  - id: disaster-recovery-045
    q: "A quarterly DR exercise moves a healthy Aurora global database to another Region. Should the runbook use failover or switchover?"
    a: "Switchover.\nIt is meant for healthy, planned moves and loses no data. Failover is for outages."
    facts: [aurora-choice]
  - id: disaster-recovery-046
    q: "A runbook promotes a cross-Region RDS read replica during a DR test. Can it rely on the instance immediately, still as a replica?"
    a: "No. It reboots and becomes standalone, which takes minutes or longer.\nThe runbook must wait for it."
    trap: true
    facts: [rds-promote]
  - id: disaster-recovery-047
    q: "A team wants to find hidden dependencies of its recovery Region on the primary before a real outage. Which AWS FIS test helps?"
    a: "The Cross-Region Connectivity scenario, run in the recovery Region.\nIt blocks outbound traffic to the primary, though some inbound and AWS managed service traffic may still pass."
    facts: [isolation-test]
  - id: disaster-recovery-048
    q: "A DR runbook launches instances in the recovery Region from a custom AMI encrypted under a multi-Region KMS key. What must be prepared beforehand?"
    a: "The AMI copied to that Region and a key replica there.\nKMS does not replicate the key on its own."
    facts: [ami-copy, kms-replicas]
---
A recovery runbook is only useful if it runs when the primary Region does not. That means it starts in the recovery Region, with everything it reads already there, and it encodes the order of the recovery.

### How it works

1. Prepare the recovery Region: roles, images, keys, alarms and the runbook itself.
2. Watch the workload from outside the primary Region and confirm the outage.
3. Get the decision, then stop writes to the old primary.
4. Promote or fail over the data, and wait for it to be ready.
5. Scale and start the application, test it, then move traffic.
6. Plan failback as a separate, tested procedure.

| Automation action | Use in a recovery runbook |
|---|---|
| `aws:approve` | Business decision before a destructive step |
| `aws:executeAwsApi` | Start a promotion or a scaling change |
| `aws:waitForAwsResourceProperty` | Hold until the resource is ready |
| `aws:branch` | Different path for planned and unplanned events |

### Exam cues

- If the question says the runbook must work during a Regional outage, think copy its dependencies into the recovery Region, because the primary may not answer.
- If the question says a person must approve, think `aws:approve`, because it pauses the automation until someone decides. It does not work in multi-account or multi-Region automations.
- If the question says planned rotation of an Aurora global database, think switchover, because it loses no data.
- If the question says prove independence from the primary, think an FIS cross-Region experiment, because a clean drill hides dependencies.

### Remember

- Replicate keys and copy images before the event.
- `aws:approve` waits 7 days by default.
- `onFailure` aborts by default.
- Promotion of an RDS replica takes minutes or longer.

> **Trap:** A managed failover does not guarantee that the old primary stopped accepting writes.
