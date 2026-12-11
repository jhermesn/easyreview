---
title: "PLACEHOLDER kms/design-details"
level: associate
order: 115
facts:
  - id: data-key-caching
    text: "The AWS Encryption SDK normally creates a new data key for each encryption operation. Optional data key caching reuses keys to reduce KMS requests, latency, and cost; use it only when the benefit justifies the security cost of reuse."
    source: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/data-key-caching.html
  - id: signature-verification
    text: "A KMS asymmetric digital signature uses the private key; the matching public key and signing algorithm let a verifier check message integrity and authenticity in KMS or outside it."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_Verify.html
  - id: sdk-wrapping-keys
    text: "The AWS Encryption SDK can wrap data keys with KMS keys or other supported wrapping keys, including raw AES-GCM and RSA keys; AWS KMS is not required."
    source: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/concepts.html#master-key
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
  - id: sign-permission
    text: "Creating a digital signature with an asymmetric KMS signing key requires kms:Sign permission."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_Sign.html
  - id: verify-permission
    text: "Checking a digital signature through the KMS Verify API requires kms:Verify permission."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_Verify.html
  - id: auto-range
    text: A custom automatic rotation period can be 90 to 2560 days.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotating-keys-enable.html#rotate-keys-console
  - id: config-rule
    text: The cmk-backing-key-rotation-enabled managed Config rule checks whether automatic rotation is enabled
      and has no parameters.
    source: https://docs.aws.amazon.com/config/latest/developerguide/cmk-backing-key-rotation-enabled.html
cards:
  - id: kms-066
    q: "An AWS Encryption SDK application is limited by frequent AWS KMS data-key requests. Which optional design can reduce those calls, and what security tradeoff does it introduce?"
    a: "Data key caching. It can reduce KMS calls, latency, and cost, but reuses data keys, so bound reuse with cache security thresholds."
    facts: [data-key-caching]
  - id: kms-070
    q: "A software distributor signs releases with an asymmetric AWS KMS key. How can customers check authenticity and detect modified releases without calling KMS?"
    a: "Verify the signature with the downloaded public key and matching signing algorithm. KMS signs with the private key; public-key verification checks authenticity and integrity."
    facts: [signature-verification]
  - id: kms-072
    q: "An application needs AWS Encryption SDK client-side encryption while retaining wrapping keys outside AWS KMS. Is a KMS key mandatory?"
    a: "No. The SDK supports other wrapping keys, including raw AES-GCM and RSA keys. The application must protect and manage those keys."
    trap: true
    facts: [sdk-wrapping-keys]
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
  - id: kms-081
    q: "An AWS KMS signing system separates release publishers from KMS-based signature checkers. Which permission should publishers receive for signature creation?"
    a: "`kms:Sign` on the asymmetric signing key. Grant verification separately to callers that only check signatures."
    facts: [sign-permission, verify-permission]
  - id: kms-082
    q: "A release checker must validate digital signatures through AWS KMS without creating signatures. Which KMS permission does it need?"
    a: "`kms:Verify` on the asymmetric signing key. Signature creation is authorized separately."
    facts: [verify-permission]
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
