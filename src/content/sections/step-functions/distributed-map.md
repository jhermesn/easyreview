---
title: Distributed Map for large datasets
level: associate
order: 80
facts:
  - id: inline-mode
    text: A Map state runs in Inline mode by default, where iterations belong to the parent execution and its history, the input is a JSON array and at most 40 iterations run at once.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map.html#concepts-inline-vs-distributed-map
  - id: distributed-mode
    text: In Distributed mode each iteration runs as a child workflow execution with its own history, with up to 10,000 child executions in parallel.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map.html#concepts-map-process-modes
  - id: parent-standard
    text: Distributed mode works only in Standard workflows, and ExecutionType sets whether the child workflows are Standard or Express.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html#map-state-distributed-additional-fields
  - id: item-sources
    text: ItemReader can read an S3 object list, a CSV, JSON, JSON Lines or Parquet file, an Athena UNLOAD manifest or an S3 inventory.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-itemreader.html#itemreader-examples-map
  - id: batcher
    text: By default each item gets its own child execution; ItemBatcher gives each child a group of items, limited by item count, size in bytes (up to 256 KiB) or both.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-itembatcher.html#input-output-itembatcher-subfields
  - id: selector
    text: ItemSelector replaces each item's value with JSON you define before the item is passed to an iteration.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-itemselector.html
  - id: result-limit
    text: Without an S3 export the Map state returns the array of child results, and the execution fails with States.DataLimitExceeded if that output is over 256 KiB.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultwriter.html#input-output-resultwriter-exporting-to-S3
  - id: result-writer
    text: ResultWriter can export child results to S3 in separate files for succeeded, failed and pending executions, in a bucket in the same account and Region as the state machine.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultwriter.html#input-output-resultwriter-exporting-to-S3
  - id: child-type-trait
    text: "For Distributed Map iterations, Standard child workflows are idempotent, while Express ones are faster and cheaper but not idempotent."
    source: https://aws.amazon.com/step-functions/faqs/
  - id: express-limit
    text: An Express workflow can run for at most five minutes and uses an at-least-once model when started asynchronously.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html
  - id: default-tolerance
    text: The tolerated failure percentage and count let a Map Run survive failed items; the default percentage is zero, so one failed or timed out child fails the run.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html#maprun-fail-threshold
  - id: map-iam
    text: The state machine role needs states:StartExecution on its own state machine, plus access to the S3 data the Map reads and writes.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/iam-policies-eg-dist-map.html#iam-policy-run-dist-map
  - id: glue-etl
    text: AWS Glue is a serverless data integration service for preparing and combining data from multiple sources with ETL jobs.
    source: https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html
  - id: emr-frameworks
    text: Amazon EMR is a managed cluster platform for big data frameworks such as Apache Spark and Hadoop.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-what-is-emr.html
  - id: batch-jobs
    text: AWS Batch provisions compute and runs batch computing jobs of any scale.
    source: https://docs.aws.amazon.com/batch/latest/userguide/what-is-batch.html
cards:
  - id: step-functions-045
    q: A Step Functions workflow must run the same steps for millions of objects listed from an S3 prefix, far more than 40 at a time. Which Map mode fits?
    a: "**Distributed mode**.\nIt reads the dataset from S3 and starts child executions, up to 10,000 in parallel.\nInline mode takes a JSON array and stops at 40 concurrent iterations."
    facts: [inline-mode, distributed-mode, item-sources]
  - id: step-functions-046
    q: A Step Functions Distributed Map starts one child execution and one Lambda invocation per CSV row, and each row takes milliseconds. How do you reduce the number of starts?
    a: "Add **`ItemBatcher`**.\nEach child then receives a group of rows, capped by count or by size up to 256 KiB.\nThe function must loop over the items."
    facts: [batcher]
  - id: step-functions-047
    q: A Step Functions Distributed Map succeeds on every item but then fails with States.DataLimitExceeded. What is the fix?
    a: "Export the results with **`ResultWriter`** to S3.\nThe combined array of child results is over 256 KiB.\nThe state then returns where the files are, not the data."
    facts: [result-limit, result-writer]
    trap: true
  - id: step-functions-048
    q: A Step Functions Distributed Map over 100,000 records fails as soon as one record is malformed. What lets the run continue past a few bad records?
    a: "A **tolerated failure percentage or count**.\nThe default percentage is zero, so one failed child fails the Map Run."
    facts: [default-tolerance]
  - id: step-functions-049
    q: In a Step Functions Distributed Map, each item takes a few seconds, is safe to repeat and there are millions of items. Which child execution type fits?
    a: "**Express**.\nIt is faster and cheaper, and the work fits its five-minute limit.\nPick Standard children when a repeated step would do harm."
    facts: [child-type-trait, express-limit, parent-standard]
  - id: step-functions-050
    q: A new Step Functions Distributed Map can read its CSV file but cannot start any child execution. Which permission is the state machine role likely missing?
    a: "**`states:StartExecution`** on the same state machine.\nChild executions are started by the parent's own role."
    facts: [map-iam]
  - id: step-functions-051
    q: Can an Express Step Functions workflow contain a Map state in Distributed mode?
    a: "**No**.\nThe parent must be Standard. Only the child workflows can be Express."
    facts: [parent-standard]
    trap: true
  - id: step-functions-099
    q: A job must join two large datasets on a key. Is a Step Functions Distributed Map the right tool?
    a: "**No**, use AWS Glue or Amazon EMR.\nThey run data integration and Spark-style processing across the whole dataset.\nA Distributed Map works on each item or batch on its own."
    facts: [glue-etl, emr-frameworks, distributed-mode]
    trap: true
---
A Map state runs the same steps for every item of a dataset. Distributed mode turns each item, or batch of items, into its own child execution, so a large job escapes the payload and history limits of one execution.

Think of a parent that only reads the list, hands out work and counts results.

### How it works

1. `ItemReader` points at the dataset in S3. A JSON array from an earlier state also works.
2. `ItemSelector` shapes each item, and `ItemBatcher` groups items.
3. Step Functions starts a child execution per item or batch. The group of children is a Map Run.
4. `ResultWriter` exports the child results to S3.
5. The Map Run fails when failures pass the tolerated threshold.

| | Inline Map | Distributed Map |
| --- | --- | --- |
| Runs in | The parent execution | Child executions |
| Concurrency | Up to 40 | Up to 10,000 |
| Input | JSON array | JSON or an S3 data source |
| Parent type | Standard or Express | Standard only |

### Exam cues

- If the question says a large CSV, Parquet file or S3 prefix must be processed item by item, think Distributed Map, because it reads from S3 itself.
- If it says too many tiny invocations, think `ItemBatcher`, because one child handles many items.
- If it says the output is too large, think `ResultWriter`, because results go to S3.
- If it says a few bad records must not stop the job, think a tolerated failure threshold.
- If the records must be joined or shuffled across the whole dataset, think AWS Glue or Amazon EMR, because a Map processes each item on its own.
- If one item runs for hours as a container job, think AWS Batch behind a Standard step, because an Express child stops at five minutes.

### Remember

- Inline: 40 concurrent. Distributed: 10,000 child executions.
- Batch size limit: 256 KiB.
- Default tolerated failure percentage: zero.
- The role needs `states:StartExecution` on its own state machine.

> **Trap:** `ResultWriter` is optional, so it is easy to forget. The job can do all its work and still fail on the size of the combined output.

> **Trap:** An Express parent cannot use Distributed mode. Express is only an option for the children.
