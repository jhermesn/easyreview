---
title: Governance frameworks and sharing patterns
level: associate
order: 50
facts:
  - id: owner-steward
    text: AWS describes data owners as setting policies such as who gets access, and data stewards as business people handling day-to-day data management and escalating compliance issues.
    source: https://aws.amazon.com/what-is/data-governance/
  - id: class-levels
    text: Four common classification levels are restricted, confidential, internal and public, and classification is key to deciding how data is protected at rest and in transit; the levels can differ by organization.
    source: https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/best-practice-3.3---understand-data-classifications-and-their-protection-policies..html
  - id: technical-catalog
    text: The AWS Glue Data Catalog records technical metadata such as location, schema and runtime metrics, and can connect it to business context that you define.
    source: https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html
  - id: business-catalog
    text: Amazon SageMaker Catalog, built on Amazon DataZone, adds business glossaries and shares data through publishing and subscribing workflows.
    source: https://aws.amazon.com/sagemaker/catalog/
  - id: catalog-request
    text: In SageMaker Catalog, a consumer requests a subscription to an asset, and the owner of the asset approves or rejects it.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/discover-data.html
  - id: lineage
    text: The Glue Data Catalog captures lineage for jobs in SageMaker AI and supported EMR and Glue versions, which helps trace data back to its source or forward to consumers to judge the impact of a change.
    source: https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html
  - id: central-bottleneck
    text: When a central data team builds the data lake pipelines and manages all access, it can become a bottleneck as data volume and users grow.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-mesh/introduction.html
  - id: mesh-principles
    text: Data mesh rests on domain ownership, data as a product, a self-service data platform and federated governance.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-mesh/introduction.html
  - id: mesh-tradeoff
    text: A data mesh adds architectural complexity; it suits organizations with autonomous business units that need to share data under consistent governance.
    source: https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/data-mesh.html
  - id: lake-share
    text: Lake Formation grants Data Catalog resources to other AWS accounts, or to IAM principals in them, and uses AWS RAM to share the resources.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-permissions.html
  - id: warehouse-share
    text: Amazon Redshift data sharing gives access to live data across warehouses, accounts and Regions without manually copying or moving it.
    source: https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html
  - id: file-access
    text: S3 access points give shared datasets their own endpoints and policies, while S3 Access Grants maps prefixes, buckets or objects to IAM principals or corporate directory users and groups.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-grants.html
  - id: exchange-end
    text: AWS Data Exchange takes no new subscribers after January 15, 2027 and ends support on February 28, 2028; AWS recommends Data as a Service on AWS Marketplace instead.
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/data-exchange-end-of-support.html
cards:
  - id: data-governance-033
    q: In a data governance program, who decides which people may access a dataset, and who looks after it day to day and escalates problems?
    a: "The data owner decides access through policy. The data steward handles day-to-day data management and escalation."
    facts: [owner-steward]
  - id: data-governance-034
    q: A team wants to choose encryption and access rules consistently across many analytics datasets. What should it define first?
    a: "A data classification scheme, for example public, internal, confidential and restricted.\nThe class drives how each dataset is protected."
    facts: [class-levels]
  - id: data-governance-035
    q: Analysts must find datasets by business terms and request access that an owner approves. Is the AWS Glue Data Catalog's technical schema enough, or which service adds this workflow?
    a: "Add Amazon SageMaker Catalog, built on Amazon DataZone. It offers business glossaries, published assets and approved subscriptions.\nTechnical metadata such as schema and location does not by itself run that approval flow."
    trap: true
    facts: [business-catalog, catalog-request, technical-catalog]
  - id: data-governance-037
    q: Many business units wait on one central data team for every pipeline and access change. Which operating model addresses this, and what does it cost?
    a: "A data mesh: domains own their data as products under federated governance.\nThe cost is a more complex architecture."
    facts: [central-bottleneck, mesh-principles, mesh-tradeoff]
  - id: data-governance-038
    q: Does a data mesh let each domain set entirely separate governance rules?
    a: "No. Governance is federated: domains own their data, within a shared governance model that keeps rules consistent."
    trap: true
    facts: [mesh-principles, mesh-tradeoff]
---
Data governance answers who may do what with which data, and under which rules. A sharing pattern then decides where the data lives and who runs it.

### How it works

1. Name the people. Owners set access policy and stewards manage the data day to day.
2. Classify each dataset, then choose its protection and access rules from the class.
3. Describe the data. A technical catalog holds schema and location; a business catalog adds meaning and an access request flow.
4. Track lineage, so that a change or an audit can follow data back to its source and on to its consumers.
5. Choose who owns pipelines and access: one central team, or the domains that produce the data.

| Model | How it works | Fits when | Watch out for |
|---|---|---|---|
| Central data lake | One data team runs pipelines and access | Few teams and simple control | The team becomes a bottleneck |
| Data mesh | Domains own data products under federated governance | Autonomous business units share data | More complex to build |
| Publish and subscribe | Producers publish to a shared catalog and consumers subscribe | Many consumers need discovery and approval | It is a catalog workflow, not a copy of every file |

| Need | Sharing method |
|---|---|
| Lake tables for another account | Lake Formation grants |
| Live warehouse data for another warehouse | Redshift data sharing |
| Files in S3 | Access points or S3 Access Grants |
| Third-party datasets | AWS Marketplace Data as a Service; AWS Data Exchange is ending |

Sharing in place keeps one source that readers query. A copy suits a consumer that cannot use the sharing method, but you then have to refresh and delete it.

### Exam cues

- If the question says analysts search by business terms and request access, think Amazon SageMaker Catalog, built on Amazon DataZone, because it has glossaries and subscription approval.
- If the question says a central data team cannot keep up with many domains, think data mesh, because domains own their data as products.
- If the question says assess what a schema change will break, think lineage, because it shows downstream consumers.
- If the question says another warehouse needs live data, think Redshift data sharing, because nothing has to be copied.

### Remember

- Owner sets policy; steward handles day-to-day management.
- Common classes: public, internal, confidential, restricted.
- Data mesh: domain ownership, data as a product, self-service platform, federated governance.
- AWS Data Exchange: no new subscribers after January 15, 2027; support ends February 28, 2028.

> **Trap:** A data mesh is not the absence of central rules. Domains own their data, and governance stays federated.
