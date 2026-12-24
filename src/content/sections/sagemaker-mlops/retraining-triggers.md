---
title: Retraining
level: associate
order: 80
facts:
  - id: data-driven
    text: Retraining on a fixed schedule without looking at real drift is listed as an anti-pattern, and clear drift-based criteria should decide when to retrain.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf06-bp03.html
  - id: target
    text: Amazon EventBridge can start a SageMaker AI pipeline on a schedule or on events such as a new file in S3 or a change in endpoint status.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/pipeline-eventbridge.html
  - id: alarm-event
    text: CloudWatch sends an event to Amazon EventBridge when an alarm changes state.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-eventbridge.html
  - id: events
    text: SageMaker AI sends EventBridge events for state changes of training jobs, tuning jobs, transform jobs, pipeline executions and steps, endpoints and model packages.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automating-sagemaker-with-eventbridge.html
  - id: data-gate
    text: Data readiness checks should stop a team from using a dataset that misses its minimum quality thresholds.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raidp02-bp02.html
  - id: check-steps
    text: In a pipeline, ClarifyCheck and QualityCheck steps with skip_check set to False compare against the previous baselines and stop the run on a violation.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-quality-clarify-baseline-lifecycle.html
  - id: check-containers
    text: "The QualityCheck step runs the Model Monitor container and the ClarifyCheck step runs the SageMaker Clarify container."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html
  - id: check-closed
    text: "Amazon SageMaker Clarify and Model Monitor are no longer open to new customers since July 30, 2026."
    source: https://aws.amazon.com/sagemaker/ai/features/
  - id: check-replacement
    text: "AWS advises replacing pipeline steps that use SageMaker Clarify with a processing step that computes the metrics."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html
  - id: condition
    text: A pipeline condition step can evaluate a model and decide whether the flow continues to registration or approval.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html
  - id: incremental
    text: Incremental training starts from an existing model's artifacts with expanded data to save time, and among built-in algorithms only three vision algorithms support it.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/incremental-training.html
  - id: labels
    text: Measuring model quality in production requires ground truth labels merged with the captured predictions.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-merge.html
  - id: feed
    text: When production inputs move away from the profile of the training data, predictions lose accuracy.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-quality.html
  - id: forgetting
    text: "Tuning a neural network only on new data can cause catastrophic forgetting: it does well on recent examples and much worse on data from the past."
    source: https://aws.amazon.com/blogs/machine-learning/automatically-retrain-neural-networks-with-renate/
  - id: replay
    text: "Reusing a small part of the old data during retraining can partly reduce catastrophic forgetting."
    source: https://aws.amazon.com/blogs/machine-learning/automatically-retrain-neural-networks-with-renate/
cards:
  - id: sagemaker-mlops-060
    q: New labelled files land in Amazon S3 at irregular times and each batch should start a SageMaker training pipeline. What is the least custom solution?
    a: "An **EventBridge** rule on the S3 event with the **SageMaker pipeline** as target.\nNo polling is needed."
    facts: [target]
  - id: sagemaker-mlops-061
    q: A CloudWatch drift metric for a SageMaker AI model breaches its alarm. How can this start retraining?
    a: "The alarm state change goes to **EventBridge**, and a rule starts the **SageMaker pipeline**."
    facts: [alarm-event, target]
  - id: sagemaker-mlops-062
    q: A SageMaker AI model is retrained every Monday although its data rarely changes. What is a better trigger?
    a: "**Measured drift** or performance loss against set thresholds.\nA fixed calendar ignores whether retraining is needed."
    facts: [data-driven]
  - id: sagemaker-mlops-063
    q: "A SageMaker retraining pipeline must stop when new data violates the baseline of the previous approved model. What can do this?"
    a: "For existing customers, a **QualityCheck** or ClarifyCheck step with `skip_check` set to False.\nBoth rely on features closed to new customers. A new customer runs its own check in a **processing step**, then a **condition step**."
    facts: [check-steps, check-containers, check-closed, check-replacement, condition]
  - id: sagemaker-mlops-064
    q: A SageMaker retraining run produces a model that scores below the required metric. How is it kept out of the model registry?
    a: "Put a **condition step** before registration.\nOnly a passing evaluation continues."
    facts: [condition]
  - id: sagemaker-mlops-065
    q: A broken source system changes the values sent to a SageMaker AI model and drift alarms fire. Is retraining the right first action?
    a: "No. Fix the source and check the data first.\nTraining on bad records carries the fault into the model."
    trap: true
    facts: [feed, data-gate]
  - id: sagemaker-mlops-066
    q: A company wants incremental training for an XGBoost model in SageMaker AI. Is the built-in incremental training feature available?
    a: "No. Among built-in algorithms only three **vision** algorithms support it."
    trap: true
    facts: [incremental]
  - id: sagemaker-mlops-085
    q: "A neural network on SageMaker AI is fine-tuned each week on that week's data only. It handles new cases well but fails on older ones. What is happening, and what helps?"
    a: "**Catastrophic forgetting**.\nMix a sample of the **old data** into each retraining run. More epochs on the new data do not bring the old cases back."
    facts: [forgetting, replay]
---
Retraining replaces a model that no longer fits the data. The work is deciding what starts a run and what a new model must pass before it can replace the old one.

### How it works

1. A trigger fires: a schedule, new data or a drift alarm.
2. EventBridge starts the SageMaker pipeline.
3. The pipeline checks the data, trains and evaluates.
4. A data check or a condition step stops weak runs.
5. A passing model is registered, approved and deployed.

| Trigger | Fits when | Weak point |
|---|---|---|
| Schedule | Data changes regularly | Runs even without change |
| New data event | Labelled data arrives in batches | Says nothing about need |
| Drift or quality alarm | Change is irregular | Needs monitoring, and labels for quality |

### Exam cues

- If the question says retrain when new files arrive, think EventBridge to the SageMaker pipeline.
- If the question says retrain only when the model degrades, think monitoring alarm, EventBridge and pipeline.
- If the question says do not deploy a worse model, think condition step and registry approval.
- If the question says avoid polling job status, think SageMaker events in EventBridge.
- If the question says the retrained model lost earlier skills, think catastrophic forgetting, because it was tuned on new data alone.

### Remember

- SageMaker Pipelines can be an EventBridge target.
- Plan how true labels are collected, since quality is measured against them.
- Incremental training among built-in algorithms covers only three vision algorithms.
- Retraining data should keep some older examples.

> **Trap:** A drift alarm can come from a broken data source. Retraining on it teaches the model the error.
