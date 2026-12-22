---
title: Where bias enters the AI lifecycle
level: foundational
order: 25
facts:
  - id: every-stage
    text: Fairness should be examined at each stage of the machine learning lifecycle, from problem formation and dataset building to deployment, monitoring and feedback.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-configure-processing-jobs.html
  - id: framing
    text: Fairness work starts while the problem is being framed, by asking whether an algorithm is the right approach and how it could affect different user groups.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlops02-bp06.html
  - id: inherited-labels
    text: Bias already present in training labels or features can be carried forward by the model.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlops02-bp06.html
  - id: outdated
    text: An AI system trained on old historical data may give answers that no longer fit current conditions.
    source: https://aws.amazon.com/what-is/ai-bias/
  - id: selection
    text: Selection bias occurs when the collected data does not represent the population, for example because sampling was not random.
    source: https://aws.amazon.com/what-is/ai-bias/
  - id: quality-limits
    text: Each dataset needs minimum quality thresholds, such as limits on missing values and coverage of demographic groups, before a team uses it.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raidp02-bp02.html
  - id: loops
    text: Teams should ask whether a model creates feedback loops that make its outcomes more unfair over time.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-configure-processing-jobs.html
  - id: independent-labels
    text: Human experts who label a random sample of cases provide an independent comparison with the model's predictions.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf06-bp01.html
  - id: in-use
    text: The way people interact with an AI system can introduce new bias after launch.
    source: https://aws.amazon.com/what-is/ai-bias/
  - id: segment-audit
    text: Responsible AI practice includes regular audits of outcomes across customer segments.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/responsible-ai.html#fairness
  - id: scheduled-check
    text: Bias monitoring sets an allowed range for a fairness metric, checks it at regular intervals and raises an alert when the result falls outside that range.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-monitor-bias-drift.html
  - id: bias-owner
    text: A procedure for detected bias should name who reviews it and which remediation steps follow.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlops02-bp06.html
  - id: rebalance
    text: Imbalances in training data can be reduced by resampling, weighting or adding synthetic examples for underrepresented groups.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlrel03-bp04.html
cards:
  - id: responsible-ai-041
    q: A model is trained to predict what managers decided in the past. Why can this target create bias even with plentiful data?
    a: It copies the managers' judgment, including any unequal treatment. Choose a target that measures the real result the business wants.
    trap: true
    facts: [inherited-labels, framing]
  - id: responsible-ai-042
    q: A model's decisions determine which outcomes the company ever observes, and the model is retrained on those outcomes. What risk does this create?
    a: A feedback loop. Each round learns from a sample the model selected, so an early skew can grow even though nobody changed the algorithm.
    facts: [loops, selection]
  - id: responsible-ai-043
    q: A biased AI model learns only from cases it approved. Will retraining it more often fix the bias?
    a: No. The new data has the same blind spot. Gather independent evidence on excluded cases, such as expert review or a controlled random sample.
    trap: true
    facts: [loops, selection, independent-labels]
  - id: responsible-ai-044
    q: A training dataset meets its overall completeness target, but most missing values come from one customer group. Is the dataset ready to use?
    a: No. Check quality for each group as well as overall. Fix or assess the gap before training.
    trap: true
    facts: [quality-limits]
  - id: responsible-ai-045
    q: A business process changed recently, but its AI model was trained on records from before the change. What should the team check?
    a: Whether the data still reflects the current process. Outdated history can produce unsuitable results, so refresh the dataset if needed.
    facts: [outdated]
  - id: responsible-ai-046
    q: An AI model's recommendations look fair, but employees can accept or override them. What should fairness monitoring measure?
    a: The final decisions by group as well as the model's output. People's choices can add bias after the recommendation.
    facts: [in-use, segment-audit]
  - id: responsible-ai-047
    q: What does a workable control for bias drift need besides a fairness metric?
    a: "- A maximum acceptable gap between groups\n- A schedule for checking it\n- A named owner who investigates and acts"
    facts: [scheduled-check, bias-owner]
  - id: responsible-ai-048
    q: Name four points in the AI lifecycle where bias can enter.
    a: "- Framing, through the chosen prediction target\n- Data, through missing groups, old records or biased labels\n- Use, through how people act on the output\n- Feedback, through retraining on outcomes the model shaped"
    facts: [every-stage, framing, inherited-labels, in-use, loops]
---
Bias can enter before any data is collected and keep growing after launch. A single fairness test before release misses most of these entry points, so each stage needs its own check.

### How it works

1. **Framing:** ask what the model should predict. A label that records past discretionary decisions also records their bias.
2. **Data:** check that records are current, that every group is covered and that gaps are not concentrated in one group.
3. **Training:** reduce imbalances, for example by resampling or weighting.
4. **Use:** compare final outcomes across groups, including decisions that people changed.
5. **Feedback:** ask whether the model decides which outcomes are observed. If it does, collect evidence on the cases it excluded.
6. **Monitoring:** check a fairness limit on a schedule and give a named owner the investigation.

| Stage | How bias enters | What to check |
|---|---|---|
| Framing | The target stands in for past opinion | Does the label measure the real outcome? |
| Data | Missing groups, outdated records | Quality and coverage by group |
| Use | People apply or override outputs unevenly | Final decisions by group |
| Feedback | The model selects its own future data | Evidence on excluded cases |

### Exam cues

- If the question says the model is retrained on results of its own decisions, think feedback loop, because the sample is no longer independent.
- If the question says the overall data quality target is met, think quality by group, because an average can hide a concentrated gap.
- If the question says the label comes from past human decisions, think a better target, because more data of the same kind repeats the bias.

### Remember

- Bias enters through framing, data, use and feedback.
- Bias drift monitoring needs a limit, a schedule and an owner.
- Fix the data or the target before retraining.

> **Trap:** Frequent retraining does not remove bias that comes from the training records. It can reinforce it.

> **Trap:** A recommendation the model made is not a verified outcome. Do not use it as a training label without independent evidence.
