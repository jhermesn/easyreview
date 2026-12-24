---
title: AppSync Events and the choice of real-time service
level: professional
order: 20
facts:
  - id: namespaces
    text: "Event API channels are grouped in namespaces; a channel belongs to the namespace named by the first segment of its path, and the namespace sets authorization and handlers for its channels."
    source: https://docs.aws.amazon.com/appsync/latest/eventapi/channel-namespaces.html
  - id: publish-batch
    text: "An HTTP publish request is a POST to the `/event` endpoint with a batch of up to 5 events; publishing is the only action on the HTTP endpoint."
    source: https://docs.aws.amazon.com/appsync/latest/eventapi/publish-http.html
  - id: managed
    text: "AppSync Events manages WebSocket connections and broadcasts events to subscribers; publishers use HTTP or WebSocket and subscribers use WebSocket, can use wildcards such as `namespace/channel/*`, and services such as EventBridge and Lambda can publish."
    source: https://docs.aws.amazon.com/appsync/latest/eventapi/event-api-welcome.html
  - id: handlers
    text: "`onPublish` handlers can transform, filter or reject events before broadcast, and `onSubscribe` handlers can customize or reject a subscription."
    source: https://docs.aws.amazon.com/appsync/latest/eventapi/event-api-welcome.html
  - id: handler-runtime
    text: "Event handlers are written in JavaScript on the AppSync_JS runtime and can use data sources."
    source: https://docs.aws.amazon.com/appsync/latest/eventapi/event-api-concepts.html
  - id: auth
    text: "Event APIs support API key, IAM, Amazon Cognito, OIDC and Lambda authorization. The API sets the mode for connecting and the default modes for publishing and subscribing, and a namespace can override the publish and subscribe modes."
    source: https://docs.aws.amazon.com/appsync/latest/eventapi/configure-event-api-auth.html
  - id: history
    text: "To keep message history, an `onPublish` handler with a DynamoDB data source can store messages before they are broadcast, so clients can retrieve them later."
    source: https://docs.aws.amazon.com/appsync/latest/eventapi/dynamodb-table-integration-tutorial.html
  - id: graphql-sub
    text: "AppSync GraphQL subscriptions are triggered by mutations in a schema."
    source: https://docs.aws.amazon.com/appsync/latest/devguide/aws-appsync-real-time-data.html
  - id: websocket-routes
    text: "An API Gateway WebSocket API picks which backend to call from what each incoming message contains."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-overview.html
  - id: mqtt
    text: "AWS IoT Core supports MQTT QoS levels 0 and 1 and retained messages."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html
  - id: shadows
    text: "An AWS IoT Device Shadow keeps device state available to apps whether or not the device is connected."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html
  - id: sns
    text: "Amazon SNS delivers messages from publishers to the subscribers of a topic."
    source: https://docs.aws.amazon.com/sns/latest/dg/welcome.html
  - id: request-time
    text: An AppSync request can run for at most 30 seconds, and this quota cannot be raised.
    source: https://docs.aws.amazon.com/general/latest/gr/appsync.html
  - id: bedrock-source
    text: AppSync resolvers can call Amazon Bedrock models directly with InvokeModel or Converse, only for synchronous calls that finish within 10 seconds and without streaming.
    source: https://docs.aws.amazon.com/appsync/latest/devguide/resolver-reference-bedrock-js.html
cards:
  - id: appsync-013
    q: "An AWS AppSync Event API has channels such as `/games/room1` and `/games/room2`. What decides their authorization and handlers, and how does a client follow all of them?"
    a: "**The `games` namespace**, named by the first path segment.\nSubscribe with a wildcard such as `games/*`."
    facts: [namespaces, managed]
  - id: appsync-014
    q: "A backend job must publish updates to an AWS AppSync Event API without holding a WebSocket open. How does it publish?"
    a: "**POST to the HTTP `/event` endpoint.**\nSend batches of up to 5 events per request."
    facts: [publish-batch]
  - id: appsync-015
    q: "Some messages published to an AWS AppSync Event API must be dropped before subscribers see them. What do you add?"
    a: "**An `onPublish` handler** on the channel namespace.\nIt can filter, transform or reject events in AppSync_JS."
    facts: [handlers, handler-runtime]
  - id: appsync-016
    q: "A client reconnects to an AWS AppSync Event API and needs the messages it missed. What must the design include?"
    a: "**Its own message store.**\nFor example, persist in DynamoDB from `onPublish` and have the client read the history after reconnecting."
    trap: true
    facts: [history]
  - id: appsync-017
    q: "Backend business events on Amazon EventBridge must reach browsers with no connection management. What fits?"
    a: "**Publish them to an AppSync Event API.**\nAppSync manages the WebSocket connections and broadcast."
    facts: [managed]
  - id: appsync-018
    q: "Clients share a typed schema and need updates after data changes made through the API. AppSync Events or AppSync GraphQL subscriptions?"
    a: "**GraphQL subscriptions.**\nThey are triggered by mutations in the schema."
    facts: [graphql-sub]
  - id: appsync-019
    q: "Battery devices need MQTT with QoS and a last known state readable while offline. AppSync Events or AWS IoT Core?"
    a: "**AWS IoT Core**, with Device Shadows.\nIt speaks MQTT, and a shadow keeps state while the device is disconnected."
    facts: [mqtt, shadows]
  - id: appsync-020
    q: "Each message from a client must run its own back-end action and get a reply on the same connection. AppSync Events or an API Gateway WebSocket API?"
    a: "**An API Gateway WebSocket API.**\nIt picks the backend from what each message contains."
    facts: [websocket-routes]
  - id: appsync-021
    q: "An AWS AppSync Lambda resolver calls a model that needs 50 seconds, and requests fail although the Lambda timeout is 2 minutes. Does a longer timeout help?"
    a: "No. An AppSync request stops at **30 seconds**, and the quota is fixed.\n- Return at once, let a background job call the model, and push the result through a subscription or AppSync Events."
    trap: true
    facts: [request-time]
  - id: appsync-022
    q: "A mobile app needs short model summaries from Amazon Bedrock through its AWS AppSync GraphQL API, without a Lambda function. When does the Bedrock data source fit?"
    a: "When the call is **synchronous and ends within 10 seconds**.\n- For streamed or longer answers, use a Lambda function and publish the parts."
    facts: [bedrock-source]
---
An AppSync Event API is publish-subscribe for real-time events over channels. You publish to a channel; AppSync delivers to whoever is subscribed. You don't run connection tables or fan-out code.

### How it works

1. Create the API and its channel namespaces, with authorization.
2. Subscribers connect over WebSocket and subscribe to a channel or wildcard.
3. Publishers send events over HTTP or WebSocket.
4. Optional handlers filter, enrich or store events, then AppSync broadcasts them.

| Need | Choose |
|---|---|
| Broadcast to channel subscribers | AppSync Events |
| Updates tied to a typed schema | AppSync GraphQL subscriptions |
| Custom logic per incoming message | API Gateway WebSocket API |
| Devices, MQTT, shadows | AWS IoT Core |
| Server-to-server fan-out from a topic | Amazon SNS |

Model output through AppSync follows the same split. A resolver returns a short answer in the request; a background job publishes a long or streamed one to subscribers.

### Exam cues

- If the question says live updates to many web clients with no connection management, think AppSync Events, because it manages the connections and the broadcast for you.
- If the question says mutations must push to clients, think GraphQL subscriptions, because a mutation in the schema triggers them.
- If the question says message history, think store events through a data source, because an `onPublish` handler can save each message before the broadcast.
- If the question says device state while offline, think IoT shadows, because a shadow keeps the state available when the device is not connected.

### Remember

- Namespace = first segment of the channel path.
- HTTP publish: up to 5 events per batch.
- Subscribe over WebSocket only.
- AppSync request: 30 seconds, fixed. Bedrock data source: 10 seconds, no streaming.

> **Trap:** Broadcasting is not storing. Plan persistence if a late or reconnecting client needs past events.
