---
title: KMS access conditions and rotation checks
level: professional
order: 125
facts:
  - id: principal-org-id
    text: A KMS key policy can use the aws:PrincipalOrgID or aws:PrincipalOrgPaths condition key so that only principals in a given organization or organizational unit get the listed actions.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/allow-org-ou-to-use-key.html#allow-org-ou-to-use-key
  - id: principal-is-aws-service
    text: The global condition key aws:PrincipalIsAWSService evaluates to true when the caller is an AWS service principal rather than an IAM user or role.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-principalisawsservice
  - id: grant-services
    text: AWS services commonly create grants to use KMS keys for a task and retire them when the task finishes.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/grants.html#grants
  - id: grant-for-aws-resource
    text: The kms:GrantIsForAWSResource condition key restricts CreateGrant, ListGrants, and RevokeGrant to requests made by an integrated AWS service on the principal's behalf.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/conditions-kms.html#conditions-kms-grant-is-for-aws-resource
  - id: via-service
    text: "The string condition key kms:ViaService restricts listed KMS key permissions to requests made through a named integrated AWS service and Region, using ec2.<region>.amazonaws.com for EBS integration."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/conditions-kms.html#conditions-kms-via-service
  - id: auto-range
    text: A custom automatic rotation period can be 90 to 2560 days.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotating-keys-enable.html#rotate-keys-console
  - id: config-rule
    text: The cmk-backing-key-rotation-enabled managed Config rule checks whether automatic rotation is enabled
      and has no parameters.
    source: https://docs.aws.amazon.com/config/latest/developerguide/cmk-backing-key-rotation-enabled.html
cards:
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
  - id: kms-022
    q: A team requires a 180-day AWS KMS automatic rotation period. Can the managed Config rotation rule enforce
      that age through a parameter?
    a: No. Configure the eligible key period, then use a custom age check if needed.
      `cmk-backing-key-rotation-enabled` has no parameters and checks enablement, not rotation age.
    trap: true
    facts:
      - auto-range
      - config-rule
---
KMS key policies can limit who uses a key and how AWS services act on a principal's behalf. Automatic rotation settings and AWS Config checks address a separate question: whether a key rotates at the required interval.

### How it works

1. Use `aws:PrincipalOrgID` in a key policy to scope listed actions to an organization, or `aws:PrincipalOrgPaths` to scope them to an organizational unit. `aws:PrincipalIsAWSService` identifies an AWS service principal, which can be used to exempt service principals from a Deny rule.
2. AWS services commonly create grants to use KMS keys for a task and retire them when the task finishes. Set `kms:GrantIsForAWSResource` to `true` for `kms:CreateGrant`, `kms:ListGrants`, and `kms:RevokeGrant` to restrict those requests to an integrated service acting on the principal's behalf.
3. Use `kms:ViaService` to restrict listed key permissions to requests through a named integrated service and Region. For Amazon EBS, the value uses the EC2 service identifier, such as `ec2.us-east-1.amazonaws.com`.
4. Set a custom automatic rotation period within the supported range. The AWS Config managed rule `cmk-backing-key-rotation-enabled` checks whether automatic rotation is enabled; it has no parameters. Use a separate age check when a specific period must be enforced.

### Exam cues

- If the question says allow an organization and exempt AWS service principals from a Deny, think `aws:PrincipalOrgID` and `aws:PrincipalIsAWSService`, because they identify the organization and service callers.
- If the question says allow a service to manage grants on a role's behalf, think `kms:GrantIsForAWSResource`, because it restricts the listed grant operations to integrated service requests.
- If the question says use a key only through EBS in `us-east-1`, think `kms:ViaService` with `ec2.us-east-1.amazonaws.com`, because EBS uses the EC2 service identifier.
- If the question says enforce a 180-day rotation period, think a separate age check, because the managed Config rule checks enablement without a period parameter.

### Remember

- A custom automatic rotation period can be 90 to 2560 days.
- `kms:GrantIsForAWSResource` applies to `CreateGrant`, `ListGrants`, and `RevokeGrant`.
- `kms:ViaService` names the integrated service and Region.

> **Trap:** The managed Config rotation rule does not enforce a specific rotation period. It checks enablement and has no parameters.
