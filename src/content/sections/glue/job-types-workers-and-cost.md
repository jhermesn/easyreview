---
title: "Job types, workers and cost"
level: associate
order: 20
facts:
  - id: engines
    text: "Glue Spark runs distributed ETL scripts; Spark Streaming uses a streaming script, while Python shell runs a Python script without Spark."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job.html
  - id: python-size
    text: "Python shell supports 0.0625 or 1 DPU and defaults to 0.0625; it does not support job bookmarks."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job-python.html
  - id: g-workers
    text: "A standard DPU is 4 vCPUs and 16 GB; G.1X to G.16X grow compute and memory together, while R.1X to R.8X use memory-optimized M-DPUs with 32 GB each, for memory-intensive Spark work."
    source: https://docs.aws.amazon.com/glue/latest/dg/worker-types.html
  - id: flex
    text: "Flex suits work without urgent deadlines, such as testing and one-time loads, on Glue 3.0 or later with G.1X or G.2X; Standard suits fast startup. A Flex run bills the time each worker actually ran."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job.html
  - id: scaling
    text: "Auto scaling adjusts worker counts automatically. Legacy auto scaling supports ETL, interactive sessions and streaming on Glue 3.0 or later; the recommended managed profile enabled with --scaling-profile balanced supports Spark ETL on Glue 6.0 or later, as documented in December 2026."
    source: https://docs.aws.amazon.com/glue/latest/dg/auto-scaling.html
  - id: timeout
    text: "The Spark job timeout limits execution time; its default is 2880 minutes for Glue 4.0 or earlier and 480 minutes for Glue 5.0 or later, with a maximum of seven days."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job.html
  - id: read-less
    text: "Bookmarks avoid rescanning previously processed input, while columnar formats, projection and partition pruning reduce scanned bytes."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/reduce-data-scan.html
  - id: ray-status
    text: "As of December 2026, Glue for Ray accepts no new customers; existing customers can continue using it."
    source: https://docs.aws.amazon.com/glue/latest/dg/ray-jobs-section.html
  - id: flex-price
    text: "Flexible execution is priced lower per DPU-hour than standard execution for Apache Spark jobs."
    source: https://aws.amazon.com/glue/pricing/
  - id: scale-choice
    text: "Scale out with more workers when executors are busy and tasks far outnumber cores; scale up to a larger worker type for memory-intensive transforms, skewed aggregations or a driver with a very large query plan."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/scale-cluster-capacity.html
  - id: idle-workers
    text: "Legacy auto scaling adds workers up to the configured maximum as Spark asks for executors, and removes a worker when its executor sits idle without active tasks."
    source: https://docs.aws.amazon.com/glue/latest/dg/auto-scaling-legacy.html
  - id: stream-timeout
    text: "A Glue streaming job must have a timeout of less than seven days, or 10080 minutes."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job-streaming.html
  - id: findmatches
    text: "The FindMatches machine learning transform of AWS Glue finds duplicate or matching records even when they share no unique identifier and no field matches exactly. You teach it by labeling example records."
    source: https://docs.aws.amazon.com/glue/latest/dg/machine-learning.html
  - id: flex-spark
    text: "Only Spark ETL jobs can use the flexible execution class; it fits time-insensitive work because start and completion times may vary."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-job.html
  - id: billing
    text: "Glue bills ETL jobs by the second for the DPUs they use, with a one-minute minimum for Spark jobs on Glue 2.0 or later and for Python shell jobs. Startup and shutdown time is not charged."
    source: https://aws.amazon.com/glue/pricing/
  - id: catalog-cost
    text: "The Data Catalog stores the first million metadata objects and serves the first million requests free each month; tables, table versions and partitions all count as objects."
    source: https://aws.amazon.com/glue/pricing/
cards:
  - id: glue-014
    q: "An AWS Glue task runs a small Python script without distributed processing. Which job type and smallest capacity fit?"
    a: "Python shell at 0.0625 DPU. Spark is unnecessary for this script."
    facts: ["engines", "python-size"]
  - id: glue-015
    q: "An AWS Glue Spark job repeatedly runs out of memory and needs a higher memory-to-CPU ratio. Which worker family fits?"
    a: "R workers. They supply twice the memory per processing unit of standard G workers."
    facts: ["g-workers"]
  - id: glue-016
    q: "An AWS Glue test load has no urgent deadline. Which execution class fits, and which workers support it?"
    a: "Flex with G.1X or G.2X on Glue 3.0 or later."
    facts: ["flex"]
  - id: glue-017
    q: "An AWS Glue load needs fast startup for a strict deadline. Should it use Flex?"
    a: "Use Standard. AWS recommends it for time-sensitive work that needs fast startup."
    facts: ["flex"]
    trap: true
  - id: glue-018
    q: "Which AWS Glue auto scaling setting is recommended for a new Spark ETL job on Glue 6.0?"
    a: "The managed balanced profile, enabled with --scaling-profile balanced."
    facts: ["scaling"]
  - id: glue-019
    q: "What is the default AWS Glue Spark job timeout on Glue 5.0 or later?"
    a: "480 minutes. Set a timeout appropriate to expected runtime to bound execution."
    facts: ["timeout"]
  - id: glue-020
    q: "Before increasing AWS Glue worker capacity, how can a job reduce the input it scans?"
    a: "Use bookmarks, partition pruning and column projection with columnar input."
    facts: ["read-less"]
  - id: glue-021
    q: "Can a new AWS Glue customer choose Glue for Ray?"
    a: "No. Glue for Ray is closed to new customers; existing customers can continue."
    facts: ["ray-status"]
    trap: true
  - id: glue-098
    q: "An AWS Glue Spark job has busy executors and far more tasks than cores. Should it get more workers or a larger worker type?"
    a: "More workers. Scaling out adds task slots; a larger type is for memory-heavy or skewed work."
    facts: ["scale-choice"]
  - id: glue-099
    q: "In an AWS Glue job with auto scaling, what happens to a worker whose executor has no active tasks?"
    a: "It is removed. Workers are added again as Spark asks, up to the configured maximum."
    facts: ["idle-workers"]
  - id: glue-114
    q: "Two customer datasets hold the same people with different spellings and no common ID. Which AWS Glue feature can link the duplicate records without custom matching code?"
    a: "The **FindMatches** machine learning transform. You label some example records, and it groups the rows that match.\nJob bookmarks only skip data that was already processed; they do not find duplicates."
    facts: [findmatches, read-less]
  - id: glue-130
    q: "Can an AWS Glue Python shell job use Flex execution to lower its price?"
    a: "No. Flex is offered only for Spark ETL jobs. Python shell saves money by running at 0.0625 DPU."
    trap: true
    facts: [flex-spark, python-size]
  - id: glue-131
    q: "An AWS Glue 5.0 Spark job runs for 20 seconds. How much time is billed?"
    a: "One minute. Billing is by the second, with a one-minute minimum on Glue 2.0 or later."
    facts: [billing]
  - id: glue-132
    q: "AWS Glue Data Catalog storage charges grow although the number of tables stays the same. What else counts?"
    a: "Partitions and table versions. Each one is a metadata object, and storage is billed above the first million objects."
    trap: true
    facts: [catalog-cost]
---
AWS Glue job sizing starts with the execution engine and the resource that limits the workload. A processing unit measures compute and memory; worker size determines how much each node receives.

### How it works

1. Choose Spark for distributed transformations or Python shell for a small script. Use Spark Streaming for a streaming script.
2. Match the worker to the bottleneck. G workers grow compute and memory together; R workers provide more memory per CPU.
3. Choose Standard for fast startup or Flex for non-urgent eligible work. Configure scaling and a timeout.
A job that is slow with busy executors and many waiting tasks can scale out. A job that fails on memory or skew points to a larger or R worker. Auto scaling removes idle workers and stops at the maximum you set.
4. Reduce input scans with bookmarks, pruning and column projection before adding capacity.

| Choice | Fits | Boundary |
|---|---|---|
| Python shell | Small Python scripts | No job bookmarks |
| G workers | General Spark transformations and joins | Compute and memory grow together |
| R workers | Memory-intensive Spark jobs | Higher memory-to-CPU ratio |
| Flex | Tests and loads without urgent deadlines | Spark ETL only; lower DPU-hour price; G.1X or G.2X, Glue 3.0 or later |

Jobs pay for DPU time by the second. The Data Catalog is priced apart from jobs, by stored metadata objects and requests.

### Exam cues

- If the question says a small Python script needs no Spark, think Python shell, because it offers fractional capacity.
- If the question says frequent memory failures, think R workers, because each M-DPU provides more memory.
- If the question says fast startup is essential, think Standard, because Flex targets non-urgent work.
- If the question says a job must finish by a fixed time, rule out Flex, because its start and completion times may vary.
- If the question says duplicate records without a shared key, think FindMatches, because it learns from labeled examples.

### Remember

- Standard DPU: 4 vCPUs and 16 GB; R M-DPU: 32 GB.
- Python shell capacity: 0.0625 or 1 DPU.
- Minimum billing: one minute for Spark jobs on Glue 2.0 or later.
- Data Catalog free tier: one million objects stored and one million requests a month.
- In December 2026, Glue 6.0 supports the managed balanced scaling profile for Spark ETL.
- Spark timeout defaults depend on version: 2880 minutes through Glue 4.0, 480 minutes from Glue 5.0.
- Streaming job timeout stays under seven days.
- In December 2026, Glue for Ray is closed to new customers.

> **Trap:** More memory and less input are different changes. Increasing worker size does not remove unnecessary scans.
