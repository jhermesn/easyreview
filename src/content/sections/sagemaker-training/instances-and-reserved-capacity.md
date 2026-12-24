---
title: Training instances and reserved capacity
level: associate
order: 60
facts:
  - id: gpu
    text: "Most built-in algorithms can use GPUs. A GPU instance costs more per hour but often trains fast enough to be cheaper overall."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/cmn-info-instance-types.html
  - id: xgboost
    text: "XGBoost is memory-bound, so for CPU training a general purpose instance such as M5 is a better choice than a compute optimized one."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html
  - id: trainium
    text: "Trn1 instances use AWS Trainium chips for deep learning training at lower cost, programmed through the AWS Neuron SDK."
    source: https://aws.amazon.com/ec2/instance-types/trn1/
  - id: savings-plans
    text: "SageMaker AI Savings Plans give lower rates for a commitment of a $ per hour amount for 1 or 3 years, across instance families, Regions and uses such as training and inference."
    source: https://aws.amazon.com/savingsplans/ml-pricing/
  - id: no-capacity
    text: "Savings Plans do not provide a capacity reservation."
    source: https://aws.amazon.com/savingsplans/faqs/
  - id: training-plans
    text: "SageMaker training plans reserve GPU or Trainium capacity for chosen dates, for training jobs, HyperPod clusters, inference endpoints or Studio apps."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/reserve-capacity-with-training-plans.html
  - id: plan-terms
    text: "A training plan lasts 1 to 182 days, can be reserved up to 8 weeks ahead, is paid upfront and cannot be cancelled."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/reserve-capacity-with-training-plans.html
  - id: capacity-blocks
    text: "EC2 Capacity Blocks for ML reserve GPU based instances on a future date, for workloads on instances that you run."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-blocks.html
  - id: quota
    text: "SageMaker AI quotas can be viewed, and increases requested for adjustable ones, in the Service Quotas console."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/regions-quotas.html
  - id: spot
    text: "Managed Spot Training can cut training cost by up to 90% over On-Demand, with possible interruptions."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html
  - id: start-small
    text: "AWS advises starting a new model on a smaller training instance and moving up only when monitoring shows that the workload benefits. A simple model may not train faster on a larger instance."
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlcost04-bp01.html
  - id: energy
    text: "Purpose-built ML chips, Trainium for training and Inferentia for inference, can lower the energy use and carbon footprint of a workload as well as its cost."
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlsus05-bp02.html
cards:
  - id: sagemaker-training-048
    q: "A SageMaker XGBoost training job runs on CPU and is short of memory. Which instance type family fits better, compute optimized or general purpose?"
    a: "**General purpose** (such as M5).\nXGBoost is memory-bound, not compute-bound."
    trap: true
    facts: [xgboost]
  - id: sagemaker-training-049
    q: "A GPU instance costs more per hour than the CPU instance used for a SageMaker training job. Can switching to it lower the bill?"
    a: "**Yes**, when the job ends much sooner.\nCompare price times hours, not the hourly price."
    trap: true
    facts: [gpu]
  - id: sagemaker-training-050
    q: "A team wants to train large deep learning models on SageMaker AI at lower cost on AWS-designed chips. Which instances and SDK?"
    a: "**Trainium** (`trn`) instances with the **AWS Neuron** SDK."
    facts: [trainium]
  - id: sagemaker-training-051
    q: "A company uses SageMaker training and endpoints steadily all year, across changing instance families. Which discount fits?"
    a: "A **SageMaker AI Savings Plan**.\nIt is a $/hour commitment for 1 or 3 years."
    facts: [savings-plans]
  - id: sagemaker-training-052
    q: "A company buys a SageMaker AI Savings Plan to be sure GPUs are available for a training project next month. Does it work?"
    a: "**No**. Savings Plans only lower the price.\nReserve capacity with a **training plan**."
    trap: true
    facts: [no-capacity, training-plans]
  - id: sagemaker-training-053
    q: "A large SageMaker training project needs a set of GPU instances for two weeks starting on a known date. Which option reserves them?"
    a: "A **SageMaker training plan**.\nIt is paid upfront and cannot be cancelled."
    facts: [training-plans, plan-terms]
  - id: sagemaker-training-054
    q: "A team runs training on its own Amazon EC2 GPU instances, not on SageMaker AI, and needs them on a future date for a few days. What reserves them?"
    a: "**EC2 Capacity Blocks for ML**."
    facts: [capacity-blocks]
  - id: sagemaker-training-055
    q: "A tolerant SageMaker training job runs only a few times a year and no commitment is wanted. Spot or a Savings Plan?"
    a: "**Managed Spot Training**.\nA Savings Plan is a commitment over 1 or 3 years."
    facts: [spot, savings-plans]
  - id: sagemaker-training-056
    q: "A SageMaker training job fails to start because the account's limit for a GPU instance type is too low. Where is this fixed?"
    a: "Request a quota increase in **Service Quotas**, before the project starts."
    facts: [quota]
  - id: sagemaker-training-079
    q: "A team starts to experiment with a new model on SageMaker AI and does not know its resource needs. Which training instance size should it choose first?"
    a: "A **small** one, then scale up when the metrics show a benefit.\nA large instance may not train a simple model faster."
    facts: [start-small]
  - id: sagemaker-training-080
    q: "A company wants to cut the carbon footprint of its deep learning training on AWS without giving up performance. Which kind of instance should it evaluate?"
    a: "Instances with purpose-built ML chips, such as **AWS Trainium**.\nThey can lower energy use and cost together."
    facts: [energy, trainium]
---
The instance decides the speed of a training job, and the buying option decides the price and whether capacity is certain.

### How it works

1. Pick the instance family from the algorithm and model size.
2. Compare the total cost, which is price times hours.
3. Pick the buying option from how steady, flexible or fixed the work is.

| Situation | Choose |
|---|---|
| Short or occasional test | On demand |
| Interruptible job, flexible time | Managed Spot Training |
| Steady use for a year or more | SageMaker AI Savings Plans |
| GPU or Trainium on fixed dates | Training plan |
| Fixed dates on your own EC2 instances | Capacity Blocks |

### Exam cues

- If the question says deep learning, think GPU or Trainium.
- If the question says lower energy use or carbon footprint, think Trainium for training and Inferentia for inference.
- If the question says experiments or tests with unknown needs, think a small instance first.
- If the question says tree boosting on CPU, think general purpose memory over raw compute.
- If the question says guarantee accelerators on given dates, think reservation, not a discount plan.

### Remember

- Savings Plans: 1 or 3 years, $/hour, no capacity reservation.
- Training plans: 1 to 182 days, up to 8 weeks ahead, upfront, no cancellation.

> **Trap:** A lower rate is not a reservation. Savings Plans and capacity reservations solve different problems.
