---
title: Service tiers and provisioned capacity
level: associate
order: 150
facts:
  - id: tiers
    text: Service tiers are chosen per request; Standard is the default, Priority gives the fastest responses at a premium with no reservation, and Flex discounts work that can take longer.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html
  - id: reserved
    text: The Reserved tier reserves input and output tokens per minute for 1 or 3 months at a fixed price billed monthly, and overflows to Standard above the reservation.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html
  - id: pt
    text: Provisioned Throughput is bought in model units, billed hourly, with no commitment or a 1-month or 6-month term, and billing continues until you delete it.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html
  - id: pt-arn
    text: To run inference on Provisioned Throughput, you pass the provisioned model ARN as the modelId.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prov-thru-use.html
  - id: batch
    text: Batch inference for select models costs 50% less than on-demand inference.
    source: https://aws.amazon.com/bedrock/pricing/
  - id: latency
    text: Latency-optimized inference is a preview feature for selected models and Regions, requested per call; past its quota Bedrock tries to serve the request at standard latency and charges the standard rate.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/latency-optimized-inference.html
  - id: custom-od
    text: Some custom models can be deployed for on-demand inference, in US East (N. Virginia) or US West (Oregon), and the deployment ARN is used as the modelId.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-custom-model-on-demand.html
  - id: quota-shared
    text: The Priority, Standard and Flex tiers share the model's on-demand quota, while a Reserved capacity reservation is separate from it.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html
  - id: cris
    text: Cross-Region inference increases throughput by routing requests across AWS Regions through an inference profile, and inference profiles don't support Provisioned Throughput.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
  - id: cris-quota
    text: Each Bedrock model has a tokens per minute quota for cross-Region inference profiles that is separate from its on-demand quota in a single Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-runtime.html
  - id: quota-not-capacity
    text: A higher Bedrock quota raises the limit but reserves no capacity; for predictable capacity, AWS points to Provisioned Throughput.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
cards:
  - id: bedrock-111
    q: Customer requests to an Amazon Bedrock model need faster responses at busy times, and the company will not reserve capacity. Which service tier fits?
    a: "**Priority**.\nIt is set per request, costs more than Standard and needs no reservation."
    facts: [tiers]
  - id: bedrock-112
    q: A workload on Amazon Bedrock has a steady high token rate for months and may exceed it at times without failing. Which tier matches that?
    a: "**Reserved**, for 1 or 3 months.\nTraffic above the reserved tokens per minute overflows to Standard."
    facts: [reserved]
  - id: bedrock-113
    q: A company hits its Amazon Bedrock on-demand quota and moves background calls to the Flex tier to free quota for chat. Does that add capacity?
    a: "No. Flex, Standard and Priority **share the on-demand quota**.\nFlex lowers the price; it does not add room."
    trap: true
    facts: [quota-shared, tiers]
  - id: bedrock-114
    q: A team bought Amazon Bedrock Provisioned Throughput, but the application still calls the base model ID. What should change?
    a: "Pass the **provisioned model ARN** as `modelId`.\nThat is how a request runs on the purchased throughput."
    trap: true
    facts: [pt-arn]
  - id: bedrock-115
    q: A test ended, and the Amazon Bedrock Provisioned Throughput with no commitment now receives no requests. Does it still cost money?
    a: "Yes. It is billed hourly **until you delete it**."
    trap: true
    facts: [pt]
  - id: bedrock-116
    q: A fine-tuned Amazon Nova model in Bedrock gets only occasional requests. Is Provisioned Throughput the only way to serve it?
    a: "No. Supported custom models can use an **on-demand custom model deployment**, in limited Regions."
    trap: true
    facts: [custom-od]
  - id: bedrock-117
    q: An Amazon Bedrock application has short traffic peaks on one model and no steady load. What adds throughput without buying capacity?
    a: "**Cross-Region inference**.\nSame model and API, routed to more Regions; Provisioned Throughput would be paid for when idle."
    facts: [cris, pt]
  - id: bedrock-167
    q: An application uses an Amazon Bedrock cross-Region inference profile and is throttled on tokens. Which quota should the team ask to raise?
    a: "The cross-Region tokens per minute quota of that model, in Service Quotas.\nThe single-Region on-demand quota is a different one."
    facts: [cris-quota]
  - id: bedrock-168
    q: Does an approved Amazon Bedrock quota increase guarantee capacity at peak times?
    a: "No. A quota is a limit and not a reservation.\nFor predictable capacity, buy Provisioned Throughput or reserve tokens with the Reserved tier."
    trap: true
    facts: [quota-not-capacity, reserved]
---
Bedrock lets you trade price, speed and certainty of capacity. Some choices are a parameter on each request; others are capacity that you buy and pay for over a term.

### How it works

| Traffic shape | Fits |
|---|---|
| Spiky or low | On-demand Standard |
| Latency-sensitive, no reservation | Priority |
| Can take longer | Flex |
| Steady and high, must not fail | Reserved tier or Provisioned Throughput |
| Offline, large | Batch inference |
| Same model, short peaks | Cross-Region inference |

1. A tier is set per request; Reserved also needs a reservation arranged with AWS.
2. Provisioned Throughput creates a provisioned model that you call by ARN.
3. Latency-optimized inference (preview) is requested per call for selected models.

### Exam cues

- If the question says fastest without commitment, think Priority, because it needs no reservation.
- If the question says cheaper and may wait, think Flex, because it discounts work that can take longer. Think batch when nobody waits at all.
- If the question says reserve tokens per minute and overflow, think the Reserved tier, because usage above the reservation goes to Standard.
- If the question says model units, think Provisioned Throughput, because it is bought in them, by the hour.

### Remember

- Reserved: 1 or 3 months. Provisioned Throughput: none, 1 month or 6 months.
- Priority, Standard and Flex share one on-demand quota.
- Batch is about 50% cheaper for select models.

> **Trap:** Reserved tier and Provisioned Throughput are two different purchases with different terms and units.
