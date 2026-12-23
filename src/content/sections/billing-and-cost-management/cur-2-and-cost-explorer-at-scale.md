---
title: CUR 2.0, Data Exports and Cost Explorer for many accounts
level: professional
order: 180
facts:
  - id: sql
    text: "Data Exports can choose and rename columns and filter rows with SQL, for example to leave sensitive data or some linked accounts out of an export."
    source: https://docs.aws.amazon.com/cur/latest/userguide/what-is-data-exports.html
  - id: schema
    text: "CUR 2.0 has a fixed set of columns, while the columns of legacy CUR can change from month to month."
    source: https://docs.aws.amazon.com/cur/latest/userguide/table-dictionary-cur2.html
  - id: config
    text: "CUR 2.0 table settings choose hourly, daily or monthly granularity and whether to include resource IDs and split cost allocation data."
    source: https://docs.aws.amazon.com/cur/latest/userguide/table-dictionary-cur2.html
  - id: scope
    text: "A CUR 2.0 table in the management account covers all accounts of the organization; in a member account it covers only that account."
    source: https://docs.aws.amazon.com/cur/latest/userguide/table-dictionary-cur2.html
  - id: athena
    text: "AWS documents an Athena setup that uses Parquet files in overwrite mode, with a Glue crawler loading the billing period partitions."
    source: https://docs.aws.amazon.com/cur/latest/userguide/dataexports-processing.html
  - id: dashboards
    text: "The CUDOS, CID and KPI dashboards are built on Cost and Usage Report data, which Data Exports delivers to a bucket in a data collection account for Athena and AWS Quick Sight."
    source: https://docs.aws.amazon.com/guidance/latest/cloud-intelligence-dashboards/cudos-cid-kpi.html
  - id: metrics
    text: "Blended costs reflect the average cost of usage across the consolidated billing family, unblended costs reflect the cost of the usage, and amortized costs spread commitment fees over their period."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/ce-advanced.html
  - id: net
    text: "Net amortized costs amortize the reservation fees and also include discounts such as volume discounts."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/ce-advanced.html
  - id: hourly
    text: "Cost Explorer hourly granularity is charged per usage record, billed daily on the hourly records it hosts for the past 14 days."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/ce-hourly-granularity.html
  - id: api
    text: "The Cost Explorer API charges per paginated request, so AWS recommends a caching layer in applications that use it."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/ce-api-best-practices.html
  - id: focus
    text: "AWS recommends the FOCUS export to standardize cost data across cloud or software vendors, and CUR 2.0 as the most detailed source."
    source: https://aws.amazon.com/aws-cost-management/aws-data-exports/faqs/
  - id: hub-export
    text: "Data Exports also offers an export of cost optimization recommendations from Cost Optimization Hub."
    source: https://docs.aws.amazon.com/cur/latest/userguide/what-is-data-exports.html
cards:
  - id: billing-and-cost-management-099
    q: "A partner team needs AWS billing files, but without certain linked accounts and sensitive columns. How can Data Exports do this?"
    a: "Define the export with SQL that selects columns and filters rows.\nOnly the chosen data is delivered."
    facts: [sql]
  - id: billing-and-cost-management-100
    q: "A pipeline that reads the legacy AWS Cost and Usage Report breaks when new columns appear in some months. What helps?"
    a: "Move to CUR 2.0, which has a fixed set of columns."
    facts: [schema]
  - id: billing-and-cost-management-101
    q: "A member account creates its own CUR 2.0 export. Does it see the whole organization's costs?"
    a: "No. It contains only that account's data. The management account's table covers every account."
    trap: true
    facts: [scope]
  - id: billing-and-cost-management-102
    q: "An analyst needs cost per individual resource from a CUR 2.0 export, hour by hour. What must the export be configured with?"
    a: "Hourly time granularity and resource IDs. Resource IDs can greatly increase file size."
    facts: [config]
  - id: billing-and-cost-management-103
    q: "Finance wants to charge each AWS account its share of a Savings Plan's upfront fee over time. Which cost view fits better than blended or unblended?"
    a: "Amortized costs, or net amortized to include discounts.\nThey spread commitment fees over the period they cover."
    trap: true
    facts: [metrics, net]
  - id: billing-and-cost-management-104
    q: "An internal portal calls the AWS Cost Explorer API each time a user opens a page, and charges keep rising. What is the fix?"
    a: "Add a caching layer and refresh it on a schedule. The API charges per paginated request."
    facts: [api]
  - id: billing-and-cost-management-105
    q: "A company wants to compare AWS costs with another cloud provider's costs in one common format. Which Data Exports table fits?"
    a: "FOCUS with AWS columns. CUR 2.0 is more detailed but is AWS's own format."
    facts: [focus]
  - id: billing-and-cost-management-106
    q: "A platform team wants rich AWS cost dashboards for many accounts without building the reports itself. What can it deploy?"
    a: "The Cloud Intelligence Dashboards, such as CUDOS and KPI.\nThey query the CUR export with Athena and show it in AWS Quick Sight."
    facts: [dashboards]
---
With many accounts, console charts are not enough. Data Exports delivers billing data to Amazon S3 for queries and dashboards, while Cost Explorer stays the quick interactive view. Choose by how much detail and control you need.

### How it works

1. In the management account, create a CUR 2.0 export to S3.
2. Choose columns, filters, granularity and resource IDs.
3. Load the files into Athena with a Glue crawler.
4. Build dashboards, or use Cost Explorer for fast questions.

| Cost view | Shows | Use for |
|---|---|---|
| Unblended | The cost of the usage | Matching what was charged |
| Blended | Average cost across the organization | Seeing a family-wide rate |
| Amortized | Commitment fees spread over time | Chargeback with commitments |
| Net amortized | Amortized, after discounts | Effective cost after discounts |

### Exam cues

- If the question says hide some accounts or columns from a billing export, think Data Exports SQL, because a query can choose columns and filter rows.
- If the question says stable schema for a data pipeline, think CUR 2.0, because its columns are fixed.
- If the question says one format for several providers, think FOCUS, because it standardizes cost data across vendors.
- If the question says hourly cost in Cost Explorer for last month, eliminate it, because hourly data covers 14 days. Use an hourly export.
- If the question says export savings recommendations, think the Cost Optimization Hub export, because Data Exports can deliver its recommendations.

### Remember

- Management account sees all; a member sees itself.
- Athena setup: Parquet, overwrite, partitions by billing period.
- Cost Explorer hourly data: 14 days, charged.
- Cost Explorer API: charged per request.

> **Trap:** Blended cost is an average rate across the organization. It is not the figure that spreads an upfront commitment fee over time.
