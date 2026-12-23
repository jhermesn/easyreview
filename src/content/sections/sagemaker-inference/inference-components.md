---
title: Inference components
level: associate
order: 60
facts:
  - id: what
    text: An inference component is a hosting object that deploys one model to an endpoint and states the CPU cores, accelerators and memory it uses and how many copies to run.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html
  - id: update-each
    text: Models can be added to or removed from an endpoint as inference components, and each one is updated and scaled independently.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html
  - id: config
    text: An inference component endpoint sets the instance type, instance count and execution role at the endpoint level, and each component then names its model.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html
  - id: invoke
    text: A request reaches one model by sending InferenceComponentName together with the endpoint name in InvokeEndpoint.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html
  - id: managed
    text: ManagedInstanceScaling on a production variant sets the minimum and maximum instances the endpoint provisions as it scales with traffic.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ProductionVariantManagedInstanceScaling.html
  - id: zero-need
    text: An endpoint can scale to zero instances only when it hosts inference components, with MinInstanceCount 0 and a minimum of 0 copies for the scalable target.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html
  - id: zero-wake
    text: To leave zero, a step scaling policy is triggered by a CloudWatch alarm on NoCapacityInvocationFailures; provisioning takes several minutes and calls fail in the meantime.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html
  - id: adapter
    text: An adapter inference component places a LoRA adapter from S3 on a base inference component, uses the base component's compute and is invoked by its own name.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-adapt.html
  - id: memory
    text: MinMemoryRequiredInMb is the least memory allocated to run a component's model.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_InferenceComponentComputeResourceRequirements.html
  - id: copies-ha
    text: For 99.95% availability AWS advises more than two copies of each inference component and a minimum of two instances in managed scaling.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-best-practices.html
cards:
  - id: sagemaker-inference-040
    q: Several large language models each fill only part of a GPU instance on their own SageMaker AI endpoints. How can they share hardware and still scale separately?
    a: "Deploy each as an **inference component** on one endpoint, with its own accelerators, memory and copy count."
    facts: [what, update-each]
  - id: sagemaker-inference-041
    q: A SageMaker AI endpoint hosts four inference components. How does a request select one?
    a: "Call the endpoint with `InferenceComponentName` in `InvokeEndpoint`."
    facts: [invoke]
  - id: sagemaker-inference-042
    q: A single-model SageMaker AI real-time endpoint must scale to zero instances overnight. Is a minimum capacity of 0 enough?
    a: "**No.** Scale to zero needs **inference components** and `MinInstanceCount` 0 in managed instance scaling."
    trap: true
    facts: [zero-need]
  - id: sagemaker-inference-043
    q: A SageMaker AI endpoint with inference components is at zero instances. What brings it back, and what do the first callers see?
    a: "A **step scaling policy** fired by an alarm on `NoCapacityInvocationFailures`.\nCalls fail for the minutes it takes to provision."
    facts: [zero-wake]
  - id: sagemaker-inference-044
    q: A SageMaker AI endpoint must serve many LoRA fine-tunes of one foundation model at low cost. What fits?
    a: "One base inference component plus an **adapter inference component** per LoRA adapter.\nAdapters use the base component's compute."
    facts: [adapter]
  - id: sagemaker-inference-045
    q: Who adds instances when a SageMaker AI endpoint needs room for more inference component copies?
    a: "**Managed instance scaling** on the production variant, within its minimum and maximum instance counts."
    facts: [managed]
  - id: sagemaker-inference-046
    q: A production SageMaker AI endpoint with inference components targets 99.95% availability. How many copies and instances does AWS advise?
    a: "**More than two copies** of each component and a managed scaling minimum of **two instances**."
    facts: [copies-ha]
---
With inference components, an endpoint becomes a pool of instances and each model takes a stated share of it. Think of the endpoint as the servers and each component as a workload placed on them.

### How it works

1. Create an endpoint configuration with instance type, role and, optionally, managed instance scaling.
2. Create the endpoint.
3. Create one inference component per model with its resources and copy count.
4. Invoke by endpoint and component name.
5. A scaling policy changes copies; managed scaling changes instances.

### Exam cues

- If the question says improve GPU use with several models that scale apart, think inference components.
- If the question says scale a real-time endpoint to zero, think inference components with minimum zero.
- If the question says many LoRA variants of one base model, think adapter inference components.

### Remember

- Copies scale per model; instances scale for the endpoint.
- Leaving zero needs a step scaling policy and takes minutes.
- Adapters have no compute settings of their own.

> **Trap:** Scaling to zero saves money but does not queue requests; calls fail until capacity exists.
