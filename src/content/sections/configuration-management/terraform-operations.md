---
title: Terraform operations on AWS
level: associate
order: 30
facts:
  - id: workflow
    text: Run terraform init to prepare the working directory before planning a Terraform deployment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/create-a-ci-cd-pipeline-to-validate-terraform-configurations-by-using-aws-codepipeline.html
  - id: plan-preview
    text: Terraform plan compares the configuration with current infrastructure state to preview changes.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/create-a-ci-cd-pipeline-to-validate-terraform-configurations-by-using-aws-codepipeline.html
  - id: apply-plan
    text: Terraform apply executes a plan to create, change or remove infrastructure resources.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/create-a-ci-cd-pipeline-to-validate-terraform-configurations-by-using-aws-codepipeline.html
  - id: s3-backend
    text: AWS Prescriptive Guidance recommends an Amazon S3 remote backend for sharing Terraform state across a team.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/backend.html
  - id: state-encryption
    text: AWS recommends encrypting Terraform state in S3 with AWS KMS.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/security.html
  - id: state-versioning
    text: S3 Versioning preserves earlier Terraform state snapshots for recovery.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/backend.html
  - id: state-public-access
    text: AWS recommends enabling S3 Block Public Access on Terraform state buckets.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/security.html
  - id: state-sensitive
    text: Terraform can write secret values to state in plaintext even when they are marked sensitive.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/security.html
  - id: state-locking
    text: Enable native S3 state locking with use_lockfile = true to prevent simultaneous Terraform state writes.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/backend.html
  - id: dynamodb-locking-deprecated
    text: DynamoDB-based Terraform S3 backend locking is deprecated.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/backend.html
  - id: iam-roles
    text: Terraform should authenticate to AWS using temporary credentials through IAM roles or OIDC federation instead of static long-term IAM access keys.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/security.html
  - id: git-workflows
    text: Review Terraform configuration changes in pull requests and use terraform plan to inspect their effects before applying them.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/structure.html
  - id: pipeline-changes
    text: AWS recommends routing team infrastructure changes through an established pipeline.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/backend.html
  - id: provider-lock-file
    text: Commit .terraform.lock.hcl in Terraform root modules so subsequent runs select the same provider versions.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/version.html
cards:
  - id: configuration-management-014
    q: Two operators run Terraform against the same AWS environment at the same time and risk corrupting state. How should the team configure the backend?
    a: Store state in an encrypted, versioned **Amazon S3 backend** with native **state locking** enabled (`use_lockfile = true`). Locking blocks concurrent state writes; DynamoDB-based locking is deprecated.
    facts:
      - s3-backend
      - state-locking
      - state-encryption
      - state-versioning
      - dynamodb-locking-deprecated
  - id: configuration-management-015
    q: A CI/CD pipeline runs Terraform to deploy AWS resources. How should it obtain AWS credentials?
    a: Use **temporary credentials via IAM roles** (such as OIDC federation or an instance/runner IAM role) rather than storing static IAM user access keys.
    facts:
      - iam-roles
  - id: configuration-management-016
    q: What is the standard command sequence for deploying infrastructure changes with Terraform on AWS?
    a: Run `terraform init` to prepare the working directory, `terraform plan` to preview changes, and `terraform apply` to execute the plan.
    facts:
      - workflow
      - plan-preview
      - apply-plan
  - id: configuration-management-017
    q: How should a team structure a Git-based workflow for Terraform changes on AWS?
    a: Review configuration changes in pull requests and inspect `terraform plan` before applying them through the team's pipeline. Commit `.terraform.lock.hcl` to keep provider versions consistent.
    facts:
      - git-workflows
      - pipeline-changes
      - provider-lock-file
---
Operating Terraform on AWS combines a three-step deployment lifecycle with remote state management, role-based authentication, and Git-driven automation. Separating state from local workstations and restricting applies to pipelines keeps multi-operator environments safe.

### How it works

1. Run `terraform init` to prepare the working directory. Commit `.terraform.lock.hcl` in the root module to keep provider versions consistent across runs.
2. Review configuration changes in pull requests and inspect `terraform plan` to preview their effects before applying them.
3. Authenticate the runner or operator with temporary credentials through IAM roles or OIDC federation, never hardcoded access keys.
4. Run `terraform apply` from the automated pipeline after approval, while the S3 backend encrypts and versions state and state locking prevents concurrent writes.

### Exam cues

- If the question says prevent concurrent Terraform runs from overwriting shared state, think S3 backend with state locking and bucket versioning, because locking serializes writes and versioning enables recovery.
- If the question says authenticate a Git CI/CD pipeline running Terraform on AWS, think IAM roles or OIDC federation for temporary credentials, because static access keys create long-term credential exposure.
- If the question says review Terraform infrastructure changes in Git, think pull requests and `terraform plan` before applying through the team's pipeline, because the plan previews the effects of the change.

### Remember

- `terraform init` prepares the working directory; `terraform plan` previews changes; `terraform apply` executes them.
- Keep `.tfstate` files out of Git because state can contain sensitive values.
- Enable S3 Block Public Access on the state bucket. DynamoDB-based locking is deprecated; use native S3 locking.

> **Trap:** A Git repository is not a shared Terraform backend. Keep sensitive state out of Git and use an S3 remote backend with locking for team workflows.
