---
title: "Redshift target setup and offline warehouse loads"
level: professional
order: 90
facts:
  - id: sct-snowball
    text: "AWS SCT data extraction agents can write warehouse data to an AWS Snowball Edge device instead of straight to S3. After the device returns, AWS puts the data in S3 and the agent loads it into Amazon Redshift."
    source: https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/agents.html
  - id: snowball-closed
    text: "AWS Snowball Edge has been open only to existing customers since November 7, 2025. For new customers AWS points to DataSync for online transfers and AWS Data Transfer Terminal for physical ones."
    source: https://docs.aws.amazon.com/snowball/latest/developer-guide/doc-history.html#doc-history
  - id: agents-vs-dms
    text: "AWS describes SCT extraction agents as faster than DMS for moving a warehouse to Redshift, while DMS has the advantage of ongoing replication."
    source: https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/agents.html
  - id: cdc-after-bulk
    text: "A CDC-only DMS task migrates ongoing changes after another method has already put the existing data on the target."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: same-place
    text: "A Redshift target cluster and the DMS replication instance must share one AWS account and Region, and DMS creates its staging S3 bucket in the Region of the cluster."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Redshift.html
  - id: aws-dns-name
    text: "A DMS endpoint for a Redshift cluster must use the DNS name that Amazon provides. Validation fails with a custom DNS name."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Redshift.html
  - id: no-versioning
    text: "AWS says not to enable versioning on the S3 bucket that DMS uses as intermediate storage for Redshift. If versioning is needed, lifecycle rules should delete old versions."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Redshift.html
  - id: redshift-roles
    text: "For a Redshift target, your account needs an IAM role named exactly dms-access-for-endpoint, which gives DMS access to Amazon S3. DMS looks for the role by name, so a custom name does not work."
    source: https://docs.aws.amazon.com/dms/latest/userguide/security-iam.html#CHAP_Security.APIRole
  - id: endpoint-ingress
    text: "The security groups and network ACLs of the database endpoints must allow inbound traffic on the database port from the DMS replication instance."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.VPC.html
cards:
  - id: dms-072
    q: "A very large on-premises warehouse must move to Amazon Redshift, and the network link would take months. Which AWS SCT feature supports an offline copy?"
    a: "**Data extraction agents with an AWS Snowball Edge device**. The data goes to the device, then to S3, and an agent loads it into Redshift.\nSince November 7, 2025 only existing Snowball Edge customers can order one."
    facts: [sct-snowball, snowball-closed]
  - id: dms-073
    q: "A warehouse was bulk loaded into Amazon Redshift with AWS SCT extraction agents, and the source keeps changing until cutover. What carries the later changes?"
    a: "An **AWS DMS CDC-only task**. The agents do the bulk move; ongoing replication is the strength of DMS."
    facts: [agents-vs-dms, cdc-after-bulk]
  - id: dms-074
    q: "An AWS DMS task cannot connect to an Amazon Redshift target, although the endpoint settings are right. Which network rule should be checked?"
    a: "The security group of the Redshift cluster. It must allow **inbound** traffic on the database port from the replication instance."
    facts: [endpoint-ingress]
  - id: dms-075
    q: "An AWS DMS endpoint for Amazon Redshift uses the company's own DNS name for the cluster, and validation fails. What is the fix?"
    a: "Use the DNS name that Amazon provides for the cluster. DMS does not support custom DNS names for Redshift."
    trap: true
    facts: [aws-dns-name]
  - id: dms-076
    q: "A script sets up an AWS DMS migration to Amazon Redshift with the AWS CLI, and DMS has no access to its staging S3 bucket. Which IAM role is missing?"
    a: "**dms-access-for-endpoint**. Create it with exactly that name, because DMS looks for the role by name."
    facts: [redshift-roles]
  - id: dms-077
    q: "The S3 bucket that AWS DMS uses to stage data for Amazon Redshift keeps growing. Which bucket setting should be checked?"
    a: "**Versioning**. AWS advises against it on this bucket. If it must stay on, delete old versions with lifecycle rules."
    facts: [no-versioning]
  - id: dms-078
    q: "Can an AWS DMS replication instance in one Region load an Amazon Redshift cluster in another Region?"
    a: "No. The cluster and the replication instance must share the AWS account and the Region."
    trap: true
    facts: [same-place]
---

A warehouse move has two halves: a bulk copy that may be too large for the network, and the changes that arrive while the copy runs. AWS SCT extraction agents fit the first half, AWS DMS the second.

### How it works

1. Convert the warehouse schema with AWS SCT.
2. Extract the data with SCT agents, several in parallel. Send it to S3 over the network, or through a Snowball Edge device if the account already uses the service.
3. Load the data from S3 into Redshift with the agents.
4. Run a CDC-only DMS task to apply the changes made since the extraction, then cut over.

| Tool | Strong at | Weak at |
|---|---|---|
| SCT extraction agents | Fast bulk extraction, offline path | No ongoing replication |
| DMS | Ongoing replication | Slower for a large bulk load |

### Exam cues

- If the question says petabytes and a slow link into Redshift, think SCT extraction agents with Snowball Edge, because the bulk copy does not use the network.
- If the question says keep the warehouse in sync until cutover, think DMS with CDC, because the agents do not replicate changes.
- If the question says a DMS endpoint for Redshift fails validation, think the DNS name, account and Region first, because a custom DNS name fails and the cluster must share the account and Region of the instance.

### Remember

- Redshift cluster and replication instance: same account, same Region.
- Use the Amazon-provided DNS name of the cluster.
- No versioning on the staging bucket.

> **Trap:** An offline load is not the end of the migration. Changes made after the extraction need a CDC-only task.
