---
title: "Parallelism, scaling and operations"
level: associate
order: 20
facts:
  - id: allocation
    text: "Managed Service for Apache Flink allocates application KPUs as Parallelism divided by ParallelismPerKPU and charges one additional KPU for orchestration."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/how-scaling.html
  - id: task-density
    text: "ParallelismPerKPU defaults to 1 and has a maximum of 8; a higher value can improve utilization when tasks block on I/O."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/how-scaling.html
  - id: autoscaling
    text: "Autoscaling, on by default, doubles parallelism when CPU stays at 75 percent or more for 15 minutes and halves it below 10 percent for six hours, never below the configured Parallelism."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/how-scaling-auto.html
  - id: scaling-control
    text: "Autoscaling causes application downtime; to avoid it, disable it and set parallelism yourself, or use scheduled or custom-metric scaling for other triggers."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/how-scaling-auto.html
  - id: lag
    text: "The Kinesis connector millisBehindLatest metric indicates how far the consumer is behind the stream head; zero means caught up and -1 means no reported value yet."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/metrics-dimensions.html
  - id: backpressure
    text: "An underprovisioned destination can cause backpressure in a Flink application; check external dependency capacity when diagnosing throughput."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/performance-improving.html
  - id: state-growth
    text: "Rising lastCheckpointDuration and lastCheckpointSize can indicate unbounded state from long windows, retained data or missing TTL; after TTL, incremental checkpoints may stay large until RocksDB compaction."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/troubleshooting-rt-stateleaks.html
  - id: max-parallelism
    text: "A Flink job cannot scale beyond its lowest operator maxParallelism; changing maxParallelism prevents restoration from snapshots taken with the old value."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/how-scaling.html
  - id: update-snapshot
    text: "A parallelism change through UpdateApplication is an application update; when SnapshotsEnabled is true, the service takes a system snapshot."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/how-scaling.html
  - id: studio-deploy
    text: "A Managed Flink Studio notebook can be promoted into a continuously running non-interactive stream-processing application."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/how-notebook.html
  - id: source-idle
    text: "Source subtasks each read one or more shards or partitions, so parallelism above that count leaves some source subtasks idle."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/best-practices.html
  - id: operator-ids
    text: "Set explicit, stable IDs on all operators: Flink uses them to match saved state, and an ID mismatch can stop a job from starting from a snapshot."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/best-practices.html
  - id: app-role
    text: "Each application has an IAM role that it uses to reach its dependent resources, such as the S3 object with its code, its source streams and its sinks."
    source: https://docs.aws.amazon.com/managed-flink/latest/java/get-started-exercise.html
cards:
  - id: managed-service-for-apache-flink-008
    q: "A Managed Service for Apache Flink application has Parallelism=16 and ParallelismPerKPU=4. How many KPUs are allocated and charged?"
    a: "Four KPUs for the application, plus one charged orchestration KPU, for five total."
    facts: ["allocation"]
  - id: managed-service-for-apache-flink-009
    q: "Managed Service for Apache Flink tasks spend much of their time waiting on I/O. Which task-density setting can improve utilization?"
    a: "Increase ParallelismPerKPU, up to 8. More tasks can share a KPU while others wait on I/O."
    facts: ["task-density"]
  - id: managed-service-for-apache-flink-010
    q: "Managed Service for Apache Flink heap usage rises while CPU stays below its scale-up threshold. Must CPU-based autoscaling add KPUs?"
    a: "No. Automatic scale-up follows CPU, at 75 percent or more for 15 minutes."
    facts: ["autoscaling"]
    trap: true
  - id: managed-service-for-apache-flink-012
    q: "A Managed Service for Apache Flink application slows while its destination is throttled. What should be checked before adding source processing capacity?"
    a: "Destination capacity. An underprovisioned sink can cause backpressure."
    facts: ["backpressure"]
  - id: managed-service-for-apache-flink-013
    q: "Managed Service for Apache Flink checkpoint size and duration keep growing. Which state settings deserve attention?"
    a: "Window length, retained data and state TTL. Unbounded state can grow checkpoints and slow them."
    facts: ["state-growth"]
  - id: managed-service-for-apache-flink-014
    q: "After enabling state TTL, a Managed Service for Apache Flink incremental checkpoint remains large. Does that prove TTL failed?"
    a: "No. Checkpoint size can remain high until RocksDB compaction removes expired state."
    facts: ["state-growth"]
    trap: true
  - id: managed-service-for-apache-flink-015
    q: "A Managed Service for Apache Flink source has maxParallelism=16 and the sink has 8. Can the stateful job scale to parallelism 12?"
    a: "No. The lowest operator maxParallelism limits the job to 8."
    facts: ["max-parallelism"]
    trap: true
  - id: managed-service-for-apache-flink-017
    q: "A Managed Service for Apache Flink Studio query must become a continuous production application. Must it stay interactive?"
    a: "No. Deploy the notebook as an application that runs continuously without interactive input."
    facts: ["studio-deploy"]
    trap: true
  - id: managed-service-for-apache-flink-018
    q: "A Managed Service for Apache Flink job reads a 4-shard stream with parallelism 16. Why do most source subtasks do nothing?"
    a: "Each source subtask reads whole shards, so only 4 have one. Raising parallelism does not speed up that source."
    facts: ["source-idle"]
    trap: true
  - id: managed-service-for-apache-flink-019
    q: "A Managed Service for Apache Flink application fails to start from its snapshot after a code change, with an operator ID mismatch. What prevents this?"
    a: "Set explicit, stable IDs on all operators so saved state maps to them."
    facts: ["operator-ids"]
  - id: managed-service-for-apache-flink-025
    q: "An Amazon Managed Service for Apache Flink application starts but gets access denied on its source stream. Which permissions do you check?"
    a: "The policy of the **IAM role of the application**.\nThe application uses that role, not the permissions of the developer, to read sources and write to sinks."
    facts: [app-role]
---
Managed Service for Apache Flink scaling controls both task concurrency and available compute. Diagnose the bottleneck before changing either: a slow destination or growing state can limit throughput even when more tasks are available. State is data kept between records; time to live (TTL) limits how long that state remains useful.

### How it works

1. Set `Parallelism` for concurrent tasks and `ParallelismPerKPU` for task density. Divide them to find application KPUs, then include the charged orchestration KPU.
2. Increase task density for blocking I/O. Automatic scale-up follows sustained CPU usage, so diagnose heap pressure and downstream throttling separately.
3. Use connector lag and checkpoint metrics to narrow the cause.

| Signal | Investigate | Response |
| --- | --- | --- |
| Rising `millisBehindLatest` | Consumer progress behind the Kinesis head | Locate the processing bottleneck |
| Backpressure with destination throttling | External sink capacity | Provision the dependency for required throughput |
| Rising checkpoint size and duration | Long windows or retained state | Remove unused state and set suitable TTL |

4. Check every operator's `maxParallelism` before scaling. Changing that limit prevents restoring snapshots taken with its previous value.
5. Give operators stable IDs so state can be restored. With snapshots enabled, a parallelism update takes a system snapshot. Studio exploration can also be promoted to a continuous application.

### Exam cues

- If the question says many tasks wait on I/O, think higher `ParallelismPerKPU`, because task sharing can improve utilization.
- If the question says the sink is throttled, think dependency capacity, because downstream bottlenecks cause backpressure.
- If the question says TTL did not immediately reduce checkpoint size, think RocksDB compaction, because incremental checkpoint cleanup can be delayed.
- If the question says a Flink application cannot read its stream or S3 file, think the IAM role of the application, because it makes all calls to other services with that role.

### Remember

- Application KPUs = `Parallelism / ParallelismPerKPU`, plus one charged orchestration KPU.
- `ParallelismPerKPU` defaults to 1 and supports up to 8.
- Autoscaling: up at 75 percent CPU or more for 15 minutes, down below 10 percent for six hours. It causes downtime.
- `millisBehindLatest`: zero means caught up; -1 means no reported value.
- Autoscaling never goes below the configured `Parallelism`.
- Parallelism above the shard or partition count leaves source subtasks idle.
- The application role needs access to the code in S3, the sources and the sinks.

> **Trap:** Raising parallelism beyond an operator's `maxParallelism` cannot solve a throughput problem. A manual update above the job limit fails to start.
