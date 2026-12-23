---
title: Trusted identity propagation to data services
level: associate
order: 40
facts:
  - id: identity-travels
    text: Trusted identity propagation carries the user's identity with a request from service to service, so administrators can grant access to IAM Identity Center users and groups instead of only to the IAM role in use.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/trustedidentitypropagation-overview.html
  - id: supported-services
    text: Analytics and storage services that use the propagated identity include Amazon Redshift, Athena, EMR, AWS Glue, Lake Formation, S3 Access Grants and SageMaker Unified Studio.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/simplified-tip-overview.html
  - id: on-behalf-of
    text: With an identity-enhanced role session, CloudTrail can log the IAM Identity Center user ID in the onBehalfOf element, although not every service logs that element.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/trustedidentitypropagation-identity-enhanced-iam-role-sessions.html
  - id: enhanced-session
    text: An application gets an identity-enhanced role session by passing a context assertion, obtained with CreateTokenWithIAM, in the ProvidedContexts parameter of AssumeRole.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/trustedidentitypropagation-identity-enhanced-iam-role-sessions.html
  - id: token-issuer
    text: A trusted token issuer lets an application that signs users in outside AWS exchange their OAuth 2.0 token for an IAM Identity Center token.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/using-apps-with-trusted-token-issuer.html
  - id: oauth-not-saml
    text: A customer managed application needs OAuth 2.0 for trusted identity propagation; SAML 2.0 integrations are not supported.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/trustedidentitypropagation-overall-prerequisites.html
  - id: instance-scope
    text: AWS recommends an organization instance; with an account instance, all services reached with the identity must be in the same account as the instance.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/trustedidentitypropagation-overall-prerequisites.html
  - id: simplified
    text: "An instance can turn on a simplified experience: supported downstream services need no Identity Center integration of their own, only the applications users sign in to. SigV4 requests need no OAuth scopes or sts:SetContext, while OAuth bearer token flows still enforce scopes."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/simplified-tip-overview.html
  - id: simplified-launch
    text: "AWS announced the simplified trusted identity propagation experience of IAM Identity Center in November 2026."
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/aws-iam/
  - id: group-lookup
    text: The identity context does not carry group membership; services such as Lake Formation and S3 Access Grants look up the user's groups in the Identity Center directory.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/simplified-tip-overview.html
  - id: access-grants
    text: S3 Access Grants answers a GetDataAccess request that matches a grant with temporary credentials scoped to the granted bucket, prefix or object.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-grants-concepts.html
  - id: lake-filters
    text: Lake Formation data filtering gives column-level, row-level and cell-level security on Data Catalog tables.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html
  - id: quick-documents
    text: When users query AWS Quick knowledge bases, Quick checks permissions for each document or item so that they access only content they may view.
    source: https://docs.aws.amazon.com/quick/latest/userguide/data-access-integrations.html
cards:
  - id: iam-identity-center-039
    q: Analysts share one IAM role to query data, but each request must be authorized by the analyst's own identity and groups. Which IAM Identity Center feature fits?
    a: "Trusted identity propagation.\nThe user's identity travels with the request, so grants go to users and groups instead of only to the role."
    facts: [identity-travels]
  - id: iam-identity-center-040
    q: Auditors must see which workforce user, not only which IAM role, accessed data through an identity-enhanced role session. Where does CloudTrail put it?
    a: "In the `onBehalfOf` element, as the IAM Identity Center user ID.\nNot every AWS service logs that element."
    facts: [on-behalf-of]
  - id: iam-identity-center-041
    q: A custom web application authenticates users with its own OAuth 2.0 authorization server and needs AWS services to authorize each user through IAM Identity Center. What must be set up?
    a: "Add that server as a trusted token issuer.\nThe application exchanges its token for an Identity Center token."
    facts: [token-issuer]
  - id: iam-identity-center-042
    q: Can a customer managed application that integrates with IAM Identity Center only through SAML 2.0 use trusted identity propagation?
    a: "No. It needs OAuth 2.0.\nSAML 2.0 integrations are not supported for this."
    trap: true
    facts: [oauth-not-saml]
  - id: iam-identity-center-043
    q: "An application passes a user's identity to Amazon S3 Access Grants through IAM Identity Center trusted identity propagation. Must it also send the user's group memberships?"
    a: "No. The identity context does not carry them.\nS3 Access Grants looks up the groups in the Identity Center directory and returns temporary credentials for the matching grant."
    trap: true
    facts: [group-lookup, access-grants]
  - id: iam-identity-center-044
    q: Identity Center groups must see different rows and columns of the same Data Catalog table. Which service provides that control?
    a: "AWS Lake Formation.\nIts data filters give row, column and cell-level security; grants can name users and groups."
    facts: [lake-filters, group-lookup]
  - id: iam-identity-center-045
    q: An application holds a context assertion from CreateTokenWithIAM. How does it add the user's identity to an AWS STS role session?
    a: "Call `AssumeRole` and pass the assertion in `ProvidedContexts`."
    facts: [enhanced-session]
  - id: iam-identity-center-046
    q: A team wants trusted identity propagation across services in several AWS accounts. Which IAM Identity Center instance type fits?
    a: "An organization instance.\nAn account instance only reaches services in its own account."
    facts: [instance-scope]
  - id: iam-identity-center-047
    q: What changes when an IAM Identity Center instance turns on the simplified trusted identity propagation experience?
    a: "Supported downstream services need no integration of their own, and SigV4 requests need no OAuth scopes or `sts:SetContext`.\nIt is opt-in, and bearer token flows still enforce scopes."
    facts: [simplified, simplified-launch]
  - id: iam-identity-center-048
    q: An AI assistant built on AWS Quick knowledge bases must not answer a user from documents that user cannot view. What enforces this?
    a: "Quick's permission checks on each document or item at query time."
    facts: [quick-documents]
---
Data services often see only an IAM role, so they cannot tell people apart. Trusted identity propagation adds the signed-in user's identity to the request, and each service authorizes and logs that user.

### How it works

1. Connect the identity source to IAM Identity Center so that users and groups exist there.
2. The user signs in to an application. An application that signs users in outside AWS exchanges its token through a trusted token issuer.
3. The identity context travels with the AWS session to the data service.
4. The service checks grants for the user and their groups, then records the user.

| Approach | Who the service sees | Effort as teams grow |
|---|---|---|
| One IAM role per team | A role and session | More roles and policies |
| Trusted identity propagation | A person and their groups | Grants to existing groups |

Before November 2026, each service in the chain needed its own Identity Center setup. Instances stay in that legacy experience until someone turns on the simplified one.

### Exam cues

- If the question says audit data access by person, think trusted identity propagation, because the user follows the request.
- If the question says grant S3 prefixes to corporate users or groups, think S3 Access Grants, because it issues scoped temporary credentials.
- If the question says row or column restrictions for groups, think Lake Formation, because it filters table data.
- If the question says an application outside AWS with its own OAuth tokens, think trusted token issuer, because Identity Center must exchange the token.

### Remember

- Organization instance recommended; account instances stay within one account.
- OAuth 2.0 works, SAML 2.0 applications do not.
- CloudTrail shows the user in `onBehalfOf`, though not for every service.

> **Trap:** A permission set role alone does not give user-level grants in data services. The service has to support and receive the identity context.
