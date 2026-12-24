---
title: Importing and deploying custom models
level: associate
order: 50
facts:
  - id: format
    text: Custom Model Import reads model files in Hugging Face format, with safetensors weights, from Amazon S3.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html
  - id: limits
    text: Custom Model Import accepts only listed architectures, does not support embedding models, and cannot be used with batch inference or CloudFormation.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html
  - id: merge
    text: LoRA adapters must be merged into the base model weights before the model is imported.
    source: https://aws.amazon.com/blogs/machine-learning/amazon-bedrock-custom-model-import-now-generally-available/
  - id: features
    text: Imported models run on demand without infrastructure to manage and can use Bedrock Knowledge Bases, Guardrails and Agents.
    source: https://aws.amazon.com/blogs/machine-learning/amazon-bedrock-custom-model-import-now-generally-available/
  - id: billing
    text: An imported model is billed per active model copy, by its Custom Model Units, in 5-minute windows from the first successful call.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/import-model-calculate-cost.html
  - id: cold
    text: Bedrock removes inactive imported models, so the next call can return ModelNotReadyException while the model is restored; retries with exponential backoff handle it.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/invoke-imported-model.html
  - id: nova
    text: An Amazon Nova model fine-tuned in SageMaker AI comes into Bedrock by creating a custom model, while customized open-source models use custom model import jobs.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/import-pre-trained-model.html
  - id: deployment
    text: On-demand custom model deployment covers only some base models (several Amazon Nova models and Llama 3.3 70B), in us-east-1 or us-west-2.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-custom-model-on-demand.html
  - id: workflow
    text: Step Functions can start a Bedrock model customization job and wait for it to finish with the CreateModelCustomizationJob.sync integration.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrock.html
  - id: pointer
    text: AWS AppConfig can change model versions and inference settings without redeploying code, and roll back when an alarm detects an issue.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html
  - id: rollback
    text: AWS advises versioning both training data and models, and comparing a new model with earlier versions on the same test sets before production.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlsec04-bp03.html
  - id: share
    text: Bedrock can copy some custom models to other Regions, and shares them with accounts in the same organization through AWS RAM; the recipient copies the model before use.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html
cards:
  - id: fm-customization-036
    q: A team trained a LoRA adapter for a supported open model outside Amazon Bedrock. What must it do before Custom Model Import?
    a: "**Merge the adapter** into the base model weights and save them in Hugging Face safetensors format in S3."
    facts: [merge, format]
  - id: fm-customization-037
    q: A company wants to serve its own embedding model in Amazon Bedrock with Custom Model Import. Will it work?
    a: "**No.** Custom Model Import does not support embedding models.\nHost it elsewhere, such as SageMaker AI."
    trap: true
    facts: [limits]
  - id: fm-customization-038
    q: The first request after a quiet night to an imported model in Amazon Bedrock fails with ModelNotReadyException. Is the import broken?
    a: "**No.** The inactive model is being restored.\nRetry with exponential backoff."
    trap: true
    facts: [cold]
  - id: fm-customization-039
    q: How does Amazon Bedrock bill inference on a model brought in with Custom Model Import?
    a: "By **active model copies** and their Custom Model Units, in 5-minute windows from the first successful call."
    facts: [billing]
  - id: fm-customization-040
    q: A model tuned outside AWS must use Amazon Bedrock Guardrails and Knowledge Bases, with no servers to run. Its architecture is supported. What fits?
    a: "**Custom Model Import**.\nThe imported model runs on demand and works with those Bedrock features."
    facts: [features, format]
  - id: fm-customization-041
    q: A team fine-tuned an Amazon Nova model in SageMaker AI and wants it in Amazon Bedrock. Does it use a custom model import job like an open-source model?
    a: "**No.** A Nova model is brought in by **creating a custom model**."
    trap: true
    facts: [nova]
  - id: fm-customization-042
    q: A pipeline must run an Amazon Bedrock fine-tuning job and continue only when it has finished, without polling code. What fits?
    a: "**Step Functions** with `CreateModelCustomizationJob.sync`."
    facts: [workflow]
  - id: fm-customization-043
    q: An application must move to a new Amazon Bedrock custom model, and back again if alarms fire, without redeploying code. Where should the model reference live?
    a: "In **AWS AppConfig**, which changes settings at run time and can roll back on an alarm."
    facts: [pointer]
  - id: fm-customization-044
    q: Another AWS account in the same organization needs a custom model built in Amazon Bedrock. How is it provided?
    a: "**Share it through AWS RAM.**\nThe recipient copies it into a Region before use. Only some models qualify."
    facts: [share]
---
A tuned model is only useful once something can call it. In Amazon Bedrock there are different paths for a model tuned inside the service and for weights brought from elsewhere. The rest of the choice is how to release a new version safely.

### How it works

| Where the model comes from | Path to inference |
|---|---|
| Tuned in Bedrock | Provisioned Throughput, or an on-demand deployment where supported |
| Nova tuned in SageMaker AI | Create a Bedrock custom model |
| Open model customized elsewhere | Custom Model Import, on demand |
| Unsupported architecture or need for your own containers or instances | SageMaker AI endpoint |

A release can run as one workflow:

1. Run the customization or training job.
2. Evaluate against the current version on the same test set.
3. Import or deploy.
4. Smoke test the new model ARN.
5. Change the model reference in configuration.
6. Keep the previous version until the new one is stable.

### Exam cues

- If the question says weights from outside Bedrock, supported architecture and no servers, think Custom Model Import.
- If the question says errors on the first call after idle time, think model restore and retries.
- If the question says switch models without a code deployment, think configuration in AppConfig.
- If the question says another account or Region needs the model, think share or copy, for supported models.

### Remember

- Import: Hugging Face safetensors, adapters merged, no embeddings, no batch inference.
- Imported model billing: active copies, 5-minute windows.
- On-demand deployment of Bedrock custom models has a short list of base models and Regions.

> **Trap:** Custom Model Import is not a way to host any model. Check the architecture list first.
