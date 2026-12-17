---
title: Application access and Regions
level: associate
order: 30
facts:
  - id: sharing
    text: Applications are private by default and can be shared with specific accounts, an AWS organization or everyone.
    source: https://docs.aws.amazon.com/serverlessrepo/latest/devguide/serverlessrepo-how-to-publish.html#share-application
  - id: regions
    text: Private and privately shared applications are available only in their creation Region; public applications are available in all AWS Regions.
    source: https://docs.aws.amazon.com/serverlessrepo/latest/devguide/serverlessrepo-publishing-applications.html#serverlessrepo-publishing-applications
cards:
  - id: serverless-application-repository-002
    q: A team publishes an application to AWS Serverless Application Repository but has not configured sharing. Who can deploy it?
    a: The publishing account. Applications are private by default.
    facts: [sharing]
  - id: serverless-application-repository-003
    q: A company wants to share an AWS Serverless Application Repository application only with its organization. What should the publisher configure?
    a: Privately share the application with the AWS organization.
    facts: [sharing]
  - id: serverless-application-repository-004
    q: Can a privately shared AWS Serverless Application Repository application be deployed in a different Region from its creation Region?
    a: No. Private and privately shared applications are available only in their creation Region.
    facts: [regions]
    trap: true
---
AWS Serverless Application Repository controls who can deploy an application and where it is available. Check access and Region separately: sharing determines who can use an application, while its sharing type determines its regional availability.

### How it works

1. Applications are private by default, so only the publishing account can deploy an application that has not been shared.
2. A publisher can privately share an application with specific AWS accounts or an AWS organization, or make it public for everyone.
3. Private and privately shared applications are available only in the Region where they were created. Public applications are available in all AWS Regions.

### Exam cues

- If the question says an application was published without sharing, think the publishing account, because applications are private by default.
- If the question says only members of an AWS organization should deploy an application, think private sharing with that organization.
- If the question says a privately shared application must be deployed in another Region, think no, because private and privately shared applications are limited to their creation Region.

### Remember

- Applications are private by default.
- Private and privately shared applications stay in their creation Region.

> **Trap:** Private sharing does not make an application available in other Regions.
