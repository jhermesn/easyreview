---
title: Automatic model tuning
level: associate
order: 30
facts:
  - id: purpose
    text: "Automatic model tuning runs many training jobs with values from the ranges you give, and picks the model that does best on the objective metric you choose."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning.html
  - id: regex
    text: "Built-in algorithms send their metrics to tuning automatically. Custom training must log them, and you define each one with a name and a regular expression."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-metrics-variables.html
  - id: strategies
    text: "Bayesian optimization uses earlier results to choose the next values. Random search ignores them, so it can run the most jobs in parallel without affecting the result. Grid search takes only categorical values and tries every combination."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-how-it-works.html
  - id: hyperband
    text: "Hyperband uses intermediate results to stop weak training jobs and move epochs to promising ones. It is meant for iterative algorithms that report a metric at several stages, such as neural networks. It has its own early stopping, so the tuning job setting for early stopping is OFF."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-how-it-works.html
  - id: scaling
    text: "Ranges are categorical, integer or continuous. Logarithmic scaling suits a range that spans several orders of magnitude and has only values above 0."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html
  - id: parallel-cost
    text: "Because Bayesian optimization works sequentially, it cannot scale to massive parallelism."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html
  - id: fewer
    text: "Searching fewer hyperparameters and narrower sensible ranges can cut computation time."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html
  - id: early
    text: "With early stopping set to Auto, a job is stopped when its objective metric after an epoch is worse than the median of the running averages of earlier jobs."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-early-stopping.html
  - id: validation
    text: "A validation metric is the preferred objective metric for tuning."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-early-stopping.html
  - id: warm-start
    text: "Warm start reuses up to 5 earlier tuning jobs: IDENTICAL_DATA_AND_ALGORITHM for the same data and image, TRANSFER_LEARNING when the data or the algorithm version changes. Both types allow new hyperparameter ranges."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-warm-start.html
  - id: limits
    text: "By default a tuning job runs up to 10 training jobs in parallel, which can be raised to 100, and you set limits on the number of jobs and the run time."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-limits.html
  - id: spot
    text: "Automatic model tuning can run its training jobs with managed Spot training."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html
  - id: early-needs
    text: "Early stopping needs an algorithm that reports the objective metric for each epoch. It cuts compute time and helps to avoid overfitting."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-early-stopping.html
  - id: warm-stopped
    text: "Warm start also fits when an earlier tuning job was stopped early or ended unexpectedly: a parent job can be Completed, Stopped or Failed."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-warm-start.html
  - id: distributed-metric
    text: "When a tuning job launches multi-machine training jobs, every machine reports an objective metric, and tuning uses only the one from the last running job across the instances."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html#automatic-model-tuning-distributed-metrics
  - id: search-limits
    text: "A tuning job can search at most 30 hyperparameters and by default run at most 750 training jobs. Only random search can have that job limit raised, up to 10,000."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-limits.html
cards:
  - id: sagemaker-training-020
    q: "A SageMaker tuning job has a small budget of training jobs and can run them one at a time. Which strategy learns most from each job?"
    a: "**Bayesian optimization**.\nIt chooses the next values from the results so far."
    facts: [strategies, parallel-cost]
  - id: sagemaker-training-021
    q: "A SageMaker tuning job must run as many training jobs in parallel as possible without weakening the search. Which strategy?"
    a: "**Random search**.\nIts choices do not depend on earlier results."
    trap: true
    facts: [strategies]
  - id: sagemaker-training-022
    q: "A SageMaker tuning job trains a neural network for many epochs and should drop weak configurations early. Which strategy fits?"
    a: "**Hyperband**.\nIt moves epochs from weak configurations to promising ones."
    facts: [hyperband]
  - id: sagemaker-training-023
    q: "A SageMaker tuning job uses custom training code. How does it read the objective metric?"
    a: "The code **logs** it, and a **metric definition** with a regular expression extracts it."
    facts: [regex]
  - id: sagemaker-training-024
    q: "A SageMaker tuning job searches a learning rate from 0.0001 to 1. Which scaling type should the range use?"
    a: "**Logarithmic**.\nA linear search would spend about 90% of the jobs above 0.1."
    facts: [scaling]
  - id: sagemaker-training-025
    q: "A SageMaker tuning job must end training jobs that are clearly behind, using Bayesian search. Which setting does this?"
    a: "Early stopping set to **Auto**.\nA job worse than the median of earlier running averages is stopped."
    facts: [early]
  - id: sagemaker-training-026
    q: "New data arrived, and a finished SageMaker tuning job should guide the next search. Which warm start type is used?"
    a: "**TRANSFER_LEARNING**.\nThe identical data and algorithm type assumes the same data."
    facts: [warm-start]
  - id: sagemaker-training-027
    q: "A SageMaker tuning job can optimize training accuracy or validation accuracy. Which should be the objective?"
    a: "**Validation accuracy**.\nThe validation metric is the preferred objective."
    facts: [validation]
  - id: sagemaker-training-028
    q: "A SageMaker tuning job takes too long and searches many hyperparameters over very wide ranges. What should change first?"
    a: "Tune **fewer hyperparameters** over **narrower** ranges."
    facts: [fewer]
  - id: sagemaker-training-029
    q: "A SageMaker tuning job can tolerate interruptions and must cost less. Does tuning support Spot capacity?"
    a: "**Yes**. Its training jobs can use **managed Spot training**."
    facts: [spot]
  - id: sagemaker-training-067
    q: "Early stopping is set to Auto on a SageMaker tuning job, but the training code reports its objective metric only once, at the end. Will weak training jobs be stopped early?"
    a: "**No**.\nEarly stopping needs the objective metric for **each epoch**, to compare with earlier jobs."
    trap: true
    facts: [early-needs, early]
  - id: sagemaker-training-068
    q: "A SageMaker tuning job was stopped halfway to free capacity. Can a new tuning job build on its results?"
    a: "**Yes**, with **warm start**.\nA stopped or failed tuning job can be a parent, not only a completed one."
    trap: true
    facts: [warm-stopped]
  - id: sagemaker-training-069
    q: "A SageMaker tuning job runs each training job on several machines, and every machine logs a different value of the objective metric. Which value does tuning use?"
    a: "The one reported by the **last running job** across the instances.\nTuning uses one of the values, not all of them."
    facts: [distributed-metric]
---
Automatic model tuning, also called hyperparameter tuning, searches for good hyperparameter values by training many models. You give the ranges, one objective metric and the limits.

### How it works

1. Define ranges and static values.
2. Choose the objective metric and whether to maximize or minimize it.
3. Choose the strategy and the job limits.
4. SageMaker AI launches training jobs and reports the best one.

| Strategy | How it picks values | Fits |
|---|---|---|
| Bayesian | From earlier results | Few jobs, low parallelism |
| Random | Independently | Massive parallelism |
| Grid | Every categorical combination | Reproducible, exhaustive search |
| Hyperband | Moves resources as jobs report | Long iterative training |

### Exam cues

- If the question says reach a good value with the fewest training jobs, think Bayesian.
- If the question says run everything at once, think random search.
- If the question says stop poor neural network trainings and reuse their resources, think Hyperband.
- If the question says continue a previous tuning job, think warm start.
- If the question says a tuning job was stopped or failed partway, think warm start too, because the parent does not have to be completed.
- If the question says early stopping has no effect, think a metric that is not reported per epoch.

### Remember

- Grid: categorical only.
- Hyperband: set early stopping to OFF.
- Warm start: up to 5 parent jobs.
- Parallel jobs per tuning job: 10 by default, up to 100.
- Hyperparameters per tuning job: at most 30. Training jobs: 750 by default, and only random search can go higher.
- Training on several machines: only one machine's objective metric counts.

> **Trap:** More parallel jobs finish sooner, but Bayesian search then learns from fewer finished results. It cannot scale out massively.
