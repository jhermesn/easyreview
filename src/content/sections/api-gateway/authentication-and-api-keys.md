---
title: Authentication and API keys
level: associate
order: 30
facts:
  - id: iam
    text: A REST API method configured with AWS_IAM requires IAM-authorized signed requests.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/permissions.html#api-gateway-control-access-iam-permissions-model-for-calling-api
  - id: signatures
    text: REST API IAM authentication supports SigV4 and SigV4a.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/permissions.html#api-gateway-control-access-iam-permissions-model-for-calling-api
  - id: invoke
    text: execute-api:Invoke permits calling deployed API methods.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/permissions.html
  - id: management
    text: API management permissions are separate from API invocation permissions.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/permissions.html
  - id: lambda
    text: REST API Lambda authorizers use a function to decide access from bearer tokens or request
      information.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-to-api.html
  - id: cognito
    text: REST APIs can use Amazon Cognito user pool authorizers to control invocation access.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-to-api.html
  - id: resource
    text: REST API resource policies can allow or deny access based on source IP addresses or VPC
      endpoints.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-to-api.html
  - id: http
    text: HTTP APIs support IAM, Lambda authorizers and JWT authorizers.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-access-control.html
  - id: jwt
    text: An HTTP API JWT authorizer validates token signatures and claims including issuer, audience
      and expiration.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html#http-api-jwt-authorizer.evaluation
  - id: scopes
    text: A token must contain at least one configured HTTP API route scope.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html#http-api-jwt-authorizer.evaluation
  - id: keys
    text: API keys identify clients for REST API usage plans.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html#apigateway-usage-plans-best-practices
  - id: keys-not-auth
    text: API keys must not be used as API authentication or authorization.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html#apigateway-usage-plans-best-practices
  - id: plans
    text: A usage plan associates API stages and client API keys with request throttling targets and
      quotas.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html#api-gateway-api-usage-plans-overview
  - id: aggregation
    text: Usage plan throttles and quotas aggregate each key across API stages in the plan.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html#api-gateway-api-usage-plans-overview
  - id: key-plan
    text: An API key can belong to only one usage plan for a given API stage.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html#api-gateway-api-usage-plans-overview
  - id: best-effort
    text: Usage plan throttles and quotas are best-effort targets that clients can exceed; do not rely
      on them to control costs or block access.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html#api-gateway-api-usage-plans-overview
  - id: authentication
    text: Authentication establishes the identity making a request.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/intro-structure.html
  - id: authorization
    text: Authorization determines whether an identity may perform the requested action.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/intro-structure.html
  - id: sigv4a-date
    text: API Gateway added SigV4a support for REST APIs in August 2025.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html
  - id: resource-source-ip
    text: "For public REST APIs, an API Gateway resource policy can use the aws:SourceIp condition key to allow or deny requests by client IP range."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-resource-policies-examples.html
  - id: resource-vpc-source-ip
    text: "For a private REST API called through an interface VPC endpoint, aws:VpcSourceIp evaluates the original client IP address rather than aws:SourceIp."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-resource-policies-examples.html
  - id: http-lambda-authorizer
    text: "An HTTP API Lambda authorizer evaluates the caller's identity source and returns an allow or deny decision before API Gateway invokes the backend integration."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html
  - id: sts-sign
    text: "A request signed with temporary AWS STS credentials must also carry the session token returned with them, which AWS uses to validate those credentials."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html
  - id: authorizer-policy
    text: "A REST API Lambda authorizer returns an IAM policy and principal identifier for API Gateway to evaluate."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html
  - id: authorizer-database
    text: "A Lambda authorizer can retrieve credentials from a database when making its decision."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html
  - id: authorizer-cross-account
    text: "A REST API Lambda authorizer can invoke a function in another AWS account when the function grants API Gateway permission."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-lambda-authorizer-cross-account-lambda-authorizer.html
  - id: usage-key-operation
    text: "CreateUsagePlanKey adds an existing API key to a REST API usage plan."
    source: https://docs.aws.amazon.com/apigateway/latest/api/API_CreateUsagePlanKey.html
  - id: open-method
    text: "An API Gateway REST API method can use authorization type NONE for open access without a method authorizer."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-settings-method-request.html#setup-method-add-http-method
  - id: rest-jwt
    text: REST APIs support JWT authorizers; one authorizer can trust several OIDC issuers, needs no Lambda function, and each method can require its own scopes.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-jwt-authorizer.html
  - id: rest-jwt-launch
    text: "JWT authorizers for REST APIs launched in November 2026. Before that, a REST API needed a Lambda authorizer to validate tokens from an identity provider other than Amazon Cognito."
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-api-gateway-rest-jwt-authorizers/
cards:
  - id: api-gateway-003
    q: Which API Gateway features authenticate or authorize callers, and what do API keys do?
    a: REST APIs support IAM signed requests, Lambda authorizers, Cognito user pool authorizers and,
      since November 2026, JWT authorizers. HTTP APIs support IAM, Lambda and JWT authorizers. API keys
      identify usage-plan clients; they do not authenticate or authorize callers.
    trap: true
    facts:
      - iam
      - signatures
      - lambda
      - cognito
      - http
      - rest-jwt
      - rest-jwt-launch
      - keys
      - keys-not-auth
  - id: api-gateway-012
    q: An AWS workload must invoke an API Gateway REST API using its IAM identity. What should the
      method and caller use?
    a: Set the method authorization to AWS_IAM, grant execute-api:Invoke and sign requests using a
      supported AWS signature version.
    facts:
      - iam
      - signatures
      - invoke
      - management
  - id: api-gateway-013
    q: A team protects an API Gateway REST API only with API keys and wants strong caller identity
      checks. What should it add?
    a: An IAM, Lambda or Cognito authorizer suited to the clients. API keys serve usage plans and do not
      establish caller identity.
    trap: true
    facts:
      - keys
      - keys-not-auth
      - iam
      - signatures
      - lambda
      - cognito
  - id: api-gateway-014
    q: An API Gateway HTTP API accepts tokens from an identity provider and requires route permissions.
      Which control fits?
    a: A JWT authorizer with the expected issuer and audience, plus route authorization scopes. The
      token must contain at least one configured route scope.
    facts:
      - jwt
      - scopes
  - id: api-gateway-015
    q: A team needs per-client request throttling for an API Gateway REST API. What should it use,
      and is the limit guaranteed?
    a: Use an API key and usage plan with a throttling target. The target is best effort and can be
      exceeded.
    trap: true
    facts:
      - plans
      - best-effort
  - id: api-gateway-058
    q: "A private API Gateway REST API resource policy uses aws:SourceIp to restrict access by client IP, but requests from allowed VPC instances fail. Which condition key should it use instead?"
    a: "Use **aws:VpcSourceIp** for private APIs reached through an interface VPC endpoint.\nReserve `aws:SourceIp` for public Regional or edge-optimized APIs."
    trap: true
    facts:
      - resource
      - resource-source-ip
      - resource-vpc-source-ip
  - id: api-gateway-059
    q: "How does an API Gateway HTTP API Lambda authorizer control access to a route?"
    a: "API Gateway runs the Lambda authorizer first using the configured identity source.\nOnly when the authorizer returns an allow decision does API Gateway invoke the backend integration."
    facts:
      - http
      - http-lambda-authorizer
  - id: api-gateway-069
    q: "How can an API Gateway REST API caller use temporary role credentials with IAM authorization?"
    a: "Sign the request with the temporary credentials and include the session token. The caller also needs permission to invoke the method."
    facts: [sts-sign, iam, invoke]
  - id: api-gateway-071
    q: "Can an API Gateway REST API use a Lambda authorizer function in another AWS account?"
    a: "Yes. Grant API Gateway permission to invoke the function in that account."
    facts: [authorizer-cross-account]
  - id: api-gateway-081
    q: "Which authorization type allows an Amazon API Gateway REST API method to offer open access without a method authorizer?"
    a: "NONE. The method does not require an IAM, Lambda, or Cognito authorizer."
    facts: [open-method]
revised:
  - date: 2026-12-23
    note: REST APIs support JWT authorizers since November 2026; before, only HTTP APIs did.
    cards: [api-gateway-003]
  - date: 2026-12-18
    note: "Added the REST API method setting for open access without an authorizer."
    cards: []
---
API Gateway access controls decide who may invoke an API. Authentication checks a caller's identity; authorization checks which calls that identity may make. API keys identify clients for usage measurement and throttling targets.

### How it works

1. Choose an access mechanism for the API type and its callers. For a REST API method intended for open access, set authorization type `NONE` to omit a method authorizer.
2. For a REST API using IAM, set `AWS_IAM` on the method. Give the caller `execute-api:Invoke` and require a signed request. Temporary STS credentials can sign it when the session token is included.
3. Use a Lambda authorizer for custom access decisions or a Cognito user pool authorizer for REST API users. A REST Lambda authorizer returns a policy and can retrieve credentials from a database. On HTTP APIs, a Lambda authorizer evaluates the request's identity source and returns an authorization decision before API Gateway invokes the integration; both API types support JWT authorizers, which validate a JSON Web Token, a signed token containing identity claims.
4. Separately associate client API keys and deployed stages with a usage plan when you need per-client request targets and quotas. For REST API IP filtering in a resource policy, use `aws:SourceIp` for public endpoints and `aws:VpcSourceIp` for private APIs called through a VPC endpoint.

| Control | API type | Purpose |
|---|---|---|
| NONE | REST | Allow open access without a method authorizer |
| IAM | REST and HTTP | Authorize calls with AWS identities |
| Lambda authorizer | REST and HTTP | Run custom access logic |
| Cognito user pool authorizer | REST | Control access for user pool users |
| JWT authorizer | REST and HTTP | Validate JSON Web Tokens and required scopes without a function |
| API key and usage plan | REST | Identify clients and apply request targets |

### Exam cues

- If the question says use a Lambda authorizer in another account, think a cross-account function permission, because API Gateway must be allowed to invoke it.
- If the question says add an existing API key to a usage plan, think `CreateUsagePlanKey`, because it creates the association.
- If the question says an AWS workload should invoke an API with its role credentials, think IAM authorization and signed requests, because invocation permission belongs to the caller's AWS identity.
- If the question says an HTTP API must accept identity-provider tokens and require a permission scope, think a JWT authorizer with route scopes, because token validation and scope checks happen before integration.
- If the question says measure usage per customer, think API keys and usage plans, because a key identifies the client's traffic across stages in that plan.
- If the question says filter REST API callers by public IP range, think a resource policy with `aws:SourceIp`; for a private API through a VPC endpoint, think `aws:VpcSourceIp`, because the VPC endpoint masks the original source IP.

### Remember

- REST API method authorization type `NONE` allows open access without a method authorizer.
- REST IAM calls support SigV4 and SigV4a signatures. SigV4a support was added in August 2025.
- A JWT route with scopes requires at least one matching token scope.
- JWT authorizers work on HTTP APIs and, since November 2026, on REST APIs.
- A key belongs to at most one usage plan for a given stage.
- Usage plan quotas are best effort and can be exceeded.

> **Trap:** An API key is not proof of caller identity. It also does not create a hard spending cap or guaranteed request ceiling.
