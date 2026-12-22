---
title: Overfitting, underfitting and cross-validation
level: foundational
order: 22
facts:
  - id: overfitting
    text: An overfit model predicts the training data well but performs poorly on new data; it shows high variance. An underfit model is inaccurate on both training and test data; it shows high bias.
    source: https://aws.amazon.com/what-is/overfitting/
  - id: detect
    text: A large gap between accuracy on the training data and on test data indicates overfitting.
    source: https://aws.amazon.com/what-is/overfitting/
  - id: fixes
    text: Ways to reduce overfitting include early stopping, pruning (feature selection), regularization, ensembling and data augmentation; underfitting comes from a model that is too simple or trained too little.
    source: https://aws.amazon.com/what-is/overfitting/
  - id: kfold
    text: K-fold cross-validation splits the training data into k equal folds, trains on k-1 folds and validates on the remaining one, and repeats k times with a different validation fold.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html#autopilot-cross-validation-kfold
cards:
  - id: ml-lifecycle-008
    q: What does a large gap between training and test performance indicate?
    a: Overfitting. The model memorized the training data (high variance) and doesn't generalize.
    facts: [overfitting, detect]
  - id: ml-lifecycle-009
    q: A model is inaccurate on both the training data and the test data. What is the likely problem?
    a: Underfitting (high bias). The model is too simple or wasn't trained enough to capture the relationship.
    facts: [overfitting, fixes]
  - id: ml-lifecycle-010
    q: Name three techniques that reduce overfitting.
    a: "Any three of: more or augmented training data, regularization, early stopping, feature selection (pruning), ensembling."
    facts: [fixes]
  - id: ml-lifecycle-013
    q: What does the bias-variance trade-off describe?
    a: Balancing a model that is too simple (high bias, underfits) against one that is too complex (high variance, overfits).
    facts: [overfitting]
  - id: ml-lifecycle-021
    q: A team has little data and wants a reliable estimate of how its model generalizes. Which validation technique fits?
    a: K-fold cross-validation, which trains and validates k times, each time holding out a different fold.
    facts: [kfold]
---
A model that memorizes its training set overfits, and one that is too simple underfits. Comparing the training score with the test score tells you which problem you have.

### How it works

1. Compare training and test scores. Close and high: a good fit. Training high, test low: overfitting. Both low: underfitting.
2. Fix overfitting with augmented data, regularization, early stopping or fewer features.
3. Fix underfitting with a more complex model or more training.
4. With little data, use k-fold cross-validation, so each part of the training data takes a turn as the validation fold.

| Fit | Training score | Test score | Also called |
|---|---|---|---|
| Underfit | Low | Low | High bias |
| Good fit | High | High | Balanced |
| Overfit | High | Low | High variance |

### Exam cues

- If the question says great on training data, poor on new data, think overfitting, because the model learned the training examples too closely.
- If the question says poor everywhere, think underfitting, because the model did not capture the relationship.
- If the question says little data and a reliable estimate, think k-fold cross-validation, because it validates k times on different folds.

### Remember

- Overfit = high variance; underfit = high bias.
- Early stopping, pruning, regularization, ensembling and data augmentation reduce overfitting.

> **Trap:** Training longer doesn't fix overfitting. Early stopping exists to halt training before the model learns noise.
