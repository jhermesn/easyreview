---
title: Regularization and ensembles
level: associate
order: 50
facts:
  - id: l1
    text: L1 regularization (lasso) can reduce coefficients to zero and so helps select features; L2 (ridge) shrinks coefficients without removing them.
    source: https://aws.amazon.com/what-is/lasso-regression/
  - id: elastic
    text: Elastic net combines L1 and L2 penalties, allowing feature selection while addressing severe multicollinearity.
    source: https://aws.amazon.com/what-is/lasso-regression/
  - id: dropout
    text: Dropout is a neural network regularizer that randomly omits nodes during training, so they cannot rely on each other.
    source: https://aws.amazon.com/what-is/lasso-regression/
  - id: early-stop
    text: "In SageMaker AI XGBoost, early_stopping_rounds stops training when the validation score stops improving, and hosting uses the best model."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost_hyperparameters.html
  - id: fixes
    text: AWS lists early stopping, feature selection, regularization, ensembling and data augmentation as ways to prevent overfitting.
    source: https://aws.amazon.com/what-is/overfitting/
  - id: strong
    text: Regularization lowers variance at a small cost in bias.
    source: https://aws.amazon.com/what-is/lasso-regression/
  - id: bagging
    text: Bagging trains several independent models on random samples drawn with replacement and combines their outputs, as random forest does to help prevent overfitting.
    source: https://aws.amazon.com/what-is/random-forest-regression/
  - id: boosting
    text: Boosting trains weak learners one after another, each improving on the previous ones, which helps reduce high bias, while bagging trains them at once.
    source: https://aws.amazon.com/what-is/boosting/
  - id: stacking
    text: In SageMaker Autopilot ensembling, a stacking model learns to weight base models using their out-of-fold predictions as features.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html
  - id: kfold
    text: K-fold cross-validation trains on k-1 folds and validates on the other, repeated k times, which matters most for small datasets and raises training time.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html
  - id: ensemble-cost
    text: AWS notes that ensemble methods such as random forests, gradient boosting and stacking can add accuracy but bring tradeoffs in computational performance and maintenance complexity.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlops02-bp03.html
  - id: simple-explain
    text: Simpler models are often more explainable and easier to deploy, even if they give up some accuracy.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf04-bp05.html
  - id: complexity
    text: "High model complexity is one cause of overfitting, because the model learns the noise in the training data; the remedy is to reduce its flexibility once a lack of data is ruled out."
    source: https://aws.amazon.com/what-is/overfitting/
cards:
  - id: ml-lifecycle-037
    q: A linear model has many useless features and the team wants the training to drop them. L1 or L2 regularization?
    a: L1. It can set coefficients to zero, which selects features. L2 only shrinks them.
    facts: [l1]
  - id: ml-lifecycle-038
    q: A linear model has many strongly correlated features and also needs some feature selection. Which penalty combines both needs?
    a: Elastic net, which mixes the L1 and L2 penalties.
    facts: [elastic]
  - id: ml-lifecycle-039
    q: Which neural network regularizer randomly switches off nodes while training?
    a: Dropout.
    facts: [dropout]
  - id: ml-lifecycle-040
    q: A SageMaker AI XGBoost job keeps training after the validation score stops improving. Which setting saves time and keeps the best model?
    a: "`early_stopping_rounds`. Hosting then uses the best model."
    facts: [early-stop]
  - id: ml-lifecycle-041
    q: A model has high error on the training data itself after strong regularization was added. What should change?
    a: "Reduce the regularization. It trades a bit of bias for lower variance, so too much underfits."
    trap: true
    facts: [strong, fixes]
  - id: ml-lifecycle-042
    q: Which ensemble method trains models independently on random samples with replacement and combines them?
    a: Bagging, as used by random forest.
    facts: [bagging]
  - id: ml-lifecycle-043
    q: A model has high bias. Which ensemble approach, bagging or boosting, targets this by training learners in sequence?
    a: "Boosting. Each learner improves on the ones before it.\nBagging trains them at once."
    facts: [boosting]
  - id: ml-lifecycle-044
    q: In SageMaker Autopilot ensembling, what does the stacking model take as its input features?
    a: The out-of-fold predictions of the base models.
    facts: [stacking]
  - id: ml-lifecycle-045
    q: A team runs 10-fold cross-validation in an AWS ML workflow. How many times is the model trained, and on how many folds each time?
    a: "10 times, each on 9 folds, validating on the remaining one. Expect longer training."
    facts: [kfold]
  - id: ml-lifecycle-046
    q: A large ensemble beats a simple model by a tiny margin, and the predictions must be explained. Should the team deploy the ensemble?
    a: "Probably not. Simpler models are often easier to explain and deploy.\nKeep the ensemble only if the gain justifies the tradeoffs."
    trap: true
    facts: [simple-explain, ensemble-cost]
  - id: ml-lifecycle-060
    q: "A neural network trained in SageMaker AI has many layers and scores far better on training data than on test data. More data is not available. Should layers be added or removed?"
    a: "**Removed**. High complexity lets the model learn noise, so make it less flexible.\nMore layers suit a model that is too simple."
    facts: [complexity]
---
Regularization holds a model back so it does not memorize noise. Ensembles combine several models so their errors partly cancel.

### How it works

1. Measure training and validation error.
2. If only validation is bad, regularize, stop early or add data.
3. If both are bad, loosen regularization or use a stronger model.
4. When one model is not enough, combine several.

| Method | Trains | Mainly helps |
|---|---|---|
| Bagging | Independent models on samples | Variance |
| Boosting | Models in sequence | Bias |
| Stacking | A model on base predictions | Combining different models |

### Exam cues

- If the question says drop unneeded features or a sparse model, think L1, because it can zero coefficients.
- If the question says neural network overfitting, think dropout or early stopping.
- If the question says high variance in trees, think bagging, because it averages independent models.
- If the question says small dataset and reliable evaluation, think k-fold.
- If the question says a large network overfits, think a smaller network as well as dropout, because high complexity learns noise.

### Remember

- L1 selects; L2 shrinks; elastic net mixes both.
- Bagging is parallel; boosting is sequential.
- K-fold runs training k times.

> **Trap:** More regularization is not always better. Too much causes underfitting.
