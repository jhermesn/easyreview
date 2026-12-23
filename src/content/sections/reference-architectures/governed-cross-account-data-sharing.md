---
title: Sharing governed data across accounts
level: associate
order: 310
facts:
  - id: ram
    text: "Lake Formation shares Data Catalog resources with other accounts through AWS RAM; inside the same organization the share is available at once, and otherwise the recipient must accept an invitation."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-permissions.html
  - id: admin-grant
    text: "In the consumer account, a data lake administrator must grant permissions on shared resources before other principals can use them."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-prereqs.html
  - id: iam-allowed
    text: "Before a cross-account grant on a resource whose location is registered in Lake Formation mode, you must revoke the Lake Formation permissions of the IAMAllowedPrincipals group on it, or access is denied."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-prereqs.html
  - id: link
    text: "A resource link is a Data Catalog object that points to a shared database or table, so services such as Athena and Redshift Spectrum in the recipient account can query it."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/resource-links-about.html
  - id: link-perms
    text: "Permissions on a resource link do not grant access to the target table; you grant the target separately."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/granting-link-permissions.html
  - id: tags
    text: "LF-Tag based access control grants permissions on tag values instead of on each resource, and is the recommended method for many catalog objects; LF-Tags are not IAM tags."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html
  - id: filters
    text: "Lake Formation data filters give column-level, row-level and cell-level security."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html
  - id: vending
    text: "For registered S3 locations, Lake Formation supplies temporary credentials to integrated services that request the data."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/access-control-underlying-data.html
  - id: kms-register
    text: "For an encrypted registered location, the registration role needs permission on the KMS key, or the key policy must grant it."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/register-encrypted.html
  - id: macie
    text: "Macie discovers sensitive data in S3 with machine learning and pattern matching."
    source: https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html
  - id: subscribe
    text: "In SageMaker Catalog, a consumer requests a subscription to a published asset, the owner approves or rejects it, and SageMaker Unified Studio can then fulfil access for managed assets such as Glue and Redshift tables."
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/discover-data.html
  - id: datashare
    text: "Redshift data sharing gives other warehouses, accounts and Regions access to live data without copying it."
    source: https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html
  - id: cleanrooms
    text: "AWS Clean Rooms lets partners analyze their combined datasets without revealing the underlying data to each other."
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/what-is.html
  - id: access-points
    text: "S3 access points are named endpoints with their own permissions and network controls for shared datasets."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points.html
  - id: access-grants
    text: "S3 Access Grants defines granular access to S3 data for many principals, where IAM and bucket policies no longer scale."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-grants.html
  - id: data-exchange
    text: "AWS Data Exchange stops accepting new subscribers after January 15, 2027, and ends support on February 28, 2028."
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/what-is.html
  - id: cloudtrail
    text: "CloudTrail records Lake Formation API calls, with who made each request, from where and when."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/logging-using-cloudtrail.html
diagrams:
  - id: governed-cross-account-data-sharing
    title: A governance account grants a producer's data to consumers, with audit, revoke and two other sharing paths
    facts: [ram, admin-grant, link, link-perms, tags, filters, vending, kms-register, macie, subscribe, datashare, cleanrooms, cloudtrail]
    width: 1240
    height: 1000
    groups:
      - { label: Producer account, x: 20, y: 30, w: 250, h: 950, tone: storage, icon: group-aws-account }
      - { label: Governance account, x: 320, y: 30, w: 440, h: 810, tone: mgmt, icon: group-aws-account }
      - { label: Consumer account, x: 780, y: 30, w: 440, h: 810, tone: database, icon: group-aws-account }
      - { label: External partner, x: 780, y: 850, w: 440, h: 130, tone: neutral, icon: group-aws-account }
    nodes:
      - { id: macie, label: Macie, sub: finds PII, x: 60, y: 80, w: 160, h: 86, tone: security, icon: macie }
      - { id: s3, label: Data bucket, sub: producer owns it, x: 60, y: 250, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: kms, label: KMS key, sub: key policy, x: 60, y: 420, w: 160, h: 86, tone: security, icon: key-management-service }
      - { id: rsp, label: Redshift producer, sub: warehouse tables, x: 60, y: 730, w: 160, h: 86, tone: database, icon: redshift }
      - { id: rooms, label: Clean Rooms, sub: no raw rows shared, x: 60, y: 880, w: 160, h: 86, tone: integration, icon: cat-analytics }
      - { id: catalog, label: Data Catalog, sub: central metadata, x: 350, y: 80, w: 160, h: 86, tone: database, icon: glue }
      - { id: lftags, label: LF-Tags, sub: on tables, x: 560, y: 80, w: 160, h: 86, tone: security, icon: lake-formation }
      - { id: lf, label: Lake Formation, sub: grants and filters, x: 350, y: 250, w: 160, h: 86, tone: security, icon: lake-formation }
      - { id: ram, label: AWS RAM, sub: account share, x: 560, y: 250, w: 160, h: 86, tone: security, icon: resource-access-manager }
      - { id: owner, label: Data owner, sub: approves and revokes, x: 590, y: 420, w: 160, h: 86, tone: user, icon: res-users }
      - { id: trail, label: CloudTrail, sub: audit, x: 350, y: 590, w: 160, h: 86, tone: mgmt, icon: cloudtrail }
      - { id: smc, label: SageMaker Catalog, sub: publish and request, x: 550, y: 590, w: 160, h: 86, tone: integration, icon: sagemaker-ai }
      - { id: athena, label: Athena, sub: consumer compute, x: 800, y: 80, w: 160, h: 86, tone: database, icon: athena }
      - { id: link, label: Resource link, sub: in local catalog, x: 800, y: 250, w: 160, h: 86, tone: database, icon: glue }
      - { id: analyst, label: Analyst, sub: consumer role, x: 1040, y: 420, w: 160, h: 86, tone: user, icon: res-users }
      - { id: rsc, label: Redshift consumer, sub: live datashare, x: 800, y: 730, w: 160, h: 86, tone: database, icon: redshift }
      - { id: partner, label: Partner, sub: own data, x: 800, y: 880, w: 160, h: 86, tone: user, icon: res-users }
    edges:
      - { from: s3, to: lf, step: 1 }
      - { from: lf, to: kms, step: 2 }
      - { from: macie, to: s3, step: 3 }
      - { from: lftags, to: catalog, step: 4 }
      - { from: analyst, to: smc, step: 5 }
      - { from: owner, to: smc, step: 6 }
      - { from: smc, to: lf, step: 7 }
      - { from: lf, to: ram, step: 8 }
      - { from: ram, to: link, step: 9 }
      - { from: link, to: athena, step: 10 }
      - { from: analyst, to: athena, step: 11 }
      - { from: lf, to: athena, step: 12 }
      - { from: owner, to: lf, step: 13, dashed: true }
      - { from: lf, to: trail, step: 14, dashed: true }
      - { from: rsp, to: rsc, step: 15 }
      - { from: partner, to: rooms, step: 16 }
    steps:
      - "The producer's S3 location is registered in Lake Formation in the governance account."
      - "The registration role needs the producer's KMS key, granted in the key policy."
      - "Macie scans the bucket to find sensitive data to tag and filter."
      - "LF-Tags classify databases and tables in the central catalog."
      - "An analyst finds a published asset in SageMaker Catalog and requests a subscription."
      - "The data owner approves the request."
      - "The approval fulfils access to the asset, and Lake Formation grants and filters limit rows and columns."
      - "Lake Formation shares the catalog resources through AWS RAM."
      - "The consumer's administrator creates a resource link and grants both the link and the target."
      - "Athena resolves the table through the resource link."
      - "The analyst queries with the consumer account's own compute."
      - "Lake Formation gives the engine temporary credentials for the data."
      - "When the project ends, the owner revokes the grant."
      - "CloudTrail records Lake Formation calls for audit."
      - "Warehouse tables are shared live with a Redshift datashare."
      - "A partner that must not see rows joins a Clean Rooms collaboration."
cards:
  - id: reference-architectures-488
    q: "A Lake Formation table is granted to an account outside the organization, and the consumer sees nothing. What step is likely missing?"
    a: "**Accepting the AWS RAM invitation** in the consumer account.\nInside the same organization the share is available at once."
    facts: [ram]
  - id: reference-architectures-489
    q: "A consumer data lake administrator sees a shared Lake Formation table, but analysts cannot. What must happen?"
    a: "The administrator **grants them permissions** in the consumer account."
    facts: [admin-grant]
  - id: reference-architectures-490
    q: "An analyst has permissions on a Lake Formation resource link, yet queries on the table are denied. Why?"
    a: "The link does not carry access to the **target table**.\nGrant permissions on the target separately."
    trap: true
    facts: [link-perms]
  - id: reference-architectures-491
    q: "A central team grants access to thousands of tables that change often. Which Lake Formation method scales?"
    a: "**LF-Tag based access control**, granting on tag values.\nIAM tags are not LF-Tags."
    facts: [tags]
  - id: reference-architectures-492
    q: "Consumers of a shared Lake Formation table may see only their region's rows and not the national ID column. What do you use?"
    a: "A Lake Formation **data filter** for row and column security.\nNo filtered copy of the data is needed."
    facts: [filters]
  - id: reference-architectures-493
    q: "A Lake Formation cross-account grant fails with access denied on a table that still uses default IAM access control. What do you revoke?"
    a: "The permissions of **IAMAllowedPrincipals** on the resource."
    facts: [iam-allowed]
  - id: reference-architectures-494
    q: "Athena queries on a Lake Formation location encrypted with a customer managed key fail. Which principal needs the key?"
    a: "The **role that registered the location**, in its permissions or in the key policy."
    facts: [kms-register]
  - id: reference-architectures-495
    q: "Another account must query live Amazon Redshift warehouse tables without copying them. What fits?"
    a: "**Redshift data sharing**."
    facts: [datashare]
  - id: reference-architectures-496
    q: "Two companies want joint analysis of customer data, and neither may see the other's rows. Which service fits?"
    a: "**AWS Clean Rooms**.\nA cross-account grant would expose the rows it covers."
    facts: [cleanrooms]
  - id: reference-architectures-497
    q: "A new design proposes AWS Data Exchange for delivering data products to subscribers from 2027. Is that sound?"
    a: "No. It takes **no new subscribers after January 15, 2027**, and support ends on February 28, 2028."
    trap: true
    facts: [data-exchange]
---
Data owned by one account has to be usable by others without copies or bucket policies for every consumer. Keep ownership with the producer, decisions in one place and compute with the consumer.

### How it works

1. The producer's locations are registered, and tables are classified with LF-Tags.
2. A consumer requests access, and the owner approves.
3. Lake Formation grants and shares through RAM; the consumer creates a resource link.
4. Engines get temporary credentials, filtered by the grants.
5. Grants are revoked at project end, and CloudTrail keeps the record.

| Sharing need | Option |
|---|---|
| Lake tables with fine-grained control | Lake Formation share |
| Live warehouse tables | Redshift datashare |
| Files and prefixes, per application | S3 access point |
| Prefixes for many users and groups | S3 Access Grants |
| Joint analysis without showing rows | Clean Rooms |
| Third-party data products | Data Exchange (ending 2028) |

| Access denied: check | Why |
|---|---|
| RAM invitation | Share not accepted |
| Consumer grants and resource link | Link and target need their own grants |
| IAMAllowedPrincipals | Blocks cross-account grants |
| KMS key | Registration role cannot decrypt |

### Exam cues

- If the question says share catalog tables across accounts with column control, think Lake Formation.
- If the question says grant by classification at scale, think LF-Tags.
- If the question says request and approval workflow with a business catalog, think SageMaker Catalog.
- If the question says collaborate without exposing data, think Clean Rooms.

### Remember

- Same organization: no invitation to accept.
- Resource link permissions do not reach the target.
- Data Exchange: no new subscribers after January 15, 2027.

> **Trap:** Copying data to each consumer account is the obvious answer and the wrong one when the question asks for central governance. Share it in place.
