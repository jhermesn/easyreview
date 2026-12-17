---
title: "PLACEHOLDER ec2/more-essentials-2"
level: foundational
order: 190
facts:
  - id: savings-plans
    text: Savings Plans give lower prices in exchange for a commitment to a consistent amount of usage, in USD per hour, for 1 or 3 years.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html#instance-purchasing-options
  - id: savings-72
    text: Savings Plans can save up to 72% on compute; Compute Savings Plans apply regardless of instance family, size, OS, tenancy or Region, and also to AWS Fargate and AWS Lambda.
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html#what-is-savings-plans
  - id: dedicated-host
    text: A Dedicated Host is a physical server fully dedicated to your instances, which lets you bring per-socket, per-core or per-VM software licenses.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html#instance-purchasing-options
  - id: spot-90
    text: Spot Instances are available at up to a 90% discount compared with On-Demand prices.
    source: https://aws.amazon.com/ec2/spot/
  - id: sp-rates
    text: "EC2 Instance Savings Plans save up to 72% for one family in one Region while allowing changes of size, operating system and tenancy; Compute Savings Plans save up to 66% across families and Regions and also cover Fargate and Lambda."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html
  - id: sp-types
    text: "There are four Savings Plans types: Compute, EC2 Instance, Database and SageMaker AI Savings Plans."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html
  - id: sql-license-included
    text: "EC2 instances can run Microsoft SQL Server with the license included from AWS, launched from license-included Windows AMIs, or with licenses you bring yourself."
    source: https://docs.aws.amazon.com/sql-server-ec2/latest/userguide/sql-server-on-ec2-licensing.html#sql-server-on-ec2-licensing
  - id: dedicated-instance
    text: Dedicated Instances run on single-tenant hardware; they don't give the host-level visibility, placement control or per-core licensing of Dedicated Hosts.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html#dedicated-hosts-overview
  - id: spot-price-trends
    text: EC2 Spot prices adjust gradually with long-term trends in spare capacity supply and demand.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances-history.html
  - id: capacity-request-failure
    text: An EC2 Capacity Reservation request can fail if sufficient capacity is unavailable.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-reservations-create.html
cards:
  - id: ec2-036
    q: A company runs a steady workload on EC2 for the next three years but may change instance families. Which purchasing option saves the most while staying flexible?
    a: A Compute Savings Plan, which applies across instance family, size, OS, tenancy and Region, plus Fargate and Lambda.
    facts: [savings-plans, savings-72]
  - id: ec2-040
    q: A company must use its existing per-core SQL Server licenses on EC2. Which purchasing option supports this?
    a: Dedicated Hosts, which give a physical server and support per-socket, per-core and per-VM licenses.
    facts: [dedicated-host]
  - id: ec2-052
    q: Which EC2 purchasing option can give up to a 90% discount compared with On-Demand?
    a: Spot Instances.
    facts: [spot-90]
  - id: ec2-053
    q: Which Savings Plans type gives the largest EC2 discount, and what does it tie you to?
    a: EC2 Instance Savings Plans, up to 72%. They tie you to one instance family in one Region; Compute Savings Plans (up to 66%) are more flexible.
    trap: true
    facts: [sp-rates]
  - id: ec2-054
    q: Which four Savings Plans types does AWS offer?
    a: Compute, EC2 Instance, Database and SageMaker AI Savings Plans.
    facts: [sp-types]
  - id: ec2-087
    q: "A DBA needs SQL Server Standard on a server reachable by RDP, must not buy a license separately, and is unsure about sizing. What fits?"
    a: "An EC2 instance from a Windows Server AMI with SQL Server Standard license included. AWS bills the license with the instance, and the instance type can be changed later."
    facts: [sql-license-included]
  - id: ec2-127
    q: Does an Amazon EC2 Dedicated Instance provide the same physical host visibility and per-core licensing support as a Dedicated Host?
    a: No. Dedicated Instances run on single-tenant hardware, but only Dedicated Hosts give host-level visibility, placement control and per-core software licensing.
    trap: true
    facts: [dedicated-instance, dedicated-host]
  - id: ec2-128
    q: How do EC2 Spot Instance prices change as spare capacity supply and demand change?
    a: They adjust gradually with long-term trends in supply and demand.
    facts: [spot-price-trends]
  - id: ec2-139
    q: Does an immediate EC2 Capacity Reservation request always succeed?
    a: No. The request can fail if EC2 lacks sufficient capacity.
    trap: true
    facts: [capacity-request-failure]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [ec2-127]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
