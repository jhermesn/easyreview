---
title: Training on historical data
level: foundational
order: 20
facts:
  - id: training
    text: Training gives an algorithm the training data, an objective metric to optimize and hyperparameters that control the training process.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/model-training-and-tuning.html
  - id: hyperparameters
    text: Hyperparameters are settings that control how an algorithm learns, such as learning rate, number of epochs and hidden layers; hyperparameter tuning searches for the best values.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/model-training-and-tuning.html
  - id: artifacts
    text: Model artifacts are the output of training, typically the trained parameters, a model definition and metadata.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/model-training-and-tuning.html
  - id: holdout
    text: In offline evaluation, a holdout set that was never used for training or validation measures the errors of the final model.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/model-evaluation.html
  - id: incremental-training
    text: "SageMaker AI incremental training starts from an existing model's artifacts and trains a new model on an expanded dataset, for example one with a pattern that was missing before and caused poor results; this saves time and resources."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/incremental-training.html#incremental-training
  - id: historical-patterns
    text: Machine learning finds patterns in historical data and uses them to make predictions about new data.
    source: https://aws.amazon.com/what-is/machine-learning/
cards:
  - id: ml-lifecycle-011
    q: What is the difference between a model's parameters and its hyperparameters?
    a: "Parameters (weights) are learned from the data during training.\nHyperparameters, such as learning rate and epochs, are set before training to control how it learns."
    facts: [hyperparameters, artifacts]
  - id: ml-lifecycle-012
    q: Why should the test (holdout) set never be used during training?
    a: It must measure how the final model does on data it hasn't seen; data used in training would make the score look better than real-world performance.
    facts: [holdout]
  - id: ml-lifecycle-024
    q: "Put these in order: prediction, training, trained model, historical data, inference."
    a: Historical data, training, trained model, inference, prediction. Training learns patterns from the data, and inference applies the trained model to new data.
    facts: [historical-patterns, training, artifacts]
  - id: ml-lifecycle-025
    q: A demand model works well, then the company starts to sell a product type it never sold before. Can the model predict demand for it?
    a: Not reliably. The model learned from past patterns, and the history has no examples of the new product type.
    trap: true
    facts: [historical-patterns]
  - id: ml-lifecycle-026
    q: A model fails on a customer group that was missing from its training data. Will more predictions or another algorithm fix it?
    a: No. Add representative data for that group to the existing data and train again.
    trap: true
    facts: [incremental-training, historical-patterns]
---
Training fits a model to historical data so that it can predict on new data. What the data does not contain, the model does not learn.

### How it works

1. Split the data: a training set to learn from, a validation set to tune, and a test (holdout) set kept aside for the final check.
2. Train with chosen hyperparameters; the model learns its parameters (weights).
3. Measure the final model on the holdout set.
4. Use the trained model for inference on new data.
5. When a pattern was missing from the data, add examples of it and train again.

| Term | Meaning |
|---|---|
| Parameters | Values the model learns from the data |
| Hyperparameters | Settings chosen before training, such as learning rate |
| Holdout set | Data kept aside to measure the final model |
| Inference | Using the trained model on new data |

### Exam cues

- If the question says a new product, region or customer group with no history, think missing training data, because the model knows only the patterns it saw.
- If the question asks for settings chosen before training, such as learning rate or epochs, think hyperparameters.

### Remember

- Training learns from history; inference applies what was learned.
- The holdout set is never used for training or validation.

> **Trap:** A new algorithm does not replace missing data. Add representative examples and train again.
