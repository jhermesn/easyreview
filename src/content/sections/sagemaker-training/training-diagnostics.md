---
title: Diagnosing training jobs
level: associate
order: 70
facts:
  - id: metrics
    text: "Training jobs send CPU, memory, disk, GPU and GPU memory utilization per instance to CloudWatch every minute, plus the metrics that your regular expressions find in the logs."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/training-metrics.html
  - id: debugger
    text: "SageMaker Debugger rules can detect overfitting, saturated activations or vanishing gradients, and can stop the job. Debugger is no longer open to new customers."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/train-debugger.html
  - id: replacements
    text: "AWS points former Debugger users to MLflow, TensorBoard and CloudWatch."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-availability-change.html
  - id: profiler
    text: "SageMaker Profiler reaches end of support on June 30, 2027, and AWS points to the PyTorch or TensorFlow profiler with TensorBoard, and to CloudWatch."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/profiler-availability-change.html
  - id: tensorboard
    text: "TensorBoard in SageMaker AI visualizes output tensors and scalars from PyTorch, TensorFlow and Hugging Face training, saved to S3, for problems such as a loss that does not converge."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/tensorboard-on-sagemaker.html
  - id: cpu-bottleneck
    text: "Preprocessing on the CPU during training can become a bottleneck. Preprocessing before training or on the GPU can cut training time."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-parallel-config.html
  - id: oom
    text: "When GPU memory runs out, reducing the batch size or using mixed precision helps."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training-strategies.html
  - id: learning-rate
    text: "With gradient descent, a learning rate that is too high can overshoot the minimum, and one that is too low can hurt performance."
    source: https://aws.amazon.com/what-is/gradient-descent/
  - id: status
    text: "The secondary status of a job shows why it ended, for example MaxRuntimeExceeded or MaxWaitTimeExceeded."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrainingJob.html
  - id: exit-code
    text: "A non-zero exit code of the training process marks the job as Failed, and the failure file supplies the FailureReason."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-training-signal-success-failure.html
  - id: local
    text: "Local mode in the SageMaker Python SDK runs the training container on your own machine to test a script before a full job."
    source: https://aws.amazon.com/blogs/machine-learning/using-tensorflow-eager-execution-with-amazon-sagemaker-script-mode/
  - id: oversized
    text: "Low average use of CPU, GPU and GPU memory together can mean that the job fits a smaller instance type or can take a larger batch size."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-built-in-profiler-rules.html
  - id: gpu-repair
    text: "When a training job fails on a GPU, SageMaker AI runs a GPU health check and, for a hardware problem, reboots or replaces the instance."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-checkpoints-cluster-repair.html
  - id: repair-restart
    text: "After a successful cluster repair the training job restarts by itself from the previous checkpoint. Repair is tried up to 10 times and is not billed."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-checkpoints-cluster-repair.html
cards:
  - id: sagemaker-training-057
    q: "A team wants to see GPU and memory utilization of a running SageMaker training job. Where are these metrics?"
    a: "In **Amazon CloudWatch**, per instance.\nThey are sent without extra code."
    facts: [metrics]
  - id: sagemaker-training-058
    q: "A SageMaker training job shows low GPU utilization while the CPU is busy preprocessing images. What is the likely fix?"
    a: "Remove the **data pipeline bottleneck**: preprocess before training or on the GPU.\nA bigger GPU would wait just the same."
    trap: true
    facts: [cpu-bottleneck]
  - id: sagemaker-training-059
    q: "A SageMaker training job fails with a GPU out of memory error. Which two changes keep the same instance and model?"
    a: "A smaller **batch size**, or **mixed precision**."
    facts: [oom]
  - id: sagemaker-training-060
    q: "A new AWS account wants to inspect gradients and loss curves of a PyTorch SageMaker training job. Debugger or TensorBoard?"
    a: "**TensorBoard**.\nDebugger is closed to new customers."
    trap: true
    facts: [debugger, tensorboard, replacements]
  - id: sagemaker-training-061
    q: "A team needs operation-level CPU and GPU traces of a new SageMaker PyTorch training job. SageMaker Profiler is being retired. What is used?"
    a: "The **PyTorch profiler** with **TensorBoard**, plus CloudWatch for system metrics."
    facts: [profiler]
  - id: sagemaker-training-063
    q: "A SageMaker training job stopped before finishing, without an error in the script. Which field tells whether the time limit was hit?"
    a: "The **secondary status**, for example `MaxRuntimeExceeded`."
    facts: [status]
  - id: sagemaker-training-065
    q: "Each failed start of a large SageMaker training job wastes time on a costly cluster. How can script errors be found first?"
    a: "Run the script in **local mode** with a small sample."
    facts: [local]
  - id: sagemaker-training-077
    q: "A SageMaker training job shows low average use of CPU, GPU and GPU memory. Which two changes should be considered?"
    a: "A **larger batch size**, or a **smaller instance type**.\nA busy CPU with an idle GPU would point to the input pipeline instead."
    facts: [oversized, cpu-bottleneck]
  - id: sagemaker-training-078
    q: "A GPU fails during a long SageMaker training job. Does the team have to replace the instance and start the job again?"
    a: "**No**. SageMaker AI repairs the cluster and restarts the job from the previous **checkpoint**.\nWithout checkpoints there is no saved progress to continue from."
    facts: [gpu-repair, repair-restart]
---
A training job can fail, run slowly or learn badly. Each problem has its own place to look: job status, resource metrics or training curves.

### How it works

1. Read the status, secondary status and failure reason.
2. Read the logs and utilization metrics in CloudWatch.
3. Look at loss curves and tensors in TensorBoard or MLflow.

| Symptom | Look at |
|---|---|
| Job Failed | Failure reason and logs, exit code, permissions |
| Stopped early | Secondary status |
| Slow, GPU idle | CPU use and the data pipeline |
| CPU, GPU and memory all low | Batch size too small or instance too large |
| Status says the cluster is being repaired | GPU hardware fault, handled by SageMaker AI |
| Out of GPU memory | Batch size and precision |
| Loss unstable | Learning rate |

### Exam cues

- If the question says GPU idle and CPU busy, think input pipeline.
- If the question says everything is underused, think larger batch or smaller instance.
- If the question says visualize loss, weights or gradients, think TensorBoard.
- If the question says resource utilization over time, think CloudWatch.

### Remember

- Instance metrics arrive every minute.
- GPU cluster repair: up to 10 attempts, not billed, then a restart from the last checkpoint.
- Debugger: closed to new customers.
- SageMaker Profiler: support ends June 30, 2027.

> **Trap:** Low GPU use is not a reason to buy a bigger GPU. Find what keeps the GPU waiting.
