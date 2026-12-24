---
title: "Access control details for stages and WebSocket APIs"
level: associate
order: 25
facts:
  - id: policy-needs-deploy
    text: "After you change the resource policy of a REST API, you must deploy the API again before the change takes effect."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-resource-policies-create-attach.html
  - id: stage-access
    text: "Mechanisms for authentication and authorization on a REST API include resource policies, IAM permissions, Lambda authorizers, JWT authorizers and Amazon Cognito user pools."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-to-api.html
  - id: ws-authorizer-types
    text: "The mechanisms that control who can invoke a WebSocket API are IAM authorization and Lambda REQUEST authorizers."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-control-access.html
  - id: ws-connect-only
    text: "In a WebSocket API, a Lambda authorizer can be used only on the $connect route."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-lambda-auth.html
  - id: ws-authorizer-context
    text: "A WebSocket API mapping template can read $context.authorizer.principalId and the other context values that the Lambda authorizer returned."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-mapping-template-reference.html
  - id: cognito-scopes
    text: "With OAuth scopes set on a REST API method that uses a Cognito authorizer, the call succeeds if any of those scopes matches a scope in the token; with no scopes set, API Gateway treats the token as an identity token."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-enable-cognito-user-pool.html
cards:
  - id: api-gateway-157
    q: "A resource policy on an Amazon API Gateway REST API was changed to block an IP range, but the range can still call the API. What is missing?"
    a: "A new deployment. A changed resource policy takes effect only after the API is deployed again."
    trap: true
    facts: [policy-needs-deploy]
  - id: api-gateway-158
    q: "Partners get their own Amazon API Gateway stage with a separate invoke URL. How should the API make sure that only those partners can call it?"
    a: "With an authorization mechanism, such as IAM permissions, an authorizer or a resource policy.\nA separate URL is not one of them: anyone who knows it can send requests."
    trap: true
    facts: [stage-access]
  - id: api-gateway-159
    q: "A client opens an Amazon API Gateway WebSocket API with a token that needs custom checks. Which authorizer fits, and where does it go?"
    a: "A Lambda REQUEST authorizer on the `$connect` route, the only route that accepts one."
    facts: [ws-authorizer-types, ws-connect-only]
  - id: api-gateway-144
    q: "A route of an Amazon API Gateway WebSocket API must send the caller's identity to its backend. How does it get the identity that the Lambda authorizer returned?"
    a: "From `$context.authorizer.principalId`, in a mapping template. Other context values are under `$context.authorizer` too."
    facts: [ws-authorizer-context]
  - id: api-gateway-145
    q: "An Amazon API Gateway REST API method with a Cognito authorizer must accept only tokens that carry a certain permission. What should be configured?"
    a: "Authorization scopes on the method. The call succeeds if any configured scope is in the token.\nWith no scopes set, API Gateway treats the token as an identity token."
    facts: [cognito-scopes]
---
API Gateway offers several ways to control who can call an API, and each has a detail that decides whether it works. This section covers when a policy change takes effect, what a stage does and does not protect, and which authorizers a WebSocket API accepts.

### How it works

1. Pick a mechanism that can check the caller you have: IAM for signed requests, a Cognito or JWT authorizer for standard tokens, a Lambda authorizer for custom checks, a resource policy for source networks.
2. For a REST API, deploy again after each change to a resource policy.
3. For a WebSocket API, authorize the caller on `$connect`. A mapping template can read the authorizer result from `$context.authorizer`.
4. For a Cognito authorizer on a REST API, set scopes on the method when the token must carry a permission.

### Exam cues

- If the question says a new resource policy has no effect, think a missing deployment, because the policy applies after the API is deployed again.
- If the question says each stage must accept different callers, think an authorizer, because a URL does not check who is calling.
- If the question says authorize the callers of a WebSocket API with Lambda, think the `$connect` route, because the authorizer works only there.
- If the question says a WebSocket API needs a token check, think a Lambda REQUEST authorizer, because WebSocket APIs have no built-in JWT authorizer.

### Remember

- Changed REST API resource policy: deploy again.
- WebSocket authorizers: IAM or Lambda REQUEST. The Lambda one goes on `$connect`.
- Cognito authorizer with no scopes: identity token.

> **Trap:** A stage gives each environment its own URL and settings. It does not authenticate anyone.
