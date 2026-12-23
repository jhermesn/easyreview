---
title: Loading, routing and availability
level: associate
order: 20
facts:
  - id: warehouse-spectrum
    text: Redshift Spectrum queries data directly from files in S3.
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-getting-started-using-spectrum.html#c-getting-started-using-spectrum
  - id: warehouse-spectrum-setup
    text: Spectrum setup includes an external schema and external table before querying S3 data.
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-getting-started-using-spectrum.html#c-getting-started-using-spectrum-steps
  - id: warehouse-spectrum-role
    text: A cluster needs an IAM role authorizing access to the external data catalog and S3 files for Spectrum.
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-getting-started-using-spectrum.html#c-getting-started-using-spectrum-create-role
  - id: warehouse-routing
    text: Enhanced VPC routing forces COPY and UNLOAD traffic between a cluster and data repositories through its VPC, allowing VPC controls and flow logs.
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html#enhanced-vpc-routing
  - id: warehouse-routing-path
    text: With enhanced VPC routing, COPY and UNLOAD can fail if the VPC lacks a network path to the data resource.
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html#enhanced-vpc-routing
  - id: warehouse-copy
    text: COPY reads and loads data in parallel into Redshift tables from sources including S3, subject to resource permissions.
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Loading_tables_with_the_COPY_command.html#t_Loading_tables_with_the_COPY_command
  - id: columnar-storage
    text: "Amazon Redshift stores table values by column, reducing disk reads for analytical queries that need only some columns."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_columnar_storage_disk_mem_mgmnt.html
  - id: copy-dynamodb
    text: "COPY can load a Redshift table from one DynamoDB table, reading it in parallel and using the read throughput of that table."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Loading-data-from-dynamodb.html
cards:
  - id: redshift-002
    q: How can Amazon Redshift query external files in S3 directly?
    a: Use Redshift Spectrum with an external schema, an external table, and permission to access the catalog and S3.
    facts: [warehouse-spectrum, warehouse-spectrum-setup, warehouse-spectrum-role]
  - id: redshift-003
    q: A team must control Redshift COPY and UNLOAD network traffic through its VPC. What should it enable?
    a: Enhanced VPC routing, then configure a network path to the data resource.
    facts: [warehouse-routing, warehouse-routing-path]
  - id: redshift-005
    q: A Redshift cluster needs to load large S3 datasets into warehouse tables. Which command loads data in parallel?
    a: COPY, with permission for Redshift to access the S3 data.
    facts: [warehouse-copy]
  - id: redshift-011
    q: What can happen to Amazon Redshift COPY and UNLOAD when enhanced VPC routing has no network path to the data resource?
    a: COPY and UNLOAD can fail because the VPC lacks a network path to the data resource.
    facts: [warehouse-routing-path]
  - id: redshift-013
    q: "An Amazon Redshift report scans millions of records but reads only a few columns. Which storage design reduces disk I/O?"
    a: "Columnar storage. Redshift reads the needed columns without loading every field in each row."
    facts: [columnar-storage]
  - id: redshift-139
    q: "A Redshift table needs a one-time load of a whole DynamoDB table, with no files in between. Which command does it?"
    a: "**COPY** from the DynamoDB table. It reads the table in parallel."
    facts: [copy-dynamodb]
revised:
  - date: 2026-11-23
    note: The card now covers missing network paths with enhanced VPC routing.
    cards: [redshift-011]
---
Redshift loading and routing build on the basics with data access and network controls.

Redshift stores values by column, so queries that use only some columns need fewer disk reads.

### How it works

1. Use COPY to load data from sources such as Amazon S3 into Redshift tables in parallel. Redshift needs permission to access the source. COPY can also read one DynamoDB table directly.
2. To query S3 files directly, use Redshift Spectrum. Give the cluster an IAM role for the external data catalog and S3 files, then create an external schema and external table before querying.
3. Enable enhanced VPC routing to send COPY and UNLOAD traffic between the cluster and data repositories through its virtual private cloud (VPC). Configure a network path to the data resource so the commands can reach it.

### Exam cues

- If the question says analytics scans many records but needs only a few columns, think Redshift columnar storage, because it reduces the data read from disk.
- If the question says load S3 data into warehouse tables in parallel, think COPY, because it reads and loads data in parallel.
- If the question says query S3 files directly, think Spectrum, because it uses an external schema and table to query those files.
- If the question says control COPY and UNLOAD traffic through the VPC, think enhanced VPC routing, because it sends that traffic through the VPC.

### Remember

- COPY from DynamoDB uses the read throughput of the table.
- Spectrum needs an IAM role with access to the external catalog and S3 files.
- Enhanced VPC routing allows VPC controls and flow logs, but COPY and UNLOAD can fail without a network path to the data resource.

> **Trap:** COPY loads data into Redshift tables. Spectrum queries S3 files directly.
