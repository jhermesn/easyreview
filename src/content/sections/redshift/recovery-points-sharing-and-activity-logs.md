---
title: "Recovery points, sharing, keys and activity logs"
level: associate
order: 1020
facts:
  - id: recovery
    text: "Serverless recovery points are created every 30 minutes or after 5 GB of changes per node, whichever comes first, kept 24 hours with no custom schedule, and do not apply to express configuration."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-snapshots-recovery-points.html
  - id: encryption
    text: "Redshift database encryption is enabled by default and also protects cluster snapshots."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html
  - id: tls
    text: "Setting require_SSL to true in the associated cluster parameter group requires SSL connections."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/connecting-ssl-support.html
  - id: audit
    text: "Audit export is disabled by default; connection logs record authentication and sessions, user logs record user-definition changes, and activity logs record queries before execution."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/db-auditing.html
  - id: activity
    text: "User activity export needs both audit logging and enable_user_activity_logging set to true; the parameter defaults to false."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/db-auditing.html
  - id: system-tables
    text: "Redshift records activity in system tables automatically, whether or not audit logs are exported."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/db-auditing.html
  - id: convert
    text: "A Serverless recovery point can be converted to a snapshot with a retention period."
    source: https://docs.aws.amazon.com/redshift-serverless/latest/APIReference/API_ConvertRecoveryPointToSnapshot.html
  - id: table-restore
    text: "A single table can be restored from a snapshot of the current cluster under a new table name, without restoring the cluster; views, permissions and foreign keys of the source do not come with it."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshot-restore-table-from-snapshot.html
  - id: share
    text: "A manual snapshot can be shared with other accounts for restore; for an encrypted snapshot the customer managed KMS key must also be shared with them."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshot-share-snapshot.html
  - id: hsm
    text: "Redshift can keep its top-level key in a hardware security module (HSM) instead of KMS, but not on RG or RA3 nodes, and it supports only CloudHSM Classic, which is closed to new customers; a trusted connection needs client and server certificates."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html
cards:
  - id: redshift-111
    q: "How long are Amazon Redshift Serverless recovery points retained, and can their schedule be customized?"
    a: "24 hours. Redshift creates them automatically and does not permit a custom recovery-point schedule."
    facts: [recovery]
  - id: redshift-112
    q: "Amazon Redshift audit export is enabled, but query activity is missing. What parameter should be checked?"
    a: "enable_user_activity_logging must also be true. Audit export alone does not enable query activity logs."
    facts: [activity]
  - id: redshift-114
    q: "Which Amazon Redshift audit log records changes to database user definitions?"
    a: "The user log. The connection log records authentication and sessions, and the activity log records queries."
    facts: [audit]
  - id: redshift-115
    q: "Which Amazon Redshift setting rejects client connections that do not use SSL?"
    a: "Set require_SSL to true in the cluster parameter group. At-rest database encryption is a separate control."
    facts: [tls, encryption]
  - id: redshift-146
    q: "One Amazon Redshift table was damaged and the rest of the cluster is fine. Must the whole cluster be restored?"
    a: "No. Restore that table from a snapshot under a new name.\nRecreate dependent views and permissions as needed."
    facts: [table-restore]
    trap: true
  - id: redshift-147
    q: "Another AWS account cannot restore a shared, encrypted Amazon Redshift manual snapshot although access was authorized. What is likely missing?"
    a: "Access to the customer managed KMS key that encrypted it. Share the key with that account too."
    facts: [share]
  - id: redshift-202
    q: "A new Amazon Redshift RA3 cluster needs an encryption key that the company controls. AWS CloudHSM or a customer managed KMS key?"
    a: "A **customer managed KMS key**. HSM encryption is not supported on RA3 or RG nodes, and Redshift does not support the current CloudHSM service."
    trap: true
    facts: [hsm]
---
An Amazon Redshift backup can do more than rebuild a whole cluster: it can bring back one table or serve another account. Encryption keys, encrypted connections and query records are separate settings around it.

### How it works

1. Convert a Serverless recovery point to a snapshot to keep it longer than 24 hours.
2. Restore a single table when that is enough, and share manual snapshots, with their key when encrypted.
3. Use encryption for stored data and require_SSL for client transport.
4. Enable audit export, and also the activity parameter when SQL query records are required.

| Log | Records | Configuration reminder |
| --- | --- | --- |
| Connection | Authentication and sessions | Enable audit export |
| User | User-definition changes | Enable audit export |
| User activity | Queries before execution | Also enable the activity parameter |

### Exam cues

- If the question says audit export works but query text is absent, think enable_user_activity_logging, because activity logging has a separate parameter.
- If the question says control the encryption key of Redshift, think a customer managed KMS key, because HSM support ends at older node types and CloudHSM Classic.
- If the question says one table was damaged, think a table restore from a snapshot, because the rest of the cluster keeps its current data.

### Remember

- Serverless recovery points are retained for 24 hours and do not apply to express configuration.
- A table restore needs a new table name.
- Sharing with another account works for manual snapshots.
- Audit export is off by default; system-table logging is automatic.
- No HSM encryption on RA3 or RG nodes.

> **Trap:** Turning on audit export alone does not enable the user activity log.
