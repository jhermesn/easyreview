---
title: OAuth flows, custom scopes and token lifetimes
level: professional
order: 920
facts:
  - id: pkce
    text: Cognito supports Proof Key for Code Exchange (PKCE) in the authorization code grant, which protects public clients against redemption of intercepted authorization codes.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/using-pkce-in-authorization-code.html
  - id: implicit-legacy
    text: The implicit grant is a legacy grant that exposes tokens to interception, and Cognito recommends the authorization code grant as the most secure form.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/federation-endpoints-oauth-grants.html
  - id: client-credentials
    text: The client credentials grant is for machine-to-machine access; it needs an app client with a secret and returns an access token, and that client cannot also allow code or implicit grants.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/federation-endpoints-oauth-grants.html
  - id: custom-scopes
    text: Custom scopes are defined on a resource server, written as resource server identifier, slash and scope name, and added to the scope claim of access tokens.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-define-resource-servers.html
  - id: rest-authorizer
    text: A REST API Cognito authorizer with authorization scopes accepts access tokens and checks them for the accepted scopes.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-define-resource-servers.html
  - id: two-tokens
    text: The ID token carries claims about who the user is, while the access token carries claims such as scope for calling APIs.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-with-identity-providers.html
  - id: access-lifetime
    text: The expiration of ID and access tokens can be set per app client between 5 minutes and 1 day.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-access-token.html
  - id: refresh-lifetime
    text: Refresh token expiration can be set between 60 minutes and 10 years, and refresh token rotation reissues a token without extending that window.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-refresh-token.html
  - id: revocation
    text: Cognito API calls reject revoked tokens, but a JWT library that checks only signature and expiry still accepts them.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/token-revocation.html
  - id: m2m-cost
    text: Machine-to-machine billing reflects active M2M app clients and the volume of token requests, so longer token lifetimes and fewer requests control cost.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-define-resource-servers.html
  - id: pre-token
    text: A pre token generation trigger can customize access tokens with version 2 events, and version 3 events also cover machine tokens; version 3 needs the Essentials or Plus feature plan.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-lambda-pre-token-generation.html
  - id: attribute-mapping
    text: Attribute mapping writes the differently named attributes of each external identity provider into consistent user pool attributes.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-specifying-attribute-mapping.html
cards:
  - id: cognito-032
    q: A single-page application that cannot keep a client secret signs users in with an Amazon Cognito user pool. Which OAuth flow should it use?
    a: "The authorization code grant with PKCE.\nIt suits public clients and avoids returning tokens in the redirect as the implicit grant does."
    facts: [pkce, implicit-legacy]
  - id: cognito-033
    q: A scheduled backend service with no user must call another service's API with tokens from an Amazon Cognito user pool. What is configured?
    a: "An app client with a secret using the client credentials grant, plus a resource server with custom scopes.\nThe service gets an access token."
    facts: [client-credentials, custom-scopes]
  - id: cognito-034
    q: Can one Amazon Cognito app client allow both the client credentials grant and the authorization code grant?
    a: "No. Use a separate app client for machine access."
    trap: true
    facts: [client-credentials]
  - id: cognito-035
    q: An Amazon API Gateway REST API protected by a Cognito authorizer must allow a method only to callers with a write permission. What should the method require?
    a: "An authorization scope, and callers send the access token.\nThe scope is defined on a user pool resource server."
    trap: true
    facts: [rest-authorizer, custom-scopes, two-tokens]
  - id: cognito-036
    q: A refresh token from an Amazon Cognito user pool was revoked, yet an API that verifies the access token locally still accepts it. Why?
    a: "Local JWT verification checks signature and expiry, not revocation.\nThe token works there until it expires, so keep access tokens short."
    trap: true
    facts: [revocation, access-lifetime]
  - id: cognito-037
    q: A service requests a new Amazon Cognito machine token before every API call and the bill and throttling grow. What is the fix?
    a: "Cache the access token and reuse it until it nears expiry.\nMachine token requests are part of the billing."
    facts: [m2m-cost, access-lifetime]
  - id: cognito-038
    q: Users of an Amazon Cognito app client with refresh token rotation expect to stay signed in indefinitely as long as they are active. Will rotation do this?
    a: "No. Rotation reissues the token inside the same validity window.\nThe user signs in again when the window ends."
    trap: true
    facts: [refresh-lifetime]
  - id: cognito-039
    q: An Amazon Cognito user pool in the Essentials plan must add a tenant claim to machine-to-machine access tokens. What can do this?
    a: "A pre token generation Lambda trigger with version 3 events."
    facts: [pre-token]
  - id: cognito-040
    q: Several SAML and OIDC providers connected to one Amazon Cognito user pool name the email attribute differently. How does the application get one consistent name?
    a: "Configure attribute mapping for each provider to the user pool attribute."
    facts: [attribute-mapping]
---
A Cognito user pool is also an OAuth 2.0 authorization server. The grant you choose depends on whether there is a user and whether the client can keep a secret.

### How it works

1. Define a resource server and its custom scopes, and allow them on an app client.
2. A user client signs in with the authorization code grant and PKCE. A backend with no user sends its client secret to the token endpoint with client credentials.
3. The client sends the access token to the API, which verifies it and checks scopes.
4. The client reuses the token until it expires and then refreshes or requests another.

| Caller | Grant | Tokens |
|---|---|---|
| Browser or mobile app with a user | Authorization code with PKCE | ID, access, refresh |
| Service with no user | Client credentials | Access only |
| Legacy browser app | Implicit, to be avoided | ID and access |

### Exam cues

- If the question says service to service with no user, think client credentials with custom scopes, because the token describes the application.
- If the question says a public client, think authorization code with PKCE, because it cannot protect a secret.
- If the question says the API must know what the caller may do, think access token and scopes, because the ID token describes who the user is.
- If the question says token revocation must take effect in a local check, think short access token lifetime, because signature checks do not see revocation.

### Remember

- ID and access tokens: 5 minutes to 1 day. Refresh tokens: 60 minutes to 10 years.
- Client credentials needs a client secret and its own app client.
- Cache machine tokens.

> **Trap:** An ID token is not a permission to call an API. Require scopes and send the access token.
