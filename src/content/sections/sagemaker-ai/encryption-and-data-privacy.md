---
title: Encryption keys and data privacy
level: associate
order: 125
facts:
  - id: default
    text: "SageMaker AI encrypts notebooks, model artifacts and the output of training, batch transform and processing jobs by default. Without a key of yours, data written to S3 uses the AWS managed key for Amazon S3 (aws/s3)."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/encryption-at-rest.html
  - id: cross-account
    text: "Cross-account access to SageMaker AI output needs your own customer managed key, because the AWS managed key for Amazon S3 cannot be shared across accounts."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/encryption-at-rest.html
  - id: volume-key
    text: "In a training job, VolumeKmsKeyId in the resource configuration is the KMS key for the storage volume attached to the ML compute instances."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ResourceConfig.html
  - id: output-key
    text: "In a training job, KmsKeyId in the output data configuration is the KMS key that encrypts the model artifacts in Amazon S3."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_OutputDataConfig.html
  - id: transient
    text: "If a SageMaker AI job or endpoint has no KMS key for its ML storage volume, SageMaker AI encrypts the volume with a transient key and discards that key immediately afterwards. A notebook instance without a key uses a system-managed KMS key."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/encryption-at-rest-nbi.html
  - id: local-storage
    text: "Instance types with local storage encrypt it with a hardware module on the instance, and you cannot request a VolumeKmsKeyId for them."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/key-management.html
  - id: metadata
    text: "SageMaker AI training collects aggregate metadata about the use of AWS-owned and open source libraries, and about errors."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-privacy.html#data-privacy-info-types
  - id: opt-out
    text: "To opt out of training metadata collection, pass OPT_OUT_TRACKING=1 as an environment variable in the CreateTrainingJob request of each job. It cannot be done inside the training script. For jobs created in the console, collection is off by default."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-privacy.html#data-privacy-opt-out
  - id: opt-out-defaults
    text: "The defaults configuration of the SageMaker Python SDK can set OPT_OUT_TRACKING for training jobs account-wide."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-privacy.html#data-privacy-opt-out-account-wide
cards:
  - id: sagemaker-ai-125
    q: "A SageMaker AI training job must use a customer managed key both on its instances and for the model artifacts in Amazon S3. Is one setting enough?"
    a: "No. Set **`VolumeKmsKeyId`** for the storage volume and **`KmsKeyId`** of the output configuration for the artifacts."
    trap: true
    facts: [volume-key, output-key]
  - id: sagemaker-ai-126
    q: "A SageMaker AI training job sets no KMS key at all. Are its storage volume and its output in Amazon S3 unencrypted?"
    a: "No. The volume uses a **transient key** that is discarded, and the output uses the **AWS managed key for S3**.\nPass your own key when you must control it."
    trap: true
    facts: [transient, default]
  - id: sagemaker-ai-127
    q: "Another AWS account must read model artifacts that SageMaker AI encrypted with the default key. What has to change?"
    a: "Write the output with a **customer managed key**, and give the other account access to it.\nThe AWS managed key for S3 cannot be shared across accounts."
    facts: [cross-account]
  - id: sagemaker-ai-128
    q: "A SageMaker AI training request with a `VolumeKmsKeyId` is rejected for an instance type with local NVMe storage. Why?"
    a: "Local storage is encrypted by a **hardware module on the instance**, and a volume KMS key cannot be requested for these types.\nDrop the key, or pick a type without local storage if your own key is required."
    trap: true
    facts: [local-storage]
  - id: sagemaker-ai-129
    q: "SageMaker AI training jobs started through the API must not share usage metadata with AWS. Where is this set?"
    a: "In each job request: environment variable **`OPT_OUT_TRACKING=1`**.\nSetting it inside the training script does not work."
    trap: true
    facts: [opt-out, metadata]
  - id: sagemaker-ai-130
    q: "A team starts many training jobs with the SageMaker Python SDK and wants every one to opt out of metadata collection. How is this done once?"
    a: "Set `OPT_OUT_TRACKING` in the **SDK defaults configuration**, which applies it account-wide."
    facts: [opt-out-defaults]
---
SageMaker AI encrypts data at rest without any setup. You choose keys when you must control who can decrypt or share the data with another account.

### How it works

| What is protected | Setting | Without a key |
|---|---|---|
| Storage volume of a training job | `VolumeKmsKeyId` | Transient key, then discarded |
| Model artifacts in S3 | `KmsKeyId` of the output configuration | AWS managed key for S3 |
| Local storage of an instance | None | Hardware module on the instance |

Encryption covers who can read the data. Metadata about a training job is a separate matter: AWS collects aggregate information about libraries and errors unless the job opts out.

### Exam cues

- If the question says own key for everything in a training job, think two settings, because the volume and the output have separate keys.
- If the question says another account reads the artifacts, think a customer managed key, because the AWS managed key for S3 cannot be shared across accounts.
- If the question says a volume key is refused, think local storage on the instance type.
- If the question says stop sharing training metadata, think `OPT_OUT_TRACKING` in the job request, because the training script cannot set it.

### Remember

- Volume key: `VolumeKmsKeyId`. Output key: `KmsKeyId`.
- Local storage: hardware encryption, no KMS key.
- `OPT_OUT_TRACKING=1` goes in each API request, or in the SDK defaults.

> **Trap:** Default encryption is not the same as your own key. A rule that asks for control of the key needs a customer managed key.
