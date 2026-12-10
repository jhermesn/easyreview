---
{
  "title": "Token, group and threat protection controls",
  "level": "professional",
  "order": 20,
  "facts": [
    {
      "id": "role-trust",
      "text": "An identity pool role trust policy can constrain the token audience to a specific pool ID and the authentication method to authenticated or unauthenticated identities.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/identity-pools-security-best-practices.html#identity-pools-security-best-practices-iam-conditions"
    },
    {
      "id": "requested-role",
      "text": "For token-based role selection, an identity pool accepts a CustomRoleArn that appears in the cognito:roles claim and denies access when it does not match.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/role-based-access-control.html#using-tokens-to-assign-roles-to-users"
    },
    {
      "id": "role-rules",
      "text": "Identity pool rules map identity provider token claims to IAM roles; rules are evaluated in order and the first matching rule supplies the role unless CustomRoleArn overrides the order.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/role-based-access-control.html#using-rules-to-assign-roles-to-users"
    },
    {
      "id": "group-roles",
      "text": "A user pool user can join multiple groups; the cognito:groups claim lists memberships and the cognito:roles claim lists their corresponding roles.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-user-groups.html#assigning-precedence-values-to-groups"
    },
    {
      "id": "group-precedence",
      "text": "Lower group precedence values take priority. If groups with equal precedence have different role ARNs, the preferred role claim is not set.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-user-groups.html#assigning-precedence-values-to-groups"
    },
    {
      "id": "compromised-detection",
      "text": "Amazon Cognito can detect previously compromised usernames and passwords for local users who sign in with a username and password.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-compromised-credentials.html"
    },
    {
      "id": "compromised-response",
      "text": "Amazon Cognito threat protection can be configured to allow or block users when it detects compromised credentials.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-compromised-credentials.html"
    },
    {
      "id": "srp-limit",
      "text": "Amazon Cognito does not check for compromised credentials during Secure Remote Password sign-in.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-compromised-credentials.html"
    },
    {
      "id": "risk-response",
      "text": "Amazon Cognito adaptive authentication scores sign-in risk and can block suspicious sign-ins or require a second factor when risk increases.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html"
    },
    {
      "id": "lambda-triggers",
      "text": "User pool Lambda triggers can introduce custom authentication challenges and migrate users from another identity store.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-working-with-lambda-triggers.html"
    },
    {
      "id": "issued-tokens",
      "text": "A user pool sign-in through the authorization code grant with the openid scope lets the app exchange the returned code for an ID token, an access token and a refresh token; the implicit grant returns no refresh token.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/authorization-endpoint.html#get-authorize-request-parameters"
    },
    {
      "id": "group-nesting",
      "text": "Amazon Cognito user pool groups do not support placing one group inside another.",
      "source": "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-user-groups.html#user-pool-user-groups-limitations"
    }
  ],
  "cards": [
    {
      "id": "cognito-011",
      "q": "An Amazon Cognito user pool signs a user in through the authorization code grant with the openid scope. Which tokens does the application receive?",
      "a": "An ID token, an access token and a refresh token, after it exchanges the code at the token endpoint.",
      "facts": [
        "issued-tokens"
      ]
    },
    {
      "id": "cognito-012",
      "q": "An Amazon Cognito user pool user belongs to several groups with different IAM roles. How is the preferred role selected?",
      "a": "The group with the lowest precedence value takes priority. A tie between different roles leaves the preferred role unset.",
      "facts": [
        "group-roles",
        "group-precedence"
      ]
    },
    {
      "id": "cognito-013",
      "q": "An application using an Amazon Cognito identity pool requests a specific role for a user with multiple group roles. When is the request accepted?",
      "a": "When CustomRoleArn matches a role in the token's cognito:roles claim. A mismatch is denied.",
      "trap": true,
      "facts": [
        "requested-role",
        "group-roles"
      ]
    },
    {
      "id": "cognito-014",
      "q": "An Amazon Cognito identity pool must assign AWS roles based on user attributes from an identity provider. What should the team configure?",
      "a": "Role mapping rules that match token claims to IAM roles. The first matching rule selects the role unless CustomRoleArn overrides the order.",
      "facts": [
        "role-rules"
      ]
    },
    {
      "id": "cognito-015",
      "q": "An IAM role for an Amazon Cognito identity pool must be assumable only by authenticated identities from that pool. Which trust conditions should restrict it?",
      "a": "Use cognito-identity.amazonaws.com:aud for the pool ID and cognito-identity.amazonaws.com:amr for authenticated identities.",
      "facts": [
        "role-trust"
      ]
    },
    {
      "id": "cognito-016",
      "q": "An Amazon Cognito user pool must block local users whose passwords are detected as compromised elsewhere. Which threat protection setting fits?",
      "a": "Enable compromised credentials detection and configure the block response. SRP sign-ins are not checked for compromised credentials.",
      "facts": [
        "compromised-detection",
        "compromised-response",
        "srp-limit"
      ]
    },
    {
      "id": "cognito-017",
      "q": "An Amazon Cognito user pool must require a second factor when a sign-in has elevated risk. Which feature fits?",
      "a": "Adaptive authentication. It scores sign-in risk and can require a second factor or block suspicious sign-ins.",
      "facts": [
        "risk-response"
      ]
    },
    {
      "id": "cognito-018",
      "q": "An Amazon Cognito user pool must migrate users from an existing directory and support custom authentication challenges. What can implement these workflows?",
      "a": "User pool Lambda triggers can perform the migration and introduce custom authentication challenges.",
      "facts": [
        "lambda-triggers"
      ]
    },
    {
      "id": "cognito-019",
      "q": "Can an Amazon Cognito user pool group contain another group to inherit its membership?",
      "a": "No. User pool groups do not support nesting.",
      "trap": true,
      "facts": [
        "group-nesting"
      ]
    }
  ]
}
---
Amazon Cognito user pools and identity pools use tokens, groups and role mappings to control application access. Threat protection adds responses to suspicious user activity.

### How it works

1. After a successful sign-in, the user pool returns ID, access and refresh tokens. A user can belong to multiple groups, and group roles appear in token claims. Lower precedence values select the preferred role; a tie between different roles leaves no preferred role.
2. An identity pool can map token claims to IAM roles with ordered rules. For token-based role selection, an application can request a role listed in the user's token. Scope each role's trust to the intended identity pool and authentication state.
3. User pool threat protection can check local passwords for compromise and assess sign-in risk. Configure the response to detected compromise or elevated risk. Lambda triggers can customize authentication challenges and migrate users from another directory.

### Exam cues

- If the question says users need different AWS permissions based on identity attributes, think identity pool role mapping, because rules match token claims to roles.
- If the question says an app must select among a user's group roles, think `CustomRoleArn`, because the requested role must appear in the token's allowed roles.
- If the question says a role must be limited to one identity pool and signed-in users, think `aud` and `amr` trust conditions, because they restrict the pool and authentication state.
- If the question says block compromised local passwords, think compromised credentials detection, because its response can block affected sign-ins.
- If the question says require an extra factor for a risky sign-in, think adaptive authentication, because the response can depend on the risk level.
- If the question says migrate users or customize authentication challenges, think user pool Lambda triggers, because they run custom workflow logic.

### Remember

- User pool groups cannot contain other groups.
- The lowest group precedence value wins. Equal precedence with different roles does not produce a preferred role.
- A requested role outside `cognito:roles` is denied.
- Compromised credentials detection does not check sign-ins using Secure Remote Password (SRP).

> **Trap:** A user can have several group roles, but that does not make every requested role valid. The requested role must be in the token's allowed roles.
