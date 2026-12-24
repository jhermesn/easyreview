---
title: Datasets for tuning and distillation
level: associate
order: 40
facts:
  - id: formats
    text: Amazon Bedrock fine-tuning files are JSON Lines, one record per line; non-conversational records use prompt and completion fields, and models that use the Converse API need system, user and assistant messages.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html
  - id: limits
    text: Amazon Bedrock size requirements for training and validation records, such as token and record limits, depend on the model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html
  - id: pair
    text: In Bedrock Model Distillation, the student must be significantly smaller than the teacher and be one of the students paired with that teacher in the supported models table.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prequisites-model-distillation.html
  - id: prompts
    text: A distillation dataset can be your own prompts, with optional labeled prompt-response pairs that Bedrock uses as golden examples for the teacher.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html
  - id: logs
    text: Distillation can use model invocation logs, filtered by request metadata; to reuse the logged responses, the teacher in the job must match the model in the logs.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html
  - id: synthetic
    text: Bedrock distillation may add synthetic data, up to 15,000 prompt-response pairs, and the extra teacher calls are billed at on-demand rates.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html
  - id: instruction
    text: JumpStart instruction-based fine-tuning takes JSON Lines files, with an optional template.json that describes the input and output fields.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning-instruction-based.html
  - id: domain
    text: JumpStart domain adaptation fine-tuning accepts training data as CSV, JSON or TXT files.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning-domain-adaptation.html
  - id: filter
    text: AWS advises cleaning training data before the job starts, for example filtering text with the Amazon Bedrock Guardrails API to keep poisonous content out.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gensec06-bp01.html
  - id: replay
    text: A fine-tuned model can replay training data; if confidential data was used by mistake, delete the custom model, filter the data and create a new model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/encryption-custom-job.html
  - id: poisoning
    text: Against data poisoning, AWS advises trusted sources with verified origin, an audit trail of data changes, checks for outliers and wrong labels, and versioned data.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlsec04-bp03.html
  - id: checksums
    text: Checksums can verify the integrity of training data, and the results belong in the data lineage records.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlsec03-bp04.html
  - id: images
    text: "Bedrock can also fine-tune image generation, image-and-text and image embedding models; for text-to-image and image-to-embedding models, each record pairs an S3 image reference with a caption, and validation datasets are not supported."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html
  - id: use-case-prompts
    text: "Distillation prompts should be formatted for the intended use case; prompts for RAG differ from prompts for agents."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/distillation-prepare-datasets.html#distillation-data-prep-prompt-optimization
  - id: one-job
    text: "Bedrock Model Distillation is one workflow: it generates the teacher responses, may improve them with data synthesis, and fine-tunes the student on them."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html
  - id: not-quantized
    text: "Quantization stores the weights and activations of a model in a less precise data type, so it needs less hardware but can lose accuracy."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-optimize.html
cards:
  - id: fm-customization-026
    q: A chat model in Amazon Bedrock that uses the Converse API must be fine-tuned. What shape should each training record take?
    a: "One JSON object per line with **system, user and assistant messages**.\n`prompt` and `completion` fields are for non-conversational tasks."
    facts: [formats]
  - id: fm-customization-027
    q: An Amazon Bedrock customization dataset worked for one base model. Will its record sizes and counts be accepted for any other model?
    a: "**Not necessarily.** Token and record limits depend on the model, so check them again."
    trap: true
    facts: [limits]
  - id: fm-customization-028
    q: Can any large model teach any smaller model in Amazon Bedrock Model Distillation?
    a: "**No.** The student must be one of the models paired with that teacher in the supported models table."
    trap: true
    facts: [pair]
  - id: fm-customization-029
    q: An application already logs its calls to a large Amazon Bedrock model. How can a team distill from that traffic for one use case without generating new answers?
    a: "Use the **invocation logs** with prompt-response pairs, filtered by **request metadata**.\nThe job's teacher must be the model in the logs."
    facts: [logs]
  - id: fm-customization-030
    q: A team has many prompts but only a few good answers for Amazon Bedrock distillation. Is the data usable?
    a: "**Yes.** Provide the prompts, plus the few labeled pairs as golden examples.\nThe teacher generates the responses."
    facts: [prompts]
  - id: fm-customization-031
    q: An Amazon Bedrock distillation bill shows more teacher inference than the team's prompts would explain. What is a likely cause?
    a: "**Data synthesis.** Bedrock can generate extra examples, and those teacher calls are billed at on-demand rates."
    facts: [synthetic]
  - id: fm-customization-032
    q: Instruction tuning in SageMaker JumpStart uses records with custom field names such as question and answer. What describes how they become prompts?
    a: "A **template.json** file next to the JSON Lines data."
    facts: [instruction]
  - id: fm-customization-033
    q: A team has only raw domain text, with no labeled pairs, for a JumpStart model on SageMaker AI. Which tuning approach and file types fit?
    a: "**Domain adaptation** fine-tuning, with CSV, JSON or TXT files."
    facts: [domain]
  - id: fm-customization-034
    q: After an Amazon Bedrock fine-tuning job, a team finds confidential records in the training file. Is deleting the file from S3 enough?
    a: "**No.** The model can replay the data.\nDelete the custom model, filter the data and tune again."
    trap: true
    facts: [replay]
  - id: fm-customization-035
    q: Outside contributors add to a dataset used to fine-tune a model on AWS. How can the team detect tampered training data?
    a: "Accept **trusted sources**, keep versions and an audit trail, verify **checksums**, and review outliers and odd labels."
    facts: [poisoning, checksums]
  - id: fm-customization-046
    q: "A team wants a cheaper model on AWS. What is the difference between quantizing its large model and distilling it?"
    a: "Quantization keeps the **same model** with less precise numbers.\nDistillation trains a **different, smaller model** on answers of the large one."
    trap: true
    facts: [not-quantized, one-job, pair]
  - id: fm-customization-047
    q: "A student model from Amazon Bedrock distillation will answer questions over retrieved documents. How should the distillation prompts look?"
    a: "Like the **RAG prompts of production**, with the retrieved context in them.\nPrompts for agents need another format."
    facts: [use-case-prompts]
  - id: fm-customization-048
    q: "What does a training record for fine-tuning a text-to-image model in Amazon Bedrock contain?"
    a: "An `image-ref` with the **S3 URI of the image** and a `caption`.\nThere is no validation dataset for this type."
    facts: [images]
---
Tuning and distillation learn from files you prepare. Their format, size and origin decide whether the job runs and what the model picks up. Whatever goes in can come out later.

### How it works

| Job | Data you provide |
|---|---|
| Bedrock fine-tuning | JSON Lines: prompt and completion, or messages |
| Bedrock image or embedding tuning | Image reference and caption |
| Bedrock distillation | Prompts, optional labeled pairs, or invocation logs |
| JumpStart instruction tuning | JSON Lines, optional template.json |
| JumpStart domain adaptation | CSV, JSON or TXT |

1. Collect data from trusted sources and record where it came from.
2. Filter harmful and confidential content.
3. Convert to the format of the method and model.
4. Check record and token limits, then validate.
5. Store it versioned, with checksums.

For distillation, the teacher answers the prompts and the student learns from those answers. Bedrock does both inside one job, so format the prompts for the real use case. In a distillation flow you build yourself, review the teacher answers before training. Preference pairs belong to DPO, covered with the tuning methods.

### Exam cues

- If the question says keep a large model's quality at lower cost and reuse production traffic, think distillation from invocation logs.
- If the question says unlabeled domain text in JumpStart, think domain adaptation.
- If the question says detect manipulated training data, think provenance, versioning, checksums and outlier review.
- If the question says private data was used in tuning, think delete the model and retrain on filtered data.

### Remember

- Limits depend on the model.
- Quantization: same model, less precision. Distillation: a new, smaller model.
- Distillation synthetic data: up to 15,000 pairs, teacher calls billed on demand.
- Logged responses are reused only if the teacher matches.

> **Trap:** Removing the training file does not remove what the model learned.
