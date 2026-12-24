---
title: Explaining predictions
level: associate
order: 80
facts:
  - id: attributions
    text: A SHAP attribution measures how a feature moved one model output relative to a baseline set of inputs, and it can be positive or negative.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-model-interpretability/overview.html
  - id: local-global
    text: Local SHAP values describe each individual instance, and global SHAP values aggregate the local values across all instances in a dataset.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-processing-job-analysis-results.html
  - id: baseline
    text: The same prediction gets different explanations with different baselines, which can be an average record (median or mean, mode for categories) or one from a similar group of interest.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-feature-attribute-shap-baselines.html
  - id: tree-shap
    text: For tree-based models, tree SHAP computes exact Shapley values quickly.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-model-interpretability/local.html
  - id: kernel-shap
    text: Kernel SHAP works with any model, but it is an approximation that stays expensive, and its cost grows quickly with the number of features.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-model-interpretability/local.html
  - id: gradients
    text: For neural networks and other differentiable models, integrated gradients give attributions and are faster than Kernel SHAP when the gradient is available.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-model-interpretability/local.html
  - id: units
    text: In SageMaker Clarify, text is explained by token, sentence or paragraph units, and images by segments that each get their own SHAP value.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-processing-job-configure-analysis.html
  - id: caution
    text: SHAP estimates of feature importance can mislead when features interact strongly, and feature importance always depends on the model.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-model-interpretability/faq.html
  - id: validate
    text: AWS advises not to trust feature importance scores until they are verified, if possible with subject matter experts.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-model-interpretability/overview.html
  - id: readable
    text: A single decision tree or a linear model can be explained directly from its splits or coefficients, and SHAP adds no further insight.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-model-interpretability/local.html
  - id: pdp
    text: Partial dependence plots show the marginal effect that features have on a model's predicted outcome.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-explainability.html
  - id: replacement
    text: As of December 2026 SageMaker Clarify is closed to new customers, and AWS points them to the open source SHAP library that Clarify itself is built on.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html
  - id: drift
    text: Feature attribution drift compares the ranking of features in live data with the ranking in training data, and SageMaker Clarify raised an alert when the NDCG score fell below 0.90.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-monitor-feature-attribution-drift.html
  - id: asymmetric
    text: "For time series forecasting models, SageMaker Clarify uses asymmetric Shapley values, which attribute each forecasted step to time steps or input features."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-feature-attribute-shap-asymm.html
  - id: boosting
    text: "Boosting combines several weak decision trees in sequence into one model with higher prediction accuracy."
    source: https://aws.amazon.com/what-is/boosting/
cards:
  - id: responsible-ai-074
    q: A team wants to know which features matter most to a model across all its predictions, using SHAP. What does it compute?
    a: "**Global** SHAP values, aggregated from the local ones.\nA local value explains only one instance."
    facts: [local-global]
  - id: responsible-ai-075
    q: Two analysts explain the same model prediction with SHAP and get different feature values. The model did not change. What is a likely cause?
    a: "They used different **baselines**.\nAttributions are measured against the baseline, so agree on it first."
    trap: true
    facts: [baseline, attributions]
  - id: responsible-ai-076
    q: A gradient-boosted tree ensemble needs fast, exact Shapley values for each prediction. Which SHAP method fits?
    a: "**Tree SHAP**.\nKernel SHAP also works, but it approximates and costs more."
    facts: [tree-shap, kernel-shap]
  - id: responsible-ai-077
    q: A model can only be called for predictions, with no access to its structure or gradients. Which feature attribution method still applies?
    a: "**Kernel SHAP**.\nIt works with any model, at a high compute cost as features grow."
    facts: [kernel-shap]
  - id: responsible-ai-078
    q: A SHAP value shows that a feature strongly raised a prediction. Does that prove the feature causes the real outcome?
    a: "No. It describes **this model's** behavior.\nImportance depends on the model and can mislead with strong interactions. Validate it with experts."
    trap: true
    facts: [caution, validate, attributions]
  - id: responsible-ai-079
    q: A team uses a plain linear regression and plans to add SHAP to explain it. Is that needed?
    a: "No. The **coefficients** already explain it.\nSHAP would return contributions set by those coefficients."
    facts: [readable]
  - id: responsible-ai-080
    q: A new AWS customer cannot use SageMaker Clarify and must explain tabular model predictions. What can it use?
    a: "The open source **SHAP** library in its own code.\nClarify is built on the same library."
    facts: [replacement]
  - id: responsible-ai-081
    q: A model's most influential features in live traffic rank very differently from training, though no error has been reported. What is this called?
    a: "**Feature attribution drift**.\nCompare the feature ranking in production with the training baseline and investigate."
    facts: [drift]
  - id: responsible-ai-110
    q: "A forecasting model must show how much each past day contributed to next week's forecast. Which attribution method did SageMaker Clarify offer?"
    a: "**Asymmetric Shapley values**, which score past time steps for each forecasted step.\nClarify is closed to new customers."
    facts: [asymmetric, replacement]
  - id: responsible-ai-111
    q: "A linear model on Amazon SageMaker AI is not accurate enough, but each prediction still needs exact feature contributions. What is the middle option?"
    a: "**Boosted trees**, such as XGBoost, with tree SHAP.\nThey can't be read directly like coefficients or a single tree, but attribution is exact and fast."
    facts: [boosting, tree-shap, readable]
---
A score alone does not say why a model produced it. Feature attribution splits a prediction among the inputs. The mental model: compare this record with a baseline, and share the difference among the features.

### How it works

1. Pick a baseline, such as an average record or a similar group.
2. Compute each feature's contribution to one prediction (local).
3. Aggregate over many records for the overall picture (global).
4. In production, compare the feature ranking with the one from training.

| Situation | Method |
|---|---|
| Tree ensemble | Tree SHAP |
| Time series forecast | Asymmetric Shapley values |
| Any model, only predictions available | Kernel SHAP |
| Neural network with gradients | Integrated gradients |
| Single tree or linear model | Read the splits or coefficients |
| How the output moves as a feature changes | Partial dependence plot |

For text, the unit that gets a value is a token, sentence or paragraph. For images it is a segment of the picture.

### Exam cues

- If the question says why one applicant was declined, think local SHAP values.
- If the question says more accurate than a linear model but still explainable, think boosted trees with tree SHAP.
- If the question says which features drive the model overall, think global SHAP values.
- If the question says explanations changed with no model change, check the baseline.
- If a regulation asks for the exact rule, think an interpretable model, because attribution describes a complex model without turning it into rules.

### Remember

- SHAP values can be positive or negative and depend on the baseline.
- Tree SHAP is exact and fast; Kernel SHAP is general and costly.
- As of December 2026, Clarify is closed to new customers; the SHAP library does the attribution.

> **Trap:** An explanation describes this model. It is not proof about the real world, so validate it before you act on it.
