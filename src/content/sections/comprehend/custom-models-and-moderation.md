---
title: "Custom models, toxicity and prompt safety"
level: associate
order: 40
facts:
  - id: toxicity
    text: "DetectToxicContent scores English text for categories such as hate speech, insult, violence or threat, sexual content, profanity, harassment and graphic speech, plus an overall toxicity score."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/trust-safety.html
  - id: prompt-safety
    text: "Comprehend prompt safety classification is a pre-trained classifier that scores an English prompt for a generative AI model as safe or unsafe."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/trust-safety.html
  - id: prompt-safety-closed
    text: "Since April 30, 2026, prompt safety classification is not available to new customers; AWS points to Amazon Bedrock Guardrails instead."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/comprehend-availability-change.html
  - id: modes
    text: "Custom classification trains in multi-class mode (one class per document) or multi-label mode (one or more), from CSV or augmented manifest files for plain text."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html
  - id: entity-training
    text: "A custom entity recognizer trains from annotations or from an entity list with unannotated documents."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/custom-entity-recognition.html
  - id: annotations
    text: "Annotations show entities in context and can increase accuracy compared with only listing them."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/cer-annotation.html
  - id: endpoints
    text: "Real-time use of a custom model needs an endpoint sized in inference units, charged from the time you start it until you delete it, even with no requests."
    source: https://aws.amazon.com/comprehend/pricing/
  - id: async-jobs
    text: "A custom classifier can classify one document in real time or a set of documents with an asynchronous job."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/how-document-classification.html
  - id: flywheel
    text: "A flywheel stores training and test data in a data lake, trains and evaluates new versions of a plain-text custom model, and lets you choose the active version."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html
  - id: share
    text: "To copy a custom model to another account, attach a resource-based policy to the model version; the other account imports it in the same Region."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/custom-copy-importing.html
  - id: share-kms
    text: "If the shared model is encrypted with a customer managed KMS key, you must also add a statement to the key policy."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/custom-copy-sharing.html
cards:
  - id: comprehend-018
    q: "A chat application must score English messages for hate, insults and threats with a managed NLP API. Which Amazon Comprehend call fits?"
    a: "`DetectToxicContent`.\nIt returns a score per category and an overall toxicity score."
    facts: [toxicity]
  - id: comprehend-019
    q: "A new AWS account wants to block malicious prompts before they reach a foundation model. Should it plan on Amazon Comprehend prompt safety classification?"
    a: "No. Use **Amazon Bedrock Guardrails**.\nThe Comprehend feature is closed to new customers since April 2026."
    trap: true
    facts: [prompt-safety, prompt-safety-closed]
  - id: comprehend-020
    q: "A support ticket can be about billing and login at once. Which Amazon Comprehend custom classification mode do you train?"
    a: "**Multi-label** mode.\nMulti-class mode assigns a single class to each document."
    facts: [modes]
  - id: comprehend-021
    q: "A custom entity recognizer in Amazon Comprehend confuses judges with witnesses who have the same kind of name. Which training input helps?"
    a: "**Annotations** instead of only an entity list.\nThey show the entity in its context."
    facts: [entity-training, annotations]
  - id: comprehend-022
    q: "An Amazon Comprehend custom classifier is used once a night on many documents. Should you keep a real-time endpoint?"
    a: "No. Run an **asynchronous job**.\nAn endpoint is charged until deleted, even when idle."
    trap: true
    facts: [endpoints, async-jobs]
  - id: comprehend-023
    q: "New labeled data arrives every month for an Amazon Comprehend custom classifier. What manages retraining and comparison of versions?"
    a: "A **flywheel**.\nIt trains and evaluates a new version, and you choose which one is active."
    facts: [flywheel]
  - id: comprehend-024
    q: "A test account must use a custom Amazon Comprehend model trained in a development account, without the training data. What do you do?"
    a: "Attach a **resource-based policy** to the model version, then **import** it in the test account.\nThe Region must be the same."
    facts: [share]
  - id: comprehend-025
    q: "Importing a shared Amazon Comprehend model that uses a customer managed KMS key fails, although the model policy allows the account. What is missing?"
    a: "A statement in the **KMS key policy**.\nThe importing account must also be able to use the key."
    facts: [share-kms]
---
Amazon Comprehend has pre-trained moderation features and lets you train classifiers and entity recognizers on your own labels.

### How it works

1. Prepare labeled data and choose multi-class or multi-label, or entity annotations.
2. Train the custom model.
3. Use a batch job for sets of documents, or an endpoint for real-time calls.
4. Retrain with a flywheel, or share a model version with another account.

| Need | Choose |
|---|---|
| Harmful language in English text | `DetectToxicContent` |
| Unsafe prompts in a new account | Bedrock Guardrails |
| Your own document categories | Custom classification |
| Your own entity types | Custom entity recognition |

### Exam cues

- If the question says several labels per document, think multi-label mode.
- If the question says entities depend on context, think annotations.
- If the question says nightly batch and lowest cost, think an asynchronous job, not an endpoint.
- If the question says retrain and compare versions, think a flywheel.
- If the question says use a model in another account, think a resource policy and import, in the same Region.

### Remember

- Toxicity detection is English only.
- Prompt safety classification: closed to new customers since April 30, 2026.
- Endpoints are charged until deleted.

> **Trap:** A shared model that uses a customer managed key needs a key policy change as well as the model policy.
