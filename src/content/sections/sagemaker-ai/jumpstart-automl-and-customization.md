---
title: JumpStart, AutoML and model customization
level: associate
order: 110
facts:
  - id: jumpstart
    text: "Deploying a SageMaker JumpStart pretrained model creates a SageMaker AI endpoint, and you can specify its IAM role, VPC and encryption keys. Without them, default encryption and no VPC are used."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-deploy.html
  - id: hubs
    text: "Private curated hubs let administrators limit users to approved JumpStart models, with different subsets for different teams."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-curated-hubs.html
  - id: solutions
    text: "JumpStart solution templates set up end-to-end resources for common use cases and are available only in Studio Classic, which no longer accepts new onboarding."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-solutions.html
  - id: autopilot
    text: "Autopilot (AutoML) preprocesses data, trains and tunes candidate models, ranks them and can deploy the best, for tabular, text, image, time series and LLM fine-tuning problems."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-automate-model-development.html
  - id: transparency
    text: "Autopilot produces feature importance and performance reports for classification, and for tabular classification or regression it generates notebooks with the data exploration and candidate definitions."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-automate-model-development.html
  - id: canvas
    text: "The Autopilot user interface has moved to SageMaker Canvas, the no-code tool; developers can keep using the AutoML API."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-automate-model-development.html
  - id: registry
    text: "Model versions built in Canvas can be registered in the SageMaker Model Registry."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-register-model.html
  - id: serverless-custom
    text: "SageMaker AI serverless model customization runs supervised fine-tuning, direct preference optimization and reinforcement learning methods without you managing compute."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/customize-model.html
  - id: recipes
    text: "SageMaker HyperPod recipes are preconfigured training and fine-tuning stacks for public foundation models, run on HyperPod or as SageMaker training jobs."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-hyperpod-recipes.html
  - id: bedrock-custom
    text: "Amazon Bedrock customizes its foundation models with supervised fine-tuning, reinforcement fine-tuning or distillation."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html
  - id: delete
    text: "A SageMaker AI endpoint keeps incurring charges until you delete it."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-delete-resources.html
  - id: eula
    text: "Before you use some JumpStart foundation models, you must explicitly accept an end-user license agreement (EULA). In the SageMaker Python SDK, accept_eula is False by default and must be set to True."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-choose.html#jumpstart-foundation-models-choose-eula
cards:
  - id: sagemaker-ai-068
    q: "Administrators must let each team use only approved foundation models in SageMaker JumpStart. Which feature does this?"
    a: "**Private curated hubs**, each with a chosen subset of models."
    facts: [hubs]
  - id: sagemaker-ai-069
    q: "A team needs a strong baseline for a tabular classification problem quickly, without choosing algorithms. What in SageMaker AI fits?"
    a: "**Autopilot** (AutoML), through Canvas or the AutoML API.\nIt trains, tunes and ranks candidates."
    facts: [autopilot, canvas]
  - id: sagemaker-ai-070
    q: "A reviewer says SageMaker Autopilot is a black box for a tabular classification model. Is that right?"
    a: "No. It reports feature importance and performance, and generates notebooks showing how candidates were built."
    trap: true
    facts: [transparency]
  - id: sagemaker-ai-071
    q: "A team wants to fine-tune an open model with preference optimization in SageMaker AI without picking or managing instances. What fits?"
    a: "**Serverless model customization**.\nIt offers SFT, DPO and reinforcement methods."
    facts: [serverless-custom]
  - id: sagemaker-ai-072
    q: "A team starts large-scale training of a public foundation model on SageMaker AI and wants ready, tested configurations. What do they use?"
    a: "**SageMaker HyperPod recipes**, run on HyperPod or as training jobs."
    facts: [recipes]
  - id: sagemaker-ai-073
    q: "A team wants to distill a large Amazon Bedrock model into a smaller one without running training infrastructure. Where is this done?"
    a: "**Amazon Bedrock** model customization, with distillation."
    facts: [bedrock-custom]
  - id: sagemaker-ai-074
    q: "A SageMaker JumpStart model was deployed for a test and nobody calls it. Does it still cost money?"
    a: "Yes. The endpoint is billed until it is **deleted**."
    trap: true
    facts: [jumpstart, delete]
  - id: sagemaker-ai-075
    q: "A SageMaker JumpStart model must be deployed inside a company VPC with its own encryption key. Is that possible?"
    a: "Yes. The deployment accepts an IAM role, VPC and encryption keys.\nIf you leave them out, no VPC is used and default encryption applies."
    facts: [jumpstart]
  - id: sagemaker-ai-151
    q: "Code that deploys a gated SageMaker JumpStart foundation model with the SageMaker Python SDK fails, although the role has all permissions. What may be missing?"
    a: "Acceptance of the model's **license agreement**: set `accept_eula` to `True`.\nIt is `False` by default."
    trap: true
    facts: [eula]
---
SageMaker AI offers shortcuts at several levels: ready models, automatic model building and managed fine-tuning. The choice depends on whether you start from a model or from data, and on how much control you need.

### How it works

| You have | Choose | You control |
|---|---|---|
| A need that a public model covers | JumpStart | Model, instances, network |
| A labeled dataset and want a model | Autopilot or Canvas | Data and objective |
| An open model to adapt, no instance work | Serverless model customization | Data and technique |
| Large training jobs | HyperPod recipes | Cluster or training job |
| A Bedrock model to adapt | Bedrock customization | Data through the API |
| Unusual data or full control | Your own training script | Everything |

1. Pick the starting point.
2. Train or tune, then compare results.
3. Deploy or register the model.
4. Delete endpoints that nobody uses.

### Exam cues

- If the question says pretrained model in your own account and VPC, think JumpStart.
- If the question says best model automatically from tabular data, think Autopilot.
- If the question says analysts without code, think Canvas.
- If the question says fine-tune without managing instances, think serverless model customization or Bedrock customization, depending on where the model lives.

### Remember

- Private hubs restrict models per team.
- Autopilot shows reports and notebooks.
- Endpoints bill until deleted.
- Some JumpStart models need `accept_eula=True`.

> **Trap:** An automatic baseline is not the end of the work. Special data or full control calls for your own training.
