---
title: Built-in algorithms for tables
level: associate
order: 60
facts:
  - id: linear-learner
    text: SageMaker AI linear learner learns a linear function for regression or a linear threshold function for classification, from labeled examples.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/linear-learner.html
  - id: normalization
    text: Linear learner can shift features to mean zero and scale them to unit standard deviation; normalization is on by default.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ll_how-it-works.html
  - id: xgboost
    text: XGBoost is a gradient-boosted trees algorithm that combines many weaker models and supports regression, binary and multiclass classification, and ranking.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html
  - id: boosting-data
    text: AWS describes boosting algorithms as needing no data preprocessing and as having built-in routines to handle missing data.
    source: https://aws.amazon.com/what-is/boosting/
  - id: tree-best
    text: For structured or tabular data, an AWS post calls decision tree based algorithms best in class, and notes that XGBoost accepts only numerical values.
    source: https://aws.amazon.com/blogs/machine-learning/accelerate-data-preparation-using-amazon-sagemaker-data-wrangler-for-diabetic-patient-readmission-prediction/
  - id: other-tabular
    text: "SageMaker AI also has LightGBM, CatBoost (with its own processing of categorical features), the Transformer-based TabTransformer and AutoGluon-Tabular, which stacks models."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html
  - id: knn-fm
    text: k-NN predicts from the k nearest labeled points, and Factorization Machines extends a linear model to capture pairwise interactions in high-dimensional sparse data such as clicks and recommendations.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html
  - id: unsupervised
    text: PCA reduces the number of features by projecting onto principal components, and k-means finds discrete groupings; both are unsupervised.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html
  - id: xgb-hp
    text: "In SageMaker AI XGBoost, num_round is required, eta shrinks each step, max_depth raises complexity and overfitting risk, subsample samples rows, and alpha and lambda are L1 and L2 regularization, and scale_pos_weight balances unbalanced classes, typically set to negative cases divided by positive cases."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html
  - id: csv
    text: For CSV training data, SageMaker AI built-in algorithms require no header record and the target variable in the first column.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-training.html
  - id: formats
    text: SageMaker AI XGBoost accepts CSV, LibSVM or Parquet files, Factorization Machines takes recordIO-protobuf, and linear learner and k-NN take recordIO-protobuf or CSV.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/algorithms-tabular.html
  - id: fm-csv
    text: Factorization Machines trains only on recordIO-protobuf with Float32 values, because its use case is mostly sparse data, for which CSV is a poor fit.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/fact-machines.html
  - id: baseline
    text: AWS advises starting with simpler algorithms, which cost less to run, are easier to interpret and give a baseline for more complex ones.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlcost04-bp14.html
cards:
  - id: ai-ml-fundamentals-041
    q: A table has numeric and missing values with non-linear relations, and the goal is the best yes or no score. Which SageMaker AI built-in algorithm is a strong first choice?
    a: XGBoost. Boosted trees handle missing data with little preprocessing and are very strong on tabular data.
    facts: [xgboost, boosting-data, tree-best]
  - id: ai-ml-fundamentals-042
    q: A SageMaker AI model on a table must give a simple, explainable estimate of a number. Which built-in algorithm fits?
    a: Linear learner. It learns a linear function, and simple models are easier to interpret.
    facts: [linear-learner, baseline]
  - id: ai-ml-fundamentals-044
    q: Which SageMaker AI built-in algorithm suits click prediction on very sparse data where pairs of features matter?
    a: Factorization Machines, which captures pairwise interactions in high-dimensional sparse data.
    facts: [knn-fm]
  - id: ai-ml-fundamentals-045
    q: A team wants SageMaker AI PCA or k-means to predict whether a customer will leave. Will either do it?
    a: "No. Both are unsupervised: PCA reduces features and k-means groups rows.\nPredicting a target needs a supervised algorithm."
    trap: true
    facts: [unsupervised]
  - id: ai-ml-fundamentals-047
    q: A SageMaker AI XGBoost model overfits. Should max_depth go up or down, and what do alpha and lambda do?
    a: "Down. Deeper trees are more complex and likelier to overfit.\n`alpha` is L1 and `lambda` is L2 regularization; raising them is more conservative."
    facts: [xgb-hp]
  - id: ai-ml-fundamentals-048
    q: A CSV file for a SageMaker AI built-in algorithm has a header row and the label in the last column. What must change?
    a: Remove the header and move the target variable to the first column.
    trap: true
    facts: [csv]
  - id: ai-ml-fundamentals-049
    q: A team wants to start a tabular project with a deep or large ensemble model. What should it build first?
    a: A simple baseline model. It is cheaper and easier to interpret, and shows whether the complex model is worth it.
    facts: [baseline]
  - id: ai-ml-fundamentals-050
    q: A team has training data in Parquet and wants a SageMaker AI built-in tabular algorithm that reads it directly. XGBoost or Factorization Machines?
    a: XGBoost, which accepts CSV, LibSVM and Parquet. Factorization Machines takes recordIO-protobuf.
    facts: [formats]
---
SageMaker AI ships algorithms for tables, so you supply data and settings instead of code. The choice depends on the target, the data shape and how much you must explain.

### How it works

1. Decide the target: a number, a class, or none.
2. Put the data in the format the algorithm expects.
3. Train a simple baseline, then try stronger algorithms.
4. Tune the main hyperparameters and keep the extra complexity only if it pays.

| Algorithm | Fits | Watch for |
|---|---|---|
| Linear learner | Number or class, explainable | Wants normalized features |
| XGBoost, LightGBM, CatBoost | Non-linear tables | XGBoost takes numbers only |
| TabTransformer | Deep learning on tables | A neural network, not trees |
| k-NN | Prediction from similar rows | Looks up labeled neighbors |
| Factorization Machines | Sparse data, pairwise interactions | RecordIO protobuf input, no CSV |
| PCA, k-means | Fewer features, groups | No target |

### Exam cues

- If the question says best accuracy on a table with missing values, think XGBoost, because boosted trees cope well with messy tabular data.
- If the question says explain the estimate, think linear learner, because a linear function is simple to read.
- If the question says sparse click or rating data, think Factorization Machines, because it models feature pairs.
- If the question says rare positives in XGBoost, think `scale_pos_weight`, because it reweights the classes.

### Remember

- CSV: no header, target first.
- Factorization Machines does not train on CSV, a poor fit for sparse rows.
- `alpha` is L1, `lambda` is L2.
- PCA and k-means have no target.

> **Trap:** k-means groups rows without labels. It does not classify new rows into your business classes.
