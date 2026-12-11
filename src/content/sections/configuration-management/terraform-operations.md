---
title: Terraform operations on AWS
level: associate
order: 30
facts:
  - id: workflow
    text: A Terraform deployment workflow runs terraform init to initialize providers and backends, terraform plan to preview infrastructure changes, and terraform apply to execute them.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/introduction.html
  - id: s3-backend
    text: AWS Prescriptive Guidance recommends storing Terraform state remotely in an encrypted, versioned Amazon S3 bucket with public access blocked rather than locally or in Git.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/introduction.html
  - id: state-locking
    text: State locking on the S3 backend, using native S3 lockfiles (use_lockfile = true) or DynamoDB, prevents concurrent runs from modifying shared state simultaneously.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/introduction.html
  - id: iam-roles
    text: Terraform should authenticate to AWS using temporary credentials through IAM roles or OIDC federation instead of static long-term IAM access keys.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/introduction.html
  - id: git-workflows
    text: Git-based CI/CD workflows run terraform plan on pull requests for review, restrict terraform apply to automated pipelines, and commit .terraform.lock.hcl for consistent provider versions.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/introduction.html
cards:
  - id: configuration-management-014
    q: Two operators run Terraform against the same AWS environment at the same time and risk corrupting state. How should the team configure the backend?
    a: Store state remotely in an encrypted, versioned **Amazon S3 backend** with **state locking** enabled (`use_lockfile = true` for native S3 locking, or DynamoDB). Locking blocks concurrent state writes.
    facts:
      - s3-backend
      - state-locking
  - id: configuration-management-015
    q: A CI/CD pipeline runs Terraform to deploy AWS resources. How should it obtain AWS credentials?
    a: Use **temporary credentials via IAM roles** (such as OIDC federation or an instance/runner IAM role) rather than storing static IAM user access keys.
    facts:
      - iam-roles
  - id: configuration-management-016
    q: What is the standard command sequence for deploying infrastructure changes with Terraform on AWS?
    a: Run `terraform init` to initialize the backend and providers, `terraform plan` to preview proposed changes, and `terraform apply` to provision or update resources.
    facts:
      - workflow
  - id: configuration-management-017
    q: How should a team structure a Git-based workflow for Terraform changes on AWS?
    a: Commit configuration and `.terraform.lock.hcl` to Git, run `terraform plan` automatically on pull requests for peer review, and restrict `terraform apply` to the approved CI/CD pipeline.
    facts:
      - git-workflows
---
Operating Terraform on AWS combines a three-step deployment lifecycle with remote state management, role-based authentication, and Git-driven automation. Separating state from local workstations and restricting applies to pipelines keeps multi-operator environments safe.

### How it works

1. Run `terraform init` to download providers and connect to the remote Amazon S3 backend, using `.terraform.lock.hcl` committed in Git to pin provider versions.
2. Run `terraform plan` in pull-request checks to preview additions, updates, and replacements before merging.
3. Authenticate the runner or operator with temporary credentials through IAM roles or OIDC federation, never hardcoded access keys.
4. Run `terraform apply` from the automated pipeline after approval, while the S3 backend encrypts and versions state and state locking prevents concurrent writes.

### Exam cues

- If the question says prevent concurrent Terraform runs from overwriting shared state, think S3 backend with state locking and bucket versioning, because locking serializes writes and versioning enables recovery.
- If the question says authenticate a Git CI/CD pipeline running Terraform on AWS, think IAM roles or OIDC federation for temporary credentials, because static access keys create long-term credential exposure.
- If the question says review infrastructure changes before applying them in Git, think `terraform plan` on pull requests and automated `terraform apply` on merge, because peer review catches unintended replacements.

### Remember

- `terraform init` initializes providers and backend; `terraform plan` previews changes; `terraform apply` executes them.
- Never commit `.tfstate` files to Git because state can contain sensitive values and lacks locking.

> **Trap:** Storing Terraform state in a Git repository or on a developer laptop does not provide state locking and exposes sensitive resource attributes in plaintext.
