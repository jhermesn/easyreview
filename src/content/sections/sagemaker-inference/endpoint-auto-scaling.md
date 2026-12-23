---
title: Endpoint auto scaling
level: associate
order: 70
facts:
  - id: what
    text: SageMaker AI auto scaling uses Application Auto Scaling to add or remove instances of a production variant, which you first register as a scalable target.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-prerequisites.html
  - id: invocations
    text: The predefined metric SageMakerVariantInvocationsPerInstance tracks invocations per instance per minute.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html
  - id: loadtest
    text: AWS sizes that target from a load test as maximum requests per second times a safety factor times 60, starting with a safety factor of 0.5.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-scaling-loadtest.html
  - id: concurrency
    text: ConcurrentRequestsPerModel and ConcurrentRequestsPerCopy are emitted every 10 seconds, count queued requests and count a streamed request until its last token, so scale out reacts faster than with per-minute metrics.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html
  - id: latency-time
    text: ModelLatency is the time the model takes to respond, including the time to complete inference in the container.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html
  - id: cpu-limited
    text: For inference, CPU utilization often shows little about saturation; concurrency, queue length, time to first token and cache use reflect capacity better.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/right-sizing-and-auto-scaling.html
  - id: cooldown
    text: Scale-in and scale-out cooldowns default to 300 seconds each; raise the value when capacity flaps and lower it when instances arrive too slowly.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-policy.html
  - id: scheduled
    text: Scheduled actions scale at set times, once or on a recurring basis, work with scaling policies and are managed with the AWS CLI or the Application Auto Scaling API.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-policy.html
  - id: step
    text: Target tracking is recommended in most cases; step scaling is for advanced rules and is required to scale out from zero instances.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-policy.html
  - id: minmax
    text: The scaling policy overview for variants requires a registered minimum capacity of at least 1 and a maximum equal to or greater than the minimum.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-policy.html
  - id: multi-instance
    text: AWS strongly recommends more than one instance for each production endpoint, so SageMaker AI can spread them across Availability Zones.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-best-practices.html
  - id: quota
    text: A scaling activity can fail because the account quota for the endpoint instance type is reached, which describe-scaling-activities shows.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-scaling-query-history.html
cards:
  - id: sagemaker-inference-047
    q: A load test shows one SageMaker AI instance handles 20 requests per second. With a safety factor of 0.5, what is the InvocationsPerInstance target?
    a: "**600.** The metric is per minute: 20 x 0.5 x 60."
    facts: [loadtest, invocations]
  - id: sagemaker-inference-048
    q: Requests to a SageMaker AI language model last from 2 to 90 seconds, and scaling on invocations per minute reacts badly. Which metric fits better?
    a: "**Concurrent requests** (`ConcurrentRequestsPerModel` or per copy).\nIt is high-resolution and counts each stream until it ends."
    facts: [concurrency]
  - id: sagemaker-inference-049
    q: A GPU-based SageMaker AI endpoint is saturated, but a CPU utilization scaling policy never fires. What is the likely fix?
    a: "Scale on a metric that shows saturation, such as **concurrent requests** or queue length, not CPU."
    trap: true
    facts: [cpu-limited, concurrency]
  - id: sagemaker-inference-050
    q: A SageMaker AI endpoint removes instances and adds them again within minutes on spiky traffic. Which setting do you change?
    a: "**Lengthen the cooldown**, mainly scale-in. The default is 300 seconds."
    facts: [cooldown]
  - id: sagemaker-inference-051
    q: Traffic to a SageMaker AI endpoint jumps every weekday at 09:00 and new instances take minutes to start. What do you add?
    a: "**Scheduled scaling** before the peak, kept together with target tracking."
    facts: [scheduled]
  - id: sagemaker-inference-052
    q: A SageMaker AI scaling policy asks for more instances but the count does not rise, and the maximum capacity is not reached. What do you check?
    a: "The **scaling activities** of the variant. An instance quota for the endpoint type can make them fail."
    facts: [quota, minmax]
  - id: sagemaker-inference-053
    q: Does SageMaker AI endpoint auto scaling move a variant to a larger instance type under load?
    a: "**No.** It changes the number of instances of the variant. A new type needs a new endpoint configuration."
    trap: true
    facts: [what]
  - id: sagemaker-inference-054
    q: Why run at least two instances behind a production SageMaker AI endpoint?
    a: "SageMaker AI can spread them across **Availability Zones**, so an instance or zone failure does not take the endpoint down."
    facts: [multi-instance]
---
Auto scaling keeps enough instances behind an endpoint for the current load. The hard part is choosing a metric that rises when the model is busy.

### How it works

1. Register the variant as a scalable target with minimum and maximum capacity.
2. Attach a policy with a metric and target.
3. Application Auto Scaling creates alarms and changes the instance count.
4. Cooldowns space the changes.

| Workload | Signal |
|---|---|
| Short, similar requests | Invocations per instance |
| Long or streamed answers | Concurrent requests |
| Asynchronous queue | Backlog per instance |
| Known peaks | Scheduled scaling |

### Exam cues

- If the question says scale an LLM quickly, think concurrency metrics, because they report every 10 seconds.
- If the question says predictable peak, think scheduled scaling.
- If the question says leave zero instances, think step scaling.

### Remember

- Target = peak requests per second x safety factor x 60.
- Cooldowns default to 300 seconds.
- Use more than one instance in production.

> **Trap:** `ModelLatency` includes the whole inference time, so longer answers raise it even without more load.
