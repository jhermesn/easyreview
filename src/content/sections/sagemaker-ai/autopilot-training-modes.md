---
title: Autopilot training modes
level: associate
order: 114
facts:
  - id: formats
    text: "For tabular data, SageMaker Autopilot supports CSV and Parquet files, in which each column is a feature and each row an observation."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-datasets-problem-types.html
  - id: problem
    text: "For tabular data, you can set the Autopilot problem type (regression, binary or multiclass classification) or let Autopilot detect it from the data."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-datasets-problem-types.html
  - id: modes
    text: "Autopilot has three training modes: ensembling, hyperparameter optimization (HPO), and Auto, which picks one of the two by dataset size. Auto chooses HPO above 100 MB and ensembling otherwise."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-model-support-validation.html#autopilot-training-mode
  - id: ensembling
    text: "Ensembling mode trains several base models with the AutoGluon library in 10 trials, then combines them with a stacking ensemble. AWS advises it for datasets smaller than 100 MB."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-model-support-validation.html#autopilot-training-mode
  - id: hpo
    text: "HPO mode selects the algorithms most relevant to the dataset and tunes their hyperparameters, with up to 100 trials by default."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-model-support-validation.html#autopilot-training-mode
  - id: search
    text: "HPO mode uses Bayesian optimization for datasets under 100 MB and multi-fidelity optimization above that. Multi-fidelity stops poorly performing trials early and gives more resources to good ones."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-model-support-validation.html#autopilot-training-mode
  - id: fallback
    text: "Auto mode defaults to HPO when Autopilot cannot read the dataset size: a job in VPC mode with a bucket that only allows access from the VPC, an input of type ManifestFile, or an S3 location with more than 1,000 items."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-model-support-validation.html#autopilot-training-mode
  - id: algorithms
    text: "HPO mode supports linear learner, XGBoost and a multilayer perceptron. Ensembling mode supports LightGBM, CatBoost, XGBoost, random forest, extra trees, linear models and neural networks."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-model-support-validation.html#autopilot-algorithm-support
  - id: shap
    text: "Autopilot explains models with tools from SageMaker Clarify, including a scalable implementation of SHAP, which gives each feature an importance value for a particular prediction."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-explainability.html
cards:
  - id: sagemaker-ai-138
    q: "A SageMaker Autopilot job on a small tabular dataset (20 MB) should be fast and combine several models. Which training mode fits?"
    a: "**Ensembling**.\nIt trains base models with AutoGluon and stacks them. AWS recommends it under 100 MB."
    facts: [ensembling, modes]
  - id: sagemaker-ai-139
    q: "SageMaker Autopilot runs in Auto mode on a 5 GB dataset. Which training mode does it choose, and how does it search?"
    a: "**HPO** mode with **multi-fidelity optimization**, because the dataset is over 100 MB.\nWeak trials stop early."
    facts: [modes, search]
  - id: sagemaker-ai-140
    q: "A SageMaker Autopilot job in Auto mode uses HPO although the dataset is only 10 MB. What can explain this?"
    a: "Autopilot **could not read the dataset size**, so it defaulted to HPO.\nCauses: a bucket open only to the VPC, a manifest file, or more than 1,000 items."
    trap: true
    facts: [fallback]
  - id: sagemaker-ai-141
    q: "A team wants SageMaker Autopilot to try CatBoost and random forest models. Which training mode includes them?"
    a: "**Ensembling** mode.\nHPO mode is limited to linear learner, XGBoost and a multilayer perceptron."
    facts: [algorithms]
  - id: sagemaker-ai-142
    q: "Tabular data for SageMaker Autopilot is stored as JSON files. Can the job read them directly?"
    a: "Convert them first. Autopilot supports tabular data as **CSV or Parquet**."
    trap: true
    facts: [formats]
  - id: sagemaker-ai-143
    q: "What are the feature importance values in SageMaker Autopilot explanations based on?"
    a: "**SHAP**, through SageMaker Clarify tools.\nEach feature gets a value for its contribution to a prediction."
    facts: [shap]
---
Autopilot automates model building, but you still choose how it trains. The choice is between combining many models quickly and tuning a few algorithms in depth.

### How it works

1. Give Autopilot a CSV or Parquet dataset and the target column.
2. Set the problem type, or let Autopilot detect it.
3. Choose a training mode, or leave it on Auto.
4. Compare the candidates and read the explanations.

| | Ensembling | HPO |
|---|---|---|
| Idea | Train base models and stack them | Tune the hyperparameters of relevant algorithms |
| Trials | 10 | Up to 100 by default |
| Auto picks it | Up to 100 MB | Over 100 MB, or size unknown |
| Algorithms | LightGBM, CatBoost, XGBoost, random forest, extra trees, linear, neural networks | Linear learner, XGBoost, multilayer perceptron |

### Exam cues

- If the question says a small tabular dataset and a quick strong result, think ensembling mode, because AWS recommends it under 100 MB.
- If the question says a large dataset and stopping weak trials early, think HPO mode with multi-fidelity optimization.
- If the question says Auto mode chose HPO for a small dataset, think a size that Autopilot could not read.
- If the question says explain what drove a prediction, think SHAP values from Clarify tools.

### Remember

- Threshold for Auto mode: 100 MB.
- HPO search: Bayesian under 100 MB, multi-fidelity above.
- Tabular formats: CSV and Parquet.

> **Trap:** Auto mode does not test both modes and keep the better one. It picks one from the dataset size.
