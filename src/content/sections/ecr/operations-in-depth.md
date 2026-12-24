---
title: Tag exclusions and image delivery
level: professional
order: 60
revised:
  - date: 2026-12-03
    note: Free ECR public repositories allow anyone to pull images, while premium repositories require buyer entitlement.
    cards: [ecr-010]
facts:
  - id: exclusion-options
    text: IMMUTABLE_WITH_EXCLUSION permits updates to matching excluded tags, while
      MUTABLE_WITH_EXCLUSION protects matching excluded tags.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html#image-tag-mutability
  - id: public-pulls
    text: Anyone can pull images from a free ECR public repository; premium repositories require buyer
      entitlement. Pushing requires Docker client authentication and appropriate permissions.
    source: https://docs.aws.amazon.com/AmazonECR/latest/public/public-registries.html#public-registries
  - id: push-trigger
    text: An ECR source action can trigger CodePipeline on image pushes and can be combined with another
      source action for other deployment artifacts.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-ECR.html
  - id: repo-level-permissions
    text: "An ECR repository policy controls which users or roles can use a repository and which actions they can perform on it, so separate repositories can have separate pull permissions."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policies.html
cards:
  - id: ecr-009
    q: A team wants ECR release tags protected but wants its latest tag to remain movable. What can it
      configure?
    a: Use IMMUTABLE_WITH_EXCLUSION and an exclusion filter matching latest. Matching excluded tags can
      be updated.
    facts:
      - exclusion-options
  - id: ecr-010
    q: Can anonymous users push images to an ECR public repository because anonymous pulls are allowed?
    a: No. Anyone can pull from free public repositories; premium pulls require buyer entitlement.
      Docker pushes require authentication and permission.
    trap: true
    facts:
      - public-pulls
  - id: ecr-011
    q: A release pipeline must start when an image is pushed to ECR and also needs deployment files from
      source control. How should its source stage be configured?
    a: Use an ECR source action alongside another source action for the deployment files. The ECR source
      action triggers on an image push.
    facts:
      - push-trigger
  - id: ecr-059
    q: "Only images that passed a scan may be deployed from Amazon ECR. How can permissions enforce this better than a tag such as `approved`?"
    a: "Use two repositories. Builds push to the first, and only a promotion role copies clean images to the second.\nLet deployment roles pull from the second repository only."
    trap: true
    facts: [repo-level-permissions]
---
Amazon ECR supports tag exclusions, public image access and image push triggers for delivery pipelines. These settings let a team choose which tags can move, who can publish an image and how an image push starts a pipeline.

### How it works

1. Choose an exclusion setting. With `IMMUTABLE_WITH_EXCLUSION`, matching tags can be updated. With `MUTABLE_WITH_EXCLUSION`, matching tags are protected from updates.
2. Anyone can pull from a free public repository; premium repositories require buyer entitlement. To push, authenticate the Docker client and have the required permissions.
3. Use an ECR source action to trigger CodePipeline on an image push. Add another source action when the pipeline also needs deployment files from source control.

### Exam cues

- If the question says release tags must stay protected while `latest` can move, think `IMMUTABLE_WITH_EXCLUSION` with a filter matching `latest`, because excluded tags can be updated.
- If the question says an image push should start a pipeline that also needs deployment files, think an ECR source action plus another source action, because each can supply its respective source.

### Remember

- `IMMUTABLE_WITH_EXCLUSION` allows updates to matching excluded tags.
- `MUTABLE_WITH_EXCLUSION` protects matching excluded tags.
- Free public repositories allow anyone to pull; premium repositories require buyer entitlement.
- Public image pushes require Docker authentication and permission.
- Scan gate by permission: a second repository that only the promotion role can write to.

> **Trap:** Free public pulls do not allow anonymous pushes. Premium pulls also require buyer entitlement. A push requires an authenticated Docker client and permission.
