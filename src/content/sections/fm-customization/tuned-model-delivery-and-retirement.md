---
title: Operating tuned models over time
level: professional
order: 60
facts:
  - id: legacy
    text: For Bedrock models launched from September 7, 2026, a Legacy base model allows no new fine-tuning jobs or Provisioned Throughput, and after end of life requests fail with no automatic migration.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html
  - id: base
    text: A LoRA adapter still requires its base model for inference unless it has been merged into it.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/customizing-models-lora.html
  - id: registry
    text: SageMaker Model Registry versions models in groups and can hold training metrics, lineage and an approval status for each version.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html
  - id: accounts
    text: A resource policy on a model group lets another account deploy its versions, and cross-account deployment needs the model output encrypted with a KMS key.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-deploy.html
  - id: shift
    text: SageMaker deployment guardrails shift endpoint traffic by canary or linear steps and roll back when the CloudWatch alarms you set trip.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html
  - id: alarms
    text: Auto-rollback alarms can watch error rate, latency or your own custom metrics, and there is no auto-rollback without alarms.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-configuration.html
  - id: shadow
    text: A shadow variant receives a copy of live requests while only the production variant's responses go back to the caller.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html
  - id: weights
    text: Production variant weights set the share of requests for each model on an endpoint, and can be changed with UpdateEndpointWeightsAndCapacities.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html
  - id: isolation
    text: For multi-tenant platforms, AWS advises encrypting and isolating each tenant's custom weights, with resource policies that limit access to authorized roles or services.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/multi-tenant-generative-ai-platform-scenario.html
  - id: provisioned
    text: Provisioned Throughput is billed hourly, and a one-month or six-month commitment cannot be deleted before its term ends.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html
  - id: callers
    text: A Bedrock model invocation log record can show the caller's identity ARN, the model ID and request metadata.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/distillation-prepare-datasets.html
  - id: simpler
    text: AWS advises trying prompt engineering and RAG before model customization, and moving to more advanced methods only if needed.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genops05-bp01.html
cards:
  - id: fm-customization-055
    q: A recently launched Amazon Bedrock base model that a team fine-tunes monthly moves to Legacy. What happens to next month's tuning job?
    a: "It **cannot be created**.\nPlan tuning and testing on an Active base before end of life."
    facts: [legacy]
  - id: fm-customization-056
    q: A team has a LoRA adapter for a base model on AWS that is being retired. Can they attach it to the successor model and ship?
    a: "**Plan to tune again.** The adapter depends on its own base model for inference."
    trap: true
    facts: [base]
  - id: fm-customization-057
    q: A production account must deploy model versions registered in the SageMaker Model Registry of a training account. What is needed?
    a: "A **resource policy on the model group** for the other account, and a KMS key on the training output.\nThe deploying account uses its own role."
    facts: [accounts]
  - id: fm-customization-058
    q: A new tuned model on a SageMaker AI endpoint returns quick, successful responses with broken formatting. Guardrail alarms watch only errors and latency. What happens?
    a: "**No rollback.** Publish a format or quality metric and add an alarm on it to auto-rollback."
    trap: true
    facts: [alarms, shift]
  - id: fm-customization-051
    q: A platform on AWS serves one LoRA adapter per customer. What protects one customer's adapter from another?
    a: "Encrypt and isolate each customer's weights, and let only **authorized roles** reach them.\nThe application must map the verified customer to the adapter."
    facts: [isolation]
  - id: fm-customization-052
    q: A tuned model on Amazon Bedrock is retired, but its Provisioned Throughput has a six-month commitment with four months left. Can deleting it stop the charge?
    a: "**No.** It cannot be deleted until the term ends, so time the retirement with the commitment."
    trap: true
    facts: [provisioned]
  - id: fm-customization-053
    q: Before retiring an old Amazon Bedrock model, a team must find which applications still call it. What data answers this?
    a: "**Model invocation logs**, which show caller identity and model ID.\nLogging must be turned on."
    facts: [callers]
  - id: fm-customization-054
    q: A tuned model on Amazon Bedrock is due for retuning and a much newer base model exists. What should the team test before paying for tuning?
    a: "The **newer base with prompts and RAG**, without tuning.\nCustomize only if that falls short."
    facts: [simpler]
---
A tuned model is a release with a dependency you do not own: its base model. It needs a record of how it was made, a controlled way into production and a planned way out.

### How it works

1. Register each candidate with its data version, base model, hyperparameters, scores and approval, whether tuned or imported.
2. Share the registry or artifact with test and production accounts, each deploying with its own role.
3. Release with traffic control and alarms.
4. Watch the base model's lifecycle.
5. Retire: find callers, warn them, switch, wait, remove capacity, then keep or delete artifacts by your retention rule.

| Release choice | Use it when |
|---|---|
| Canary or linear shift | One endpoint gets a new version, with alarms to roll back |
| Shadow test | Behavior is unknown and users must not be affected |
| Variant weights | You want to set each model's share of traffic yourself |

| Serving for many tasks or tenants | Gain |
|---|---|
| Merged model each | No adapter overhead |
| One base with adapters | Density, separate release per adapter |

### Exam cues

- If the question says roll back automatically when answers get worse, think custom quality metric with a CloudWatch alarm.
- If the question says one account trains and another deploys, think model group resource policy and KMS.
- If the question says the base model is Legacy, think plan a new tuning on an Active model.
- If the question says who still uses the old model, think invocation logs.

### Remember

- Legacy base: no new fine-tuning jobs (models launched from September 7, 2026).
- No alarms, no auto-rollback.
- Committed Provisioned Throughput runs to the end of its term.

> **Trap:** Alarms on errors and latency do not see bad content. A wrong answer can return successfully and fast.
