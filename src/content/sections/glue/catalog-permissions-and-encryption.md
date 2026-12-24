---
title: "Data Catalog structure, sharing and encryption"
level: associate
order: 100
facts:
  - id: structure
    text: "The Glue Data Catalog stores technical metadata; its databases group tables whose storage descriptors can point to S3 data locations."
    source: https://docs.aws.amazon.com/glue/latest/dg/start-data-catalog.html
  - id: resource-scope
    text: "The documented table read policy includes the catalog, database and table ARNs; some other Glue operations do not support resource ARNs and need a separate statement."
    source: https://docs.aws.amazon.com/glue/latest/dg/security_iam_id-based-policy-examples.html
  - id: job-role
    text: "Glue assumes a supplied IAM role that needs access to its S3 sources, targets, scripts and temporary paths; AWSGlueServiceRole provides general Glue permissions, while S3 access can be scoped separately."
    source: https://docs.aws.amazon.com/glue/latest/dg/create-an-iam-role.html
  - id: key-access
    text: "A Glue role reading SSE-KMS S3 data needs permission to decrypt with the relevant KMS key."
    source: https://docs.aws.amazon.com/glue/latest/dg/create-an-iam-role.html
  - id: pass-role
    text: "Users defining a Glue job need iam:PassRole for the role supplied to Glue."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-troubleshooting-errors.html
  - id: sharing
    text: "Resource-policy cross-account access needs an owner catalog policy, a receiving identity policy and S3 access for the data; calls name the owner account as CatalogId, which otherwise defaults to the caller account."
    source: https://docs.aws.amazon.com/glue/latest/dg/cross-account-access.html
  - id: metadata-key
    text: "Catalog encryption takes AWS managed or symmetric customer managed keys, and disabling it does not decrypt existing objects; with a customer managed key, Glue can use an IAM role so callers need no direct decrypt permission."
    source: https://docs.aws.amazon.com/glue/latest/dg/encrypt-glue-data-catalog.html
  - id: security-config
    text: "Glue security configurations can encrypt S3 writes, CloudWatch logs and bookmarks; bookmark encryption is client-side KMS encryption, while log encryption uses SSE-KMS."
    source: https://docs.aws.amazon.com/glue/latest/dg/console-security-configurations.html
  - id: passwords
    text: "A Data Catalog setting encrypts JDBC connection passwords with a symmetric KMS key that you choose."
    source: https://docs.aws.amazon.com/glue/latest/dg/encrypt-connection-passwords.html
  - id: cross-key
    text: "A catalog encrypted with an AWS managed key cannot be queried from another account through Athena; use a customer managed key for that."
    source: https://docs.aws.amazon.com/athena/latest/ug/security-iam-cross-account-glue-catalog-access.html
  - id: lf-sharing
    text: "Lake Formation cross-account grants share Data Catalog databases and tables through AWS RAM, with table-level and column-level protections."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-permissions.html
  - id: ancestors
    text: "Every operation on a Glue Data Catalog resource needs permission on that resource and on all its ancestors: a table action covers the table, its database and the catalog."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-specifying-resource-arns.html
  - id: delete-children
    text: "Delete operations in the Data Catalog also need permission on all children, so deleting a database covers its tables and user-defined functions as well."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-specifying-resource-arns.html
  - id: athena-level
    text: "IAM policies on Glue actions can limit Athena users to chosen databases and tables, but not to single partitions in a table; column, row and cell limits belong to Lake Formation."
    source: https://docs.aws.amazon.com/athena/latest/ug/fine-grained-access-to-glue-resources.html
  - id: athena-drop
    text: "Athena DROP TABLE needs glue:DeleteTable, plus glue:DeletePartition when the table is partitioned; DROP DATABASE needs glue:DeleteDatabase, and glue:DeleteTable for the tables inside."
    source: https://docs.aws.amazon.com/athena/latest/ug/fine-grained-access-to-glue-resources.html
cards:
  - id: glue-082
    q: "Does attaching AWSGlueServiceRole prove an AWS Glue job can read every required S3 input?"
    a: "No. Grant access to the actual source, target, script and temporary locations."
    facts: ["job-role"]
    trap: true
  - id: glue-083
    q: "An AWS Glue job can access S3 objects but cannot read their SSE-KMS encrypted content. What role permission should be checked?"
    a: "kms:Decrypt on the relevant key, in addition to data access."
    facts: ["key-access"]
  - id: glue-084
    q: "A user defines an AWS Glue job with an execution role. Which IAM permission allows that role to be supplied?"
    a: "iam:PassRole for the supplied role."
    facts: ["pass-role"]
  - id: glue-085
    q: "An AWS Glue consumer has cross-account catalog permission but cannot read the table files. What additional access is needed?"
    a: "S3 access in both the owner bucket policy and the receiving identity policy. Catalog permission alone does not grant file access."
    facts: ["sharing"]
    trap: true
  - id: glue-086
    q: "An AWS Glue API call should read another account catalog but omits CatalogId. Which catalog is selected?"
    a: "The caller account catalog. Supply the owner account ID for a cross-account call."
    facts: ["sharing"]
    trap: true
  - id: glue-087
    q: "An AWS Glue catalog delegates KMS operations to a permitted role for a customer managed key. Must every caller also have direct decrypt permission?"
    a: "No. Glue assumes the configured role for catalog encryption and decryption."
    facts: ["metadata-key"]
    trap: true
  - id: glue-088
    q: "Does disabling AWS Glue Data Catalog encryption make previously encrypted metadata readable without its key?"
    a: "No. Existing encrypted objects remain encrypted and still depend on key availability."
    facts: ["metadata-key"]
    trap: true
  - id: glue-089
    q: "Which AWS Glue configuration groups encryption choices for S3 writes, CloudWatch logs and bookmarks?"
    a: "A security configuration. Catalog metadata encryption has its own catalog settings."
    facts: ["security-config", "metadata-key"]
  - id: glue-112
    q: "An AWS Glue Data Catalog table must be shared with another account with only some columns visible. What fits?"
    a: "A Lake Formation cross-account grant. It shares through AWS RAM and supports column-level protection."
    facts: ["lf-sharing"]
  - id: glue-113
    q: "Another account cannot query through Athena an AWS Glue Data Catalog encrypted with aws/glue. What is the fix?"
    a: "Encrypt the catalog with a customer managed key. The AWS managed key does not work across accounts."
    facts: ["cross-key"]
    trap: true
  - id: glue-117
    q: "An IAM policy allows `glue:GetTable` only on a table ARN of the AWS Glue Data Catalog, and the call is denied. What is missing?"
    a: "The database and catalog ARNs. A Data Catalog action needs permission on the resource and all its ancestors."
    trap: true
    facts: [ancestors]
  - id: glue-118
    q: "An IAM policy allows `glue:DeleteDatabase` on the catalog and database ARNs of the AWS Glue Data Catalog. Why can the delete still be denied?"
    a: "Deletes also need permission on every child, so add the tables and user-defined functions of that database."
    trap: true
    facts: [delete-children]
  - id: glue-119
    q: "Athena analysts must be able to drop tables but never databases. How can IAM express that?"
    a: "Allow `glue:DeleteTable` and leave out `glue:DeleteDatabase`. Athena DDL is authorized by the matching AWS Glue actions.\nPartitioned tables also need `glue:DeletePartition`."
    facts: [athena-drop]
  - id: glue-120
    q: "Can an IAM policy on AWS Glue actions limit an Athena user to one partition or a few columns of a table?"
    a: "No. IAM stops at databases and tables. Use Lake Formation for column, row or cell limits."
    trap: true
    facts: [athena-level]
---
AWS Glue separates catalog metadata access from access to the files it describes. A usable shared table needs permissions for its catalog, storage and any encryption keys involved.

### How it works

1. Group table definitions in catalog databases.
2. Scope catalog policy statements to the operations and resources they support. Give the execution role access to its actual S3 locations and required KMS keys.
Name the whole path in the policy: table, database and catalog. A delete needs the children too.
3. For resource-policy sharing, grant catalog access from the owner and receiving accounts, then grant access to the underlying S3 data.
For sharing with table or column control, use Lake Formation grants, which share through AWS RAM.
4. Select catalog metadata encryption separately from the security configuration for job output, logs and bookmarks.

The catalog can also encrypt stored connection passwords. To let another account query an encrypted catalog through Athena, use a customer managed key.

Athena statements follow the same rule. `DROP TABLE` and `DROP DATABASE` are separate Glue actions, so a policy can allow one without the other.

| Permission or setting | Protects or enables | Additional requirement |
|---|---|---|
| Catalog resource and identity policies | Cross-account metadata access | S3 access remains separate |
| Execution-role S3 permissions | Source and target data access | KMS access for encrypted input |
| Catalog KMS settings | Metadata encryption | Direct key access or delegated role |
| Security configuration | Output, logs and bookmarks | Appropriate encryption permissions |

### Exam cues

- If the question says shared metadata is visible but data cannot be read, think S3 permissions, because the catalog policy covers metadata resources.
- If the question says the wrong account catalog is queried, think CatalogId, because omission selects the caller account.
- If the question says callers lack direct catalog key access, check delegated KMS operations, because Glue can use a configured role.

- If the question says stop users from dropping databases in Athena, think `glue:DeleteDatabase`, because Athena DDL is authorized by Glue actions.
- If the question says limit users to some columns or rows, think Lake Formation, because IAM on Glue actions stops at the table.

### Remember

- The documented table-read policy includes catalog, database and table ARNs.
- Any catalog action: the resource plus its ancestors. Delete: the children as well.
- `iam:PassRole` allows the user to supply an execution role.
- Cross-account `CatalogId` is the owner account ID.
- Turning off catalog encryption does not decrypt existing objects.

> **Trap:** Catalog encryption and job security configurations have different scopes. Configuring one does not stand in for the other.
