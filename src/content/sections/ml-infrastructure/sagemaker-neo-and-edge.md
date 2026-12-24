---
title: SageMaker Neo and edge inference
level: associate
order: 30
facts:
  - id: neo-what
    text: SageMaker Neo compiles a trained model for a target platform, cloud instance or edge device, and provides a runtime that loads and runs the compiled model.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/neo.html
  - id: neo-job-io
    text: A compilation job reads the model artifacts and input settings, compiles for one target device or platform and writes the compiled artifacts to Amazon S3.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateCompilationJob.html
  - id: neo-input-shape
    text: Neo needs the name and shape of the model's inputs, except for some PyTorch cloud compilations where it reads them from the model file.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/neo-compilation-preparing-model.html
  - id: neo-frameworks
    text: Neo optimizes models from frameworks including PyTorch, TensorFlow, MXNet, Keras and ONNX, and is tested with computer vision models.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/neo.html
  - id: neo-operators
    text: A Neo compilation can fail because an operator in the model is not implemented.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/neo-troubleshooting.html
  - id: neo-same-target
    text: A Neo-compiled model must be hosted on the same instance target that it was compiled for.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/neo-deployment-hosting-services.html
  - id: llm-optimize
    text: For generative AI models, SageMaker AI offers inference optimization techniques such as quantization, speculative decoding and compilation; quantization can reduce accuracy.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-optimize.html
  - id: lmi
    text: SageMaker AI has specialized deep learning containers, libraries and tooling for large model inference (LMI) and model parallelism.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/large-model-inference.html
  - id: greengrass-components
    text: AWS IoT Greengrass deploys machine learning as components for the model, the runtime and the inference code, so devices run inference on local data.
    source: https://docs.aws.amazon.com/greengrass/v2/developerguide/perform-machine-learning-inference.html
  - id: greengrass-cloud
    text: A Greengrass device can act on local data by itself, and can also talk to AWS IoT Core and send IoT data to AWS.
    source: https://docs.aws.amazon.com/greengrass/v2/developerguide/what-is-iot-greengrass.html
  - id: edge-manager-gone
    text: SageMaker Edge Manager was discontinued on April 26, 2024.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/edge.html
  - id: edge-list
    text: The list of edge devices that Neo supports names the chip, operating system, architecture and accelerator of each one, including ARM64 boards and NVIDIA accelerators.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/neo-supported-devices-edge-devices.html
cards:
  - id: ml-infrastructure-018
    q: A trained vision model is too slow on a small edge processor. Which SageMaker AI capability compiles it for that chip?
    a: "SageMaker Neo.\nIt compiles the model for the target device and provides the runtime for it."
    facts: [neo-what]
  - id: ml-infrastructure-019
    q: A model compiled with SageMaker Neo for one device type must also run on a different chip. Can the same output be reused?
    a: "No. Run another compilation job for the new target.\nEach job compiles for one target."
    trap: true
    facts: [neo-job-io, neo-same-target]
  - id: ml-infrastructure-020
    q: Where does a SageMaker Neo compilation job put the compiled model?
    a: "In an Amazon S3 location that you specify."
    facts: [neo-job-io]
  - id: ml-infrastructure-021
    q: A SageMaker Neo compilation job fails on a layer of a custom network. What is a likely cause?
    a: "An operator that Neo does not implement.\nCheck the supported frameworks and operators."
    facts: [neo-operators]
  - id: ml-infrastructure-022
    q: A team wants to cut the cost of hosting a large language model on SageMaker AI and accepts a small quality risk. Which optimization technique uses less precise weights?
    a: "Quantization.\nIt lowers hardware needs, and the model might become less accurate."
    facts: [llm-optimize]
  - id: ml-infrastructure-023
    q: Factory devices must run predictions on local data and get model updates as deployable packages. Which AWS service fits?
    a: "AWS IoT Greengrass.\nModel, runtime and inference code are deployed as components."
    facts: [greengrass-components]
  - id: ml-infrastructure-024
    q: A new project must manage machine learning models on a fleet of devices. Should it start with SageMaker Edge Manager?
    a: "No. It was discontinued on April 26, 2024.\nDeploy models with AWS IoT Greengrass components."
    trap: true
    facts: [edge-manager-gone, greengrass-components]
  - id: ml-infrastructure-038
    q: "A team is about to buy edge hardware for a model compiled with Amazon SageMaker Neo. What should it check first?"
    a: "The **list of supported edge devices**, with chip, operating system, architecture and accelerator.\n- A compiled model runs only on its target."
    facts: [edge-list]
---
SageMaker Neo compiles a trained model so it runs better on one kind of hardware. AWS IoT Greengrass puts models on devices so they can predict where the data appears.

### How it works

1. Save the trained model and upload it to Amazon S3.
2. Start a compilation job with the framework, the input shape and the target.
3. Neo writes the compiled artifacts to Amazon S3.
4. Host them on the matching instance type, or deploy them to devices as Greengrass components.
5. Devices infer locally and can export data to AWS IoT Core and the cloud.

| Need | Choose |
|---|---|
| Faster vision or classic model on a set chip | Neo compilation |
| Faster or cheaper generative AI model | Inference optimization such as quantization or speculative decoding |
| Predictions near the data, on devices | Greengrass |

Large language models can also use the SageMaker AI large model inference containers.

### Exam cues

- If the question says optimize a model for specific edge hardware, think Neo.
- If the question says deploy and run models on devices, think Greengrass.
- If the question says low latency, no connection, limited bandwidth or data that should stay local, think edge inference.
- If the question says large language model, think optimization jobs or large model inference containers before Neo.

### Remember

- One compilation target per job. Check the supported device list before you choose hardware.
- Edge Manager ended on April 26, 2024.
- Quantization can cost some accuracy.

> **Trap:** Neo compiles a model. It does not deploy or manage a device fleet. Greengrass does the deployment.
