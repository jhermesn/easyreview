---
title: RDS placement and connectivity
level: associate
order: 940
facts:
  - id: oracle-rac
    text: Amazon RDS for Oracle does not support Oracle Real Application Clusters (RAC); AWS directs
      high-availability workloads to Multi-AZ.
    source: https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Source.Oracle.ToRDSOracle.html
  - id: subnet-group-placement
    text: "An RDS DB subnet group lists eligible VPC subnets; RDS selects a subnet and an IP address from that group when placing a DB instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html#USER_VPC.Subnets
  - id: cluster-engines
    text: "The database engines available for an RDS Multi-AZ DB cluster are MySQL and PostgreSQL."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/create-multi-az-db-cluster.html
  - id: public-ip
    text: "A publicly accessible RDS DB instance has a public IP address as well as its private VPC address."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html
  - id: aurora-proxy-failover
    text: "For Aurora Multi-AZ databases, RDS Proxy bypasses DNS caches and can reduce failover times by up to 66 percent."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-proxy-planning.html
cards:
  - id: rds-016
    q: An RDS for Oracle migration requires Oracle RAC for availability. Is that feature supported?
    a: No. RDS for Oracle does not support Oracle RAC. Use RDS Multi-AZ for the managed standby and
      failover requirement.
    trap: true
    facts:
      - oracle-rac
  - id: rds-088
    q: "When creating an Amazon RDS DB instance in a VPC, what controls which subnets RDS can choose for placement?"
    a: "The DB subnet group. It lists eligible VPC subnets from which RDS selects a subnet and IP address."
    facts: [subnet-group-placement]
  - id: rds-093
    q: "A team choosing Amazon RDS needs a Multi-AZ DB cluster with readable replicas. Which database engines can it select?"
    a: "MySQL or PostgreSQL. RDS Multi-AZ DB clusters support these two engines."
    facts: [cluster-engines]
  - id: rds-150
    q: "What address lets a publicly accessible Amazon RDS DB instance be reached from outside its VPC?"
    a: "A public IP address, subject to network access controls."
    facts: [public-ip]
  - id: rds-149
    q: "Does RDS Proxy guarantee an Aurora Multi-AZ failover time reduction of at least 66 percent?"
    a: "No. AWS describes a reduction of up to 66 percent, not a minimum."
    facts: [aurora-proxy-failover]
---
RDS placement and connectivity depend on the subnets in a DB subnet group, the instance's accessibility, and the selected database engine. These details also matter when choosing a Multi-AZ cluster or planning Aurora failover with RDS Proxy.

### How it works

1. A DB subnet group lists the VPC subnets eligible for placement. RDS selects a subnet and an IP address from that group for a DB instance.
2. A publicly accessible DB instance has both a public IP address and its private VPC address.
3. RDS Multi-AZ DB clusters are available for MySQL and PostgreSQL.
4. RDS for Oracle does not support Oracle Real Application Clusters (RAC). AWS directs high-availability workloads to Multi-AZ.
5. For Aurora Multi-AZ databases, RDS Proxy bypasses DNS caches and can reduce failover time by up to 66 percent.

### Exam cues

- If the question says RDS must choose among eligible VPC subnets, think DB subnet group, because RDS selects a subnet and IP address from that group.
- If the question says a publicly accessible RDS DB instance needs an address in addition to its private VPC address, think public IP address, because it has both.
- If the question says an RDS Multi-AZ DB cluster is required, think MySQL or PostgreSQL, because those are the available engines.
- If the question says an RDS for Oracle workload requires Oracle RAC, think unsupported, because RDS for Oracle does not support RAC; AWS directs high-availability workloads to Multi-AZ.
- If the question says RDS Proxy must guarantee at least a 66 percent Aurora Multi-AZ failover-time reduction, think no, because AWS says it can reduce failover time by up to 66 percent.

### Remember

- A DB subnet group lists eligible subnets; RDS selects the subnet and IP address.
- A publicly accessible RDS DB instance has both public and private IP addresses.
- RDS Multi-AZ DB clusters support MySQL and PostgreSQL.
- RDS Proxy can reduce Aurora Multi-AZ failover time by up to 66 percent.

> **Trap:** “Up to 66 percent” is not a guaranteed minimum reduction in Aurora Multi-AZ failover time.
