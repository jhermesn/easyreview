---
title: Labeling data
level: associate
order: 100
facts:
  - id: closed
    text: "New customers cannot adopt SageMaker Ground Truth; existing customers keep using it, with no new features planned."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html
  - id: workforces
    text: "A Ground Truth workforce can be private (your employees or contractors, for data handled inside the organization) or a data labeling vendor from AWS Marketplace."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html
  - id: mturk
    text: "Amazon Mechanical Turk reached end of support on September 29, 2026, and is no longer available."
    source: https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html
  - id: consolidation
    text: "Annotation consolidation combines the answers of several workers into one label; more workers per object can raise accuracy and also raise cost."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sms-annotation-consolidation.html
  - id: auto
    text: "Automated data labeling uses active learning so that the model labels what it can and people label the rest; it needs at least 1,250 objects (5,000 suggested) and adds training and inference costs."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sms-automated-labeling.html
  - id: manifest
    text: "The input manifest in S3 has one JSON object per line, with a source or source-ref key."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sms-input-data-input-manifest.html
  - id: augmented
    text: "The output augmented manifest adds the labels to each line, and for some built-in task types it can start a SageMaker training job directly."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sms-data.html
  - id: tasks
    text: "Ground Truth has built-in task types for images, text, video and video frames and 3D point clouds, and custom workflows with your own UI."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sms-task-types.html
  - id: lambdas
    text: "Custom labeling workflows can use a pre-annotation Lambda function before a task reaches a worker and a post-annotation Lambda function for the results."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sms-custom-templates-step3-lambda-requirements.html
  - id: callback
    text: "A Step Functions task with a task token can pause a workflow until a person approves or returns a result."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html
  - id: prelabel
    text: "The Well-Architected ML Lens suggests Amazon Bedrock foundation models for initial labels that human labelers then verify."
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlcost03-bp01.html
  - id: comprehend
    text: "For plain-text models, Amazon Comprehend custom classification takes labeled training data as a CSV file or an augmented manifest file."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html
  - id: ner
    text: "In a named entity recognition labeling task, workers apply labels such as person or organization to specific words or phrases inside a text."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sms-named-entity-recg.html
  - id: text-classification
    text: "In a Ground Truth text classification task, workers put each text into one of your own predefined categories, such as the sentiment of a review."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sms-text-classification.html
cards:
  - id: sagemaker-ai-060
    q: "Patient records must be labeled with SageMaker Ground Truth by people the company controls. Which workforce fits?"
    a: "A **private workforce** of employees or contractors.\nThe data stays with people inside the organization."
    facts: [workforces]
  - id: sagemaker-ai-061
    q: "Can a SageMaker Ground Truth labeling job still send public, non-sensitive images to the Amazon Mechanical Turk crowd?"
    a: "No. Mechanical Turk reached end of support on September 29, 2026.\nUse a private or vendor workforce."
    trap: true
    facts: [mturk, workforces]
  - id: sagemaker-ai-062
    q: "Labels from single SageMaker Ground Truth workers are unreliable. What raises quality, and at what price?"
    a: "More workers per object with **annotation consolidation**.\nIt costs more."
    facts: [consolidation]
  - id: sagemaker-ai-063
    q: "A team has 600 images and wants SageMaker Ground Truth automated data labeling to cut costs. Does it fit?"
    a: "No. It needs at least 1,250 objects, and AWS suggests 5,000.\nHave people label them all."
    trap: true
    facts: [auto]
  - id: sagemaker-ai-064
    q: "What format does a SageMaker Ground Truth input manifest have?"
    a: "**JSON Lines** in S3: one object per line with `source-ref` or `source`."
    facts: [manifest]
  - id: sagemaker-ai-065
    q: "A SageMaker Ground Truth custom labeling workflow must prepare each task and then process the workers' answers. What does each job?"
    a: "A **pre-annotation Lambda** and a **post-annotation Lambda**."
    facts: [lambdas]
  - id: sagemaker-ai-066
    q: "A company without SageMaker Ground Truth access built its own review page. Which service can hold a workflow until a reviewer answers?"
    a: "**AWS Step Functions** with a task token callback.\nThe workflow resumes when the token is returned."
    facts: [closed, callback]
  - id: sagemaker-ai-067
    q: "Manual labeling of a large text set is slow. How can an Amazon Bedrock model help without removing human control?"
    a: "Let the model produce **initial labels** and have people verify them."
    facts: [prelabel]
  - id: sagemaker-ai-147
    q: "A model must find product and company names inside support messages. Should the SageMaker Ground Truth labeling task be text classification or named entity recognition?"
    a: "**Named entity recognition**: workers mark the words and label each one.\nText classification sorts texts into categories and does not show where a name appears."
    facts: [ner, text-classification]
---
Supervised models need labeled examples. Labeling work is about who labels, how to trust the answers and how to get the result into training. Ground Truth is closed to new customers.

### How it works

1. List the objects in an input manifest in S3.
2. Choose a workforce and a task type.
3. Workers label; several answers per object are consolidated.
4. The augmented manifest holds the labels, ready for training.

| Approach | When it fits |
|---|---|
| Private workforce | Confidential data or expert knowledge |
| Vendor workforce | More labeling capacity from a specialist |
| Automated labeling | Thousands of objects or more, supported task types |
| Foundation model first, people verify | Large sets where a model can give a good first guess |
| Own page with Step Functions | No access to Ground Truth |

### Exam cues

- If the question says sensitive data, think private workforce.
- If the question says reduce labeling cost on a very large dataset, think automated data labeling.
- If the question says improve label accuracy, think more workers and consolidation.
- If the question says label words or phrases inside a text, think named entity recognition. If it says one category for the text, think text classification.
- If the question says the public crowd, remember that Mechanical Turk has closed, so choose another workforce.

### Remember

- Ground Truth: closed to new customers.
- Mechanical Turk: end of support September 29, 2026.
- Automated labeling: minimum 1,250 objects, 5,000 suggested.
- Manifests are JSON Lines.

> **Trap:** Automated labeling still uses people, and it adds training and inference charges.
