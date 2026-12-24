---
title: "SQS batch failures and DynamoDB event filters"
level: associate
order: 75
facts:
  - id: sqs-visibility-six
    text: "For an SQS queue that triggers Lambda, AWS recommends a visibility timeout of at least six times the function timeout, plus the value of MaximumBatchingWindowInSeconds."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html
  - id: partial-batch
    text: "With ReportBatchItemFailures in FunctionResponseTypes, a function returns the IDs of failed SQS messages in batchItemFailures, and only those messages become visible again."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html
  - id: partial-batch-backoff
    text: "Lambda doesn't back off SQS polling when a function returns a partial batch response, even one that reports failures; an exception makes the whole batch fail."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html
  - id: dest-role-permission
    text: "To send asynchronous invocation records to a destination, the function execution role needs a permission for it, such as sns:Publish for an SNS topic or sqs:SendMessage for an SQS queue."
    source: https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html
  - id: ddb-filter-key
    text: "Event filtering on a Lambda DynamoDB Streams mapping supports only the dynamodb key of the record, not top-level fields such as eventName."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-ddb-filtering.html
  - id: ddb-filter-types
    text: "A Lambda filter on a DynamoDB item attribute goes under NewImage or OldImage and names the attribute type key, such as S for a string."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-ddb-filtering.html
cards:
  - id: lambda-225
    q: "An SQS queue triggers an AWS Lambda function with a 30-second timeout and no batching window. Which visibility timeout does AWS recommend at least?"
    a: "180 seconds, which is six times the function timeout.\nWith a batching window, add its length."
    facts: [sqs-visibility-six]
  - id: lambda-226
    q: "One bad message makes an AWS Lambda function process a whole SQS batch again. How can only the bad message be retried?"
    a: "Turn on `ReportBatchItemFailures` and return its ID in `batchItemFailures`.\nDon't let its error escape the handler, because an exception fails the whole batch."
    facts: [partial-batch, partial-batch-backoff]
  - id: lambda-227
    q: "An AWS Lambda function should send failed asynchronous events to an SNS topic, but no record arrives. Which permission should be checked, and on which identity?"
    a: "`sns:Publish` on the topic, in the function execution role."
    facts: [dest-role-permission]
  - id: lambda-228
    q: "A Lambda event source mapping for DynamoDB Streams filters on `eventName` equal to `INSERT`. Why does this not work?"
    a: "Filtering for DynamoDB Streams supports only the `dynamodb` key of the record, and `eventName` is outside it.\nCheck `eventName` in the function code."
    trap: true
    facts: [ddb-filter-key]
  - id: lambda-229
    q: "How does a Lambda event filter match DynamoDB stream records whose new item has `Status` equal to `PAID`?"
    a: "Put the pattern under `dynamodb`, `NewImage`, `Status`, with the type key: `{\"S\": [\"PAID\"]}`."
    facts: [ddb-filter-types]
---
When a queue or a stream feeds a Lambda function, two problems are common: successful messages are processed again, and event filters never match. Both are fixed in the event source mapping and the queue settings.

### How it works

1. Set the queue visibility timeout to at least six times the function timeout, plus the batching window.
2. Add `ReportBatchItemFailures` to the mapping. The function catches the error of each message and returns the failed IDs in `batchItemFailures`.
3. For an asynchronous invocation, add a destination and give the execution role permission to write to it, such as `sns:Publish`.
4. For DynamoDB Streams, write the filter pattern under the `dynamodb` key. Attribute values keep their type key, for example `{"dynamodb": {"NewImage": {"Status": {"S": ["PAID"]}}}}`.

### Exam cues

- If the question says successful messages are processed again with a failed one, think `ReportBatchItemFailures`, because only the failed IDs become visible again.
- If the question says messages reappear while the function still works on them, think a longer visibility timeout, because AWS recommends six times the function timeout.
- If the question says a DynamoDB stream filter never matches, think the `dynamodb` key and the type key, because `eventName` can't be filtered and attribute values are typed.

### Remember

- SQS visibility timeout: at least `6 × function timeout + batching window`.
- A returned partial failure does not slow polling; an exception fails the batch.
- DynamoDB Streams filters: only the `dynamodb` key.

> **Trap:** A destination does not work by configuration alone. The execution role needs permission to write to the target.
