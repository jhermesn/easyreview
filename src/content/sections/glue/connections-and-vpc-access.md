---
title: "Connections and VPC access"
level: associate
order: 90
facts:
  - id: connection
    text: "A Glue connection is a reusable Data Catalog object holding endpoint, authentication and VPC properties; jobs and crawlers can use the same connection."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-connections.html
  - id: interfaces
    text: "Glue attaches an elastic network interface to the selected VPC subnet and associates the connection security groups with it."
    source: https://docs.aws.amazon.com/glue/latest/dg/connection-properties.html
  - id: self-rule
    text: "Glue components need a self-referencing inbound security group rule for all TCP ports so they can communicate without opening the group to every network."
    source: https://docs.aws.amazon.com/glue/latest/dg/setup-vpc-for-glue-access.html
  - id: egress
    text: "With restricted outbound rules, the documented setup permits all TCP to the same security group and HTTPS to the S3 gateway endpoint managed prefix list."
    source: https://docs.aws.amazon.com/glue/latest/dg/setup-vpc-for-glue-access.html
  - id: s3-route
    text: "An S3 gateway endpoint gives Glue private access to regional S3 without requiring an internet gateway or NAT; endpoint policies control S3 access."
    source: https://docs.aws.amazon.com/glue/latest/dg/vpc-endpoints-s3.html
  - id: external
    text: "The documented setup for JDBC sources outside AWS uses NAT with separate public connectivity and private Glue processing subnets."
    source: https://docs.aws.amazon.com/glue/latest/dg/connection-properties.html
  - id: addresses
    text: "VPC job subnets need adequate IP addresses; if exhaustion occurs after the driver starts while executors are provisioned, the job fails rather than entering the queue."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-job.html
  - id: secret
    text: "AWS recommends referencing Secrets Manager for connection credentials instead of supplying a username and password directly."
    source: https://docs.aws.amazon.com/glue/latest/dg/connection-properties.html
  - id: tls
    text: "Require SSL connection makes a supported Glue connection fail if a trusted SSL connection cannot be established; a custom root certificate can be supplied from S3."
    source: https://docs.aws.amazon.com/glue/latest/dg/connection-properties.html
  - id: driver
    text: "A crawler JDBC connection can specify a custom driver class and an S3 path to its JAR; this does not make every feature of that driver available."
    source: https://docs.aws.amazon.com/glue/latest/dg/connection-properties.html
  - id: test
    text: "Test connection uses the stored connection parameters and a selected role with data-store permissions to check access and report errors."
    source: https://docs.aws.amazon.com/glue/latest/dg/console-test-connections.html
  - id: private-ip
    text: "Glue network interfaces get private IP addresses from the subnet and no public IP addresses."
    source: https://docs.aws.amazon.com/glue/latest/dg/start-connecting.html
  - id: native-types
    text: "Glue for Spark has built-in connection types for third-party warehouses such as Google BigQuery, Snowflake and Teradata Vantage, next to those for AWS stores."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-connect.html
  - id: native-secret
    text: "Glue 4.0 or later can read from and write to BigQuery through a Glue connection whose credentials are in Secrets Manager."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-connect-bigquery-home.html
cards:
  - id: glue-072
    q: "An AWS Glue job and crawler access the same database. Must each define its own connection?"
    a: "No. A connection is reusable across jobs and crawlers."
    facts: ["connection"]
  - id: glue-073
    q: "AWS Glue workers in a VPC cannot communicate with one another. Which inbound security group rule is documented?"
    a: "All TCP from the same security group. The self-reference restricts the source to group members."
    facts: ["self-rule"]
  - id: glue-074
    q: "An AWS Glue VPC job must read regional S3 without public internet routing. What network feature fits?"
    a: "An S3 gateway endpoint with appropriate endpoint policy and routing. NAT is unnecessary for that S3 path."
    facts: ["s3-route"]
  - id: glue-075
    q: "An AWS Glue job in a private subnet must access an external JDBC endpoint through the internet. Which documented network setup fits?"
    a: "NAT connectivity through a public subnet, with Glue processing in a private subnet."
    facts: ["external"]
  - id: glue-076
    q: "An AWS Glue VPC job exhausts subnet IPs after its driver starts. Will job queuing necessarily save the run?"
    a: "No. Exhaustion during executor provisioning fails the job. Provide adequate subnet addresses."
    facts: ["addresses"]
    trap: true
  - id: glue-077
    q: "Where should an AWS Glue connection keep its database credentials instead of embedding them directly?"
    a: "AWS Secrets Manager, referenced by the connection."
    facts: ["secret"]
  - id: glue-078
    q: "An AWS Glue connection requires SSL but cannot establish a trusted connection. Does Glue continue without SSL?"
    a: "No. The supported job or crawler connection fails."
    facts: ["tls"]
    trap: true
  - id: glue-079
    q: "An AWS Glue crawler needs a custom JDBC driver. What connection properties supply it?"
    a: "The custom driver class and an S3 path to its JAR. Only documented connection features remain available."
    facts: ["driver"]
  - id: glue-080
    q: "Which identity does the AWS Glue Test connection operation use to check data-store access?"
    a: "The role selected in the test dialog. It must have data-store permissions."
    facts: ["test"]
  - id: glue-111
    q: "An AWS Glue job runs in a public subnet with an internet gateway. Do its network interfaces get public IP addresses to reach the internet?"
    a: "No. They get only private addresses, so internet access needs a NAT path from a private subnet."
    facts: ["private-ip", "external"]
    trap: true
  - id: glue-133
    q: "An AWS Glue Spark job must load tables from Snowflake, Teradata or Google BigQuery. What is the simplest way to connect?"
    a: "The built-in Glue connection type for that warehouse, with credentials in AWS Secrets Manager.\nA custom JDBC driver is for sources Glue does not support natively."
    facts: [native-types, native-secret]
---
AWS Glue connections combine data-store properties with the network configuration used to reach them. Successful authentication also depends on routes, security groups and enough subnet addresses.

### How it works

1. Create a connection with the endpoint, authentication method and VPC settings. Reference a Secrets Manager secret for credentials.
2. Allow Glue components to communicate through a self-referencing TCP security group rule. Ensure outbound access to required destinations.
3. Provide an S3 gateway endpoint for private regional S3 access, or NAT connectivity for documented external JDBC access.
4. Test the connection with a role that can access the data store before using it in a job or crawler.

For Google BigQuery, Snowflake and Teradata, pick the built-in connection type before you look for a driver. Other databases use JDBC.

| Requirement | Configuration | Boundary |
|---|---|---|
| Glue component communication | Self-referencing all-TCP rule | Restricts source to the group |
| Private regional S3 access | S3 gateway endpoint | Endpoint policy still controls access |
| External JDBC internet access | NAT connectivity | Glue processing stays in private subnets |
| Trusted database transport | Require SSL | Failure does not fall back to untrusted transport |

### Exam cues

- If the question says workers cannot communicate, think the self-referencing rule, because Glue components need TCP access to one another.
- If the question says private access to regional S3, think a gateway endpoint, because the route stays within the AWS network.
- If the question says executor startup fails despite job queuing, check IP availability, because post-driver address exhaustion fails the run.
- If the question says read from another vendor's warehouse with the least effort, think a built-in Glue connection type, because no custom code or driver is needed.

### Remember

- Connections are reusable by jobs and crawlers.
- Glue interfaces have private addresses only.
- Restricted egress needs TCP to the group and HTTPS to the S3 endpoint prefix list in the documented setup.
- Test connection uses the selected role.
- Custom JDBC drivers for crawlers are supplied as an S3 JAR path and class name.

> **Trap:** A connection object does not create all the required network paths. Authentication settings and reachable endpoints must both be correct.
