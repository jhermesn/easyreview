---
title: "Roles Anywhere: trust, attributes and revocation"
level: professional
order: 230
facts:
  - id: ra-trust-actions
    text: A role used with IAM Roles Anywhere must let rolesanywhere.amazonaws.com call sts:AssumeRole, sts:SetSourceIdentity and sts:TagSession.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/trust-model.html
  - id: ra-account-boundary
    text: Without conditions in role trust policies, a certificate issued under any trust anchor in the account can be used to assume any role there that trusts Roles Anywhere.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/introduction.html
  - id: ra-conditions
    text: AWS recommends trust policy conditions on the certificate subject and issuer, and the trust anchor is tied to a role with aws:SourceArn.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/getting-started.html
  - id: ra-tags
    text: Subject, issuer and Subject Alternative Name fields of the certificate become principal tags, and the subject common name becomes the source identity.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/trust-model.html
  - id: ra-profile
    text: A profile can list many roles but has one session policy definition, which limits the permissions of every session that uses the profile.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/introduction.html
  - id: ra-duration
    text: The credential helper can request sessions from 15 minutes to 12 hours.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/credential-helper.html
  - id: ra-helper
    text: The credential helper works with the SDK credential_process feature, so SDKs refresh the credentials before they expire.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/credential-helper.html
  - id: ra-keys
    text: The credential helper can use private keys held in a TPM, in PKCS#11 tokens or HSMs, or in the Windows and macOS certificate stores.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/credential-helper.html
  - id: ra-crl-import
    text: Imported CRLs are checked during authentication but must be imported again when the CA publishes a new one, and OCSP cannot be used.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/trust-model.html#revocation
  - id: ra-crl-auto
    text: "A trust anchor can check the CRL distribution points in certificates automatically. The setting is off by default, and requests are denied when revocation status cannot be confirmed."
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/trust-model.html#crl-distribution-point-revocation
  - id: ra-crl-auto-launch
    text: "IAM Roles Anywhere added automatic revocation checking with CRL distribution points in November 2026."
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/iam-roles-anywhere-cdp/
  - id: ra-disable
    text: While a trust anchor is disabled, requests for temporary credentials that specify it are not authorized.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/APIReference/API_DisableTrustAnchor.html
  - id: ra-expiry
    text: By default, Roles Anywhere notifies 45 days before CA and end-entity certificates expire, through channels that include Amazon EventBridge and AWS Health.
    source: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/customize-notification-settings.html
cards:
  - id: iam-204
    q: An IAM role for IAM Roles Anywhere trusts `rolesanywhere.amazonaws.com` for `sts:AssumeRole` only. What else must the trust policy allow?
    a: "`sts:SetSourceIdentity` and `sts:TagSession`."
    facts: [ra-trust-actions]
  - id: iam-205
    q: An account has two IAM Roles Anywhere trust anchors. A role trusts the service with no conditions. Can certificates from either CA assume it?
    a: "Yes. The trust boundary is the account.\nAdd conditions for the trust anchor ARN and certificate attributes."
    trap: true
    facts: [ra-account-boundary, ra-conditions]
  - id: iam-206
    q: Only servers whose certificate carries a given organizational unit may assume an IAM role through Roles Anywhere. How is that enforced?
    a: "A trust policy condition on the `aws:PrincipalTag` value from the certificate subject.\nAlso tie the role to the trust anchor with `aws:SourceArn`."
    facts: [ra-tags, ra-conditions]
  - id: iam-207
    q: Several IAM roles used through one IAM Roles Anywhere profile must all be held to the same narrower permissions. What can do this?
    a: "The profile's session policy.\nIt limits every session made with the profile and grants nothing."
    facts: [ra-profile]
  - id: iam-208
    q: A long-running application on an on-premises server uses an AWS SDK with IAM Roles Anywhere. How are credentials renewed without custom code?
    a: "Configure the credential helper through `credential_process`.\nThe SDK refreshes the credentials before expiry."
    facts: [ra-helper]
  - id: iam-209
    q: Private keys for IAM Roles Anywhere certificates must not sit in plain files on the servers. What does the credential helper support?
    a: "Keys in a TPM, PKCS#11 token or HSM, or the Windows or macOS certificate store."
    facts: [ra-keys]
  - id: iam-210
    q: A team wants IAM Roles Anywhere to reject a revoked certificate by querying an OCSP responder. Is this possible?
    a: "No. Use CRLs, either imported or read from the distribution points in the certificates."
    trap: true
    facts: [ra-crl-import, ra-crl-auto]
  - id: iam-211
    q: Revocations must take effect in IAM Roles Anywhere without someone importing each new CRL. What can be turned on?
    a: "Automatic revocation checking on the trust anchor.\nRequests are denied if the status cannot be confirmed, so keep distribution points reachable."
    facts: [ra-crl-auto, ra-crl-auto-launch]
  - id: iam-212
    q: A certificate authority registered in IAM Roles Anywhere is believed compromised. How can new credential requests through it be stopped quickly?
    a: "Disable its trust anchor.\nRequests that specify it are then unauthorized."
    facts: [ra-disable]
  - id: iam-222
    q: Operators of IAM Roles Anywhere want warning before workload certificates expire. What does the service offer by default?
    a: "Expiry notifications 45 days ahead, through Amazon EventBridge and AWS Health."
    facts: [ra-expiry]
---
The basic setup lets any valid certificate from your CA get a role. At scale you decide which certificate may use which role, how far its permissions reach and how to shut one out.

### How it works

1. A trust anchor registers the CA, and the role trusts the Roles Anywhere service principal.
2. The workload signs a `CreateSession` request with its private key, naming the anchor, profile and role.
3. Roles Anywhere validates the certificate, checks revocation, and turns certificate fields into session tags.
4. Trust policy conditions, then the role's policies narrowed by the profile, decide what the session can do.

| To stop | Use |
|---|---|
| One certificate | CRL, imported or checked automatically |
| Everything from one CA | Disable the trust anchor |
| The wrong workload using a role | Conditions on certificate tags and anchor ARN |

It suits servers, containers and applications outside AWS that can hold X.509 certificates. See IAM Identity Center for people.

### Exam cues

- If the question says only certain certificates may assume a role, think conditions on principal tags, because certificate fields become tags.
- If the question says one CA must not reach roles meant for another, think `aws:SourceArn`, because the account is the default boundary.
- If the question says block a stolen server certificate, think CRL revocation, because disabling the anchor blocks every certificate from that CA.
- If the question says warn before certificates expire, think Roles Anywhere expiry notifications, because they arrive through EventBridge and Health.

### Remember

- Trust policy actions: `AssumeRole`, `SetSourceIdentity`, `TagSession`.
- Helper sessions: 15 minutes to 12 hours.
- CRLs, not OCSP. Automatic checking is off by default.
- Expiry notice 45 days ahead by default.

> **Trap:** A registered CA is not enough restriction. Without conditions, every certificate it issues can use the role.
