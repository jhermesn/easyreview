---
title: "REST API request and response details"
level: associate
order: 70
facts:
  - id: request-authorizer
    text: "A REST API REQUEST Lambda authorizer can combine headers, query parameters, stage variables and request context as identity sources."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html#api-gateway-lambda-authorizer-choose
  - id: token-authorizer
    text: "A REST API TOKEN Lambda authorizer receives a bearer token as its identity source."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html#api-gateway-lambda-authorizer-choose
  - id: cognito-token
    text: "A REST API Cognito user pool authorizer checks the caller's identity or access token from the configured request header."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-enable-cognito-user-pool.html
  - id: model-schema
    text: "A REST API model describes a payload structure using JSON Schema draft 4."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings-models.html
  - id: cors-browser
    text: "CORS is a browser security feature that restricts cross-origin requests made by scripts."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html
  - id: cors-rest-nonproxy
    text: "For a REST API non-proxy integration, configure method and integration responses to return the Access-Control-Allow-Origin header."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-cors.html
  - id: gateway-timeout-status
    text: "The default INTEGRATION_TIMEOUT gateway response status is 504."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html
  - id: gateway-throttle-status
    text: "The default THROTTLED and QUOTA_EXCEEDED gateway response statuses are 429."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html
  - id: request-parameters
    text: "A REST API request validator checks that required query parameters are present and nonblank before the integration."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html#api-gateway-request-validation-basic-definitions
  - id: query-mapping
    text: "A REST API Lambda non-proxy integration can map a query parameter into the integration request body."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/getting-started-lambda-non-proxy-integration.html
  - id: proxy-body
    text: "A Lambda proxy integration response carries its payload as a string in the body field of the response object."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html#api-gateway-simple-proxy-for-lambda-output-format
cards:
  - id: api-gateway-070
    q: "Which API Gateway REST API Lambda authorizer can combine request headers and query parameters for a custom access decision?"
    a: "A REQUEST authorizer. A TOKEN authorizer uses a bearer token as its identity source."
    facts: [request-authorizer, token-authorizer]
  - id: api-gateway-072
    q: "How does an API Gateway REST API Cognito user pool authorizer receive a user token?"
    a: "Configure the user pool and the request header that carries the identity or access token."
    facts: [cognito-token]
  - id: api-gateway-073
    q: "What does an API Gateway REST API model describe?"
    a: "The payload structure using JSON Schema draft 4. Caller access is controlled separately."
    facts: [model-schema]
  - id: api-gateway-074
    q: "A browser application cannot read a response from an API Gateway REST API non-proxy integration on another origin. Where should the team configure the origin response header?"
    a: "Configure Access-Control-Allow-Origin in the method and integration responses."
    facts: [cors-browser, cors-rest-nonproxy]
  - id: api-gateway-075
    q: "Which default API Gateway gateway response statuses distinguish an integration timeout from throttling or a quota being exceeded?"
    a: "INTEGRATION_TIMEOUT defaults to 504. THROTTLED and QUOTA_EXCEEDED default to 429."
    facts: [gateway-timeout-status, gateway-throttle-status]
  - id: api-gateway-076
    q: "How can an API Gateway REST API reject a missing query parameter before a Lambda non-proxy integration and pass it to the function when present?"
    a: "Mark the parameter required, enable request parameter validation, and map it into the integration request body."
    facts: [request-parameters, query-mapping]
  - id: api-gateway-077
    q: "Can an API Gateway Lambda proxy response return XML in its body?"
    a: "Yes. Put the XML in the string body of the required response object."
    facts: [proxy-body]
---
API Gateway REST APIs can check request parameters, describe payloads and shape integration traffic. Authorizers evaluate caller identity, while response settings determine what the client receives.

### How it works

1. Choose an authorizer for the request. A REQUEST Lambda authorizer can use headers, query parameters, stage variables and request context. A TOKEN authorizer receives a bearer token, while a Cognito user pool authorizer checks an identity or access token from its configured header.
2. A REST API model describes the payload structure with JSON Schema draft 4. A request validator can check that required query parameters are present and nonblank before the integration.
3. For a Lambda non-proxy integration, map a query parameter into the integration request body when the function needs it there.
4. For a browser request across origins, configure CORS. On a REST API non-proxy integration, set `Access-Control-Allow-Origin` in both method and integration responses.
5. Return the integration payload in the expected shape. A Lambda proxy response carries its payload as a string in the `body` field.

### Exam cues

- If the question says a custom REST API access decision needs several request values, think a REQUEST Lambda authorizer, because it can combine headers, query parameters, stage variables and request context.
- If the question says a REST API authorizer receives a bearer token, think a TOKEN Lambda authorizer, because that is its identity source.
- If the question says a REST API must check a payload's structure, think a model, because it describes the payload with JSON Schema draft 4.
- If the question says a browser cannot read a cross-origin response from a REST API non-proxy integration, configure `Access-Control-Allow-Origin` in the method and integration responses, because the browser enforces CORS.
- If the question says a Lambda non-proxy integration needs a query parameter in its request body, map that parameter into the body.
- If the question says an integration timed out, think the default `INTEGRATION_TIMEOUT` response status, 504.
- If the question says a request was throttled or exceeded its quota, think the default `THROTTLED` or `QUOTA_EXCEEDED` response status, 429.
- If the question says a Lambda proxy integration must return XML, put the XML in the string `body` field of the response object.

### Remember

- A REST API model uses JSON Schema draft 4.
- `INTEGRATION_TIMEOUT` defaults to 504; `THROTTLED` and `QUOTA_EXCEEDED` default to 429.
- A Lambda proxy response carries its payload as a string in `body`.

> **Trap:** A REST API model describes payload structure; it does not make the caller access decision. Use an authorizer for that.
