---
title: "S3 ingestion, traces and anomaly detection"
level: associate
order: 12
facts:
  - id: s3-lambda
    text: "An S3 event notification can start a Lambda function whose code reads the new object and indexes its content or metadata in an OpenSearch Service domain."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/integrations-s3-lambda.html
  - id: s3-lambda-region
    text: "For the Lambda method, the S3 bucket must be in the same Region as the OpenSearch Service domain."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/integrations-s3-lambda.html
  - id: osi-s3
    text: "An OpenSearch Ingestion pipeline can use S3 as its source in two ways: S3 events, raised when an object is stored or changed and sent through an SQS queue, for near-real-time reads, or scheduled scans for batch reads."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/configure-client-s3.html
  - id: osi-scan
    text: "A one-time scan suits a migration and a recurring scan suits regular batch processing."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/configure-client-s3.html
  - id: osi-pull
    text: "The pipeline pulls from S3, so its pipeline role needs read access to the bucket and, with S3 events, to the SQS queue."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/configure-client-s3.html
  - id: osi-otel
    text: "OpenSearch Ingestion accepts logs, traces and metrics from the OpenTelemetry Collector."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/configure-client-otel.html
  - id: trace-page
    text: "The Discover Traces page shows the request rate, error rate and duration of each service and lets you open a single trace to find the slow or failed step."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/trace-analytics.html
  - id: trace-logs
    text: "Trace analysis in OpenSearch can link a trace to its related log records."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/trace-analytics.html
  - id: anomaly
    text: "Anomaly detection in OpenSearch Service runs the Random Cut Forest algorithm on incoming data to find unusual values in near real time."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ad.html
  - id: anomaly-alert
    text: "Anomaly detection works with the Alerting plugin, which can notify you as soon as an anomaly is found."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ad.html
cards:
  - id: opensearch-079
    q: "Log files land in Amazon S3 and must be searchable in Amazon OpenSearch Service within minutes, with no function code to maintain. What do you use?"
    a: "An **OpenSearch Ingestion pipeline** with S3 as the source and S3 events in an SQS queue.\nThe Lambda method also works, but you write and maintain the code."
    facts: [osi-s3, s3-lambda]
  - id: opensearch-080
    q: "A year of old files in Amazon S3 must be loaded once into Amazon OpenSearch Service. Which OpenSearch Ingestion setting fits?"
    a: "A **one-time scheduled scan** of the bucket.\nS3 events only report objects that arrive or change after you turn them on."
    facts: [osi-s3, osi-scan]
  - id: opensearch-081
    q: "Each new object in an Amazon S3 bucket needs custom parsing before it is indexed in Amazon OpenSearch Service. Which pattern gives full control of the code?"
    a: "An S3 event that starts a **Lambda function**, which parses the object and indexes the result.\nThe bucket must be in the same Region as the domain."
    facts: [s3-lambda, s3-lambda-region]
  - id: opensearch-082
    q: "An OpenSearch Ingestion pipeline with an S3 source and SQS notifications reads nothing. Which permissions do you check first?"
    a: "The **pipeline role**: it must read the bucket and receive messages from the SQS queue.\nThe pipeline pulls the data, so S3 does not push objects into it."
    facts: [osi-pull]
  - id: opensearch-083
    q: "A request crosses ten services, and the team wants to see in Amazon OpenSearch Service which one is slow and read its logs. Which feature fits?"
    a: "**Trace analytics**.\nIt shows rate, errors and duration for each service, opens single traces and links them to related logs."
    facts: [trace-page, trace-logs]
  - id: opensearch-084
    q: "Metrics stream into Amazon OpenSearch Service, and the team wants an alert on unusual values without fixed thresholds. What does it set up?"
    a: "**Anomaly detection** with an alert.\nIt uses Random Cut Forest, an unsupervised algorithm, so no labeled data is needed."
    facts: [anomaly, anomaly-alert]
---
Data in S3 can reach OpenSearch through your own code or through a managed pipeline. Once logs, traces and metrics are there, OpenSearch can show where a request failed and point out values that look unusual.

### How it works

1. A new object in S3 raises an event.
2. The event starts a Lambda function, or goes to an SQS queue that an OpenSearch Ingestion pipeline reads.
3. The function or pipeline parses the object and writes documents to an index.
4. Applications can also send OpenTelemetry logs, traces and metrics to a pipeline.
5. A detector checks chosen fields of the index and raises an alert on an anomaly.

| Path from S3 | Timing | Who maintains the code |
|---|---|---|
| Event to Lambda | As objects arrive | You |
| Event to SQS to an ingestion pipeline | Near real time | Managed pipeline, you set the configuration |
| Scheduled scan by a pipeline | Once or on a schedule | Managed pipeline, you set the configuration |

### Exam cues

- If the question says S3 files into OpenSearch with the least code, think OpenSearch Ingestion, because the pipeline is managed.
- If the question says load existing S3 objects, think a scheduled scan, because events cover only new or changed objects.
- If the question says find the slow service in a distributed request, think trace analytics, because it follows one request across services.
- If the question says unusual values with no fixed threshold, think anomaly detection, because it learns the normal pattern with Random Cut Forest.

### Remember

- S3 source of a pipeline: SQS events for near real time, scans for batches.
- The pipeline role reads the bucket and the queue.
- Anomaly detection plus Alerting gives near-real-time notifications.

> **Trap:** A CloudWatch Logs subscription filter reads log groups, not S3 objects. For files in S3, use Lambda or an ingestion pipeline.
