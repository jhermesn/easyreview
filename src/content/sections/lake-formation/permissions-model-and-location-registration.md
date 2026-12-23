---
title: Permissions model and registered locations
level: associate
order: 20
facts:
  - id: api-access
    text: Reading registered data requires Lake Formation table permissions and IAM lakeformation:GetDataAccess; the caller also needs IAM access to the service APIs it uses.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/access-control-underlying-data.html
  - id: vending
    text: Lake Formation assumes the role selected during S3 location registration and gives integrated engines temporary credentials for that location.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/access-control-underlying-data.html
  - id: bypass
    text: Lake Formation permissions do not block direct S3 access allowed by IAM or bucket policies.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/access-control-underlying-data.html
  - id: admin
    text: Data lake administrators can grant themselves permissions and have implicit metadata and location privileges; administration alone does not grant SELECT on tables created by others.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/implicit-permissions.html
  - id: metadata
    text: CREATE_TABLE permits table creation in a database; DESCRIBE exposes metadata without granting access to the underlying data.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/lf-permissions-reference.html
  - id: table
    text: Table permissions include SELECT for queries, INSERT and DELETE for data operations, and ALTER and DROP for catalog changes.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/lf-permissions-reference.html
  - id: location
    text: Creating catalog objects that point to registered storage needs explicit or implicit data location permission; querying data does not need DATA_LOCATION_ACCESS.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/access-control-underlying-data.html
  - id: delegate
    text: A permission granted with the grant option can be passed to other principals.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/access-control-underlying-data.html
  - id: defaults
    text: Initial compatibility settings give IAMAllowedPrincipals Super on existing resources and enable IAM-only defaults for new resources, leaving access controlled by IAM.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html
  - id: migration
    text: For a full migration, inventory existing IAM access, grant equivalent Lake Formation access, verify grants, revoke IAMAllowedPrincipals Super, register each location, test access, then remove old fine-grained IAM policies.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/upgrade-glue-lake-formation.html
  - id: engines
    text: "Athena, Glue, EMR and Redshift Spectrum integrate with Lake Formation, obtain temporary credentials and apply filtering; Lake Formation permissions replace complex S3 bucket policies and the matching IAM policies."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/how-it-works.html
  - id: kms
    text: "For an encrypted registered location, the registration role needs encrypt and decrypt permission on the KMS key, from IAM or the key policy; a location encrypted with an AWS managed key cannot use the Lake Formation service-linked role."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/register-encrypted.html
  - id: blueprint
    text: "A Lake Formation blueprint creates a workflow of Glue crawlers, jobs and triggers that loads data from a JDBC database or from log files such as CloudTrail and load balancer logs into the data lake, on demand or on a schedule."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/workflows-about.html
  - id: blueprint-types
    text: "The database snapshot blueprint reloads all tables, while the incremental one loads only new rows by bookmark and suits sources whose existing rows are not updated."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/workflows-about.html
cards:
  - id: lake-formation-006
    q: An Athena query through Lake Formation has SELECT and GetDataAccess but no direct S3 allow. How can the engine read registered data?
    a: With temporary credentials from Lake Formation, using the location registration role.
    facts:
      - vending
  - id: lake-formation-007
    q: A Lake Formation reader can download a complete S3 object despite restricted table grants. What must be checked?
    a: Direct S3 permissions in IAM and bucket policies. They can bypass Lake Formation controls.
    facts:
      - bypass
    trap: true
  - id: lake-formation-008
    q: Does becoming a Lake Formation data lake administrator automatically grant SELECT on tables created by others?
    a: No. The administrator can grant SELECT to themselves, but administration alone does not supply it.
    facts:
      - admin
    trap: true
  - id: lake-formation-009
    q: A Lake Formation role can query a table but cannot create a table at a different registered prefix. Which permission category should be checked?
    a: Data location permission, plus CREATE_TABLE on the database. Location access controls catalog creation, not queries.
    facts:
      - location
      - metadata
  - id: lake-formation-010
    q: What lets a Lake Formation permission recipient grant the same permission onward?
    a: The grant option for that permission.
    facts:
      - delegate
  - id: lake-formation-011
    q: Why do new Lake Formation grants fail to restrict a table with Super granted to IAMAllowedPrincipals?
    a: The compatibility grant leaves access governed by IAM. Revoke it for full Lake Formation enforcement and update defaults for future resources.
    facts:
      - defaults
      - migration
    trap: true
  - id: lake-formation-012
    q: What comes before removing old fine-grained IAM policies during a full Lake Formation migration?
    a: Inventory and replicate access, verify grants, revoke compatibility grants, register locations and test access.
    facts:
      - migration
  - id: lake-formation-013
    q: Does Lake Formation DESCRIBE let an analyst query table data?
    a: No. DESCRIBE grants metadata visibility; SELECT grants query access.
    facts:
      - metadata
      - table
    trap: true
  - id: lake-formation-052
    q: "A Lake Formation location in S3 is encrypted with a KMS key. Which principal needs permission on the key for registered access?"
    a: "The registration role, through IAM or the key policy.\nA key managed by AWS also rules out the service-linked role."
    facts: [kms]
  - id: lake-formation-053
    q: "Athena, Glue, EMR and Redshift Spectrum read the same S3 data, with access rules repeated in many bucket and IAM policies. What reduces them to one place?"
    a: "Lake Formation permissions.\nIntegrated engines use temporary credentials and apply the grants."
    facts: [engines]
  - id: lake-formation-066
    q: "A team wants to load a relational database into a Lake Formation data lake every night without writing Glue jobs. What does Lake Formation offer?"
    a: "A **blueprint**. It creates a workflow with the Glue crawlers, jobs and triggers, on demand or on a schedule."
    facts: [blueprint]
  - id: lake-formation-067
    q: "Rows in a source database are often updated in place. Which Lake Formation blueprint keeps the data lake consistent with it?"
    a: "The **database snapshot** blueprint, which reloads the tables.\nThe incremental blueprint loads only new rows and misses changes to old ones."
    trap: true
    facts: [blueprint-types]
diagrams:
  - id: credential-vending
    title: Authorized access to registered storage
    width: 780
    height: 200
    nodes:
      - id: engine
        label: Query engine
        x: 20
        y: 100
        w: 180
        h: 56
      - id: lf
        label: Lake Formation
        x: 290
        y: 15
        w: 180
        h: 72
        icon: lake-formation
        tone: security
      - id: s3
        label: Registered data
        x: 560
        y: 90
        w: 180
        h: 72
        icon: simple-storage-service
        tone: storage
    edges:
      - from: engine
        to: lf
        step: 1
      - from: engine
        to: s3
        step: 2
    steps:
      - Lake Formation authorizes the engine request and supplies credentials from the registered role.
      - The engine uses those temporary credentials to fetch registered data from S3.
    facts:
      - vending
      - engines
---
AWS Lake Formation separates catalog permissions from access to registered S3 data. Registration gives integrated query engines a role to use when Lake Formation authorizes data access.

### How it works

1. Inventory current users and job roles, then grant equivalent Lake Formation permissions and IAM API access.
2. Verify the grants before revoking `IAMAllowedPrincipals` Super for a full migration.
3. Register each S3 location with its storage access role. The engine obtains temporary credentials through Lake Formation.
4. Test access, change defaults for future catalog resources and remove obsolete direct S3 permissions.

| Permission | What it controls | What it does not grant |
| --- | --- | --- |
| CREATE_TABLE | Table creation in a database | Automatic access to every registered location |
| DESCRIBE | Metadata visibility | Queries against underlying data |
| SELECT | Table queries | Creation of catalog objects at a location |
| DATA_LOCATION_ACCESS | Catalog objects pointing at registered storage | Data reads |

### Exam cues

- If the question says a reader downloads files despite a table restriction, think direct S3 permissions, because Lake Formation does not intercept those requests.
- If the question says table creation fails at a registered prefix, think data location permissions, because query permissions govern a different operation.
- If the question says an administrator cannot read another user's table, think an explicit SELECT grant, because administrative authority is not implicit data access.
- If the question says registered data is encrypted and engines fail to read it, think the registration role on the KMS key, because that role reads the location.

### Remember

- IAM API permissions and Lake Formation grants work together.
- Grant option permits delegation.
- Blueprints load databases and logs: snapshot reloads everything, incremental adds new rows.
- Initial IAM-only compatibility settings must change for full enforcement.

> **Trap:** Registration does not remove existing direct S3 access. Remove that access when migrating readers to Lake Formation.
