---
title: Recommendations, cost history, and transfer pricing
level: associate
order: 130
facts:
  - id: hub-what
    text: Cost Optimization Hub consolidates and prioritizes cost optimization recommendations across accounts and Regions, covering rightsizing, idle resource deletion, Savings Plans and Reserved Instances.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/cost-optimization-hub.html#cost-optimization-hub
  - id: extended-history
    text: "For an organization, Cost Explorer can extend history to 38 months of monthly data across multiple years, and daily resource-level data for chosen services covering the past 14 days."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/ce-multi-year-data.html
  - id: s3-transfer-acceleration
    text: "Amazon S3 Transfer Acceleration pricing is additional to data transfer pricing, but AWS waives the acceleration charge for an upload it expects will be no faster than a regular S3 transfer."
    source: https://aws.amazon.com/s3/pricing/
  - id: dx-vs-internet
    text: Data transfer out over Direct Connect is priced per GB by source Region and Direct Connect location, plus port hours; it does not cover data sent over the internet, which has its own rates on the Amazon EC2 pricing page.
    source: https://aws.amazon.com/directconnect/pricing/
  - id: internet-tiers
    text: Data transfer out from Amazon EC2 to the internet is priced in monthly tiers, after 100 GB free each month across AWS services and Regions.
    source: https://aws.amazon.com/ec2/pricing/on-demand/
  - id: reduce-crossing
    text: To lower data transfer cost, AWS advises reducing the volume that crosses charged boundaries, using cheaper paths such as private connectivity, and serving repeated content from an edge cache.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/cost04-bp03.html
  - id: ce-api
    text: "The Cost Explorer API lets code query cost and usage data, from monthly totals to granular daily use."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/ce-api.html
cards:
  - id: billing-and-cost-management-034
    q: Which AWS feature gives one prioritized list of cost-saving actions (rightsizing, idle resources, Savings Plans, RIs) across all accounts and Regions?
    a: "Cost Optimization Hub."
    facts: [hub-what]
  - id: billing-and-cost-management-049
    q: "A finance team needs to compare AWS costs year over year for the past three years in Cost Explorer. What should it enable?"
    a: "Multi-year data, which keeps up to 38 months at monthly granularity."
    facts: [extended-history]
  - id: billing-and-cost-management-053
    q: "Can an internet upload to Amazon S3 incur a Transfer Acceleration charge?"
    a: "Yes. Acceleration pricing is additional to data transfer pricing, but AWS waives the acceleration charge if it expects the upload will be no faster than a regular S3 transfer."
    facts: [s3-transfer-acceleration]
  - id: billing-and-cost-management-133
    q: A company sends a large volume of data from AWS to its data center each month. How do you compare Direct Connect with the internet on cost?
    a: "Direct Connect: port hours plus a rate per GB.\nInternet: tiered rates per GB after 100 GB free. Compare the totals at the expected volume."
    facts: [dx-vs-internet, internet-tiers]
  - id: billing-and-cost-management-134
    q: Raw data is sent out of AWS only to be summarized elsewhere. Which change lowers the data transfer cost without a new network link?
    a: "Summarize the data in AWS and send only the result.\nLess volume crosses the charged boundary."
    facts: [reduce-crossing]
  - id: billing-and-cost-management-135
    q: "How can an application read AWS cost and usage data without someone downloading reports?"
    a: "With the Cost Explorer API.\nIt answers queries for totals and for granular data."
    facts: [ce-api]

revised:
  - date: 2026-12-03
    note: S3 waives the Transfer Acceleration charge for uploads it expects will be no faster than a regular transfer.
    cards: [billing-and-cost-management-053]
---
Cost Optimization Hub prioritizes cost-saving recommendations, Cost Explorer extends an organization's history, and Amazon S3 Transfer Acceleration has a separate charge. These details help match a cost question to the right feature or pricing rule.

### How it works

1. Cost Optimization Hub consolidates and prioritizes recommendations across accounts and Regions, including rightsizing, deleting idle resources, Savings Plans and Reserved Instances.
2. For an organization, Cost Explorer multi-year data can extend monthly history to 38 months across multiple years. Daily resource-level data for chosen services covers the past 14 days.
3. Amazon S3 Transfer Acceleration pricing is additional to data transfer pricing. AWS waives the acceleration charge for an upload it expects will be no faster than a regular S3 transfer.

### Exam cues

- If the question says prioritize cost-saving actions across accounts and Regions, think Cost Optimization Hub, because it consolidates and prioritizes recommendations.
- If the question says compare costs year over year for the past three years, think Cost Explorer multi-year data, because monthly history can extend to 38 months.
- If the question says an S3 upload uses Transfer Acceleration, account for the additional acceleration pricing, because AWS may waive that charge when it expects no speed improvement.
- If the question says little data leaves AWS each month, think the internet with its free 100 GB, because Direct Connect port hours are charged for a provisioned port.
- If the question says cut egress charges, think process the data in AWS first, because charges follow the volume that leaves.

### Remember

- Cost Explorer multi-year data: up to 38 months of monthly history.
- Daily resource-level data for chosen services: the past 14 days.

> **Trap:** A waived Transfer Acceleration charge does not waive data transfer pricing. The acceleration charge is separate and is waived only when AWS expects the upload will be no faster than a regular S3 transfer.
