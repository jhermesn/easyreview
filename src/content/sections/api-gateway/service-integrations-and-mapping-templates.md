---
title: Direct service integrations and mapping templates
level: associate
order: 90
facts:
  - id: aws-integration
    text: "For an AWS service action other than Lambda invocation, a REST API has only the non-proxy AWS integration, where you configure the integration request, the integration response and the data mappings."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-integration-types.html
  - id: execution-role
    text: "To let a REST API call an AWS service action, you give API Gateway an IAM role whose policies allow that action."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/getting-started-aws-proxy.html
  - id: vtl
    text: "A REST API mapping template is a Velocity Template Language (VTL) script that transforms the payload of the integration request or integration response, chosen by the Content-Type, for example to filter fields out of a response."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html
  - id: vtl-variables
    text: "Mapping template scripts can use `$context`, `$input` and `$util` variables."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-mapping-template-reference.html
  - id: soap
    text: "AWS describes VTL mapping templates converting REST JSON requests to SOAP XML and back for services with stable, simple XML structures, with a Lambda function for more complex transformations."
    source: https://aws.amazon.com/blogs/compute/modernizing-soap-applications-using-amazon-api-gateway-and-aws-lambda/
  - id: passthrough
    text: "For a request content type with no mapping template, `WHEN_NO_MATCH` passes the body through, `WHEN_NO_TEMPLATES` passes it only if no template is defined at all and otherwise returns 415, and `NEVER` returns 415."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/integration-passthrough-behaviors.html
  - id: validation-scope
    text: "REST API request validation checks that required URI, query string and header parameters are present and not blank, not their type or format, and checks the body against a JSON schema model for the content type; with no matching content type, the body is not validated."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html
  - id: selection-pattern
    text: "An integration response selection pattern is a regular expression matched against the backend HTTP status code for HTTP and AWS integrations, and against the function error for Lambda; the response without a pattern is the default."
    source: https://docs.aws.amazon.com/apigateway/latest/api/API_IntegrationResponse.html
  - id: http-first-class
    text: "HTTP APIs have first-class integrations that call actions such as SQS `SendMessage`, EventBridge `PutEvents`, Kinesis `PutRecord` or Step Functions `StartExecution`, using an IAM role and mapped request parameters."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html
  - id: http-no-body-transform
    text: "REST APIs support request body transformation; HTTP APIs support request parameter transformation but not body transformation."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html
  - id: storage-first
    text: "In a storage-first pattern, API Gateway writes the request directly to a service such as SQS before any business logic runs, so the data survives processing errors and queue retries or dead-letter queues can handle them."
    source: https://aws.amazon.com/blogs/compute/building-storage-first-applications-with-http-apis-service-integrations/
  - id: dynamodb-proxy
    text: "API Gateway can act as an AWS service proxy to DynamoDB, using a mapping template to build calls such as `PutItem` with no Lambda function."
    source: https://aws.amazon.com/blogs/compute/using-amazon-api-gateway-as-a-proxy-for-dynamodb/
  - id: async-queries
    text: "The Redshift Data API runs SQL asynchronously: you submit a statement and fetch its results later."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html
  - id: kinesis-proxy
    text: "A REST API can act as a Kinesis proxy through an AWS integration: clients call the API to write records to a data stream or read them, with no Lambda function in between."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/integrating-api-with-aws-services-kinesis.html
cards:
  - id: api-gateway-084
    q: "An API Gateway REST API only has to put each request body on an Amazon SQS queue. Do you need a Lambda function in between?"
    a: "**No.** Use an AWS service integration for `SendMessage`.\nGive API Gateway an IAM role that allows the action, and map the request in the integration request."
    facts: [aws-integration, execution-role]
  - id: api-gateway-085
    q: "Can you set up a proxy-style integration from an API Gateway REST API to Amazon DynamoDB, so that no mappings are needed?"
    a: "**No.** Other AWS service actions only have the non-proxy `AWS` type.\nYou configure the integration request and response yourself."
    trap: true
    facts: [aws-integration]
  - id: api-gateway-086
    q: "An API Gateway REST API has one `application/json` request template and must reject other content types instead of forwarding them raw. Which passthrough behavior fits?"
    a: "**`WHEN_NO_TEMPLATES`** (or `NEVER`).\nWith a template defined, an unmapped content type gets 415. `WHEN_NO_MATCH` would pass it through."
    facts: [passthrough]
  - id: api-gateway-088
    q: "An API Gateway REST API request validator requires a `limit` query parameter. Does it reject `limit=abc` where a number is expected?"
    a: "**No.** It only checks that the parameter is present and not blank.\nType and format checks of parameters stay in the backend."
    trap: true
    facts: [validation-scope]
  - id: api-gateway-089
    q: "An API Gateway REST API calls an HTTP backend through a non-proxy integration. How do you return a different status to clients when the backend answers 404 or another 4xx?"
    a: "**Add an integration response with a selection pattern** that matches those status codes, mapped to the method status you want.\nThe response with no pattern stays the default."
    facts: [selection-pattern]
  - id: api-gateway-090
    q: "A client posts JSON and a legacy backend only accepts SOAP XML with a simple, stable structure. What can an API Gateway REST API do without compute?"
    a: "**Transform it with VTL mapping templates** in a non-proxy integration.\nFor complex or changing transformations, use a Lambda function."
    facts: [soap, vtl]
  - id: api-gateway-091
    q: "A team wants to rewrite request bodies in an API Gateway HTTP API before they reach the backend. Can it use a mapping template?"
    a: "**No.** HTTP APIs transform parameters, not bodies.\nUse a REST API, or do the change in the backend."
    trap: true
    facts: [http-no-body-transform]
  - id: api-gateway-092
    q: "A slow, rate-limited backend receives webhook calls through Amazon API Gateway and callers only need an acknowledgement. Which design protects it without losing requests?"
    a: "**Integrate API Gateway directly with Amazon SQS** and let workers consume the queue.\nThe request is stored before processing, and retries and dead-letter queues handle failures."
    facts: [storage-first]
  - id: api-gateway-093
    q: "A public API Gateway REST API only writes single items to an Amazon DynamoDB table. How do you avoid a Lambda function that just forwards the call?"
    a: "**Use an AWS service integration with DynamoDB.**\nA mapping template builds the `PutItem` request and fixes the table name."
    facts: [dynamodb-proxy, execution-role]
  - id: api-gateway-094
    q: "Behind Amazon API Gateway, a query on Amazon Redshift runs longer than the integration timeout. What shape should the API have?"
    a: "**Asynchronous:** submit through the Redshift Data API, return an identifier, and fetch the result in a later request.\nThe Data API doesn't hold the call open for the result."
    facts: [async-queries]
---
A REST or HTTP API can call an AWS service action itself. A function that only forwards a request is code you don't need: API Gateway assumes a role, builds the service call and returns the answer.

### How it works

1. Create an IAM role that lets API Gateway call the action.
2. The method request is checked. A request validator can stop a missing parameter or a bad body here.
3. The integration request builds the service call: a VTL mapping template in a REST API, parameter mappings in an HTTP API.
4. The service answers. In a REST API, an integration response selects the status by its selection pattern and can reshape or hide fields with a response template.

| Need | Choose |
|---|---|
| Reshape bodies, XML or SOAP, hide backend fields | REST API with mapping templates |
| Send a message or start a workflow with simple parameter mapping | HTTP API first-class integration |
| Logic that templates can't express cleanly | Lambda function |
| Pass everything to your own function or HTTP server | Proxy integration, which skips templates |

Ingestion follows the same idea: a REST API can write records straight to a Kinesis data stream.

So does data access. A key lookup or single-item write can go straight from API Gateway to DynamoDB. A long query on a warehouse needs an asynchronous flow: submit it, return an identifier, and let the client fetch the result later.

### Exam cues

- If the question says ingest requests into SQS, Kinesis or Step Functions with the least code, think a direct service integration, because no function is needed to forward them.
- If the question says acknowledge quickly and protect a slow backend, think API Gateway to SQS, because the data is stored before it is processed.
- If the question says transform payloads at the gateway, think REST API, because HTTP APIs don't transform bodies.
- If the question says 415 Unsupported Media Type, think passthrough behavior, because the content type had no template.
- If the question says queries on Redshift that take long, think Lambda with the Data API and a later result fetch, because the API runs SQL asynchronously.

### Remember

- Other AWS service actions: non-proxy `AWS` integration only, in a REST API.
- `WHEN_NO_MATCH` passes unmapped types; `NEVER` returns 415.
- Parameter validation checks presence only.
- No VTL templates in HTTP APIs.

> **Trap:** A proxy integration does not run mapping templates. If the answer transforms the payload, the integration must be non-proxy.
