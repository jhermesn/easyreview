---
title: Rightsizing and schedules across an organization
level: professional
order: 30
facts:
  - id: org-opt-in
    text: "The management account can opt in all accounts of the organization, and member accounts added later are opted in automatically."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/account-opt-in.html
  - id: delegate
    text: "The management account can register one member account as Compute Optimizer delegated administrator, which gets recommendations and sets preferences for the whole organization."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/delegate-administrator-account.html
  - id: preference-levels
    text: "Recommendation preferences can be set for an organization, account or resource; resource settings override account settings, which override organization settings. For an instance in an Auto Scaling group, the group's preference overrides the instance's."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html
  - id: lookbacks
    text: "Lookback periods are 14 days by default, 32 days at no extra cost, which can capture monthly patterns, or 93 days as a paid option."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/rightsizing-preferences.html
  - id: ec2-settings
    text: "EC2 preferences can change CPU threshold, CPU and memory headroom and preferred instance types; memory is considered only with the CloudWatch agent or external memory metrics."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/rightsizing-preferences.html
  - id: automation
    text: "Compute Optimizer automation rules apply recommended actions, such as snapshot and delete of unattached EBS volumes or a volume type upgrade, on a daily, weekly or monthly schedule; organization rules reach member accounts."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/automation-rules.html
  - id: hub
    text: "Cost Optimization Hub gathers rightsizing, idle resource, Savings Plans and Reserved Instance recommendations across accounts and Regions, and estimates savings using your commercial terms."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/cost-optimization-hub.html
  - id: scheduler
    text: "Instance Scheduler on AWS schedules resources including EC2 instances, Auto Scaling groups, RDS databases and Aurora clusters."
    source: https://docs.aws.amazon.com/pdfs/solutions/latest/instance-scheduler-on-aws/instance-scheduler-on-aws.pdf
  - id: scheduler-savings
    text: "Instance Scheduler on AWS uses tags to start and stop instances across accounts and Regions; cutting a week from 168 to 50 hours can save up to 70% on those instances."
    source: https://docs.aws.amazon.com/solutions/latest/instance-scheduler-on-aws/solution-overview.html
  - id: stopped-charges
    text: "EBS volumes and Elastic IP addresses incur charges whatever the state of the EC2 instance, including stopped."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
  - id: order
    text: "AWS advises removing idle EC2 resources and rightsizing before buying Savings Plans."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/optimize-costs-microsoft-workloads/savings-plans.html
cards:
  - id: compute-optimizer-011
    q: "A platform team wants Compute Optimizer results for every account without using the management account daily. What should be set up?"
    a: "Register a member account as delegated administrator for Compute Optimizer."
    facts: [delegate]
  - id: compute-optimizer-012
    q: "An organization opted in all accounts to Compute Optimizer. A new member account joins next month. Must someone opt it in?"
    a: "No. Accounts added later are opted in automatically when the whole organization was chosen."
    facts: [org-opt-in]
  - id: compute-optimizer-013
    q: "A workload peaks at month end. Without paying extra, which Compute Optimizer lookback period can capture that cycle?"
    a: "The 32-day lookback. The 93-day option is paid."
    facts: [lookbacks]
  - id: compute-optimizer-014
    q: "Compute Optimizer suggests smaller instances for a memory-heavy service on EC2 with no memory metrics. Why be careful?"
    a: "Memory use is not considered without the CloudWatch agent or an external metric source.\nAdd memory metrics first."
    trap: true
    facts: [ec2-settings]
  - id: compute-optimizer-015
    q: "Production instances need more margin than others in Compute Optimizer EC2 recommendations. What can be tuned?"
    a: "CPU threshold, CPU and memory headroom.\nUse a higher threshold and more headroom for production."
    facts: [ec2-settings]
  - id: compute-optimizer-016
    q: "A Compute Optimizer preference differs between the organization and one account. Which one applies in that account?"
    a: "The account preference. A resource preference would override both."
    facts: [preference-levels]
  - id: compute-optimizer-017
    q: "Unattached EBS volumes keep appearing across member accounts. How can the cleanup run on a recurring basis from a central place?"
    a: "A Compute Optimizer organization automation rule, which can snapshot and delete them on a schedule."
    facts: [automation]
  - id: compute-optimizer-018
    q: "Development instances and databases are needed only in office hours, across several accounts. What stops them on a timetable by tag?"
    a: "Instance Scheduler on AWS.\nCompute Optimizer recommends sizes; it is not the timetable tool."
    trap: true
    facts: [scheduler, scheduler-savings]
  - id: compute-optimizer-019
    q: "A company plans to buy Savings Plans for EC2 fleets that include idle and oversized instances. What comes first?"
    a: "Remove the idle instances and rightsize, then commit to what remains."
    facts: [order]
---
Rightsizing for one account does not scale by hand. Compute Optimizer can cover a whole organization, and Instance Scheduler turns resources off when nobody needs them. Size answers how big; schedule answers how long.

### How it works

1. Opt in the organization and name a delegated administrator.
2. Set preferences and add memory metrics where needed.
3. Review findings in Compute Optimizer or Cost Optimization Hub.
4. Apply changes, by hand or with automation rules.
5. Schedule non-production resources by tag.

| Goal | Tool |
|---|---|
| Better size or idle resources | Compute Optimizer |
| One ranked list with your discounts | Cost Optimization Hub |
| Recurring cleanup of volumes | Compute Optimizer automation rules |
| Stop outside working hours | Instance Scheduler on AWS |

A stopped instance is not free of all charges. Attached EBS volumes and Elastic IP addresses still cost money.

### Exam cues

- If the question says one central account for recommendations, think delegated administrator, because it gets the recommendations of the whole organization.
- If the question says monthly peaks, think a 32-day or paid 93-day lookback, because the default 14 days can miss them.
- If the question says memory-bound instances look oversized, think missing memory metrics, because memory counts only with the CloudWatch agent or external metrics.
- If the question says turn off on a schedule across accounts, think Instance Scheduler on AWS, because it starts and stops tagged instances in several accounts and Regions.
- If the question says buy commitments now, think idle resources and sizes first, because a commitment should cover only what remains after the cleanup.

### Remember

- Lookback: 14, 32 or 93 days.
- Preference priority: resource, then account, then organization.
- Office-hours schedule: 50 of 168 hours, up to 70% savings.

> **Trap:** An Elastic IP address is charged whether or not anything uses it, so stopping an instance does not stop that cost.
