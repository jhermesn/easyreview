---
title: Harness tools, hooks and human approval
level: professional
order: 110
facts:
  - id: harness
    text: "The AgentCore harness runs the agent loop for you and takes the model, tools and limits as configuration; with AgentCore Runtime you write the loop in your own code."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-vs-runtime.html
  - id: inline
    text: "An inline function is a tool schema that runs in your application and not on the harness: the harness pauses, returns the tool call to the application and waits for a result. AWS names human approval as a use."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-tools.html#harness-inline-functions
  - id: same-session
    text: "The application returns the result of an inline function in a later request with the same `runtimeSessionId`, and it must send that result before anything else: a request without the result gets an error and is not saved."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-tools.html#harness-inline-functions
  - id: before-hook
    text: "A `before_tool_call` hook to a Lambda function runs before each tool call, and the function returns allow or deny; a deny skips the call and the agent loop continues."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-lifecycle-hooks.html#harness-hook-events
  - id: hook-targets
    text: "Hook targets can be Lambda, Amazon SNS or Amazon EventBridge, but only Lambda returns a decision; SNS and EventBridge only receive a notification."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-lifecycle-hooks.html#harness-hook-targets
  - id: hook-failure
    text: "A Lambda hook that times out, fails or returns an invalid response counts as a deny by default; its timeout is 60 seconds by default and at most 900 seconds."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-lifecycle-hooks.html#harness-hook-lambda
  - id: hook-order
    text: "For an inline function, the `before_tool_call` hook runs before the harness hands the call to the application, so a denied call is not handed over. The request of the model can still appear in the response stream before the hook decides."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-lifecycle-hooks.html#harness-hook-inline-functions
  - id: allowed-tools
    text: "`allowedTools` limits which tools the agent can use and is a separate boundary from IAM permissions; the value `*` permits every configured tool and the recommended built-in tools, such as the shell."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-security.html#_sample_execution_role_policy
  - id: per-user
    text: "With an OAuth token as inbound authentication, the harness can pass the identity of the user to downstream tools; with SigV4 callers it does not."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-security.html
cards:
  - id: bedrock-agentcore-083
    q: "An agent on the Amazon Bedrock AgentCore harness must not place a purchase until a person approves it, which can take a while. Which harness feature fits?"
    a: "**An inline function.**\nThe harness pauses and returns the tool call to the application, which asks the person.\nThe application then sends the result with the same session ID."
    facts: [inline, same-session]
  - id: bedrock-agentcore-084
    q: "An AgentCore harness agent must have refunds above a limit blocked by code, with no person involved. Which feature fits?"
    a: "**A `before_tool_call` hook with a Lambda function** that returns deny above the limit.\nThe harness skips the call and the agent goes on."
    facts: [before-hook]
  - id: bedrock-agentcore-085
    q: "A team sends the `before_tool_call` event of an AgentCore harness to Amazon EventBridge to block unsafe calls. Why does nothing get blocked?"
    a: "**EventBridge and SNS targets only notify.**\nOnly a Lambda target can return allow or deny."
    trap: true
    facts: [hook-targets, before-hook]
  - id: bedrock-agentcore-086
    q: "The Lambda function behind the `before_tool_call` hook of an AgentCore harness times out. By default, does the tool call go ahead?"
    a: "**No.** The default failure mode is deny.\nYou can set it to allow when availability matters more than the check."
    trap: true
    facts: [hook-failure]
  - id: bedrock-agentcore-087
    q: "An application gets an inline function call from an AgentCore harness and answers with a new user prompt in place of the result. What happens?"
    a: "**The request fails and is not saved.** Return the result of the pending call first, in the same session."
    trap: true
    facts: [same-session]
  - id: bedrock-agentcore-088
    q: "Tools of an AgentCore harness agent must call an API as the signed-in user, but callers use IAM SigV4. What has to change?"
    a: "**Use OAuth with a JWT for inbound calls.**\nWith SigV4 the harness does not pass the identity of each user to the tools."
    facts: [per-user]
  - id: bedrock-agentcore-089
    q: "A narrow IAM execution role is set for an AgentCore harness agent. Does that stop the agent from using the built-in shell tool?"
    a: "**No.** The tool list is a separate boundary.\nName only the needed tools in `allowedTools` in place of `*`."
    trap: true
    facts: [allowed-tools]
---
The AgentCore harness runs the agent loop from configuration. You control risky actions at two points: a hook that decides by code before a tool runs, and an inline function that hands the call to your application, where a person can decide.

### How it works

1. The model asks for a tool.
2. A `before_tool_call` hook can send the request to a Lambda function, which returns allow or deny.
3. A normal tool then runs from the harness. An inline function goes back to your application, and the agent waits.
4. The application does the work or asks a person, and returns the result in the same session.
5. The agent continues with the result.

| Need | Use |
|---|---|
| A fixed rule decides, in seconds | `before_tool_call` hook with Lambda |
| A person decides, or your own system runs the action | Inline function |
| Record or notify only | Hook with SNS or EventBridge |
| Same rule for every agent that uses a gateway | Policy in AgentCore |
| Approval as one step of a fixed business process | Step Functions with a callback |

### Exam cues

- If the question says a person must approve one tool call of a harness agent, think inline function, because the agent pauses until the application returns a result.
- If the question says block a tool call by its arguments with custom code, think a Lambda hook before the call, because its deny skips the call.
- If the question says act as each signed-in user, think inbound OAuth, because SigV4 calls do not carry the user to the tools.

### Remember

- Only Lambda hooks can decide. Failure means deny by default.
- Return the inline function result with the same `runtimeSessionId`.
- Keep `allowedTools` short; it is separate from IAM.

> **Trap:** An instruction in the prompt, such as "ask before you buy", is not a control. Use a hook or an inline function.
