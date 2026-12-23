---
title: Portfolio assessment and business case
level: professional
order: 80
facts:
  - id: data
    text: Portfolio data is collected iteratively across applications, infrastructure, dependencies and licenses; recent data from programmatic tools is trusted more than documents or manually updated databases.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/understanding-initial-assessment-data-requirements.html
  - id: drivers
    text: Business drivers set the technical guiding principles; for example, closing a data center by a date leads to rehosting wherever possible, with optimization later.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/business-drivers-technical-guiding-principles.html
  - id: retire
    text: Retire candidates include applications with no business value, average CPU and memory below 5 percent, or no inbound connection for 90 days.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html#retire
  - id: retain
    text: Retain fits data residency requirements, unresolved dependencies, specialized hardware with no cloud equivalent, or a recent upgrade.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html#retain
  - id: scoring
    text: Applications can be prioritized by scoring weighted data points such as environment, criticality, number of dependencies and migration strategy, favoring low-risk, simple ones first.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/prioritization-and-migration-strategy.html
  - id: tco
    text: A directional business case compares current infrastructure cost with the AWS run cost, using right-sizing, commitments for steady servers, removal of unused servers and license right-sizing.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/directional-business-case.html
  - id: costs
    text: A full business case also counts program setup, migration work, infrastructure used during the migration, the ramp-down of old infrastructure as AWS ramps up, and decommissioning.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/directional-business-case.html
  - id: evaluator
    text: Migration Evaluator is a free managed service for infrastructure cost comparisons; it assesses only x86 Windows and Linux servers and does not model migration costs.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/directional-business-case.html
  - id: calculator
    text: AWS Pricing Calculator is a free web tool that estimates the cost of AWS services you choose, including upfront, monthly and annual cost.
    source: https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html
  - id: map
    text: The AWS Migration Acceleration Program has Assess, Mobilize, and Migrate and Modernize phases, with tools, training, partner expertise and financial investment to offset initial migration costs.
    source: https://aws.amazon.com/migration-acceleration-program/
  - id: accounts
    text: Separate accounts for non-production and production environments keep their resources and data apart by default and allow different security controls.
    source: https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/benefits-of-using-multiple-aws-accounts.html
  - id: readiness
    text: "The AWS Cloud Adoption Readiness Assessment is a 16-question online survey. Its report scores migration readiness across six perspectives: business, people, process, platform, operations and security."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-microsoft-workloads-aws/tools-programs-training.html
  - id: athena-explore
    text: "With data exploration in Amazon Athena turned on, data collected by the Application Discovery Service Discovery Agent is stored in your S3 bucket at regular intervals, and Athena can query it."
    source: https://docs.aws.amazon.com/application-discovery/latest/userguide/explore-data.html
cards:
  - id: cloud-adoption-051
    q: A migration team finds that its manually updated server inventory disagrees with data from a discovery tool. Which should the portfolio assessment trust more?
    a: "The **recent tool data**.\nProgrammatic sources have higher fidelity than manual records."
    facts: [data]
  - id: cloud-adoption-052
    q: A company must close its data center in 10 months and wants to migrate to AWS. What should guide the strategy for most applications?
    a: "**Rehost** where possible, then optimize later.\nThe deadline is the business driver."
    trap: true
    facts: [drivers]
  - id: cloud-adoption-053
    q: During a portfolio assessment, a server application has had no inbound connections for 90 days. Which migration strategy should be considered?
    a: "**Retire**.\nConfirm it has no business value, then decommission instead of migrating."
    facts: [retire]
  - id: cloud-adoption-055
    q: A migration program has hundreds of applications and needs a repeatable way to order them. What does AWS guidance suggest?
    a: "**Score them** on weighted data points such as environment, criticality and dependencies.\nStart with low-risk, simple ones."
    facts: [scoring]
  - id: cloud-adoption-056
    q: A business case compares current data center cost only with the steady AWS bill. Which costs of the migration itself are missing?
    a: "**Program setup, migration work, temporary infrastructure and decommissioning**.\nOld and new costs also overlap while waves move."
    trap: true
    facts: [costs]
  - id: cloud-adoption-057
    q: A company wants Migration Evaluator to also estimate the labor cost of moving its applications. Will it?
    a: "No. It compares **infrastructure** costs and does not model migration costs."
    trap: true
    facts: [evaluator]
  - id: cloud-adoption-058
    q: An architect already knows the target instances and storage and needs a monthly and annual AWS cost estimate. Which tool fits?
    a: "**AWS Pricing Calculator**, a free tool that prices the services you select."
    facts: [calculator]
  - id: cloud-adoption-059
    q: A company planning a large migration needs help funding and structuring it. Which AWS program fits?
    a: "The **Migration Acceleration Program (MAP)**.\nIt gives methodology, expertise and investment across Assess, Mobilize, and Migrate and Modernize."
    facts: [map]
  - id: cloud-adoption-060
    q: A migration target design puts development and production copies of an application in one AWS account. What would you change?
    a: "Use **separate accounts** for production and non-production.\nResources are then apart by default, with different controls."
    facts: [accounts]
  - id: cloud-adoption-071
    q: "Before planning a migration, a company wants to know how ready its people, processes and platform are for the cloud. Which AWS tool fits, and why not Migration Evaluator?"
    a: "The **AWS Cloud Adoption Readiness Assessment**. Its survey scores six perspectives and shows the gaps.\nMigration Evaluator compares infrastructure costs, not organizational readiness."
    facts: [readiness, evaluator]
  - id: cloud-adoption-072
    q: "A team already uses the AWS Application Discovery Service Discovery Agent and wants to analyze the collected server data with SQL. What should it turn on?"
    a: "**Data exploration in Amazon Athena**. The agent data goes to an S3 bucket at regular intervals, and Athena runs predefined or custom queries on it."
    facts: [athena-explore]
---
A portfolio assessment turns an inventory into decisions: what to move, how, in which order and at what cost. The mental model is that good enough data now, refined later, beats waiting for complete data.

### How it works

1. State the business drivers and guiding principles.
2. Collect application, infrastructure, dependency and license data.
3. Choose one of the 7 Rs for each application, removing retire and retain cases from the scope.
4. Build a directional business case, then a detailed one.
5. Score applications to choose pilots and waves, and design the target accounts.

| Tool or program | Use it for | Not for |
|---|---|---|
| Migration Evaluator | Infrastructure cost comparison from inventory | Migration cost modeling |
| AWS Pricing Calculator | Pricing a design you already chose | Discovering servers |
| MAP | Funding and method for a large migration | Calculating a bill |

### Exam cues

- If the question says data center exit date, think rehost first, because the deadline drives the strategy and optimization can come later.
- If the question says unused application, think retire, because an application with no business value should be decommissioned, not moved.
- If the question says cannot move yet, think retain, because an unresolved dependency or special hardware keeps it in the source environment.
- If the question says price a known design, think Pricing Calculator, because it estimates the cost of services you choose.
- If the question says offset migration costs, think MAP, because it offers financial investment for the migration.
- If the question says find organizational gaps before a migration, think the Cloud Adoption Readiness Assessment, because it surveys people and process as well as technology.
- If the question says query Discovery Agent data with SQL, think data exploration in Amazon Athena, because the agent data is stored in your S3 bucket.

### Remember

- Retire signals: CPU and memory below 5 percent, or no inbound connection for 90 days.
- Count migration, temporary and decommissioning costs, not only the run cost.
- Separate production from non-production accounts.

> **Trap:** A lower monthly AWS bill is not the whole business case. The move itself costs money and both environments run for a while.
