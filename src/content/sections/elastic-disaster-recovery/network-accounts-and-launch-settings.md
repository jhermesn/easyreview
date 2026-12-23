---
title: DRS networking, accounts and launch settings
level: professional
order: 30
facts:
  - id: private-ip
    text: "Replication uses the public internet by default; the private IP option routes it over an existing VPN, Direct Connect or peering connection, which it does not create."
    source: https://docs.aws.amazon.com/drs/latest/userguide/data-routing.html
  - id: endpoints
    text: "PrivateLink interface endpoints for DRS and S3 let the agent install and reach the service privately, replication traffic does not use them, and a private staging subnet also needs EC2 interface and S3 gateway endpoints."
    source: https://docs.aws.amazon.com/drs/latest/userguide/installing-agent-blocked.html
  - id: shared-servers
    text: "DRS consolidates source servers with identical replication settings onto shared replication servers, unless a dedicated replication server is selected."
    source: https://docs.aws.amazon.com/drs/latest/userguide/individual-replication-settings.html
  - id: staging-volumes
    text: "For large disks, the staging volume setting can trade cost for speed, from slower Throughput Optimized HDD to faster General Purpose SSD."
    source: https://docs.aws.amazon.com/drs/latest/userguide/volumes-drs.html
  - id: server-quota
    text: "An account can replicate 300 source servers per Region; multiple staging accounts allow more, recovered into them or into one target account."
    source: https://docs.aws.amazon.com/drs/latest/userguide/multi-account.html
  - id: right-sizing
    text: "When instance type right-sizing is active, DRS overwrites the instance type of the EC2 launch template; when inactive, the template's type is used."
    source: https://docs.aws.amazon.com/drs/latest/userguide/launch-general-settings.html
  - id: private-ip-copy
    text: "Copy private IP is off by default, and when on, the launch template subnet's range must include the source address."
    source: https://docs.aws.amazon.com/drs/latest/userguide/launch-general-settings.html
  - id: recovery-plans
    text: "A recovery plan runs ordered steps with optional waits, recovers the servers of a step in parallel, and covers one account and Region."
    source: https://docs.aws.amazon.com/drs/latest/userguide/recovery-plans.html
  - id: post-launch
    text: "Post-launch actions are Systems Manager command actions, which run on the launched instance, or automation actions, which run with the credentials of the IAM identity that started the drill, recovery or failback."
    source: https://docs.aws.amazon.com/drs/latest/userguide/post-launch-action-settings-overview.html
  - id: region-failback
    text: "After a Region-to-Region failover of EC2, failback starts with reversed replication to the original Region, which incurs cross-Region transfer costs."
    source: https://docs.aws.amazon.com/drs/latest/userguide/failback-failover-region-region.html
  - id: cross-zone
    text: "To recover EC2 across Availability Zones, the replication settings and launch template use a subnet in a zone other than the protected instance's."
    source: https://docs.aws.amazon.com/drs/latest/userguide/failback-failover-cross-availability-zone-failback.html
  - id: mgn
    text: "AWS Transform MGN automates the migration of servers to AWS with minimal downtime, using continuous block-level replication."
    source: https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html
cards:
  - id: elastic-disaster-recovery-015
    q: "On-premises servers must replicate to AWS Elastic Disaster Recovery without crossing the public internet, over an existing Direct Connect link. Which setting is needed?"
    a: "Use private IP for data replication.\nThe setting relies on the existing connection. VPC endpoints do not carry the replicated blocks."
    trap: true
    facts: [private-ip, endpoints]
  - id: elastic-disaster-recovery-016
    q: "An AWS DRS agent on a closed network must reach the service and its downloads privately. What is needed?"
    a: "Interface endpoints for DRS and S3, given to the installer.\nA private staging subnet also needs EC2 and S3 gateway endpoints."
    facts: [endpoints]
  - id: elastic-disaster-recovery-017
    q: "A company must protect 800 servers with AWS Elastic Disaster Recovery in one Region and manage recovery centrally. How?"
    a: "Spread replication over several staging accounts and extend the servers into one target account.\nOne account replicates up to 300 per Region."
    facts: [server-quota]
  - id: elastic-disaster-recovery-018
    q: "One busy server lags while sharing an AWS DRS replication server with others. Which replication setting isolates it?"
    a: "A dedicated replication server for that source server.\nBy default, servers with identical settings share one."
    facts: [shared-servers]
  - id: elastic-disaster-recovery-019
    q: "An operator sets an instance type in the EC2 launch template, but AWS DRS launches another one. Why?"
    a: "Instance type right-sizing is active and overwrites it.\nSet right-sizing to inactive to keep the template's type."
    trap: true
    facts: [right-sizing]
  - id: elastic-disaster-recovery-020
    q: "A three-tier application must be recovered with AWS DRS in order: database, application, web. What automates this?"
    a: "A recovery plan with ordered steps and wait times.\nA plan stays within one account and Region."
    facts: [recovery-plans]
  - id: elastic-disaster-recovery-021
    q: "After an AWS DRS recovery, each instance must run configuration tasks automatically. What do you configure?"
    a: "Post-launch actions.\nThey are Systems Manager command actions, run on the launched instance, or automation actions."
    facts: [post-launch]
  - id: elastic-disaster-recovery-022
    q: "A team wants to move servers to AWS permanently, with a short cutover. Is AWS Elastic Disaster Recovery the right service?"
    a: "No. Use AWS Transform MGN.\nMGN is the migration service; DRS is for ongoing recovery readiness."
    trap: true
    facts: [mgn]
---
AWS Elastic Disaster Recovery copies the disks of source servers to AWS block by block, so that they can be launched there after a failure. A recovery works as planned only if three things are decided early: how blocks reach AWS, how many servers an account holds, and what the launched instances look like.

### How it works

1. The agent on each source server talks to the service and sends blocks to replication servers.
2. You choose the data path: public by default, or private IP over your own connection.
3. Replication servers in the staging subnet are shared where settings match.
4. Each source server gets launch settings and an EC2 launch template, which you can edit before a disaster.
5. A recovery plan orders the launches, and post-launch actions finish the setup.
6. After a Region failover, reversed replication protects the new instances and leads to failback.

| Choice | Fits | Does not fit |
|---|---|---|
| Private IP replication | A VPN or Direct Connect already exists | No private connection yet |
| Dedicated replication server | One source writes too much to share | Many quiet servers |
| Right-sizing active | Match the source hardware | You want a chosen instance type |
| Several staging accounts | More than 300 servers | A small fleet |

DRS also protects EC2 across Availability Zones: replication and launch settings point to a subnet in another zone.

### Exam cues

- If the question says private replication, think private IP plus an existing link, because endpoints carry no replicated data.
- If the question says hundreds of servers beyond the quota, think staging accounts, because a target account can manage extended servers.
- If the question says recover tiers in order, think recovery plans, because steps run one after another.
- If the question says permanent move, think AWS Transform MGN, because that is migration.

### Remember

- 300 replicating source servers per account per Region.
- Right-sizing overrides the launch template's instance type.
- Copy private IP is off by default.
- Cross-Region failback costs data transfer.

> **Trap:** An interface endpoint for DRS does not make replication private. Replication traffic goes directly to the replication servers.
