---
title: Log ingestion, search, and dashboards
level: associate
order: 10
facts:
  - id: search-purpose
    text: OpenSearch Service manages OpenSearch clusters for search and analytics, including log analytics and application monitoring.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html#what-is
  - id: search-domain
    text: An OpenSearch Service domain is a cluster with specified settings, instance types, instance counts, and storage.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html#what-is
  - id: search-dashboards
    text: OpenSearch Dashboards visualizes data in OpenSearch Service.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html#what-is-features
  - id: search-index
    text: An OpenSearch index is comparable to a database table, with documents as rows and fields as columns.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp.html#bp-sharding-strategy
  - id: search-subscription
    text: A CloudWatch Logs subscription filter can send matching log events to an OpenSearch Service domain in near real time.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_OpenSearch_Stream.html#CWL_OpenSearch_Stream
  - id: search-standard
    text: CloudWatch Logs subscriptions support only Standard class log groups.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Subscriptions.html#Subscriptions
  - id: search-role
    text: The CloudWatch console's OpenSearch subscription setup requires a Lambda execution role with access to the domain; a VPC domain also requires the AWSLambdaVPCAccessExecutionRole policy.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_OpenSearch_Stream.html#CWL_OpenSearch_LG
  - id: search-network
    text: An OpenSearch Service domain can use public or VPC access, but its access type cannot be changed after creation.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_OpenSearch_Stream.html#CWL_OpenSearch_Domain
  - id: search-vpc
    text: A VPC is a logically isolated virtual network in which AWS resources can run.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html#what-is-amazon-vpc
  - id: search-cloudwatch-firehose
    text: Firehose does not support delivering CloudWatch Logs to an OpenSearch Service destination because CloudWatch combines multiple log events in one Firehose record.
    source: https://docs.aws.amazon.com/firehose/latest/dev/writing-with-cloudwatch-logs.html#writing-with-cloudwatch-logs
  - id: search-athena
    text: Athena runs interactive SQL queries directly against data stored in S3.
    source: https://docs.aws.amazon.com/athena/latest/ug/what-is.html#what-is
  - id: serverless
    text: "OpenSearch Serverless collections scale compute automatically, suit infrequent or unpredictable workloads, and are always encrypted."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless.html#serverless
  - id: ddb-ingestion
    text: "An OpenSearch Ingestion pipeline can stream DynamoDB table changes into OpenSearch, with or without an initial full snapshot, to add search over DynamoDB data."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/configure-client-ddb.html#configure-client-ddb
  - id: grafana-data-source
    text: Amazon Managed Grafana can query and visualize OpenSearch data by adding OpenSearch as a data source.
    source: https://docs.aws.amazon.com/grafana/latest/userguide/using-opensearch-in-AMG.html
  - id: ism-delete
    text: OpenSearch Index State Management (ISM) lets you define a policy that automatically deletes indexes once they reach a configured age.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ism.html
  - id: vpc-access-controls
    text: "An Amazon OpenSearch Service VPC domain requires network connectivity to its VPC and security-group access; its domain access policy and any fine-grained access controls also govern requests."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/vpc.html#vpc-security
  - id: public-domain-policy
    text: "Amazon OpenSearch Service public domains can restrict access through IP-based domain policies; VPC domains use security groups for IP restrictions."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ac.html#ac-types-ip
  - id: vpc-node-interfaces
    text: "In a VPC domain without dedicated coordinator nodes, Amazon OpenSearch Service creates an elastic network interface with a private subnet IP address for each data node; with dedicated coordinators, the interfaces attach to those nodes instead."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/vpc.html#vpc-architecture
  - id: sql-query
    text: "Amazon OpenSearch Service supports SQL queries over indexed data; SQL Workbench in OpenSearch Dashboards lets users run queries interactively and inspect their results."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/sql-support.html#workbench
  - id: dashboards-cognito
    text: "OpenSearch Dashboards supports Amazon Cognito authentication using a user pool, an identity pool and an IAM role."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/cognito-auth.html
  - id: dashboards-saml
    text: "OpenSearch Dashboards supports direct SAML authentication with providers including Active Directory Federation Services."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/saml.html
  - id: master-quorum
    text: "Three dedicated master nodes in OpenSearch Service retain the quorum needed to elect a master after one fails; two do not."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-dedicatedmasternodes.html
  - id: multi-az-four
    text: "OpenSearch Service supports distributing four data nodes across two Availability Zones in a Multi-AZ domain without standby."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-multiaz.html
diagrams:
  - id: opensearch-log-flow
    title: Search CloudWatch logs
    width: 800
    height: 150
    nodes:
      - { id: logs, label: CloudWatch Logs, x: 25, y: 35, w: 190, h: 72, tone: mgmt, icon: res-cloudwatch-logs }
      - { id: domain, label: OpenSearch, x: 305, y: 35, w: 190, h: 72, tone: integration, icon: opensearch-service }
      - { id: dashboards, label: Dashboards, x: 585, y: 35, w: 190, h: 72, tone: integration, icon: opensearch-service }
    edges:
      - { from: logs, to: domain, step: 1 }
      - { from: domain, to: dashboards, step: 2 }
    steps:
      - A subscription filter sends matching log events to the domain.
      - OpenSearch Dashboards visualizes data in the domain.
cards:
  - id: opensearch-001
    q: A team needs interactive search and dashboards for CloudWatch application logs. What AWS service and ingestion path fit?
    a: "OpenSearch Service and OpenSearch Dashboards. Use a CloudWatch Logs subscription filter for a Standard class log group."
    facts: [search-purpose, search-dashboards, search-subscription, search-standard]
  - id: opensearch-002
    q: A team wants to send CloudWatch Logs through Firehose directly to an OpenSearch Service destination. Is this supported?
    a: "No. Firehose does not support that CloudWatch Logs destination path; use the OpenSearch subscription filter."
    facts: [search-cloudwatch-firehose, search-subscription]
    trap: true
  - id: opensearch-006
    q: A team wants to query archived logs directly in S3 using SQL rather than operate a search cluster. Which AWS service fits?
    a: "Amazon Athena. It runs interactive SQL queries directly against data in S3."
    facts: [search-athena]
  - id: opensearch-007
    q: Can an existing OpenSearch Service domain switch from public access to VPC access?
    a: "No. Choose the access type when creating the domain; it cannot be changed afterward."
    facts: [search-network]
    trap: true
  - id: opensearch-008
    q: "A team wants to analyze CloudWatch log events in Amazon OpenSearch Service as they arrive. What can send matching events to the domain?"
    a: "A CloudWatch Logs subscription filter can send matching events to the OpenSearch Service domain in near real time."
    facts: [search-subscription]
  - id: opensearch-011
    q: How can Amazon Managed Grafana query and visualize data stored in OpenSearch?
    a: Add OpenSearch as a data source in the Grafana workspace.
    facts: [grafana-data-source]
  - id: opensearch-012
    q: How can Amazon OpenSearch Service automatically delete log indexes after a retention period?
    a: Attach an Index State Management (ISM) policy that transitions indexes to a delete state after the specified age.
    facts: [ism-delete]
  - id: opensearch-013
    q: "A client has a permitted IAM identity but cannot reach an Amazon OpenSearch Service VPC domain. Which access layers should the team check?"
    a: "VPC connectivity and security-group rules, then the domain access policy and any fine-grained access controls."
    facts: [vpc-access-controls]
  - id: opensearch-014
    q: "A public Amazon OpenSearch Service domain must accept requests only from approved IP ranges. Which access control fits?"
    a: "An IP-based domain access policy. For VPC domains, use security groups for IP restrictions."
    facts: [public-domain-policy]
  - id: opensearch-015
    q: "A team needs log search and analytics for an infrequent, unpredictable workload without manually sizing cluster nodes. Which Amazon OpenSearch option fits?"
    a: "Amazon OpenSearch Serverless collections.\nThey scale compute automatically for infrequent or unpredictable workloads and are always encrypted."
    facts: [serverless]
  - id: opensearch-016
    q: "Security analysts already store logs in Amazon OpenSearch Service and want to investigate them interactively using SQL. Which interface fits?"
    a: "SQL Workbench in OpenSearch Dashboards. It runs on-demand SQL queries against the indexed data and displays the results."
    facts: [sql-query]
  - id: opensearch-017
    q: "What resources does Amazon OpenSearch Service need for Cognito authentication to OpenSearch Dashboards?"
    a: "A Cognito user pool, an identity pool and an IAM role."
    facts: [dashboards-cognito]
  - id: opensearch-018
    q: "How can users sign in to OpenSearch Dashboards with Active Directory Federation Services?"
    a: "Configure direct SAML authentication with the identity provider."
    facts: [dashboards-saml]
  - id: opensearch-019
    q: "Why does Amazon OpenSearch Service recommend three dedicated master nodes rather than two?"
    a: "Three retain a quorum after one node fails, allowing a new master election."
    facts: [master-quorum]
  - id: opensearch-020
    q: "Can an Amazon OpenSearch Service domain distribute four data nodes across two Availability Zones?"
    a: "Yes, in a Multi-AZ domain without standby."
    facts: [multi-az-four]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [opensearch-015]
---

Amazon OpenSearch Service manages search and analytics clusters for workloads such as application log analysis. OpenSearch Dashboards visualizes the data.

### How it works

1. Create a domain, the managed cluster that stores and searches data. Choose public access or access through a virtual private cloud (VPC), a logically isolated virtual network.
2. For CloudWatch Logs, create an OpenSearch subscription filter on a Standard class log group. The filter selects matching events for near-real-time delivery to the domain. The console setup requires a Lambda execution role with domain access; a VPC domain also needs the AWSLambdaVPCAccessExecutionRole policy.
3. Use OpenSearch Dashboards to visualize the data. An index is like a database table, with documents as rows.
4. Use Index State Management (ISM) policies to automate index lifecycle actions, such as deleting indexes after a set age.

### Exam cues

- If the question says use Cognito to authenticate OpenSearch Dashboards users, think a user pool, identity pool and IAM role, because the integration needs all three.
- If the question says federate OpenSearch Dashboards with AD FS, think direct SAML authentication, because AD FS is a supported identity provider.
- If the question says preserve an OpenSearch master quorum after one failure, think three dedicated master nodes, because two cannot retain quorum after a failure.
- If the question says distribute four OpenSearch data nodes across two Availability Zones, think Multi-AZ without standby, because that configuration supports it.

- If the question says visualize OpenSearch logs in Managed Grafana, think an OpenSearch data source, because Grafana queries the configured data source.
- If the question says automatically delete old OpenSearch indexes after a retention period, think an Index State Management (ISM) policy, because ISM automates age-based index deletion.
- If the question says search application logs and build dashboards, think OpenSearch Service and OpenSearch Dashboards, because they provide log analytics and visualization.
- If the question says stream a CloudWatch log group into OpenSearch, think an OpenSearch subscription filter, because it sends matching events to the domain.
- If the question says query archived files directly in S3 using SQL, think Athena, because it queries S3 data without an OpenSearch domain.
- If the question says deliver CloudWatch Logs to OpenSearch through Firehose, think the OpenSearch subscription filter, because Firehose does not support that CloudWatch Logs destination path.

### Remember

- OpenSearch Service supports SQL over its indexed data; SQL Workbench in OpenSearch Dashboards provides an interactive query interface.

- VPC domain access requires VPC connectivity and security-group access, with domain policies and any fine-grained controls also applying.
- Public domains can use IP-based domain policies; VPC domains use security groups for IP restrictions.
- Each VPC domain data node has an elastic network interface with a private subnet IP.

- Subscriptions require the Standard log class.
- Public or VPC domain access cannot be changed after domain creation.

> **Trap:** Firehose supports OpenSearch destinations, but not delivery of CloudWatch Logs to those destinations. CloudWatch combines multiple log events in a single Firehose record.
