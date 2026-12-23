---
title: Production variants and shadow tests
level: associate
order: 60
facts:
  - id: variants
    text: One SageMaker AI endpoint can host several production variants, each with its own model and instance type, scaled independently, and each request goes to exactly one of them.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-validation.html
  - id: weights
    text: A production variant's share of traffic is its weight divided by the sum of all variant weights.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html
  - id: change-weights
    text: UpdateEndpointWeightsAndCapacities changes how traffic is split between variants without requiring an endpoint update.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html
  - id: target
    text: The TargetVariant parameter of InvokeEndpoint sends a request to a chosen variant and overrides the weighted distribution.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html
  - id: metrics
    text: SageMaker AI publishes CloudWatch metrics such as invocations and latency for each variant.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html
  - id: ab-step
    text: A/B testing a new model against the old one with production traffic can be a final step of model validation.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html
  - id: ground-truth
    text: Measuring model quality in production means merging real outcomes, called ground truth, with captured predictions by a matching inference ID.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-merge.html
  - id: shadow
    text: A shadow variant receives a copy of a set percentage of the production requests, and only the production variant's responses go back to the caller.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests-create.html
  - id: shadow-use
    text: Shadow tests check a new model, container or instance type for latency and errors without impact on end users, and shadow responses can be discarded or logged for comparison.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html
  - id: shadow-limits
    text: An endpoint supports at most one shadow variant, which then allows only one production variant, and a shadow test lasts at most 30 days.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests-create.html
  - id: shadow-fleet
    text: A shadow variant has its own model, instance type and instance count.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests-create.html
cards:
  - id: sagemaker-mlops-044
    q: A SageMaker AI endpoint has variant A with weight 3 and variant B with weight 1. What share of requests goes to B?
    a: "**25%**.\nA share is the variant's weight divided by the sum of weights, 1 of 4."
    facts: [weights]
  - id: sagemaker-mlops-045
    q: During a test, a team wants to move more traffic to one variant of a SageMaker AI endpoint without deploying a new configuration. Which API does it?
    a: "**UpdateEndpointWeightsAndCapacities**."
    facts: [change-weights]
  - id: sagemaker-mlops-046
    q: A tester must send specific requests to the new variant of a SageMaker AI endpoint, although its traffic weight is small. How?
    a: "Set **TargetVariant** in `InvokeEndpoint`.\nIt overrides the weighted split."
    facts: [target]
  - id: sagemaker-mlops-047
    q: Each user of an application must stay on the same variant of a SageMaker AI A/B test. Do variant weights ensure this?
    a: "No. Weights split requests. The application should choose the variant and pass **TargetVariant**."
    trap: true
    facts: [variants, target]
  - id: sagemaker-mlops-048
    q: A new model must receive real production requests in SageMaker AI, but no user may see its answers. What fits?
    a: "A **shadow test**.\nThe shadow variant gets a copy of requests and only production responses are returned."
    facts: [shadow, shadow-use]
  - id: sagemaker-mlops-049
    q: A company wants to know whether a new model raises sales. Can a SageMaker AI shadow test answer this?
    a: "No. Shadow answers never reach users, so they cannot change behavior.\nAn **A/B test** with production variants can."
    trap: true
    facts: [shadow, ab-step]
  - id: sagemaker-mlops-050
    q: A SageMaker AI A/B test compares prediction accuracy, but true outcomes arrive days later. How are they matched with predictions?
    a: "By **inference ID**.\nGround truth records are merged with the captured predictions that share the ID."
    facts: [ground-truth]
  - id: sagemaker-mlops-051
    q: Can one SageMaker AI endpoint run a shadow test while it splits traffic between two production variants?
    a: "No. With a shadow variant the endpoint has at most **one production variant**."
    facts: [shadow-limits]
---
Production variants put more than one model behind one endpoint. A weighted split lets real users compare them, and a shadow variant tries a candidate on real requests while users see only the current model.

### How it works

1. Define variants in the endpoint configuration, each with model, instances and weight.
2. SageMaker AI routes each request to one production variant.
3. Compare the CloudWatch metrics per variant.
4. Shift weights as confidence grows.
5. For a shadow test, set the sampling percentage and duration, then promote or keep.

| Method | Users see the new model | Tells you |
|---|---|---|
| Offline evaluation | No | Accuracy on stored data |
| Shadow test | No | Latency, errors, output differences |
| Canary update | A small share | Whether the deployment is healthy |
| A/B with variants | A set share | Which model gives better results |

### Exam cues

- If the question says compare models on live users, think production variants with weights.
- If the question says test with production traffic and no user impact, think shadow test.
- If the question says call one specific model, think TargetVariant.

### Remember

- Share = weight / sum of weights.
- One shadow variant at most, with one production variant; up to 30 days.
- Judging accuracy needs ground truth matched by inference ID.

> **Trap:** A shadow test cannot measure user reaction, because nobody receives the shadow answers.
