---
title: Tuning concurrency, failures and quotas of a Map Run
level: professional
order: 100
facts:
  - id: max-concurrency
    text: With MaxConcurrency unset or zero a Distributed Map runs 10,000 child executions in parallel, and AWS recommends not exceeding the capacity of downstream services such as Lambda.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html#map-state-distributed-additional-fields
  - id: reserved-concurrency
    text: Lambda reserved concurrency sets the maximum number of concurrent instances of a function and takes them away from other functions.
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html
  - id: dispatch-rate
    text: A Map Run runs up to 10,000 parallel children, dispatched at up to 1,000 per second for Express and 100 per second for Standard.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html#service-limits-accounts
  - id: open-runs
    text: An account can have 1,000 open Map Runs per Region, a hard quota; further Map Runs wait as backlogged until the count drops below it.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html#service-limits-accounts
  - id: threshold-path
    text: In JSONPath workflows ToleratedFailurePercentagePath and ToleratedFailureCountPath take the thresholds from the state input.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html#maprun-fail-threshold
  - id: update-run
    text: UpdateMapRun changes the maximum concurrency and the tolerated failure settings of a Map Run that is in progress.
    source: https://docs.aws.amazon.com/step-functions/latest/apireference/API_UpdateMapRun.html
  - id: failed-files
    text: ResultWriter writes failed, timed out and aborted children to FAILED files and children never started to PENDING files.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultwriter.html#input-output-resultwriter-exporting-to-S3
  - id: map-retry
    text: A Retry on the Distributed Map state applies to all its child executions and creates a new Map Run.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html#map-state-distributed-additional-fields
  - id: describe-counts
    text: DescribeMapRun returns counts of items and child executions by status, such as pending, running, succeeded, failed and timed out.
    source: https://docs.aws.amazon.com/step-functions/latest/apireference/API_DescribeMapRun.html
  - id: backlog-metric
    text: CloudWatch reports ApproximateOpenMapRunCount and ApproximateMapRunBacklogSize for the account in each Region.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/procedure-cw-metrics.html#resource-count-metrics-map-run
  - id: same-account-bucket
    text: Listing objects for a Distributed Map works only for buckets in the same account and Region as the state machine.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-itemreader.html
  - id: kms-results
    text: If the result bucket uses a KMS key, the role also needs kms:Decrypt, kms:Encrypt and kms:GenerateDataKey on that key.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/iam-policies-eg-dist-map.html#multiupload-dmap-result-policy
  - id: cross-account-task
    text: A Task state can assume an IAM role in another account in the same partition to call resources there.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-access-cross-acct-resources.html#invoke-cross-acct-resource
cards:
  - id: step-functions-060
    q: A Step Functions Distributed Map calls a Lambda function that writes to a small relational database, and the database runs out of connections. What should you limit first?
    a: "Set **`MaxConcurrency`** on the Map.\nUnset, it allows 10,000 children at once.\nLambda reserved concurrency can cap the function as a second guard."
    facts: [max-concurrency, reserved-concurrency]
    trap: true
  - id: step-functions-061
    q: A long Step Functions Map Run is being throttled by a model or API quota. How can you slow it without stopping and restarting it?
    a: "Call **`UpdateMapRun`** with a lower maximum concurrency.\nIt also changes the tolerated failure settings of the running Map Run."
    facts: [update-run]
  - id: step-functions-062
    q: Many parent executions start Step Functions Distributed Maps at once and some sit at the Map start without reading items. What is happening, and which metric shows it?
    a: "They are **backlogged** behind the 1,000 open Map Runs quota.\nWatch `ApproximateMapRunBacklogSize`.\nThe quota is hard, so spread or queue the work."
    facts: [open-runs, backlog-metric]
  - id: step-functions-063
    q: How can each execution of a Step Functions JSONPath state machine choose its own tolerated failure percentage for a Distributed Map?
    a: "Use **`ToleratedFailurePercentagePath`**.\nIt reads the value from the state input, so no new definition is needed."
    facts: [threshold-path]
  - id: step-functions-064
    q: After a Step Functions Map Run, you must reprocess only the items that did not succeed in a separate later job. Where do you find them?
    a: "In the **`FAILED` and `PENDING` files** that `ResultWriter` puts in S3.\nPending entries are children that never started."
    facts: [failed-files]
  - id: step-functions-065
    q: A Step Functions Distributed Map state has a Retry block, and one child out of thousands fails the run. Does the Retry rerun only that child?
    a: "**No**.\nIt applies to all the children and starts a new Map Run.\nPut retries on the task inside the child workflow."
    facts: [map-retry]
    trap: true
  - id: step-functions-066
    q: A Step Functions Distributed Map must write its results to an S3 bucket encrypted with a KMS key, and the export fails with access denied. What is missing?
    a: "**KMS permissions** for the state machine role: `kms:Decrypt`, `kms:Encrypt` and `kms:GenerateDataKey`.\nS3 write permissions alone are not enough."
    facts: [kms-results]
  - id: step-functions-067
    q: A Step Functions Distributed Map must list and process objects under a prefix in a bucket owned by another account. Can ItemReader list it directly?
    a: "**No**.\nListing needs a bucket in the same account and Region as the state machine.\nBring the data, or a listing of it, into your account first."
    facts: [same-account-bucket]
    trap: true
---
A Map Run can push work faster than what sits behind it can take. Tuning means setting how many children run, how many may fail, and knowing which quota you will hit.

### How it works

1. Set `MaxConcurrency` from the slowest dependency, not from the size of the dataset.
2. Set batch size and child type. Together they decide how many calls arrive at once.
3. Set tolerated failure thresholds, fixed or read from the input.
4. Watch the Map Run counts and adjust a running job with `UpdateMapRun`.
5. Reprocess the failed and pending files, or redrive the parent.

| Need | Setting |
| --- | --- |
| Protect a database or rate limit | `MaxConcurrency` |
| Cap one function for everyone calling it | Lambda reserved concurrency |
| Slow a job already running | `UpdateMapRun` |
| Accept some bad items | Tolerated percentage or count |

### Exam cues

- If the question says a downstream system is throttled by a Map, think `MaxConcurrency`, because the default is very high.
- If it says the job is already running, think `UpdateMapRun`, because a definition change does not affect it.
- If it says Map Runs are waiting, think the open Map Run quota, because more runs are backlogged rather than rejected.
- If it says data in another account, check where the bucket is, because listing stays in one account and Region. Other calls can assume a role in the other account.

### Remember

- Parallel children per Map Run: 10,000.
- Dispatch: 1,000 per second Express, 100 per second Standard.
- Open Map Runs: 1,000, hard quota.
- KMS-encrypted result bucket: decrypt, encrypt and generate data key.

> **Trap:** An unlimited Map in front of a relational database or a rate-limited model turns extra throughput into throttling and failed items.
