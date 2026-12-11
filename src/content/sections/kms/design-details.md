---
title: KMS design controls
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
  - id: sign-permission
    text: "Creating a digital signature with an asymmetric KMS signing key requires kms:Sign permission."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_Sign.html
  - id: verify-permission
    text: "Checking a digital signature through the KMS Verify API requires kms:Verify permission."
    source: https://docs.aws.amazon.com/kms/latest/APIReference/API_Verify.html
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
  - id: kms-081
    q: "An AWS KMS signing system separates release publishers from KMS-based signature checkers. Which permission should publishers receive for signature creation?"
    a: "`kms:Sign` on the asymmetric signing key. Grant verification separately to callers that only check signatures."
    facts: [sign-permission, verify-permission]
  - id: kms-082
    q: "A release checker must validate digital signatures through AWS KMS without creating signatures. Which KMS permission does it need?"
    a: "`kms:Verify` on the asymmetric signing key. Signature creation is authorized separately."
    facts: [verify-permission]
---
AWS KMS and the AWS Encryption SDK offer controls for key reuse, signatures, access, and rotation. Choose each control for the operation or permission it needs to govern.

### How it works

1. The AWS Encryption SDK normally creates a data key for each encryption operation. Optional caching reuses data keys to reduce KMS requests, latency, and cost, at the security cost of reuse. The SDK can also use wrapping keys outside KMS, including raw AES-GCM and RSA keys.
2. An asymmetric KMS signing key uses its private key to sign. A verifier uses the matching public key and signing algorithm to check authenticity and integrity, in KMS or outside it. Signing requires `kms:Sign`; verification through KMS requires `kms:Verify`.
3. In a key policy, use `aws:PrincipalOrgID` or `aws:PrincipalOrgPaths` to scope listed actions to principals in an organization or organizational unit. Use `aws:PrincipalIsAWSService` to identify AWS service principals when writing a Deny exception.
4. AWS services commonly create grants for tasks and retire them afterward. `kms:GrantIsForAWSResource` limits grant management requests to those made by an integrated service on a principal's behalf. `kms:ViaService` limits listed key permissions to requests through a named service and Region.
5. Choose an automatic rotation period within the supported range. The AWS Config managed rule `cmk-backing-key-rotation-enabled` checks whether automatic rotation is enabled, but has no parameters for an age limit.

### Exam cues

- If the question says frequent data key requests are slowing an application, think data key caching, because reuse can reduce KMS calls at a security cost.
- If the question says customers must check a signed release without calling KMS, think the public key and matching signing algorithm, because verification can happen outside KMS.
- If the question says allow an organization while exempting AWS service principals from a Deny, think `aws:PrincipalOrgID` and `aws:PrincipalIsAWSService`, because they identify the organization and service callers.
- If the question says a service may create grants on a principal's behalf, think `kms:GrantIsForAWSResource`, because it limits the listed grant operations to integrated service requests.
- If the question says use a key only through EBS in a Region, think `kms:ViaService` with `ec2.<region>.amazonaws.com`, because EBS uses the EC2 service identifier.
- If the question says enforce a rotation age, think a separate age check, because the managed Config rule checks enablement without a period parameter.

### Remember

- A custom automatic rotation period can be 90 to 2560 days.
- `kms:Sign` authorizes signing; `kms:Verify` authorizes verification through KMS.
- The SDK can use supported wrapping keys outside KMS.

> **Trap:** Enabling the managed Config rotation rule does not enforce a specific rotation period. The rule has no parameters.
