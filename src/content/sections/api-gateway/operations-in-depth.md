---
title: Operational settings and diagnostics
level: professional
order: 60
facts:
  - id: invoke
    text: When a Lambda function name is supplied through a stage variable, its invoke permission must
      be configured manually.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/stage-variables.html#use-cases
  - id: settings
    text: REST API stage configuration updates do not require redeployment.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/updating-api.html
  - id: plan-settings
    text: REST API usage plan configuration updates do not require redeployment.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/updating-api.html
  - id: redeploy
    text: REST API resource, method, integration, authorizer and model updates require redeployment.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/updating-api.html
  - id: integration-type
    text: Stage variables can change the backend endpoint but cannot switch the integration type between
      HTTP proxy and Lambda proxy.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/stage-variables.html#use-cases
  - id: client-sdk
    text: API Gateway GetSdk generates a client SDK for a REST API and a stage.
    source: https://docs.aws.amazon.com/apigateway/latest/api/API_GetSdk.html#API_GetSdk
  - id: http-default-stage
    text: An HTTP API $default stage is served from the base API URL without a stage name in the path.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-stages.html
  - id: stage-quotas
    text: REST APIs have a default quota of 10 stages per API, which can be increased, and a non-increasable limit of 100 stage variables per stage.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html#api-gateway-execution-service-limits-table
  - id: mapping-template
    text: "A REST API mapping template, written in VTL, transforms the integration request body before API Gateway calls the backend, or the integration response before it reaches the client. Without a template for the Content-Type, the body passes through unchanged."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html#models-mappings-request
  - id: sdk-generation
    text: "API Gateway generates a client SDK for a REST API after it is deployed to a stage, in Java, JavaScript, Java for Android, Objective-C or Swift for iOS, and Ruby; the GetSdk API returns it for automation."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-generate-sdk.html#how-to-generate-sdk
  - id: mock
    text: A MOCK integration returns a response from API Gateway without calling a backend, which helps test the integration setup without backend charges and lets teams work in parallel.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-integration-types.html#api-gateway-api-integration-types
  - id: proxy-502
    text: "With a Lambda proxy integration, a function response that is not in the required format makes API Gateway return 502 Bad Gateway."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html
  - id: private-alb-v2
    text: "API Gateway REST API private integrations support an Application Load Balancer through a VPC link V2."
    source: https://docs.aws.amazon.com/whitepapers/latest/best-practices-api-gateway-private-apis-integration/rest-api.html
  - id: restriction
    text: While canary is enabled, a stage cannot be associated with another non-canary deployment until
      the canary settings are removed.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/canary-release.html#api-gateway-canary-release-deployment-overview
  - id: cloudtrail-events
    text: "EventBridge rules can react to AWS API calls that CloudTrail records."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-service-event-cloudtrail.html
cards:
  - id: api-gateway-005
    q: An API Gateway REST API stage uses a variable for its Lambda target and receives an invocation
      permission error. What should the team check?
    a: The selected Lambda target's permission for API Gateway to invoke it. Stage-variable targets
      require manual permission configuration.
    facts:
      - invoke
  - id: api-gateway-006
    q: Must an API Gateway REST API be redeployed after changing only its stage variables or usage plan?
    a: No. Stage and usage plan configuration changes do not require redeployment. Resource and
      integration updates do.
    trap: true
    facts:
      - settings
      - plan-settings
      - redeploy
  - id: api-gateway-007
    q: Can an API Gateway stage variable switch a method from an HTTP proxy integration in test to a
      Lambda proxy integration in production?
    a: No. It can select backend values within the configured integration type, but cannot change the
      integration type.
    trap: true
    facts:
      - integration-type
  - id: api-gateway-016
    q: A team needs a generated client SDK for a specific API Gateway REST API stage. Which operation should it use?
    a: GetSdk generates a client SDK for the REST API and stage.
    facts:
      - client-sdk
  - id: api-gateway-024
    q: Which API Gateway HTTP API stage is served from the base API URL without a stage path?
    a: The $default stage.
    facts:
      - http-default-stage
  - id: api-gateway-026
    q: What are the API Gateway REST API quotas for stages per API and stage variables per stage?
    a: The default is 10 stages per API and can be increased. The limit is 100 variables per stage and cannot be increased.
    facts:
      - stage-quotas
  - id: api-gateway-028
    q: "A backend behind an API Gateway REST API expects request bodies in a different JSON shape than clients send, and the backend cannot change. What in API Gateway can reshape the body?"
    a: "A mapping template on the integration request. It rewrites the body with VTL before API Gateway calls the backend; without a template for that Content-Type, the body passes through unchanged."
    facts:
      - mapping-template
  - id: api-gateway-039
    q: "How can a new client SDK be published automatically after each deployment of an API Gateway stage?"
    a: "An EventBridge rule on the deployment API call, recorded by CloudTrail, starts a Lambda function.\nThe function calls `GetSdk` and saves the result, for example in Amazon S3."
    facts: [sdk-generation, cloudtrail-events]
  - id: api-gateway-041
    q: A frontend team needs a working API endpoint that returns fixed responses before the backend exists. Which integration type fits?
    a: A MOCK integration, which answers from API Gateway without calling any backend.
    facts: [mock]
  - id: api-gateway-049
    q: What response issue can cause API Gateway to return 502 for a Lambda proxy integration?
    a: "The function returns a response **not in the proxy integration format** (statusCode, headers, body). API Gateway answers 502 when it cannot use the output."
    facts: [proxy-502]
  - id: api-gateway-052
    q: "How can an API Gateway REST API privately reach an Application Load Balancer?"
    a: "Use a private integration with a VPC link V2."
    facts: [private-alb-v2]
  - id: api-gateway-010
    q: A team wants to deploy a new non-canary REST API version to an API Gateway stage that still has an active canary configuration. Why is the deployment blocked?
    a: A stage cannot be associated with another non-canary deployment while canary is enabled.
      Remove the stage canary settings first.
    facts:
      - restriction
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [api-gateway-010]
---
API Gateway offers settings and diagnostics for operating deployed APIs, from stage configuration to integration troubleshooting and client SDK generation.

### How it works

1. For a REST API, redeploy changes to resources, methods, integrations, authorizers or models. Changes to stage settings and usage plans do not need redeployment.
2. Stage variables can select a backend endpoint within the configured integration type. When a variable supplies a Lambda function name, configure invoke permission manually.
3. Use a mapping template in Velocity Template Language (VTL) to transform a REST API integration request or response. A MOCK integration returns a response without calling a backend. Mapping templates | Integration types
4. After deploying a REST API to a stage, use `GetSdk` to generate a client software development kit (SDK) for that API and stage.

### Exam cues

- If the question says a REST API must reach a private Application Load Balancer, think VPC link V2, because it supports that integration target.
- If the question says a stage variable selects a Lambda function but invocation fails, check the target's invoke permission, because it must be configured manually.
- If the question says a backend needs a different request body, think an integration request mapping template, because it transforms the payload before the backend is called.
- If the question says a frontend needs responses before the backend exists, think MOCK integration, because API Gateway answers without a backend.
- If the question says a Lambda proxy integration returns 502, check the function response format, because an incorrectly formatted response causes that error.
- If the question says automate SDK generation for a stage, think `GetSdk`, because it generates an SDK for the specified REST API and stage.

### Remember

- An HTTP API `$default` stage uses the base API URL without a stage name in the path.
- A REST API defaults to 10 stages per API, an adjustable quota. The limit of 100 stage variables per stage cannot be increased.

> **Trap:** A stage variable can change the backend endpoint, but it cannot switch an HTTP proxy integration to a Lambda proxy integration.
