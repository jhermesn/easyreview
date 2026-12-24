---
title: "WebSocket APIs: routes, connections and fan-out"
level: professional
order: 100
facts:
  - id: predefined-routes
    text: "A WebSocket API has the predefined routes `$connect`, `$disconnect` and `$default`, plus custom routes; `$default` is used when the route selection expression cannot be evaluated or matches no route, and non-JSON messages go there."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/websocket-api-develop-routes.html
  - id: route-selection
    text: "The route selection expression is set on the API, for example `$request.body.action`, and picks the route whose key equals the evaluated value."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/websocket-api-develop-routes.html
  - id: disconnect-best-effort
    text: "`$disconnect` runs after the connection is closed and is best effort: API Gateway cannot guarantee its delivery."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-route-keys-connect-disconnect.html
  - id: connect-auth
    text: "A WebSocket API authorizes only at `$connect`, when the connection is made; if it fails, the client gets 401 or 403 and no connection."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-route-keys-connect-disconnect.html
  - id: auth-types
    text: "WebSocket API access control offers IAM authorization and Lambda REQUEST authorizers."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-control-access.html
  - id: callback
    text: "A backend sends a message to a client with `POST /@connections/{connectionId}` on the API stage, signed with IAM SigV4 authorization."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-how-to-call-websocket-api-connections.html
  - id: manage-connections
    text: "The IAM action `execute-api:ManageConnections` controls access to the `@connections` API."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-control-access-iam.html
  - id: gone
    text: "API Gateway returns 410 Gone when a connection is no longer available, and the stored connection ID should be deleted; AWS shows a function that reads the IDs from DynamoDB and posts to each."
    source: https://aws.amazon.com/blogs/compute/announcing-websocket-apis-in-amazon-api-gateway/
  - id: limits-time
    text: "A WebSocket connection lasts at most 2 hours and has a 10-minute idle timeout; neither can be increased."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-execution-service-websocket-limits-table.html
  - id: limits-size
    text: "A WebSocket API message is at most 128 KB, split into frames of at most 32 KB; a larger message or frame closes the connection with code 1009."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-execution-service-websocket-limits-table.html
  - id: ttl
    text: "DynamoDB Time to Live deletes items after a per-item expiration timestamp, typically within a few days of that time."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html
  - id: appsync-events
    text: "AppSync Events broadcasts published events to subscribers over WebSockets and manages the connections and fan-out for you."
    source: https://docs.aws.amazon.com/appsync/latest/eventapi/event-api-welcome.html
  - id: metering
    text: "API Gateway meters WebSocket messages in 32 KB steps, so a 33 KB message counts as two; control frames such as ping and pong are not charged."
    source: https://aws.amazon.com/api-gateway/pricing/
cards:
  - id: api-gateway-095
    q: "An API Gateway WebSocket API receives JSON messages with an `action` field. How does it send each action to a different backend?"
    a: "**Set the route selection expression to `$request.body.action`** and add a custom route per value.\nUnmatched messages go to `$default`."
    facts: [route-selection, predefined-routes]
  - id: api-gateway-096
    q: "A client sends plain text, not JSON, to an API Gateway WebSocket API. Which route handles it?"
    a: "**`$default`.** Non-JSON messages are directed there."
    facts: [predefined-routes]
  - id: api-gateway-097
    q: "An API Gateway WebSocket API removes connection IDs from DynamoDB only in `$disconnect`. Why can stale IDs remain?"
    a: "**`$disconnect` is best effort.**\nAlso delete an ID when a post returns 410, and let DynamoDB TTL expire old items."
    trap: true
    facts: [disconnect-best-effort, gone, ttl]
  - id: api-gateway-098
    q: "A Lambda function must push an update to a client connected to an API Gateway WebSocket API. What does it call, and with which permission?"
    a: "**`POST /@connections/{connectionId}`**, signed with IAM.\nIts role needs `execute-api:ManageConnections`."
    facts: [callback, manage-connections]
  - id: api-gateway-099
    q: "Can an API Gateway WebSocket API use a Cognito user pool authorizer on each message?"
    a: "**No.** Authorization happens only at `$connect`, with IAM or a Lambda authorizer.\nValidate a user pool token inside a Lambda authorizer."
    trap: true
    facts: [connect-auth, auth-types]
  - id: api-gateway-100
    q: "Clients of an API Gateway WebSocket API stay quiet for long periods and keep being disconnected. What should they do?"
    a: "**Send heartbeats and reconnect.**\nIdle connections close after 10 minutes, and every connection ends at 2 hours."
    facts: [limits-time]
  - id: api-gateway-101
    q: "A client must send a 500 KB document over an API Gateway WebSocket API. Is splitting it into 32 KB frames enough?"
    a: "**No.** One message is capped at 128 KB.\nSplit it into several messages in your protocol, or upload it elsewhere and send a reference."
    trap: true
    facts: [limits-size]
  - id: api-gateway-102
    q: "An event must reach every client connected to an API Gateway WebSocket API. How does a Lambda backend fan it out?"
    a: "**Read the stored connection IDs and post to each** through `@connections`.\nDelete the IDs that return 410. The API has to track who is connected."
    facts: [callback, gone]
  - id: api-gateway-103
    q: "A team only needs to broadcast events to many browser subscribers and does not want to store connection IDs. Amazon API Gateway WebSocket API or AWS AppSync Events?"
    a: "**AppSync Events.** It manages connections and broadcast.\nA WebSocket API leaves connection tracking and fan-out to your backend."
    facts: [appsync-events, gone]
  - id: api-gateway-141
    q: "An app on an API Gateway WebSocket API sends one message per generated token, and message charges are high. What lowers them without ending the live effect?"
    a: "**Group several small chunks into one message.**\nMessages are metered in 32 KB steps, so one tiny token costs as much as a larger chunk."
    facts: [metering]
---
A WebSocket API keeps a two-way connection open between a client and API Gateway. API Gateway holds the connection and calls your backend per message, so the backend stays stateless and only needs the connection ID to reply later.

### How it works

1. The client opens the connection. `$connect` authorizes it and stores the connection ID, often in DynamoDB.
2. Each message is routed by the route selection expression to a custom route or `$default`.
3. Any backend with permission posts to `@connections/{connectionId}` to push data.
4. On close, `$disconnect` runs if it can. A later 410 tells you to delete the ID.

For fan-out, store the room or topic next to each connection ID. A function triggered by an event source then looks up the members and posts to each one.

Choose a WebSocket API when your code must handle each message. When you only broadcast to subscribers, AppSync Events manages the connections and the fan-out for you.

### Exam cues

- If the question says route by a message field, think a route selection expression with custom routes, because the expression picks the route whose key equals the field value.
- If the question says the server must notify one client, think `@connections`, because the connection is held by API Gateway.
- If the question says stale connections pile up, think handle 410 and set a TTL, because `$disconnect` may not arrive.
- If the question says authenticate a WebSocket client, think `$connect` with IAM or a Lambda authorizer, because a WebSocket API authorizes only when the connection is made.

### Remember

- 2 hours per connection, 10 minutes idle.
- 128 KB per message, 32 KB per frame.
- Billing step: 32 KB per message. Ping and pong are free.
- Callback permission: `execute-api:ManageConnections`.

> **Trap:** An authorizer is not run on every message. If access must end during a session, your backend has to check and disconnect the client.
