---
title: Hybrid access and data mesh design
level: professional
order: 70
facts:
  - id: paths
    text: Hybrid access mode opts selected principals into Lake Formation permissions for catalog objects while other principals continue with their S3 and Glue IAM permissions.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/hybrid-access-mode.html
  - id: opt-in
    text: Opted-in principals require both Lake Formation and IAM permissions; non-opted-in principals continue using IAM permissions alone.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/hybrid-access-mode.html
  - id: adoption
    text: Registering a location in hybrid mode allows incremental adoption without interrupting other existing users or workloads.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/hybrid-access-mode.html
  - id: conversion
    text: Before converting a Lake Formation location to hybrid mode, opt existing Lake Formation principals in and grant IAMAllowedPrincipals Super on its tables.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/hybrid-access-mode.html
  - id: version
    text: Cross-account hybrid sharing requires cross-account version 4, whose RAM permissions support sharing resources with IAMAllowedPrincipals Super.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/hybrid-access-mode.html
  - id: principles
    text: Data mesh combines domain ownership, data as a product, a self-service platform and federated governance.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-mesh/introduction.html
  - id: catalog
    text: In the data mesh pattern, domain owners retain data responsibility in domain lake accounts, and producers contribute data products to a central catalog in a mesh account.
    source: https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/data-mesh.html
  - id: tradeoff
    text: Data mesh adds architectural complexity and suits autonomous business units that need cross-domain sharing and consistent governance.
    source: https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/data-mesh.html
  - id: federation
    text: Registering Redshift namespaces or clusters creates federated catalog resources governed by Lake Formation without copying or moving data.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/managing-namespaces-datacatalog.html
  - id: audit
    text: Access to shared underlying data creates CloudTrail events in both recipient and owner accounts; including the recipient principal ARN requires the recipient account to opt in.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-prereqs.html
  - id: bottleneck
    text: A central team can become a bottleneck as the number of data producers and consumers grows; decentralization gives those teams more autonomy.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-mesh/introduction.html
  - id: ontology
    text: "AWS describes a mesh pattern in which producer catalogs are managed in a central governance account and LF-Tags defined there are shared with producer and consumer accounts."
    source: https://aws.amazon.com/blogs/big-data/build-a-modern-data-architecture-and-data-mesh-pattern-at-scale-using-aws-lake-formation-tag-based-access-control/
cards:
  - id: lake-formation-044
    q: Existing Glue workloads must keep IAM access while selected readers adopt Lake Formation grants. Which migration mode fits?
    a: Hybrid access mode, with opt-in for selected principals and catalog objects.
    facts:
      - paths
      - adoption
  - id: lake-formation-045
    q: Does opting a role into Lake Formation hybrid access mode remove its need for IAM permissions?
    a: No. Opted-in principals need both IAM permissions and Lake Formation permissions.
    facts:
      - opt-in
    trap: true
  - id: lake-formation-046
    q: A location already enforced Lake Formation permissions before conversion to hybrid mode. What protects existing readers during conversion?
    a: Opt those Lake Formation principals in first and grant IAMAllowedPrincipals Super on the tables.
    facts:
      - conversion
  - id: lake-formation-047
    q: Which Lake Formation cross-account version supports hybrid sharing with IAMAllowedPrincipals Super present?
    a: Version 4. It supplies the required RAM permission policies.
    facts:
      - version
  - id: lake-formation-048
    q: Autonomous domains need ownership of data products and shared governance. Which pattern fits, and what is its tradeoff?
    a: Data mesh. It supports domain ownership and shared governance but adds architectural complexity.
    facts:
      - principles
      - tradeoff
  - id: lake-formation-049
    q: Does a central catalog in a Lake Formation data mesh mean all domain data ownership moves to one team?
    a: No. Domain owners retain data responsibility while producers contribute products to the central catalog.
    facts:
      - catalog
    trap: true
  - id: lake-formation-050
    q: How can Lake Formation govern Redshift namespace data without copying it into an S3 lake?
    a: Register the namespace or cluster in the Glue Data Catalog and govern its federated catalog resources.
    facts:
      - federation
  - id: lake-formation-051
    q: Can a Lake Formation resource owner assume cross-account CloudTrail events identify the recipient principal ARN by default?
    a: No. The recipient account must opt in to including that ARN.
    facts:
      - audit
    trap: true
  - id: lake-formation-064
    q: "Many data mesh domains must label sensitivity in the same way. Where can the Lake Formation LF-Tags be defined?"
    a: "In a central governance account, which shares them with producer and consumer accounts.\nOne shared vocabulary keeps grants consistent."
    facts: [ontology]
  - id: lake-formation-065
    q: "A few teams send all data requests to one data team, which keeps up. Is moving to a data mesh the obvious improvement?"
    a: "No. A mesh adds complexity and suits autonomous units.\nIts case grows when the central team becomes a bottleneck."
    facts: [tradeoff, bottleneck]
    trap: true
diagrams:
  - id: mesh-ownership
    title: Domain products and shared discovery
    width: 780
    height: 210
    groups:
      - label: Domain accounts
        x: 10
        y: 10
        w: 320
        h: 180
        tone: storage
        icon: group-aws-account
      - label: Mesh account
        x: 440
        y: 10
        w: 330
        h: 180
        tone: mgmt
        icon: group-aws-account
    nodes:
      - id: domain
        label: Data products
        x: 70
        y: 75
        w: 200
        h: 56
        info: Domain owners retain data responsibility.
      - id: catalog
        label: Central catalog
        x: 505
        y: 75
        w: 200
        h: 72
        info: Producers contribute discoverable data products.
        icon: glue
    edges:
      - from: domain
        to: catalog
        step: 1
    steps:
      - Domain producers contribute data products to the central catalog.
    facts:
      - catalog
---
Hybrid access mode supports gradual AWS Lake Formation adoption. Data mesh addresses a separate design problem: how autonomous domains publish and govern data products without sending every request through one central data team.

### How it works

1. Register a location in hybrid mode and identify which principals and catalog objects should opt in.
2. Give opted-in principals the required Lake Formation and IAM permissions. Leave existing workloads on their IAM pathway until they are ready.
3. For cross-account hybrid sharing, use cross-account version 4.
4. In a data mesh, let domains own data products and contribute them to a central catalog. Govern sharing across those domain boundaries.
5. Review owner and recipient CloudTrail events, including the recipient opt-in needed for principal ARN visibility.

| Design | Fit | Cost or constraint |
| --- | --- | --- |
| Hybrid access | Incremental permissions adoption | Two permission pathways must be understood |
| Central data team | Central ownership can handle requests | Can become a bottleneck as producers and consumers grow |
| Data mesh | Autonomous domains need shared data products | Adds architectural complexity |

Federated catalogs extend common Lake Formation governance to sources such as Redshift namespaces. Registration exposes catalog resources without requiring the source data to move.

### Exam cues

- If the question says existing IAM jobs must keep working during adoption, think hybrid access, because only opted-in principals move onto Lake Formation enforcement.
- If the question says autonomous domains need shared discovery and governance, think data mesh, because ownership remains with domain teams.
- If the question says an audit cannot identify a cross-account reader, think the recipient logging opt-in, because principal ARN inclusion is not automatic.
- If the question says one meaning for sensitivity tags across domains, think LF-Tags defined centrally and shared, because every account then grants on the same vocabulary.

### Remember

- Opted-in access still needs IAM permissions.
- Cross-account hybrid sharing uses version 4.
- A mesh centralizes discovery while domain owners retain data responsibility.

> **Trap:** Hybrid mode is not a blanket switch to Lake Formation-only access. The principal and resource opt-in determines the permission pathway.
