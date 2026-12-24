---
title: "Tuning the tabular algorithms"
level: associate
order: 65
facts:
  - id: ll-weights
    text: "In SageMaker AI linear learner, positive_example_weight_mult set to balanced gives errors on both classes of a binary problem equal impact on the training loss, and balance_multiclass_weights gives every class equal importance in a multiclass one."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ll_hyperparameters.html
  - id: ll-target
    text: "For a binary linear learner, binary_classifier_model_selection_criteria can be precision_at_target_recall, which holds recall at target_recall and maximizes precision, or recall_at_target_precision, which does the reverse; both targets default to 0.8 and the default criterion is accuracy."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ll_hyperparameters.html
  - id: ll-models
    text: "Linear learner can train many models in parallel in one job and keeps the best one on the validation data, or on a sample of the training data when there is no validation channel."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/linear-learner.html
  - id: xgb-gamma
    text: "In SageMaker AI XGBoost, gamma is the minimum loss reduction needed to split a leaf node further; a larger value makes the algorithm more conservative."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html
  - id: xgb-metric
    text: "XGBoost eval_metric sets the metric for the validation data; the default follows the objective, such as rmse for regression and error for classification."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html
  - id: auc
    text: "AUC measures a binary classifier across all possible classification thresholds, and 0.5 means it is no better than random."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html
  - id: knn-steps
    text: "SageMaker AI k-NN training samples the data, can reduce its dimensions, and builds an index that makes neighbor lookups fast at inference."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/k-nearest-neighbors.html
  - id: knn-reduce
    text: "k-NN reduces dimensions with one of two methods, sign or fjlt; the noise that this adds to the data can lower accuracy."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/kNN_how-it-works.html
  - id: knn-reduce-when
    text: "k-NN dimension reduction is typically used above 1,000 dimensions; it lowers the memory that the model needs and its inference latency."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/k-nearest-neighbors.html
  - id: knn-k
    text: "No single k works best for every k-NN use case, so several values must be tried; a higher k generally copes better with noisy data."
    source: https://aws.amazon.com/what-is/k-nn-in-machine-learning/
  - id: knn-sample
    text: "The k-NN sample_size hyperparameter sets how many training points are sampled for the index; when a large k is being considered, sampling often cuts inference cost at similar accuracy."
    source: https://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-supports-knn-classification-and-regression/
  - id: elbow
    text: "The elbow method trains k-means for several values of k, plots the distance to the centroids, and picks the k where the error stops falling sharply."
    source: https://aws.amazon.com/blogs/machine-learning/k-means-clustering-with-amazon-sagemaker/
  - id: kmeans-init
    text: "SageMaker AI k-means picks its starting centers with the init_method hyperparameter, random or k-means++; k-means++ favors points far from the centers already chosen."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/algo-kmeans-tech-notes.html
  - id: pca-modes
    text: "SageMaker AI PCA has a regular mode, for sparse data with a moderate number of rows and features, and a randomized mode, an approximation for large numbers of both."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/how-pca-works.html
cards:
  - id: ai-ml-fundamentals-070
    q: "A binary SageMaker AI linear learner must catch at least 90% of positives, with as few false alarms as possible. Which setting expresses that?"
    a: "`precision_at_target_recall` as the model selection criterion, with `target_recall` at 0.9.\nIt holds recall and maximizes precision."
    facts: [ll-target]
  - id: ai-ml-fundamentals-071
    q: "A SageMaker AI linear learner sorts records into five classes of very uneven size. Which hyperparameter gives the classes equal importance?"
    a: "`balance_multiclass_weights` set to true.\n`positive_example_weight_mult` is only for binary problems."
    trap: true
    facts: [ll-weights]
  - id: ai-ml-fundamentals-072
    q: "Does SageMaker AI linear learner need a separate training job for each candidate setting before it can compare models?"
    a: "No. One job can train many models in parallel and keep the best.\nAdd a validation channel so that the choice does not rest on training data."
    trap: true
    facts: [ll-models]
  - id: ai-ml-fundamentals-073
    q: "A SageMaker AI XGBoost model keeps adding splits that barely improve the loss. Which hyperparameter blocks weak splits?"
    a: "Raise `gamma`, the minimum loss reduction for another split.\nLarger values are more conservative."
    facts: [xgb-gamma]
  - id: ai-ml-fundamentals-074
    q: "A SageMaker AI XGBoost classifier must be judged on how well it ranks positives over negatives, before a cut-off is chosen. Is the default eval_metric right?"
    a: "No. The default for classification is `error`.\nUse `auc`, which covers all thresholds."
    trap: true
    facts: [xgb-metric, auc]
  - id: ai-ml-fundamentals-075
    q: "A SageMaker AI k-NN model has thousands of features and slow, memory-hungry inference. What can its training job do, and what is the risk?"
    a: "**Dimension reduction**, with `sign` or `fjlt`.\nIt shrinks the model and latency, but the added noise can reduce accuracy."
    facts: [knn-steps, knn-reduce, knn-reduce-when]
  - id: ai-ml-fundamentals-076
    q: "A SageMaker AI k-NN classifier is easily misled by single noisy neighbors. Should k go up or down?"
    a: "Up. A higher k generally copes better with noise.\nTest several values, because no k is best everywhere."
    facts: [knn-k]
  - id: ai-ml-fundamentals-077
    q: "How can a team choose the number of clusters for a SageMaker AI k-means model when no labels exist?"
    a: "With the **elbow method**. Train several values of k, plot the error, and pick the bend.\nThe lowest error is no guide, because it keeps falling as k grows."
    trap: true
    facts: [elbow]
  - id: ai-ml-fundamentals-078
    q: "SageMaker AI k-means runs give poor clusters because the random starting centers sit close together. Which setting helps?"
    a: "`init_method` set to `k-means++`, which favors starting centers far apart."
    facts: [kmeans-init]
  - id: ai-ml-fundamentals-079
    q: "A dataset has a very large number of rows and features. Which SageMaker AI PCA mode fits?"
    a: "**Randomized**, which uses an approximation.\nRegular mode is for sparse data of moderate size."
    facts: [pca-modes]
---
Each built-in algorithm for tables has a few settings that decide the result. Learn which one states the goal, which one fights overfitting and which one saves compute.

### How it works

1. Write the goal as a metric, such as a recall you must reach.
2. Correct uneven classes with weights.
3. Limit complexity until validation results stop improving.
4. Reduce the data only when size or latency is the problem, and check accuracy again.

| Problem | Setting |
|---|---|
| Uneven binary classes, linear learner | `positive_example_weight_mult` = `balanced` |
| Uneven multiple classes, linear learner | `balance_multiclass_weights` |
| A minimum recall or precision | Selection criterion plus its target |
| Weak splits in XGBoost | Higher `gamma` |
| Threshold not chosen yet | `auc` as the XGBoost `eval_metric` |
| Slow k-NN inference | `sample_size`, dimension reduction |
| Unknown number of clusters | Elbow method |
| Large PCA input | Randomized mode |

### Exam cues

- If the question says keep recall at a target and get the best precision, think `precision_at_target_recall`, because recall is the fixed side.
- If the question says choose k for k-means, think the elbow method, because clusters after the bend add little.
- If the question says noisy neighbors in k-NN, think a higher k, because more votes dilute one bad point.

### Remember

- Linear learner targets default to 0.8, and its default criterion is accuracy.
- XGBoost defaults: `error` for classification, `rmse` for regression.
- k-NN: reduce dimensions typically above 1,000.

> **Trap:** The k of k-NN is a number of neighbors. The k of k-means is a number of clusters.
