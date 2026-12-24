---
title: "Resource and endpoint policies for private APIs"
level: professional
order: 130
facts:
  - id: private-needs-policy
    text: "A private API needs a resource policy, while a custom VPC endpoint policy is optional; the two can be used together."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-vpc-endpoint-policies.html
  - id: source-vpc-policy
    text: "A resource policy limits a private API to one network with an Allow for execute-api:Invoke and a Deny that applies when aws:SourceVpc, or aws:SourceVpce, is not the approved value."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-resource-policies-examples.html
  - id: endpoint-policy-arns
    text: "A VPC endpoint policy can allow execute-api:Invoke on chosen API ARNs, with wildcards for the stage, method and path, or narrow it to one stage and method."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-vpc-endpoint-policies.html
  - id: endpoint-anonymous
    text: "An API Gateway VPC endpoint policy evaluates a caller as an IAM identity only when the request has a valid SigV4 or SigV4a signature; a request with a bearer token is evaluated as anonymous."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-vpc-endpoint-policies.html
  - id: endpoint-resource-properties
    text: "When callers of a private API use bearer tokens, for example with a Lambda or Cognito authorizer, the endpoint policy can control the perimeter with properties of the resource."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-vpc-endpoint-policies.html
cards:
  - id: api-gateway-153
    q: "Only one VPC may call a private Amazon API Gateway REST API. What should its resource policy contain?"
    a: "An Allow for `execute-api:Invoke`, plus a Deny when `aws:SourceVpc` is not the approved VPC.\nThe Deny alone would leave no statement that grants access."
    facts: [source-vpc-policy]
  - id: api-gateway-154
    q: "An endpoint policy for Amazon API Gateway allows only principals of one organization, and callers with a valid bearer token are refused. Why?"
    a: "The endpoint policy sees them as anonymous, because only a SigV4 or SigV4a signature gives an IAM identity.\nSign the requests, or write the policy on properties of the resource."
    trap: true
    facts: [endpoint-anonymous, endpoint-resource-properties]
  - id: api-gateway-155
    q: "An interface VPC endpoint for Amazon API Gateway should reach two approved APIs only. Which control sets this for the whole endpoint?"
    a: "The VPC endpoint policy, with `execute-api:Invoke` allowed on the ARNs of the two APIs.\nA wildcard after the API ID covers every stage, method and path."
    facts: [endpoint-policy-arns]
  - id: api-gateway-156
    q: "A private Amazon API Gateway API has a custom VPC endpoint policy. Can its resource policy be left out?"
    a: "No. A private API needs a resource policy. The endpoint policy is the optional one."
    trap: true
    facts: [private-needs-policy]
---
A private REST API is reached through an interface VPC endpoint, so two policies can decide on each request: the resource policy of the API and the policy of the endpoint. The first says who may call this API. The second says which APIs may be called from the endpoint.

### How it works

1. The request enters through the interface VPC endpoint. The endpoint policy checks which APIs can be called from there.
2. The resource policy of the API checks the caller, for example with `aws:SourceVpc` or `aws:SourceVpce`.
3. Conditions on the principal work for signed requests only. A bearer token is checked later by the authorizer, so the policies see an anonymous caller.

### Exam cues

- If the question says only one VPC may call a private API, think `aws:SourceVpc` in the resource policy, because it names the source network.
- If the question says an endpoint may reach only approved APIs, think the endpoint policy with API ARNs, because it covers every call through that endpoint.
- If the question says organization conditions reject token callers, think a missing SigV4 signature, because those callers count as anonymous.

### Remember

- Private API: resource policy needed, custom endpoint policy optional.
- Endpoint policy identity: a valid SigV4 or SigV4a signature. Any other caller is anonymous.

> **Trap:** A valid JSON Web Token does not make a caller an IAM principal. Principal conditions in an endpoint policy do not match it.
