---
title: Choosing a processing engine
level: associate
order: 20
facts:
  - id: athena-fit
    text: "AWS points to Athena for ad hoc SQL on S3 with no infrastructure, to Redshift for complex joins over many very large tables, and to EMR for custom code on frameworks such as Spark, Hadoop, Presto or HBase with full control of the cluster."
    source: https://docs.aws.amazon.com/athena/latest/ug/when-should-i-use-ate.html
  - id: athena-capacity
    text: Athena supports both per-query billing by bytes scanned and dedicated serverless capacity reservations assigned to workgroups.
    source: https://docs.aws.amazon.com/athena/latest/ug/capacity-management.html
  - id: glue-fit
    text: Glue Studio runs transformation jobs on a serverless Spark ETL engine and can generate a starting script from source and target schemas.
    source: https://docs.aws.amazon.com/glue/latest/dg/author-job-glue.html
  - id: glue-runtime
    text: Glue Spark jobs expose runtime version, worker type and job bookmark settings, with optional use of the Glue Data Catalog as a Hive metastore.
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job.html
  - id: ec2-control
    text: EMR on EC2 lets you choose instance types, storage and purchasing options for each node role; Spot task nodes add processing without holding persistent HDFS data.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-instances-guidelines.html
  - id: emr-serverless-fit
    text: EMR Serverless runs Spark or Hive applications without requiring cluster operation and manages resource capacity automatically.
    source: https://docs.aws.amazon.com/emr/latest/EMR-Serverless-UserGuide/emr-serverless.html
  - id: eks-fit
    text: EMR on EKS can run Spark analytics alongside other applications on the same EKS cluster.
    source: https://docs.aws.amazon.com/emr/latest/EMR-on-EKS-DevelopmentGuide/emr-eks.html
  - id: lambda-boundary
    text: A standard Lambda invocation can run for up to 30 minutes and use up to 10,240 MB of memory; qualifying Lambda Managed Instances invocations can run longer.
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
  - id: warehouse-fit
    text: Redshift supports SQL analytics and BI over warehouse data; Redshift Serverless automatically provisions and scales warehouse resources.
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html
  - id: stream-processing
    text: Managed Service for Apache Flink processes streams through operators that filter, aggregate or enrich records from sources such as Kinesis and MSK.
    source: https://docs.aws.amazon.com/managed-flink/latest/java/how-it-works.html
  - id: stream-delivery
    text: Data Firehose buffers records before delivery to a configured destination and can transform records before delivering them.
    source: https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html
  - id: managed-kafka
    text: "Amazon MSK runs open-source Apache Kafka, handles control-plane operations such as creating and updating clusters and replaces unhealthy brokers, which self-managed Kafka leaves to you."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html
  - id: graviton
    text: "Aurora, RDS and EKS offer AWS Graviton instances for better price performance, as EC2 does."
    source: https://aws.amazon.com/ec2/graviton/
  - id: graviton-lambda
    text: "Lambda functions can use the arm64 architecture, which runs on AWS Graviton processors; compiled code, layers and extensions must be built for arm64."
    source: https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html
  - id: batch-fit
    text: "AWS Batch runs containerized batch jobs on Amazon ECS or Amazon EKS compute and provisions capacity for the quantity and scale of the submitted jobs."
    source: https://docs.aws.amazon.com/batch/latest/userguide/what-is-batch.html
cards:
  - id: data-pipelines-009
    q: An Athena workload needs dedicated query capacity for reporting while exploratory SQL keeps per-scan billing. Must the whole workload move to Amazon Redshift?
    a: No. Assign the reporting workgroup to an Athena capacity reservation and retain per-query billing for other workgroups.
    trap: true
    facts: [athena-capacity]
  - id: data-pipelines-010
    q: An AWS Glue pipeline needs generated Spark ETL code and a choice of runtime and worker sizes. Which Glue capabilities meet those needs?
    a: Glue Studio generates the starting Spark script; Glue job properties select runtime version and worker type.
    facts: [glue-fit, glue-runtime]
  - id: data-pipelines-011
    q: An Amazon EMR pipeline needs direct choice of node instance types and Spot capacity for processing peaks. Which deployment model fits?
    a: EMR on EC2. Choose node types and purchasing options, with Spot task nodes for additional processing.
    facts: [ec2-control]
  - id: data-pipelines-012
    q: An existing Hive pipeline needs a managed runtime without operating clusters. Which Amazon EMR deployment model is a candidate?
    a: EMR Serverless. It supports Hive as well as Spark and manages capacity automatically.
    facts: [emr-serverless-fit]
  - id: data-pipelines-013
    q: A data platform runs Spark on shared Amazon EKS capacity but needs separate Hive batch jobs without cluster operation. Which EMR deployment fits each workload?
    a: EMR on EKS for Spark on the shared cluster; EMR Serverless for the Hive jobs. Select deployment models per runtime and capacity requirement.
    facts: [eks-fit, emr-serverless-fit]
  - id: data-pipelines-015
    q: A stream pipeline must calculate aggregates before writing its output. Why evaluate Managed Service for Apache Flink separately from Amazon Data Firehose?
    a: Flink provides stream transformation operators for aggregation and enrichment. Firehose focuses on buffered delivery with optional transformation.
    facts: [stream-processing, stream-delivery]
  - id: data-pipelines-016
    q: "Does choosing serverless processing mean choosing Athena instead of Amazon Redshift for a BI warehouse pipeline?"
    a: "No. Redshift Serverless gives warehouse SQL and BI with automatic scaling. Athena fits ad hoc SQL on S3."
    trap: true
    facts: [warehouse-fit, athena-fit]
  - id: data-pipelines-059
    q: "A pipeline must join many very large structured tables for repeated business reports. Athena, Amazon EMR or Amazon Redshift?"
    a: "Amazon Redshift. Athena suits ad hoc SQL on S3, and EMR suits custom framework code."
    facts: [athena-fit]
  - id: data-pipelines-060
    q: "A team runs Apache Kafka on Amazon EC2 and no longer wants to replace failed brokers itself, while keeping its Kafka clients. Which service fits?"
    a: "Amazon MSK. It runs open-source Kafka and replaces unhealthy brokers."
    facts: [managed-kafka]
  - id: data-pipelines-071
    q: "A nightly simulation is packaged as a container, does not use Spark and needs a chosen image and compute size. AWS Glue or AWS Batch?"
    a: "AWS Batch. It runs containerized jobs and provisions their compute. Glue fits Spark or Python ETL that uses the Data Catalog and bookmarks."
    facts: [batch-fit, glue-fit, glue-runtime]
  - id: data-pipelines-072
    q: "A data team wants better price performance from Amazon RDS, Amazon Aurora and AWS Lambda without changing services. Which hardware option do all three offer?"
    a: "AWS Graviton processors: Graviton instance classes for the databases and the arm64 architecture for Lambda. Function code and libraries must work on Arm."
    facts: [graviton, graviton-lambda]
---

Choose a processing engine from the work it must perform, the code it must run and the infrastructure controls it needs. A deployment model such as serverless is a separate choice from SQL, batch ETL or stream processing.

### How it works

1. Identify the required runtime: SQL, Spark, Hive or stream operators.
2. Check existing code and required controls before selecting the deployment model.
3. Match capacity and billing to the workload. Athena, for example, supports both per-scan queries and reserved serverless processing capacity.

| Processing need | Candidate | Selection boundary |
| --- | --- | --- |
| Ad hoc SQL directly over S3 | Athena | Complex joins over very large tables point to Redshift |
| Kafka without running brokers yourself | Amazon MSK | Self-managed Kafka leaves broker care to you |
| Generated Spark ETL with job configuration | AWS Glue | Select workers and runtime without operating a cluster |
| Hadoop or Spark with node-level purchasing choices | EMR on EC2 | Size nodes and choose where Spot is acceptable |
| Hive or Spark without cluster operation | EMR Serverless | Choose a supported framework runtime |
| Spark sharing an EKS cluster | EMR on EKS | Uses the EKS deployment model |
| Bounded function execution | AWS Lambda | Check invocation duration and memory against quotas |
| Any container job that runs to its end | AWS Batch | You supply the image; no Spark catalog features |
| Warehouse SQL and BI | Amazon Redshift | Serverless is also available for warehouse capacity |
| Stream aggregation and enrichment | Managed Service for Apache Flink | Write the processing operators |
| Buffered stream delivery | Amazon Data Firehose | Configure delivery and optional transformation |

### Exam cues

- If the question says complex joins across large structured tables for reports, think Redshift, because its engine is built for them.
- If the question says Presto, HBase or custom framework code with cluster control, think EMR, because it gives that control.
- If the question says control EC2 instance types and Spot task nodes, think EMR on EC2, because it exposes node and purchasing choices.
- If the question says keep Hive with no cluster operation, think EMR Serverless, because Hive is a supported runtime.
- If the question says isolate important Athena queries, think capacity reservations and workgroups, because reserved capacity is assigned to workgroups.
- If the question says containerized batch job that is not Spark ETL, think AWS Batch, because you bring the image and choose the compute.
- If the question says lower cost for the same managed service, think a Graviton option, because AWS offers it for better price performance.

### Remember

- ETL means extract, transform and load; a processing job performs that work.
- HDFS is Hadoop's distributed file system. EMR task nodes do not hold persistent HDFS data.
- Lambda: up to 30 minutes for a standard invocation and up to 10,240 MB of memory.

> **Trap:** Serverless does not imply per-scan SQL billing. Athena offers reserved capacity, and Redshift Serverless runs warehouse workloads.
