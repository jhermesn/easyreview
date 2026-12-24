---
title: Publishing and subscribing in SageMaker Catalog
level: associate
order: 20
facts:
  - id: datazone
    text: SageMaker Catalog is built on Amazon DataZone and supports sharing data and AI assets through publishing and subscribing workflows.
    source: https://aws.amazon.com/sagemaker/catalog/
  - id: sources
    text: Data sources for AWS Glue and Amazon Redshift import technical metadata of assets into a project.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/concepts.html
  - id: inventory
    text: Inventory assets are visible only to the project's members until they are published, and a later change must be published again to reach the catalog.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/data-publishing.html
  - id: curation
    text: Owners add business names, descriptions, glossary terms and metadata forms to inventory assets.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/data-publishing.html
  - id: ai
    text: AI recommendations can generate names, descriptions and glossary term suggestions for assets.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/autodoc.html
  - id: request
    text: A consumer requests a subscription with a justification, and the owner of the asset approves or rejects it.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/discover-data.html
  - id: managed
    text: Access is granted automatically for managed assets, which are Lake Formation-managed Glue tables and views and Redshift tables and views.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/grant-access-to-unmanaged-asset.html
  - id: unmanaged
    text: For other assets, approval publishes an EventBridge event that your own handler uses to create the grants.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/grant-access-to-unmanaged-asset.html
  - id: filters
    text: Row and column filters on a subscription become Lake Formation data cell filters for Glue tables and late binding views in Redshift.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/grant-access-with-filters.html
  - id: revoke
    text: The publishing project can revoke a subscription, and if it lets the subscriber keep the asset in subscription targets, removing that access later is done in Lake Formation.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/revoke-subscription.html
  - id: products
    text: A data product groups assets for one business use so that consumers request them together, though it does not grant access to AWS Quick Sight dashboards in it.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/data-products.html
  - id: datashare
    text: Amazon Redshift data sharing gives read-only access to live data across clusters, accounts and Regions without copying or moving it.
    source: https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html
  - id: sm-assets
    text: "Amazon SageMaker Assets lets users in different accounts publish ML assets (feature groups, model groups) and data assets (AWS Glue and Amazon Redshift tables). Others search the metadata and request access, without extra administrator work."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sm-assets.html
cards:
  - id: sagemaker-unified-studio-009
    q: A data source run added a table to a project in SageMaker Unified Studio, but other teams cannot find it in the catalog. Why?
    a: "It is still in the project **inventory**.\nThe owner must publish it first."
    trap: true
    facts: [sources, inventory]
  - id: sagemaker-unified-studio-010
    q: An owner updated the description of an already published SageMaker Catalog asset, but consumers still see the old one. What is missing?
    a: "**Publishing again**.\nAn inventory change does not reach the catalog by itself."
    trap: true
    facts: [inventory]
  - id: sagemaker-unified-studio-011
    q: A consumer can see a published asset in SageMaker Catalog but has no access to its data. What should the consumer do?
    a: "**Request a subscription** with a justification.\nThe owner then approves or rejects it."
    facts: [request]
  - id: sagemaker-unified-studio-012
    q: A subscription to an Amazon Athena view in SageMaker Catalog was approved, but access was not granted automatically. What should be built?
    a: "A handler for the **EventBridge** approval event that creates the grants.\nAthena views are not managed assets."
    trap: true
    facts: [managed, unmanaged]
  - id: sagemaker-unified-studio-013
    q: A SageMaker Catalog producer wants a consumer project to see only some columns of a Lake Formation managed table. How?
    a: "Grant the subscription with **row or column filters**.\nThey become Lake Formation data cell filters."
    facts: [filters]
  - id: sagemaker-unified-studio-014
    q: Several related tables in SageMaker Catalog are always needed together. How can consumers request them once?
    a: "Publish them as a **data product**."
    facts: [products]
  - id: sagemaker-unified-studio-015
    q: A non-technical user needs help describing hundreds of tables before publishing them in SageMaker Catalog. What reduces the effort?
    a: "**AI recommendations** for names, descriptions and glossary terms, followed by review."
    facts: [ai, curation]
  - id: sagemaker-unified-studio-016
    q: Two Amazon Redshift warehouses need to read the same live tables, and nobody needs search or approval steps. Is SageMaker Catalog required?
    a: "No. **Redshift data sharing** does it without copying.\nThe catalog adds discovery and request approval on top of access."
    facts: [datashare, datazone]
  - id: sagemaker-unified-studio-033
    q: "Data scientists in two AWS accounts want to share feature groups, model groups and AWS Glue tables with a search and access request flow. Which SageMaker feature fits?"
    a: "Amazon SageMaker Assets. Owners publish assets, and others find them by metadata and request access."
    facts: [sm-assets]
---
SageMaker Catalog puts business meaning on technical metadata and adds a request-and-approve step. The mental model: a producer project publishes, a consumer project subscribes.

### How it works

1. A data source brings assets into the producer project's inventory.
2. The owner curates them, with help from AI suggestions.
3. The owner publishes, and the assets become searchable in the domain.
4. A consumer project requests a subscription with a reason.
5. The owner approves, with filters if needed, or rejects.
6. Access is granted automatically for managed assets, or by your handler for the others.

| Stage | Who sees it | Data access |
|---|---|---|
| Inventory | Producer project | Producer project |
| Published | Domain users | None yet |
| Subscribed and approved | Consumer project | Granted, possibly filtered |

### Exam cues

- If the question says business users must find data and request access, think SageMaker Catalog.
- If the question says access for an asset type that is not managed, think EventBridge event and custom grant.
- If the question says restrict rows or columns for one consumer, think subscription filters.
- If the question says share live warehouse data without a copy and no workflow, think Redshift data sharing.

- If the question says share models and feature groups as well as tables, think SageMaker Assets, because it covers ML assets and data assets.

### Remember

- Publishing does not grant data access.
- Only the latest published version is in the catalog.
- Managed: Lake Formation Glue tables and views, Redshift tables and views.

> **Trap:** Revoking a subscription may leave access in the subscription target if the owner allowed the asset to stay there. Remove it in Lake Formation.
