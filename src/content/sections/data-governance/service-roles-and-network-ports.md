---
title: Service roles and network ports for data services
level: associate
order: 60
facts:
  - id: pass-role
    text: A user who configures an AWS service with an IAM role needs iam:PassRole permission for that role.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html
  - id: trust-principal
    text: A service role has a trust policy that defines who can assume it, naming an AWS service by its service principal, usually in the form service-name.amazonaws.com.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html#principal-services
  - id: emr-runtime
    text: An EMR runtime role lets a submitted Spark or Hive job use its own permissions instead of sharing the cluster's instance profile.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-steps-runtime-roles.html
  - id: s3-scope
    text: AWS's walkthrough scopes a user to one folder by allowing ListBucket on the bucket ARN with an s3:prefix condition, and GetObject and PutObject on object ARNs under that prefix.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/walkthrough1.html
  - id: kms-s3
    text: With an S3 object encrypted by a KMS key, uploading needs kms:GenerateDataKey and downloading needs kms:Decrypt on the key.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
  - id: states-role
    text: Step Functions is granted access to the AWS resources a state machine uses through an IAM role.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/procedure-create-iam-role.html
  - id: db-ports
    text: Default database ports are 3306 for MySQL and Aurora, 5439 for Amazon Redshift and 5432 for PostgreSQL.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html
  - id: msk-ports
    text: Inside AWS, MSK brokers use port 9092 for plaintext, 9094 for TLS, 9096 for SASL/SCRAM and 9098 for IAM access control.
    source: https://docs.aws.amazon.com/msk/latest/developerguide/port-info.html
  - id: sg-source
    text: A security group rule can name another security group as its source, and it then applies to the instances associated with that group over private IP addresses.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
  - id: glue-self
    text: For Glue JDBC connections to RDS, a self-referencing inbound rule for all TCP ports lets Glue components communicate without opening the VPC to all networks.
    source: https://docs.aws.amazon.com/glue/latest/dg/setup-vpc-for-glue-access.html
  - id: glue-denied
    text: An S3 access denied error in Glue can mean the job's IAM role has no policy that permits the data store.
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-troubleshooting-errors.html
  - id: timeout-path
    text: A request that cannot reach its destination can end in a connection timeout.
    source: https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-networking.html
cards:
  - id: data-governance-043
    q: A data engineer can edit AWS Glue jobs, but creating one with its job role fails on authorization for the role. Which permission is likely missing?
    a: "`iam:PassRole` on that role, granted to the engineer. Giving the job role more data access does not let the engineer pass it."
    trap: true
    facts: [pass-role]
  - id: data-governance-044
    q: A role for Amazon Redshift has the right S3 permissions, but the service cannot assume it. Which part of the role should you check?
    a: "The trust policy. It must allow the Redshift service principal, a name like `redshift.amazonaws.com`, to assume the role."
    facts: [trust-principal]
  - id: data-governance-046
    q: An IAM policy lets a pipeline role read files under one S3 prefix and list only that prefix. How are the two permissions scoped?
    a: "`GetObject` on the object ARNs under the prefix. `ListBucket` on the bucket ARN with an `s3:prefix` condition."
    facts: [s3-scope]
  - id: data-governance-047
    q: A job role can read and write an S3 bucket but fails on objects encrypted with a KMS key. Which key permissions should you check?
    a: "`kms:Decrypt` to read and `kms:GenerateDataKey` to write. Bucket access does not by itself cover the key."
    facts: [kms-s3]
  - id: data-governance-049
    q: Clients need to reach an Amazon Redshift warehouse on its default port, and their private IP addresses change often. What inbound rule fits?
    a: "Allow TCP 5439 with the clients' security group as the source. The rule follows the group, not fixed addresses."
    facts: [db-ports, sg-source]
  - id: data-governance-051
    q: One AWS Glue job reports a connection timeout and another reports S3 access denied. Where do you look first for each?
    a: "Timeout: the network path, such as routes and security groups.\nAccess denied: the job role and resource policies."
    facts: [timeout-path, glue-denied]
  - id: data-governance-052
    q: An AWS Step Functions workflow starts an AWS Glue job. Does giving the state machine role S3 access let the job read the source files?
    a: "No. The job reads data with its own role. The state machine role covers what the workflow calls, such as starting the job."
    trap: true
    facts: [states-role, glue-denied]
---
Data pipelines fail at two doors: identity and network. Each service needs a role it can assume with the right permissions, and each connection needs a path on the right port.

### How it works

1. Give each service its own role, and let its trust policy name that service.
2. Give the person or tool that sets up the service `iam:PassRole` for that role.
3. Scope the role to the exact data: bucket and prefix, catalog, database and table, and the KMS key.
4. Open the data store's port to the client's security group.
5. When something fails, read the error: a timeout points to the network, access denied to permissions.

| Service | Roles to know |
|---|---|
| AWS Glue | Job role |
| Amazon EMR | Cluster roles, plus optional runtime roles for jobs |
| AWS Step Functions | State machine role |

| Store | Port |
|---|---|
| Amazon Redshift | 5439 by default |
| PostgreSQL | 5432 |
| MySQL, Aurora MySQL | 3306 |
| Amazon MSK plaintext, TLS, SASL/SCRAM, IAM | 9092, 9094, 9096, 9098 |

One role per pipeline keeps the reach of each job small. A role shared by every job gives each of them the sum of all permissions.

AWS Glue connections to a JDBC store in a VPC use a self-referencing rule.

### Exam cues

- If the question says creating a job fails although the user can use the service, think `iam:PassRole`, because the user hands a role to the service.
- If the question says jobs on one EMR cluster need different access, think runtime roles, because the instance profile is shared.
- If the question says IAM authentication to MSK, think port 9098, because each sign-in method has its own port.
- If the question says Glue components cannot communicate, think self-referencing security group rule.

### Remember

- Redshift 5439, PostgreSQL 5432, MySQL 3306.
- MSK inside AWS: 9092, 9094, 9096, 9098.
- `ListBucket` takes the bucket ARN; object actions take object ARNs.
- KMS objects: `GenerateDataKey` to write, `Decrypt` to read.

> **Trap:** The permissions of the role that starts a job are not the permissions of the job. Check the role that actually touches the data.
