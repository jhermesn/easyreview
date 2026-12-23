---
title: "Scaling, connections and integrations"
level: associate
order: 60
facts:
  - id: dimension
    text: Application Auto Scaling registers an Aurora cluster with service namespace rds and scalable dimension rds:cluster:ReadReplicaCount.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Integrating.AutoScaling.Add.html#Aurora.Integrating.AutoScaling.AddCode.Register
  - id: cpu
    text: RDSReaderAverageCPUUtilization is average CPU utilization across Aurora readers.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Integrating.AutoScaling.Add.html#Aurora.Integrating.AutoScaling.AddCode.DefineScalingPolicy.Predefined
  - id: connections
    text: RDSReaderAverageDatabaseConnections is the average connection count across Aurora readers.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Integrating.AutoScaling.Add.html#Aurora.Integrating.AutoScaling.AddCode.DefineScalingPolicy.Predefined
  - id: proxy
    text: RDS Proxy manages reusable database connections separately from client connections; clients connect to the proxy endpoint.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-proxy-connections.html#rds-proxy-connection-life
  - id: proxy-cap
    text: RDS Proxy MaxConnectionsPercent caps database connections as a percentage of the Aurora max_connections setting; it does not open all allowed connections in advance.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-proxy-connections.html#rds-proxy-connection-pooling-tuning.maxconnectionspercent
  - id: proxy-reserve
    text: RDS Proxy reserves internal connections, so MaxDatabaseConnectionsAllowed can be lower than the value calculated from MaxConnectionsPercent.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-proxy-connections.html#rds-proxy-connection-pooling-tuning.maxconnectionspercent
  - id: secondary
    text: Aurora Auto Scaling is unsupported on Global Database secondary clusters.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Integrating.AutoScaling.html#Aurora.Integrating.AutoScaling
  - id: serverless
    text: Aurora Auto Scaling is unsupported for Serverless v2; pre-created Serverless readers scale compute capacity instead of being added by a reader-count policy.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.requirements.html#aurora-serverless-v2.limitations
  - id: cloning
    text: "Aurora cloning creates a new cluster that initially shares the source's data pages using copy-on-write, so it is fast and uses little extra space; it suits test environments built from production data."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Clone.html#Aurora.Managing.Clone
  - id: lambda-native
    text: "Aurora MySQL can invoke a Lambda function from SQL with the native functions lambda_sync and lambda_async, once the cluster has access to Lambda."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Integrating.Lambda.html#AuroraMySQL.Integrating.Lambda
  - id: free-backup-allowance
    text: "Aurora provides automated backup storage equal to the latest cluster volume size at no charge; only usage beyond that allowance is billed."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-storage-backup.html
  - id: lambda-row-trigger
    text: An Aurora MySQL trigger can invoke Lambda for each modified row using a native Lambda function.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Integrating.NativeLambda.html
  - id: lambda-row-input
    text: An Aurora MySQL trigger can pass values from a new row as input to Lambda.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Integrating.ProcLambda.html
  - id: instance-endpoint
    text: "Each Aurora DB instance also has an instance endpoint that connects to that one instance, useful for diagnosis or tuning; it does not move to another instance after a failure, as the cluster and reader endpoints do."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.Endpoints.html#Aurora.Overview.Endpoints.HA
cards:
  - id: aurora-002
    q: Which predefined metrics can Aurora Auto Scaling use for reader target tracking?
    a: RDSReaderAverageCPUUtilization and RDSReaderAverageDatabaseConnections.
    facts:
      - cpu
      - connections
  - id: aurora-014
    q: "A serverless application opens many short-lived connections to an Amazon Aurora database. What reduces the connection load on the database?"
    a: "Amazon RDS Proxy. It pools and reuses database connections, and clients connect to the proxy endpoint."
    facts: [proxy]
  - id: aurora-015
    q: Can Aurora Auto Scaling add readers to a Global Database secondary or an Aurora Serverless v2 cluster?
    a: No. Reader-count Auto Scaling does not support those configurations. Pre-created Serverless readers can scale their compute capacity.
    trap: true
    facts:
      - secondary
      - serverless
  - id: aurora-036
    q: "Developers need a full copy of a 5 TB production Aurora database for testing, created in minutes and at low storage cost. Which feature fits?"
    a: "**Aurora cloning** (copy-on-write: shares pages until either side changes them)."
    facts: [cloning]
  - id: aurora-040
    q: "When a row is deleted in Aurora MySQL, a Lambda function must run and forward the change. How can the database call Lambda directly?"
    a: "With the Aurora MySQL native functions lambda_sync or lambda_async, after granting the cluster access to Lambda."
    facts: [lambda-native]
  - id: aurora-049
    q: "How much Amazon Aurora automated backup storage is included at no extra charge?"
    a: "An amount equal to the latest cluster volume size. Only backup usage beyond it is billed."
    facts: [free-backup-allowance]
  - id: aurora-060
    q: How can Aurora MySQL invoke AWS Lambda when a table row changes?
    a: Use a row trigger that calls a native Lambda function such as lambda_async and builds the input from row values.
    facts: [lambda-row-trigger, lambda-row-input, lambda-native]
  - id: aurora-083
    q: "An application connects to Amazon Aurora through the endpoint of one DB instance and stops working after a failover. Which endpoints should it use?"
    a: "**The cluster endpoint for writes and the reader endpoint for reads.**\nAn instance endpoint always points to one instance. Keep it for diagnosis or tuning."
    trap: true
    facts: [instance-endpoint]
revised:
  - date: 2026-11-23
    note: The Aurora Auto Scaling card now tests its predefined reader metrics.
    cards: [aurora-002]
---
Aurora offers separate controls for reader capacity and database connections, plus ways to clone data and invoke Lambda. Choose the feature that matches the problem: scaling readers, reusing connections, creating a test cluster or calling a function.

### How it works

1. Register the cluster with Application Auto Scaling under the `rds` namespace and the `rds:cluster:ReadReplicaCount` dimension. The predefined targets use average reader CPU or connections.
2. Connect clients to the RDS Proxy endpoint. The proxy manages reusable database connections separately from client connections. Set MaxConnectionsPercent to cap database connections as a percentage of `max_connections`.
3. Create an Aurora clone for a test environment. It initially shares data pages with the source using copy-on-write, which uses little extra space.
4. Give an Aurora MySQL cluster access to Lambda, then call a function from SQL using `lambda_sync` or `lambda_async`.

### Exam cues

- If the question says invoke Lambda when an Aurora MySQL row changes, think a row trigger calling `lambda_async`, because the trigger runs for each modified row and can pass row values.

- If the question says many clients need a cap on database connections, think RDS Proxy and MaxConnectionsPercent, because the proxy reuses database connections.
- If the question says create a fast, space-efficient test cluster from production data, think Aurora cloning, because the clone initially shares data pages.
- If the question says Aurora MySQL must call Lambda from SQL, think `lambda_sync` or `lambda_async`, because these native functions invoke Lambda after the cluster has access.
- If the question says examine one Aurora instance for diagnosis, think instance endpoint, because the other endpoints can connect to any suitable instance.

### Remember

- The predefined reader metrics are `RDSReaderAverageCPUUtilization` and `RDSReaderAverageDatabaseConnections`.
- `MaxDatabaseConnectionsAllowed` can be lower than the percentage calculation because RDS Proxy reserves internal connections. The proxy does not open all allowed connections in advance.
- Automated backup storage up to the latest cluster volume size is free.

> **Trap:** Aurora Auto Scaling cannot add readers to a Global Database secondary or an Aurora Serverless v2 cluster. Pre-created Serverless readers scale compute capacity instead.
