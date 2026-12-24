---
title: Deployment guardrails and rollback
level: associate
order: 50
facts:
  - id: blue-green
    text: In a blue/green endpoint update, SageMaker AI provisions a new fleet, shifts traffic to it and terminates the old fleet after a baking period, during which tripped alarms roll traffic back.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green.html
  - id: all-at-once
    text: All at once traffic shifting moves 100% of traffic to the new fleet in a single step, so a bad update affects all requests.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green.html
  - id: canary
    text: Canary shifting sends a portion of at most 50% of the new fleet's capacity first, and shifts the rest after a baking period without alarms.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green-canary.html
  - id: linear
    text: Linear shifting moves traffic in equal steps of 10% to 50% of the new fleet's capacity, each with its own baking period.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green-linear.html
  - id: billing
    text: Blue/green updates with several traffic or baking stages are billed for both fleets for the whole update.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green.html
  - id: rolling
    text: A rolling deployment replaces instances in batches of 5% to 50% of the fleet and removes old ones as it goes, needing less extra capacity than blue/green, which helps with large models, large fleets or scarce accelerated instances.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-rolling.html
  - id: rolling-back
    text: A rolling deployment rolls back in batches of a set size, or shifts all traffic back at once if that rollback size is not set or is 100%.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-rolling.html
  - id: alarms
    text: Auto-rollback works only when CloudWatch alarms monitor the endpoint, for example on 4xx or 5xx invocation errors and model latency.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-configuration.html
  - id: config
    text: A deployment with guardrails is configured in the DeploymentConfig of the endpoint update, with the update policy and the auto-rollback alarms.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green-canary.html
  - id: variant-name
    text: Blue/green and rolling updates need the new endpoint configuration to keep the same variant name as the old one.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-exclusions.html
  - id: fallback
    text: Endpoints using excluded features, such as Marketplace containers or Inf1 instances, fall back to blue/green all at once with no final baking period.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-exclusions.html
  - id: rolling-excluded
    text: Rolling deployments also exclude serverless inference endpoints and multi-variant endpoints.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-exclusions.html
  - id: scope
    text: "Deployment guardrails apply only to real-time and asynchronous inference endpoints."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html
cards:
  - id: sagemaker-mlops-036
    q: A SageMaker AI endpoint update must expose only a small share of users to the new model first, then move everyone. Which traffic shifting mode fits?
    a: "**Canary** blue/green.\nIt tests a portion of up to 50% during a baking period, then shifts the rest."
    facts: [canary]
  - id: sagemaker-mlops-037
    q: A SageMaker AI endpoint update must move to the new model in several equal stages, checking alarms after each. Which mode fits?
    a: "**Linear** blue/green.\nEvery step of 10% to 50% has its own baking period."
    facts: [linear]
  - id: sagemaker-mlops-038
    q: A large SageMaker AI endpoint on scarce GPU instances cannot get enough capacity for a second full fleet. How should it be updated?
    a: "With a **rolling deployment**.\nIt replaces instances in batches of 5% to 50% and frees old ones as it goes."
    facts: [rolling]
  - id: sagemaker-mlops-039
    q: A SageMaker AI endpoint update has a baking period configured but a failing model is not rolled back. What is probably missing?
    a: "**CloudWatch alarms** in the auto-rollback configuration.\nWithout alarms there is no automatic rollback."
    trap: true
    facts: [alarms, config]
  - id: sagemaker-mlops-040
    q: A canary update is requested for a SageMaker AI endpoint that uses Inf1 instances. What happens?
    a: "It falls back to **blue/green all at once** with no final baking period.\nInf1 is excluded from deployment guardrails."
    trap: true
    facts: [fallback]
  - id: sagemaker-mlops-041
    q: A SageMaker AI endpoint hosts two production variants. Can it be updated with a rolling deployment?
    a: "No. Rolling deployments exclude **multi-variant** endpoints."
    facts: [rolling-excluded]
  - id: sagemaker-mlops-042
    q: A SageMaker AI blue/green update renames the production variant in the new endpoint configuration. Why is this a problem?
    a: "The **variant name** must stay the same between the old and new configurations."
    facts: [variant-name]
  - id: sagemaker-mlops-043
    q: What does a multi-step blue/green update of a SageMaker AI endpoint cost compared with normal running?
    a: "**Both fleets** are billed for the duration of the update, whatever share of traffic each gets."
    facts: [billing]
  - id: sagemaker-mlops-086
    q: "Can a SageMaker AI asynchronous inference endpoint be updated with canary traffic shifting and auto-rollback?"
    a: "**Yes**. Deployment guardrails cover real-time and asynchronous endpoints.\nServerless endpoints are outside their scope."
    facts: [scope]
---
Deployment guardrails control how a SageMaker AI endpoint moves from the current model to a new one, and undo the move when alarms fire. They limit how many requests a bad model version can affect.

### How it works

1. Create a new endpoint configuration with the same variant name.
2. Create CloudWatch alarms for the endpoint.
3. Call `UpdateEndpoint` with a `DeploymentConfig`.
4. SageMaker AI adds new capacity and shifts traffic.
5. Each shift is followed by a baking period.
6. An alarm sends traffic back; otherwise the old capacity is removed.

| Mode | Shift | Blast radius | Extra capacity |
|---|---|---|---|
| All at once | 100% in one step | All requests | Full second fleet |
| Canary | Small part, then the rest | The canary | Full second fleet |
| Linear | Equal steps | One step at a time | Full second fleet |
| Rolling | Instance batches | Current batches | About one batch |

### Exam cues

- If the question says test on a small share before the rest, think canary.
- If the question says gradual steps, think linear.
- If the question says limited accelerated capacity or a large fleet, think rolling, because it needs less extra capacity.
- If the question says an update must undo itself when errors or latency rise, think auto-rollback with CloudWatch alarms on those metrics, because an alarm that trips during the monitoring period returns traffic to the old fleet.

### Remember

- Canary size at most 50%; linear steps 10% to 50%; rolling batches 5% to 50%.
- No alarms, no auto-rollback.
- Same variant name in old and new configurations.
- Scope: real-time and asynchronous endpoints.

> **Trap:** An endpoint with an excluded feature does not get the canary you asked for. It switches all at once without a final baking period.
