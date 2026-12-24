---
title: Detecting drift
level: associate
order: 70
facts:
  - id: types
    text: SageMaker Model Monitor covers four kinds of monitoring, namely data quality, model quality, bias drift and feature attribution drift.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html
  - id: closed
    text: As of December 2026 SageMaker Model Monitor takes no new customers, and AWS describes open-source Evidently and MLflow solutions with CloudWatch and AWS Quick Sight as its replacement.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html
  - id: capture
    text: Data Capture logs the inputs and outputs of a SageMaker AI endpoint or batch transform job to Amazon S3, with a configurable sampling rate.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-capture.html
  - id: labels
    text: Model quality monitoring merges ground truth labels with the predictions captured earlier.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-merge.html
  - id: inputs
    text: Data quality monitoring compares production input data with a baseline to detect data drift.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-quality.html
  - id: tests
    text: Evidently can choose Kolmogorov-Smirnov or chi-square tests for small samples and Wasserstein or Jensen-Shannon distances for large ones.
    source: https://aws.amazon.com/blogs/machine-learning/inference-meta-monitoring-for-amazon-sagemaker-ai-endpoints-with-amazon-quick/
  - id: psi
    text: KL divergence, Jensen-Shannon divergence and the population stability index are measures of how far a data distribution has moved.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf06-bp03.html
  - id: ks-large
    text: At samples of thousands of rows the Kolmogorov-Smirnov test can give near-zero p-values for trivial differences.
    source: https://aws.amazon.com/blogs/machine-learning/inference-meta-monitoring-for-amazon-sagemaker-ai-endpoints-with-amazon-quick/
  - id: small
    text: A monitoring window with very few samples may not represent live data, so a metric computed on it can raise noisy alerts.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-monitor-bias-drift.html
  - id: concept
    text: Concept drift is a change in the relationship between inputs and the right outputs, which can happen while inputs look the same.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-drift.html
  - id: embeddings
    text: For large language models, data drift can be measured as a shift in prompt embeddings, where Wasserstein distance works better than Kolmogorov-Smirnov.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-drift.html
  - id: genai
    text: SageMaker AI generative model monitoring is separate from Model Monitor and scores a sample of an endpoint's traced responses against evaluation criteria.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/genai-model-monitoring.html
  - id: outputs
    text: "A monitoring job can sample training and live data and compare their distributions for model outputs as well as inputs, which shows sudden or gradual drift over time."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/monitoring.html
  - id: schema-checks
    text: "Besides distribution distance, the data quality checks of Model Monitor flag changed data types, too many null values, missing or extra columns, and unknown category values."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-interpreting-violations.html
cards:
  - id: sagemaker-mlops-052
    q: A new AWS customer needs drift detection for a SageMaker AI endpoint. Should the design use SageMaker Model Monitor?
    a: "No. It is closed to new customers.\nUse **data capture** with scheduled open-source analysis such as **Evidently**, plus CloudWatch metrics and alarms."
    trap: true
    facts: [closed, capture]
  - id: sagemaker-mlops-053
    q: Which SageMaker AI endpoint feature saves requests and responses to Amazon S3 for later drift analysis?
    a: "**Data Capture**.\nIts sampling rate sets how much traffic is saved."
    facts: [capture]
  - id: sagemaker-mlops-054
    q: In SageMaker AI monitoring, which check needs true outcomes, data quality or model quality?
    a: "**Model quality**. It merges ground truth with predictions.\nData quality compares inputs with the baseline."
    facts: [labels, inputs]
  - id: sagemaker-mlops-055
    q: A SageMaker AI drift job uses Kolmogorov-Smirnov on 10,000 rows per day and flags tiny, harmless changes. What helps?
    a: "Use a **distance** measure such as Jensen-Shannon with a threshold.\nP-values become very sensitive on large samples."
    facts: [ks-large, tests]
  - id: sagemaker-mlops-056
    q: An hourly drift check on a low-traffic SageMaker AI endpoint raises frequent false alarms. What is a likely cause?
    a: "**Too few samples** per window.\nRequire a minimum sample size or use a longer window."
    facts: [small]
  - id: sagemaker-mlops-057
    q: Inputs to a SageMaker AI model look as before, yet predictions no longer match real outcomes. What kind of drift is this?
    a: "**Concept drift**.\nInput checks alone can miss it; compare predictions with outcomes."
    trap: true
    facts: [concept, labels, inputs]
  - id: sagemaker-mlops-058
    q: How can a shift in the topics of user prompts sent to a language model on AWS be measured?
    a: "Compare **prompt embeddings** with a baseline sample, for example with **Wasserstein distance**."
    facts: [embeddings]
  - id: sagemaker-mlops-059
    q: A text generation model on a SageMaker AI real-time endpoint needs its answers judged against quality criteria on a schedule. Which capability fits?
    a: "**Generative AI model monitoring** in SageMaker AI.\nIt evaluates sampled traces; it is separate from Model Monitor."
    facts: [genai]
  - id: sagemaker-mlops-077
    q: "A SageMaker AI model scores requests whose true outcomes are known only months later. Which check on the model itself can run in the meantime?"
    a: "Compare the **distribution of its predictions** with a baseline, next to the input checks.\nIt needs no labels. It signals change, not accuracy; confirm with labels when they arrive."
    facts: [outputs, labels]
  - id: sagemaker-mlops-078
    q: "A client starts sending a numeric field as text and drops one column. Which kind of SageMaker Model Monitor check reports this?"
    a: "**Data quality**. It checks types and columns against the baseline constraints.\nModel quality would need ground truth first."
    facts: [schema-checks, inputs, labels]
---
Drift detection compares what a model sees and does in production with a reference. On SageMaker AI that means capturing the traffic, computing statistics on a schedule and alarming on the result.

### How it works

1. Turn on Data Capture for the endpoint or batch job.
2. Fix a baseline from the training data.
3. A scheduled job compares captured data with the baseline.
4. It writes reports and publishes metrics.
5. CloudWatch alarms act on the metrics.
6. When true outcomes arrive, join them to predictions and measure quality.

| Drift | Question it answers |
|---|---|
| Data quality | Have the inputs changed? |
| Model quality | Are the results worse, judged against true outcomes? |
| Bias | Have bias measures moved in production? |
| Feature attribution | Do other inputs now drive the predictions? |

### Exam cues

- If the question says an existing team already uses the built-in monitor, think Model Monitor schedules and baselines.
- If the question says a new customer needs monitoring, think data capture plus a scheduled job and CloudWatch alarms.
- If the question says outcomes arrive later, think join by inference ID for model quality.
- If the question says text prompts shifted, think embedding distance.
- If the question says labels come late and an early warning is needed, think the distribution of predictions, because comparing outputs needs no true outcomes.
- If the question says wrong types, nulls or missing columns, think data quality checks, because they test the schema as well as the distribution.

### Remember

- Model Monitor: closed to new customers as of December 2026.
- Numbers and categories can use different tests; distances stay comparable on large samples.
- Small windows are noisy.
- Prediction drift is a warning; only labels prove lost accuracy.

> **Trap:** No data drift does not mean the model is still right. Concept drift can leave inputs unchanged.
