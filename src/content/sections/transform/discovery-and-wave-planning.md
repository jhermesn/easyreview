---
title: Discovery and wave planning with AWS Transform
level: professional
order: 20
facts:
  - id: service
    text: AWS Transform is an agentic AI service that runs long-running jobs inside workspaces and asks people to act through human-in-the-loop requests, including approvals of critical actions.
    source: https://docs.aws.amazon.com/transform/latest/userguide/what-is-service.html
  - id: retire
    text: AWS will retire Migration Hub and Application Discovery Service on March 31, 2027, and directs their users to AWS Transform.
    source: https://docs.aws.amazon.com/migrationhub/latest/ug/whatishub.html
  - id: tool
    text: The AWS Transform discovery tool runs on Linux, as a VMware OVA, a Hyper-V VHD or an installer on an existing server, and discovers servers from vCenter, Hyper-V or a CSV import.
    source: https://docs.aws.amazon.com/transform/latest/userguide/discovery-tool.html
  - id: collects
    text: The discovery tool export holds up to 30 days of server inventory, performance utilization, database information and server-to-server communication data.
    source: https://docs.aws.amazon.com/transform/latest/userguide/discovery-tool-data-collection.html
  - id: sources
    text: AWS Transform also reads RVTools, Migration Evaluator and Migration Portfolio Assessment exports, and builds a parser for other CSV, Excel or JSON files such as a CMDB export; an RVTools export is a single point in time with no network connections or database engines.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-discover-source-data.html
  - id: peaks
    text: Two weeks of automated collection is enough for a first analysis, and collection should be planned to include month-end or other regular peaks.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-discover-source-data.html
  - id: connections
    text: Network connections are gathered only where the discovery tool has OS credentials for the server, and applications with no connection data are planned separately, so dependencies must be confirmed with application owners.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-discover-source-data.html
  - id: case
    text: An AWS Transform migration assessment turns a server inventory into a total cost of ownership business case with best-fit AWS services, right-sizing and licensing analysis.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-app-assessments.html
  - id: planning
    text: AWS Transform groups servers into applications, then into move groups of co-dependent applications that must move together, then into waves based on criticality, timelines, risk and size.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-review-groupings-and-waves.html
  - id: strategy
    text: AWS Transform can recommend one of the 7 Rs for each server and application, with a target service and a confidence score, and you can change the recommendation.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-r-strategy-report.html
  - id: pilots
    text: Good pilot applications are low risk and low complexity, with few dependencies, cloud-supported infrastructure and, preferably, a non-production environment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/prioritization-and-migration-strategy.html
  - id: dates
    text: Wave plans must respect dates to avoid, such as month-end processing, holidays and release cycles, and landing zone work happens before each wave's cutover.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/wave-planning.html
  - id: workload-discovery
    text: "The AWS Solution Workload Discovery on AWS is no longer available; to discover and visualize workloads on AWS, AWS suggests Amazon CloudWatch Application Map and AWS Ops Agent (formerly AWS DevOps Agent)."
    source: https://docs.aws.amazon.com/solutions/workload-discovery-on-aws/
cards:
  - id: transform-004
    q: A new customer wants to discover on-premises servers and plan migration waves. Should it build on AWS Migration Hub or AWS Transform?
    a: "**AWS Transform**.\nMigration Hub and Application Discovery Service retire on March 31, 2027."
    trap: true
    facts: [retire]
  - id: transform-005
    q: A company with vCenter needs utilization, database and server connection data for AWS Transform. What should it deploy?
    a: "The **AWS Transform discovery tool**, as a VMware OVA.\nIt collects inventory, performance, database and communication data."
    facts: [tool, collects]
  - id: transform-006
    q: A company has only a CMDB export and an RVTools file. Can AWS Transform start planning a migration from them?
    a: "Yes. It reads **RVTools** and builds a parser for CMDB or spreadsheet files.\nAdd richer data later."
    facts: [sources]
  - id: transform-007
    q: A finance application talks to a reporting server only at month end. How long should AWS Transform discovery collect data to map its dependencies?
    a: "Long enough to include **month end**.\nTwo weeks serve a first analysis, but peaks and rare traffic can be missed."
    trap: true
    facts: [peaks, collects]
  - id: transform-008
    q: AWS Transform shows no network connections for some servers and plans their applications separately. Does that prove they are independent?
    a: "No. Connections are collected only from servers reached with **OS credentials**.\nConfirm dependencies with application owners."
    trap: true
    facts: [connections]
  - id: transform-009
    q: In AWS Transform migration planning, two applications share one database. Where do they belong?
    a: "In the same **move group**, so they move in the same wave.\nA move group is a set of co-dependent applications."
    facts: [planning]
  - id: transform-010
    q: A company planning with AWS Transform must choose applications for its first migration wave. Which ones fit?
    a: "**Low-risk, low-complexity** applications with few dependencies, preferably non-production.\nTeams gain experience before harder moves."
    facts: [pilots]
  - id: transform-011
    q: Does the 7 Rs report from AWS Transform fix the migration strategy of each application?
    a: "No. It is a **recommendation** with a confidence score. You review and change it."
    trap: true
    facts: [strategy, service]
  - id: transform-012
    q: Leadership wants a cost comparison of staying on premises against moving to AWS, built from a server inventory. Which AWS Transform feature gives it?
    a: "A **migration assessment**.\nIt produces a TCO business case with right-sizing and licensing analysis."
    facts: [case]
  - id: transform-032
    q: "A team wants to map the resources of applications that already run on AWS with the AWS Solution Workload Discovery on AWS. Can it still deploy it?"
    a: "No. The solution is no longer available.\nAWS points to **Amazon CloudWatch Application Map** and **AWS Ops Agent** (formerly AWS DevOps Agent). AWS Transform discovery is for servers to migrate."
    trap: true
    facts: [workload-discovery, tool]
---
AWS Transform takes inventory data and turns it into a business case, application groups and migration waves, with people reviewing each step. The mental model is that dependencies decide what moves together, and risk and dates decide when.

### How it works

1. Collect data with the discovery tool, or upload exports you already have.
2. Run an assessment for the business case, migration planning for waves, or both.
3. Group servers into applications, then move groups, then waves.
4. Review the 7 Rs recommendations and adjust the plan.

| Input | Gives | Limit |
|---|---|---|
| RVTools or CMDB export | Fast first view | Point-in-time or missing detail |
| Discovery tool | Utilization, databases, connections | Needs credentials and network access |

### Exam cues

- If the question says discover and plan for a new customer, think AWS Transform, because Migration Hub and Application Discovery Service are retiring.
- If the question says dependencies between servers, think collected network connections plus owner interviews.
- If the question says applications that must cut over together, think move group.
- If the question says map workloads that already run on AWS, think CloudWatch Application Map, because the Workload Discovery on AWS solution is no longer available.
- If the question says first wave, think low risk and low complexity, and eliminate the most critical system.

### Remember

- Migration Hub and Application Discovery Service retire on March 31, 2027.
- The discovery tool export holds up to 30 days of data.
- Include month end or other peaks in collection.
- Avoid holidays, releases and month end when setting cutover dates.

> **Trap:** An RVTools file alone is not a dependency map. It can start a business case, but connection data decides the waves.
