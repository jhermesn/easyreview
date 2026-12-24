---
title: Approvals, hooks and token flows
level: associate
order: 105
facts:
  - id: inline-pause
    text: When the model calls an inline function, the AgentCore harness pauses and returns the call to the client code, which sends a result back; AWS names this as the pattern for human approval.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-tools.html
  - id: hook-lambda
    text: An AgentCore harness lifecycle hook calls a Lambda function synchronously, and its answer, allow or deny, can stop the action; no other hook target can change the agent loop.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-lifecycle-hooks.html
  - id: hook-notify
    text: Lifecycle hooks can also send events to Amazon SNS or EventBridge, but these are notifications only and return no decision.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-lifecycle-hooks.html
  - id: user-federation
    text: In AgentCore Identity, the USER_FEDERATION flow uses the OAuth authorization code flow, in which the user gives consent at an authorization URL.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-authentication.html
  - id: m2m-flow
    text: In AgentCore Identity, the M2M flow gets an access token for machine-to-machine calls, with no user consent.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-authentication.html
  - id: token-reuse
    text: AgentCore Identity stores OAuth access and refresh tokens in its token vault and uses the refresh token when the access token expires, so users are asked for consent less often.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-authentication.html
  - id: force-auth
    text: A stored token can have been revoked by the provider; forceAuthentication set to true starts a new authorization flow to get a valid one.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-authentication.html
cards:
  - id: bedrock-agentcore-112
    q: An Amazon Bedrock AgentCore harness agent must wait until a customer confirms a refund. Which mechanism fits?
    a: "An inline function.\nThe harness pauses and returns the call to the application, which asks the customer and sends the result."
    facts: [inline-pause]
  - id: bedrock-agentcore-113
    q: A team wants an Amazon SNS lifecycle hook to block risky tool calls of an AgentCore harness. Does this work?
    a: "No. SNS only receives a notification.\nUse a Lambda hook, which returns allow or deny."
    trap: true
    facts: [hook-notify, hook-lambda]
  - id: bedrock-agentcore-114
    q: An AgentCore agent must read files that belong to the signed-in user. Which AgentCore Identity flow does it use?
    a: "`USER_FEDERATION`.\nThe user gives consent through the authorization code flow."
    facts: [user-federation]
  - id: bedrock-agentcore-115
    q: An AgentCore agent runs a nightly job against an internal API and no user is present. Which AgentCore Identity flow fits?
    a: "`M2M`."
    facts: [m2m-flow]
  - id: bedrock-agentcore-116
    q: An AgentCore agent gets an invalid stored OAuth token because the user revoked access. How does it get a new one?
    a: "Call again with `forceAuthentication` set to true.\nThis starts a new authorization flow."
    facts: [force-auth]
  - id: bedrock-agentcore-117
    q: Must a user of an AgentCore agent approve access again each time an OAuth access token expires?
    a: Usually not. AgentCore Identity uses the stored refresh token, if the provider issued one.
    facts: [token-reuse]
---
An agent that acts for people needs two controls: a way to stop and ask, and a way to get tokens for other services. The AgentCore harness offers inline functions and lifecycle hooks for the first, and AgentCore Identity handles the second.

### How it works

1. For a decision by a person, define an inline function. The harness stops, the application asks and then returns the result.
2. For a decision by code, attach a Lambda lifecycle hook that returns allow or deny before the tool call.
3. For a record of what happened, send the hook to SNS or EventBridge.
4. For access to other services, use `USER_FEDERATION` when the agent acts for a user and `M2M` when it acts for itself.

### Exam cues

- If the question says a person must approve an agent action, think an inline function, because the harness waits for the client.
- If the question says code must allow or deny each tool call, think a Lambda hook, because other hook targets cannot answer.
- If the question says an agent uses the data of a user in a third-party service, think `USER_FEDERATION`, because the user gives consent.

### Remember

- Hook targets: Lambda decides; SNS and EventBridge only receive.
- Force authentication replaces a stored token that no longer works.

> **Trap:** A message to an approver through an SNS hook does not hold the agent back. It goes on without an answer.
