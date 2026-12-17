---
title: Amazon Cognito operations and troubleshooting
level: associate
order: 900
facts:
  - id: saml-signin
    text: "Amazon Cognito user pools support SAML identity providers such as AD FS."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-saml-idp.html
  - id: social-signin
    text: "Amazon Cognito supports application sign-in through social identity providers."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html
  - id: identity-credentials
    text: "An Amazon Cognito identity pool can issue temporary AWS credentials to authenticated users."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html
cards:
  - id: cognito-020
    q: "How can an Amazon Cognito user pool authenticate users through AD FS?"
    a: "Configure AD FS as a SAML identity provider in the user pool."
    facts: [saml-signin]
  - id: cognito-021
    q: "How can an application use social sign-in and obtain temporary AWS credentials with Amazon Cognito?"
    a: "Use a social identity provider for sign-in and an identity pool for temporary credentials."
    facts: [social-signin, identity-credentials]
---
Amazon Cognito supports application sign-in and access to AWS resources.

### How it works

1. Configure a user pool with a trusted social or SAML identity provider.
2. Use an identity pool when the application needs temporary AWS credentials.

### Exam cues

- If the question says sign in through AD FS, think a Cognito user pool with SAML, because AD FS can act as an identity provider.
- If the question says social sign-in and temporary AWS credentials, think Cognito identity pools, because they exchange trusted identity information for credentials.

### Remember

- A user pool can federate SAML authentication.

> **Trap:** A user pool handles sign-in. An identity pool supplies temporary AWS credentials.
