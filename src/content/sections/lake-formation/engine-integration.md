---
title: How each engine applies permissions
level: associate
order: 50
facts:
  - id: athena
    text: "Athena users need GetDataAccess and Lake Formation grants, with IAM controlling Athena actions and workgroups; the S3 query results location cannot be registered, so IAM and workgroups must protect results and history."
    source: https://docs.aws.amazon.com/athena/latest/ug/lf-athena-user-permissions.html
  - id: emr
    text: EMR integration requires runtime role authorization and the Glue Data Catalog; the runtime role is associated with a job or query.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-lake-formation.html
  - id: glue-role
    text: Glue assumes the IAM role supplied to a job to call other services on its behalf.
    source: https://docs.aws.amazon.com/glue/latest/dg/create-an-iam-role.html
  - id: execution
    text: Athena requires GetDataAccess on its user; other integrated services require it on their execution role.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/access-control-underlying-data.html
  - id: support
    text: For standard catalog tables, Athena SQL and Redshift Spectrum support row and cell reads; Athena Spark and EMR on EKS do not support Lake Formation table permissions.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/working-with-services.html
  - id: datashares
    text: A producer authorizes a Redshift datashare for Lake Formation; the administrator registers it, creates a federated Glue database and grants access. Cross-Region sharing through this integration is unsupported.
    source: https://docs.aws.amazon.com/redshift/latest/dg/lf_datashare_overview.html
  - id: identity
    text: "With enhanced trusted identity propagation, Lake Formation authorizes the user and group names carried in the role session without a separate IAM Identity Center connection, and CloudTrail records the user next to the role."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/identity-center-integration.html
  - id: setup
    text: As of November 2026, IAM Identity Center offers a simplified trusted identity propagation experience with less configuration.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/trustedidentitypropagation-overview.html
  - id: emr-config
    text: "On EMR on EC2, runtime roles for Lake Formation are set up through a security configuration used to launch the cluster."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-lf-enable.html
  - id: spectrum
    text: "Redshift Spectrum uses a Lake Formation catalog through a cluster-attached IAM role or a federated IAM identity, and IAM role chaining is not allowed."
    source: https://docs.aws.amazon.com/redshift/latest/dg/spectrum-lake-formation.html
  - id: third-party
    text: "A third-party engine registered for Lake Formation credential vending must filter the S3 data itself and fail the query if it cannot enforce the permissions."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/how-vending-works.html
  - id: logging
    text: "CloudTrail logs GetDataAccess when a principal or integrated service requests temporary credentials for registered data; Redshift federated catalogs do not generate these events."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/logging-using-cloudtrail.html
cards:
  - id: lake-formation-029
    q: An Athena user has Lake Formation table access but cannot write query results. Which permissions need separate attention?
    a: IAM permissions for the S3 query results location. Lake Formation does not govern that location.
    facts: [athena]
  - id: lake-formation-030
    q: An EMR cluster should run separate jobs with different Lake Formation access. Which identity mechanism fits?
    a: EMR runtime roles associated with jobs or queries, with runtime role authorization enabled.
    facts:
      - emr
  - id: lake-formation-031
    q: A Glue job started by an authorized person lacks Lake Formation data access. Which role should be checked?
    a: The job execution role. Glue assumes the supplied role, and integrated execution roles need GetDataAccess.
    facts:
      - glue-role
      - execution
  - id: lake-formation-032
    q: Does Athena Spark have the same Lake Formation table permission support as Athena SQL?
    a: No. Athena Spark does not support querying catalog tables with Lake Formation permissions.
    facts:
      - support
    trap: true
  - id: lake-formation-033
    q: "An Amazon Redshift producer has authorized a datashare for AWS Lake Formation. What must the Lake Formation administrator still do before consumers can query it?"
    a: "Register the datashare, create a federated AWS Glue database for it and grant access.\nThe producer's authorization is only the first step."
    facts: [datashares]
  - id: lake-formation-034
    q: Several analysts share a carrier role. How can Lake Formation grants and auditing distinguish the analysts?
    a: Use enhanced trusted identity propagation to authorize user and group names and record the user alongside the role.
    facts:
      - identity
  - id: lake-formation-035
    q: With enhanced trusted identity propagation, must Lake Formation be connected separately to IAM Identity Center?
    a: No. Enable enhanced propagation in Identity Center and grant by user or group name in Lake Formation.
    facts: [identity]
    trap: true
  - id: lake-formation-059
    q: "Redshift Spectrum queries Lake Formation tables. Which identity should receive the grants?"
    a: "The cluster-attached IAM role, or the federated IAM identity that is configured.\nRole chaining cannot be used."
    facts: [spectrum]
  - id: lake-formation-060
    q: "A third-party query engine is registered to use Lake Formation credential vending. Who removes the rows that a user may not see?"
    a: "The engine itself.\nLake Formation returns credentials and policies, so register only engines you trust to enforce them."
    facts: [third-party]
    trap: true
  - id: lake-formation-061
    q: "An auditor needs to find which requests obtained data access to Lake Formation tables in S3. Which CloudTrail event helps?"
    a: "GetDataAccess.\nIt is logged when temporary credentials are requested. Redshift federated catalogs do not produce it."
    facts: [logging]
---
An engine's execution identity determines which AWS Lake Formation permissions it uses. Check that identity and the engine's supported filtering level before troubleshooting a grant.

### How it works

1. Identify the Athena caller, Glue job role or EMR runtime role involved in the request.
2. Grant the required API access and Lake Formation permissions to that execution identity.
3. Check engine support. Athena SQL supports fine-grained reads; Athena Spark does not support Lake Formation table permissions.
4. Protect Athena results and query history separately with IAM and workgroup boundaries.

| Integration | Configuration to inspect |
| --- | --- |
| Athena | Caller permissions, workgroup access and S3 results access |
| Glue jobs | Supplied job role and its API permissions |
| EMR | Runtime role authorization and Glue Data Catalog |
| Redshift datashares | Producer authorization, registration and federated database grants |

Enhanced trusted identity propagation carries a person's identity in a role session. Lake Formation can grant access to the user and their groups, and CloudTrail can identify the person behind the role. As of November 2026, the enhanced setup does not require a separate Lake Formation connection to IAM Identity Center.

### Exam cues

- If the question says a Glue starter can read a table but the job cannot, think the job role, because Glue assumes that role for service calls.
- If the question says Athena results are exposed after table access is revoked, think S3 results permissions and workgroups, because Lake Formation does not govern those files.
- If the question says shared roles obscure the person accessing data, think enhanced trusted identity propagation, because the session carries user identity.
- If the question says a partner engine reads Lake Formation data, think credential vending with a trusted engine, because the engine does the filtering.
- If the question says who obtained access to registered data, think GetDataAccess events in CloudTrail.

### Remember

- The user who starts a job can differ from its execution identity.
- EMR integration requires runtime role authorization.
- Lake Formation-managed Redshift datashares do not support cross-Region sharing.
- Redshift Spectrum grants go to the cluster role or federated identity, with no role chaining.

> **Trap:** A valid table grant cannot add a permission type that the chosen engine does not support.
