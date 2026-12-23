---
title: What to replatform and what blocks it
level: professional
order: 90
facts:
  - id: replatform
    text: Replatforming adds some optimization during the move, such as using a managed service, upgrading the operating system, moving from Windows to Linux to cut cost, or containerizing.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html#replatform
  - id: dbchoice
    text: Use Amazon RDS to have database and operating system fully managed, RDS Custom when dependent applications need administrative rights to both, and self-managed EC2 when you want full management responsibility.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-custom.html
  - id: sqllimits
    text: Amazon RDS for SQL Server gives no sysadmin role, no operating system control and no FILESTREAM; RDS Custom and SQL Server on EC2 do.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-sql-server/comparison.html
  - id: oracle
    text: Support for the Oracle edition of Amazon RDS Custom ends on March 31, 2027.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/RDS-Custom-for-Oracle-end-of-support.html
  - id: aurora
    text: Amazon Aurora is a managed relational engine compatible with MySQL and PostgreSQL, so existing code, tools and applications for those engines can be used with it.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html
  - id: beanstalk
    text: AWS Elastic Beanstalk takes a web application on a supported platform or Docker and provisions compute, load balancing, health monitoring and scaling.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html
  - id: fargate
    text: AWS Fargate runs Amazon ECS containers without you managing servers or clusters of EC2 instances.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html
  - id: eks
    text: Amazon EKS is a fully managed Kubernetes service that takes away the complexity of operating Kubernetes clusters.
    source: https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html
  - id: lambda
    text: A standard Lambda function can run for at most 1,800 seconds (30 minutes).
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
  - id: a2c
    text: AWS App2Container, which containerizes applications running on servers, is no longer open to new customers since November 7, 2025; AWS points to AWS Transform for .NET.
    source: https://docs.aws.amazon.com/app2container/latest/UserGuide/what-is-a2c.html
  - id: mq
    text: Amazon MQ runs managed ActiveMQ and RabbitMQ brokers, so existing message brokers can migrate without rewriting messaging code.
    source: https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/welcome.html
  - id: fsx
    text: Amazon FSx for Windows File Server provides managed Windows file servers over SMB, so existing Windows applications and tools keep working unchanged.
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html
cards:
  - id: cloud-adoption-061
    q: A vendor application needs operating system and database administrator access to its SQL Server, and the company wants AWS to automate administration. Which database target fits?
    a: "**Amazon RDS Custom** for SQL Server.\nRDS gives no OS access, and EC2 leaves all management to you."
    trap: true
    facts: [dbchoice, sqllimits]
  - id: cloud-adoption-062
    q: A SQL Server database that uses FILESTREAM is to be migrated. Can it move to Amazon RDS for SQL Server unchanged?
    a: "No. RDS for SQL Server has **no FILESTREAM**.\nChoose RDS Custom or EC2, or change the design."
    trap: true
    facts: [sqllimits]
  - id: cloud-adoption-063
    q: A company planning a migration in 2027 wants Amazon RDS Custom for an Oracle database that needs OS access. Is that a good target?
    a: "No. AWS ends support for **RDS Custom for Oracle** on March 31, 2027."
    trap: true
    facts: [oracle]
  - id: cloud-adoption-064
    q: A PostgreSQL application moves to AWS and needs a managed database without rewriting its data access. Which compatible engine is an option besides Amazon RDS?
    a: "**Amazon Aurora PostgreSQL**.\nIt works with existing PostgreSQL code and tools."
    facts: [aurora]
  - id: cloud-adoption-065
    q: A team wants to move a standard web application with few changes and no work provisioning load balancers or scaling. Which AWS service fits?
    a: "**AWS Elastic Beanstalk**.\nIt provisions compute, load balancing, monitoring and scaling."
    facts: [beanstalk]
  - id: cloud-adoption-066
    q: A migrated application is already containerized, and the team wants no servers to manage and does not use Kubernetes. Where should it run?
    a: "**Amazon ECS on AWS Fargate**.\nThere are no EC2 instances or clusters of servers to manage."
    facts: [fargate]
  - id: cloud-adoption-067
    q: An on-premises batch job runs for 2 hours per execution. Can it replatform onto a standard AWS Lambda function as is?
    a: "No. The limit is **30 minutes**.\nSplit the work or run it in a container or on a server."
    trap: true
    facts: [lambda]
  - id: cloud-adoption-068
    q: A company runs RabbitMQ on premises and must migrate without rewriting messaging code. Which AWS service fits?
    a: "**Amazon MQ**.\nIt runs managed RabbitMQ and ActiveMQ brokers."
    facts: [mq]
  - id: cloud-adoption-069
    q: Windows applications that use SMB file shares are migrating to AWS without code changes. Which managed storage fits?
    a: "**Amazon FSx for Windows File Server**.\nIt is a native Windows file system over SMB."
    facts: [fsx]
  - id: cloud-adoption-070
    q: A new AWS customer wants to containerize running Java applications with AWS App2Container. Can it?
    a: "No. App2Container is **closed to new customers** since November 7, 2025."
    trap: true
    facts: [a2c]
---
Replatforming swaps parts of the platform for managed ones while the application stays mostly the same. The mental model is to take the managed option that fits, and to look for the blocker before promising it.

### How it works

1. List what each application depends on: database features, operating system access, runtime, messaging and files.
2. Pick the managed target that supports those needs.
3. Change configuration and connections, test, then cut over.

| Workload | Managed target | Blocker to check |
|---|---|---|
| Relational database | RDS or Aurora | OS or sysadmin access, unsupported features |
| Web application | Elastic Beanstalk | Unsupported platform |
| Containers | ECS on Fargate, or EKS for Kubernetes | Not yet containerized |
| Short jobs and functions | Lambda | Runs longer than 30 minutes |
| Message broker | Amazon MQ | Broker other than ActiveMQ or RabbitMQ |
| Windows file shares | FSx for Windows File Server | Access other than SMB shares |

### Exam cues

- If the question says OS or database admin access with managed automation, think RDS Custom, because Amazon RDS gives no operating system or sysadmin access.
- If the question says least administration and no special access, eliminate EC2 and think RDS or Aurora, because on EC2 the full management stays with you.
- If the question says minimal change, eliminate refactoring to functions, because replatforming keeps the application mostly the same.
- If the question says Kubernetes already in use, think EKS, because it runs managed Kubernetes clusters.
- If the question says keep broker protocols, think Amazon MQ, because it runs ActiveMQ and RabbitMQ brokers and the messaging code stays.

### Remember

- Lambda standard functions: 30 minutes maximum.
- App2Container closed to new customers on November 7, 2025.
- RDS Custom for Oracle support ends on March 31, 2027.

> **Trap:** "Minimal change" and "least administration" are different asks. EC2 changes the least but leaves the most work; a managed service may need a blocker checked first.
