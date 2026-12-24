---
title: Authentication and data-access details
level: associate
order: 910
facts:
  - id: trigger-pre-auth
    text: "Cognito invokes a user pool pre-authentication Lambda trigger on sign-in attempts and it can reject the request."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-lambda-pre-authentication.html
  - id: trigger-post-auth
    text: "Cognito invokes a user pool post-authentication Lambda trigger after authentication and before delivering tokens."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-lambda-post-authentication.html
  - id: developer-identity
    text: "Cognito developer-authenticated identities associate an identity pool identity with a user authenticated by the application backend."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/developer-authenticated-identities.html
  - id: ddb-attributes
    text: "The dynamodb:Attributes policy condition key evaluates the top-level attribute names specified in a request."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html#FGAC_DDB.ConditionKeys
  - id: ddb-select
    text: "The dynamodb:Select policy condition key restricts the Select parameter of a DynamoDB request."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html#FGAC_DDB.ConditionKeys
  - id: ddb-return
    text: "The dynamodb:ReturnValues policy condition key restricts the ReturnValues parameter of a DynamoDB request."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html#FGAC_DDB.ConditionKeys
  - id: ddb-attribute-safeguards
    text: "To prevent disclosure of unlisted DynamoDB attributes, combine attribute conditions with restrictions on read selection and write return values."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html#FGAC_DDB.ConditionKeys
  - id: adaptive-active-mfa
    text: "A Cognito user with activated MFA is prompted at sign-in regardless of adaptive authentication risk, except when device tracking is enabled and the device is trusted."
    source: https://docs.aws.amazon.com/botocore/latest/reference/services/cognito-idp/client/set_user_mfa_preference.html
  - id: sync-streams
    text: Amazon Cognito Streams sends changes of Cognito Sync datasets to a Kinesis stream.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-streams.html
  - id: m2m-token
    text: With a client credentials grant, a Cognito app client with a client secret gets an access token for the application, not for a user. The token authorizes only custom scopes of a resource server.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-define-resource-servers.html
  - id: groups-users
    text: Cognito user pool groups are collections of users, and an IAM role on a group can set the permissions of its members.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-user-groups.html
  - id: password-length
    text: A Cognito user pool password policy sets the minimum length that every password of a user in the pool must have, up to 99 characters.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/managing-users-passwords.html
cards:
  - id: cognito-023
    q: "Which Amazon Cognito user pool trigger can reject a sign-in attempt?"
    a: "The pre-authentication Lambda trigger."
    facts: [trigger-pre-auth]
  - id: cognito-024
    q: "When does the Amazon Cognito post-authentication Lambda trigger run?"
    a: "After authentication completes and before tokens are delivered."
    facts: [trigger-post-auth]
  - id: cognito-025
    q: "How can an application with its own authentication backend connect users to Amazon Cognito identity pools?"
    a: "Use developer-authenticated identities to associate backend users with identity pool identities."
    facts: [developer-identity]
  - id: cognito-027
    q: "Which DynamoDB condition keys can restrict attributes and control selection or returned values for a Cognito identity pool role?"
    a: "Use dynamodb:Attributes for requested names, dynamodb:Select for read selection, and dynamodb:ReturnValues for write responses. Combine the conditions to prevent unintended disclosure."
    facts: [ddb-attributes, ddb-select, ddb-return, ddb-attribute-safeguards]
  - id: cognito-028
    q: "Does Amazon Cognito challenge a user with activated MFA only when adaptive authentication detects risk?"
    a: "No. Activated MFA normally prompts on sign-in regardless of risk; a trusted device can bypass the challenge when device tracking is enabled."
    facts: [adaptive-active-mfa]
  - id: cognito-041
    q: "Whom does an Amazon Cognito access token from the client credentials grant represent?"
    a: "The application, not a user. Nobody signs in, so the grant suits a background service.\nThe token carries only custom scopes of a resource server."
    facts: [m2m-token]
  - id: cognito-042
    q: An API must accept calls from one partner application only. Can an Amazon Cognito user pool group represent that application?
    a: "No. Groups hold users.\nGive the application its own app client and a custom scope."
    trap: true
    facts: [groups-users, m2m-token]
  - id: cognito-043
    q: A team wants every sign-in of an Amazon Cognito user pool in a Kinesis stream. Does Cognito Streams provide this?
    a: "No. It sends changes of Cognito Sync datasets.\nA user pool Lambda trigger, such as post authentication, runs at sign-in."
    trap: true
    facts: [sync-streams, trigger-post-auth]
  - id: cognito-044
    q: Company rules require 14-character passwords for an Amazon Cognito user pool. Where is this set?
    a: In the password policy of the user pool, as the minimum length.
    facts: [password-length]
---
Amazon Cognito invokes user-pool Lambda triggers during sign-in attempts and after authentication. It can connect users authenticated by an application backend to identity pool identities. IAM policy conditions can also limit details of DynamoDB requests made by an application.

### How it works

1. A user-pool pre-authentication Lambda trigger runs on sign-in attempts and can reject a request. The post-authentication trigger runs after authentication and before tokens are delivered.
2. An application backend can authenticate a user and associate that user with an identity pool identity by using developer-authenticated identities.
3. DynamoDB condition keys can limit the top-level attribute names in a request, the `Select` parameter, and the `ReturnValues` parameter. Combine attribute conditions with read-selection and write-return-value restrictions to prevent disclosure of unlisted attributes.
4. A user with activated MFA is prompted at sign-in regardless of adaptive authentication risk, unless device tracking is enabled and the device is trusted.

### Exam cues

- If a sign-in attempt must be rejected, think the pre-authentication Lambda trigger, because it can reject the request.
- If a trigger must run after authentication but before tokens are delivered, think the post-authentication Lambda trigger, because that is when it runs.
- If an application authenticates users with its own backend and needs identity pool identities, think developer-authenticated identities, because they associate backend-authenticated users with those identities.
- If an identity pool role must limit DynamoDB attributes and request options, think `dynamodb:Attributes`, `dynamodb:Select` and `dynamodb:ReturnValues`, because each condition key evaluates a different part of a request.
- If a user has activated MFA, do not assume a challenge occurs only when adaptive authentication detects risk, because MFA prompts at sign-in unless a tracked device is trusted.
- If the question says service-to-service calls with Cognito, think client credentials with custom scopes, because there is no user to sign in.

### Remember

- Pre-authentication can reject a sign-in attempt; post-authentication runs before token delivery.
- `dynamodb:Attributes` evaluates top-level attribute names; `dynamodb:Select` and `dynamodb:ReturnValues` restrict request parameters.
- Active MFA normally prompts at sign-in regardless of risk; a trusted device can bypass it when device tracking is enabled.

> **Trap:** Restricting DynamoDB attribute names alone is not enough to prevent disclosure of unlisted attributes. Also restrict read selection and write return values.
