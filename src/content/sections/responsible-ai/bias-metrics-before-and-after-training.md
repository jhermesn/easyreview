---
title: Bias metrics before and after training
level: associate
order: 70
facts:
  - id: facet
    text: A facet is the column or feature that holds the attribute bias is measured on, and the metrics compare a favored group (facet a) with a disfavored group (facet d).
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-detect-data-bias.html
  - id: ci
    text: Class imbalance (CI) is a pre-training metric that measures the difference in the number of members between facet values, without looking at outcomes.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html
  - id: dpl
    text: DPL, the difference in proportions of labels, compares how often each facet value has a positive observed label, and values near zero mean similar proportions.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html
  - id: cdd
    text: Conditional demographic disparity (CDD) compares each group's share of rejections and acceptances within subgroups and averages the results, which is needed to rule out Simpson's paradox.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-data-bias-metric-cddl.html
  - id: distances
    text: KL divergence, Jensen-Shannon divergence, total variation distance and Kolmogorov-Smirnov measure how far apart the label distributions of the facets are.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html
  - id: dppl
    text: Difference in positive proportions in predicted labels (DPPL) is facet a's share of positive predictions minus facet d's; near zero means demographic parity, and a DPPL larger than DPL shows that this bias grew in training.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-post-training-bias-metric-dppl.html
  - id: di
    text: Disparate impact (DI) is facet d's share of positive predictions divided by facet a's, so 1 is parity and a value below 1 means facet a gets more positive predictions.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-post-training-bias-metric-di.html
  - id: error-gaps
    text: Accuracy difference compares how accurate predictions are for each facet, and recall difference compares how many true positives the model finds in each.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-post-training-bias.html
  - id: collection-bias
    text: Measurement bias comes from errors in how data is collected, label bias from annotators' unconscious assumptions, and selection bias from data that does not represent the population.
    source: https://aws.amazon.com/what-is/ai-bias/
  - id: proxies
    text: Feature attributions can show whether protected attributes, or other features that act as proxies for them, have too much influence on outcomes.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlops02-bp06.html
  - id: stratified
    text: Data Wrangler stratified splits give each value of the chosen column proportional representation in every split.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: replacement
    text: As of December 2026 SageMaker Clarify is closed to new customers, and AWS describes computing the same bias metrics with pandas and scikit-learn in your own pipeline.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html
  - id: dpl-sign
    text: "DPL is facet a's proportion of positive labels minus facet d's. It ranges from -1 to 1: positive means facet a has the higher proportion, negative means facet d has it."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-data-bias-metric-true-label-imbalance.html
cards:
  - id: responsible-ai-066
    q: A dataset has far more rows for one age group than for another. Which SageMaker Clarify pre-training metric measures this?
    a: "**Class imbalance (CI)**.\nIt compares the number of members per facet and ignores the outcomes."
    facts: [ci, facet]
  - id: responsible-ai-067
    q: Two groups are the same size in a training set, but one has far fewer approved records. Which bias metric shows this before training?
    a: "**DPL**, difference in proportions of labels.\nCI would be near zero, because CI only counts members."
    trap: true
    facts: [dpl, ci]
  - id: responsible-ai-068
    q: Overall approval rates differ by group, but the groups apply to departments with very different approval rates. Which metric accounts for this?
    a: "**Conditional demographic disparity (CDD)**, conditioned on department.\nIt avoids the misleading total known as Simpson's paradox."
    facts: [cdd]
  - id: responsible-ai-069
    q: A model approves 30% of one group and 60% of the favored group. What is the disparate impact, and what value would mean parity?
    a: "**DI is 0.5**, and **1** means parity.\nDI is a ratio: disfavored share divided by favored share."
    facts: [di]
  - id: responsible-ai-070
    q: A model gives both groups positive predictions at the same rate, but misses more true positives in one group. Which bias metric exposes this?
    a: "**Recall difference**.\nIt compares how many true positives are found per group. DPPL can be near zero here."
    trap: true
    facts: [error-gaps, dppl]
  - id: responsible-ai-071
    q: The gap in positive predictions between two groups (DPPL) is larger than the gap in the training labels (DPL). What does this show?
    a: "**Training increased the bias** in positive proportions.\nDPL measures the data, DPPL the model's predictions."
    facts: [dppl, dpl]
  - id: responsible-ai-072
    q: A protected attribute was dropped from the training data, yet outcomes still differ by group. How can a team find which other features are standing in for it?
    a: "Check **feature attributions**.\nA proxy feature shows up with a large influence on the outcomes."
    facts: [proxies]
  - id: responsible-ai-073
    q: A new AWS customer needs bias metrics for a tabular model, and SageMaker Clarify is not open to it. What can it do?
    a: "Compute the same formulas with **pandas and scikit-learn** in its own pipeline.\nThe metrics are arithmetic on label and prediction counts."
    facts: [replacement]
  - id: responsible-ai-108
    q: "A SageMaker Clarify report shows a DPL of -0.4. What does the sign say?"
    a: "**Facet d** has the higher proportion of positive labels.\nA positive DPL would point to facet a."
    trap: true
    facts: [dpl-sign]
  - id: responsible-ai-109
    q: "A dataset has a high positive DPL in SageMaker Clarify. Does duplicating random rows of facet d lower it?"
    a: "No. Copying positive and negative rows alike keeps the proportion.\nAdd **positive** rows in facet d or remove **positive** rows from facet a."
    trap: true
    facts: [dpl-sign, dpl]
---
Bias metrics turn "is this unfair?" into numbers that compare groups. Some read only the training data and work with any model. Others need the model's predictions.

A facet is the attribute you compare, such as an age group. Facet a is the group the bias favors and facet d the group it disfavors.

### How it works

1. Choose the facet and the outcome that counts as positive.
2. Before training, compare group sizes (CI) and positive labels (DPL, CDD).
3. After training, compare predictions (DPPL, DI) and errors (accuracy and recall difference).
4. Fix the cause in collection, then resample, reweight or add synthetic examples for the small group.
5. To bring DPL toward 0, change the share of positive labels inside a group, not the size of the group.
6. Split with stratification so that each set keeps the groups.

| Metric | Needs a model | Compares | Balanced at |
|---|---|---|---|
| CI | No | Group sizes | 0 |
| DPL | No | Positive labels | 0 |
| CDD | No | Disparity within subgroups | 0 |
| KL, JS, TVD, KS | No | Whole label distributions | 0 |
| DPPL | Yes | Positive predictions, as a difference | 0 |
| DI | Yes | Positive predictions, as a ratio | 1 |
| Accuracy, recall difference | Yes | Errors per group | 0 |

| Kind of bias | Where it comes from | Cure in collection |
|---|---|---|
| Selection | Data does not represent the population | Sample randomly, collect the missing groups |
| Measurement | Errors in how data is collected | Fix the collection method |
| Label | Annotators' assumptions | Guidelines and review of annotators |

For text, image or audio sets, count groups, labels, languages or accents from metadata. Compare each share with the population you will serve.

### Exam cues

- If the question says one group has few records, think CI, because it counts members.
- If the question says one group has fewer positive labels, think DPL.
- If the question says the difference disappears or reverses by department or region, think CDD.
- If the question says ratio of positive predictions, think DI.
- If the question says the model finds fewer real cases in one group, think recall difference.

### Remember

- DPL above 0: facet a has more positive labels. Below 0: facet d has.
- A difference near 0 is balanced; a ratio near 1 is balanced.
- Pre-training metrics do not use model outputs.
- As of December 2026, Clarify is closed to new customers; the formulas can be computed with your own code.

> **Trap:** Equal group sizes do not mean fair labels. CI can be zero while DPL is large.

> **Trap:** Removing the sensitive column does not prove fairness. Another feature can stand in for it, so keep the attribute aside to measure outcomes.
