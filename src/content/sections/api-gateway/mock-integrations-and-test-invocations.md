---
title: Mock integrations and test invocations
level: associate
order: 55
facts:
  - id: mock-what
    text: A mock integration lets API Gateway build the response itself, so a REST API method can answer without any backend behind it.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-mock-integration.html
  - id: mock-why
    text: Mock integrations let teams that depend on an API start working against it before the backend is finished, and can also serve a landing page for the API.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-mock-integration.html
  - id: mock-status
    text: "For a mock, the integration request mapping template returns a statusCode value such as {\"statusCode\": 200}, and API Gateway picks the integration response configured for that status."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-mock-integration.html
  - id: mock-default
    text: Without an integration request mapping template, a mock method returns the default integration response, the one whose HTTP status regex is left undefined.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-mock-integration.html
  - id: mock-logic
    text: A mapping template can read request input, such as a query string parameter, and choose between a success and an error status for the mock response.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-mock-integration.html
  - id: mock-limit
    text: Mock integrations are not meant for large response templates; AWS suggests a Lambda integration when a large response is needed.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-mock-integration.html
  - id: test-console
    text: The Test tab of a REST API method in the API Gateway console accepts query strings, headers and a request body, then shows the status, latency, response body and headers.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-test-method.html#how-to-test-method-console
  - id: test-real
    text: A console test calls the method for real, so a method that deletes resources really deletes them; only the CloudWatch Logs entries it shows are simulated.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-test-method.html#how-to-test-method-console
  - id: test-cli
    text: The test-invoke-method command in the AWS CLI, or an AWS SDK, can test a method outside the console.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-test-method.html#how-to-test-method-console
cards:
  - id: api-gateway-062
    q: A frontend team needs a working REST endpoint that returns fixed JSON while the backend team is still building the service. What API Gateway feature fits, with no compute to run?
    a: A mock integration. API Gateway generates the response from mapping templates, with no backend.
    facts: [mock-what, mock-why]
  - id: api-gateway-063
    q: In a mock integration, how does API Gateway decide which status code to return?
    a: "The integration request mapping template returns a statusCode, for example {\"statusCode\": 200}, and the matching integration response is used."
    facts: [mock-status]
  - id: api-gateway-064
    q: A mock method should return 200 when the scope query parameter is internal and 500 otherwise. Where does this logic go?
    a: In the integration request mapping template, which reads the parameter and sets the statusCode.
    facts: [mock-logic, mock-status]
  - id: api-gateway-065
    q: A mock integration has no integration request mapping template. What does the method return?
    a: The default integration response, the one with no HTTP status regex.
    facts: [mock-default]
  - id: api-gateway-066
    q: A stub endpoint must return a very large generated payload. Is a mock integration the right choice?
    a: No. Mock integrations aren't meant for large response templates; use a Lambda integration.
    trap: true
    facts: [mock-limit]
  - id: api-gateway-067
    q: A developer wants to try a REST API method with custom headers and a JSON body and see the status, latency and response. What can they use?
    a: The method's Test tab in the API Gateway console, or test-invoke-method from the AWS CLI or an SDK.
    facts: [test-console, test-cli]
  - id: api-gateway-068
    q: Is a test run from the API Gateway console safe for a DELETE method because it is only a simulation?
    a: No. The call is real and its side effects happen; only the displayed CloudWatch Logs entries are simulated.
    trap: true
    facts: [test-real]
---
API Gateway can stand in for a backend that doesn't exist yet, and it can send a test request to a method without a client. Mental model: the mapping templates are the backend.

### How it works

1. Set the method's integration type to Mock; no Lambda function or HTTP endpoint is called.
2. The integration request mapping template returns a `statusCode`. It can branch on request input, such as a query parameter.
3. API Gateway picks the integration response configured for that status, and its mapping template writes the body. Without a request template, the default integration response (no HTTP status regex) is used.
4. To try any method, open its Test tab in the console, or run `aws apigateway test-invoke-method`, with query strings, headers and a body. The result shows status, latency, body, headers and simulated logs.

### Exam cues

- If the question says another team needs the API before the backend exists, think mock integration, because API Gateway answers from templates alone.
- If the question says check a method's response with sample input from the console, think the Test tab or `test-invoke-method`, because both call the method directly.
- If the question says the stub must return a huge generated payload, think Lambda integration, because mock integrations aren't meant for large templates.

### Remember

- The mock status comes from `{"statusCode": ...}` in the integration request template.
- No request template means the default integration response.

> **Trap:** Console tests are real calls with real side effects. Only the log lines shown are simulated.
