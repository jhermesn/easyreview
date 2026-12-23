---
title: Permissions and residency for cross-Region inference
level: professional
order: 140
facts:
  - id: routing
    text: A geographic inference profile processes requests in a commercial Region within its geography, such as the US or EU; a global profile can use any supported commercial Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
  - id: price
    text: Cross-Region inference has no extra routing cost and is priced by the source Region; global profiles save about 10 percent on tokens compared with geographic ones.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
  - id: no-pt
    text: Inference profiles don't currently support Provisioned Throughput.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
  - id: geo-iam
    text: A policy for a geographic profile must allow the profile, the foundation model in the source Region and the foundation model in every destination Region of the profile.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html
  - id: global-iam
    text: A global profile needs the Regional profile ARN, the Regional foundation model ARN and the global foundation model ARN, arn:aws:bedrock:::foundation-model/..., which has no Region or account.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/global-cross-region-inference.html
  - id: condition
    text: The bedrock:InferenceProfileArn condition key can restrict a role to invoking a foundation model only through a chosen inference profile.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-prereq.html
  - id: scp-exception
    text: A Region-deny SCP can exempt cross-Region routing with bedrock:InferenceProfileArn instead of allowing the destination Regions for every service; the call from the source Region is still restricted.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html
  - id: unspecified
    text: For the global foundation model ARN, aws:RequestedRegion is "unspecified", so a deny on that value blocks global routing and a deny that names Regions does not target it.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/global-cross-region-inference.html
  - id: data
    text: With geographic inference, prompts and outputs might move outside the source Region, encrypted on the AWS network, and any data stored for abuse detection is stored in the destination Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html
  - id: optin
    text: Cross-Region inference can route to Regions that you have not manually enabled in your account.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
  - id: trail
    text: CloudTrail logs cross-Region inference requests in the source Region, and additionalEventData.inferenceRegion shows where each was processed.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
cards:
  - id: bedrock-103
    q: A role may invoke a US geographic inference profile in Amazon Bedrock and the model in its own Region, yet some calls are denied. What is missing from the IAM policy?
    a: "The foundation model ARN in **every destination Region** of the profile.\nA request can be routed to any of them."
    facts: [geo-iam]
  - id: bedrock-104
    q: A least-privilege IAM policy for an Amazon Bedrock global inference profile lists the profile and the model in the source Region. Which resource is still needed?
    a: "The global model ARN `arn:aws:bedrock:::foundation-model/...`.\nIt has no Region or account and allows the worldwide routing."
    facts: [global-iam]
  - id: bedrock-105
    q: A role must call an Amazon Bedrock model only through one approved inference profile, never by the base model ID. How is that enforced?
    a: "Condition the foundation model permission on **bedrock:InferenceProfileArn**."
    facts: [condition]
  - id: bedrock-106
    q: A Region-deny SCP must let Amazon Bedrock cross-Region inference work without opening the destination Regions to other services. What can it do?
    a: "Exempt requests by **bedrock:InferenceProfileArn**, ideally for named profiles.\nThe originating Region still has to be allowed."
    facts: [scp-exception]
  - id: bedrock-107
    q: An organization's SCP denies specific non-approved Regions by name. Does that stop Amazon Bedrock global cross-Region inference?
    a: "Not at the global model evaluation, where the Region is `unspecified`.\nDeny `aws:RequestedRegion` equal to `unspecified` to block global profiles."
    trap: true
    facts: [unspecified]
  - id: bedrock-108
    q: A residency reviewer assumes an EU geographic inference profile keeps every Amazon Bedrock prompt inside the Region that was called. Is that right?
    a: "No. It stays within the geography, but prompts and outputs can leave the source Region.\nData stored for abuse detection goes to the destination Region."
    trap: true
    facts: [routing, data]
  - id: bedrock-109
    q: An auditor asks in which AWS Region each Amazon Bedrock cross-Region request was processed. Where is it recorded?
    a: "In **CloudTrail** in the source Region, in `additionalEventData.inferenceRegion`."
    facts: [trail]
  - id: bedrock-110
    q: A company needs more on-demand throughput for an Amazon Bedrock model and considers buying Provisioned Throughput for its inference profile. Is that possible?
    a: "No. Inference profiles don't support Provisioned Throughput.\nThe profile itself adds throughput, with no routing charge."
    trap: true
    facts: [no-pt, price]
---
Cross-Region inference lets Bedrock process a request in another Region. That changes what IAM and SCPs evaluate, and what a data residency review has to accept.

### How it works

1. The application calls a profile from its source Region.
2. Authorization covers the profile and the model resources, including the destination side.
3. Bedrock picks a Region: inside the geography, or worldwide for a global profile.
4. CloudTrail records the call in the source Region.

| Profile | Model resources in the IAM policy | Region control |
|---|---|---|
| Geographic | Source and every destination Region | Allow the destinations or exempt by profile ARN |
| Global | Source Region and the Region-less global ARN | Allow `unspecified` or exempt by profile ARN |

### Exam cues

- If the question says access denied only through a profile, think destination Region model ARNs or an SCP, because the policy must allow the model in every destination Region.
- If the question says data must stay in the EU or US, think a geographic profile, not a global one, because it processes requests only within its geography.
- If the question says block global routing, think deny `aws:RequestedRegion` equal to `unspecified`, because that is the value the global model ARN carries.
- If the question says lowest price with no residency limit, think a global profile, because it saves about 10 percent on tokens over a geographic one.

### Remember

- Priced by the source Region; global saves about 10 percent.
- Destination Regions need no manual enablement.
- No Provisioned Throughput on inference profiles.

> **Trap:** A geography boundary is not a Region boundary. Processing can happen in another Region of the same geography.
