---
title: Data APIs over AWS data stores
level: associate
order: 60
facts:
  - id: redshift-http
    text: "The Redshift Data API runs SQL over HTTPS with no driver or persistent connection; calls are asynchronous, identified by a statement ID, and GetStatementResult pages results with NextToken."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html
  - id: redshift-limits
    text: The Redshift Data API allows queries lasting up to 24 hours and retains results for up to 24 hours; the result size ceiling is 500 MB after gzip compression.
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html
  - id: redshift-auth
    text: "Redshift Data API sign-in can use Secrets Manager, temporary credentials or IAM Identity Center; as of December 2026, BatchExecuteStatement runs statements in one transaction by default, or one by one with AUTO_COMMIT."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html
  - id: redshift-values
    text: Redshift Data API named parameters replace SQL values and help avoid SQL injection; they cannot replace table or column names.
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html
  - id: aurora-http
    text: RDS Data API accesses Aurora through a secure HTTP endpoint using database credentials from Secrets Manager, without requiring a persistent connection or Lambda VPC attachment for database access.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html
  - id: athena-wait
    text: Step Functions Standard supports waiting for Athena query completion through the Run a Job integration pattern; Express supports Request Response only.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html
  - id: athena-cache
    text: Athena result reuse can avoid a matching query execution within the same workgroup, but can return stale results until the configured maximum reuse age is reached.
    source: https://docs.aws.amazon.com/athena/latest/ug/reusing-query-results.html
  - id: gateway-integration
    text: API Gateway REST APIs can expose AWS service actions with request and response mappings, or invoke Lambda through a proxy integration for backend logic.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-integration-types.html
  - id: gateway-cache
    text: API Gateway REST API caching reuses endpoint responses for a configured lifetime to reduce backend calls and request latency.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html
  - id: glue-async
    text: "A Glue job run has a run ID and a state such as RUNNING, SUCCEEDED, FAILED or TIMEOUT, which the caller checks after StartJobRun."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-runs.html
  - id: presigned
    text: "An S3 presigned URL grants time-limited access to an object without changing the bucket policy, so a client can download it directly."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html
  - id: gateway-timeout
    text: "API Gateway REST API integrations time out at 29 seconds by default, raisable only in some cases, and payloads are limited to 10 MB."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html
  - id: data-api-callers
    text: "Applications based on Lambda, SageMaker AI notebooks and other web services can call the Redshift Data API; a Step Functions state machine can call it as well."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html
  - id: row-limit
    text: "Each row in a Redshift Data API result can be at most 64 KB; a larger row fails with an error that the packet for the query is too large."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/data-api-troubleshooting.html
  - id: client-token
    text: "A ClientToken makes a repeated Redshift Data API call idempotent for 8 hours; Step Functions retries must send the same token."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html
  - id: same-role
    text: "By default only callers with the same IAM role as the one that ran a Redshift Data API statement can describe it, cancel it or fetch its result."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html
cards:
  - id: data-pipelines-041
    q: "A Lambda pipeline task must submit SQL to Amazon Redshift without packaging a database driver or maintaining a connection. Which interface fits?"
    a: "The Redshift Data API. It provides a secure HTTP interface and asynchronous statement operations."
    facts: [redshift-http]
  - id: data-pipelines-042
    q: "An application retrieves the first JSON page from Amazon Redshift GetStatementResult. What indicates that it must request another page?"
    a: "NextToken. Preserve the statement identifier and use the returned token to continue retrieving its results."
    facts: [redshift-http]
  - id: data-pipelines-043
    q: Can an application use the Amazon Redshift Data API's result cache as a permanent export store?
    a: No. Results are retained for up to 24 hours, and the result ceiling is 500 MB after gzip compression.
    trap: true
    facts: [redshift-limits]
  - id: data-pipelines-044
    q: "A Redshift BatchExecuteStatement load must roll back every statement if one fails. Which execution mode should it preserve?"
    a: "TRANSACTION, the default. AUTO_COMMIT commits statements individually and does not provide that batch rollback behavior."
    facts: [redshift-auth]
  - id: data-pipelines-045
    q: An application uses Redshift Data API named parameters for filters. Can the same mechanism safely choose an arbitrary table name?
    a: No. Named parameters bind values, not table or column identifiers. Keep the query structure controlled by the application.
    trap: true
    facts: [redshift-values]
  - id: data-pipelines-046
    q: A Lambda task accesses Aurora through RDS Data API. Must it attach to the database VPC and open a persistent SQL connection for that access?
    a: No. RDS Data API supplies an HTTP endpoint and uses database credentials in Secrets Manager.
    facts: [aurora-http]
  - id: data-pipelines-047
    q: A pipeline needs an Athena query to finish before its next step, without keeping a Lambda function running to poll. Which Step Functions option fits?
    a: A Standard workflow with Athena's Run a Job integration. Express supports only Request Response and cannot use this completion wait.
    facts: [athena-wait]
  - id: data-pipelines-048
    q: A data API repeatedly runs the same Athena query, but callers need changes in source data immediately. Is result reuse appropriate without considering freshness?
    a: No. Reuse can return a previous result until its maximum age is reached. Set reuse policy from the freshness requirement or run the query again.
    trap: true
    facts: [athena-cache]
  - id: data-pipelines-050
    q: "An API built on Amazon API Gateway must hand clients a result file of several hundred MB stored in Amazon S3. How should it return it?"
    a: "Return an S3 presigned URL. The response payload limit is 10 MB, and the URL grants time-limited direct download."
    facts: [presigned, gateway-timeout]
  - id: data-pipelines-051
    q: "A query behind an Amazon API Gateway REST API takes several minutes. Should the request stay open until the query ends?"
    a: "No. Integrations time out at 29 seconds by default. Return a job ID first and serve the result on a later call."
    trap: true
    facts: [gateway-timeout]
  - id: data-pipelines-068
    q: "A Step Functions task retries an Amazon Redshift Data API INSERT after a timeout, and rows appear twice. What prevents this?"
    a: "The same ClientToken on every retry. It makes the call idempotent for 8 hours, so the statement runs once."
    facts: [client-token]
  - id: data-pipelines-069
    q: "One Lambda function submits SQL with the Amazon Redshift Data API, and a second one with another role is denied when it fetches the result. Why?"
    a: "By default only the same IAM role that ran the statement can read its result. Use one role, or let the second function assume it."
    facts: [same-role]
  - id: data-pipelines-070
    q: "An Amazon Redshift Data API query fails because the packet is too large, although the full result is far below 500 MB. Which limit applies?"
    a: "64 KB per row. Return fewer or shorter columns in each row."
    trap: true
    facts: [row-limit, redshift-limits]
---

A data API lets an application access stored data without maintaining its own database connection. Choose the store-specific interface, preserve asynchronous statement identifiers and keep the public API's response behavior separate from query execution.

### How it works

1. Authorize the caller and choose the database authentication method. Redshift supports secrets, temporary credentials or IAM Identity Center; Aurora's RDS Data API uses Secrets Manager.
2. Submit SQL with values passed as parameters. Keep table names and other query structure under application control.
3. For asynchronous Redshift work, retain the statement identifier and retrieve results when available, following pagination tokens. A public API can return that identifier first and provide a later result request.
4. For dependent Athena work, let Step Functions Standard wait for query completion. Reuse cached results only when their age meets the caller's freshness requirement.

| Decision | Mechanism | Boundary |
| --- | --- | --- |
| Redshift without database connections | Redshift Data API | Submission is asynchronous |
| Aurora from Lambda without database VPC attachment | RDS Data API | Requires access to Data API and the secret |
| Wait for Athena before the next stage | Step Functions Standard Run a Job | Express cannot use that integration pattern |
| Large result for an API client | S3 presigned URL | Time-limited access |
| Start a Glue job | StartJobRun, then check the run state | Asynchronous |
| Expose an AWS action through a REST API | API Gateway AWS integration | Configure request and response mappings |
| Apply backend logic | API Gateway Lambda proxy integration | Lambda handles the passed request |
| Reduce repeated backend calls | API Gateway response caching | Choose an acceptable cache lifetime |
| Avoid repeating eligible Athena queries | Athena result reuse | Same workgroup and freshness constraints apply |

### Exam cues

- If the question says a query outlasts the API request, think job ID and a later result call, because REST integrations time out.
- If the question says download a large result, think presigned URL, because API payloads are limited.
- If the question says connectionless SQL access from Lambda to Aurora, think RDS Data API, because it avoids a persistent database connection and database VPC attachment.
- If the question says all statements must roll back together, think Redshift BatchExecuteStatement in TRANSACTION mode, because AUTO_COMMIT changes the commit boundary.
- If the question says repeated query results must reflect immediate updates, check caching, because Athena reuse can return stale data.
- If the question says retries of a Data API statement must not run it twice, think ClientToken, because it makes the call idempotent.

### Remember

- Redshift Data API query duration and result retention each have a 24-hour ceiling.
- Its maximum result size is 500 MB after gzip compression.
- REST API payloads are limited to 10 MB, and integrations time out at 29 seconds by default.
- A persistent database connection is different from a later API request for query results.
- Redshift Data API: 64 KB per row, and a ClientToken lasts 8 hours.

> **Trap:** An asynchronous submission response is not the finished query result. Keep its identifier and handle result retrieval separately.
