---
title: Repositories and image tags
level: associate
order: 10
facts:
  - id: registry-definition
    text: "An AWS account has a default private ECR registry whose endpoint identifies the account and Region: https://<account-id>.dkr.ecr.<region>.amazonaws.com. The registry contains private image repositories."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/Registries.html#registry_concepts
  - id: repository-definition
    text: An ECR repository stores Docker images, OCI images and compatible artifacts.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/Repositories.html
  - id: image-identifiers
    text: A private ECR image can be pulled using a tag or an image digest.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html#docker-pull-ecr-image
  - id: digest-definition
    text: An ECR image digest is the SHA-256 digest of the image manifest.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-ECR.html
  - id: mutable-default
    text: ECR CreateRepository defaults imageTagMutability to MUTABLE when omitted, allowing tag
      overwrites.
    source: https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_CreateRepository.html#ECR-CreateRepository-request-imageTagMutability
  - id: immutable-tags
    text: IMMUTABLE prevents overwriting image tags; a push using an existing immutable tag returns
      ImageTagAlreadyExistsException.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html#image-tag-mutability
  - id: exclusion-date
    text: AWS documented tag immutability exclusion patterns in July 2025.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/doc-history.html#doc-history
  - id: private-auth
    text: Private ECR push and pull operations require Docker client authentication and IAM permissions.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/Registries.html
  - id: scan-on-push-filters
    text: "With Amazon ECR basic scanning, only repositories matched by scan-on-push filters scan newly pushed images automatically; unmatched repositories require a manual scan."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning-filters.html
  - id: repository-encryption-default
    text: "Amazon ECR uses AES-256 encryption with Amazon S3-managed keys for stored images by default; AWS KMS encryption is an alternative chosen at repository creation."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/encryption-at-rest.html
  - id: repository-kms-grants
    text: "For a repository encrypted with AWS KMS, Amazon ECR creates grants on the KMS key to authorize encryption and decryption."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/encryption-at-rest.html
  - id: repository-encryption-fixed
    text: "An Amazon ECR repository keeps the encryption configuration chosen at creation; it cannot be changed in place."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/encryption-at-rest.html#encryption-at-rest-considerations
  - id: cli-login-version
    text: "AWS CLI version 2 replaces ecr get-login with get-login-password, whose output can be piped to docker login; get-login remains available in version 1."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cliv2-migration-changes.html
  - id: docker-pull-private
    text: "After authenticating to a private Amazon ECR registry, Docker can pull an image using its repository URI and tag or digest."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html
  - id: push-repository-scope
    text: "For private Amazon ECR image pushes, an IAM policy can restrict push permissions to the full ARN of the intended repository; registry authentication also requires an authorization token."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-push-iam.html
  - id: tag-exclusions
    text: "In ECR, IMMUTABLE_WITH_EXCLUSION makes all tags immutable except those that match the filters, and MUTABLE_WITH_EXCLUSION makes all tags mutable except those that match."
    source: https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.aws_ecr.TagMutability.html
cards:
  - id: ecr-002
    q: A team must prevent release tags in an ECR repository from being overwritten. Which setting
      should it use?
    a: Set image tag mutability to IMMUTABLE. Pushes that reuse existing tags fail with
      ImageTagAlreadyExistsException. Pull by digest when an exact image manifest is required.
    facts:
      - immutable-tags
      - image-identifiers
      - digest-definition
  - id: ecr-027
    q: "A team pushes images to an Amazon ECR repository using basic scanning, but the repository matches no scan-on-push filter. Are the images scanned automatically?"
    a: "No. The repository uses manual scanning until it matches a scan-on-push filter."
    facts: [scan-on-push-filters]
  - id: ecr-028
    q: "A team creates an Amazon ECR repository without choosing AWS KMS encryption. How are its stored images protected?"
    a: "SSE-S3 (keys that Amazon S3 manages) protects the images by default."
    facts: [repository-encryption-default]
  - id: ecr-029
    q: "A team creates a new Amazon ECR repository without specifying tag mutability. Can a CI/CD pipeline overwrite an existing image tag by default?"
    a: "Yes. ECR defaults to MUTABLE tags, which allow tag overwrites.\nSet tag mutability to IMMUTABLE to prevent overwriting existing tags."
    trap: true
    facts: [mutable-default, immutable-tags]
  - id: ecr-030
    q: "An Amazon ECR repository uses Amazon S3-managed encryption keys, but a new requirement calls for AWS KMS. Can its encryption configuration be updated in place?"
    a: "No. Create a repository with the required encryption configuration and move the images to it."
    facts: [repository-encryption-fixed]
  - id: ecr-031
    q: "Which AWS CLI command supplies Docker login with a password for Amazon ECR in CLI version 2?"
    a: "Pipe aws ecr get-login-password to docker login using --password-stdin."
    facts: [cli-login-version]
  - id: ecr-032
    q: "How does Docker retrieve an image from a private Amazon ECR repository after registry authentication?"
    a: "Run docker pull with the image URI and its tag or digest."
    facts: [docker-pull-private]
  - id: ecr-033
    q: "How should an image build job limit its Amazon ECR push permissions to its deployment repository?"
    a: "Scope the IAM push permissions to that repository ARN and authenticate to its registry with an authorization token."
    facts: [push-repository-scope]
  - id: ecr-034
    q: "Which parts of a private Amazon ECR registry endpoint identify where a deployment should push its image?"
    a: "The account ID and AWS Region, in https://<account-id>.dkr.ecr.<region>.amazonaws.com."
    facts: [registry-definition]
  - id: ecr-035
    q: "Which encryption algorithm protects images in an Amazon ECR repository that uses the default encryption setting?"
    a: "AES-256 with Amazon S3-managed keys. Choose AWS KMS encryption when creating the repository if required."
    facts: [repository-encryption-default]
  - id: ecr-055
    q: "Which Amazon ECR setting protects only the image tags that match a filter?"
    a: "`MUTABLE_WITH_EXCLUSION`: the other tags can still move.\n`IMMUTABLE_WITH_EXCLUSION` is the opposite: every tag is protected except the matches, such as `latest`."
    trap: true
    facts: [tag-exclusions]
revised:
  - date: 2026-12-17
    note: "Added the regional registry endpoint format, repository-scoped push access, and the default image encryption algorithm."
    cards: []
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [ecr-029]
---
Amazon ECR stores container images in repositories. A private registry groups an account's repositories behind an endpoint containing its account ID and Region: `https://<account-id>.dkr.ecr.<region>.amazonaws.com`. An image tag is a name used to select an image; an image digest is the SHA-256 content identifier of its manifest, the image description used to retrieve it.

### How it works

1. Use a private repository for controlled image access. Authenticate the Docker client before private pushes or pulls. Images use AES-256 encryption with Amazon S3-managed keys by default. Choose AWS KMS at repository creation when required; ECR creates grants to use the selected KMS key.
2. Limit IAM push permissions to the repository ARN. Obtain an authorization token for registry authentication. Push an image with a tag and choose the repository's tag mutability setting. Mutability determines whether a later push can reuse that tag for different content.
3. Pull by tag for a named reference or by digest for a specific manifest.

| Setting | Tags that can be overwritten |
|---|---|
| `MUTABLE` | All tags; default when omitted in CreateRepository |
| `IMMUTABLE` | No tags |

### Exam cues

- If the question says retrieve a private Amazon ECR image with Docker, think `docker pull` after registry authentication, because the image URI identifies the repository and tag or digest.
- If the question says authenticate Docker to Amazon ECR with AWS CLI version 2, think `get-login-password` piped to `docker login`, because the older `get-login` command is available in version 1.
- If the question says release tags must never move, think `IMMUTABLE`, because it rejects overwriting an existing tag.
- If the question says pull a specific image manifest, think image digest, because it identifies the manifest by its SHA-256 digest.

### Remember

- Repository encryption is fixed at creation. A different encryption configuration requires a new repository.
- Default image encryption uses AES-256 with Amazon S3-managed keys; AWS KMS is an alternative.
- The private registry endpoint identifies both the AWS account and Region.
- With basic scanning, configure scan-on-push filters for automatic scans. Unmatched repositories require manual scans.
- CreateRepository defaults to `MUTABLE`.
- Reusing an immutable tag returns `ImageTagAlreadyExistsException`.
- `IMMUTABLE_WITH_EXCLUSION`: matching tags stay mutable.

> **Trap:** A mutable tag can be overwritten. Use an immutable tag to prevent reuse, or pull by digest to select a specific manifest.
