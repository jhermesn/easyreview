---
title: "Job bookmarks, retries and reruns"
level: associate
order: 30
facts:
  - id: options
    text: "Job bookmarks default to Disable; Enable advances saved state after a run, while Pause processes incremental input without advancing it."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html
  - id: lifecycle
    text: "Bookmark scripts must call job.init before processing and job.commit at the end; commit saves state elements atomically."
    source: https://docs.aws.amazon.com/glue/latest/dg/programming-etl-connect-bookmarks.html
  - id: context
    text: "A source needs transformation_ctx for bookmarking; changing its source or context can invalidate the relationship with saved state."
    source: https://docs.aws.amazon.com/glue/latest/dg/programming-etl-connect-bookmarks.html
  - id: s3-time
    text: "S3 bookmarks compare object modification times; a modified object is processed again on a later run."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html
  - id: jdbc-key
    text: "JDBC bookmarks compare key values; the default primary key must be sequential without gaps, while explicitly chosen keys may have gaps but must each be strictly increasing or decreasing."
    source: https://docs.aws.amazon.com/glue/latest/dg/programming-etl-connect-bookmarks.html
  - id: reset
    text: "Resetting a bookmark permits a full reprocessing; rewinding selects a previous job run as the point from which input is reprocessed."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html
  - id: range
    text: "Pause can select a run range using both job-bookmark-from and job-bookmark-to; the from input is excluded and the to input is included, without saving new bookmark state."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html
  - id: outputs
    text: "Bookmark reset and rewind do not remove target files; AWS recommends separate output targets when replaying input to avoid duplicates."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html
  - id: concurrency
    text: "Maximum concurrency defaults to one job run; reaching the configured threshold returns an error rather than starting another concurrent instance."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job.html
  - id: retry
    text: "A Glue job can automatically restart on failure zero to ten times; a job that reaches its timeout is not automatically restarted."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job.html
  - id: option-flag
    text: "The --job-bookmark-option job parameter selects the behavior, with values ending in enable, disable or pause after the job-bookmark- prefix."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html
  - id: bookmark-concurrency
    text: "Glue bookmarks do not support concurrent runs of a job: commits fail with a version mismatch, so set concurrency to 1."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-troubleshooting-errors.html
  - id: jdbc-updates
    text: "On a JDBC source, a job bookmark picks up new rows and misses updated ones, because it looks at primary keys and an updated row has a known key."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-troubleshooting-errors.html#error-job-bookmarks-reprocess-data
cards:
  - id: glue-022
    q: "An AWS Glue job uses the default bookmark setting. Will another run skip previously read input?"
    a: "No. Disable is the default and the job reads the whole dataset."
    facts: ["options"]
    trap: true
  - id: glue-023
    q: "An AWS Glue bookmark script calls job.init but never job.commit. Why is its next run missing updated progress?"
    a: "The bookmark state was not committed. Call job.commit after processing."
    facts: ["lifecycle"]
  - id: glue-024
    q: "An AWS Glue job enables bookmarks but omits transformation_ctx on one source. Is that source bookmarked?"
    a: "No. Set transformation_ctx for each source that should participate in bookmarking."
    facts: ["context"]
    trap: true
  - id: glue-025
    q: "An S3 object is overwritten after a successful AWS Glue bookmarked run. What happens on the next run?"
    a: "The modified object is processed again because S3 bookmarks use modification time."
    facts: ["s3-time"]
  - id: glue-026
    q: "An AWS Glue JDBC source has increasing IDs with gaps. Can those IDs be bookmark keys?"
    a: "Yes, when explicitly configured as user-defined keys. The default primary-key selection requires a gap-free sequence."
    facts: ["jdbc-key"]
    trap: true
  - id: glue-027
    q: "An AWS Glue backfill must replay a run range without advancing production bookmark state. Which setting fits?"
    a: "Pause with both from and to run IDs. It excludes the from input and includes the to input."
    facts: ["range"]
  - id: glue-028
    q: "Does resetting an AWS Glue bookmark remove the files written by previous runs?"
    a: "No. Use a separate replay target or otherwise manage existing output to avoid duplicates."
    facts: ["outputs"]
    trap: true
  - id: glue-029
    q: "Will AWS Glue automatic retries restart a job that hits its timeout?"
    a: "No. Timeout runs are excluded from automatic restarts."
    facts: ["retry"]
    trap: true
  - id: glue-100
    q: "Which AWS Glue job parameter and value turn job bookmarks on for a run?"
    a: "--job-bookmark-option set to job-bookmark-enable."
    facts: ["option-flag"]
  - id: glue-101
    q: "Two concurrent runs of one bookmarked AWS Glue job fail at commit with a version mismatch. What is the fix?"
    a: "Set concurrency to 1. Bookmarks do not support concurrent runs of the job."
    facts: ["bookmark-concurrency"]
  - id: glue-141
    q: "An AWS Glue job with bookmarks copies a relational table, but rows edited later never reach the target. Why, and what fits better?"
    a: "JDBC bookmarks find new keys, and an edited row keeps its old key. Use change data capture, such as AWS DMS, when updates must be copied."
    trap: true
    facts: [jdbc-updates]
---
AWS Glue bookmarks store input progress between job runs. Rerunning input also requires an output strategy, because bookmark state does not remove files already written.

### How it works

1. Enable bookmarks, call `job.init` and assign a stable `transformation_ctx` to each participating source.
2. Read incremental input using S3 object times or JDBC key values, then call `job.commit` to save progress.
3. For a replay, choose reset, rewind or Pause with a run range. Keep replay output separate when duplicates would matter.

| Replay need | Control | State effect |
|---|---|---|
| Read all input again | Reset | Clears the saved bookmark |
| Return to a previous run | Rewind | Moves the replay starting point |
| Read a bounded historical range | Pause with from and to | Leaves the saved bookmark unchanged |

A JDBC bookmark follows key progression. It finds new rows and misses edits to rows it has already read, because their keys do not change. Copy updates with change data capture. Keep concurrency at one for bookmarked jobs, because concurrent runs fail at commit; the setting defaults to one. Retry settings restart failed runs, but exclude timeouts.

### Exam cues

- If the question says a backfill must preserve production progress, think Pause, because it does not advance state.
- If the question says overwritten S3 files must be reread, think modification time, because bookmarks compare object timestamps.
- If the question says a source reprocesses everything, check initialization, context and commit, because bookmarking depends on all three.

- If the question says updated database rows must be captured, think change data capture, because a JDBC bookmark follows new keys only.

### Remember

- Default bookmark option: Disable.
- Parameter: `--job-bookmark-option`.
- A Pause range needs both endpoints; from is excluded and to is included.
- User-defined JDBC keys may have gaps but must progress strictly in one direction.
- Automatic retries: zero to ten; timeout runs are excluded.

> **Trap:** Resetting input progress does not clean output. Appending replayed records to the same target can leave duplicates.
