---
title: Sampling and dataset splits
level: associate
order: 40
facts:
  - id: sample-methods
    text: SageMaker Data Wrangler offers Limit sampling from the start of a dataset, randomized sampling, and stratified sampling that represents the source distribution.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: reproducible-sample
    text: SageMaker Data Wrangler sampling accepts an integer random seed to make a sample reproducible.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: databrew-methods
    text: The DataBrew project creation guide offers first-n and random-row sampling; smaller samples make interactive transformations faster, while larger samples better reflect the source data.
    source: https://docs.aws.amazon.com/databrew/latest/dg/projects.html
  - id: bernoulli
    text: Athena TABLESAMPLE BERNOULLI chooses individual rows with the specified probability while scanning all physical table blocks.
    source: https://docs.aws.amazon.com/athena/latest/ug/select.html
  - id: system
    text: Athena TABLESAMPLE SYSTEM includes or skips logical segments as units; its behavior depends on the connector and does not guarantee independent row sampling probabilities.
    source: https://docs.aws.amazon.com/athena/latest/ug/select.html
  - id: partitions
    text: AWS recommends separating ML data into training, validation and test sets to reduce overfitting and support accurate evaluation.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/data-preprocessing.html
  - id: split-methods
    text: Data Wrangler randomized splits are non-overlapping samples, ordered splits preserve sequence, and stratified splits give target values proportional representation.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: split-key
    text: Data Wrangler split by key keeps records sharing a key, such as customer_id, from appearing in more than one split.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: leakage
    text: Leakage occurs when held-out test information reaches training; removing duplicate records before splitting is one way AWS recommends reducing this risk.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/data-preprocessing.html
  - id: split-error
    text: Data Wrangler split error thresholds trade closer adherence to requested proportions for performance; setting the threshold to zero requests exact proportions.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: holdout
    text: "A holdout set, typically 20 to 30% of the data, is not used in training and measures how well the model generalizes."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-model-validation.html
  - id: kfold
    text: "k-fold cross-validation makes each of k parts the holdout once; its randomized use of all the data reduces the risk of fitting one unrepresentative split."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html
  - id: random-rare
    text: "Random sampling gives every record the same chance, so the sample may miss outliers and rare categories unless it holds all the data."
    source: https://aws.amazon.com/blogs/machine-learning/create-random-and-stratified-samples-of-data-with-amazon-sagemaker-data-wrangler/
  - id: stratified-how
    text: "Stratified sampling divides the data by a chosen column and draws a random sample from each group in proportion to its size, so rare groups are represented."
    source: https://aws.amazon.com/blogs/machine-learning/create-random-and-stratified-samples-of-data-with-amazon-sagemaker-data-wrangler/
  - id: shuffle
    text: "SageMaker AI Linear Learner needs shuffled data for best results, and training on unshuffled data may fail."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ll_how-it-works.html
cards:
  - id: data-preparation-025
    q: A SageMaker Data Wrangler sample should preserve the source distribution of a chosen category. Which sampling method fits?
    a: Stratified sampling, using that category as the stratify column.
    facts: [sample-methods]
  - id: data-preparation-026
    q: An Athena query uses TABLESAMPLE BERNOULLI to return fewer rows. Does that avoid scanning physical blocks?
    a: No. BERNOULLI still scans all physical blocks and chooses rows by probability.
    trap: true
    facts: [bernoulli]
  - id: data-preparation-027
    q: Does Athena TABLESAMPLE SYSTEM independently choose each row like BERNOULLI?
    a: No. SYSTEM selects or skips logical segments, and independent row probabilities are not guaranteed.
    trap: true
    facts: [system]
  - id: data-preparation-028
    q: A SageMaker Data Wrangler dataset contains repeated observations for each device. Which split prevents one device from appearing in multiple subsets?
    a: Split by key, using the device identifier.
    facts: [split-key]
  - id: data-preparation-029
    q: A SageMaker Data Wrangler split must retain the existing sequence of observations. Which method fits?
    a: Ordered split. It divides observations in their existing order.
    facts: [split-methods]
  - id: data-preparation-030
    q: In an AWS ML preparation workflow, why remove duplicate records before splitting training and test data?
    a: To reduce leakage. Held-out information can otherwise reach training through duplicate records.
    facts: [leakage]
  - id: data-preparation-031
    q: How can a SageMaker Data Wrangler user repeat the same randomized sample?
    a: Set a fixed integer random seed for sampling.
    facts: [reproducible-sample]
  - id: data-preparation-032
    q: A SageMaker Data Wrangler split must match its requested proportions exactly. Which error threshold should it use?
    a: Zero. Higher thresholds trade proportion accuracy for performance.
    facts: [split-error]
  - id: data-preparation-071
    q: "A small SageMaker AI training dataset gives very different results from one split to another. What evaluation fits?"
    a: "k-fold cross-validation. Each part serves as holdout once, so one unrepresentative split matters less."
    facts: ["kfold"]
  - id: data-preparation-072
    q: "A SageMaker AI model scores very well on the records it trained on. Does that show it generalizes?"
    a: "No. Measure it on a holdout set that training did not use."
    facts: ["holdout"]
    trap: true
  - id: data-preparation-089
    q: "Fewer than one percent of the records belong to a class that a small SageMaker Data Wrangler sample must contain. Why is random sampling risky?"
    a: "Every record has the same chance, so the sample can hold **very few or none** of the rare class.\nStratify on the class column to draw from each group."
    facts: [random-rare, stratified-how]
  - id: data-preparation-114
    q: "Rows for a SageMaker AI Linear Learner job are sorted by label. What should happen before training?"
    a: "**Shuffle** them, so the order carries no signal. Training may fail on unshuffled data.\nTime series is different: an ordered split keeps its sequence."
    facts: [shuffle, split-methods]
---
Sampling selects records for a smaller working dataset. Splitting assigns records to separate subsets for model development and evaluation. Choose each method according to the distribution, sequence and shared identifiers that must be preserved.

### How it works

1. Choose the sample method. Data Wrangler can take leading rows, random rows or a stratified sample.
2. Remove duplicate records before separating training, validation and test data to reduce leakage.
3. Choose randomized, ordered, stratified or key-based splitting to match the required separation.
Shuffle training rows for models without a time order, so that the order of collection does not matter.
4. Evaluate on data the model did not train on: a holdout set, or k-fold cross-validation when one split may be unrepresentative.
5. Set a seed when a sample must be reproducible. In Data Wrangler splits, choose an error threshold appropriate to the required proportion accuracy.

| Requirement | Choice |
|---|---|
| Preserve category proportions | Stratified sample or split |
| Preserve observation sequence | Ordered split |
| Keep each entity in one subset | Split by key |
| Choose individual Athena rows by probability | TABLESAMPLE BERNOULLI |
| Choose Athena segments together | TABLESAMPLE SYSTEM |

### Exam cues

- If the question says the same customer must never cross subsets, think split by key, because shared identifiers stay together.
- If the question says the rows are sorted by class or collection order, think shuffling, because training batches would follow that order.
- If the question says represent each target category proportionally, think stratification, because it preserves proportional representation.
- If the question says Athena sampling must reduce scan work, inspect the method, because BERNOULLI still scans every physical block.
- If the question says a sample misses a rare category, think stratified sampling, because it draws from every group.

### Remember

- DataBrew project creation offers first-n and random rows.
- Data Wrangler randomized splits do not overlap.
- A zero split error threshold requests exact proportions.
- Random: the same chance for every record. Stratified: a proportional share of every group.

> **Trap:** Returning fewer Athena rows does not establish a smaller scan. BERNOULLI scans all table blocks, and SYSTEM behavior depends on the connector.
