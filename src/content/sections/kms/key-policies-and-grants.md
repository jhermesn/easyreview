---
title: Key policies and grants
level: associate
order: 10
facts:
  - id: one-policy
    text: Every KMS key must have a key policy; a key shared through AWS RAM also has an AWS_RAM key policy that AWS RAM creates and manages.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
  - id: policy-access
    text: A key policy is the resource permission document controlling who can manage or use its KMS key.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
  - id: regional-policy
    text: A key policy applies to its key in its Region, not to keys in other Regions.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
  - id: iam-delegation
    text: IAM allow policies grant access only when the key policy enables IAM delegation.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
  - id: iam-deny
    text: An IAM deny applies even when the key policy does not enable IAM delegation.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
  - id: root-statement
    text: The default account-principal statement uses the account root ARN and kms:* to enable IAM delegation; it
      does not give every IAM identity key access.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-default.html#key-policy-default-allow-root-enable-iam
  - id: api-default
    text: Creating a key programmatically without a key policy produces the account IAM-delegation statement as
      its default policy.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-default.html#key-policy-default
  - id: console-default
    text: The console default policy adds selected key administrators and key users to the account-delegation
      statement.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-default.html#key-policy-default
  - id: user-use
    text: For symmetric encryption keys, the console key-user statement grants Encrypt, Decrypt, ReEncrypt,
      GenerateDataKey, and DescribeKey permissions.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-default.html#key-policy-users-crypto
  - id: cross-policies
    text: Policy-based cross-account key access requires an allow in the owning key policy and an allow in the
      caller account IAM policy.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html
  - id: grant-purpose
    text: A grant gives a grantee specified allowed operations on one KMS key without editing key or IAM policies.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/grants.html#grants
  - id: grant-lifecycle
    text: Authorized callers remove grant permissions by retiring or revoking the grant.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/grants.html#grants
  - id: grant-services
    text: AWS services commonly create grants to use KMS keys for a task and retire them when the task finishes.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/grants.html#grants
  - id: grant-context
    text: Encryption-context constraints can limit grant permissions for symmetric encryption keys.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/grants.html#grants
  - id: creator-no-auto-access
    text: The IAM principal that creates a KMS key receives no automatic permissions to manage or use the key.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html
  - id: createkey-initial-policy
    text: A principal permitted to call CreateKey can define the initial key policy during creation and grant itself permissions to the key.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html
  - id: principal-org-id
    text: A KMS key policy can use the aws:PrincipalOrgID or aws:PrincipalOrgPaths condition key so that only principals in a given organization or organizational unit get the listed actions.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/allow-org-ou-to-use-key.html#allow-org-ou-to-use-key
  - id: principal-is-aws-service
    text: The global condition key aws:PrincipalIsAWSService evaluates to true when the caller is an AWS service principal rather than an IAM user or role.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-principalisawsservice
  - id: grant-for-aws-resource
    text: The kms:GrantIsForAWSResource condition key restricts CreateGrant, ListGrants, and RevokeGrant to requests made by an integrated AWS service on the principal's behalf.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/conditions-kms.html#conditions-kms-grant-is-for-aws-resource
  - id: via-service
    text: "The string condition key kms:ViaService restricts listed KMS key permissions to requests made through a named integrated AWS service and Region, using ec2.<region>.amazonaws.com for EBS integration."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/conditions-kms.html#conditions-kms-via-service
  - id: source-vpce
    text: "A KMS key policy can use aws:SourceVpce to restrict key operations to a specific interface VPC endpoint, though requests from integrated AWS services do not come through that endpoint and can fail unless exempted."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/vpce-policy-condition.html
diagrams:
  - id: kms-cross-account-policy-access
    title: Cross-account policy access requires permission on both sides
    width: 550
    height: 200
    nodes:
      - id: caller
        label: Caller role
        sub: IAM allows key operation
        icon: res-generic-application
        x: 30
        y: 60
        w: 200
        h: 86
        tone: user
      - id: key
        label: KMS key
        sub: key policy allows caller
        icon: key-management-service
        x: 320
        y: 60
        w: 200
        h: 86
        tone: security
    edges:
      - from: caller
        to: key
        step: 1
        label: authorize
    steps:
      - The caller account IAM policy and the owning account key policy must both authorize policy-based
        cross-account use.
cards:
  - id: kms-001
    q: Does an IAM allow policy alone authorize an identity to use an AWS KMS key?
    a: Only if the key policy enables IAM delegation. The default account-principal statement enables delegation;
      it does not automatically grant key use to every identity. IAM denies still apply.
    trap: true
    facts:
      - iam-delegation
      - root-statement
      - iam-deny
  - id: kms-002
    q: An application role has an IAM allow for kms:Decrypt but an AWS KMS call is denied. Which authorization
      settings should it check?
    a: Check whether the key policy enables IAM delegation and whether an explicit deny applies. For policy-based
      access from another account, both the key policy and caller IAM policy must allow it.
    trap: true
    facts:
      - iam-delegation
      - iam-deny
      - cross-policies
  - id: kms-016
    q: An application in account B must decrypt using a customer managed KMS key in account A through policies.
      Which accounts need policy changes?
    a: Allow the external caller in the key policy in A and delegate the required key operation through the caller
      IAM policy in B.
    facts:
      - cross-policies
  - id: kms-017
    q: An AWS service needs temporary AWS KMS key access for a task without repeated key-policy edits. Which
      permission mechanism fits?
    a: Use a grant with only the required operations, optionally constrained by encryption context. Retire or
      revoke it when access is no longer needed.
    facts:
      - grant-purpose
      - grant-context
      - grant-lifecycle
      - grant-services
  - id: kms-055
    q: "An IAM user creates a KMS key with a key policy that names neither the user nor the account, and no grant exists. Does creating the key let the user manage or use it?"
    a: "No. Creating a KMS key gives the creator no automatic permissions.\nThe caller of `CreateKey` can write the initial key policy to grant itself access, as long as the policy avoids lockout."
    trap: true
    facts:
      - creator-no-auto-access
      - createkey-initial-policy
  - id: kms-056
    q: "How can a KMS key policy allow principals across all accounts in an AWS organization while exempting AWS service principals from a Deny rule?"
    a: "Match `aws:PrincipalOrgID` to the organization ID in an Allow statement, and check `aws:PrincipalIsAWSService` to identify or exempt AWS service principals."
    facts:
      - principal-org-id
      - principal-is-aws-service
  - id: kms-057
    q: "How do you allow an IAM role to let EC2 and EBS create grants on a KMS key for encrypted volumes without letting the role create arbitrary grants directly?"
    a: "Add `kms:GrantIsForAWSResource` set to `true` on the key policy statement for `kms:CreateGrant`, `kms:ListGrants`, and `kms:RevokeGrant`."
    facts:
      - grant-services
      - grant-for-aws-resource
  - id: kms-058
    q: "A KMS key policy must allow a role to use a KMS key only through Amazon EBS in us-east-1, not via direct KMS API calls. Which condition key and value fit?"
    a: "Use `kms:ViaService` with `ec2.us-east-1.amazonaws.com`.\nEC2 is the service identifier used for Amazon EBS integration."
    trap: true
    facts:
      - via-service
  - id: kms-059
    q: "A KMS key policy restricts all key actions with aws:SourceVpce to an application VPC endpoint, and encrypted EBS or RDS operations start failing. Why?"
    a: "Calls that an integrated service such as EBS makes to KMS for you can fail a VPC or VPC endpoint condition, even when the original request came through that endpoint.\nWrite the condition so it doesn't apply to those service calls, or use a separate key for service-integrated encryption."
    trap: true
    facts:
      - source-vpce
---
AWS KMS authorizes key management and cryptographic operations, such as encryption and decryption, through key policies, IAM policies, and grants. A key policy is the permission document attached to one key. A principal is the identity making the request, such as a user, role, or AWS service.

### How it works

1. Start with the key policy. Every KMS key has one, and it controls that key in its own Region; AWS RAM adds its own `AWS_RAM` policy to keys it shares.
2. For IAM-based access, allow IAM delegation in the key policy, then grant the caller the required operation in IAM. The default account-principal statement uses the account root ARN, an AWS resource identifier, and `kms:*` to enable that delegation. It does not grant every identity access.
3. The console default policy adds the selected key administrators and key users to the account-delegation statement.
4. For policy-based access from another account, allow access in the owning key policy and in the caller account's IAM policy. An IAM deny can still block access even when IAM delegation is not enabled.
5. For task-specific access, create a grant, a removable set of allowed operations on one key. Its grantee is the identity receiving permission. Limit a symmetric key grant with encryption context, non-secret key-value data bound to the ciphertext. Retire or revoke the grant to remove its permissions.

| Access mechanism | Where it belongs | What it does |
| --- | --- | --- |
| Key policy | On one KMS key | Defines key access and can enable IAM delegation |
| IAM policy | On an identity | Grants delegated permissions or explicitly denies access |
| Grant | On one key for a grantee | Allows selected operations until retired or revoked |

Programmatic creation without a supplied policy produces the account-delegation statement. The creator receives no automatic permissions unless the initial policy passed to `CreateKey` grants them.

Condition keys further narrow key policies and grants:
- `aws:PrincipalOrgID` limits access or grants to principals in a specific AWS organization.
- `aws:PrincipalIsAWSService` distinguishes AWS service principals from IAM users and roles.
- `kms:GrantIsForAWSResource` limits grant management to integrated AWS services acting for a principal.
- `kms:ViaService` restricts key operations to requests routed through a named service and Region, such as `ec2.<region>.amazonaws.com` for EBS.
- `aws:SourceVpce` constrains requests to a specific interface VPC endpoint, which blocks integrated AWS services unless exempted.

### Exam cues

- If the question says IAM allows decrypt but KMS denies it, think key-policy delegation and explicit denies, because an IAM allow needs the key policy's permission to delegate.
- If the question says another account must use a key, think both owning key policy and caller IAM policy, because neither policy alone completes policy-based cross-account access.
- If the question says a service needs access for a task, think a grant, because the service can use and retire that permission without editing policies.
- If the question says restrict KMS key use to EBS in a Region, think `kms:ViaService` with `ec2.<region>.amazonaws.com`, because EBS integrates through the EC2 service identifier.
- If the question says integrated AWS services fail after adding `aws:SourceVpce`, think service-principal exemptions, because AWS services do not call KMS through your VPC endpoint.

### Remember

- Exactly one key policy per key; its scope is Regional.
- The account-principal statement enables IAM delegation.
- Grants allow operations and can be retired or revoked.

> **Trap:** The default account-principal statement enables IAM delegation; it does not give every IAM identity access to the key.
> **Trap:** A KMS key creator gets no automatic permissions to the key. Requiring `aws:SourceVpce` without exempting integrated AWS services blocks those services from calling KMS.
