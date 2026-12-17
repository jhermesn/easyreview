---
title: OpenSearch operations and troubleshooting
level: associate
order: 30
facts:
  - id: master-quorum
    text: "Three dedicated master nodes in OpenSearch Service retain the quorum needed to elect a master after one fails; two do not."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-dedicatedmasternodes.html
  - id: multi-az-four
    text: "OpenSearch Service supports distributing four data nodes across two Availability Zones in a Multi-AZ domain without standby."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-multiaz.html
  - id: dashboards-cognito
    text: "OpenSearch Dashboards supports Amazon Cognito authentication using a user pool, an identity pool and an IAM role."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/cognito-auth.html
  - id: dashboards-saml
    text: "OpenSearch Dashboards supports direct SAML authentication with providers including Active Directory Federation Services."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/saml.html
  - id: ip-domain-policy
    text: An IP-based OpenSearch Service domain policy restricts access by IP address or CIDR block.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ac.html
cards:
  - id: opensearch-021
    q: Does an IP-based Amazon OpenSearch Service domain policy provide corporate identity federation?
    a: No. It restricts network source addresses. Use an identity provider for federated sign-in.
    facts: [ip-domain-policy, dashboards-saml]
  - id: opensearch-019
    q: "Why does Amazon OpenSearch Service recommend three dedicated master nodes rather than two?"
    a: "Three retain a quorum after one node fails, allowing a new master election."
    facts: [master-quorum]
  - id: opensearch-020
    q: "Can an Amazon OpenSearch Service domain distribute four data nodes across two Availability Zones?"
    a: "Yes, in a Multi-AZ domain without standby."
    facts: [multi-az-four]
  - id: opensearch-017
    q: "What resources does Amazon OpenSearch Service need for Cognito authentication to OpenSearch Dashboards?"
    a: "A Cognito user pool, an identity pool and an IAM role."
    facts: [dashboards-cognito]
  - id: opensearch-018
    q: "How can users sign in to OpenSearch Dashboards with Active Directory Federation Services?"
    a: "Configure direct SAML authentication with the identity provider."
    facts: [dashboards-saml]
---
Amazon OpenSearch Service operations include maintaining master elections, choosing data-node placement and configuring sign-in to OpenSearch Dashboards.

### How it works

1. Use three dedicated master nodes to retain the quorum, the required group of nodes for a master election, after one node fails.
2. A Multi-AZ domain without standby supports four data nodes distributed across two Availability Zones.
3. For Cognito authentication to OpenSearch Dashboards, configure a user pool, an identity pool and an IAM role.
4. For Active Directory Federation Services (AD FS), configure direct SAML authentication to OpenSearch Dashboards.

### Exam cues

- If the question says federate corporate identities to OpenSearch Dashboards, think SAML authentication, because an IP-based policy only restricts network sources.

- If the question says preserve the master quorum after one node fails, think three dedicated master nodes, because two do not retain quorum after a failure.
- If the question says distribute four data nodes across two Availability Zones, think Multi-AZ without standby, because that configuration supports this placement.
- If the question says configure Cognito sign-in to OpenSearch Dashboards, think a user pool, identity pool and IAM role, because the integration uses all three.
- If the question says sign in to OpenSearch Dashboards with AD FS, think direct SAML authentication, because AD FS is a supported provider.

### Remember

- Three dedicated masters retain election quorum after one failure; two do not.
- Cognito authentication uses both pool types and an IAM role.

> **Trap:** Two dedicated master nodes cannot retain the quorum needed to elect a master after one fails.
