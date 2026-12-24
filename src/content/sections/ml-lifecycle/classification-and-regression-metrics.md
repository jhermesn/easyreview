---
title: Metrics worked out
level: associate
order: 60
facts:
  - id: formulas
    text: "In SageMaker Canvas, precision is TP/(TP+FP), recall is TP/(TP+FN) and F1 is 2 x precision x recall / (precision + recall)."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-metrics.html
  - id: specificity
    text: Specificity, or true negative rate, is TN/(TN+FP).
    source: https://aws.amazon.com/blogs/machine-learning/create-a-model-for-predicting-orthopedic-pathology-using-amazon-sagemaker/
  - id: threshold
    text: Raising the classification threshold gives fewer false positives but more false negatives.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html#autopilot-metrics
  - id: pr-curve
    text: Precision-recall curves are an alternative to ROC curves when class distribution is heavily skewed, especially when the rare positive class is the one of interest.
    source: https://aws.amazon.com/blogs/machine-learning/automatically-generate-model-evaluation-metrics-using-sagemaker-autopilot-model-quality-reports/
  - id: macro
    text: Amazon Comprehend custom classification reports macro F1, the unweighted average of the per-label F1 scores, and also micro precision, recall and F1 based on overall scores.
    source: https://docs.aws.amazon.com/comprehend/latest/dg/cer-doc-class.html
  - id: regression-errors
    text: MAE averages absolute errors, MSE averages squared errors, and RMSE indicates the presence of large errors and outliers.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-metrics.html
  - id: mape
    text: MAPE is the mean absolute difference between predicted and actual values divided by the actual values, expressed as a percentage.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-metrics.html
  - id: residuals
    text: Residuals are actual minus predicted values; residuals normally distributed around zero suggest a good fit, while skew or outliers may point to overfitting or other problems.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-advanced-metrics.html
  - id: baseline
    text: AWS advises establishing a baseline model with a simple algorithm and obvious features before exploring alternatives.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf04-bp02.html
  - id: r2-negative
    text: A negative R2 indicates a poor fit, where a constant prediction outperforms the model.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html#autopilot-metrics
  - id: leakage
    text: In Data Wrangler target leakage analysis, a feature with an ROC AUC of 1 has perfect predictive ability, which often indicates target leakage.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-analyses.html
  - id: logloss
    text: Log loss (cross-entropy) evaluates the quality of probability outputs and penalizes wrong predictions made with high probability.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-metrics.html
  - id: matrix-axes
    text: "In the confusion matrix of a SageMaker Autopilot quality report, rows are actual labels, columns are predicted labels, and a darker cell holds more samples."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-model-insights.html
  - id: matrix-multiclass
    text: "In a multiclass confusion matrix from Amazon Comprehend, correct predictions are on the diagonal and every value off it is an error between two labels; more training examples for that pair improve the classifier."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/conf-matrix.html
cards:
  - id: ml-lifecycle-047
    q: A SageMaker Canvas classifier has 40 true positives, 10 false positives and 60 false negatives. What are precision and recall?
    a: "Precision 0.8 (40/50) and recall 0.4 (40/100).\nPrecision divides by predicted positives, recall by actual positives."
    facts: [formulas]
  - id: ml-lifecycle-048
    q: A SageMaker Canvas model has precision 0.8 and recall 0.4. What is its F1, and why is it below the simple average of 0.6?
    a: "About 0.53 (0.64 / 1.2). F1 is the harmonic mean, which stays closer to the lower value."
    facts: [formulas]
  - id: ml-lifecycle-049
    q: An AWS classifier has 900 true negatives and 100 false positives. What is its specificity?
    a: "0.9 (900/1,000). Specificity is TN/(TN+FP), the true negative rate."
    facts: [specificity]
  - id: ml-lifecycle-050
    q: An AWS ML team raises the decision threshold of a binary classifier. Which errors become more common?
    a: False negatives, while false positives drop. Choose the threshold by the cost of each error.
    facts: [threshold]
  - id: ml-lifecycle-051
    q: A SageMaker classifier has very rare positives and they are the class that matters. Which curve should be read besides ROC?
    a: The precision-recall curve, which is informative under heavy class skew.
    facts: [pr-curve]
  - id: ml-lifecycle-052
    q: An Amazon Comprehend custom classifier has a rare label that performs badly. Does macro F1 show this strongly or hide it?
    a: Strongly. Macro F1 averages the per-label scores without weighting, so a rare label counts as much as a common one.
    facts: [macro]
  - id: ml-lifecycle-053
    q: A SageMaker Canvas forecast of sales is judged in percent, but many actual values are close to zero. Is MAPE a good choice?
    a: "No. MAPE divides by the actual value, so tiny actuals inflate it.\nUse a unit-based error such as MAE or RMSE."
    trap: true
    facts: [mape, regression-errors]
  - id: ml-lifecycle-054
    q: A SageMaker Canvas residual chart is strongly skewed with outliers. What does it suggest?
    a: A possible overfit or another problem. A good fit shows residuals normally distributed around zero.
    facts: [residuals]
  - id: ml-lifecycle-055
    q: A feature in a SageMaker Data Wrangler analysis predicts the target with ROC AUC 1.0. Should the team celebrate?
    a: "No. It often indicates target leakage, such as data that would not exist at prediction time."
    trap: true
    facts: [leakage]
  - id: ml-lifecycle-056
    q: In SageMaker Canvas, two classifiers have equal accuracy, but one makes wrong predictions with very high probability. Which metric exposes this?
    a: Log loss, which judges the probability outputs and penalizes confident mistakes.
    facts: [logloss]
  - id: ml-lifecycle-062
    q: "In a SageMaker Autopilot confusion matrix, the cell in row \"cat\" and column \"dog\" holds 40. What does it mean?"
    a: "**40 actual cats were predicted as dogs**.\nRows are actual labels and columns are predicted labels."
    facts: [matrix-axes]
  - id: ml-lifecycle-063
    q: "An Amazon Comprehend multiclass confusion matrix has one large value off the diagonal. What does it show, and what can be done?"
    a: "Which **two classes the model confuses**.\nAdd training examples for those two classes; overall accuracy would hide the pair."
    facts: [matrix-multiclass]
---
A metric turns predictions into a number you can act on. Work from the confusion matrix for classes and from the errors for numbers, then compare with a baseline.

### How it works

1. Count TP, FP, TN and FN at a chosen threshold.
2. Compute the rates, then check a curve across thresholds.
3. For numbers, choose an error metric by how large errors should count.
4. Compare with the baseline and look at residuals.

| Need | Read |
|---|---|
| Right positives among alarms | Precision: TP/(TP+FP) |
| Positives found | Recall: TP/(TP+FN) |
| Negatives found | Specificity: TN/(TN+FP) |
| Rare positives across thresholds | Precision-recall curve |
| Classes counted equally | Macro average |
| Confidence of probabilities | Log loss |
| Large errors punished | MSE, RMSE |

### Exam cues

- If the question gives confusion matrix counts, compute with the formulas above.
- If the question says fewer false alarms, think a higher threshold, because it trades them for more misses.
- If the question says a suspiciously perfect score, think leakage, because a feature may reveal the target.
- If the question says is the model useful, think baseline, because a score has meaning against one.
- If the question shows a confusion matrix, read the axis labels first, because swapping actual and predicted swaps false positives and false negatives.
- If the question says which classes are mixed up, think the cells off the diagonal, because each one pairs an actual label with a predicted one.

### Remember

- F1 is the harmonic mean.
- Higher threshold: fewer FP, more FN.
- Negative R2 is worse than a constant.
- Diagonal of a confusion matrix: correct predictions.

> **Trap:** MAPE divides by the actual value, so actuals near zero make it misleading.
