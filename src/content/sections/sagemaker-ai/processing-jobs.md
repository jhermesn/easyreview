---
title: SageMaker Processing jobs
level: associate
order: 90
facts:
  - id: purpose
    text: "SageMaker Processing runs jobs that prepare or post-process data, engineer features or evaluate models on managed infrastructure, and releases the compute when the job completes."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/processing-job.html
  - id: input-path
    text: "The container path where SageMaker AI writes a processing job S3 input must begin with /opt/ml/processing/."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ProcessingS3Input.html
  - id: distribution
    text: "For several instances, an input is either FullyReplicated to each one or ShardedByS3Key, so that each instance downloads one shard of the objects."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ProcessingS3Input.html
  - id: output
    text: "SageMaker uploads the contents of the output LocalPath directory to S3, either continuously or when the job ends (EndOfJob)."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ProcessingS3Output.html
  - id: processors
    text: "The SageMaker Python SDK FrameworkProcessor has managed containers for frameworks such as PyTorch, TensorFlow, Hugging Face and XGBoost."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/processing-job-frameworks.html
  - id: spark
    text: "Prebuilt Spark images run distributed data processing through PySparkProcessor or SparkJarProcessor."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/use-spark-processing-container.html
  - id: own-image
    text: "A processing job can run your own image pushed to Amazon ECR, for example with the ScriptProcessor class."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/processing-container-run-scripts.html
  - id: volume
    text: "You set the size of the ML storage volume of a processing job (VolumeSizeInGB), and it must be enough for the scenario."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ProcessingClusterConfig.html
  - id: network
    text: "A processing job accepts VPC subnets and security groups, network isolation and inter-container traffic encryption, which can make distributed jobs slower."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_NetworkConfig.html
  - id: lambda-limit
    text: "A Lambda function runs for at most 1,800 seconds (30 minutes) in a standard invocation."
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
  - id: monitoring-closed
    text: "Amazon SageMaker Clarify and Model Monitor are no longer open to new customers since July 30, 2026."
    source: https://aws.amazon.com/sagemaker/ai/features/
  - id: fail-step
    text: "A Fail step stops a SageMaker Pipelines run when a condition is not met and can record your own error message."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html
cards:
  - id: sagemaker-ai-052
    q: "A Python script must prepare a large S3 dataset for training on temporary instances that stop when it finishes. Which SageMaker AI feature fits?"
    a: "A **SageMaker Processing job**.\nIt runs the script in a container and releases the compute on completion."
    facts: [purpose]
  - id: sagemaker-ai-053
    q: "A SageMaker Processing job succeeds but the S3 output location is empty. The script wrote its files to a folder under `/tmp`. What is wrong?"
    a: "The files are outside the output **LocalPath**.\nOnly that directory is uploaded to S3."
    trap: true
    facts: [output]
  - id: sagemaker-ai-054
    q: "A SageMaker Processing job uses 4 instances, and each one repeats the work on all input files. Which input setting divides the files?"
    a: "`S3DataDistributionType` set to **ShardedByS3Key**.\nEach instance then downloads one shard of the objects."
    facts: [distribution]
  - id: sagemaker-ai-055
    q: "A SageMaker Processing job needs a library that no managed container has, plus a custom runtime. How is it run?"
    a: "Build an image, push it to **Amazon ECR** and run it, for example with `ScriptProcessor`."
    facts: [own-image]
  - id: sagemaker-ai-057
    q: "A data preparation task takes about an hour. Should it run in AWS Lambda or a SageMaker Processing job?"
    a: "A **Processing job**.\nA standard Lambda invocation stops at 30 minutes."
    facts: [lambda-limit, purpose]
  - id: sagemaker-ai-058
    q: "A SageMaker Processing job fails with no space left while downloading its S3 input. Which setting is raised?"
    a: "The ML storage volume size, `VolumeSizeInGB`."
    facts: [volume]
  - id: sagemaker-ai-059
    q: "A new account wants bias and drift checks but cannot adopt SageMaker Clarify or Model Monitor. Can SageMaker Processing still run such checks?"
    a: "Yes, with your own or open source code.\nA processing job runs any script or image; the two managed features are closed to new customers."
    facts: [monitoring-closed, own-image, purpose]
  - id: sagemaker-ai-152
    q: "A SageMaker pipeline should register the model if evaluation passes and end as failed, with a reason, if it does not. Which steps express this?"
    a: "A **condition step** after evaluation, with the register step on one branch and a **Fail step** on the other."
    facts: [fail-step]
---
A SageMaker Processing job runs a script in a container on instances that exist only for that job. It is the usual step for preparing data before training and for evaluating a model after it.

### How it works

1. SageMaker starts the instances and pulls the container.
2. S3 inputs are placed under `/opt/ml/processing/`.
3. The script runs and writes to the output directory.
4. Outputs go to S3 and the instances are released.

| Need | Choose |
|---|---|
| Repeatable preparation or evaluation in an ML pipeline | SageMaker Processing |
| Data integration with a central catalog | AWS Glue |
| Short, small transformations | AWS Lambda |

### Exam cues

- If the question says run a preprocessing or evaluation script on managed compute, think Processing job.
- If the question says distributed feature engineering with Spark in SageMaker AI, think PySparkProcessor.
- If the question says each instance processes different files, think ShardedByS3Key.

### Remember

- Input and output use container paths; only the output directory is uploaded.
- Upload mode: continuous or end of job.
- Lambda limit: 30 minutes.

> **Trap:** Adding instances does not divide the work by itself. With FullyReplicated input every instance gets all the files.
