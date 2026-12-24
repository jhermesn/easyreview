---
title: Agent identity and delegated access
level: professional
order: 60
facts:
  - id: inbound
    text: "AgentCore Runtime accepts inbound calls with IAM SigV4 or with JWT bearer tokens, one of the two per runtime, not both."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-oauth.html
  - id: jwt
    text: "The JWT authorizer works with any OAuth 2.0 identity provider, validates tokens using the discovery URL, and can check allowed audiences, clients, scopes and custom claims."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/inbound-jwt-authorizer.html
  - id: code-grant
    text: "The OAuth 2.0 authorization code grant gets the user's explicit consent so that the agent can access that user's data within the granted scopes."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/common-use-cases.html
  - id: client-creds
    text: "The client credentials grant authenticates one system to another with no user interaction, for resources that are not specific to a user."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/common-use-cases.html
  - id: obo
    text: "On-behalf-of token exchange turns the inbound user token into a new token scoped to a downstream resource, carrying both the user's and the agent's identity, with no new consent prompt; resource servers can use both to enforce their own fine-grained authorization."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/on-behalf-of-token-exchange.html
  - id: idp-obo
    text: "On-behalf-of needs an identity provider that implements token exchange, and the authorization server makes the final decision on the requested scopes and delegation."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/on-behalf-of-token-exchange.html
  - id: api-key
    text: "AgentCore Identity stores API keys for services that need them, so that the agent can use them without credentials embedded in its code."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-api-key.html
  - id: vault
    text: "The token vault encrypts OAuth tokens, client credentials and API keys with customer managed or service managed KMS keys."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/key-features-and-benefits.html
  - id: binding
    text: "Credentials in the token vault can be reached only by the specific agent and user combination that originally obtained them."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-terminology.html
  - id: workload
    text: "Runtime obtains a workload access token that carries both the agent's workload identity and the user's identity (issuer and subject) and passes it to the agent code."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/get-workload-access-token.html
  - id: userid
    text: "AWS recommends identifying users to AgentCore Identity by verified JWT, and denying GetWorkloadAccessTokenForUserId, which takes a caller-supplied user string, where a JWT is available."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-permissions.html
  - id: shared-account
    text: "If tools use one shared service identity, every user gets the access of that identity. AgentCore Identity can pass the identity of the end user instead, so tools call APIs with credentials scoped to that user."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-security.html#_inbound_oauth
  - id: session-binding
    text: "In the authorization code flow, the user returns to an HTTPS endpoint of your application. It must check that the signed-in user is the one who started the request."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/oauth2-authorization-url-session-binding.html
  - id: complete-auth
    text: "When the users match, your endpoint calls CompleteResourceTokenAuth. AgentCore Identity then fetches the access token and stores it in the token vault."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/oauth2-authorization-url-session-binding.html
cards:
  - id: bedrock-agentcore-046
    q: "An agent on AgentCore Runtime must accept calls from users signed in to an external OIDC provider. What is configured for inbound access?"
    a: "A JWT authorizer with the provider's discovery URL and allowed audiences, clients or scopes."
    facts: [jwt, inbound]
  - id: bedrock-agentcore-047
    q: "A team wants one AgentCore runtime to accept both IAM SigV4 calls and JWT bearer tokens. Is that possible?"
    a: "No. A runtime uses one inbound method.\nUse separate versions or runtimes."
    trap: true
    facts: [inbound]
  - id: bedrock-agentcore-048
    q: "An agent must read each user's calendar in a third-party service, only after that user agrees. Which OAuth grant does AgentCore Identity use?"
    a: "The authorization code grant, which asks for the user's consent."
    facts: [code-grant]
  - id: bedrock-agentcore-049
    q: "A scheduled agent collects data from an OAuth-protected system with its own permissions and no user present. Which grant fits?"
    a: "The client credentials grant, machine to machine."
    facts: [client-creds]
  - id: bedrock-agentcore-050
    q: "A signed-in user's request reaches an agent, which must call an internal API as that user without showing another consent screen. The identity provider supports token exchange. What fits?"
    a: "On-behalf-of token exchange, which issues a downstream token carrying user and agent identity."
    facts: [obo, idp-obo]
  - id: bedrock-agentcore-051
    q: "An agent uses AgentCore Identity to store a user's OAuth token for a service. Can a different agent fetch that token from the vault?"
    a: "No. Access is bound to the agent and user that obtained it."
    facts: [binding, vault]
  - id: bedrock-agentcore-052
    q: "An agent must call a service that offers only API keys. How should it get the key?"
    a: "From an AgentCore Identity API key credential provider, not from code or the prompt."
    facts: [api-key, vault]
  - id: bedrock-agentcore-053
    q: "An application has a signed JWT for each end user but passes a plain user ID string when its agent gets workload tokens from AgentCore Identity. What should it change?"
    a: "Use the JWT, which is cryptographically verified, and deny the user ID path in IAM."
    facts: [userid, workload]
  - id: bedrock-agentcore-094
    q: "An AgentCore agent reads customer records with only its own IAM role, and one user asks for the records of another. What prevents the leak?"
    a: "**Authorization per user in the call that reads the data.**\nPass the verified identity of the user, for example with on-behalf-of token exchange, and let the resource check it.\nThe role of the agent alone can read every record."
    trap: true
    facts: [shared-account, obo]
  - id: bedrock-agentcore-104
    q: "A user grants consent in an AgentCore Identity authorization code flow, but the agent never gets a token. Which call may be missing in the application?"
    a: "**CompleteResourceTokenAuth**. The return endpoint of the application makes it after it checks the user.\nAgentCore Identity then fetches and stores the token."
    facts: [complete-auth, session-binding]
  - id: bedrock-agentcore-105
    q: "In AgentCore Identity, why must the return endpoint of the application compare the signed-in user with the user who started the authorization?"
    a: "The authorization link can reach **another person**, who then grants access to their own data.\nIf the users differ, the application must not complete the flow."
    trap: true
    facts: [session-binding]
---
An agent has two identity questions that are easy to mix: who may call it (inbound) and as whom it calls other services (outbound). AgentCore Identity handles the tokens for both, so that credentials stay out of the code.

### How it works

1. A caller authenticates with SigV4 or a JWT, which the service checks.
2. Runtime gets a workload access token that names the agent and the user.
3. The agent asks for an outbound credential through a credential provider.
4. The token vault returns a stored token, or an OAuth flow obtains a new one.

| Outbound need | Use |
|---|---|
| Act for a user, with consent | Authorization code grant |
| Act as the agent itself | Client credentials grant |
| Carry the signed-in user to the next API | On-behalf-of token exchange |
| Service without OAuth | Stored API key |

### Exam cues

- If the question says the user must approve access to personal data, think authorization code, because consent is part of the flow.
- If the question says consent was given but no token arrives, think `CompleteResourceTokenAuth`, because your endpoint must complete the flow.
- If the question says no user is involved, think client credentials, because this grant authenticates one system to another.
- If the question says keep the user's identity downstream with no new consent, think on-behalf-of, because the exchanged token carries both the user's and the agent's identity.
- If the question says who can invoke the agent, think inbound authorizer or IAM, not the token vault, because the vault holds credentials for calls that the agent makes.
- If the question says every user of an agent can see all the data, think user identity passed downstream, because one shared agent role hides who is asking.

### Remember

- One inbound method per runtime: SigV4 or JWT.
- Vault contents are encrypted with KMS and bound to agent and user.
- Prefer JWT based user identity over a user ID string.

> **Trap:** A valid token proves who the user is. The downstream service must still check what that user may see.
