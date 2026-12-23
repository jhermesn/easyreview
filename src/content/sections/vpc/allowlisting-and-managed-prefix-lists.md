---
title: Fixed egress addresses, prefix lists and allowlists
level: associate
order: 250
facts:
  - id: nat-eip
    text: "A public NAT gateway sends traffic to the internet with its Elastic IP address as the source, so a destination can allow that one address."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-scenarios.html
  - id: sg-source
    text: "A database security group can name another security group as the source, which allows connections from the resources in that group."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.RDSSecurityGroups.html
  - id: pl-quota
    text: "A customer-managed prefix list has a maximum number of entries, and that maximum counts against the rule quota of each resource that references it."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/managed-prefix-lists.html
  - id: pl-scope
    text: "A customer-managed prefix list holds only IPv4 or only IPv6 entries and applies to the Region where it was created. Each change creates a new version, and references use the latest one."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/managed-prefix-lists.html
  - id: aws-pl
    text: "AWS-managed prefix lists cover services such as S3, DynamoDB and CloudFront origin-facing servers. They cannot be modified, and some count as many rules."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-aws-managed-prefix-lists.html
  - id: ip-ranges
    text: "AWS publishes IP ranges by service and Region in ip-ranges.json. Addresses you bring with BYOIP are not in the file."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/aws-ip-ranges.html
  - id: sns
    text: "Subscribers of the AmazonIpSpaceChanged SNS topic in us-east-1 are notified when the AWS IP ranges change."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/subscribe-notifications.html
  - id: firehose
    text: "For Data Firehose to deliver to a Redshift cluster in a VPC, the cluster must be publicly accessible and allow the Firehose CIDR block of the Region."
    source: https://docs.aws.amazon.com/firehose/latest/dev/controlling-access.html
  - id: quick-range
    text: "AWS Quick lists, for each Region, an IP address range that it uses to connect to data sources."
    source: https://docs.aws.amazon.com/quick/latest/userguide/regions.html
  - id: quick-vpc
    text: "With a VPC connection, AWS Quick reaches data through network interfaces inside your VPC."
    source: https://docs.aws.amazon.com/quicksight/latest/user/working-with-aws-vpc.html
  - id: source-ip
    text: "aws:SourceIp is absent from the request context when the request uses a VPC endpoint. aws:SourceVpce and aws:SourceVpc are present only for such requests."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html
cards:
  - id: vpc-238
    q: A partner firewall must allow requests from instances in private Amazon VPC subnets, and instances are replaced often. What gives a stable source address?
    a: "Route them through a public NAT gateway and allow its Elastic IP.\nWith NAT gateways in several zones, the partner allows each one's address."
    facts: [nat-eip]
  - id: vpc-239
    q: Application instances in an Auto Scaling group connect to an Amazon RDS database in the VPC. What should the database security group allow as source?
    a: "The application's security group.\nNew instances in that group are allowed without editing addresses."
    facts: [sg-source]
  - id: vpc-240
    q: A VPC security group rule cannot be added after referencing a prefix list that holds only 3 CIDRs. Why can a short list use much of the rule quota?
    a: "The list's maximum entries count, not the entries in use."
    trap: true
    facts: [pl-quota]
  - id: vpc-241
    q: A team wants one customer-managed VPC prefix list for both its IPv4 and IPv6 ranges, in two Regions. How many lists are needed?
    a: "Four.\nA list holds one address family and applies to one Region."
    facts: [pl-scope]
  - id: vpc-242
    q: A company must update its own on-premises firewall whenever AWS service IP ranges change. What can trigger the update?
    a: "A Lambda function subscribed to the `AmazonIpSpaceChanged` SNS topic.\nIt reads `ip-ranges.json` and applies the new ranges."
    facts: [sns, ip-ranges]
  - id: vpc-243
    q: Amazon Data Firehose cannot connect to a Redshift cluster in a VPC private subnet. What does this delivery path require?
    a: "A publicly accessible cluster that allows the Regional Firehose CIDR block.\nAllowing only your own VPC ranges does not admit Firehose."
    facts: [firehose]
  - id: vpc-244
    q: AWS Quick must query a database that has no public access in a VPC. Should the team allow the Quick public IP range?
    a: "No. Create a Quick VPC connection.\nQuick then reaches the database through interfaces in the VPC."
    trap: true
    facts: [quick-vpc, quick-range]
  - id: vpc-245
    q: A policy allows requests only from a company's public IP range with `aws:SourceIp`. Requests sent through a VPC endpoint now fail. Which condition should allow them?
    a: "`aws:SourceVpce` or `aws:SourceVpc`.\n`aws:SourceIp` is not present for requests through an endpoint."
    trap: true
    facts: [source-ip]
---

Many systems decide who may connect by address. The goal is to give them a few stable addresses or a maintained list, or to replace the address check with an identity of the network path.

### How it works

1. Give private workloads a fixed exit through a NAT gateway with an Elastic IP.
2. Inside a VPC, allow security groups rather than addresses.
3. Group your own ranges in a prefix list and use AWS-managed lists for AWS services.
4. Follow `ip-ranges.json` for systems that cannot use prefix lists.

| Who connects | Allow |
|---|---|
| Your private instances to a partner | NAT gateway Elastic IPs |
| Your instances to your database | Security group |
| A managed service over public addresses | Its Regional range |
| Requests through a VPC endpoint | `aws:SourceVpce` or `aws:SourceVpc` |

### Exam cues

- If the question says a partner needs a fixed source address, think NAT gateway Elastic IP.
- If the question says keep CIDR rules consistent across accounts, think shared customer-managed prefix list.
- If the question says react to AWS range changes, think the SNS topic plus Lambda.

### Remember

- Prefix list maximum entries count against quotas.
- One address family and one Region per customer list.
- SNS topic `AmazonIpSpaceChanged` is in `us-east-1`.
- `aws:SourceIp` is absent through VPC endpoints.

> **Trap:** An IP range published by a managed service is for its public path. A private connection from the service into the VPC is a different setup.
