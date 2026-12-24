---
title: "Chat interfaces and API contracts"
level: professional
order: 60
facts:
  - id: ai-kit-routes
    text: "In the Amplify AI kit, a conversation route is a multi-turn API with streamed responses and messages stored in DynamoDB, and a generation route is a request and response API that returns data in a defined shape."
    source: https://aws.amazon.com/blogs/mobile/build-fullstack-ai-apps-in-minutes-with-the-new-amplify-ai-kit/
  - id: ai-kit-stack
    text: "The Amplify AI kit uses AppSync for client and tool requests, a Lambda function that calls the Bedrock streaming Converse API, and DynamoDB for history."
    source: https://aws.amazon.com/blogs/mobile/build-fullstack-ai-apps-in-minutes-with-the-new-amplify-ai-kit/
  - id: ai-kit-auth
    text: "With the Amplify AI kit, the model can only access the data that the end user can access under the data schema authorization rules."
    source: https://aws.amazon.com/blogs/mobile/build-fullstack-ai-apps-in-minutes-with-the-new-amplify-ai-kit/
  - id: ai-kit-ui
    text: "The Amplify AI kit has an AIConversation React component that can render your own components as the assistant response."
    source: https://aws.amazon.com/blogs/mobile/build-fullstack-ai-apps-in-minutes-with-the-new-amplify-ai-kit/
  - id: openapi-import
    text: "API Gateway can import a REST API from an OpenAPI 2.0 or 3.0 definition file, with documented exceptions."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-import-api.html#api-gateway-import-api
  - id: sdk
    text: "API Gateway can generate client SDKs for a deployed REST API in several languages."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-generate-sdk.html#how-to-generate-sdk
  - id: gateway-operationid
    text: "For an AgentCore Gateway OpenAPI target, each operation exposed as a tool needs an operationId, which becomes the tool name."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-schema-openapi.html#gateway-schema-openapi
  - id: op-description
    text: "In an agent action group schema, the operation description tells the agent when to call the operation and what it does."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-api-schema.html#agents-api-schema
  - id: stop-reason
    text: "A Converse response has a stopReason, with values such as end_turn, max_tokens and guardrail_intervened, and a usage object with token counts."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html#API_runtime_Converse
  - id: qbusiness-closed
    text: "Amazon Q Business is no longer open to new customers, and AWS points to AWS Quick for similar capabilities."
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/what-is.html#what-is
  - id: quick
    text: "AWS Quick is a managed service with natural language chat and agents over connected data sources and applications."
    source: https://docs.aws.amazon.com/quick/latest/userguide/what-is.html#what-is
  - id: private-api
    text: "A private REST API in API Gateway can be called only from within a VPC, through an interface VPC endpoint."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-apis.html
  - id: waf-public
    text: "AWS WAF can protect an API Gateway REST API directly from common web exploits such as SQL injection."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-aws-waf.html
  - id: waf-cloudfront
    text: "AWS WAF inspects requests for a CloudFront distribution when a web ACL is associated with it."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/cloudfront-features.html
  - id: amplify-ui
    text: "Amplify UI is a library of React components that are themeable, responsive and accessible, such as fieldsets with a legend and labels for inputs."
    source: https://aws.amazon.com/blogs/mobile/aws-amplify-ui-10-new-and-updated-components/
  - id: ai-kit-kb
    text: "An AWS example adds a knowledge base to an Amplify AI kit conversation as a tool: a custom query calls the knowledge base, and the model can request it."
    source: https://aws.amazon.com/blogs/mobile/building-a-personalized-travel-planner-with-amazon-bedrocks-knowledge-bases-and-rag/
cards:
  - id: genai-application-integration-047
    q: "A web team needs a chat with saved history and streamed answers for signed-in users, with little backend code. Which Amplify AI kit route fits?"
    a: "A conversation route. It stores messages and streams responses."
    facts:
      - ai-kit-routes
  - id: genai-application-integration-048
    q: "A web form must turn free text into a typed object once, with no chat history. Which Amplify AI kit route fits?"
    a: "A generation route, a request and response API that returns data in your defined shape."
    facts:
      - ai-kit-routes
  - id: genai-application-integration-049
    q: "An Amplify AI kit assistant reads app data through tools. What stops it from returning another user's records?"
    a: "The data schema authorization rules: the model can access only what the signed-in user can.\nSet owner rules on the models."
    facts:
      - ai-kit-auth
  - id: genai-application-integration-050
    q: "An Amplify AI kit chat should show a weather card instead of plain text for some answers. How?"
    a: "Give the `AIConversation` component your own response components."
    facts:
      - ai-kit-ui
  - id: genai-application-integration-051
    q: "A team wants one API definition for a generation REST API to create the API and client code. What should it write first?"
    a: "An OpenAPI definition. API Gateway imports it and can generate client SDKs."
    facts:
      - openapi-import
      - sdk
  - id: genai-application-integration-052
    q: "A REST API described in OpenAPI is added to AgentCore Gateway, and its operations must become usable tools. What must each operation have, and what helps the model choose it?"
    a: "An `operationId`, which becomes the tool name, and a clear description of when to use it."
    facts:
      - gateway-operationid
      - op-description
  - id: genai-application-integration-053
    q: "A chat client gets an HTTP success from a generation API built on Converse, but the text is cut short or blocked. What should the API contract expose?"
    a: "The stop reason, for example `max_tokens` or `guardrail_intervened`, mapped to documented outcomes.\nAlso return usage and a request ID."
    trap: true
    facts:
      - stop-reason
  - id: genai-application-integration-054
    q: "A company starting today wants a ready assistant for employees over company data, with no own interface to build. Should it start on Amazon Q Business?"
    a: "No. Q Business is closed to new customers. Look at AWS Quick."
    trap: true
    facts:
      - qbusiness-closed
      - quick
  - id: genai-application-integration-072
    q: "An internal assistant and a public chatbot both use Amazon API Gateway in front of a model. Do both need CloudFront and AWS WAF?"
    a: "No. The **internal** one can be a private API with authentication, reached through a VPC endpoint.\nPut **AWS WAF**, usually with CloudFront, in front of the **public** one."
    trap: true
    facts: [private-api, waf-public, waf-cloudfront]
  - id: genai-application-integration-075
    q: "A streamed chat built with an Amplify AI kit conversation route must answer from company documents. Does the team have to replace the route with its own retrieval API?"
    a: "No. Give the route a **tool that queries an Amazon Bedrock knowledge base**.\nStreaming and stored history stay as they are."
    trap: true
    facts: [ai-kit-kb, ai-kit-routes]
  - id: genai-application-integration-076
    q: "A React team needs form and chat screens that work with assistive technology and match its brand, with little custom code. What does AWS offer?"
    a: "**Amplify UI**, a library of accessible, themeable React components.\nStill test the finished screens, because custom parts are your own."
    facts: [amplify-ui]
---

A chat interface needs history, streaming and access control, and every client needs a clear contract. Use a ready application for internal users, a toolkit for your own web app, or your own API.

### How it works

1. Choose the interface: a ready assistant, the Amplify AI kit, or your own API and front end.
2. For your own API, write the OpenAPI contract first and import it into API Gateway.
3. Put into the contract the input limit, format, streaming events, errors (including a blocked answer), request ID and token usage.
4. Version the contract apart from the model and the prompt, so those can change behind it.

| Need | Choose |
| --- | --- |
| Internal users, no own interface | AWS Quick |
| Web app chat with little backend | Amplify AI kit conversation route |
| Typed result once | Amplify AI kit generation route |
| Full control of contract | API Gateway with OpenAPI |
| Internal chat API | Private API with authentication |
| Public chat API | CloudFront and AWS WAF in front |

### Exam cues

- If the question says chat history and streaming for a React app, think Amplify AI kit, because AppSync, Lambda and history come with it.
- If the question says one contract for validation, clients and agent tools, think OpenAPI.
- If the question says the model picks the wrong tool, think operation names and descriptions.
- If the question says employees need an assistant over company data, think AWS Quick for new customers.
- If the question says only the company network may reach the chat API, think private API, because it answers only through a VPC endpoint.

### Remember

- Conversation route: stored history and streaming. Generation route: one typed response.
- Each gateway OpenAPI operation needs `operationId`.
- Amazon Q Business: closed to new customers.

> **Trap:** A successful call can still hold a blocked or cut answer. Read the stop reason.
