---
title: Reading drift signals and retraining safely
level: foundational
order: 75
facts:
  - id: baseline
    text: Model monitoring derives a baseline from the training data and compares live inputs and predictions with it on a schedule, reporting values outside the allowed limits.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html
  - id: normal-variation
    text: A performance baseline should capture normal variation, including busy periods and seasonal patterns, so that an alert marks a real deviation.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raimon01-bp02.html
  - id: trend-shape
    text: Data drift can build up slowly, as when customer habits evolve, or arrive abruptly, as after an economic shock.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf06-bp03.html
  - id: input-watch
    text: When production inputs move away from the statistical profile of the training data, a model's predictions begin to lose accuracy.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-quality.html
  - id: actual-outcomes
    text: Measuring prediction quality in production requires collecting the real outcomes and matching them with the predictions made earlier.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html
  - id: attribution-drift
    text: Feature attribution drift means the inputs that most influence predictions have changed in rank or weight compared with training.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-monitor-feature-attribution-drift.html
  - id: concept-signals
    text: Concept drift is harder to detect than data drift and usually shows up in business metrics and user feedback instead of statistical tests on inputs.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-drift.html
  - id: health-separate
    text: System health measures such as uptime, latency and error rates are one monitoring pillar; answer quality, hallucination and drift belong to another.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-performance.html
  - id: temporary
    text: A shift in live data can be temporary, such as a holiday season effect, or permanent.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-monitor-bias-drift.html
  - id: data-gate
    text: Data readiness checks should stop a team from using a dataset that misses its minimum quality thresholds.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raidp02-bp02.html
  - id: model-monitor
    text: Amazon SageMaker Model Monitor alerts on data quality, model quality, bias and feature attribution drift; as of December 2026 it accepts no new customers, and existing customers can keep using it.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html
cards:
  - id: ai-security-governance-053
    q: An AI application has normal uptime, response times and error rates. Does that show its model has not drifted?
    a: No. Drift lowers the quality of answers without causing system errors. Compare inputs and outputs with a baseline to find it.
    trap: true
    facts: [health-separate, baseline]
  - id: ai-security-governance-054
    q: The real outcomes of an AI model's predictions arrive months later. Which signal can warn the team sooner?
    a: Changes in the incoming data, such as its format, units or distribution. Accuracy can only be measured once the outcomes arrive.
    facts: [input-watch, actual-outcomes]
  - id: ai-security-governance-055
    q: A model reports high confidence in its predictions. Can the business use that as proof of accuracy in production?
    a: No. Collect the actual outcomes and match each one with its prediction. Confidence is the model's own estimate.
    trap: true
    facts: [actual-outcomes]
  - id: ai-security-governance-056
    q: In AI model monitoring, what does feature attribution drift tell a business owner?
    a: The factors driving the predictions have changed since training. An input that mattered little may now dominate, so the decisions deserve a closer look.
    facts: [attribution-drift]
  - id: ai-security-governance-057
    q: Three AI quality charts show one wrong answer in a flat trend, a sudden lasting drop, and a slow decline. What does each pattern suggest checking first?
    a: "- One wrong answer: an isolated error, such as a hallucination\n- Sudden lasting drop: an abrupt change in the incoming data, such as a broken feed or a market shock\n- Slow decline: gradual drift as habits or conditions evolve"
    facts: [trend-shape, input-watch]
  - id: ai-security-governance-059
    q: An AI model has just been retrained on newer data. What must change in its monitoring?
    a: The baseline. Compute a new one from the new training data, then keep monitoring; the old reference describes the previous model.
    facts: [baseline]
  - id: ai-security-governance-060
    q: Can a company that is new to Amazon SageMaker Model Monitor adopt it to detect model drift?
    a: No. As of December 2026 it is closed to new customers, though existing customers can continue. The need for baselines, drift checks and alerts stays the same with other tools.
    facts: [model-monitor, baseline]
---
Drift is silent: the system keeps answering, and the answers slowly stop fitting the business. Finding it means comparing production with a baseline, reading the shape of the change and choosing the fix that matches the cause.

### How it works

1. Record a baseline when the model is trained. Include normal ups and downs, such as seasonal peaks.
2. Compare live inputs and predictions with it on a schedule. Alert when a limit is crossed.
3. Collect real outcomes when they become known and match them with earlier predictions.
4. Read the pattern before acting. Check whether the shift is temporary or lasting.
5. Fix the cause. Repair a broken feed first, and retrain only on data that passes its quality checks.
6. Set a new baseline after retraining and continue monitoring.

| What changed | Name | Where it shows |
|---|---|---|
| The inputs | Data drift | Comparison of live inputs with the baseline |
| The right answer for the same input | Concept drift | Business metrics and user feedback |
| Prediction accuracy | Model quality drift | Predictions matched with real outcomes |
| Results between groups | Bias drift | Outcomes measured by group |
| Which inputs drive the prediction | Feature attribution drift | Ranking of influential inputs |

### Exam cues

- If the question says nothing has failed but results are slipping, think drift, because quality can fall while the system stays healthy.
- If the question says outcomes are known only much later, think monitoring the inputs, because they change before accuracy can be measured.
- If the question says a seasonal peak triggers alerts, think a baseline that includes normal variation, because an expected swing is not drift.

### Remember

- Baseline, scheduled comparison, alert, diagnosis, fix, new baseline.
- Accuracy needs real outcomes; confidence scores do not replace them.
- Five kinds of drift: data, concept, model quality, bias and feature attribution.

> **Trap:** Slow responses under heavy load are a system health problem. Retraining the model does not fix them.

> **Trap:** Automatic retraining on every alert can learn from faulty data. Find the cause first.
