---
title: Registry policies, creation templates and pull through cache
level: professional
order: 70
facts:
  - id: registry-policy
    text: An ECR private registry permissions policy grants a principal permissions at the registry level, for replication, pull through cache rules and repository creation.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry-permissions.html
  - id: templates-scope
    text: Repository creation templates apply settings only when ECR creates a repository through pull through cache, create on push or replication, not to existing repositories or ones created another way.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-creation-templates.html
  - id: template-settings
    text: A repository creation template can define tag immutability, encryption, repository permissions, a lifecycle policy and resource tags.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-creation-templates.html
  - id: template-defaults
    text: Without a matching template, pull through cache and replication create repositories with mutable tags, AES-256 encryption and no repository or lifecycle policy, while create on push does not create the repository.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-creation-templates.html
  - id: upstream-refresh
    text: "When a cached image tag is pulled, ECR checks the upstream registry and tries to update the image at least once every 24 hours; if it cannot update, it serves the last cached image."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/pull-through-cache.html
  - id: upstream-credentials
    text: Upstreams that need authentication, such as Docker Hub or GitHub Container Registry, use credentials stored in an AWS Secrets Manager secret; an Amazon ECR upstream uses an IAM role.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/pull-through-cache.html
  - id: org-condition
    text: The aws:PrincipalOrgID condition key compares the organization of the requesting principal with the organization ID in a policy.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-principalorgid
  - id: transfer-cost
    text: Data transfer between ECR and other services in the same Region is free, while cross-Region replication incurs data transfer out charges based on the source Region.
    source: https://aws.amazon.com/ecr/pricing/
  - id: scan-filters
    text: ECR scanning configuration is a registry-level setting that uses repository filters.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning-filters.html
  - id: signing-rules
    text: "ECR managed signing is configured on the registry with signing profiles and, optionally, repository filters that restrict which repositories are signed."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/managed-signing.html
  - id: private-endpoints
    text: Private image pulls need the ecr.api and ecr.dkr interface endpoints plus an S3 gateway endpoint, because layers are stored in S3 (Fargate 1.4.0 or later and ECS on EC2).
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/vpc-endpoints.html
cards:
  - id: ecr-036
    q: Repositories that Amazon ECR creates by replication keep arriving with mutable tags and no lifecycle policy. What fixes this for new repositories?
    a: |-
      A repository creation template for that prefix in the destination registry.
      Without one, ECR uses defaults: mutable tags and no lifecycle or repository policy.
    facts: [template-settings, template-defaults]
  - id: ecr-037
    q: A new Amazon ECR repository creation template is added. Does it change the repositories that already exist?
    a: |-
      No. Templates apply only while ECR creates a repository.
      Change existing repositories directly or with infrastructure as code.
    trap: true
    facts: [templates-scope]
  - id: ecr-038
    q: Create on push is wanted in Amazon ECR, but a push to a new repository name creates nothing. No creation template matches the name. Why?
    a: |-
      Create on push needs a matching repository creation template.
      Unlike replication and pull through cache, it does not fall back to default settings.
    facts: [template-defaults]
  - id: ecr-039
    q: How fresh is a tag served through an Amazon ECR pull through cache when the upstream image changes?
    a: |-
      ECR checks upstream on a pull of the cached tag and tries to update it at least once every 24 hours.
      If the update fails, the last cached image is served.
    facts: [upstream-refresh]
  - id: ecr-040
    q: An Amazon ECR pull through cache rule points at Docker Hub. Where do the upstream credentials belong?
    a: In an AWS Secrets Manager secret referenced by the rule.
    facts: [upstream-credentials]
  - id: ecr-041
    q: An Amazon ECR repository policy must allow pulls from any account in one organization, including accounts added later. What avoids listing account IDs?
    a: |-
      A condition on `aws:PrincipalOrgID`.
      It matches the organization of the requesting principal.
    facts: [org-condition]
  - id: ecr-042
    q: Workloads in another Region pull large images from one central Amazon ECR registry. Compared with pulling in Region, what cost argues for replication?
    a: |-
      Cross-Region data transfer on the pulls. Same-Region transfer between ECR and services is free.
      Replication also pays cross-Region transfer, once per copy made, so compare the two.
    facts: [transfer-cost]
---
Some Amazon ECR settings belong to the registry, not to one repository. A platform team sets them once per account and Region so that new repositories come out right.

### How it works

1. A registry permissions policy says which principals may act on the registry, such as replicating into it or creating pull through cache rules. A repository policy still controls one repository.
2. Repository creation templates, matched by name prefix, set tag immutability, encryption, permissions, lifecycle policy and tags when ECR creates a repository for you.
3. A pull through cache rule keeps copies of upstream images in your registry. Authenticated upstreams need a secret in Secrets Manager.
4. Scanning and managed signing are also registry settings that can select repositories with filters.
5. For private subnets, add the `ecr.api` and `ecr.dkr` interface endpoints and an S3 gateway endpoint.

| Way to share images | Fits when | Watch for |
|---|---|---|
| Central repository with a repository policy | One Region, many accounts | Pulls from other Regions cost data transfer |
| Replication to each account or Region | Consumers need a local copy | Source policies are not copied; add templates |
| Pull through cache | Images come from an outside registry | Refresh can lag up to a day |

### Exam cues

- If the question says new replicated or cached repositories need the same settings, think repository creation template, because it applies at creation time.
- If the question says any account in the organization may pull, think `aws:PrincipalOrgID` in the repository policy, because it needs no account list.
- If the question says no internet path for image pulls, think two ECR endpoints plus S3, because layers come from S3.

### Remember

- Templates never change existing repositories.
- No matching template means defaults, or no repository at all for create on push.
- ECR tries to refresh a pulled cached tag at least once every 24 hours.
- Same-Region pulls have no data transfer charge.

> **Trap:** Immutable tags stop a tag from being overwritten in one repository, but a deployment that must run exactly the tested image should still reference its digest.
