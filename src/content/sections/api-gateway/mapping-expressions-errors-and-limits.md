---
title: "Mapping expressions, function errors and payload limits"
level: associate
order: 45
facts:
  - id: input-functions
    text: "In an API Gateway mapping template, $input.params() returns a map of the request parameters, $input.params(x) looks for x in the path, query string and headers in that order, and $input.path(x) evaluates a JSONPath expression on the payload."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-mapping-template-reference.html
  - id: static-header
    text: "REST API parameter mapping can set an integration request header, query string or path parameter to a static value, written in single quotes."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-parameter-mapping-sources.html
  - id: function-error-502
    text: "When a Lambda function behind API Gateway returns an error or a response in the wrong format, API Gateway returns 502 with the message Internal server error."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html
  - id: custom-error
    text: "To return its own error to an API Gateway client, a Lambda function catches the error and returns a response in the required format, with a statusCode and a body."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html
  - id: stage-variable-integration-type
    text: "An API Gateway stage variable can select a different host or Lambda function for each stage, but it can't turn an HTTP proxy integration into a Lambda proxy integration in another stage."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/stage-variables.html
  - id: http-api-timeout
    text: "The maximum integration timeout of an HTTP API is 30 seconds, and it can't be increased."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html
  - id: binary-proxy
    text: "To return binary data through a REST API Lambda proxy integration, the function base64-encodes its response and the API lists the content type in binaryMediaTypes."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-payload-encodings.html
  - id: lambda-payload-limit
    text: "A synchronous Lambda invocation accepts a request payload of up to 6 MB and returns a buffered response of up to 6 MB."
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
  - id: request-authorizer-input
    text: "The input that a REST API sends to a REQUEST Lambda authorizer holds headers, query strings, path parameters, stage variables and request context; the documented event has no field for the request body."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-lambda-authorizer-input.html
cards:
  - id: api-gateway-146
    q: "An AWS Lambda function behind an Amazon API Gateway proxy integration throws an error for an unknown ID, and clients get 502. How can they get 404 with a message?"
    a: "Catch the error in the function and return a response with `statusCode` 404 and a string `body`.\nAn unhandled error becomes a generic 502."
    trap: true
    facts: [custom-error, function-error-502]
  - id: api-gateway-147
    q: "An Amazon API Gateway mapping template must read one query string parameter and one field of the JSON body. Which expressions does it use?"
    a: "`$input.params('name')` for the parameter and `$input.path('$.field')` for the body.\n`$input.params(x)` also searches the path and the headers."
    facts: [input-functions]
  - id: api-gateway-148
    q: "An HTTP backend of an Amazon API Gateway REST API needs a fixed header that clients don't send. How can it be added without code?"
    a: "Map the integration request header to a static value in single quotes."
    facts: [static-header]
  - id: api-gateway-149
    q: "Can a stage variable make one Amazon API Gateway method call an HTTP backend in one stage and a Lambda function in another?"
    a: "No. A stage variable can change the host or the function name, not the integration type."
    trap: true
    facts: [stage-variable-integration-type]
  - id: api-gateway-150
    q: "A backend takes 45 seconds to answer an Amazon API Gateway HTTP API. Can the integration timeout be raised to fit?"
    a: "No. The maximum is 30 seconds and it can't be increased.\nAccept the work, reply at once and process it asynchronously."
    facts: [http-api-timeout]
  - id: api-gateway-151
    q: "Clients upload large files through Amazon API Gateway to a synchronous AWS Lambda function. Which limit do they reach, and how is binary data returned?"
    a: "The 6 MB limit on the Lambda request payload.\nBinary responses must be base64-encoded by the function, with the type listed in `binaryMediaTypes`."
    trap: true
    facts: [binary-proxy, lambda-payload-limit]
  - id: api-gateway-152
    q: "Can an Amazon API Gateway REQUEST authorizer reject a request because a field is missing in the JSON body?"
    a: "Not from its input: the event holds headers, parameters, stage variables and context, not the body.\nValidate the body with a request validator and a model."
    trap: true
    facts: [request-authorizer-input]
---
Small integration details decide whether a request reaches the backend in the right form and whether the client gets a useful answer. This section covers how a template reads the request, how a function returns its own error status, and the limits on time and size.

### How it works

1. In a mapping template, read parameters with `$input.params()` and body fields with `$input.path()`. Set fixed values through parameter mapping.
2. In a proxy integration, let the function build the whole response. Catch expected errors and return their `statusCode` and `body`.
3. Use stage variables to point each stage at its own host or function of the same integration type.
4. Check the limits early: 30 seconds for an HTTP API integration, and 6 MB for a synchronous Lambda request or buffered response.

### Exam cues

- If the question says clients see 502 for an expected business error, think catching it in the function, because an unhandled error is returned as a generic 502.
- If the question says a different integration type per stage, think separate APIs or integrations, because stage variables change values and not the type.
- If the question says the authorizer must inspect the body, think a request validator, because the authorizer event has no body field.

### Remember

- HTTP API integration timeout: 30 seconds, fixed.
- Lambda synchronous payload: 6 MB each way for buffered responses.
- `$input.params(x)` search order: path, query string, header.

> **Trap:** A function error does not pass through to the client. API Gateway replaces it with 502 unless the function catches it and formats a response.
