---
title: "Data sharing"
level: associate
order: 990
facts:
  - id: live
    text: "Redshift data sharing exposes live data across warehouses without manually copying it; separate consumer compute provides workload isolation."
    source: https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html
  - id: create
    text: "A producer creates a datashare, adds a schema and explicitly adds its objects, then grants USAGE to a consumer namespace."
    source: https://docs.aws.amazon.com/redshift/latest/dg/within-account.html
  - id: consumer
    text: "A consumer creates a database FROM DATASHARE; WITH PERMISSIONS enables object-level grants beyond database USAGE."
    source: https://docs.aws.amazon.com/redshift/latest/dg/within-account.html
  - id: cross-account
    text: "Cross-account sharing requires producer authorization and consumer association, with both producer and consumer clusters encrypted."
    source: https://docs.aws.amazon.com/redshift/latest/dg/across-account.html
  - id: cross-region
    text: "Redshift data sharing supports access across AWS Regions, and cross-Region data sharing is charged in the consumer Region where the data is accessed."
    source: https://aws.amazon.com/redshift/pricing/
  - id: writes
    text: "Datashare objects become writable through explicit producer grants; cross-account writes additionally need producer write authorization and consumer association for writes."
    source: https://docs.aws.amazon.com/redshift/latest/dg/datashare-considerations.html
  - id: shared-views
    text: "Producers can add views to datashares; consumers can create late-binding or materialized views on shared data, but not standard views."
    source: https://docs.aws.amazon.com/redshift/latest/dg/within-account.html
  - id: lake-permissions
    text: "Lake Formation-managed datashares centralize database, table, column and row permissions and support tag-based permissions."
    source: https://docs.aws.amazon.com/redshift/latest/dg/lf_datashare_overview.html
  - id: lake-region
    text: "Lake Formation-managed Redshift datashares support same-account and cross-account sharing but not cross-Region sharing."
    source: https://docs.aws.amazon.com/redshift/latest/dg/lf_datashare_overview.html
  - id: lake-revoke
    text: "Revoking or deleting a Lake Formation-managed datashare in Redshift does not automatically delete its associated Lake Formation permissions and objects."
    source: https://docs.aws.amazon.com/redshift/latest/dg/lf_datashare_overview.html
  - id: direct-revoke
    text: "REVOKE USAGE on a native datashare immediately stops consumer access to its shared objects."
    source: https://docs.aws.amazon.com/redshift/latest/dg/within-account.html
  - id: export
    text: "UNLOAD writes query results into S3 files for file-based consumption."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_UNLOAD.html
  - id: uses
    text: "Common uses of Redshift data sharing are one ETL warehouse that feeds several BI warehouses, collaboration between business groups, and sharing data among development, test and production environments."
    source: https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html
  - id: grant-target
    text: "GRANT USAGE ON DATASHARE names a NAMESPACE by its GUID for a consumer in the same account, or an ACCOUNT by its number for another AWS account; it cannot name users or groups."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_GRANT.html
  - id: share-permission
    text: "The SHARE permission on a datashare lets a user or role add consumers to it, and ALTER lets them change it; neither is the USAGE that gives a consumer access."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_GRANT.html
  - id: same-account-encryption
    text: "Producer and consumer in the same account must be both encrypted or both unencrypted; in every other case both must be encrypted. They do not need the same key."
    source: https://docs.aws.amazon.com/redshift/latest/dg/considerations-datashare-general.html
  - id: write-compute
    text: "Writing through a datashare needs Serverless workgroups or provisioned clusters with RG or RA3 nodes."
    source: https://docs.aws.amazon.com/redshift/latest/dg/considerations-datashare-reads-writes.html
diagrams:
  - id: independent-consumer-compute
    title: Live data with separate compute
    width: 800
    height: 160
    nodes:
      - { id: consumer, label: Consumer, x: 70, y: 40, w: 180, h: 72, tone: database, icon: redshift }
      - { id: producer, label: Producer, x: 550, y: 40, w: 180, h: 72, tone: database, icon: redshift }
    edges:
      - { from: consumer, to: producer, step: 1 }
    steps:
      - Consumer compute queries live shared producer data without a manually maintained copy.
    facts: [live]
cards:
  - id: redshift-084
    q: "Amazon Redshift ETL and BI need separate compute while BI sees current producer data. What fits?"
    a: "A datashare to consumer warehouses. Consumers query live shared data using separate compute."
    facts: [live]
  - id: redshift-085
    q: "Does adding a schema to an Amazon Redshift datashare automatically add its tables?"
    a: "No. Add the schema and explicitly add the desired objects."
    facts: [create]
    trap: true
  - id: redshift-086
    q: "What two account-level steps enable an Amazon Redshift cross-account datashare?"
    a: "The producer authorizes sharing and the consumer associates it. Both clusters must be encrypted."
    facts: [cross-account]
  - id: redshift-087
    q: "An Amazon Redshift consumer database created WITH PERMISSIONS has only USAGE granted to a user. Can that user query every object?"
    a: "No. WITH PERMISSIONS also requires object-level grants."
    facts: [consumer]
    trap: true
  - id: redshift-088
    q: "Are Amazon Redshift datashares inherently read-only in all cases?"
    a: "No. Explicit write privileges can enable writes; cross-account use also requires write authorization and association."
    facts: [writes]
    trap: true
  - id: redshift-089
    q: "Can a Lake Formation-managed Amazon Redshift datashare be used across Regions?"
    a: "No. Native Redshift sharing supports cross-Region access, but Lake Formation-managed datashares do not."
    facts: [lake-region, cross-region]
    trap: true
  - id: redshift-090
    q: "What happens when USAGE is revoked from an Amazon Redshift datashare consumer?"
    a: "Access to the shared objects stops immediately."
    facts: [direct-revoke]
  - id: redshift-091
    q: "A consumer needs exported Amazon Redshift results as files rather than warehouse access. What should the producer use?"
    a: "UNLOAD to S3 for file-based consumption. A datashare exposes live warehouse objects."
    facts: [export, live]
  - id: redshift-129
    q: "Does querying an Amazon Redshift datashare from another Region add charges, and where are they billed?"
    a: "Yes. Cross-Region data sharing is charged, billed in the consumer Region."
    facts: [cross-region]
  - id: redshift-189
    q: "An Amazon Redshift producer shares data with another AWS account. What does GRANT USAGE ON DATASHARE name?"
    a: "`ACCOUNT` with the number of that account. `NAMESPACE` with a GUID is for a consumer warehouse in the same account."
    facts: [grant-target]
  - id: redshift-190
    q: "An Amazon Redshift administrator grants SHARE on a datashare to a user. Can that user now read the shared tables as a consumer?"
    a: "No. SHARE lets the user **add consumers** to the datashare. A consumer gets access through USAGE."
    trap: true
    facts: [share-permission]
  - id: redshift-191
    q: "An unencrypted Amazon Redshift producer shares data with an encrypted consumer in the same account. Does that work?"
    a: "No. In one account both must have the same state, encrypted or not.\nAcross accounts both must be encrypted."
    trap: true
    facts: [same-account-encryption]
  - id: redshift-192
    q: "A test team needs current production data in its own Amazon Redshift warehouse without copying it. What fits?"
    a: "A **datashare** from production to the test warehouse. It shows live data and uses the compute of the consumer."
    facts: [uses, live]
---
Amazon Redshift data sharing lets separate warehouses use live producer data. It suits ETL and BI isolation when consumers need warehouse access rather than exported files.

### How it works

1. Create the producer datashare, add its schema and objects, and grant consumer usage.
2. For another account, complete producer authorization and consumer association, with encrypted clusters.
3. Create the consumer database from the datashare and grant local access. WITH PERMISSIONS adds object-level control.
4. Use explicit write grants when needed, or Lake Formation for centralized fine-grained governance. Revoke access when sharing ends.

| Mechanism | Consumer receives | Boundary |
| --- | --- | --- |
| Native datashare | Live warehouse access | Explicit grants and account handshake |
| Lake Formation-managed share | Centrally governed access | No cross-Region sharing |
| UNLOAD | Query result files in S3 | Exported data is a separate copy |

### Exam cues

- If the question says independent BI compute over live producer tables, think data sharing, because it avoids a manually maintained copy.
- If the question says shared files for a reader outside warehouse access, think UNLOAD, because it exports results to S3.
- If the question says teams or environments need the same live data with their own compute, think data sharing, because no copy has to be kept up to date.
- If the question says let a user manage who receives a datashare, think the SHARE permission, because USAGE goes only to a namespace or an account.

### Remember

- Adding a schema does not automatically add all its objects.
- Cross-account sharing requires authorization and association.
- Lake Formation-managed sharing does not support cross-Region access.
- Cross-Region data sharing is charged in the consumer Region.
- Same account: NAMESPACE. Other account: ACCOUNT.
- Same account: both encrypted or both unencrypted.
- Writes through a datashare need Serverless, RG or RA3.

> **Trap:** Read access does not automatically permit writes. Exported files remain separate from live datashare access.
