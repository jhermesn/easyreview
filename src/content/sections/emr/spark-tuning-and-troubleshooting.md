---
title: Tuning and troubleshooting Spark on EMR
level: associate
order: 50
facts:
  - id: local-logs
    text: "EMR keeps logs under /mnt/var/log on the nodes (step logs on the primary node, bootstrap logs on all nodes); S3 archiving keeps them after termination, and releases 6.8.0 and earlier do not save them during termination."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-debugging.html
  - id: step-files
    text: "An EMR step's controller log records step processing and load failures, while stderr contains the step's standard error output."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-manage-view-web-log-files.html
  - id: history
    text: "The persistent Spark History Server runs off-cluster and shows applications of terminated clusters for 30 days after they end; its YARN container-log links need cluster logging to S3."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/app-history-spark-UI.html
  - id: adaptive
    text: "Spark adaptive query execution on EMR uses runtime statistics to revise plans, including combining small shuffle partitions and changing suitable joins to broadcast joins."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark-performance.html
  - id: partitions
    text: "Increasing Spark shuffle partitions can help shuffle memory pressure, while excessive partitions add scheduling and data-exchange overhead."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/parallelize-tasks.html
  - id: dynamic-allocation
    text: "AWS recommends keeping Spark dynamic resource allocation enabled with EMR managed scaling; disabling it can cause cluster growth up to the configured maximum beyond workload needs."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-managed-scaling.html
  - id: s3-throttling
    text: "S3 can return 503 Slow Down while adapting to higher request rates; distributing requests across prefixes helps S3 scale in parallel."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html
  - id: executor-oom
    text: "Exit code 137 or 143 with 'Container killed by YARN for exceeding memory limits' means executor out of memory; raise spark.executor.memory or spark.executor.memoryOverhead."
    source: https://aws.amazon.com/blogs/big-data/reduce-amazon-emr-and-amazon-mwaa-debugging-time-with-custom-agent-skills/
  - id: max-resource
    text: "maximizeResourceAllocation sizes executors to the most a core node can give; AWS advises against it on clusters that also run other distributed applications such as HBase."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark-configure.html
  - id: fetch-failures
    text: "spark.stage.attempt.ignoreOnDecommissionFetchFailure, on by default in EMR, stops failed shuffle fetches from decommissioned nodes counting toward the consecutive-failure limit."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark-configure.html
  - id: bootstrap-failure
    text: "A bootstrap action returning nonzero fails its instance; if too many instances fail, EMR terminates the cluster."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-bootstrap.html
  - id: step-failure
    text: "A step's ActionOnFailure can be CONTINUE, CANCEL_AND_WAIT (cancel pending steps and wait) or TERMINATE_CLUSTER."
    source: https://docs.aws.amazon.com/emr/latest/APIReference/API_StepConfig.html
  - id: deploy-mode
    text: "With spark-submit in client mode the driver runs on the primary node and its output is in the EMR step logs; in cluster mode the output is in the logs of the first YARN container."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark-submit-step.html
cards:
  - id: emr-044
    q: "An Amazon EMR step fails before its application loads. Which step log is the first place to inspect?"
    a: "The controller log in the step's directory. It records processing and load-time stack traces; also inspect stderr for error output."
    facts: [local-logs, step-files]
  - id: emr-045
    q: "An Amazon EMR node fails during custom bootstrap setup. Where are its bootstrap logs?"
    a: "Under /mnt/var/log/bootstrap-actions/ on that node."
    facts: [local-logs]
  - id: emr-046
    q: "An Amazon EMR Spark cluster terminated yesterday. Which interface can still show its application history?"
    a: "The persistent Spark History Server. It is hosted off-cluster and retains history for 30 days after the application ends."
    facts: [history]
  - id: emr-047
    q: "Amazon EMR's persistent Spark UI opens, but its YARN container-log links do not work. Which logging prerequisite should be checked?"
    a: "Cluster logging to S3. The container-log links require it."
    facts: [history]
  - id: emr-048
    q: "A Spark job on Amazon EMR starts with many small shuffle partitions. Which optimization can combine them using runtime statistics?"
    a: "Adaptive query execution, specifically adaptive shuffle partition coalescing."
    facts: [adaptive]
  - id: emr-049
    q: "A Spark job on Amazon EMR is under shuffle memory pressure. Should the engineer minimize the partition count?"
    a: "No. More shuffle partitions can ease memory pressure, balanced against the overhead of too many tasks."
    facts: [partitions]
    trap: true
  - id: emr-050
    q: "An Amazon EMR Spark cluster grows excessively after dynamic resource allocation is disabled. What setting should be reconsidered?"
    a: "Re-enable Spark dynamic resource allocation with managed scaling. AWS warns that disabling it can lead to unnecessary cluster growth."
    facts: [dynamic-allocation]
  - id: emr-051
    q: "An Amazon EMR job increases S3 traffic sharply and sees 503 Slow Down responses. What does that response suggest?"
    a: "S3 is adapting to the higher request rate. Distributing requests across prefixes helps it scale in parallel."
    facts: [s3-throttling]
  - id: emr-074
    q: "An Amazon EMR Spark executor is killed by YARN for exceeding memory limits (exit code 137). What should be raised?"
    a: "Executor memory or spark.executor.memoryOverhead. The message points to the executor running out of memory."
    facts: [executor-oom]
  - id: emr-075
    q: "A failed Amazon EMR step should cancel the pending steps but keep the cluster available for investigation. Which ActionOnFailure value fits?"
    a: "CANCEL_AND_WAIT. CONTINUE would run the next step and TERMINATE_CLUSTER would shut the cluster down."
    facts: [step-failure]
  - id: emr-099
    q: "A Spark step on Amazon EMR runs in cluster mode, and its print output is missing from the step logs. Where is it?"
    a: "In the logs of the first YARN container, which holds the driver in cluster mode. In client mode it would be in the step logs."
    trap: true
    facts: [deploy-mode]
---
Troubleshooting Spark on Amazon EMR starts with the failed step and follows its application logs. Tuning then uses measured task, memory and shuffle behavior. A shuffle redistributes data between executors, the processes that run Spark tasks.

### How it works

1. Locate the step directory under `/mnt/var/log/hadoop/steps/`. Read `controller` for submission or load failures and `stderr` for errors.
2. Follow YARN container logs for application failures. Enable S3 logging so persistent UI links can reach them after node termination.
3. For setup failures, inspect bootstrap-action logs on the affected node; too many failed bootstraps terminate the cluster. Set each step's action on failure.
4. Use the persistent Spark History Server to inspect completed application stages. Compare shuffle and partition behavior before changing resources.
5. For memory kills, raise executor memory or overhead. Avoid `maximizeResourceAllocation` when other distributed applications share the cluster.
6. Adjust partitioning and enable adaptive query execution where appropriate. Keep Spark dynamic resource allocation enabled when using managed scaling.

| Evidence | Investigate |
| --- | --- |
| Step fails while loading | Step controller log |
| Setup script fails | Bootstrap-action logs |
| Heavy shuffle stage | Memory pressure and partition count |
| Container killed by YARN, exit code 137 | Executor memory and memory overhead |
| Failed fetches after nodes are decommissioned | Lost shuffle sources |
| S3 503 Slow Down | Growth in request rate and prefix distribution |

### Exam cues

- If the question says a cluster ended but Spark stages need inspection, think persistent History Server, because it is hosted outside the cluster.
- If the question says the Spark UI works but container links fail, think S3 logging, because those links require archived container logs.
- If the question says many small shuffle tasks, think adaptive coalescing, because runtime statistics can guide partition merging.
- If the question says driver output is missing from EMR step logs, think cluster mode, because the driver then writes to a YARN container log.

### Remember

- Persistent history remains available for 30 days after the application ends.
- EMR 6.8.0 and earlier do not save logs to S3 during cluster termination.
- Failed fetches from decommissioned nodes do not count toward the consecutive-failure limit by default.
- Step failure actions: CONTINUE, CANCEL_AND_WAIT, TERMINATE_CLUSTER.

> **Trap:** More partitions can ease memory pressure, but excessive partitions add overhead. Use the Spark UI to choose the change.
