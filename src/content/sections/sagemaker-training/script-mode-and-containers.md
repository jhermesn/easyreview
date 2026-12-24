---
title: Script mode and training containers
level: associate
order: 20
facts:
  - id: choices
    text: "You can train with a built-in algorithm and only set hyperparameters and infrastructure, or bring your own code through script mode or a custom container for more control."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-training.html
  - id: script-mode
    text: "In script mode you pass an entry point script to an AWS framework container, without maintaining your own image, and a requirements.txt file can install extra Python packages."
    source: https://aws.amazon.com/blogs/machine-learning/bring-your-own-model-with-amazon-sagemaker-script-mode/
  - id: arguments
    text: "A framework container runs the script and passes the hyperparameters to it as command line arguments."
    source: https://aws.amazon.com/blogs/machine-learning/using-tensorflow-eager-execution-with-amazon-sagemaker-script-mode/
  - id: env
    text: "SM_CHANNEL_ followed by the channel name points to that channel's data under /opt/ml/input/data, and SM_MODEL_DIR points to /opt/ml/model."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-train-storage-env-var-summary.html
  - id: config
    text: "The container gets the hyperparameters in /opt/ml/input/config/hyperparameters.json and the cluster hosts in resourceconfig.json."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-training-algo-running-container.html
  - id: model-dir
    text: "Final artifacts written to /opt/ml/model are compressed and copied to the S3 output path. Other files to keep go to /opt/ml/output/data."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-training-algo-output.html
  - id: failure
    text: "A non-zero exit code marks the job Failed, and DescribeTrainingJob returns the first 1024 characters of /opt/ml/output/failure as FailureReason."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-training-algo-output.html
  - id: prebuilt
    text: "SageMaker AI has prebuilt images for its built-in algorithms, for frameworks such as TensorFlow and PyTorch, and for libraries such as scikit-learn and SparkML."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-prebuilt.html
  - id: extend
    text: "Extend a prebuilt image when you cannot get your dependencies into it otherwise, and build your own container for a framework that has no prebuilt image."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers.html
  - id: toolkit
    text: "The SageMaker Training Toolkit adapts your own image to run training scripts on SageMaker AI."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-adapt-your-own.html
  - id: role-ecr
    text: "The execution role of a training job needs S3 access to the data and output, and Amazon ECR pull permissions for the training image."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html#sagemaker-roles-createtrainingjob-perms
  - id: local
    text: "In the SageMaker Python SDK, local mode runs the training container on your own machine, so you can check the script before a full job on a training instance."
    source: https://aws.amazon.com/blogs/machine-learning/using-tensorflow-eager-execution-with-amazon-sagemaker-script-mode/
  - id: xgboost-modes
    text: "SageMaker AI XGBoost works in two ways: as a built-in algorithm, or as a framework that runs your own training script in a managed XGBoost environment."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html
  - id: toolkit-entry
    text: "With the SageMaker Training Toolkit in your own image, the script goes in /opt/ml/code and the SAGEMAKER_PROGRAM environment variable names it as the entry point."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/adapt-training-container.html
  - id: train-argument
    text: "For a training job, SageMaker AI runs the container with the argument train, which overrides the image's default CMD."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-training-algo-dockerfile.html
  - id: serve-argument
    text: "For inference, SageMaker AI runs the container with the argument serve, so one image can train and host if its entry point handles both arguments."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html#your-algorithms-inference-code-run-image
cards:
  - id: sagemaker-training-011
    q: "A team has its own PyTorch training script and wants SageMaker AI to run it without building a Docker image. What is used?"
    a: "**Script mode** with the PyTorch framework container.\nThe script is passed as the entry point."
    facts: [script-mode, prebuilt]
  - id: sagemaker-training-012
    q: "A SageMaker script mode job needs one extra Python package on top of the framework container. What is the smallest change?"
    a: "Add a **requirements.txt** file with the training code.\nNo image has to be built."
    facts: [script-mode]
  - id: sagemaker-training-013
    q: "A SageMaker training script saves the model to a local `output` folder in its working directory. The job succeeds, but the model is missing from S3. What fixes it?"
    a: "Write the model to **SM_MODEL_DIR** (`/opt/ml/model`).\nThat directory becomes the artifact."
    trap: true
    facts: [env, model-dir]
  - id: sagemaker-training-014
    q: "How does a SageMaker script mode training script find the files of a channel named `validation`?"
    a: "Through **SM_CHANNEL_VALIDATION**.\nIt points to the channel folder under `/opt/ml/input/data`."
    facts: [env]
  - id: sagemaker-training-015
    q: "A SageMaker training job must use a framework for which there is no prebuilt image. What is needed?"
    a: "A **custom container**, for example with the SageMaker Training Toolkit, stored as an image for the job."
    facts: [extend, toolkit]
  - id: sagemaker-training-016
    q: "A SageMaker framework container has almost everything, but a system library cannot be installed through `requirements.txt`. Build a new image from zero?"
    a: "**No**. **Extend the prebuilt image** with a Dockerfile.\nThe libraries and SageMaker setup are kept."
    trap: true
    facts: [extend]
  - id: sagemaker-training-017
    q: "A custom SageMaker training container fails, and the reason should appear in DescribeTrainingJob. What should the code do?"
    a: "Write the message to **/opt/ml/output/failure** and exit with a non-zero code.\nIt is returned as `FailureReason`."
    facts: [failure]
  - id: sagemaker-training-018
    q: "A SageMaker training job with a custom image in your Amazon ECR repository is denied when it pulls the image. Which identity lacks permission?"
    a: "The job's **execution role**.\nIt needs the ECR pull actions on the repository."
    facts: [role-ecr]
  - id: sagemaker-training-019
    q: "A developer wants to catch errors in a SageMaker training script before paying for a training instance. What can the SageMaker Python SDK do?"
    a: "Run it in **local mode**.\nThe training container runs on the developer's machine."
    facts: [local]
  - id: sagemaker-training-066
    q: "A custom SageMaker training container must read the hyperparameters of the job. Where are they?"
    a: "In **/opt/ml/input/config/hyperparameters.json**."
    facts: [config]
  - id: sagemaker-training-071
    q: "A team uses SageMaker AI XGBoost as a built-in algorithm and now needs its own preprocessing code inside the training run. Does it have to build a container?"
    a: "**No**. Use XGBoost as a **framework** with your own training script.\nThe built-in algorithm mode does not run your script."
    facts: [xgboost-modes, choices]
  - id: sagemaker-training-072
    q: "A custom image with the SageMaker Training Toolkit contains `train.py`, but the training job does not know what to run. What must the image define?"
    a: "Put the script in `/opt/ml/code` and set **SAGEMAKER_PROGRAM** to its name."
    facts: [toolkit-entry]
  - id: sagemaker-training-073
    q: "One custom image must work for SageMaker training jobs and for hosting. How does the container know which role it has?"
    a: "From the argument: **train** for a training job, **serve** for inference.\nThe entry point must handle both, because the argument replaces the default CMD."
    facts: [train-argument, serve-argument]
---
SageMaker AI always runs training in a container. The question is how much of that container you own: nothing, only the script, or the whole image.

### How it works

1. You pick an image: a built-in algorithm, a framework image or your own.
2. SageMaker AI places channels under `/opt/ml/input/data` and settings under `/opt/ml/input/config`.
3. The container runs your code with the hyperparameters.
4. The content of `/opt/ml/model` is archived to S3.

| Need | Choose | You maintain |
|---|---|---|
| Standard algorithm, no training code | Built-in algorithm | Data and hyperparameters |
| Your script on a supported framework | Script mode | The script and `requirements.txt` |
| Extra system dependencies | Extended prebuilt image | A short Dockerfile |
| Unsupported framework | Own container | The whole image |

### Exam cues

- If the question says existing training script and least effort, think script mode, because AWS maintains the framework image.
- If the question says dependency that `requirements.txt` cannot solve, think extend the prebuilt image.
- If the question says framework or language without a prebuilt image, think own container with the training toolkit.
- If the question says test quickly without a training instance, think local mode.
- If the question says XGBoost with custom training code, think XGBoost as a framework, because the built-in algorithm takes hyperparameters and not a script.
- If the question says one image for training and hosting, think an entry point that handles `train` and `serve`.

### Remember

- Model: `/opt/ml/model` (`SM_MODEL_DIR`). Data: `SM_CHANNEL_<name>`.
- Failure text: `/opt/ml/output/failure`, first 1024 characters returned.
- Other files to keep: `/opt/ml/output/data`.
- Settings files: `/opt/ml/input/config`.
- Your own image with the toolkit: script in `/opt/ml/code`, named by `SAGEMAKER_PROGRAM`.

> **Trap:** A file saved outside `/opt/ml/model` is not part of the model artifact, even when the job succeeds.
