---
title: "Domains, endpoint limits and closed prediction services"
level: professional
order: 150
facts:
  - id: studio
    text: "Amazon SageMaker Studio is the web interface for machine learning work. It offers development environments such as JupyterLab and Code Editor, and shows jobs and endpoints in one place."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/studio-updated.html
  - id: domain
    text: "A SageMaker AI domain has an Amazon EFS volume, a list of authorized users, and security, application, policy and VPC settings. Users of one domain can share notebooks, and an account can have several domains."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sm-domain.html
  - id: pay-for-use
    text: "SageMaker AI has no minimum fee or upfront commitment with on-demand pricing. Notebooks and jobs are charged by instance type and duration of use."
    source: https://aws.amazon.com/sagemaker/ai/pricing/
  - id: idle-endpoint
    text: "Real-time endpoints run on instances that are always available, and you pay for the instance. Serverless Inference has no charge for idle resources."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html
  - id: delete-endpoint
    text: "Deleting a real-time endpoint stops its charges."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-delete-resources.html
  - id: real-time-limits
    text: "Real-time inference takes payloads up to 25 MB. A regular response must finish in 60 seconds, and a streaming response in 8 minutes."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html
  - id: serverless-limits
    text: "A Serverless Inference request can carry at most 4 MB and has 60 seconds to finish."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html
  - id: serverless-size
    text: "A serverless endpoint is configured by memory size, from 1 GB to 6 GB, and by maximum concurrency, up to 200. It scales on its own, down to zero when there are no requests."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html
  - id: forecast
    text: "Amazon Forecast predicts time series such as product demand, inventory, staffing or web traffic from historical data. It is no longer available to new customers."
    source: https://docs.aws.amazon.com/forecast/latest/dg/what-is-forecast.html
  - id: fraud-detector
    text: "Amazon Fraud Detector scores online activity, such as payments and new accounts, for fraud with machine learning models and decision logic. It closed to new customers on November 7, 2025; AWS points to SageMaker, AutoGluon and AWS WAF."
    source: https://docs.aws.amazon.com/frauddetector/latest/ug/what-is-frauddetector.html
cards:
  - id: sagemaker-ai-103
    q: "A SageMaker AI model answers in 5 seconds, but each request carries a 10 MB image. Does Serverless Inference fit?"
    a: "No. Serverless Inference stops at 4 MB per request.\n**Real-time inference** takes payloads up to 25 MB."
    facts: [real-time-limits, serverless-limits]
  - id: sagemaker-ai-104
    q: "A request to a SageMaker AI real-time endpoint needs 3 minutes for a regular, non-streaming answer. Does the endpoint type fit?"
    a: "No. Regular responses must finish in **60 seconds**; only streaming responses get 8 minutes. Consider asynchronous inference for long processing."
    trap: true
    facts: [real-time-limits]
  - id: sagemaker-ai-105
    q: "Which two settings size a SageMaker AI Serverless Inference endpoint, and what happens with no traffic?"
    a: "**Memory size** (1 to 6 GB) and **maximum concurrency** (up to 200). With no requests it scales to zero, and idle time is not charged."
    facts: [serverless-size, idle-endpoint]
  - id: sagemaker-ai-106
    q: "A team finished testing a model on a SageMaker AI real-time endpoint, and no requests arrive any more. Why does the bill continue, and what stops it?"
    a: "The endpoint keeps instances running, and you pay for them even without traffic. **Delete the endpoint**, or use Serverless Inference for rare requests."
    trap: true
    facts: [idle-endpoint, delete-endpoint]
  - id: sagemaker-ai-107
    q: "Two data science teams need separate users, shared notebooks inside each team and their own VPC settings in SageMaker AI. What should be created?"
    a: "A SageMaker AI **domain** per team. A domain holds its users, an EFS volume for shared files, and its security and VPC settings."
    facts: [domain]
  - id: sagemaker-ai-108
    q: "Data scientists want one web interface with JupyterLab and Code Editor for Amazon SageMaker AI. Which feature is that?"
    a: "**SageMaker Studio**."
    facts: [studio]
  - id: sagemaker-ai-109
    q: "A new AWS customer wants a managed service to forecast product demand and picks Amazon Forecast. Does this work?"
    a: "No. Amazon Forecast is closed to new customers. A new design can train a forecasting model in SageMaker AI instead."
    trap: true
    facts: [forecast]
  - id: sagemaker-ai-110
    q: "Which AWS service was built to score online payments and new accounts for fraud, and can a new customer still choose it?"
    a: "**Amazon Fraud Detector**. It closed to new customers on November 7, 2025; AWS points to SageMaker, AutoGluon and AWS WAF."
    facts: [fraud-detector]
---

A SageMaker AI design has to respect the limits of its endpoints and the cost of what stays running. It also helps to know which prebuilt prediction services are no longer open to new customers.

### How it works

1. Create a domain with its users, storage and VPC settings. Users work in SageMaker Studio.
2. Train the model, then choose an endpoint by payload size, response time and traffic pattern.
3. Delete endpoints that no one uses, because their instances are charged while they run.

| Inference option | Payload | Processing time |
|---|---|---|
| Real-time | Up to 25 MB | 60 seconds, or 8 minutes when streaming |
| Serverless | Up to 4 MB | 60 seconds |

### Exam cues

- If the question says rare requests and no idle cost, think Serverless Inference, because it scales to zero.
- If the question says a payload above 4 MB with an immediate answer, think real-time inference, because it accepts up to 25 MB.
- If the question offers Amazon Forecast or Fraud Detector for a new customer, rule it out, because both are closed to new customers.

### Remember

- Serverless endpoint: 1 to 6 GB of memory, maximum concurrency up to 200.
- Real-time endpoints cost money until they are deleted.

> **Trap:** The 8-minute limit of real-time inference is only for streaming responses. A regular response has 60 seconds.
