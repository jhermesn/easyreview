---
title: VMware migration and network conversion
level: professional
order: 30
facts:
  - id: flow
    text: An end-to-end AWS Transform migration job runs discovery, the migration plan, target account connection, landing zone, network migration and server migration, and steps can be added or removed.
    source: https://docs.aws.amazon.com/transform/latest/userguide/vmware-jobs.html
  - id: rehost
    text: AWS Transform rehosts servers to Amazon EC2 wave by wave with testing and cutover, using AWS Transform MGN for data replication.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-migrate-servers.html
  - id: containers
    text: A wave can instead be assigned the containerize strategy, which containerizes source code and deploys to Amazon ECS or Amazon EKS.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-review-groupings-and-waves.html
  - id: inputs
    text: Network migration can build from migration plan data or from files such as a VMware NSX export, Cisco ACI, Palo Alto or FortiGate configuration, or RVTools; RVTools alone produces no security groups.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-migrate-network-new-vpcs.html
  - id: output
    text: It produces VPCs, subnets, security groups, NAT gateways, transit gateways and routes that you review before AWS Transform deploys them or gives you CloudFormation, CDK, Terraform or Landing Zone Accelerator code.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-migrate-network-new-vpcs.html
  - id: topology
    text: Isolated VPCs have no built-in path between them; hub and spoke connects spoke VPCs through a transit gateway and routes traffic through an inspection VPC, which inspects nothing until you deploy a firewall there.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-migrate-network-new-vpcs.html
  - id: ranges
    text: You can keep the source IP ranges, which suits lift-and-shift of applications with hard-coded addresses, or change the CIDR ranges; AWS Transform also flags overlaps with existing VPCs in the organization.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-migrate-network-new-vpcs.html
  - id: review
    text: Security groups are generated on a best-effort basis and must be reviewed; the DHCP mapping option widens cross-VPC outbound rules to the whole destination subnet.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-migrate-network-new-vpcs.html
  - id: flagged
    text: AWS Transform flags hypervisor and appliance servers in the inventory for you to review.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-discover-source-data.html
  - id: evs
    text: Amazon Elastic VMware Service runs VMware Cloud Foundation on bare-metal EC2 in your VPC, without replatforming or refactoring, and you bring your own VCF subscription.
    source: https://docs.aws.amazon.com/evs/latest/userguide/what-is-evs.html
  - id: relocate
    text: Relocate moves servers to a cloud version of the same platform without new hardware, rewrites or changed operations, and is the quickest way to migrate.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html#relocate
cards:
  - id: transform-013
    q: In an end-to-end AWS Transform migration of VMware servers, which comes first, building the AWS network or rehosting the servers?
    a: "**The network**, after the landing zone.\nThe job runs discovery, plan, accounts, landing zone, network, then servers."
    facts: [flow]
  - id: transform-014
    q: Which AWS service replicates the server data when AWS Transform rehosts VMware virtual machines to Amazon EC2?
    a: "**AWS Transform MGN**.\nAWS Transform orchestrates waves, tests and cutover on top of it."
    facts: [rehost]
  - id: transform-015
    q: A team gives AWS Transform only an RVTools file for network migration and expects security groups. What happens?
    a: "**No security groups** are generated.\nAdd a supported firewall or Cisco ACI configuration file."
    trap: true
    facts: [inputs]
  - id: transform-016
    q: A company wants AWS Transform to generate its network but apply it through its own Terraform pipeline. Is that possible?
    a: "Yes. Choose **self-deployment** and request Terraform code."
    facts: [output]
  - id: transform-017
    q: A company picks hub and spoke in AWS Transform and expects traffic between VPCs to be inspected at once. What is still missing?
    a: "A **firewall** in the inspection VPC.\nTraffic passes through that VPC uninspected until you deploy one and route to it."
    trap: true
    facts: [topology]
  - id: transform-018
    q: Legacy applications moved with AWS Transform have IP addresses hard-coded in their settings. Which network range option fits?
    a: "**Keep the existing IP ranges**.\nIt suits lift-and-shift with hard-coded addresses. Watch for CIDR overlaps."
    facts: [ranges]
  - id: transform-019
    q: Can security groups that AWS Transform converts from on-premises firewall rules be deployed without review?
    a: "No. They are **best effort**, and some mapping choices widen rules.\nReview and tighten them."
    trap: true
    facts: [review]
  - id: transform-020
    q: A company must leave its data center quickly and keep its VMware tools and operating procedures. Should it convert the virtual machines to Amazon EC2?
    a: "No. **Relocate** to **Amazon Elastic VMware Service**.\nVMware Cloud Foundation runs on AWS with no replatforming."
    facts: [evs, relocate]
  - id: transform-021
    q: A company wants to stop paying for VMware subscriptions when it moves to AWS. Relocate to Amazon EVS or rehost to Amazon EC2 with AWS Transform?
    a: "**Rehost to Amazon EC2**.\nAmazon EVS still needs your VCF subscription."
    trap: true
    facts: [evs, rehost]
---
For a VMware estate, AWS Transform joins planning, network translation and server rehosting in one job. The mental model is that the network must exist before servers can land in it, and everything generated is a draft to review.

### How it works

1. Load discovery data and build the migration plan.
2. Connect target accounts and build the landing zone.
3. Convert the network, choose a topology, review and deploy.
4. Migrate servers wave by wave with test and cutover.

| Target | Fits when | Does not fit when |
|---|---|---|
| Rehost to EC2 | VMware should be left behind | Teams must keep VMware operations |
| Containers | Source code is available and should be containerized | Servers move as they are |
| Amazon EVS | Fast exit keeping VCF tools | VMware subscription cost must end |

| Topology | Traffic between VPCs |
|---|---|
| Isolated VPCs | None until you add it |
| Hub and spoke | Transit Gateway through an inspection VPC |

### Exam cues

- If the question says translate NSX or firewall rules into VPCs and security groups, think AWS Transform network migration.
- If the question says hard-coded IP addresses, think keep the existing ranges.
- If the question says keep VMware tools and skills, think relocate to Amazon EVS.
- If the question says end VMware licensing, eliminate EVS and think rehost or containerize.

### Remember

- RVTools alone gives network structure but no security groups.
- Hub and spoke needs a firewall before anything is inspected.
- Server replication uses AWS Transform MGN.
- Review flagged hypervisor and appliance servers; they need their own decision.

> **Trap:** Generated security rules are not a finished security design. Review them before and after the move.
