---
title: Cloud economics
level: foundational
order: 30
facts:
  - id: fixed-to-variable
    text: In the cloud, a fixed upfront investment in data centers and servers becomes a variable expense paid only for the resources consumed.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html#six-advantages-of-cloud-computing
  - id: no-upfront
    text: With cloud computing you don't make large upfront investments in hardware or spend time managing that hardware.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/what-is-cloud-computing.html#what-is-cloud-computing
  - id: scale-prices
    text: Aggregated usage from many customers gives AWS higher economies of scale, which translate into lower pay-as-you-go prices.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html#six-advantages-of-cloud-computing
  - id: consumption-model
    text: Adopting a consumption model means paying only for resources consumed; stopping development and test environments outside an 8-hour workday can save about 75% (40 hours instead of 168 per week).
    source: https://docs.aws.amazon.com/wellarchitected/latest/maori-data-lens/cost-optimisation.html
  - id: heavy-lifting
    text: "Cloud computing removes the heavy lifting of racking, stacking and powering servers, so teams can focus on their customers."
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html#six-advantages-of-cloud-computing
  - id: managed-services
    text: Using managed services and automation reduces operational complexity, so teams spend less effort maintaining infrastructure.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-design-principles.html
  - id: attribution
    text: "Designing for cost visibility with granular allocation lets teams track resource costs and attribute them to workload components."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-design-principles.html
  - id: rightsizing
    text: Right-sizing selects the resource type, size and number that meet technical requirements at the lowest cost, and can repeat as usage, prices or resource types change.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/cost06.html
  - id: rightsizing-automatic
    text: Resource type, size and number can be selected automatically based on metrics, as well as from data and cost modeling.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/cost06-bp03.html
  - id: automation-recovery
    text: Automation can track failures and run recovery processes when a monitored threshold is breached, and more advanced automation can remediate failures before they occur.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-design-principles.html#rel-design-principles
  - id: on-prem-saturation
    text: A common cause of failure in on-premises workloads is resource saturation, when demand exceeds the capacity that was bought.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-design-principles.html#rel-design-principles
  - id: byol-li
    text: Amazon RDS for Oracle offers License Included, where AWS holds the Oracle license, and Bring Your Own License (BYOL), where you use existing Oracle Database licenses.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Oracle.Concepts.Licensing.html#Oracle.Concepts.Licensing
  - id: li-no-purchase
    text: In the License Included model you don't buy database licenses separately; RDS for Oracle supports it only for Standard Edition 2.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Oracle.Concepts.Licensing.html#Oracle.Concepts.Licensing.LicenseIncluded
  - id: dedicated-host-byol
    text: EC2 Dedicated Hosts support BYOL for licenses bound to VMs, sockets or physical cores, such as Windows Server and SQL Server, subject to the license terms.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html#dedicated-hosts-overview
  - id: migration-evaluator
    text: Migration Evaluator builds a data-driven business case for moving to AWS, finds over-provisioned on-premises instances and compares BYOL with License Included options.
    source: https://aws.amazon.com/migration-evaluator/
  - id: cost-drivers
    text: The three fundamental drivers of AWS cost are compute, storage and outbound data transfer.
    source: https://docs.aws.amazon.com/whitepapers/latest/how-aws-pricing-works/key-principles.html
  - id: free-iam
    text: AWS Identity and Access Management (IAM), IAM Identity Center and AWS STS are offered at no additional charge.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
  - id: free-auto-scaling
    text: Amazon EC2 Auto Scaling has no additional fee; you pay for the EC2 instances, CloudWatch and other resources it uses.
    source: https://aws.amazon.com/ec2/autoscaling/pricing/
  - id: operational-expense
    text: "AWS describes cloud computing consumption as an operational expense, while buying physical hardware is a capital expense."
    source: https://docs.aws.amazon.com/pdfs/prescriptive-guidance/latest/optimize-costs-microsoft-workloads/optimize-costs-microsoft-workloads.pdf
  - id: tco
    text: "A total cost of ownership (TCO) comparison sets the cost of the current infrastructure against the cost of the AWS services that would run the same workloads."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/directional-business-case.html
  - id: resilience-value
    text: "The AWS Cloud Value Framework counts operational resilience as a benefit: higher availability and less unplanned downtime. The other pillars are cost savings, staff productivity, business agility and sustainability."
    source: https://aws.amazon.com/blogs/mt/create-a-data-driven-migration-business-case-using-aws-cloud-value-framework/
cards:
  - id: cloud-value-014
    q: How does moving to the AWS Cloud change the way a company pays for servers?
    a: A fixed upfront investment becomes a variable expense. It pays only for the resources it consumes.
    facts: [fixed-to-variable, no-upfront]
  - id: cloud-value-015
    q: A company stops its development and test environments outside an 8-hour workday, 5 days a week. About how much of their running cost does it save on AWS?
    a: About 75%. They run 40 hours instead of 168 hours a week, and AWS charges only for what runs.
    facts: [consumption-model]
  - id: cloud-value-016
    q: Which on-premises costs does a company stop paying when it moves servers to AWS?
    a: The data center work of racking, stacking and powering servers. Managed services also cut the effort of maintaining infrastructure.
    facts: [heavy-lifting, managed-services]
  - id: cloud-value-017
    q: What does right-sizing mean in AWS cost optimization?
    a: Choosing the resource type, size and number that meet the requirements at the lowest cost, and repeating it as usage or prices change.
    facts: [rightsizing]
  - id: cloud-value-018
    q: A company owns Oracle Database Enterprise Edition licenses and wants to run the database on Amazon RDS. Which licensing model applies?
    a: Bring Your Own License (BYOL). RDS for Oracle offers License Included only for Standard Edition 2.
    facts: [byol-li, li-no-purchase]
  - id: cloud-value-019
    q: A company has Windows Server licenses bound to physical cores and wants to use them on Amazon EC2. Which EC2 option supports this?
    a: EC2 Dedicated Hosts. They support BYOL for per-socket, per-core and per-VM licenses.
    facts: [dedicated-host-byol]
  - id: cloud-value-020
    q: A company wants a data-driven business case comparing its on-premises costs with AWS, including license options. Which AWS offering helps?
    a: Migration Evaluator. It finds over-provisioned on-premises instances and compares BYOL with License Included costs.
    facts: [migration-evaluator]
  - id: cloud-value-021
    q: How does automation reduce costs and risk in the AWS Cloud?
    a: Automated actions replace manual work, for example recovering from failure when a monitored threshold is breached, or resizing resources based on metrics.
    facts: [automation-recovery, rightsizing-automatic]
  - id: cloud-value-022
    q: Does buying the largest servers on premises protect a workload from capacity problems better than the AWS Cloud?
    a: No. Resource saturation is a common on-premises failure, and oversized servers sit idle. On AWS capacity follows demand and is billed as used.
    trap: true
    facts: [on-prem-saturation, fixed-to-variable]
  - id: cloud-value-025
    q: In an AWS cost review, which resource-use categories should a team track separately to explain the main cost drivers?
    a: Compute, storage and outbound data transfer are the three fundamental AWS cost drivers.
    facts: [cost-drivers]
  - id: cloud-value-026
    q: "Which AWS services in this list are free to use: IAM, EC2 Auto Scaling, Amazon EC2 instances, Amazon EBS volumes?"
    a: "IAM and EC2 Auto Scaling.\nAuto Scaling itself is free; you pay for the instances and CloudWatch resources it uses."
    facts: [free-iam, free-auto-scaling]
  - id: cloud-value-029
    q: "How does AWS describe cloud consumption compared with buying physical hardware?"
    a: "Cloud consumption is an operational expense; purchasing physical hardware is a capital expense."
    facts: [operational-expense]
  - id: cloud-value-030
    q: "What does a total cost of ownership (TCO) comparison show before a move to AWS?"
    a: "The cost of running the current infrastructure next to the cost of running the same workloads on AWS."
    facts: [tco]
  - id: cloud-value-031
    q: "Is saving money the only benefit that a business case for AWS should count?"
    a: "No. The AWS Cloud Value Framework also counts staff productivity, operational resilience, business agility and sustainability.\nResilience means better availability and less unplanned downtime."
    trap: true
    facts: [resilience-value]

---
Cloud economics compares what a workload costs in a data center with what it costs on AWS. On premises you buy capacity up front and pay for it whether you use it or not; on AWS you pay for what runs.

### How it works

1. **Fixed vs variable costs.** A data center needs servers, space, power and staff before the first user arrives. On AWS those become variable costs that follow usage.
2. **On-premises costs.** Beyond hardware, a company pays to rack, stack and power servers and to manage operating systems. AWS takes on the data center work, and managed services take on more.
3. **Economies of scale.** AWS spreads its costs over many customers, so its prices fall below what one company can reach alone.
4. **Right-sizing.** Pick the resource type, size and number that meet requirements at the lowest cost, and revisit it as usage changes.
5. **Automation.** Scripts and services start, stop, resize and recover resources without people, which cuts labor and idle time.
6. **Licensing.** Some software comes license included in the price; with Bring Your Own License (BYOL) you reuse licenses you already own.

| Licensing model | Who holds the license | Example |
|---|---|---|
| License Included | AWS, built into the price | RDS for Oracle Standard Edition 2 |
| Bring Your Own License (BYOL) | You, from licenses you already own | RDS for Oracle Enterprise Edition; Windows Server on EC2 Dedicated Hosts |

Migration Evaluator builds a business case for a move, finds over-provisioned on-premises servers and compares BYOL with License Included.

### Exam cues

- If the question says classify pay-as-you-go cloud consumption, think operational expense, because AWS contrasts it with capital spending on physical hardware.
- If the question says no large upfront investment, think variable expense.
- If the question says servers are bigger than the workload needs, think right-sizing.
- If the question says reuse existing licenses, think BYOL; on EC2 for per-core or per-socket licenses, think Dedicated Hosts.
- If the question says build a business case for migration from on-premises data, think Migration Evaluator.

### Remember

- Stopping dev and test outside an 8-hour workday saves about 75% (40 of 168 hours).
- Right-sizing repeats as usage, prices and resource types change.
- RDS for Oracle License Included: Standard Edition 2 only. BYOL: Enterprise Edition and Standard Edition 2.
- Cost drivers: compute, storage, outbound data transfer.
- No extra charge: IAM and EC2 Auto Scaling (you pay for the resources Auto Scaling uses).

> **Trap:** Moving to AWS does not remove every cost of running servers. AWS takes on the data center, but you still choose sizes, stop idle resources and manage what you run on unmanaged services.
