---
title: Joins and data skew
level: associate
order: 40
facts:
  - id: skew
    text: "Spark data skew is uneven partition data that makes some tasks take much longer and delays the whole job."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-shuffles.html
  - id: diagnosis
    text: "Spark UI task timelines and duration percentiles reveal skew when maximum task duration and processed data greatly exceed most tasks."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-shuffles.html
  - id: broadcast
    text: "A Spark broadcast hash join copies the small side to workers and joins it with local partitions of the large side without a join shuffle; the small side must fit executor memory."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-shuffles.html
  - id: sort-merge
    text: "A Spark sort-merge join distributes both tables by join key, sorts them and merges matching rows; it suits large-table joins."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-shuffles.html
  - id: key-choice
    text: "Low-cardinality Spark join keys can distribute data poorly; a higher-cardinality or composite key can help when application semantics allow it."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-shuffles.html
  - id: adaptive-skew
    text: "Spark Adaptive Query Execution can divide skewed sort-merge join work into smaller tasks and replicate data where needed."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/key-topics-apache-spark.html
  - id: bucketing
    text: "Spark bucketing pre-distributes and sorts intermediary tables on join keys to reduce repeated shuffle and sort costs for recurring joins."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-shuffles.html
  - id: forced-single-task
    text: "AWS Glue profiling shows that coalesce(1) can leave one executor doing output work while others sit idle; input file grouping can distribute this work."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-profile-debug-straggler.html
  - id: redshift-key
    text: "Redshift distribution-key selection should consider cardinality after filtering; a narrow date filter can concentrate work on a few slices even when the full table is well distributed."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-best-dist-key.html
  - id: salting
    text: "Salting adds a random prefix to the skewed key values so their rows spread across more partitions, and the prefix is removed after processing."
    source: https://aws.amazon.com/blogs/big-data/detect-and-handle-data-skew-on-aws-glue/
  - id: skew-oom
    text: "Skewed partition sizes and unoptimized joins can cause Spark executor out-of-memory errors in AWS Glue."
    source: https://aws.amazon.com/blogs/big-data/optimize-memory-management-in-aws-glue/
  - id: write-sharding
    text: "DynamoDB write sharding spreads a hot partition key by adding a random or calculated suffix, but reading all items for the original key then means querying every suffix."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html
  - id: time-keys
    text: "A DynamoDB partition key made from a rounded creation date spreads load badly, because all new items of a day go to one partition key value."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-uniform-load.html
  - id: even-repartition
    text: "Spark repartition(N) shuffles the data into N partitions of about equal size, which avoids skew but costs more than coalesce(N)."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/parallelize-tasks.html
  - id: split-hot-keys
    text: "When the skewed keys are known, a Glue job can process the other keys on their own and handle the skewed keys separately."
    source: https://aws.amazon.com/blogs/big-data/detect-and-handle-data-skew-on-aws-glue/
  - id: time-series
    text: "In a time series workload the current period usually receives the most reads and writes, and older periods receive little."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-time-series.html
cards:
  - id: data-engineering-025
    q: "An AWS Glue Spark join has one task far slower than the median and much more input for that task. What should be investigated?"
    a: "Data skew. Compare task data sizes and duration percentiles in the Spark UI."
    facts: [skew, diagnosis]
  - id: data-engineering-026
    q: "An AWS Glue Spark job joins a large dataset to a small reference table that fits executor memory. Which join can avoid a join shuffle?"
    a: "A broadcast hash join. Each worker receives the small table and joins it locally to large-side partitions."
    facts: [broadcast]
  - id: data-engineering-027
    q: "An AWS Glue Spark join has two large inputs that do not fit as a broadcast side. Which join strategy fits?"
    a: "Sort-merge join. It redistributes both inputs by key and sorts them before merging."
    facts: [broadcast, sort-merge]
  - id: data-engineering-028
    q: "An AWS Glue Spark join uses a key with very few distinct values. What key-design change may reduce uneven partition loads?"
    a: "A higher-cardinality or composite join key, if it preserves the required matching semantics."
    facts: [key-choice]
  - id: data-engineering-029
    q: "Which AWS Glue Spark feature can split skewed sort-merge join work using runtime information?"
    a: "Adaptive Query Execution's skew join optimization. It splits skewed work and can replicate data where needed."
    facts: [adaptive-skew]
  - id: data-engineering-030
    q: "An AWS Glue Spark pipeline repeatedly joins large tables on the same key. What stored layout can reduce repeated sorting and shuffling?"
    a: "Bucketed intermediary tables, pre-distributed and sorted on the join keys."
    facts: [bucketing]
  - id: data-engineering-031
    q: "An AWS Glue Spark output stage follows coalesce(1). Will adding idle executors make that single output task parallel?"
    a: "No. Remove the forced single-task bottleneck; Glue file grouping can distribute consolidation work."
    trap: true
    facts: [forced-single-task]
  - id: data-engineering-071
    q: "One customer ID holds most rows of an AWS Glue Spark join, so one task runs far longer. More workers were added without effect. What key technique helps?"
    a: "Salting. A random prefix spreads the hot key over more partitions."
    facts: [salting, skew]
  - id: data-engineering-072
    q: "An Amazon DynamoDB table throttles writes on one hot partition key value. What design spreads them, and what does it cost on reads?"
    a: "Write sharding with a key suffix. Reading everything for that value means querying all suffixes and merging."
    facts: [write-sharding]
  - id: data-engineering-100
    q: "A dataset was evenly spread at first, but traffic grew and it is keyed by month. Why do tasks on the newest month now run longest?"
    a: "The key follows time, so all new rows go to the newest value, which is also the most used. Add a second attribute to the key, or shard it."
    facts: [time-keys, time-series, key-choice, write-sharding]
  - id: data-engineering-101
    q: "An AWS Glue Spark stage reads partitions of very unequal size and no join is involved. Which operation evens them out, and what does it cost?"
    a: "repartition(N). It spreads records about equally but shuffles the data. coalesce is cheaper, but it only merges partitions."
    facts: [even-repartition]
---
Skew leaves a small number of tasks carrying much more work than their peers. Diagnose the partition imbalance before choosing a join strategy or increasing capacity.

### How it works

1. Compare task durations and input sizes in Spark UI. A slow maximum far above the median suggests skew.
2. Check whether one side fits executor memory. Broadcast it when appropriate; use sort-merge for two large inputs.
3. For skewed sort-merge joins, consider Adaptive Query Execution. It can split the overloaded work.
4. Salt a hot key so its rows spread over more partitions. Skewed partitions can also run executors out of memory.
5. Review join-key cardinality and recurring join layouts. Composite keys must preserve the application's matching rules; bucketing helps repeated joins on the same keys.

| Approach | When it fits | Limitation |
|---|---|---|
| Broadcast hash join | One small side fits executor memory | Copies that side to workers |
| Sort-merge join | Two large inputs | Redistribution and sorting cost |
| Bucketing | Recurring joins on stable keys | Requires prepared intermediary tables |
| Salting | A few hot key values | Extra key handling before and after |
| repartition(N) | Uneven partitions, no single hot key | Full shuffle |
| Separate path for hot keys | The few skewed keys are known | Two code paths to combine |
| DynamoDB write sharding | Hot partition key on writes | Reads must query every suffix |

### Exam cues

- If the question says one task reads much more data than its peers, think skew, because partitions have unequal loads.
- If the question says one small join side fits in memory, think broadcast, because it avoids redistributing the large side for that join.
- If the question says one output task after coalesce(1), think forced serialization, because other executors cannot share that task.
- If the question says the newest date partition is much larger or busier than the rest, think a time-based key, because new data always lands on the current value.
- If the question says uneven partitions without a join, think repartition, because it spreads records about equally.

### Remember

- Cardinality means the number of distinct key values.
- Check skew after filtering, including when choosing Redshift distribution keys.
- The same idea applies outside Spark: add variety to a hot key.
- More workers alone do not divide a forced single output task.

> **Trap:** A small table name or low row count does not establish broadcast suitability. The side being copied must fit executor memory.
