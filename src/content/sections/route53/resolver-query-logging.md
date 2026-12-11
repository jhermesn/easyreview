---
title: Resolver query logging
level: associate
order: 105
facts:
  - id: rql-scope
    text: Route 53 Resolver query logging records DNS queries from resources in associated VPCs, including
      queries entering through inbound endpoints and recursive queries forwarded through outbound
      endpoints.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-query-logs.html
  - id: rql-destinations
    text: Resolver query logging configurations send logs to Amazon S3, CloudWatch Logs or a Data Firehose
      delivery stream in the same Region as the configuration.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-query-logs.html
  - id: rql-ram
    text: You can share a Resolver query logging configuration across accounts in an organization with AWS
      RAM so multiple accounts log to one central destination.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-query-logs.html
  - id: rql-vs-public
    text: Resolver query logging captures internal VPC and endpoint DNS queries to S3, CloudWatch Logs or
      Firehose, whereas public hosted zone query logging captures queries reaching Route 53 public name
      servers to CloudWatch Logs in us-east-1.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-query-logs.html
cards:
  - id: route53-094
    q: A team needs to log DNS queries made by EC2 instances inside a VPC and queries forwarded through
      Route 53 Resolver endpoints. Which logging feature and destinations fit?
    a: Configure Route 53 Resolver query logging for the VPC. Send logs to Amazon S3, CloudWatch Logs or
      Data Firehose.
    facts:
      - rql-scope
      - rql-destinations
  - id: route53-095
    q: A security team wants every AWS account in an organization to send VPC DNS query logs to one central
      S3 bucket. How can it share the Route 53 Resolver query logging configuration?
    a: Share the Resolver query logging configuration across accounts with AWS RAM.
    facts:
      - rql-ram
      - rql-destinations
  - id: route53-096
    q: A team enabled Route 53 public hosted zone query logging in us-east-1, but queries from EC2 instances
      for external domains do not appear. Why?
    a: Public hosted zone query logging only records queries reaching Route 53 public name servers for that
      zone. Use Resolver query logging for queries originating inside a VPC.
    trap: true
    facts:
      - rql-vs-public
      - rql-scope
---
Route 53 Resolver query logging records DNS queries made by resources inside a virtual private cloud (VPC) and queries passing through Resolver endpoints. It helps audit internal name resolution, troubleshoot DNS failures and review Route 53 Resolver DNS Firewall alerts.

### How it works

1. Create a Resolver query logging configuration in the target Region and choose a destination: an Amazon S3 bucket, a CloudWatch Logs log group or a Data Firehose delivery stream in that Region.
2. Associate the logging configuration with one or more VPCs in that Region. Route 53 logs queries from VPC resources, on-premises queries entering through inbound Resolver endpoints and recursive queries forwarded through outbound endpoints.
3. To centralize logging across accounts, share the Resolver query logging configuration with other accounts in your organization using AWS Resource Access Manager (AWS RAM).

| Feature | Resolver query logging | Public hosted zone query logging |
|---|---|---|
| Queries captured | VPC resources and Resolver endpoints | Queries reaching Route 53 public name servers |
| Destinations | S3, CloudWatch Logs, Data Firehose | CloudWatch Logs only |
| Region requirement | Same Region as configuration and VPC | `us-east-1` |
| Multi-account sharing | Shareable via AWS RAM | Configured per hosted zone |

### Exam cues

- If the question says log DNS queries from EC2 instances inside a VPC or through Resolver endpoints, think Resolver query logging, because public hosted zone query logging only records queries reaching Route 53 public name servers.
- If the question says centralize VPC DNS logs across multiple accounts, think sharing a Resolver query logging configuration with AWS RAM, because recipients can associate their VPCs with the shared configuration.

### Remember

- Resolver query logging destinations: Amazon S3, CloudWatch Logs, Data Firehose (in the configuration Region).
- Captures VPC resource queries, inbound endpoint queries, outbound endpoint queries and DNS Firewall matches.
- Shareable across accounts with AWS RAM.

> **Trap:** Public hosted zone query logging does not record outbound DNS lookups from VPC resources to external domains. Use Resolver query logging for VPC and endpoint traffic.
