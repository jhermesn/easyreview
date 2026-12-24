---
title: "Database access control"
level: associate
order: 1000
facts:
  - id: schema-table
    text: "For local schemas, USAGE permits access to schema objects but actions such as SELECT on tables must be granted separately."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_GRANT.html
  - id: roles
    text: "Database roles group privileges and can be granted to users or other roles to manage access centrally."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_GRANT.html
  - id: scoped
    text: "Scoped permissions apply to all current and future objects of a specified type in a database or schema."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_GRANT.html
  - id: column
    text: "GRANT supports SELECT or UPDATE on named columns of Redshift tables and views."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_GRANT.html
  - id: rls
    text: "Row-level security restricts returned records using policies for users or roles, without adding those conditions to application queries."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_rls.html
  - id: mask
    text: "Dynamic data masking changes visible column values at query time without modifying stored data; priorities resolve competing policy applications."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_ddm.html
  - id: temporary
    text: "GetClusterCredentials generates temporary Redshift database credentials based on IAM permissions; supported JDBC and ODBC drivers can manage retrieval and connection."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/generating-user-credentials.html
  - id: identity
    text: "When Redshift Federated Permissions are enabled, CONNECT grants control which IAM Identity Center federated users or groups can connect to a workgroup or cluster."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_GRANT.html
  - id: admin-secret
    text: "Redshift can generate and manage admin credentials in Secrets Manager and rotates the secret every 30 days by default."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-secrets-manager-integration.html
  - id: paused-rotation
    text: "If admin-secret rotation fails while a cluster is paused, Redshift stops automatic rotation; resuming the cluster does not restart the schedule."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-secrets-manager-integration.html
  - id: assumerole
    text: "Database ASSUMEROLE grants restrict use of specified IAM roles for COPY, UNLOAD, external functions and CREATE MODEL."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_GRANT.html
  - id: defaults
    text: "ALTER DEFAULT PRIVILEGES sets permissions for objects a given user creates later, database-wide or per schema, and does not change existing objects."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_ALTER_DEFAULT_PRIVILEGES.html
  - id: schemas
    text: "A schema groups tables and other objects inside one database, and a user with permissions on several schemas can use their objects in the same query."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_Schemas_and_tables.html
  - id: explain-rls
    text: "The EXPLAIN RLS permission lets a user see the row-level security filters in a query plan, to troubleshoot queries that the policies affect."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_rls_ownership.html
  - id: single-sign-on
    text: "Redshift integrates with IAM Identity Center, so workforce users sign in through their identity provider, for example to query editor v2 or a Quick dashboard, and get access based on their groups."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-idp-connect.html
cards:
  - id: redshift-092
    q: "An Amazon Redshift user has SELECT on a local table but lacks USAGE on its schema. What grant is missing?"
    a: "USAGE on the schema. Schema access and table actions are separate permissions."
    facts: [schema-table]
  - id: redshift-093
    q: "Which Amazon Redshift permission mechanism can cover existing and future tables in a schema?"
    a: "Scoped permissions for tables in that schema."
    facts: [scoped]
  - id: redshift-094
    q: "Amazon Redshift access should follow job responsibilities shared by many users. What database construct fits?"
    a: "Database roles that group privileges and can be granted to users or other roles."
    facts: [roles]
  - id: redshift-095
    q: "Amazon Redshift users should see different records without modifying each application query. What fits?"
    a: "Row-level security policies, which filter returned rows for users or roles."
    facts: [rls]
  - id: redshift-096
    q: "Amazon Redshift users should see redacted values while stored values remain unchanged. What fits?"
    a: "Dynamic data masking, using policies at query time and priorities for competing applications."
    facts: [mask]
  - id: redshift-097
    q: "Which API can provide temporary Amazon Redshift database logins based on IAM permissions?"
    a: "GetClusterCredentials. Redshift JDBC or ODBC drivers can manage the calls and connection."
    facts: [temporary]
  - id: redshift-098
    q: "An Amazon Redshift cluster resumes after its managed admin-secret rotation failed while paused. Does automatic rotation resume by itself?"
    a: "No. Restart the rotation schedule; resuming the cluster alone does not restore it."
    facts: [paused-rotation]
    trap: true
  - id: redshift-099
    q: "An Amazon Redshift database user must use an attached IAM role for UNLOAD but not COPY. Which database privilege controls this?"
    a: "Grant ASSUMEROLE for the specified IAM role and UNLOAD command only."
    facts: [assumerole]
  - id: redshift-130
    q: "Does Amazon Redshift ALTER DEFAULT PRIVILEGES give a role access to tables that already exist?"
    a: "No. It covers only new objects, created by the specified user.\nGrant on existing tables separately, or use scoped permissions for current and future ones."
    facts: [defaults, scoped]
    trap: true
  - id: redshift-193
    q: "Two teams need private tables in one Amazon Redshift warehouse, and analysts must join tables of both. One schema per team or one database per team?"
    a: "One **schema** per team in the same database. Permissions are granted per schema, and a user with both can join across them."
    facts: [schemas, schema-table]
  - id: redshift-194
    q: "Row-level security hides rows from an Amazon Redshift query, and a developer must see which filters apply. What should be granted?"
    a: "`EXPLAIN RLS`. It shows the policy filters in the query plan. Ordinary readers do not need it."
    facts: [explain-rls]
  - id: redshift-195
    q: "Employees must open Amazon Redshift query editor v2 with their corporate login, with access that follows their groups. What fits?"
    a: "The integration with **IAM Identity Center**, connected to the corporate identity provider. No database password per user is needed."
    facts: [single-sign-on]
---
Amazon Redshift separates database privileges from IAM access to AWS resources. Choose controls according to whether the boundary is a schema, table, row, visible value or external-service role.

### How it works

1. Group database privileges into roles and grant schema USAGE plus the required table actions.
2. Set default privileges for objects that a user will create later.
3. Use named-column grants for column access, row-level security for records, and dynamic masking for visible values.
4. Use temporary IAM-based database credentials for client authentication, or managed admin credentials in Secrets Manager where appropriate.
5. Restrict which database identities can assume attached IAM roles for each supported command.

| Need | Control | Scope |
| --- | --- | --- |
| Read a local table | Schema USAGE and table SELECT | Objects |
| Read selected columns | Column-level grant | Named columns |
| Read selected records | Row-level security | Rows |
| See transformed values | Dynamic masking | Query results |
| Use AWS resources | IAM role and ASSUMEROLE | Supported commands |

### Exam cues

- If the question says only certain rows should be returned, think row-level security, because its policies filter records.
- If the question says preserve stored data but hide sensitive values, think dynamic masking, because it changes query-time presentation.
- If the question says corporate single sign-on to Redshift, think IAM Identity Center, because it passes the user and group identity to the warehouse.
- If the question says separate team data that some users must join, think one schema per team, because a query can span schemas of a database.

### Remember

- Local schema USAGE does not itself grant table SELECT.
- Scoped permissions cover current and future objects within their scope.
- Default privileges do not change existing objects.
- Managed admin secrets rotate every 30 days by default.
- EXPLAIN RLS is for troubleshooting policies.

> **Trap:** Database roles group SQL privileges. ASSUMEROLE controls use of AWS IAM roles for supported SQL commands.
