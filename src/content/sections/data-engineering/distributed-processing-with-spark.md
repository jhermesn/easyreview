---
title: Distributed processing with Spark
level: associate
order: 30
facts:
  - id: driver
    text: "The Spark driver creates execution plans, schedules work on executors and manages task progress and recovery."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/key-topics-apache-spark.html
  - id: partition-tasks
    text: "Spark creates one task per RDD partition in a stage, with one concurrent task per executor vCPU core by default."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/parallelize-tasks.html
  - id: lazy
    text: "Spark transformations build a deferred plan that actions such as write, count and collect execute; shuffles, which redistribute records between partitions, divide a job into stages."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/key-topics-apache-spark.html
  - id: repartition
    text: "Spark repartition can increase parallelism and redistribute records through a shuffle; coalesce merges partitions at lower cost when reducing their number."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/parallelize-tasks.html
  - id: cache-reuse
    text: "Spark cache or persist can reuse repeated DataFrame calculations in executor memory or on disk; unpersist releases cached data when reuse ends."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-shuffles.html
  - id: adaptive
    text: "Spark Adaptive Query Execution uses runtime statistics to merge small shuffle partitions, change join strategies and optimize skewed joins."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/key-topics-apache-spark.html
  - id: collect-risk
    text: "Spark collect returns all computed results to the driver, which can run out of memory; unnecessary actions can also repeat calculations and shuffles."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-shuffles.html
  - id: shuffle
    text: "Joins and grouping can shuffle data through network transfers and executor disk, which spill can exhaust; selecting needed columns and filtering rows before a join reduces that work."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-shuffles.html
  - id: mapreduce
    text: "Hadoop MapReduce reads and writes disk at every step, while Spark processes in memory and reuses cached data, which speeds iterative work such as machine learning."
    source: https://aws.amazon.com/what-is/apache-spark/
  - id: lineage
    text: "Spark tracks dependencies between RDDs as a directed acyclic graph, which lets it recompute a lost partition."
    source: https://aws.amazon.com/blogs/machine-learning/distributed-inference-using-apache-mxnet-and-apache-spark-on-amazon-emr/
  - id: udf
    text: "Spark built-in functions run in the executor JVM, while Python UDFs add serialization between the JVM and Python; Scala or Java UDFs and Arrow-based UDFs reduce that cost."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-user-defined-functions.html
  - id: glue-languages
    text: "AWS Glue Spark job scripts are written in Python or Scala, and Glue also offers Python shell jobs that run a Python script."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job.html
  - id: hadoop-parts
    text: "Hadoop combines HDFS for storage, YARN to schedule jobs and manage cluster resources, and MapReduce, whose map tasks emit key-value pairs that reduce tasks aggregate."
    source: https://aws.amazon.com/what-is/hadoop/
  - id: spark-on-yarn
    text: "Spark has no storage system of its own; on Hadoop it uses YARN to share the cluster with other engines."
    source: https://aws.amazon.com/what-is/apache-spark/
  - id: libraries
    text: "Spark includes libraries on one engine: Spark SQL, MLlib for machine learning, Spark Streaming for streams and GraphX for graphs."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark.html
  - id: output-files
    text: "When Spark writes a dataset, each partition can create a file in each table partition, so many Spark partitions can mean many small files; coalesce, or repartition on the table's partition columns, before the write reduces them."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/parallelize-tasks.html
  - id: mllib
    text: "Spark MLlib is a library of algorithms for machine learning at scale, such as classification, regression and clustering; a trained model can be saved and used in another pipeline."
    source: https://aws.amazon.com/what-is/apache-spark/
diagrams:
  - id: spark-tasks
    title: The driver schedules partition work
    width: 760
    height: 280
    nodes:
      - { id: driver, label: Driver, sub: Plans and schedules, x: 20, y: 105, w: 200, h: 70, tone: mgmt }
      - { id: first, label: Executor, sub: Tasks for partitions, x: 380, y: 25, w: 260, h: 70, tone: compute }
      - { id: second, label: Executor, sub: Tasks for partitions, x: 380, y: 185, w: 260, h: 70, tone: compute }
    edges:
      - { from: driver, to: first, step: 1 }
      - { from: driver, to: second, step: 2 }
    steps:
      - The driver assigns partition tasks to an executor.
      - Other executors run assigned tasks in parallel when partitions and cores are available.
    facts: [driver, partition-tasks]
cards:
  - id: data-engineering-017
    q: "In an AWS Glue Spark job, which process plans execution and which processes run partition tasks?"
    a: "The driver plans and schedules; executors run the tasks."
    facts: [driver, partition-tasks]
  - id: data-engineering-018
    q: "An AWS Glue Spark script defines transformations but produces no output. What operation triggers the deferred computation?"
    a: "An action, such as write or count. Transformations alone build a deferred plan."
    facts: [lazy]
  - id: data-engineering-019
    q: "An AWS Glue Spark stage has one partition and many idle executor cores. Does adding workers create more tasks for that stage?"
    a: "No. Tasks correspond to partitions. Repartition the loaded data to expose more parallel work."
    trap: true
    facts: [partition-tasks, repartition]
  - id: data-engineering-020
    q: "An AWS Glue Spark job needs fewer partitions without paying to rebalance records evenly. Which operation fits?"
    a: "coalesce. It merges partitions at lower cost than a repartition shuffle."
    facts: [repartition]
  - id: data-engineering-021
    q: "An AWS Glue Spark workflow reuses the same expensive DataFrame in several calculations. How can it avoid repeated computation?"
    a: "Persist or cache the reused DataFrame, then unpersist it when reuse ends."
    facts: [cache-reuse]
  - id: data-engineering-022
    q: "An AWS Glue Spark query needs to adjust join strategy and merge small shuffle partitions using observed sizes. Which feature fits?"
    a: "Adaptive Query Execution. It reoptimizes execution using runtime statistics."
    facts: [adaptive]
  - id: data-engineering-023
    q: "An AWS Glue Spark collect action fails despite spare memory on other executors. Which process receives all results?"
    a: "The driver. collect gathers results there and can exhaust its memory."
    trap: true
    facts: [collect-risk]
  - id: data-engineering-068
    q: "An AWS Glue Spark executor fails and a partition is lost. How can Spark rebuild it without a stored replica?"
    a: "It recomputes it from lineage: the graph of dependencies that produced the partition."
    facts: [lineage]
  - id: data-engineering-069
    q: "An iterative machine learning workload on Amazon EMR reuses the same data many times. Why pick Spark over Hadoop MapReduce?"
    a: "Spark works in memory and reuses cached data; MapReduce reads and writes disk at every step."
    facts: [mapreduce]
  - id: data-engineering-070
    q: "A PySpark job on AWS Glue is slow in a Python UDF that only upper-cases a column. What is the first fix?"
    a: "Use the Spark built-in function. It runs in the JVM and avoids Python serialization."
    facts: [udf]
  - id: data-engineering-104
    q: "An AWS Glue Spark job writes thousands of tiny files to Amazon S3. What change in the script gives fewer, larger files?"
    a: "Reduce the partitions with coalesce or repartition before the write. Fewer partitions give fewer output files."
    facts: [output-files]
  - id: data-engineering-105
    q: "In a Hadoop cluster on Amazon EMR, what does each part do: HDFS, YARN, MapReduce?"
    a: "HDFS stores the data, YARN schedules jobs and manages resources, and MapReduce processes the data. Spark can replace MapReduce and still run on YARN."
    facts: [hadoop-parts, spark-on-yarn]
  - id: data-engineering-106
    q: "One Amazon EMR application needs SQL queries, model training and graph analysis on the same data. Which engine has libraries for all three?"
    a: "Apache Spark: Spark SQL, MLlib and GraphX run on the same engine."
    facts: [libraries]
  - id: data-engineering-108
    q: "A clustering model must be trained on Amazon EMR with data far too large for one machine, and the team already uses Spark. Which library fits?"
    a: "**Spark MLlib**. It includes clustering, classification and regression algorithms that run at scale.\nSpark SQL queries the data and GraphX is for graphs."
    facts: [mllib, libraries]
---
Spark divides datasets into partitions and runs their tasks across executors. The driver coordinates the work. A resilient distributed dataset, or RDD, is Spark's abstraction for a partitioned collection.

### How it works

1. Transformations build a lazy plan. An action starts computation.
2. The driver schedules a task for each partition in a stage. Executor cores determine how many tasks can run concurrently.
3. Shuffles redistribute records between partitions and separate stages. Joins and grouping can add network transfers and intermediate disk files. Lineage lets Spark recompute a lost partition.
4. Reduce data before joins and reuse expensive intermediate results when several calculations need them.
5. Let Adaptive Query Execution adjust the plan using runtime statistics.

| Operation | Fit | Cost or limit |
|---|---|---|
| repartition | Increase parallelism or rebalance records | Shuffles data |
| coalesce | Merge partitions | Lower-cost reduction |
| cache or persist | Reuse calculations | Holds executor memory or disk resources |
| collect | Return results to the driver | Can exhaust driver memory |

### Exam cues

- If the question says a PySpark job is slow in custom Python functions, think built-in functions, because they avoid JVM to Python serialization.
- If the question says iterative processing over the same data, think Spark over MapReduce, because it reuses data in memory.
- If the question says many cores but few tasks, think partition count, because available cores cannot manufacture more partition tasks.
- If the question says repeated DataFrame work, think persist, because it avoids repeating the calculation.
- If the question says reduce shuffle traffic, think filter and select before joining, because fewer rows and columns need redistribution.
- If the question says a Spark write leaves many small files, think coalesce before the write, because each Spark partition can create its own files.
- If the question says what assigns cluster resources in Hadoop, think YARN, because HDFS only stores and MapReduce only processes.

### Remember

- A stage has one task per partition.
- Executors run one concurrent task per vCPU core by default.
- An action starts deferred computation.
- Spark can spill shuffle data to disk.
- Glue Spark scripts are Python or Scala; Python shell jobs run plain Python.
- Spark libraries: Spark SQL, MLlib, Spark Streaming and GraphX.

> **Trap:** More executor memory does not make collect safe for an arbitrarily large result. The driver receives the collected data.
