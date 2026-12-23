---
title: Signing images and Lambda packages with Signer
level: professional
order: 10
facts:
  - id: profile-platform
    text: A signing profile designates the signing platform, such as Notation for container images or Lambda, and a signature validity period.
    source: https://docs.aws.amazon.com/signer/latest/developerguide/signing-profiles.html
  - id: managed-keys
    text: Signer manages the signing certificates and keys for Lambda and container image workflows.
    source: https://docs.aws.amazon.com/signer/latest/developerguide/signing-profiles.html
  - id: managed-signing
    text: "ECR managed signing signs images on push with the configured signing profiles and the identity of the pushing principal. Repository filters are optional, and profiles must be in the registry's Region."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/managed-signing.html
  - id: notation-manual
    text: A build job can sign an image digest with the Notation CLI and the Signer plugin, which pushes the signature to the same ECR private repository.
    source: https://docs.aws.amazon.com/signer/latest/developerguide/image-signing-steps.html
  - id: trust-policy
    text: A Notation trust policy lists the signing profile ARNs that are trusted when verifying image signatures.
    source: https://docs.aws.amazon.com/signer/latest/developerguide/image-verification.html
  - id: eks-verify
    text: On Amazon EKS, image signatures can be verified at admission with Gatekeeper and Ratify, or with Kyverno.
    source: https://docs.aws.amazon.com/eks/latest/userguide/image-verification.html
  - id: ecs-verify
    text: An Amazon ECS service lifecycle hook can invoke a Lambda function that validates image signatures during a deployment.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-signing-verification.html
  - id: lambda-zip
    text: Lambda code signing applies to event functions deployed as .zip archives and is checked at deployment, with no effect on execution.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html
  - id: lambda-container
    text: A Lambda function packaged as a container image cannot use code signing.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning-create.html
  - id: lambda-policy
    text: A code signing configuration warns by default, or enforces and blocks deployment, when the expiry, mismatch or revocation check fails; existing unsigned code keeps running.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html
  - id: revocation
    text: Signer can revoke a signature or a signing profile, revocation cannot be undone, and revoked signatures fail validation.
    source: https://docs.aws.amazon.com/signer/latest/developerguide/revocation.html
  - id: cross-account
    text: A profile owner can grant another account permission to sign with a profile for Lambda and container image platforms.
    source: https://docs.aws.amazon.com/signer/latest/developerguide/signing-profile-cross-account.html
cards:
  - id: signer-001
    q: Every image pushed to Amazon ECR must be signed with AWS Signer without adding signing tools to the build jobs. Which feature fits?
    a: |-
      ECR managed signing.
      ECR signs on push for repositories that match the signing configuration.
    facts: [managed-signing]
  - id: signer-002
    q: Amazon ECR managed signing is set up, but a build role that can push images produces signing failures. What should be checked?
    a: |-
      That the pushing principal may sign with the signing profile.
      Managed signing uses the identity of whoever pushes.
    trap: true
    facts: [managed-signing]
  - id: signer-003
    q: An Amazon EKS cluster must refuse pods whose images lack a valid AWS Signer signature. What does the check?
    a: |-
      An admission controller, such as Kyverno or Gatekeeper with Ratify.
      Signing alone does not stop an unsigned image from being deployed.
    trap: true
    facts: [eks-verify]
  - id: signer-004
    q: An Amazon ECS service deployment must verify image signatures before the new tasks take over. Where can the check run?
    a: In a Lambda function invoked by an ECS deployment lifecycle hook.
    facts: [ecs-verify]
  - id: signer-005
    q: A team wants AWS Lambda to reject unsigned deployment packages. A code signing configuration is attached with default settings. Is that enough?
    a: |-
      No. The default is Warn, which still allows deployment.
      Set the untrusted artifact policy to Enforce.
    trap: true
    facts: [lambda-policy]
  - id: signer-006
    q: "A build job, not Amazon ECR, must sign a container image with AWS Signer. What does the job run, and where does the signature go?"
    a: "The **Notation CLI with the Signer plugin**, on the image digest.\nThe plugin pushes the signature to the same ECR private repository."
    facts: [notation-manual]
  - id: signer-007
    q: A build pipeline that signs with an AWS Signer profile was compromised. How are its bad signatures made to fail verification?
    a: |-
      Revoke the affected signatures or the signing profile.
      Revocation is permanent.
    facts: [revocation]
  - id: signer-008
    q: A central security account owns the AWS Signer profile. How can a build role in another account sign with it?
    a: |-
      Grant that account permission on the signing profile.
      Verifiers then trust the profile ARN of the owner account.
    facts: [cross-account, trust-policy]
---
Signing answers who produced an artifact and whether it changed afterwards. It has two halves: something signs, and something else must verify before the artifact runs.

### How it works

1. Create a signing profile for the platform, container images or Lambda. Signer manages the certificates and keys.
2. Sign. ECR managed signing signs on push; a build job can instead use the Notation CLI with the Signer plugin.
3. Image signatures are stored in the repository next to the image and refer to its digest.
4. Verify where the artifact is deployed, against the trusted signing profile ARNs.
5. Revoke a signature or profile when it can no longer be trusted.

| Target | Verification | Note |
|---|---|---|
| Lambda .zip | Code signing configuration | Warn or Enforce at deployment |
| Amazon EKS | Admission controller | Kyverno, or Gatekeeper with Ratify |
| Amazon ECS | Lifecycle hook with Lambda, or a pipeline check | Runs during the deployment |

### Exam cues

- If the question says sign every pushed image with no build changes, think ECR managed signing, because it signs on push.
- If the question says block unsigned Lambda deployments, think code signing configuration with Enforce, because Warn only reports.
- If the question says only trusted images may run on EKS, think admission verification, because the signature must be checked.

### Remember

- Lambda checks signatures at deployment, not at invocation.
- A code signing configuration does not stop code already deployed.
- The trust policy names signing profile ARNs.

> **Trap:** A valid signature shows origin and integrity. It does not show that the image has no vulnerabilities, so scanning is still needed.
