---
title: Bringing your own model or container
level: associate
order: 40
facts:
  - id: tar
    text: A model trained outside SageMaker AI is packed into a single tar.gz file in S3, which SageMaker AI unpacks into /opt/ml/model before the container starts; the container can only read that directory.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html#your-algorithms-inference-code-load-artifacts
  - id: script
    text: In the SageMaker PyTorch model server, model_fn loads the model, input_fn deserializes the request, predict_fn runs inference and output_fn serializes the response.
    source: https://aws.amazon.com/blogs/machine-learning/building-training-and-deploying-fastai-models-with-amazon-sagemaker/
  - id: script-needed
    text: A model not trained in SageMaker AI and served by a Neo framework container needs an inference.py entry point script.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/neo-deployment-hosting-services-prerequisites.html
  - id: prebuilt
    text: SageMaker AI provides prebuilt images for common frameworks such as PyTorch, TensorFlow and scikit-learn, and you can extend them with extra libraries.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/docker-containers-prebuilt.html
  - id: versions
    text: When choosing a framework container, match the framework and Python versions that were used in training.
    source: https://aws.amazon.com/blogs/machine-learning/run-machine-learning-inference-workloads-on-aws-graviton-based-instances-with-amazon-sagemaker/
  - id: contract
    text: An inference container needs a web server on port 8080 that accepts POST /invocations and answers the GET /ping health check.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html#your-algorithms-inference-code-container-response
  - id: ping
    text: A /ping answer has a 2 second timeout, and if the container does not return 200 consistently within 8 minutes of starting, the instance launch fails and the new endpoint ends as failed.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html#your-algorithms-inference-algo-ping-requests
  - id: ping-deep
    text: AWS recommends that /ping return 200 only when the model is loaded and able to serve, because a static 200 keeps traffic going to a broken instance.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html#your-algorithms-inference-algo-ping-requests
  - id: ecr-region
    text: An inference image in Amazon ECR must be in the same Region as the model or endpoint being created.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ContainerDefinition.html
  - id: private
    text: Real-time inference can pull images from a private Docker registry that is reachable from your VPC, and the model must connect to that VPC.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-containers-inference-private.html
  - id: onnx
    text: ONNX is an open format for deep learning models that lets you move a model from one framework to another for inference.
    source: https://aws.amazon.com/blogs/machine-learning/announcing-the-availability-of-onnx-1-0/
  - id: lmi
    text: AWS large model inference (LMI) containers host large language models on SageMaker AI without your own inference code, configured by environment variables or a serving.properties file.
    source: https://aws.amazon.com/blogs/machine-learning/boost-inference-performance-for-mixtral-and-llama-2-models-with-new-amazon-sagemaker-containers/
  - id: torchserve
    text: "TorchServe is a model server for PyTorch that comes preinstalled in the AWS PyTorch Deep Learning Container."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-models-frameworks-torchserve.html
  - id: djl
    text: "DJL Serving is a general model server that can host models from different frameworks at the same time, on CPUs, GPUs and AWS Inferentia."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-models-frameworks-djl-serving.html
  - id: triton
    text: "SageMaker AI Triton containers run the open-source Triton Inference Server, which serves models from frameworks such as TensorRT, TensorFlow, PyTorch and ONNX."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-models-frameworks-triton.html
cards:
  - id: sagemaker-inference-025
    q: A PyTorch model was trained on a laptop and must be served by SageMaker AI. Must it be trained again there?
    a: "**No.** Pack it as `tar.gz` in S3 and serve it with a framework container and an inference script."
    trap: true
    facts: [tar, prebuilt, script]
  - id: sagemaker-inference-026
    q: In a SageMaker AI PyTorch inference script, which function turns the request body into the object the model reads?
    a: "`input_fn`. `model_fn` loads, `predict_fn` runs and `output_fn` serializes the response."
    facts: [script]
  - id: sagemaker-inference-027
    q: What must a custom container implement to serve a model on a SageMaker AI real-time endpoint?
    a: "A web server on **port 8080** with `POST /invocations` and `GET /ping`."
    facts: [contract]
  - id: sagemaker-inference-028
    q: A custom SageMaker AI container spends 12 minutes downloading extra files before /ping answers 200, with default settings. What happens?
    a: "**The launch fails.** The health check must pass within 8 minutes of startup."
    facts: [ping]
  - id: sagemaker-inference-029
    q: A SageMaker AI endpoint keeps routing to instances whose model failed to load. What is wrong with the container?
    a: "Its `/ping` returns a **static 200**. It should check that the model is loaded and can serve."
    facts: [ping-deep]
  - id: sagemaker-inference-030
    q: A SageMaker AI model in one Region points to an inference image in an Amazon ECR repository of another Region. Does it work?
    a: "**No.** The image must be in the same Region as the model or endpoint. Copy or replicate it."
    facts: [ecr-region]
  - id: sagemaker-inference-031
    q: A SageMaker AI real-time endpoint must use an image from a private registry that is not Amazon ECR. What is required?
    a: "The registry must be **reachable from your VPC**, and the model must be configured to connect to that VPC."
    facts: [private]
  - id: sagemaker-inference-032
    q: A team wants to host a large language model on SageMaker AI without writing a serving container. What is the first choice?
    a: "An **LMI container**, set up with environment variables or `serving.properties`."
    facts: [lmi]
  - id: sagemaker-inference-067
    q: "A team serves TensorRT and ONNX models on SageMaker AI and wants one model server for both. TorchServe or Triton Inference Server?"
    a: "**Triton Inference Server**. It serves models from many frameworks.\nTorchServe is built for PyTorch. For a large language model, look at an LMI container first."
    facts: [triton, torchserve, lmi]
---
You can bring only the model, the model plus a script, or a whole container. Take the option with the least code that still works.

### How it works

1. Pack the artifacts as `model.tar.gz` and upload them to S3.
2. Pick a prebuilt framework image and add an inference script if defaults are not enough.
3. If no image fits, extend one or build your own.
4. SageMaker AI unpacks the model into `/opt/ml/model` and starts the container.
5. It calls `/ping` until the container is ready, then sends requests to `/invocations`.

| You have | Use |
|---|---|
| A model from a common framework | Prebuilt image and script |
| Extra libraries | Extended prebuilt image |
| Models from several frameworks | Triton or DJL Serving container |
| Another runtime or language | Your own container |
| A large language model | LMI container |

### Exam cues

- If the question says an outside model must be hosted with the least work, think prebuilt container, because no training is needed.
- If the question says endpoint fails the health check, think `/ping`, because it must return 200 in time.
- If the question says move a model between frameworks, think ONNX.
- If the question says models from several frameworks, think Triton or DJL Serving, because one server covers them; TorchServe is for PyTorch and LMI for large language models.

### Remember

- Port 8080, `/invocations` and `/ping`.
- `/ping`: 2 second timeout, 8 minutes after startup to pass.
- `/opt/ml/model` is read-only.

> **Trap:** A `/ping` that always returns 200 hides a model that never loaded.
