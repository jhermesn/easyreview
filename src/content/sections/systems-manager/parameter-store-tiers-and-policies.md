---
title: Parameter Store tiers and policies
level: associate
order: 130
facts:
  - id: parameter-resource-policy
    text: PutResourcePolicy can share an advanced Parameter Store parameter with another account.
    source: https://docs.aws.amazon.com/cli/latest/reference/ssm/put-resource-policy.html
  - id: parameter-shared-key
    text: A shared SecureString requires a customer managed KMS key shared separately with the recipient.
    source: https://docs.aws.amazon.com/cli/latest/reference/ssm/put-resource-policy.html
  - id: parameter-runtime-read
    text: A Parameter Store update is returned on the next read, so an application that reads it at runtime can use the new value without redeployment.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html
  - id: parameter-types
    text: Parameter Store supports String, comma-separated StringList and encrypted SecureString values.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/param-create-cli.html#param-create-cli
  - id: parameter-standard-size
    text: Standard parameter values can be up to 4 KB.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html#parameter-store-advanced-parameters
  - id: parameter-standard-count
    text: The standard tier supports 10000 parameters per account and Region.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html#parameter-store-advanced-parameters
  - id: parameter-standard-cost
    text: Standard parameters have no additional storage charge.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html#parameter-store-advanced-parameters
  - id: parameter-standard-cost-policy
    text: Standard parameters do not support parameter policies.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html#parameter-store-advanced-parameters
  - id: parameter-advanced-size
    text: Advanced parameter values can be up to 8 KB.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html#parameter-store-advanced-parameters
  - id: parameter-advanced-count
    text: The advanced tier supports 100000 parameters per account and Region.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html#parameter-store-advanced-parameters
  - id: parameter-advanced
    text: Advanced parameters incur charges.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html#parameter-store-advanced-parameters
  - id: parameter-advanced-policy
    text: Advanced parameters support parameter policies.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html#parameter-store-advanced-parameters
  - id: parameter-tier
    text: A standard parameter can become advanced; an advanced parameter cannot be changed back to
      standard.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html#parameter-store-tiers-limitations
  - id: parameter-share
    text: Cross-account sharing through AWS RAM requires advanced parameters.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-shared-parameters.html#prereqs
  - id: parameter-version
    text: Parameter values begin at version one.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-versions.html#sysman-paramstore-versions
  - id: parameter-version-increment
    text: Parameter Store keeps earlier parameter values as numbered versions; writing a value again, including a value retrieved from an older version, creates a new version.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-versions.html#sysman-paramstore-versions
  - id: parameter-version-latest
    text: Requests without a parameter version use the latest version.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-versions.html#sysman-paramstore-versions
  - id: parameter-missing-version
    text: Requesting a nonexistent parameter version fails rather than falling back to latest.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-versions.html#sysman-paramstore-versions
  - id: parameter-rotation
    text: AWS recommends Secrets Manager for credentials requiring automatic rotation.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html#parameter-store-policies
  - id: regional
    text: Parameter Store parameters belong to one account and Region, so each Region needs its own parameter, for example with that Region's AMI ID.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html
  - id: higher-throughput
    text: "Parameter Store has a default throughput quota for API transactions per second; higher throughput can be turned on for heavier workloads, at extra charge."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-throughput.html#parameter-store-throughput
  - id: ssm-vpc-endpoints
    text: "Systems Manager can be reached through interface VPC endpoints (AWS PrivateLink), so managed nodes and applications in a VPC need no public endpoint access."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/setup-create-vpc.html
  - id: hierarchies
    text: "Parameter Store names can form hierarchies of up to 15 levels separated by forward slashes, and GetParametersByPath returns all parameters under a chosen level."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-hierarchies.html#ps-hierarchy-queries
  - id: "secrets-manager-pricing"
    text: "AWS Secrets Manager charges for stored secrets and API calls to retrieve them."
    source: "https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-startup-security-baseline/wkld-03.html"
  - id: "kms-pricing"
    text: "Customer managed AWS KMS keys incur key and API usage charges; AWS managed KMS keys have no charge for the key itself."
    source: "https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-startup-security-baseline/wkld-03.html"
  - id: parameter-recursive
    text: GetParametersByPath supports recursive retrieval of parameters below a path.
    source: https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_GetParametersByPath.html#systemsmanager-GetParametersByPath-request-Recursive
  - id: parameter-iam-scope
    text: "Parameter Store IAM policies can limit retrieval actions to selected parameter ARNs or name prefixes; GetParametersByPath authorizes the requested path and can return its descendants even when another action denies a child parameter."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-access.html#sysman-paramstore-access
  - id: parameter-intelligent-tiering
    text: "When Intelligent-Tiering is used, Parameter Store automatically upgrades a standard parameter to advanced if its data type changes to url, json, or jsonc."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html#parameter-store-tier-settings-overview
cards:
  - id: systems-manager-152
    q: What permissions does a cross-account Systems Manager SecureString share require?
    a: Share an advanced parameter and separately grant access to its customer managed KMS key.
    facts: [parameter-resource-policy, parameter-shared-key]
  - id: systems-manager-151
    q: How can an application use an updated Systems Manager Parameter Store value without redeployment?
    a: Read the parameter at runtime. The next read returns the updated value.
    facts: [parameter-runtime-read]
  - id: systems-manager-005
    q: How do Systems Manager Parameter Store standard and advanced parameters differ?
    a: "Standard: 4 KB values, 10000 parameters per account and Region, no additional storage charge and
      no policies. Advanced: 8 KB, 100000 parameters, charges, policies and AWS RAM sharing.
      Advanced parameters cannot be downgraded."
    trap: true
    facts:
      - parameter-standard-size
      - parameter-standard-count
      - parameter-standard-cost
      - parameter-standard-cost-policy
      - parameter-advanced-size
      - parameter-advanced-count
      - parameter-advanced
      - parameter-advanced-policy
      - parameter-share
      - parameter-tier
  - id: systems-manager-072
    q: A deployment must keep using a reviewed Systems Manager parameter value after later edits. How
      should it retrieve the value?
    a: Specify the parameter version. Value changes create numbered versions; omitting a version
      retrieves the latest, and requesting a nonexistent version fails.
    facts:
      - parameter-version
      - parameter-version-increment
      - parameter-version-latest
      - parameter-missing-version
  - id: systems-manager-074
    q: "A deployment needs to store an encrypted credential in AWS Systems Manager Parameter Store. Which parameter type should it use?"
    a: "SecureString. Parameter Store supports encrypted SecureString values."
    facts:
      - parameter-types
  - id: systems-manager-088
    q: Which Systems Manager Parameter Store types represent text, a comma-separated list and an
      encrypted value?
    a: String for text, StringList for a comma-separated list, and SecureString for an encrypted value.
    facts:
      - parameter-types
  - id: systems-manager-111
    q: A template reads a golden AMI ID from Parameter Store and must deploy in three Regions. What is needed?
    a: A parameter in each Region holding that Region's AMI ID; parameters are Regional.
    facts: [regional]
  - id: systems-manager-113
    q: "An application reading parameters heavily gets ThrottlingException from Parameter Store. What setting helps?"
    a: "Turn on higher throughput for Parameter Store (extra charge), or cache the values in the application."
    facts: [higher-throughput]
  - id: systems-manager-117
    q: "Applications in private subnets with no NAT gateway must read AWS Systems Manager Parameter Store values. What should the VPC add?"
    a: "An interface VPC endpoint for Systems Manager (AWS PrivateLink)."
    facts: [ssm-vpc-endpoints]
  - id: systems-manager-119
    q: "An application must load every AWS Systems Manager Parameter Store value for /prod/payments/ at startup. Which naming and API fit?"
    a: "Hierarchical names such as /prod/payments/db-url, read with GetParametersByPath (recursively if needed)."
    facts: [hierarchies, parameter-recursive]
  - id: systems-manager-128
    q: "When comparing AWS Secrets Manager and KMS costs for a Systems Manager Parameter Store design, which charges should a team consider?"
    a: "Secrets Manager charges for secrets and retrieval API calls. Customer managed KMS keys have key and API usage charges."
    facts: [secrets-manager-pricing, kms-pricing]
  - id: systems-manager-153
    q: "How can an application restore an earlier AWS Systems Manager Parameter Store setting while continuing to request the latest version?"
    a: "Retrieve the earlier numbered version and write its value back as a new version. Unversioned reads then use that latest version."
    facts: [parameter-version-increment, parameter-version-latest]
  - id: systems-manager-154
    q: "How can an application role limit AWS Systems Manager Parameter Store reads to its own configuration names?"
    a: "Allow the required retrieval actions on the intended parameter ARNs or prefixes. Avoid granting a broader ancestor path through GetParametersByPath."
    facts: [parameter-iam-scope]
  - id: systems-manager-155
    q: "An application changes an AWS Systems Manager Parameter Store standard parameter to the json data type while using Intelligent-Tiering. What happens to its tier?"
    a: "It becomes an advanced parameter automatically. The json data type requires the advanced tier."
    facts: [parameter-intelligent-tiering]
revised:
  - date: 2026-12-18
    note: "Added automatic advanced-tier promotion for supported data type changes with Intelligent-Tiering."
    cards: []
  - date: 2026-12-17
    note: "Added restoration of earlier configuration values as new versions and parameter-scoped IAM retrieval controls."
    cards: []
  - date: 2026-11-23
    note: The hierarchy card now tests the maximum number of levels in a parameter name.
    cards: []
---
Parameter Store keeps application configuration as named values. The tier determines storage limits and policy support; the parameter type determines how the value is represented.

### How it works

1. Choose `String` for text, `StringList` for a comma-separated list, or `SecureString` for an encrypted value.
2. Choose the standard or advanced tier. Upgrade a standard parameter if its size, policy or sharing needs require advanced. With Intelligent-Tiering, changing a standard parameter to the `url`, `json`, or `jsonc` data type upgrades it to advanced automatically.
3. Update the value to create a numbered version. Request a specific version when a deployment must retain a reviewed value. To restore an earlier setting for unversioned readers, retrieve that version and write its value back as a new version.
4. Attach parameter policies to an advanced parameter when needed. Limit IAM retrieval permissions to the application's parameter ARNs or prefixes. Keep `GetParametersByPath` permissions narrow: they apply to the requested path and can expose descendant parameters despite a deny on another retrieval action.

| Property | Standard | Advanced |
|---|---|---|
| Value size | 4 KB | 8 KB |
| Parameters per account and Region | 10000 | 100000 |
| Storage charge | No additional charge | Charged |
| Parameter policies | Unsupported | Supported |
| Cross-account AWS RAM sharing | Unsupported | Supported |

### Exam cues

- If the question says another account must decrypt a shared SecureString, think separate KMS key access, because sharing the advanced parameter does not grant access to its key.
- If the question says application configuration must change without a deployment, think a runtime Parameter Store read, because the next read returns the updated value.
- If the question says compare secret storage costs, think Secrets Manager secret and retrieval charges plus applicable KMS key and usage charges.
- If the question says configuration needs parameter policies, think the advanced tier, because standard parameters do not support policies.
- If the question says credentials require automatic rotation, think Secrets Manager, because AWS recommends it for that requirement.
- If the question says reuse configuration across accounts, think advanced parameters with AWS RAM, because standard parameters cannot use that sharing feature.
- If the question says an AMI parameter is needed in multiple Regions, think a parameter in each Region, because parameters belong to one account and Region.
- If the question says heavy parameter reads are throttled, think higher throughput, because it raises the API transaction quota at extra charge.

### Remember

- Intelligent-Tiering automatically upgrades a standard parameter to advanced when its data type changes to `url`, `json`, or `jsonc`.
- Version one is initial; edits increment it. Restoring an older value creates another version.
- Scope parameter retrieval by action and ARN; a broad path read can expose descendant values.
- No version specified means latest; a nonexistent version causes an error.
- Private subnets reach Systems Manager through interface VPC endpoints.
- Hierarchies: up to 15 levels; GetParametersByPath reads everything under a level.

> **Trap:** Shrinking an advanced value does not permit downgrading the parameter.

