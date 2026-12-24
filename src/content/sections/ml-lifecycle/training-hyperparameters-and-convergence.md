---
title: Training settings and convergence
level: associate
order: 40
facts:
  - id: epoch-update
    text: One epoch processes the entire training dataset once, and the learning rate is the rate at which model parameters are updated after each batch.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models-hp.html
  - id: multi-gpu
    text: With multiple GPUs a mini-batch is split across them, so a common heuristic multiplies the batch size by the GPU count to keep the per-GPU batch constant.
    source: https://aws.amazon.com/blogs/machine-learning/the-importance-of-hyperparameter-tuning-for-scaling-deep-learning-training-to-multiple-gpus/
  - id: large-batch
    text: A larger mini-batch lowers gradient noise but has been shown to hurt generalization, and with an unchanged learning rate it saves only a few of the steps to converge; raising the learning rate with it, with warmup, reduces the damage up to a point.
    source: https://aws.amazon.com/blogs/machine-learning/the-importance-of-hyperparameter-tuning-for-scaling-deep-learning-training-to-multiple-gpus/
  - id: batch-memory
    text: Batch size affects convergence speed and memory use; with a large batch size the risk of out-of-memory errors rises, and reducing it remedies them.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-llms-finetuning-hyperparameters.html
  - id: lr-high-low
    text: A high learning rate takes large steps that can overshoot the best solution and become unstable; a low one learns slowly.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-llms-finetuning-hyperparameters.html
  - id: warmup
    text: Learning rate warmup raises the rate gradually to its target, which helps avoid divergence or slow convergence from a high initial rate.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-llms-finetuning-hyperparameters.html
  - id: decay
    text: Learning rate decay gradually reduces the learning rate over time.
    source: https://aws.amazon.com/what-is/hyperparameter-tuning/
  - id: curves
    text: "For Amazon Nova fine-tuning on Bedrock, AWS advises lowering the learning rate when the loss curve swings wildly, raising it when the loss barely falls, and adding epochs when the loss flattens early."
    source: https://aws.amazon.com/blogs/machine-learning/customize-amazon-nova-models-with-amazon-bedrock-fine-tuning/
  - id: fit
    text: Overfit models do well on training data and poorly on test data; underfit models do poorly on both, and more epochs can often remedy underfitting.
    source: https://aws.amazon.com/what-is/overfitting/
  - id: exploding
    text: "SageMaker Debugger's ExplodingTensor rule detects infinite or NaN values in tensors emitted during training."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-built-in-rules.html
  - id: debugger-closed
    text: "As of December 2026, SageMaker Debugger takes no new customers, and AWS points to MLflow, TensorBoard and CloudWatch as replacements."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-availability-change.html
  - id: clip
    text: Gradient clipping caps gradient values above a set absolute limit, as the SageMaker Sequence-to-Sequence clip_gradient hyperparameter does.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/seq-2-seq-hyperparameters.html
  - id: epoch-cost
    text: In Bedrock model customization, more epochs raise cost because more tokens are processed.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models-hp.html
  - id: batch-noise
    text: "A smaller mini-batch gives a noisier gradient, which can bounce training out of a local minimum or saddle point; with a large mini-batch it may get stuck there."
    source: https://aws.amazon.com/blogs/machine-learning/the-importance-of-hyperparameter-tuning-for-scaling-deep-learning-training-to-multiple-gpus/
  - id: vanishing
    text: "A vanishing gradient approaches zero during training, so the network fails to learn effectively and underfits."
    source: https://aws.amazon.com/what-is/recurrent-neural-network/
  - id: exploding-growth
    text: "An exploding gradient grows exponentially until the network becomes unstable; recurrent networks risk both gradient problems on long sequences."
    source: https://aws.amazon.com/what-is/recurrent-neural-network/
  - id: feature-scale
    text: "Normalization, or feature scaling, keeps a model from being dominated by the weight of a single feature; SageMaker AI Linear Learner can shift features to mean 0 and unit standard deviation."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ll_how-it-works.html
cards:
  - id: ml-lifecycle-027
    q: A training set has 10,000 records and the batch size is 100. How many parameter updates happen in one epoch, and in 5 epochs?
    a: "100 per epoch and 500 in total.\nOne epoch passes the whole set once, and parameters update after each batch."
    facts: [epoch-update]
  - id: ml-lifecycle-028
    q: A SageMaker AI job uses a batch of 128 on one GPU and moves to 4 GPUs. What overall batch size keeps each GPU's load the same?
    a: "512. The mini-batch is split across GPUs, so multiply by the GPU count."
    facts: [multi-gpu]
  - id: ml-lifecycle-029
    q: A team multiplies the batch size to train faster and keeps the learning rate. What risk appears, and what is the usual adjustment?
    a: "Worse generalization and little saving in steps.\nRaise the learning rate with the batch size and warm it up."
    trap: true
    facts: [large-batch]
  - id: ml-lifecycle-031
    q: The training loss of a model jumps wildly and does not settle. Which hyperparameter is the first suspect, and which direction should it move?
    a: The learning rate. Lower it, because large steps overshoot.
    facts: [lr-high-low, curves]
  - id: ml-lifecycle-032
    q: What is the purpose of learning rate warmup at the start of training?
    a: It raises the rate gradually to the target, which helps avoid early divergence from a large initial step.
    facts: [warmup]
  - id: ml-lifecycle-033
    q: Training loss keeps falling and the loss on held-out data rises. Should a team add more epochs?
    a: "No. That is overfitting, so stop earlier or regularize.\nMore epochs help underfitting, where both are poor."
    trap: true
    facts: [fit]
  - id: ml-lifecycle-034
    q: "A SageMaker AI deep learning job reports NaN loss. Which Debugger rule catches this, and what common gradient fix applies?"
    a: "**ExplodingTensor**. Clip the gradients, and consider a lower learning rate.\nDebugger is closed to new customers, who watch the training in TensorBoard or MLflow."
    facts: [exploding, clip, debugger-closed]
  - id: ml-lifecycle-035
    q: An Amazon Bedrock fine-tuned Nova model has a loss curve that flattens before the quality is good enough. Which hyperparameter change is suggested?
    a: Add one or two epochs.
    facts: [curves]
  - id: ml-lifecycle-036
    q: Why is "use as many epochs as possible" a poor rule for an Amazon Bedrock customization job?
    a: "Each epoch processes the whole dataset again, so tokens and cost rise, and extra training can overfit."
    facts: [epoch-cost, epoch-update, fit]
  - id: ml-lifecycle-057
    q: "A SageMaker AI deep learning job uses a very small batch, and its training loss jitters from step to step. Is this always a fault?"
    a: "No. Small batches give **noisy gradients**, and that noise can help training leave a local minimum.\nIf the loss never settles, raise the batch size or lower the learning rate."
    trap: true
    facts: [batch-noise, large-batch, lr-high-low]
  - id: ml-lifecycle-058
    q: "In SageMaker AI training, a deep network stops learning early because its gradients are close to zero. What is this called, and does gradient clipping fix it?"
    a: "A **vanishing gradient**, which leads to underfitting.\nClipping does not help: it caps large values, the opposite problem."
    trap: true
    facts: [vanishing, clip]
---
Training settings decide how fast and how well a model learns. Reading the loss curves tells you which setting to change.

### How it works

1. Data is cut into batches; after each batch the parameters are updated.
2. One epoch is one pass over all records, so updates per epoch are records divided by batch size.
3. The learning rate sets the step size; warmup raises it gradually at the start and decay lowers it later.
4. Compare training and validation loss, then change one setting.

| Symptom | Likely cause | Action |
|---|---|---|
| Loss swings wildly | Learning rate too high | Lower it |
| Loss falls very slowly | Learning rate too low | Raise it |
| Training good, validation worse | Overfitting | Stop early, regularize |
| Both poor | Underfitting | More epochs or capacity |
| NaN or infinite values | Exploding values | Clip gradients, lower rate |
| Stops improving early, gradients near zero | Vanishing gradient | Not clipping, which only caps large values |
| One input drives everything | Unscaled features | Normalize |
| Loss jitters at every step | Very small batch | Larger batch |
| Out of memory | Batch too large | Reduce batch size |

### Exam cues

- If the question says several GPUs and the same per-GPU batch, think total batch times GPU count, because the mini-batch is split.
- If the question says large batch and worse accuracy, think higher learning rate with warmup.
- If the question says loss flat early in Bedrock fine-tuning, think more epochs, because the model needs more passes.
- If the question says loss NaN, think exploding values and clipping.
- If the question says gradients near zero and no progress, think vanishing gradient, because the weights receive almost no update.

### Remember

- Updates per epoch = records / batch size.
- Warmup up, decay down.
- More epochs cost more in Bedrock.
- Small batch: noisy. Large batch: smooth, but may get stuck.
- Vanishing goes to zero; exploding grows until unstable.

> **Trap:** More training does not cure overfitting. It helps underfitting.
