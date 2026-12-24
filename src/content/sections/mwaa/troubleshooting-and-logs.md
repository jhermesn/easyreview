---
title: Troubleshooting and logs
level: associate
order: 20
facts:
  - id: log-groups
    text: "MWAA creates a CloudWatch log group for each enabled type (DAG processing, scheduler, task, webserver, worker); a level of INFO, WARNING, ERROR or CRITICAL includes that severity and higher."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/monitoring-airflow.html
  - id: requirements-log
    text: MWAA dependency installation can be inspected in the scheduler log group's requirements_install_ip stream.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/monitoring-airflow.html
  - id: compatible-packages
    text: AWS recommends testing MWAA dependencies locally, pinning package versions and using constraints matching the environment's Airflow and Python versions.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html
  - id: parsing-timeout
    text: MWAA DAG import and file-processing timeouts can prevent DAGs from loading; DAG processing logs and parsing metrics help diagnose these delays.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/best-practices-tuning.html
  - id: concurrency-limits
    text: MWAA task concurrency is constrained by worker task slots, pools, DAG concurrency and global parallelism, so extra worker capacity alone may not remove a queue.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/best-practices-tuning.html
  - id: resource-pressure
    text: MWAA workers accept tasks up to their configured concurrency even without enough resources; reducing celery.worker_autoscale values gives resource-intensive tasks more capacity each.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/best-practices-tuning.html
  - id: lost-worker
    text: For Airflow 3 tasks failing without logs, WorkerLostError in MWAA worker logs can indicate an unexpectedly terminated worker process; fixed minimum and maximum task-pool concurrency is a documented remedy.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/t-apache-airflow-202.html
  - id: missing-task-logs
    text: "For missing task logs, check INFO task logging, execution-role log permissions, task resources and Python dependencies, and remove any queue argument set in DAG default arguments."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/t-cloudwatch-cloudtrail-logs.html
  - id: public-worker-route
    text: In MWAA Airflow 3 public webserver mode, workers need internet access to report task state; Airflow 3.2.1 or later can use combined access mode for private worker communication.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html
  - id: scheduler-heartbeat
    text: A stale MWAA scheduler heartbeat can accompany missing DAGs and unscheduled tasks; check scheduler load, dependency failures and metadata-database network access.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/t-apache-airflow-202.html
  - id: stuck-creating
    text: "An environment stuck in Creating calls for checking VPC networking: a self-referencing security group rule (or HTTPS 443 and TCP 5432), and for private routing no subnet route to a NAT device or internet gateway."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/t-create-update-environment.html
  - id: airflow-metrics
    text: "MWAA publishes Airflow metrics to CloudWatch, including QueuedTasks, RunningTasks, SchedulerHeartbeat and ImportErrors for DAG imports."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/access-metrics-cw.html
  - id: failure-callback
    text: "An Airflow on_failure_callback function runs when a task fails; it receives the task context, such as the DAG ID and task ID, and can publish them to an Amazon SNS topic."
    source: https://aws.amazon.com/cn/blogs/china/amazon-mwaa-hands-on-sharing-monitoring-alarm-based-on-task-granularity/
  - id: notifiers
    text: "From Airflow 2.6, notifiers are reusable classes that send a message, for example to Amazon SNS, when a task or a DAG run changes state."
    source: https://aws.amazon.com/blogs/big-data/introducing-apache-airflow-version-2-6-3-support-on-amazon-mwaa/
  - id: serverless-callback
    text: "MWAA Serverless does not support on_failure_callback."
    source: https://docs.aws.amazon.com/mwaa/latest/mwaa-serverless-userguide/supported-airflow-parameters.html
  - id: cloudtrail-scope
    text: "CloudTrail captures events on the MWAA console and calls to the MWAA API, so it shows who changed an environment."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/monitoring-cloudtrail.html
  - id: callback-role
    text: "MWAA calls other AWS services with the execution role of the environment, so publishing to SNS needs a permission in that role."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html
cards:
  - id: mwaa-012
    q: Amazon MWAA task logging is set to ERROR. Will it include INFO messages needed for routine task diagnosis?
    a: No. ERROR includes ERROR and CRITICAL messages. Enable INFO to include informational messages and all higher severities.
    trap: true
    facts: [log-groups]
  - id: mwaa-013
    q: An Amazon MWAA requirements update fails. Where can the operator inspect installation errors, and how should package compatibility be controlled?
    a: Inspect requirements_install_ip in the scheduler log group. Test locally with matching Airflow and Python constraints and pinned package versions.
    facts: [requirements-log, compatible-packages]
  - id: mwaa-014
    q: An Amazon MWAA DAG does not appear and DAG processing logs show import timeouts. Which part of execution needs investigation?
    a: DAG parsing and import processing. A DAG can fail to load before any task is scheduled.
    facts: [parsing-timeout]
  - id: mwaa-015
    q: Amazon MWAA has spare workers but tasks remain queued. What limits should be inspected before adding more workers?
    a: Pool slots, DAG concurrency, global parallelism and worker task slots. Any of these can constrain runnable task concurrency.
    facts: [concurrency-limits]
  - id: mwaa-016
    q: Resource-intensive Amazon MWAA tasks fail while each worker accepts many simultaneous tasks. Which setting can reduce per-worker contention?
    a: Lower celery.worker_autoscale task concurrency. Workers can accept their configured number of tasks even when resources are insufficient.
    facts: [resource-pressure]
  - id: mwaa-017
    q: An Amazon MWAA Airflow 3 task fails without task logs and worker logs show WorkerLostError. Does this prove that the Python task raised an application exception?
    a: No. It can indicate unexpected termination of the worker process. Inspect worker lifecycle and task-pool concurrency.
    trap: true
    facts: [lost-worker]
  - id: mwaa-019
    q: Amazon MWAA Airflow 3 uses a public webserver, but workers have no internet route and cannot report task state. What supported network option avoids that public worker path?
    a: On Airflow 3.2.1 or later, use combined public and private access so workers reach the webserver through a private endpoint.
    facts: [public-worker-route]
  - id: mwaa-020
    q: An Amazon MWAA scheduler heartbeat is stale and new tasks are not scheduled. What should be investigated beyond the DAG's task code?
    a: Scheduler load, dependency installation and network access to the metadata database. These can stop scheduling before task execution.
    facts: [scheduler-heartbeat]
  - id: mwaa-022
    q: "A new Amazon MWAA environment stays in the Creating state. Which part of the setup should be checked first?"
    a: "VPC networking: the security group needs a self-referencing rule (or ports 443 and 5432), and the subnet routes must match public or private routing."
    facts: [stuck-creating]
  - id: mwaa-023
    q: "An Amazon MWAA team wants CloudWatch alarms for a growing task backlog, a silent scheduler and broken DAG files. Which metrics fit?"
    a: "QueuedTasks, SchedulerHeartbeat and ImportErrors. RunningTasks shows what is executing alongside the backlog."
    facts: [airflow-metrics]
  - id: mwaa-026
    q: "A team wants a message with the DAG and task name each time a task fails in a provisioned Amazon MWAA environment. What does it add?"
    a: "An **`on_failure_callback`** that publishes to an Amazon SNS topic.\nIt receives the task context. The execution role needs permission to publish to the topic."
    facts: [failure-callback, notifiers, callback-role]
  - id: mwaa-027
    q: "Can AWS CloudTrail show why a task inside an Amazon MWAA DAG failed?"
    a: "No. CloudTrail records MWAA **console and API activity**.\nFor a task failure, use the task logs or an Airflow failure callback."
    trap: true
    facts: [cloudtrail-scope, failure-callback]
---
MWAA failures can occur before a task starts, inside a worker or while writing logs. Match the symptom to the component so that a missing log is not mistaken for proof that nothing ran.

### How it works

1. Enable the relevant CloudWatch log types and choose a severity that includes the evidence you need. INFO includes the higher severities; ERROR excludes routine INFO messages.
2. For a missing DAG, inspect DAG processing and import timeouts. For a package update failure, inspect the scheduler's requirements installation stream and reproduce dependency resolution locally with matching constraints.
3. For queued tasks, inspect worker slots, pools, DAG concurrency and parallelism. For resource-intensive tasks, reduce per-worker concurrency so each task has more capacity.
4. For a task without logs, inspect worker errors and log permissions. WorkerLostError can indicate process termination; a queue argument in DAG defaults is another documented cause to check.
5. If an environment stays in Creating, check security group rules and subnet routes. Watch QueuedTasks, RunningTasks, SchedulerHeartbeat and ImportErrors in CloudWatch.
6. For an Airflow 3 worker unable to report task state, inspect its webserver route. Public mode needs internet connectivity; combined mode on Airflow 3.2.1 or later provides a private worker path.

| Symptom | Evidence to inspect | Response |
|---|---|---|
| Environment stuck in Creating | Security group and subnet routes | Fix the VPC networking |
| DAG absent | DAG processing logs and parsing metrics | Investigate imports and processing timeouts |
| Package installation fails | Scheduler requirements_install_ip stream | Match constraints and pin compatible packages |
| Tasks queued despite spare workers | Pools and concurrency settings | Remove the actual scheduling constraint |
| Heavy tasks fail under concurrency | Worker resource pressure | Lower task concurrency per worker |
| Airflow 3 task fails with WorkerLostError | Worker logs | Investigate process termination and task-pool sizing |
| Missing task logs | Logging settings and execution role | Confirm INFO logging and log permissions |
| A task fails and people must know | `on_failure_callback` or a notifier | Publish the task context to SNS |
| Scheduler stops scheduling | Heartbeat, dependencies and network access | Investigate scheduler health |

### Exam cues

- If the question says extra workers did not clear a queue, think pools and concurrency, because worker count is only one execution constraint.
- If the question says a DAG fails before tasks run, think parsing and imports, because the scheduler must first load its definition.
- If the question says tasks disappear without application logs, think worker and logging evidence, because process termination and logging permissions can hide the failure.
- If the question says a package update breaks an environment, think installation logs and matching constraints, because installed packages must be compatible with Airflow and Python.
- If the question says notify the team with details of the failed task, think an Airflow failure callback to SNS, because the callback receives the task context.
- If the question says who changed or deleted an environment, think CloudTrail, because it records calls to the MWAA API.

### Remember

- Log types are DAG processing, scheduler, task, webserver and worker.
- INFO includes INFO, WARNING, ERROR and CRITICAL.
- An enabled log group and successful log delivery are separate checks.
- Metrics to alarm on: QueuedTasks, SchedulerHeartbeat, ImportErrors.
- A stale heartbeat can signal a scheduler problem before tasks start.
- MWAA Serverless has no `on_failure_callback`.

> **Trap:** More workers cannot override a restrictive pool or DAG concurrency limit.

> **Trap:** Missing task logs do not prove an out-of-memory failure. Check logging, dependencies, queue settings and worker errors before assigning a cause.
