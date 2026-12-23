---
title: Sharing endpoints across accounts
level: professional
order: 140
facts:
  - id: scoped
    text: "SageMaker AI endpoints are scoped to one account and are not public, calls are signed with Signature Version 4, and a model container must answer a real-time request within 60 seconds."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html
  - id: role-proxy
    text: "When a resource is not shared through a resource-based policy, another account reaches it by assuming a role in the resource's account."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html
  - id: apigw
    text: "API Gateway REST APIs can call an AWS service action through an AWS integration, or a Lambda function."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-integration-types.html
  - id: apigw-features
    text: "API Gateway usage plans with API keys control which clients can call a REST API and set throttling and quotas for them."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html
  - id: apigw-limits
    text: "REST APIs have a default integration timeout of 29 seconds, which can be raised in some cases, and a 10 MB payload limit."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html
  - id: async
    text: "Asynchronous Inference queues requests, takes payloads up to 1 GB and processing up to one hour."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html
  - id: vpce-policy
    text: "A VPC endpoint policy on a SageMaker AI Runtime interface endpoint can limit which principals invoke which endpoint ARNs."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/interface-vpc-endpoint.html
  - id: central
    text: "Interface endpoints can be hosted in a central VPC used by other VPCs over Transit Gateway, to cut the cost and work of one set per VPC; DNS then needs a private hosted zone that you manage."
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-access-to-vpc-private-endpoints.html
  - id: router
    text: "Since November 2026, cross-Region inference routing lets applications call an inference router, which prefers endpoints in its Region and shifts requests to healthy ones in other Regions or accounts."
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/sagemaker-cross-region-routing/
  - id: router-limits
    text: "You still deploy and scale every destination of an inference router; the router runs in one Region, does not stream responses and needs destinations that serve the same model in the same format."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-router.html#inference-router-considerations
  - id: router-policy
    text: "For a router to use an endpoint in another account, the owner attaches an endpoint policy (resource-based) allowing calls through that router, and the caller also needs IAM permission."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-router-cross-account.html
  - id: region-copy
    text: "The ECR image and S3 artifacts of a SageMaker AI model need to sit in the Region where the model or endpoint is created."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ContainerDefinition.html
cards:
  - id: sagemaker-ai-093
    q: "An application in account A must call a SageMaker AI endpoint in account B directly, without an inference router. How is access given?"
    a: "It assumes a **role in account B** that allows `sagemaker:InvokeEndpoint` on that endpoint."
    facts: [role-proxy, scoped]
  - id: sagemaker-ai-094
    q: "External partners without AWS credentials need a SageMaker AI model, each with its own request quota. What goes in front?"
    a: "**API Gateway** with API keys and usage plans, calling the endpoint by AWS integration or Lambda."
    facts: [scoped, apigw, apigw-features]
  - id: sagemaker-ai-095
    q: "Requests to a SageMaker AI model take several minutes, behind API Gateway. Is a longer client timeout enough?"
    a: "No. Use **Asynchronous Inference** with data in S3.\nA real-time container has 60 seconds, and API Gateway has its own timeout."
    trap: true
    facts: [apigw-limits, scoped, async]
  - id: sagemaker-ai-096
    q: "Many VPCs need private access to SageMaker AI Runtime, and one set of interface endpoints per VPC costs too much. What is the alternative?"
    a: "**Central interface endpoints** in a shared VPC, reached over Transit Gateway, with DNS through a private hosted zone."
    facts: [central]
  - id: sagemaker-ai-097
    q: "Users of one VPC must invoke only approved SageMaker AI endpoints through its Runtime interface endpoint. What is set on that interface endpoint?"
    a: "An **endpoint policy** that allows `sagemaker:InvokeEndpoint` on the approved ARNs."
    facts: [vpce-policy]
  - id: sagemaker-ai-098
    q: "One model runs on SageMaker AI endpoints in two Regions, and requests should move to the other Region when one is failing, with one API to call. What fits?"
    a: "A **cross-Region inference router** (2026).\nIt prefers local destinations and shifts traffic when they are unhealthy."
    facts: [router]
  - id: sagemaker-ai-099
    q: "Does creating a SageMaker AI inference router give a model more capacity in a second Region by itself?"
    a: "No. You deploy and scale each destination; the router only routes to them."
    trap: true
    facts: [router-limits]
  - id: sagemaker-ai-100
    q: "A SageMaker AI inference router must send requests to an endpoint owned by another account. What must the endpoint owner add?"
    a: "An **endpoint policy** that lets the router's account invoke through that router.\nThe caller needs its own IAM permission too."
    facts: [router-policy]
  - id: sagemaker-ai-101
    q: "A chat client streams tokens from a SageMaker AI endpoint. Can it move to a cross-Region inference router unchanged?"
    a: "No. Routers do not support response streaming."
    trap: true
    facts: [router-limits]
  - id: sagemaker-ai-102
    q: "A SageMaker AI model is to be deployed in a second Region. Can it point to the image and artifacts of the first Region?"
    a: "No. The ECR image and the S3 artifacts must be in the model's Region, so copy them."
    facts: [region-copy]
---
Other teams, accounts and outside clients often need predictions from a model that one account owns. The choices differ in who authenticates, which network path is used and where failover happens.

### How it works

| Need | Choose |
|---|---|
| AWS workload in another account | Assume a role in the model account |
| Clients without AWS credentials, with quotas | API Gateway in front |
| Private path from many VPCs | Runtime interface endpoints, possibly central |
| One API over several Regions or accounts | Inference router |

1. Decide who calls and how they authenticate.
2. Choose the network path.
3. Check every limit on the path, since the shortest one applies.
4. For another Region, copy the image and artifacts and deploy the model there.

### Exam cues

- If the question says external clients and usage quotas, think API Gateway.
- If the question says least privilege from another account, think a role limited to one endpoint.
- If the question says automatic shift to another Region with one API, think an inference router.

### Remember

- Real-time container: 60 seconds.
- REST API defaults: 29 seconds, 10 MB.
- Asynchronous: 1 GB, one hour.
- Router: one Region, no streaming.

> **Trap:** An inference router is itself Regional. If its Region is impaired, calls to it fail even when other destinations are healthy.
