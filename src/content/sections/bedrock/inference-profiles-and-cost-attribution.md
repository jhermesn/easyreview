---
title: Inference profiles and cost attribution
level: associate
order: 130
facts:
  - id: types
    text: An inference profile defines a model and one or more Regions; there are system-defined cross-Region profiles and application inference profiles that you create to track cost and usage.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html
  - id: create
    text: An application inference profile is created from a foundation model, for one Region, or from a cross-Region inference profile, for several, and its ARN is then used to invoke the model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-create.html
  - id: features
    text: Inference profiles work with model invocation, knowledge base response generation, model evaluation, Prompt management and Flows.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html
  - id: tags
    text: Application inference profiles attribute cost for InvokeModel and Converse on bedrock-runtime; each profile is specific to one model and carries cost allocation tags that reach Cost Explorer and the Cost and Usage Report.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-application-inference-profiles.html
  - id: activate
    text: Profile tags must be activated as cost allocation tags; AWS can need a day to show them, and they do not cover earlier usage.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-application-inference-profiles.html
  - id: principal
    text: Amazon Bedrock records the IAM user or role of each inference request, so cost can be grouped by identity in Cost Explorer and CUR 2.0 without code changes.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-iam-principal-tracking.html
  - id: session-tags
    text: Session tags passed when a role is assumed add dimensions such as user or team to billing data, which tells apart users who share a role.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-iam-principal-tracking.html
  - id: metadata
    text: Request metadata (requestMetadata in Converse, or the X-Amzn-Bedrock-Request-Metadata header for InvokeModel) is recorded in model invocation logs, which need logging enabled, and not on the bill.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-request-metadata.html
  - id: budget-delay
    text: AWS Budgets information updates up to three times a day, except AI cost budgets, which update within minutes of usage.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
  - id: anomaly
    text: Cost Anomaly Detection uses machine learning to alert on unusual spend and can take up to 24 hours to detect an anomaly after usage occurs.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html
  - id: budget-block
    text: Since December 2026, an account-level AI cost budget created from the Organizations management account and covering all Bedrock models can block new Bedrock requests at 100 percent of its limit by updating an SCP.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-action-block-bedrock.html
  - id: block-limits
    text: That blocking does not apply to the management account and does not stop work already running, such as batch jobs that already started.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-action-block-bedrock.html
cards:
  - id: bedrock-095
    q: A team wants cost tags on Amazon Bedrock calls that use a cross-Region inference profile. From what should it create the application inference profile?
    a: "From the **cross-Region inference profile**.\nThe new profile routes to the same Regions, and calls use its ARN."
    facts: [create, tags]
  - id: bedrock-096
    q: An Amazon Bedrock application inference profile has tags, but Cost Explorer shows nothing for them for last month. What was missed?
    a: "The tags were not **activated** as cost allocation tags in time.\nActivation is not retroactive, and data can take up to 24 hours to appear."
    facts: [activate]
  - id: bedrock-097
    q: Finance wants Amazon Bedrock cost per IAM role, and the applications cannot be changed. What fits?
    a: "**IAM principal attribution** in Cost Explorer or CUR 2.0.\nBedrock already records the caller, so no profile ARN has to be added."
    facts: [principal]
  - id: bedrock-098
    q: Many users share one IAM role to call Amazon Bedrock, and billing must separate them. What should be added?
    a: "**Session tags** when the role is assumed.\nThe role alone shows one identity."
    facts: [session-tags, principal]
  - id: bedrock-099
    q: A team adds a team key to requestMetadata on Amazon Bedrock Converse calls and expects to group by it in Cost Explorer. Will that work?
    a: "No. Request metadata goes to **model invocation logs**, not the bill.\nQuery the logs, or use an application inference profile for billed cost."
    trap: true
    facts: [metadata, tags]
  - id: bedrock-100
    q: A company must stop new Amazon Bedrock requests in member accounts once monthly model spend reaches a limit. What does this without custom code?
    a: "An **AI cost budget** with blocking, created in the management account.\nAt 100 percent it denies new requests through an SCP."
    facts: [budget-block]
  - id: bedrock-101
    q: An AI cost budget has blocked Amazon Bedrock requests across an organization. Is all Bedrock spend now stopped?
    a: "No. The management account is not blocked, and running work such as a started batch job continues."
    trap: true
    facts: [block-limits]
  - id: bedrock-102
    q: A company relies on Cost Anomaly Detection to catch a runaway Amazon Bedrock loop within minutes. Is that enough?
    a: "No. Detection can take up to **24 hours** and only alerts.\nUse faster signals and limits for a runaway loop."
    trap: true
    facts: [anomaly]
---
On-demand model spend is shared by default: many applications call the same model. Application inference profiles, IAM principal attribution and request metadata each answer "who spent it" at a different level.

### How it works

1. Create an application inference profile from a model or a cross-Region profile, and tag it.
2. Activate the tags in Billing.
3. Each application passes its profile ARN as the model ID.
4. View cost by tag in Cost Explorer or the Cost and Usage Report.

| Need | Use |
|---|---|
| Billed cost per application or team | Application inference profile |
| Billed cost per user or role, no code change | IAM principal attribution |
| Detail for each call | Request metadata plus invocation logs |

### Exam cues

- If the question says cost per application for the same model, think application inference profiles with tags, because each profile carries its own cost allocation tags.
- If the question says no code changes, think IAM principal attribution, because Bedrock already records the user or role of each request.
- If the question says per-prompt detail, think request metadata and invocation logs, because metadata is recorded in those logs and not on the bill.
- If the question says stop spend at a limit, think an AI cost budget with blocking, because alerts alone do not stop calls.

### Remember

- One application inference profile is for one model.
- Cost allocation tags are not retroactive.
- AI cost budgets update within minutes; other budgets up to three times a day.
- Cost Anomaly Detection alerts can be up to 24 hours late.

> **Trap:** A budget alert does not stop calls. Only an AI cost budget with blocking turned on does, and only for new requests in accounts its SCP reaches.
