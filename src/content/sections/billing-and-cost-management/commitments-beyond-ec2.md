---
title: Commitments for databases, caches, search and delivery
level: professional
order: 150
facts:
  - id: database-plan
    text: "Database Savings Plans take a one-year, no upfront hourly commitment and save up to 35% on eligible serverless and provisioned usage, regardless of supported engine, instance family, size, deployment option or Region."
    source: https://aws.amazon.com/savingsplans/database-pricing/
  - id: database-scope
    text: "Database Savings Plans cover Aurora, RDS, DynamoDB, ElastiCache (Valkey instances only), DocumentDB, Neptune, Keyspaces, Timestream (InfluxDB instances only), DMS and OpenSearch Service; instance coverage starts at generation 7."
    source: https://aws.amazon.com/savingsplans/faqs/
  - id: no-combine
    text: "Database Savings Plans cannot be combined with RDS Reserved Instances or DynamoDB reserved capacity on the same workload, though each can cover a different workload."
    source: https://aws.amazon.com/savingsplans/database-pricing/
  - id: rds-match
    text: "An RDS reserved DB instance discounts only instances that match it, including the AWS Region, DB engine and DB instance type, for a one- or three-year term."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithReservedDBInstances.html
  - id: reservation-services
    text: "Cost Explorer gives reservation purchase recommendations for EC2, RDS, ElastiCache, OpenSearch Service, Redshift, MemoryDB and DynamoDB."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/ri-recommendations.html
  - id: dynamo-reserved
    text: "DynamoDB reserved capacity applies to provisioned capacity on Standard class tables, not to on-demand mode or the Standard-IA table class."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/reserved-capacity.html
  - id: compute-plan
    text: "Compute Savings Plans cover EC2 usage in any family or Region and also Fargate and Lambda usage."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html
  - id: sagemaker-plan
    text: "SageMaker AI Savings Plans save up to 64% on SageMaker AI instance usage regardless of instance family, size, Region or component."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html
  - id: cloudfront-bundle
    text: "The CloudFront Security Savings Bundle gives up to 30% savings for a one-year monthly spend commitment."
    source: https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/
  - id: capacity
    text: "Database Savings Plans reserve no capacity; Aurora and RDS capacity can be held with On-Demand Capacity Reservations, whose price the plans can discount."
    source: https://aws.amazon.com/savingsplans/faqs/
  - id: payment
    text: "For Savings Plans, All Upfront gives the lowest price, Partial Upfront charges at least half in advance, and No Upfront is charged monthly; Database Savings Plans offer one payment option only."
    source: https://aws.amazon.com/savingsplans/faqs/
  - id: amortized
    text: "In Cost Explorer, amortized costs spread upfront and recurring reservation fees over the period they cover, as an effective rate."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/ce-advanced.html
cards:
  - id: billing-and-cost-management-076
    q: "A company has steady database spend but expects to move from RDS for Oracle to Aurora PostgreSQL within the year. Which commitment keeps its discount through the change?"
    a: "A Database Savings Plan.\nIt follows eligible usage across engines, while a reserved DB instance is tied to one engine."
    trap: true
    facts: [database-plan, rds-match]
  - id: billing-and-cost-management-077
    q: "Stable Aurora instances of an older generation, such as db.r5, run all year. Will a Database Savings Plan discount them?"
    a: "No. Instance coverage starts at generation 7.\nUse reserved DB instances for the older instances, or upgrade them."
    trap: true
    facts: [database-scope, rds-match]
  - id: billing-and-cost-management-078
    q: "A DynamoDB workload already uses reserved capacity. Can a Database Savings Plan add a second discount on the same usage?"
    a: "No. The two do not combine on one workload. The plan can cover a different one."
    facts: [no-combine]
  - id: billing-and-cost-management-079
    q: "An AI team expects to move SageMaker AI work between training and inference, instance families and Regions. Which commitment keeps applying?"
    a: "A SageMaker AI Savings Plan.\nIt applies to SageMaker AI instance usage across family, size, Region and component."
    facts: [sagemaker-plan]
  - id: billing-and-cost-management-080
    q: "A platform runs on EC2 today and plans to move services to Fargate and Lambda. Which single commitment follows all three?"
    a: "A Compute Savings Plan. An EC2 Instance Savings Plan is tied to one instance family in one Region."
    facts: [compute-plan]
  - id: billing-and-cost-management-081
    q: "A team buys a Database Savings Plan and expects it to guarantee Aurora instance capacity during a failover drill. What is missing?"
    a: "An On-Demand Capacity Reservation.\nThe plan only lowers price. It can discount the reservation's charges."
    trap: true
    facts: [capacity]
  - id: billing-and-cost-management-082
    q: "A company buys an All Upfront reservation and wants each month's Cost Explorer view to carry its share of the fee. Which cost metric should it choose?"
    a: "Amortized costs, which spread the fee over the period it covers instead of showing one spike."
    facts: [amortized]
  - id: billing-and-cost-management-083
    q: "A company wants a Savings Plan with the lowest price and can pay in advance. Which payment option fits, and what does it trade?"
    a: "All Upfront.\nIt gives the lowest price, but the whole commitment leaves as cash at purchase."
    facts: [payment]
---
Commitment discounts are not only for EC2. Databases, caches, search, machine learning and content delivery have their own plans or reservations. The more a commitment is tied to one configuration, the less it can follow a change in design.

### How it works

1. Separate steady usage from variable usage. Only steady usage is worth a commitment.
2. Ask what may change during the term: engine, instance family, Region or service.
3. Pick a reservation for a fixed setup, or a Savings Plan when the setup will move.
4. Choose the payment option, then track the cost as amortized.

| Commitment | Follows changes in | Covers |
|---|---|---|
| Compute Savings Plan | Family, size, Region, compute service | EC2, Fargate, Lambda |
| Database Savings Plan | Engine, family, size, Region | Eligible database services |
| SageMaker AI Savings Plan | Family, size, Region, component | SageMaker AI instances |
| Reservations | Little: tied to a configuration | RDS, ElastiCache, MemoryDB, OpenSearch Service, Redshift, DynamoDB capacity |
| CloudFront Security Savings Bundle | Not applicable: monthly spend | CloudFront |

| Situation | Choice |
|---|---|
| Steady and fixed | Reservation or the narrowest plan |
| Steady but changing engine or family | Flexible Savings Plan |
| Unpredictable or a short burst | No commitment |
| Capacity must be guaranteed | Capacity reservation, then discount it |

### Exam cues

- If the question says modernize the engine during the term, think Database Savings Plan, because reserved DB instances are tied to an engine.
- If the question says older database instance generation, think reserved DB instances, because the plan starts at generation 7.
- If the question says DynamoDB on-demand mode with a commitment, think Database Savings Plan, because reserved capacity needs provisioned mode.
- If the question says move between EC2, Fargate and Lambda, think Compute Savings Plan, because it covers all three.
- If the question says spread an upfront fee across months, think amortized costs, because they show the fee as an effective rate over its period.

### Remember

- Database Savings Plans: one year, no upfront, up to 35%.
- ElastiCache is covered for Valkey only.
- SageMaker AI Savings Plans: up to 64%.
- CloudFront Security Savings Bundle: up to 30%, one year.
- Plans and reservations do not stack on the same database workload.

> **Trap:** A long reservation for a database that is about to be modernized can leave you paying for the old engine.
