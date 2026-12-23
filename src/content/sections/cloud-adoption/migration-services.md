---
title: Migration services
level: foundational
order: 30
facts:
  - id: mgn
    text: AWS Application Migration Service, now named AWS Transform MGN, automates migrating physical, virtual and cloud servers to AWS with minimal downtime, typically with cutover windows of minutes.
    source: https://docs.aws.amazon.com/mgn/latest/ug/what-is-mgn.html
  - id: mgn-replication
    text: AWS Transform MGN continuously replicates source servers at the block level and converts them to launch on AWS.
    source: https://docs.aws.amazon.com/mgn/latest/ug/what-is-mgn.html
  - id: mgn-rehost
    text: AWS Application Migration Service is the primary service AWS recommends for lift-and-shift migrations.
    source: https://docs.aws.amazon.com/migrationhub/latest/ug/whatishub.html#whatishub
  - id: ads
    text: AWS Application Discovery Service plans migrations by collecting usage and configuration data about on-premises servers and databases, including network connections between servers.
    source: https://docs.aws.amazon.com/application-discovery/latest/userguide/what-is-appdiscovery.html#what-is-appdiscovery
  - id: ads-closed
    text: AWS Application Discovery Service closed to new customers on November 7, 2025; AWS Transform provides similar capabilities.
    source: https://docs.aws.amazon.com/application-discovery/latest/userguide/application-discovery-service-availability-change.html#application-discovery-service-availability-change
  - id: ads-collectors
    text: "Application Discovery Service Agentless Collector is an OVA appliance deployed in VMware vCenter that reports VM performance and utilization without per-VM agents, but cannot see processes or network connections; the Discovery Agent, installed on each server, collects those too."
    source: https://docs.aws.amazon.com/application-discovery/latest/userguide/what-is-appdiscovery.html#what-is-appdiscovery
  - id: vm-export
    text: "VM Import/Export can export most EC2 instances as VMs for Citrix Xen, Microsoft Hyper-V or VMware vSphere, storing the image in S3; instances with Windows, SQL Server or AWS Marketplace software cannot be exported."
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport-limits.html#vmexport-limits
  - id: datasync
    text: AWS DataSync moves file and object data into AWS storage services, out of them and between them.
    source: https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html
  - id: discovery-agent-ec2
    text: The Application Discovery Agent can run on Amazon EC2 instances and supported on-premises servers.
    source: https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-agent.html
  - id: vm-export-formats
    text: VM Import/Export supports VHD, VMDK and raw image export formats.
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/limits-image-export.html
  - id: migration-retire
    text: "AWS Migration Hub and AWS Application Discovery Service retire on March 31, 2027; AWS says to move to AWS Transform."
    source: https://docs.aws.amazon.com/migrationhub/latest/ug/whatishub.html#whatishub
cards:
  - id: cloud-adoption-023
    q: Which AWS service does AWS recommend first for a lift-and-shift migration of servers?
    a: AWS Application Migration Service (AWS Transform MGN).
    facts: [mgn-rehost]
  - id: cloud-adoption-019
    q: Which AWS service rehosts physical, virtual and cloud servers on AWS with continuous block-level replication and short cutovers?
    a: AWS Application Migration Service, now named AWS Transform MGN.
    facts: [mgn, mgn-replication]
  - id: cloud-adoption-020
    q: Which AWS service collected configuration, usage and network connection data about on-premises servers to plan a migration?
    a: "AWS Application Discovery Service. It closed to new customers on November 7, 2025 and **retires March 31, 2027**; move to AWS Transform."
    facts: [ads, ads-closed, migration-retire]
  - id: cloud-adoption-039
    q: Which AWS service transfers files or objects between storage systems and AWS storage services?
    a: AWS DataSync.
    facts: [datasync]
  - id: cloud-adoption-040
    q: Can the AWS Application Discovery Agent be installed on an EC2 instance as well as an on-premises server?
    a: Yes. The agent supports EC2 instances and supported on-premises servers.
    facts: [discovery-agent-ec2]
  - id: cloud-adoption-041
    q: "A company must move whole on-premises servers to AWS, not just their files. Should it use AWS Transform MGN or AWS DataSync?"
    a: "AWS Transform MGN. It replicates whole servers and launches them on AWS, while DataSync moves file and object data."
    facts: [mgn, datasync]
revised:
  - date: 2026-12-22
    note: "AWS Application Discovery Service retires on March 31, 2027."
    cards: [cloud-adoption-020]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [cloud-adoption-041]
  - date: 2026-12-11
    note: "Flashcards that went beyond this section's depth were rewritten to test a different fact."
    cards: [cloud-adoption-041]
---
AWS migration services help discover on-premises servers and move them to AWS. Some were renamed or closed to new customers, so exam questions may use older names.

### How it works

1. **Discovery:** AWS Application Discovery Service collects server configuration, usage and network connections to plan migrations.
2. **Move servers:** AWS Application Migration Service replicates servers continuously and launches them on AWS with short cutovers.

| Service | Stage | Status (November 2026) |
|---|---|---|
| AWS Application Discovery Service | Discover | Closed to new customers since November 7, 2025; retires March 31, 2027 |
| AWS Application Migration Service | Move servers (rehost) | Now named AWS Transform MGN |

AWS Transform provides similar capabilities to Application Discovery Service.

AWS DataSync transfers file or object data between storage systems. The Discovery Agent supports EC2 and supported on-premises servers. VM Import/Export supports VHD, VMDK and raw image exports.

### Exam cues

- If the question says lift and shift servers with minimal downtime, think AWS Application Migration Service.
- If the question says discover on-premises servers and their dependencies, think AWS Application Discovery Service.
- If the question says transfer files or objects between storage systems, think AWS DataSync, because it moves file and object data into, out of and between AWS storage services.

### Remember

- Application Migration Service cutovers typically take minutes.
- Application Discovery Service stopped accepting new customers on November 7, 2025 and retires on March 31, 2027.

> **Trap:** Application Discovery Service closed to new customers on November 7, 2025. AWS Transform provides similar capabilities.
