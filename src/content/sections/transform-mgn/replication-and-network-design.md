---
title: Replication, staging area and network
level: professional
order: 10
facts:
  - id: agent
    text: The AWS Replication Agent on each source server reads the volumes once, then captures writes and replicates block-level changes to replication servers, lightweight EC2 instances that MGN launches and terminates in a staging area subnet.
    source: https://docs.aws.amazon.com/mgn/latest/ug/what-is-mgn.html
  - id: ports
    text: Source servers reach the MGN API over TCP 443 and send replicated data to the staging area subnet over TCP 1500; replication servers need TCP 443 to MGN and access to Amazon S3.
    source: https://docs.aws.amazon.com/mgn/latest/ug/preparing-environments.html#Network-Requirements
  - id: routing
    text: Data goes over the public internet by default; a private IP option routes it over an existing VPN, Direct Connect or VPC peering connection without creating one, and bandwidth can be throttled per server in Mbps.
    source: https://docs.aws.amazon.com/mgn/latest/ug/replication-server-settings.html#data-routing
  - id: endpoint
    text: An interface VPC endpoint, powered by AWS PrivateLink, gives a private connection from a VPC to MGN without an internet gateway, NAT device or VPN connection.
    source: https://docs.aws.amazon.com/mgn/latest/ug/General-Questions-FAQ.html#mgn-and-vpc
  - id: backlog
    text: The agent holds no disk cache, so a backlog can build when the volume of changes on the source is greater than the available bandwidth.
    source: https://docs.aws.amazon.com/mgn/latest/ug/Agent-Related-FAQ.html#Does-Agent-Cache-Data
  - id: template
    text: "The replication template sets the staging area subnet, replication server type (t3.small by default), target storage type, security groups and whether a write-intensive source gets a dedicated replication server."
    source: https://docs.aws.amazon.com/mgn/latest/ug/replication-server-settings.html
  - id: template-scope
    text: "Changes to the replication template apply to servers added afterwards, not to servers already in the MGN console."
    source: https://docs.aws.amazon.com/mgn/latest/ug/replication-settings-template.html
  - id: ebs
    text: With Amazon EBS as target storage, you choose the staging volume type and the default or a customer managed encryption key; reversing the encryption option after replication starts makes replication start again from the beginning.
    source: https://docs.aws.amazon.com/mgn/latest/ug/ebs-storage.html#ebs-encryption
  - id: agentless
    text: "Agentless snapshot replication from vCenter, which uses the MGN vCenter Client, is not available for new deployments and ends on December 15, 2027. AWS recommends agent-based replication for all migrations."
    source: https://docs.aws.amazon.com/mgn/latest/ug/mgn-agentless-replication-end-of-support.html
  - id: global
    text: The MGN global view uses AWS Organizations so a management account or delegated administrator can see and act on source servers, applications and waves in member accounts.
    source: https://docs.aws.amazon.com/mgn/latest/ug/global-view.html
  - id: inventory
    text: Source servers, applications and waves can be imported from and exported to a CSV file, which can also carry launch template attributes.
    source: https://docs.aws.amazon.com/mgn/latest/ug/import-export.html
  - id: init
    text: MGN must be initialized in each AWS Region where you plan to use it.
    source: https://docs.aws.amazon.com/mgn/latest/ug/quick-start-guide-gs.html
  - id: price
    text: Each server gets 90 days (2,160 hours) of replication with no MGN service charge, but you pay for the AWS resources used for replication, tests and cutover.
    source: https://aws.amazon.com/application-migration-service/pricing/
  - id: vm-import
    text: "VM Import/Export turns a VM image that you exported and uploaded to Amazon S3 into an AMI; it is a copy of one moment, not ongoing replication."
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/image-import.html
cards:
  - id: transform-mgn-001
    q: A firewall sits between on-premises servers running the AWS Transform MGN replication agent and AWS. Which outbound TCP ports must the source servers be allowed to use?
    a: "**TCP 443** to the MGN API and **TCP 1500** to the replication servers in the staging area subnet."
    facts: [ports]
  - id: transform-mgn-002
    q: A company has a Direct Connect link and requires AWS Transform MGN replication data to stay off the public internet. Is the link alone enough?
    a: "No. Also choose **Use private IP** in the replication settings.\nBy default data goes to the public IP of the replication servers. The option does not create the connection."
    trap: true
    facts: [routing]
  - id: transform-mgn-003
    q: AWS Transform MGN replication is using too much of a company's network link during business hours. Which setting limits it?
    a: "**Bandwidth throttling**, set per server in Mbps in the data routing and throttling settings."
    facts: [routing]
  - id: transform-mgn-004
    q: An AWS Transform MGN source server writes data faster than its network link to AWS can carry. What happens to replication?
    a: "A **backlog** builds.\nThe agent keeps no disk cache, and changes exceed the available bandwidth. Plan bandwidth above the change rate."
    facts: [backlog]
  - id: transform-mgn-005
    q: One very write-intensive server slows the replication of other servers that share an AWS Transform MGN replication server. What should be changed?
    a: "Give that server a **dedicated replication server**, and consider a larger instance type.\nThis can raise EC2 cost."
    facts: [template]
  - id: transform-mgn-006
    q: An administrator changes the subnet in the AWS Transform MGN replication template. Do servers already in the console pick up the change?
    a: "No. Template settings apply to newly added servers.\nEdit the replication settings of the existing servers themselves."
    trap: true
    facts: [template-scope]
  - id: transform-mgn-007
    q: A company starting a new migration with AWS Transform MGN is not allowed to install software on its VMware VMs and plans to use agentless replication. Is that possible?
    a: "No. Agentless replication is **not available for new deployments** and ends on December 15, 2027.\nUse the AWS Replication Agent."
    trap: true
    facts: [agentless]
  - id: transform-mgn-008
    q: A migration team runs AWS Transform MGN in many member accounts and wants to manage their waves from one place. Which feature fits?
    a: "The **global view**, used from the management account or a delegated administrator through AWS Organizations."
    facts: [global]
  - id: transform-mgn-009
    q: A company keeps its server, application and wave inventory in a spreadsheet. How can it load this into AWS Transform MGN in bulk?
    a: "**Import a CSV file**.\nThe same feature exports servers, applications and waves, and the file can set launch template attributes."
    facts: [inventory]
  - id: transform-mgn-010
    q: A server replicates with AWS Transform MGN for 60 days. Is the migration free of AWS charges?
    a: "No. The **MGN service** is free for 90 days per server, but staging resources and launched instances are billed."
    trap: true
    facts: [price]
  - id: transform-mgn-021
    q: "A running server must move to EC2 with minimal downtime, and it keeps changing during the migration. Does VM Import/Export fit?"
    a: "No. VM Import/Export converts an exported image into an AMI, so later changes are not in it.\nUse **AWS Transform MGN**, whose agent keeps replicating changed blocks."
    trap: true
    facts: [vm-import, agent]
---
AWS Transform MGN (formerly AWS Application Migration Service) keeps a block-level copy of each source server in your target account. The mental model is a low-cost staging copy that stays current until you launch real instances from it.

### How it works

1. Choose the target account and Region, initialize MGN there and configure the replication template.
2. Install the AWS Replication Agent on each source server.
3. MGN launches replication servers in the staging area subnet.
4. The agent does the initial sync, then keeps sending changed blocks.

| Path | Port | Used for |
|---|---|---|
| Source server to MGN API | TCP 443 | Registration and status |
| Source server to staging area | TCP 1500 | Replicated data |
| Staging area to MGN and S3 | TCP 443 to MGN | Status and replication software |

Private replication has two parts. Data uses a VPN, Direct Connect or VPC peering with the private IP option. A VPC can reach the MGN service through an interface endpoint.

Waves group applications and servers over time. A CSV file loads the inventory in bulk, and the global view spans accounts.

### Exam cues

- If the question says rehost many servers with little downtime, think MGN with the agent, because it replicates changes continuously.
- If the question says turn an exported VM image into an AMI, think VM Import/Export, because it imports the image from S3 without continuous replication.
- If the question says replication must not cross the internet, think VPN or Direct Connect plus the private IP option, because public IP is the default.
- If the question says replication hurts other traffic, think per-server throttling.
- If the question says one busy server slows the others, think a dedicated replication server.
- If the question says no agent on a new migration, eliminate MGN agentless replication, because new deployments cannot use it.

### Remember

- TCP 443 for the service, TCP 1500 for data.
- Default replication server type: t3.small.
- Agentless replication ends on December 15, 2027.
- 90 days (2,160 hours) without MGN charge per server; AWS resources are billed.

> **Trap:** The private IP option does not build a network. The VPN, Direct Connect or peering connection must exist first.

> **Trap:** A change to the replication template does not reach servers already added to MGN.
