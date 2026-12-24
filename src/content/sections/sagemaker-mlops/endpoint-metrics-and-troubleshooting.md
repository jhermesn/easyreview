---
title: Endpoint metrics and problems
level: associate
order: 90
facts:
  - id: model-latency
    text: ModelLatency is the time the model container takes to respond, including local communication with it, in microseconds.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html
  - id: overhead
    text: OverheadLatency is the time SageMaker AI adds beyond ModelLatency, in microseconds, and can vary with payload sizes, request frequency and authorization.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html
  - id: errors
    text: Invocation4XXErrors and Invocation5XXErrors count InvokeEndpoint requests for which the model returned a 4xx or 5xx response.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html
  - id: not-ready
    text: ModelNotReadyException (429) is returned while serverless resources are being provisioned or a multi-model endpoint loads the target model, and the request can be retried.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html
  - id: timeout
    text: A model container must respond to an InvokeEndpoint request within 60 seconds.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html
  - id: stream-timeout
    text: "Real-time inference allows 60 seconds of processing for a regular response and 8 minutes for a streamed one."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html
  - id: namespaces
    text: Invocation metrics are in the AWS/SageMaker namespace, and CPU, memory, GPU and disk utilization are in /aws/sagemaker/Endpoints.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html
  - id: cpu
    text: CPUUtilization adds up all cores, so four CPUs give a range of 0% to 400%.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html
  - id: logs
    text: Endpoint container output goes to CloudWatch Logs in the log group /aws/sagemaker/Endpoints/ followed by the endpoint name.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/logging-cloudwatch.html
  - id: ping
    text: A new instance fails to launch if the container does not answer /ping health checks with 200 during the first 8 minutes, and each ping times out after 2 seconds.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html
  - id: startup-timeout
    text: The container startup health check timeout of a production variant can be set from 60 to 3,600 seconds.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ProductionVariant.html
  - id: failure-reason
    text: DescribeEndpoint returns a FailureReason for an endpoint whose status is Failed.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeEndpoint.html
  - id: enhanced
    text: Enhanced metrics add instance, container and GPU dimensions and can publish every 10 to 300 seconds instead of the default 60.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch-enhanced-metrics.html
  - id: setup-time
    text: "ModelSetupTime is the time to launch new compute for a serverless endpoint; it depends on model size, download time and container start."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html
  - id: serverless-metrics
    text: "For serverless endpoints OverheadLatency includes the cold start, and MemoryUtilization is published too."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints-monitoring.html
cards:
  - id: sagemaker-mlops-068
    q: Responses from a SageMaker AI endpoint are slow. ModelLatency is low but OverheadLatency is high. Where should the search start?
    a: "**Outside the model**: payload sizes, request frequency and authorization.\nOverheadLatency is what SageMaker AI adds around the container."
    facts: [overhead]
  - id: sagemaker-mlops-069
    q: A latency alarm on a SageMaker AI endpoint uses a threshold of 500 on ModelLatency, meant as milliseconds. What is wrong?
    a: "ModelLatency is in **microseconds**.\n500 milliseconds is 500,000."
    trap: true
    facts: [model-latency]
  - id: sagemaker-mlops-070
    q: A SageMaker AI endpoint on four vCPUs reports CPUUtilization of 180%. Is the instance overloaded beyond capacity?
    a: "No. The range is **0% to 400%** on four CPUs.\n180% is under half of the total."
    trap: true
    facts: [cpu]
  - id: sagemaker-mlops-071
    q: In which CloudWatch namespace are GPU and memory utilization of a SageMaker AI endpoint found?
    a: "**/aws/sagemaker/Endpoints**.\nInvocation metrics are in `AWS/SageMaker`."
    facts: [namespaces]
  - id: sagemaker-mlops-072
    q: A new SageMaker AI endpoint with a large model fails because the container is still loading when health checks give up. What can be changed?
    a: "Raise the **container startup health check timeout** on the production variant, up to 3,600 seconds."
    facts: [ping, startup-timeout]
  - id: sagemaker-mlops-073
    q: A SageMaker AI endpoint ends in status Failed. Where should troubleshooting begin?
    a: "Read **FailureReason** from `DescribeEndpoint`, then the container's **CloudWatch log group** for the endpoint."
    facts: [failure-reason, logs]
  - id: sagemaker-mlops-074
    q: A SageMaker multi-model endpoint returns ModelNotReadyException for a rarely used model. What does it mean?
    a: "The model is **still downloading or loading**.\nRetry the request after a wait."
    facts: [not-ready]
  - id: sagemaker-mlops-075
    q: One instance behind a SageMaker AI real-time endpoint may be overloaded while averages look fine. What gives per-instance visibility?
    a: "**Enhanced metrics**.\nThey add an instance dimension and allow shorter publishing intervals."
    facts: [enhanced]
  - id: sagemaker-mlops-076
    q: "A SageMaker AI model needs about two minutes to compute a single, non-streamed response. Will a real-time endpoint work?"
    a: "No. The container must return a regular response within **60 seconds**.\nUse asynchronous inference. Streaming allows 8 minutes, if the model can send its answer in parts."
    trap: true
    facts: [timeout, stream-timeout]
  - id: sagemaker-mlops-087
    q: "Some calls to a SageMaker AI serverless endpoint are slow, while ModelLatency stays flat. Which metrics show whether cold starts are the cause?"
    a: "**ModelSetupTime**, the time to launch new compute, and **OverheadLatency**, which includes the cold start.\nA flat ModelLatency clears the model itself."
    facts: [setup-time, serverless-metrics, model-latency]
---
Endpoint metrics tell whether a problem is in the model, in the instances or around them. Read latency in two parts, errors by class and utilization by instance.

### How it works

1. A request reaches SageMaker AI, which passes it to the container.
2. ModelLatency measures the container; OverheadLatency measures the rest.
3. Invocation metrics and utilization metrics go to two namespaces.
4. Container output goes to the endpoint's log group.

| Symptom | Look at |
|---|---|
| High ModelLatency | Model, instance size, load per instance |
| High OverheadLatency | Payload size, request frequency, authorization |
| 4xx errors | Request format and content |
| 5xx errors | Container logs |
| Serverless cold start | ModelSetupTime, OverheadLatency |
| Endpoint Failed | FailureReason, logs, health check |
| Slow only at peaks | Request load per instance and scaling |

### Exam cues

- If the question says which part of the latency is the model, think ModelLatency against OverheadLatency.
- If the question says GPU or memory use of an endpoint, think the `/aws/sagemaker/Endpoints` namespace.
- If the question says container errors, think the endpoint log group in CloudWatch Logs.
- If the question says large model fails at startup, think the container health check timeout.
- If the question says cold starts of a serverless endpoint, think ModelSetupTime, because it measures the launch of new compute.

### Remember

- Latency metrics are in microseconds.
- The container has 60 seconds for a regular response, 8 minutes for a streamed one.
- Health checks must pass within 8 minutes by default.
- CPU range is 100% times the number of CPUs.

> **Trap:** A CPU value above 100% is normal on a multi-CPU instance.
