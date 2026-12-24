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
  - id: jvm-block
    text: "When JVMMemoryPressure stays above 92% for 30 minutes, OpenSearch Service blocks writes with a ClusterBlockException; the block ends once the metric is at 88% or lower for five minutes."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/handling-errors.html
  - id: jvm-fix
    text: "To lower JVM memory pressure, delete old or unused indexes so there are fewer shards, clear the field data cache, scale the domain, and avoid aggregating on text fields."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/handling-errors.html
  - id: dashboards-vpc
    text: "Users need network access to the VPC to open the Dashboards of a VPC domain, for example through a VPN, a transit gateway or a proxy server."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/vpc.html
  - id: policy-types
    text: "A domain accepts resource-based policies (the domain access policy) and identity-based policies on users and roles; an IP-based policy is a resource-based policy with an anonymous principal and an IP condition."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ac.html
  - id: policy-deny
    text: "An explicit deny in either the domain access policy or the identity-based policy denies the request."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ac.html
  - id: replica-reads
    text: "A search goes to the primary or a replica of each shard, so more replicas add read capacity as well as redundancy."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp.html
  - id: replica-node
    text: "A primary shard and its replicas are placed on different data nodes."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp.html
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
  - id: opensearch-057
    q: "An Amazon OpenSearch Service domain suddenly rejects writes with `ClusterBlockException`, and `JVMMemoryPressure` has been above 92% for half an hour. What lowers the pressure?"
    a: "**Fewer shards or more heap**: delete old or unused indexes, clear the field data cache or scale the domain.\nWrites resume after the metric stays at 88% or lower for five minutes."
    facts: [jvm-block, jvm-fix]
  - id: opensearch-058
    q: "Dashboards of an Amazon OpenSearch Service domain in a VPC use Amazon Cognito sign-in. Does that setup alone let people open Dashboards from outside the VPC?"
    a: "No. Cognito signs the user in, but the browser still needs a **network path into the VPC**.\nUse a VPN, a transit gateway or a proxy server."
    trap: true
    facts: [dashboards-vpc, dashboards-cognito]
  - id: opensearch-059
    q: "Searches on a read-heavy Amazon OpenSearch Service index are slow, and the data nodes have free disk. Which index setting can help without a reindex?"
    a: "Raise **`number_of_replicas`**.\nEach search can use a primary or a replica, so extra replicas add read capacity and redundancy. They also use more storage."
    facts: [replica-reads, replica-node]
  - id: opensearch-060
    q: "An IAM role may call an Amazon OpenSearch Service domain, but the domain access policy explicitly denies that role. Which policy wins?"
    a: "The **deny**.\nAn explicit deny in the domain access policy or in the identity-based policy blocks the request."
    facts: [policy-types, policy-deny]
---
Amazon OpenSearch Service operations include maintaining master elections, choosing data-node placement and configuring sign-in to OpenSearch Dashboards.

### How it works

1. Use three dedicated master nodes to retain the quorum, the required group of nodes for a master election, after one node fails.
2. A Multi-AZ domain without standby supports four data nodes distributed across two Availability Zones.
3. For Cognito authentication to OpenSearch Dashboards, configure a user pool, an identity pool and an IAM role.
4. For Active Directory Federation Services (AD FS), configure direct SAML authentication to OpenSearch Dashboards.
5. For the Dashboards of a VPC domain, also give users a network path into the VPC.
6. Watch `JVMMemoryPressure`. The service blocks writes when it stays too high.

### Exam cues

- If the question says federate corporate identities to OpenSearch Dashboards, think SAML authentication, because an IP-based policy only restricts network sources.

- If the question says preserve the master quorum after one node fails, think three dedicated master nodes, because two do not retain quorum after a failure.
- If the question says distribute four data nodes across two Availability Zones, think Multi-AZ without standby, because that configuration supports this placement.
- If the question says configure Cognito sign-in to OpenSearch Dashboards, think a user pool, identity pool and IAM role, because the integration uses all three.
- If the question says sign in to OpenSearch Dashboards with AD FS, think direct SAML authentication, because AD FS is a supported provider.
- If the question says `ClusterBlockException` with high JVM memory pressure, think fewer shards or a larger domain, because the service blocks writes to protect the cluster.
- If the question says users outside the VPC cannot open Dashboards, think VPN, transit gateway or proxy, because sign-in settings do not create a network path.
- If the question says many searches and few writes, think more replicas, because a replica can answer a search in place of the primary.

### Remember

- Three dedicated masters retain election quorum after one failure; two do not.
- Cognito authentication uses both pool types and an IAM role.
- JVM memory pressure: writes blocked above 92% for 30 minutes, released at 88% or lower for five minutes.
- An explicit deny in the domain policy or the identity policy wins.

> **Trap:** Two dedicated master nodes cannot retain the quorum needed to elect a master after one fails.
