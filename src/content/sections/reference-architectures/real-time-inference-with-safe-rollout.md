---
title: Real-time inference with autoscaling and safe rollout
level: associate
order: 270
facts:
  - id: front
    text: "A common serverless front for a model puts API Gateway before a Lambda function that calls the endpoint through the SageMaker AI runtime API."
    source: https://aws.amazon.com/blogs/machine-learning/call-an-amazon-sagemaker-model-endpoint-using-amazon-api-gateway-and-aws-lambda/
  - id: sigv4
    text: "Calls to InvokeEndpoint are authenticated with AWS Signature Version 4."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html
  - id: privatelink
    text: "A VPC interface endpoint powered by PrivateLink lets applications in a VPC call SageMaker AI Runtime without going over the internet."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/interface-vpc-endpoint.html
  - id: vpcconfig
    text: "With a VpcConfig of subnets and security groups on the model, SageMaker AI attaches network interfaces in your VPC to the model containers."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html
  - id: online-store
    text: "A Feature Store online store keeps the latest record of each entity, for low-latency reads at inference time."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html
  - id: multi-az
    text: "AWS recommends several instances per production endpoint and, in a VPC, at least two subnets in different Availability Zones."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-best-practices.html
  - id: scaling
    text: "Endpoint auto scaling can track invocations per instance, or high-resolution metrics of concurrent requests per model or per inference component copy."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html
  - id: components
    text: "Inference components deploy several models to one endpoint, each with its own settings, and each can be invoked directly."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html
  - id: variants
    text: "Production variants behind one endpoint each receive a share of requests and answer the caller, while a shadow variant receives replicated requests whose responses are logged and not returned."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-validation.html
  - id: shadow-limits
    text: "Shadow tests are not available for serverless, asynchronous, multi-model or multiple-container endpoints."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html
  - id: shifting
    text: "Blue/green deployment guardrails shift traffic all at once, by canary or linearly, and any tripped CloudWatch alarm during the baking period rolls all traffic back to the old fleet."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green.html
  - id: canary-size
    text: "In canary traffic shifting, the canary must be at most 50% of the new fleet's capacity."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green-canary.html
  - id: rolling
    text: "A rolling deployment replaces the fleet in batches of 5% to 50%, so it needs less extra capacity than blue/green."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-rolling.html
  - id: ground-truth
    text: "Ground truth labels are joined to captured predictions by a unique identifier, such as an inference ID that the caller sends with the request."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-merge.html
  - id: async
    text: "Asynchronous inference queues requests with payloads in S3, up to 1 GB and one hour of processing, and can scale to zero instances."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html
  - id: serverless
    text: "Serverless Inference suits workloads with idle periods between traffic spurts that can tolerate cold starts."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html
  - id: batch
    text: "Batch transform gets inferences for a dataset without a persistent endpoint."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html
  - id: retry
    text: "AWS SDKs can automatically retry requests that fail because of a transient error or throttling."
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html
diagrams:
  - id: real-time-inference-with-safe-rollout
    title: A private path to a two-AZ endpoint that tests a new model in shadow and rolls back on alarms
    facts: [front, sigv4, privatelink, vpcconfig, online-store, multi-az, scaling, components, variants, shifting, ground-truth, async, retry]
    width: 1240
    height: 740
    groups:
      - { label: VPC, x: 420, y: 180, w: 800, h: 380, tone: network, icon: group-virtual-private-cloud-vpc }
      - { label: Availability Zone A, x: 620, y: 370, w: 180, h: 170, tone: neutral }
      - { label: Availability Zone B, x: 820, y: 370, w: 180, h: 170, tone: neutral }
    nodes:
      - { id: client, label: Client, sub: application, x: 40, y: 220, w: 160, h: 86, tone: user, icon: res-client }
      - { id: api, label: API Gateway, sub: public API, x: 240, y: 220, w: 160, h: 86, tone: network, icon: api-gateway }
      - { id: lambda, label: Lambda function, sub: in private subnets, x: 440, y: 220, w: 160, h: 86, tone: compute, icon: lambda, info: "Callers with IAM credentials can skip API Gateway and call InvokeEndpoint directly, signed with SigV4." }
      - { id: features, label: Feature Store, sub: online store, x: 440, y: 70, w: 160, h: 86, tone: database, icon: sagemaker-ai }
      - { id: vpce, label: Runtime endpoint, sub: PrivateLink, x: 640, y: 220, w: 160, h: 86, tone: network, icon: privatelink }
      - { id: endpoint, label: Endpoint, sub: routes to variants, x: 840, y: 220, w: 160, h: 86, tone: compute, icon: sagemaker-ai, info: "Inference components can host several models on the same endpoint." }
      - { id: scaling, label: Auto Scaling, sub: load per instance, x: 840, y: 70, w: 160, h: 86, tone: mgmt, icon: application-auto-scaling }
      - { id: registry, label: Model Registry, sub: new version, x: 1040, y: 70, w: 160, h: 86, tone: devtools, icon: sagemaker-ai }
      - { id: alarm, label: CloudWatch alarm, sub: "errors, latency, KPI", x: 1040, y: 220, w: 160, h: 86, tone: mgmt, icon: res-cloudwatch-alarm }
      - { id: proda, label: Production, sub: instance, x: 630, y: 420, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: prodb, label: Production, sub: instance, x: 830, y: 420, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: shadow, label: Shadow variant, sub: new model, x: 1040, y: 420, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: async, label: Async endpoint, sub: large payloads, x: 240, y: 620, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: truth, label: Ground truth, sub: S3 bucket, x: 440, y: 620, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: join, label: Quality job, sub: join by inference ID, x: 640, y: 620, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: capture, label: Data capture, sub: S3 bucket, x: 840, y: 620, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
    edges:
      - { from: client, to: api, step: 1 }
      - { from: api, to: lambda, step: 2 }
      - { from: lambda, to: features, step: 3 }
      - { from: lambda, to: vpce, step: 4 }
      - { from: vpce, to: endpoint, step: 5 }
      - { from: endpoint, to: proda, step: 6 }
      - { from: endpoint, to: prodb, step: 6 }
      - { from: scaling, to: endpoint, step: 7 }
      - { from: registry, to: endpoint, step: 8 }
      - { from: endpoint, to: shadow, step: 9 }
      - { from: alarm, to: endpoint, step: 10, dashed: true }
      - { from: prodb, to: capture, step: 11 }
      - { from: capture, to: join, step: 12 }
      - { from: truth, to: join, step: 12 }
      - { from: lambda, to: async, step: 13, dashed: true }
    steps:
      - "The client sends a request to the API."
      - "API Gateway passes it to a Lambda function."
      - "The function reads the latest features of the entity from the online store."
      - "It calls InvokeEndpoint through a VPC interface endpoint, and the SDK retries throttled or transient failures."
      - "The signed request reaches the endpoint without crossing the internet."
      - "Instances run in two Availability Zones, with network interfaces in the VPC set by VpcConfig."
      - "Auto scaling adds or removes instances from a target such as invocations per instance."
      - "A new model version is prepared for the endpoint."
      - "First it runs as a shadow variant: it receives copied requests, and callers never see its answers."
      - "Promotion shifts traffic by canary. If an alarm trips during the baking period, all traffic returns to the old fleet."
      - "Data capture writes requests and responses to S3."
      - "A job joins captured predictions with ground truth by inference ID to measure model quality."
      - "Payloads or processing too large for a real-time call go to an asynchronous endpoint."
cards:
  - id: reference-architectures-449
    q: "An application in private subnets must call a SageMaker endpoint without any traffic over the internet. What is needed?"
    a: "A **VPC interface endpoint** for SageMaker AI Runtime, powered by PrivateLink."
    facts: [privatelink]
  - id: reference-architectures-450
    q: "A new model must receive real production requests on a SageMaker endpoint, with no effect on the answers users get. What do you use?"
    a: "A **shadow variant**.\nRequests are replicated to it, and its responses are logged and not returned. A production variant would answer some users."
    trap: true
    facts: [variants]
  - id: reference-architectures-451
    q: "A SageMaker endpoint update must expose a small share of traffic first and revert by itself if errors rise. What configures this?"
    a: "**Blue/green deployment guardrails** with canary traffic shifting, a baking period and CloudWatch alarms."
    facts: [shifting]
  - id: reference-architectures-452
    q: "A large SageMaker endpoint on scarce accelerator instances cannot afford a second full fleet during updates. Which deployment type helps?"
    a: "A **rolling deployment**, which replaces instances in batches and needs less extra capacity than blue/green."
    facts: [rolling]
  - id: reference-architectures-453
    q: "Model quality on a SageMaker endpoint can only be judged when real outcomes arrive days later. How are outcomes matched to predictions?"
    a: "By a unique ID, such as the **inference ID** sent with each request, joined to the captured data."
    facts: [ground-truth]
  - id: reference-architectures-454
    q: "Inference requests carry files of hundreds of megabytes and take many minutes, with long quiet periods. Which SageMaker AI option fits?"
    a: "**Asynchronous inference**: payloads through S3 up to 1 GB, up to one hour, and scale to zero.\nA real-time endpoint is built for interactive calls."
    facts: [async]
  - id: reference-architectures-455
    q: "A SageMaker endpoint serves traffic in short spurts with long idle time, and callers accept cold starts. Which option fits?"
    a: "**Serverless Inference**."
    facts: [serverless]
  - id: reference-architectures-456
    q: "A team plans a shadow test on a multi-model SageMaker endpoint. Will it work?"
    a: "No. Shadow tests are not available for **multi-model** endpoints, nor for serverless, asynchronous or multiple-container ones."
    trap: true
    facts: [shadow-limits]
  - id: reference-architectures-457
    q: "Several small models each need their own SageMaker settings but should share instances. What do you deploy?"
    a: "**Inference components** on one endpoint."
    facts: [components]
  - id: reference-architectures-458
    q: "A production SageMaker endpoint must survive the loss of an Availability Zone. What should its configuration have?"
    a: "**More than one instance**, and VPC subnets in **at least two Availability Zones**."
    facts: [multi-az]
---
An online prediction needs a private request path, capacity that follows load and a way to change the model without risking every user.

### How it works

1. The client calls an API, and a Lambda function reads features and invokes the endpoint privately.
2. The endpoint spreads instances over Availability Zones and scales with load.
3. A new model is tried in shadow, then receives traffic by canary with alarms.
4. Captured data and late ground truth measure quality.

| Inference option | Fits when |
|---|---|
| Real-time | Interactive, low latency |
| Serverless | Spurts with idle time; cold starts accepted |
| Asynchronous | Large payloads or long processing |
| Batch transform | A whole dataset, no endpoint |

| Update | Behavior | Choose when |
|---|---|---|
| All at once | Full switch, then baking | Speed matters most |
| Canary | Small share, then the rest | Limit the blast radius |
| Linear | Equal steps | Most gradual check |
| Rolling | Batches inside the fleet | Extra capacity is scarce |

| Test | Users see the new model |
|---|---|
| Shadow variant | No |
| A/B with production variants | Yes, their share |

### Exam cues

- If the question says compare a new model on live traffic without risk, think shadow variant.
- If the question says revert automatically on errors, think deployment guardrails with alarms.
- If the question says private call from a VPC, think an interface endpoint.
- If the question says scale with request load, think invocations per instance or concurrency.

### Remember

- Canary size: at most 50% of the new fleet.
- Rolling batches: 5% to 50%.
- Asynchronous: up to 1 GB and one hour.

> **Trap:** A shadow test says nothing about how users react, because they never see its answers. That needs a canary or A/B test.
