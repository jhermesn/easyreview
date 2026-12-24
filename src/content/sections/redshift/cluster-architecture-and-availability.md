---
title: "Cluster architecture and availability"
level: associate
order: 905
facts:
  - id: leader-only
    text: "Client applications interact only with the leader node of a multi-node Redshift cluster; compute nodes send intermediate results back to it for the final aggregation."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_high_level_system_architecture.html
  - id: slices
    text: "Each compute node is divided into slices that get part of its memory and disk and work in parallel; the node size determines the number of slices per node."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_high_level_system_architecture.html
  - id: drivers
    text: "SQL clients and BI tools connect to Redshift with its JDBC, ODBC or Python drivers, which support IAM, single sign-on and federated authentication; PostgreSQL drivers are neither tested nor supported by the Redshift team."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/configuring-connections.html
  - id: no-oltp
    text: "Redshift is designed for complex analytic queries on large datasets and leaves out PostgreSQL features for small transactional work, such as secondary indexes and efficient single-row changes."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_redshift-and-postgres-sql.html
  - id: node-failure
    text: "Redshift detects and replaces a failed node of a cluster; queries and updates are unavailable until the replacement joins, and the most frequently used data is loaded first."
    source: https://aws.amazon.com/redshift/faqs/
  - id: single-node
    text: "A single-node Redshift cluster does not replicate its data and must be restored from a snapshot after a drive failure; AWS recommends at least two nodes for production."
    source: https://aws.amazon.com/redshift/faqs/
  - id: multi-az-rpo
    text: "A Redshift Multi-AZ deployment (RA3 or RG) puts compute in two Availability Zones behind a single endpoint, with a recovery point objective (RPO) of zero and a faster recovery than a Single-AZ cluster."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/managing-cluster-multi-az.html
  - id: relocation
    text: "Cluster relocation moves an RA3 or RG cluster to another Availability Zone with the same endpoint and no data loss; the cluster is down while it comes back online, and a lack of capacity can prevent the move."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/managing-cluster-recovery.html
  - id: private
    text: "Provisioned clusters and Serverless workgroups are private by default; only one configured as publicly accessible gets an external IP address."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/managing-clusters-vpc.html
cards:
  - id: redshift-148
    q: "Which node of a multi-node Amazon Redshift cluster do client applications connect to, and who produces the final result?"
    a: "The **leader node** for both. Compute nodes run the plan and send intermediate results back for final aggregation."
    facts: [leader-only]
  - id: redshift-149
    q: "What is a slice in Amazon Redshift, and what sets the number of slices per node?"
    a: "A share of the memory and disk of a compute node that processes its part of the data in parallel.\nThe **node size** sets how many there are."
    facts: [slices]
  - id: redshift-150
    q: "An application updates single rows thousands of times per minute. Why is Amazon Redshift a poor fit?"
    a: "It is built for complex queries over large datasets and has no secondary indexes or efficient single-row changes.\nUse a transactional database for that work."
    facts: [no-oltp]
  - id: redshift-151
    q: "A node of a multi-node Amazon Redshift cluster fails. What does an administrator have to do?"
    a: "Nothing to start the repair: Redshift replaces the node by itself.\nQueries and updates are unavailable until the new node joins."
    facts: [node-failure]
  - id: redshift-152
    q: "Is a single-node Amazon Redshift cluster acceptable for production if automated snapshots are on?"
    a: "No. Its data is not replicated, so a drive failure means a restore from a snapshot.\nAWS recommends at least two nodes."
    trap: true
    facts: [single-node]
  - id: redshift-153
    q: "An Amazon Redshift warehouse must lose no data in a zone failure and keep working without waiting for a cluster to come back. Relocation or Multi-AZ?"
    a: "**Multi-AZ**. Compute already runs in a second zone behind one endpoint, with an RPO of zero.\nRelocation also keeps the data, but the cluster is down during the move."
    trap: true
    facts: [multi-az-rpo, relocation]
  - id: redshift-154
    q: "A Single-AZ Amazon Redshift RA3 cluster should move to another zone when its zone has problems, with no new endpoint for applications. What must be on?"
    a: "**Cluster relocation**. The endpoint stays the same and no data is lost.\nIt can fail when the other zone lacks capacity."
    facts: [relocation]
  - id: redshift-155
    q: "An auditor asks that an Amazon Redshift cluster is not reachable from the internet. Which setting decides this?"
    a: "**Publicly accessible**, which is off by default. A cluster gets an external IP address only when it is turned on."
    facts: [private]
  - id: redshift-203
    q: "A client connects to Amazon Redshift with a PostgreSQL driver and needs IAM or single sign-on login. What should change?"
    a: "Use an Amazon Redshift driver: JDBC, ODBC or Python. AWS does not support PostgreSQL drivers for Redshift."
    trap: true
    facts: [drivers]
---
A provisioned Amazon Redshift cluster hides its workers behind one front door. Clients talk to the leader node, and the compute nodes share the work in slices. The same picture explains what happens when a node or an Availability Zone fails.

### How it works

1. A client or business intelligence (BI) tool connects to the leader node through a JDBC, ODBC or Python driver.
2. The leader node plans the query and gives each slice of the compute nodes a part of the data to process.
3. The compute nodes send intermediate results back, and the leader node does the final aggregation.
4. If a node fails, Redshift replaces it. If the Availability Zone fails, recovery depends on the deployment: Multi-AZ, relocation or a snapshot restore.

| Failure | What helps | What to expect |
| --- | --- | --- |
| One node of a multi-node cluster | Automatic node replacement | No queries until the new node joins |
| The only node of a single-node cluster | Snapshot restore | Data is not replicated |
| One zone, Single-AZ with relocation | Move to another zone | Same endpoint, an outage during the move |
| One zone, Multi-AZ | Compute in the second zone | Work continues, no data loss |

### Exam cues

- If the question says zero data loss and continued queries through a zone failure, think Multi-AZ, because compute already runs in two zones behind one endpoint.
- If the question says a Single-AZ cluster must change zone without changing applications, think cluster relocation, because the endpoint stays the same.
- If the question says many small inserts and updates of single rows, think RDS, Aurora or DynamoDB, because Redshift is built for analytic queries.
- If the question says connect a BI tool or SQL client, think the Redshift JDBC or ODBC driver, because PostgreSQL drivers are not supported.

### Remember

- Clients see only the leader node.
- Slices per node depend on the node size.
- Production clusters: at least two nodes.
- Multi-AZ and relocation need RA3 or RG.
- Clusters are private by default.

> **Trap:** Relocation and Multi-AZ both survive a zone failure without data loss. Only Multi-AZ already has compute running in the second zone.
