---
title: User pools and identity pools
level: foundational
order: 10
facts:
  - id: purpose
    text: Amazon Cognito is an identity platform for web and mobile apps; it authenticates and authorizes users from its built-in directory, an enterprise directory, or consumer identity providers such as Google and Facebook.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html#what-is-amazon-cognito
  - id: user-pools
    text: A Cognito user pool is a user directory that authenticates users for an app or API and issues JSON web tokens (JWTs) that the application can verify; it also supports single sign-on through SAML 2.0 and OIDC identity providers.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html#what-is-amazon-cognito-user-pools
  - id: identity-pools
    text: A Cognito identity pool supplies temporary AWS credentials to guest users or users authenticated through configured providers, including Cognito user pools, social providers, SAML and OIDC providers.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/identity-pools.html#change-the-role-associated-with-an-identity-type
  - id: policy-variable
    text: "Identity pool role policies can use the ${cognito-identity.amazonaws.com:sub} policy variable to scope access to each identity, for example to an S3 prefix named after the identity ID."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/iam-roles.html#access-policies
  - id: leading-keys
    text: "The dynamodb:LeadingKeys condition key matches the partition key of the requested items, so a policy can limit each user to items whose partition key equals their own ID."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html#FGAC_DDB.ConditionKeys
  - id: app-client
    text: An Amazon Cognito user pool app client configures how an application interacts with the user pool to authenticate users.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-client-apps.html
  - id: local-user-mfa
    text: "Amazon Cognito user pools can make multi-factor authentication (MFA) optional or required for local users; authentication for federated users is handled by their identity provider."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-mfa.html
  - id: contact-verification
    text: "Amazon Cognito user pools can verify an email address with an emailed code or link, and a phone number with an SMS code."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html
  - id: managed-login
    text: "Amazon Cognito user pools provide managed login pages whose logos, backgrounds and styles can be customized for an application."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-managed-login.html
  - id: sync-data
    text: "Amazon Cognito Sync, which synchronizes identity-associated data across devices, is closed to new customers; AWS points new applications to AWS AppSync or DynamoDB."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-sync.html
  - id: sync-closed
    text: "Amazon Cognito Sync is closed to new customers; AWS identifies AWS AppSync and DynamoDB as alternatives."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-sync.html
  - id: sync-push
    text: "Cognito Sync push synchronization notifies subscribed devices when a dataset changes."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/push-sync.html
  - id: identity-id
    text: "An identity pool provides an identity ID that the credentials provider uses to obtain temporary AWS credentials."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/getting-credentials.html
  - id: adaptive-risk
    text: "Cognito adaptive authentication can require MFA for a selected sign-in risk level when the user pool has an available factor."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html
  - id: workforce-identity-center
    text: "IAM Identity Center provides workforce access to AWS accounts and applications."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html
cards:
  - id: cognito-001
    q: For an app that uses Amazon Cognito user pools with social or SAML 2.0 identity providers, what does the user pool handle?
    a: Amazon Cognito user pools authenticate app users and support social and SAML 2.0 identity providers.
    facts: [purpose, user-pools]
  - id: cognito-002
    q: What is the difference between an Amazon Cognito user pool and an identity pool?
    a: "- User pool: a user directory that signs users in to the app\n- Identity pool: gives signed-in or guest users temporary AWS credentials to access AWS resources"
    facts: [user-pools, identity-pools]
  - id: cognito-003
    q: Should a company use Amazon Cognito to give its employees access to the AWS Management Console?
    a: No. Cognito is for app users. Employee access to AWS accounts is IAM Identity Center or IAM.
    trap: true
    facts: [purpose]
  - id: cognito-004
    q: "A mobile app needs to let signed-in or guest users access AWS resources. Which Amazon Cognito feature supplies their AWS credentials?"
    a: "An Amazon Cognito identity pool issues AWS credentials for authenticated or guest users."
    facts: [identity-pools]
  - id: cognito-005
    q: "Can an Amazon Cognito user pool sign in users through enterprise SAML 2.0 or OIDC identity providers?"
    a: "Yes. Amazon Cognito supports built-in user directories as well as single sign-on through SAML 2.0, OIDC and social identity providers."
    facts: [purpose, user-pools]
  - id: cognito-006
    q: "What does an Amazon Cognito user pool give a signed-in application's back end to verify the user's authentication?"
    a: "JSON web tokens (JWTs). The app or API verifies the tokens issued by the user pool."
    facts: [user-pools]
  - id: cognito-007
    q: "A mobile app already authenticates users through a SAML identity provider. Which Amazon Cognito component can give those users temporary AWS credentials without adding a user pool?"
    a: "An identity pool. It can accept authenticated identities from external providers directly."
    facts: [identity-pools]
  - id: cognito-008
    q: "A web application uses Amazon Cognito's local user directory and needs a second authentication factor. Which user pool feature fits?"
    a: "Multi-factor authentication (MFA). User pools can make it optional or required for local users."
    facts: [local-user-mfa]
  - id: cognito-009
    q: "How can an Amazon Cognito user pool confirm that a user controls an email address or phone number?"
    a: "Send an email verification code or link, or an SMS verification code for a phone number."
    facts: [contact-verification]
  - id: cognito-010
    q: "A team wants Amazon Cognito to supply its application's sign-in pages with the team's branding. Which user pool feature fits?"
    a: "Managed login. Customize the pages' logos, backgrounds and styles."
    facts: [managed-login]
  - id: cognito-022
    q: "What should a new application use to synchronize data across devices when considering Amazon Cognito Sync?"
    a: "Consider AWS AppSync or DynamoDB. Cognito Sync is closed to new customers."
    facts: [sync-data, sync-closed]
  - id: cognito-026
    q: "Is an Amazon Cognito identity ID an AWS credential?"
    a: "No. The credentials provider uses the identity ID to obtain temporary AWS credentials."
    facts: [identity-id]
  - id: cognito-029
    q: "How can an existing Amazon Cognito Sync application notify other devices about a changed dataset?"
    a: "Enable push synchronization so subscribed devices receive update notifications."
    facts: [sync-push]
  - id: cognito-030
    q: "How can an Amazon Cognito user pool challenge a risky sign-in with another factor?"
    a: "Configure adaptive authentication to require MFA for the risk level and make an MFA factor available."
    facts: [adaptive-risk]
  - id: cognito-031
    q: "Which AWS service centrally manages workforce access to AWS accounts and applications?"
    a: "IAM Identity Center."
    facts: [workforce-identity-center]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [cognito-005]
---
Amazon Cognito handles identity for the users of your web and mobile apps: sign-up, sign-in, social and enterprise logins, and access to AWS resources from the app.

### How it works

1. A **user pool** stores users and signs them in, or federates sign-in to Google, Facebook, SAML or OIDC providers. An **app client** configures how an application authenticates users against that user pool.
2. The app or API verifies the user pool's JSON web tokens (JWTs). Managed login supplies sign-in pages that can use the application's branding. User pools can verify email addresses or phone numbers and add multi-factor authentication (MFA) for local users.
3. An **identity pool** supplies temporary AWS credentials, so the app can reach AWS resources directly. Configure trusted providers such as a user pool, a social provider, or a SAML or OIDC provider; a user pool is not required.

An identity ID identifies an identity pool user. The credentials provider uses it to obtain temporary credentials.

For existing customers, Cognito Sync can synchronize identity-associated data and notify subscribed devices when a dataset changes. It is closed to new customers; AWS lists AppSync and DynamoDB as alternatives.

### Exam cues

- If the question says employees need access to AWS accounts and applications, think IAM Identity Center, because it manages workforce access.
- If the question says an existing identity needs data synchronized across devices, think Cognito Sync, because it stores identity-associated datasets and can notify subscribed devices.
- If the question says challenge risky sign-ins, think adaptive authentication with an available MFA factor, because risk responses can require MFA.
- If the question says add a second factor for local application users, think user pool MFA, because it can be optional or required.
- If the question says an app already has a SAML provider but needs AWS credentials, think an identity pool, because it can accept external identities directly.
- If the question says branded sign-in pages without building them, think managed login, because Cognito supplies customizable pages.
- If the question says sign-up and sign-in for a web or mobile app, think Amazon Cognito user pools.
- If the question says configure an application to authenticate against a Cognito user pool, think user pool app client, because app clients define the application's authentication settings.
- If the question says app users need temporary access to AWS resources, think Cognito identity pools.

### Remember

- User pools authenticate; identity pools hand out AWS credentials.
- Apps and APIs verify the JWTs that user pools issue.
- Email verification uses a code or link; phone verification uses an SMS code.
- User pool MFA applies to local users; federated authentication stays with the identity provider.

> **Trap:** Cognito is for customers of your app, not for your workforce in the AWS console.
