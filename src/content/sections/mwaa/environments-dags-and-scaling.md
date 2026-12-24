---
title: Environments, DAGs and scaling
level: associate
order: 10
facts:
  - id: dag-definition
    text: "A provisioned MWAA DAG is a Python file with operators for tasks and relationships for their order; new and changed DAG-folder objects sync from S3 every 30 seconds, and DAG processing decides when the UI shows them."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html
  - id: source-bucket
    text: "The S3 bucket for DAGs, requirements.txt and plugins.zip needs versioning on and public access blocked; new dependencies install only after you select the new requirements.txt version and update the environment."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html
  - id: plugin-update
    text: Installing an updated MWAA plugins.zip requires selecting its S3 object version and updating the environment; custom operators can also live alongside DAG code rather than in plugins.zip.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html
  - id: environment-class
    text: The MWAA environment class sets component CPU and memory sizes and default task concurrency; mw1.micro does not support autoscaling.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html
  - id: worker-scaling
    text: MWAA scales workers using running and queued task counts and tasks per worker, between configured minimum and maximum worker counts.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-autoscaling.html
  - id: network-mode
    text: MWAA offers public, private and combined webserver access; combined mode requires Airflow 3.2.1 or later and gives browsers public access while workers use a private endpoint.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html
  - id: execution-role
    text: Provisioned MWAA uses an environment execution role for AWS resource access; additional task permissions, such as Glue access, must be added explicitly.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html
  - id: secrets-backend
    text: MWAA supports Secrets Manager as an alternative backend for Airflow connections and variables, configured through secrets.backend and prefixes in secrets.backend_kwargs.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/connections-secrets-manager.html
  - id: external-work
    text: Airflow operators can invoke work on external systems and sensors poll for completion; splitting long work into shorter tasks avoids a single long-running MWAA task.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/t-cloudwatch-cloudtrail-logs.html
  - id: serverless-option
    text: As of December 2026, MWAA Serverless supports YAML workflows with a separate execution role per workflow and charges for task compute time without provisioning an always-on environment.
    source: https://docs.aws.amazon.com/mwaa/latest/mwaa-serverless-userguide/what-is-mwaa-serverless.html
  - id: network-layout
    text: "An MWAA environment uses two private subnets in different Availability Zones and a security group with a self-referencing inbound rule."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html
  - id: private-endpoints
    text: "An MWAA environment in a VPC without internet access needs VPC endpoints for S3, SQS, CloudWatch Logs, CloudWatch monitoring and KMS."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-vpe-create-access.html
  - id: fargate-parts
    text: "The MWAA scheduler and workers are AWS Fargate containers connected to the private subnets of your VPC."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html
  - id: metadata-db
    text: "Each MWAA environment has its own Airflow metadata database, managed by AWS; the scheduler and workers reach it through a private VPC endpoint."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html
  - id: ui-access
    text: "In both the public and the private access mode, IAM policies control who can use the Airflow webserver."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html
  - id: ui-role
    text: "An IAM policy that allows airflow:CreateWebLoginToken opens the Airflow UI to a user, and its resource names the Airflow role, such as Viewer or Admin, that the user gets."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/access-policies.html
cards:
  - id: mwaa-001
    q: What defines task order in a provisioned Amazon MWAA workflow?
    a: Relationships between operators in a Python DAG, or directed acyclic graph.
    facts: [dag-definition]
  - id: mwaa-002
    q: A new Python DAG is uploaded to the configured Amazon MWAA S3 folder. Must the environment be updated for every DAG edit?
    a: No. DAG-folder objects synchronize automatically every 30 seconds, and DAG processing controls when the UI reflects changes.
    trap: true
    facts: [dag-definition]
  - id: mwaa-003
    q: An Amazon MWAA dependency file was replaced in S3 but the new package is unavailable. What deployment step is needed?
    a: Select the new requirements.txt object version and update the environment. Uploading the file alone does not install it.
    facts: [source-bucket]
  - id: mwaa-004
    q: Which S3 settings are required for the Amazon MWAA bucket holding DAGs, plugins and dependencies?
    a: Enable versioning and block public access.
    facts: [source-bucket]
  - id: mwaa-005
    q: An Amazon MWAA workload needs more workers during bursts but fewer workers when idle. Which settings bound worker scaling?
    a: Minimum and maximum worker counts. Scaling uses running and queued tasks relative to tasks per worker; mw1.micro does not support autoscaling.
    facts: [worker-scaling, environment-class]
  - id: mwaa-006
    q: An Amazon MWAA task needs to start a Glue job. Does MWAA automatically add Glue access to its execution role?
    a: No. Add the task's required Glue permissions to the environment execution role explicitly.
    trap: true
    facts: [execution-role]
  - id: mwaa-007
    q: An Amazon MWAA team wants connections and variables stored in Secrets Manager. What Airflow configuration enables that backend?
    a: Set secrets.backend to the Secrets Manager backend and configure connection and variable prefixes in secrets.backend_kwargs.
    facts: [secrets-backend]
  - id: mwaa-008
    q: As of December 2026, which Amazon MWAA option runs intermittent YAML workflows with individual workflow roles and no environment to size?
    a: MWAA Serverless. It provisions resources for execution and charges for task compute time.
    facts: [serverless-option]
  - id: mwaa-010
    q: A long-running transformation risks holding an Amazon MWAA task for too long. How should the orchestration be divided?
    a: Use an operator to invoke work on an external system and a sensor to poll for completion. Split long work into shorter tasks.
    facts: [external-work]
  - id: mwaa-021
    q: "Amazon MWAA must run in private subnets of a VPC with no internet access and no NAT device. How do its components reach the AWS services they use?"
    a: "Through VPC endpoints, such as those for S3, SQS, CloudWatch Logs, monitoring and KMS, reachable from the two private subnets."
    facts: [private-endpoints, network-layout]
  - id: mwaa-024
    q: "An Amazon MWAA webserver uses private access, and an engineer connects through the VPN but cannot sign in to Airflow. What is likely missing?"
    a: "An **IAM permission**, `airflow:CreateWebLoginToken`, for the right Airflow role.\nPrivate access gives only the network path. IAM controls who gets in."
    trap: true
    facts: [ui-access, ui-role, network-mode]
  - id: mwaa-025
    q: "In an Amazon MWAA environment, which parts connect to subnets in your VPC, and who runs the Airflow metadata database?"
    a: "The **scheduler and workers**, as AWS Fargate containers, connect to your private subnets.\n**AWS** manages the metadata database, and they reach it through a private endpoint."
    facts: [fargate-parts, metadata-db]
---
Amazon MWAA manages Apache Airflow workflow scheduling. A directed acyclic graph, or DAG, defines tasks and dependency order; workers execute ready tasks within the environment's capacity and permissions.

### How it works

1. Store Python DAGs and supporting files in a versioned S3 bucket with public access blocked. Operators describe tasks, and their relationships determine order.
2. Upload DAG changes to the configured folder. MWAA synchronizes objects automatically, while DAG processing determines when the UI shows them. For requirements.txt or plugins.zip changes, select the new object version and update the environment.
3. Select an environment class for component resources and default task concurrency. Bound worker scaling with minimum and maximum counts; mw1.micro has no autoscaling.
4. Place the environment in two private subnets in different Availability Zones, with a security group that references itself. Without internet access, add VPC endpoints for the services it uses.
5. Grant task access to AWS services through explicit execution-role permissions. MWAA does not infer new permissions from the DAG code.
6. Keep long processing on external systems: use an operator to invoke work and a sensor to poll for completion. Choose webserver access and configure a secrets backend. Secrets Manager can hold Airflow connection and variable values outside the metadata database.

| Decision | Use | Boundary |
|---|---|---|
| Change DAG logic | Upload Python DAG to S3 | UI updates after processing |
| Change installed packages | Update requirements.txt version | Requires an environment update |
| Change packaged plugins | Update plugins.zip version | Custom operators can also live with DAGs |
| Add burst execution capacity | Increase maximum workers | Per-worker task capacity still depends on class |
| No internet access in the VPC | VPC endpoints | One for each AWS service used |
| Public UI with private worker communication | Combined access mode | Requires Airflow 3.2.1 or later |
| Intermittent YAML workflows with separate roles | MWAA Serverless | Provisioned MWAA remains the Python DAG environment model |

### Exam cues

- If the question says dependency upload has no effect, think select the new object version and update the environment, because package installation differs from DAG synchronization.
- If the question says Glue API calls fail from a task, think execution-role permissions, because MWAA does not add new task permissions automatically.
- If the question says running and queued tasks increase, think worker scaling, because those counts drive worker demand.
- If the question says intermittent YAML workflows with individual roles, think MWAA Serverless, because it allocates compute for execution without an always-on environment.
- If the question says a user reaches the Airflow webserver but cannot sign in, think IAM permissions, because network access alone does not grant an Airflow role.

### Remember

- DAG-folder synchronization occurs every 30 seconds.
- Two private subnets in different Availability Zones; self-referencing security group.
- S3 versioning and blocked public access are required.
- Environment class controls component resources and default task concurrency.
- mw1.micro does not support autoscaling.
- As of December 2026, Serverless charges for task compute time.
- Scheduler and workers: Fargate containers in your private subnets. Metadata database: managed by AWS.

> **Trap:** Uploading requirements.txt or plugins.zip is not the whole deployment. Select the new S3 object version and update the environment.

> **Trap:** Combined access mode gives workers a private endpoint. Browser users still use the public URL.
