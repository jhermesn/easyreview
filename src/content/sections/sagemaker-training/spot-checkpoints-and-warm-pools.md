---
title: Spot training, checkpoints and warm pools
level: associate
order: 50
facts:
  - id: spot
    text: "Managed Spot Training uses EC2 Spot capacity, can cut training cost by up to 90% over On-Demand, and SageMaker AI manages the interruptions."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html
  - id: config
    text: "For a managed Spot job, MaxWaitTimeInSeconds covers waiting for Spot capacity plus running and must be equal to or greater than MaxRuntimeInSeconds."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_StoppingCondition.html
  - id: enable-spot
    text: "To use Managed Spot Training, create the training job with EnableManagedSpotTraining set to True and give a MaxWaitTimeInSeconds."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html
  - id: no-fallback
    text: "A managed Spot job never falls back to On-Demand instances: without capacity it waits until MaxWaitTimeInSeconds and then stops."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html
  - id: hour-limit
    text: "Built-in and marketplace algorithms that do not checkpoint are limited to a maximum wait time of 3600 seconds on Spot."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html
  - id: savings
    text: "Spot savings are (1 - BillableTimeInSeconds / TrainingTimeInSeconds) x 100."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html
  - id: flexible
    text: "Managed Spot training is useful when jobs can be interrupted and there is flexibility about when they run."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrainingJob.html
  - id: checkpoint-sync
    text: "Files written to the local checkpoint path, /opt/ml/checkpoints by default, are synced to S3 during training and copied back when a job starts, so it can resume."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-checkpoints.html
  - id: checkpoint-code
    text: "Your own containers and scripts must save checkpoints to that path and load them themselves."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-checkpoints.html
  - id: checkpoint-uses
    text: "Checkpoints also let you resume training later, recover from failures and analyze the model at intermediate stages."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-checkpoints.html
  - id: warm-pool
    text: "A warm pool, set with KeepAlivePeriodInSeconds up to 3600 seconds, keeps the infrastructure so that a matching next job starts faster."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/train-warm-pools.html
  - id: warm-billing
    text: "Warm pools are a billable resource."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/train-warm-pools.html
  - id: warm-no-spot
    text: "Managed warm pools cannot be used with Spot instances."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/train-warm-pools.html
cards:
  - id: sagemaker-training-039
    q: "A SageMaker training job can restart after interruptions and has no deadline. Which option lowers compute cost most without any commitment?"
    a: "**Managed Spot Training**, with checkpoints.\nIt can cost up to 90% less than On-Demand."
    facts: [spot, flexible, enable-spot]
  - id: sagemaker-training-040
    q: "A SageMaker managed Spot training job may run for 2 hours and may wait for capacity for 3 more. How are the stopping conditions set?"
    a: "`MaxRuntimeInSeconds` = 2 hours and `MaxWaitTimeInSeconds` = **5 hours**.\nThe wait time includes the run time."
    trap: true
    facts: [config]
  - id: sagemaker-training-041
    q: "A SageMaker managed Spot training job finds no Spot capacity. Does it switch to On-Demand instances?"
    a: "**No**.\nIt waits until the maximum wait time and then stops."
    trap: true
    facts: [no-fallback]
  - id: sagemaker-training-042
    q: "An interrupted SageMaker managed Spot training job starts again from the first epoch. What is missing?"
    a: "**Checkpoints**: the script must save to `/opt/ml/checkpoints` and load from it at start."
    facts: [checkpoint-sync, checkpoint-code]
  - id: sagemaker-training-043
    q: "A SageMaker built-in algorithm without checkpoint support is set to use Spot with a maximum wait of 5 hours, and the request is rejected. Why?"
    a: "Such algorithms are limited to a maximum wait of **one hour** on Spot."
    facts: [hour-limit]
  - id: sagemaker-training-044
    q: "A SageMaker Spot training job reports 500 training seconds and 100 billable seconds. What percentage was saved?"
    a: "**80%**: 1 - 100 / 500."
    facts: [savings]
  - id: sagemaker-training-045
    q: "A data scientist launches many short, similar SageMaker training jobs one after another and waits for instances each time. What reduces the wait?"
    a: "A **warm pool** (`KeepAlivePeriodInSeconds`).\nThe kept time is billed."
    facts: [warm-pool, warm-billing]
  - id: sagemaker-training-046
    q: "Can a SageMaker training job combine a warm pool with Spot instances to get fast starts and a low price?"
    a: "**No**.\nWarm pools do not work with Spot, so choose by the goal: start time or price."
    trap: true
    facts: [warm-no-spot]
  - id: sagemaker-training-047
    q: "A SageMaker training job ran for 10 hours and a team wants to inspect the model as it was at earlier stages. What had to be configured?"
    a: "**Checkpoints** saved to S3 during training."
    facts: [checkpoint-sync, checkpoint-uses]
---
Three features change what a training job costs and how long you wait. Managed Spot Training lowers the price. Checkpoints keep progress. Warm pools shorten the start of the next job.

### How it works

1. A Spot job waits for capacity and starts.
2. The script saves checkpoints, which are synced to S3.
3. After an interruption the job restarts and loads the last checkpoint.
4. The job reports training time and billable time.

| Goal | Choose |
|---|---|
| Lower price, flexible timing | Managed Spot Training plus checkpoints |
| Fast repeated test runs | Warm pool |
| Resume or recover | Checkpoints |

### Exam cues

- If the question says cheapest training that tolerates interruption, think managed Spot with checkpoints.
- If the question says reduce startup time between similar jobs, think warm pool.
- If the question says must finish at a fixed hour, avoid Spot, because capacity is not guaranteed and the job has no On-Demand fallback.

### Remember

- Up to 90% savings on Spot.
- Max wait is at least max runtime.
- No checkpoints in a built-in algorithm: wait limit of 3600 seconds.
- Warm pool: at most 3600 seconds keep alive, billed, no Spot.

> **Trap:** Spot alone does not protect progress. Without checkpoints an interrupted job starts over.
