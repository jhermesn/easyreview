---
title: Class imbalance and resampling
level: associate
order: 70
facts:
  - id: accuracy
    text: SageMaker Canvas accuracy measures the proportion of correct predictions; balanced accuracy accounts for differing positive and negative class sizes.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-metrics.html
  - id: precision-recall
    text: SageMaker Canvas precision measures correct positives among positive predictions, while recall measures detected positives among actual positives; F1 is their harmonic mean.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-metrics.html
  - id: oversample
    text: Data Wrangler Balance data random oversampling duplicates observations from an underrepresented category.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html
  - id: undersample
    text: Data Wrangler random undersampling removes observations from an overrepresented category to reach a chosen proportion.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html
  - id: smote
    text: Data Wrangler SMOTE synthesizes minority examples by interpolating neighboring samples, using numeric features to calculate distances.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html
  - id: mixed-features
    text: Data Wrangler SMOTE supports mixed numeric and non-numeric features; it interpolates numeric values and copies non-numeric values from one of the contributing examples.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html
  - id: vectors
    text: Data Wrangler Balance data does not support datasets containing column vectors.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html
  - id: bias-measures
    text: SageMaker Clarify CI compares the number of records across facet groups, while DPL compares positive-outcome proportions across groups; these pre-training metrics do not depend on model outputs.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html
  - id: clarify-availability
    text: As of December 2026, SageMaker Clarify is closed to new customers; existing customers can continue using it, with no new features planned.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html
  - id: class-weight
    text: "XGBoost scale_pos_weight balances positive and negative weights for unbalanced classes; a typical value is negative cases divided by positive cases."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html
  - id: sample-weights
    text: "SageMaker Autopilot sample weights can give a minority class more importance, so the model is not biased toward the majority class."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html
  - id: threshold
    text: "The threshold above which a prediction counts as positive is adjustable: raising it gives fewer false positives but more false negatives."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html
  - id: split-first
    text: "Split the data before any technique that corrects class imbalance; otherwise information from the test set can leak into the training set."
    source: https://aws.amazon.com/blogs/machine-learning/detect-fraudulent-transactions-using-machine-learning-with-amazon-sagemaker/
  - id: smaller-set
    text: "Random undersampling reduces the number of majority examples in the transformed data, while random oversampling adds copies of minority examples."
    source: https://aws.amazon.com/blogs/machine-learning/balance-your-data-for-machine-learning-with-amazon-sagemaker-data-wrangler/
  - id: image-augmentation
    text: "The SageMaker AI image classification algorithm can augment training images with random crops and horizontal flips, color changes, and random rotation, shear and aspect ratio changes."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/IC-Hyperparameter.html
  - id: rare-images
    text: "AWS gives rare diseases as a case where augmented images supply training data that the source images lack."
    source: https://aws.amazon.com/what-is/data-augmentation/
cards:
  - id: data-preparation-049
    q: A SageMaker Canvas binary classifier always predicts the negative class in data with 1% positives. Does 99% accuracy prove it detects positives?
    a: No. It detects none of the positives. Inspect recall and balanced accuracy rather than accuracy alone.
    trap: true
    facts: [accuracy, precision-recall]
  - id: data-preparation-050
    q: A SageMaker Data Wrangler workflow must increase minority examples by reusing existing observations. Which balance operator fits?
    a: Random oversampling. It duplicates minority observations.
    facts: [oversample]
  - id: data-preparation-051
    q: A SageMaker Data Wrangler workflow can discard majority observations to reach a target class proportion. Which operator fits?
    a: Random undersampling. It removes observations from the overrepresented category.
    facts: [undersample]
  - id: data-preparation-052
    q: A SageMaker Data Wrangler workflow needs new minority examples between existing numeric neighbors. Which operator fits?
    a: SMOTE. It synthesizes examples by interpolation rather than duplicating rows.
    facts: [smote, oversample]
  - id: data-preparation-053
    q: Does SageMaker Data Wrangler SMOTE reject every dataset containing non-numeric features?
    a: No. It uses numeric features for distance and interpolation, and copies non-numeric values from contributing examples.
    trap: true
    facts: [smote, mixed-features]
  - id: data-preparation-054
    q: Can SageMaker Data Wrangler Balance data operate on a dataset containing column vectors?
    a: No. That input structure is unsupported by the balance operation.
    trap: true
    facts: [vectors]
  - id: data-preparation-055
    q: A SageMaker Canvas classifier catches every actual positive by predicting every row positive. Is recall alone enough to assess it?
    a: No. Inspect precision too; F1 combines precision and recall, while recall alone can be perfect for that classifier.
    trap: true
    facts: [precision-recall]
  - id: data-preparation-091
    q: "A SageMaker AI XGBoost model has 1 positive per 99 negatives, and the data must not be resampled. Which setting helps?"
    a: "scale_pos_weight, typically near 99, the ratio of negative to positive cases."
    facts: ["class-weight"]
  - id: data-preparation-092
    q: "A SageMaker AI classifier misses too many positives, and more false alarms are acceptable. How should the threshold move?"
    a: "Lower it. Raising the threshold gives fewer false positives but more false negatives."
    facts: ["threshold"]
  - id: data-preparation-104
    q: "A team applies SMOTE to all its data and then splits it for training and testing in Amazon SageMaker AI. Why are the test scores too good?"
    a: "Synthetic examples carry information from test rows into training: **leakage**.\nSplit first, then resample only the training set. The test set keeps the real class distribution."
    trap: true
    facts: [split-first, smote]
  - id: data-preparation-105
    q: "An image dataset for Amazon SageMaker AI has few pictures of one class. What is the image counterpart of SMOTE?"
    a: "**Augmentation** of that class: crops, flips, color changes and rotation.\nSMOTE interpolates numeric features of tabular rows."
    facts: [image-augmentation, rare-images, smote]
  - id: data-preparation-106
    q: "A small, imbalanced dataset is prepared in SageMaker Data Wrangler. Is random undersampling a good first choice?"
    a: "No. It removes majority rows from data that is already scarce.\nOversampling or SMOTE keeps every row."
    trap: true
    facts: [smaller-set, undersample, smote]
---
Class imbalance means some target categories have fewer examples than others. Data Wrangler can change their proportions by duplicating, removing or synthesizing observations. Evaluate what the model detects as well as how often it is correct overall.

### How it works

1. Inspect the class distribution and choose metrics that expose minority-class performance. Accuracy alone can hide missed positives. Split the data now, and resample only the training part.
2. Choose a balance operator according to whether existing minority examples should be repeated, majority examples removed or synthetic minority examples created.
3. Check the input structure. Data Wrangler SMOTE supports mixed features, but Balance data does not support column vectors.
4. Without changing the data, weight the minority class more, or move the decision threshold to match the cost of each error.
5. Review precision and recall together. When examining demographic groups, distinguish record-count imbalance from differences in positive-label proportions.

| Operator | Effect |
|---|---|
| Random oversampling | Duplicate minority observations |
| Random undersampling | Remove majority observations; fits when data is plentiful |
| SMOTE | Interpolate synthetic minority observations |
| Image augmentation | New images from crops, flips, color changes and rotation |
| Class weights | Data unchanged, minority errors weigh more |
| Decision threshold | Trades false positives for false negatives |

### Exam cues

- If the question says high accuracy but missed rare positives, think recall and balanced accuracy, because overall correctness hides class size differences.
- If the question says synthesize neighboring minority observations, think SMOTE, because it interpolates examples.
- If the question says a rare image class, think augmentation of that class, because SMOTE works on numeric features.
- If the question says resampling before the split, think leakage, because test information reaches training.
- If the question says mixed numeric and categorical inputs, inspect Data Wrangler's SMOTE behavior, because non-numeric features are copied from contributors.

### Remember

- Precision concerns positive predictions; recall concerns actual positives.
- F1 combines precision and recall through their harmonic mean.
- Split first, then resample the training set only.
- CI measures facet sizes; DPL measures positive-label proportions.
- As of December 2026, Clarify is closed to new customers.

> **Trap:** Target class imbalance and demographic facet imbalance are different measurements. Equal demographic group sizes do not establish equal positive-outcome proportions.
