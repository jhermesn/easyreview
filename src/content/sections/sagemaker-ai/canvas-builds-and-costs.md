---
title: "Canvas: builds, deployment and costs"
level: associate
order: 112
facts:
  - id: builds
    text: "In SageMaker Canvas, a Quick build has a shorter build time, while a Standard build generally has a higher accuracy. For tabular models, a Quick build takes 2 to 20 minutes and a Standard build 2 to 4 hours."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-build-model.html
  - id: quick-sample
    text: "A Canvas Quick build uses at most 50,000 rows and samples larger datasets down to that number. For tabular models, Canvas also downsamples datasets larger than 5 GB."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-build-model.html
  - id: types
    text: "Canvas custom models cover numeric prediction, two-category and multi-category prediction, time series forecasting, single-label image prediction and multi-category text prediction."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-build-model.html
  - id: deploy
    text: "From Canvas you can deploy your custom models, JumpStart foundation models and fine-tuned JumpStart models to a SageMaker AI endpoint for real-time predictions. You choose the instances and are charged while the endpoint is active."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-deploy-model.html
  - id: timed
    text: "A JumpStart foundation model can be deployed from Canvas for a set length of time, but Canvas can only shut the endpoint down on time if you stay logged in."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-deploy-model.html#canvas-deploy-model-deploy
  - id: session
    text: "A Canvas workspace instance is billed for as long as it runs. Logging out or terminating the instance stops that charge, and model builds and large data processing jobs already started continue."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-log-out.html
  - id: idle
    text: "Administrators can shut down Canvas applications on a schedule or when they are idle, with Lambda functions that call the DeleteApp API."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-log-out.html#canvas-auto-shutdown
  - id: chat
    text: "Canvas offers foundation models from Amazon Bedrock and SageMaker JumpStart for chat, content generation, summaries and insights from text."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-fm-chat.html
  - id: fine-tune
    text: "Canvas can fine-tune some foundation models from a tabular dataset with one column of sample prompts and one of sample responses. AWS recommends at least 100 pairs."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-fm-chat-fine-tune.html
  - id: bedrock-role
    text: "Fine-tuning foundation models in Canvas needs an IAM execution role with a trust relationship that lets Amazon Bedrock assume it."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-fm-chat-fine-tune.html
cards:
  - id: sagemaker-ai-131
    q: "An analyst wants a first check in SageMaker Canvas of whether a dataset can predict a target, and later the most accurate model. Which build types fit?"
    a: "A **Quick build** first, then a **Standard build**.\nQuick is faster; Standard takes hours and is generally more accurate."
    facts: [builds]
  - id: sagemaker-ai-132
    q: "A SageMaker Canvas Quick build runs on a table with millions of rows. Does the model learn from all of them?"
    a: "No. A Quick build samples the data down to **50,000 rows**."
    trap: true
    facts: [quick-sample]
  - id: sagemaker-ai-133
    q: "An application needs real-time predictions from a model built in SageMaker Canvas. Must a developer rebuild it in code?"
    a: "No. **Deploy it from Canvas** to a SageMaker AI endpoint and invoke that endpoint.\nIts instances are charged while the endpoint is active."
    facts: [deploy]
  - id: sagemaker-ai-134
    q: "Users of SageMaker Canvas leave the application open overnight. What does this cost, and will logging out stop a model build?"
    a: "The **workspace instance** is billed while it runs. Logging out ends that charge, and a build already started **continues**."
    trap: true
    facts: [session]
  - id: sagemaker-ai-135
    q: "An administrator wants to stop paying for idle SageMaker Canvas applications without relying on users. What helps?"
    a: "**Automatic shutdown** on a schedule or on idle, with Lambda functions that call `DeleteApp`."
    facts: [idle, session]
  - id: sagemaker-ai-136
    q: "Analysts without coding skills want to adapt a foundation model to examples of prompts and good answers in SageMaker AI. Which tool fits?"
    a: "**SageMaker Canvas**, which fine-tunes foundation models from a table of prompts and responses."
    facts: [fine-tune]
  - id: sagemaker-ai-137
    q: "Does using Amazon Bedrock models for chat and summaries always require writing API calls?"
    a: "No. **SageMaker Canvas** offers Bedrock and JumpStart foundation models in a no-code chat."
    facts: [chat]
---
Canvas lets people without coding skills build models and use foundation models. The choices are the build type, the way to production and what keeps costing money.

### How it works

1. Import and prepare a dataset, then pick the column to predict.
2. Run a Quick build to see whether the data is useful.
3. Run a Standard build for the model you intend to use.
4. Predict inside Canvas, or deploy the model to an endpoint for applications.
5. Log out, and delete endpoints that nobody uses.

| | Quick build | Standard build |
|---|---|---|
| Time for tabular data | 2 to 20 minutes | 2 to 4 hours |
| Accuracy | Lower in general | Higher in general |
| Tabular data used | Up to 50,000 rows | All, up to 5 GB |

### Exam cues

- If the question says fast first result in Canvas, think Quick build. If it says best accuracy, think Standard build.
- If the question says an application must call the Canvas model, think deployment to a SageMaker AI endpoint.
- If the question says fine-tune a foundation model without code, think Canvas with a table of prompts and responses.
- If the question says Canvas costs grow while nobody works, think logging out or automatic shutdown, because the workspace instance is billed while it runs.

### Remember

- Logging out stops the workspace charge, not running builds.
- Endpoints deployed from Canvas are charged while they are active.
- Fine-tuning data: two text columns, at least 100 pairs recommended.

> **Trap:** Logging out of Canvas does not delete an endpoint. For a timed deployment, logging out even prevents the planned shutdown.
