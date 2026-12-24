---
title: Build once and promote the same artifact
level: professional
order: 130
facts:
  - id: reuse-artifacts
    text: AWS guidance for staging and production runs no build step; the same artifacts used in testing are reused in the later environments.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/production-environment.html
  - id: immutable-repositories
    text: AWS DevOps guidance says artifact repositories should not let users alter existing artifacts and should enforce that artifacts are immutable.
    source: https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/dl.scm.3-use-artifact-repositories-with-enforced-authentication-and-authorization.html
  - id: tag-or-digest
    text: An image in a private ECR repository can be pulled by tag or by digest, and an archived image cannot be pulled until it is restored.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html
  - id: retag
    text: ECR can add a tag to an existing image by putting its manifest again with a new tag, without pulling or pushing the image with Docker.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-retag.html
  - id: copy-package
    text: CodeArtifact can copy package versions between repositories of the same domain, which supports package promotion workflows.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/copy-package.html
  - id: gitops-source
    text: Argo CD follows the GitOps pattern, where a source such as a Git repository defines the desired application state and Argo CD syncs the cluster to match it.
    source: https://docs.aws.amazon.com/eks/latest/userguide/argocd.html
  - id: separate-config
    text: Separating application configuration from application code lets the configuration change on its own, and values that differ between environments belong in configuration.
    source: https://aws.amazon.com/blogs/mt/decision-making-framework-for-configuration-with-aws-appconfig/
  - id: replicate-after-setup
    text: "ECR replication copies only content pushed or restored after replication is configured; replication backfill copies images that already existed."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication.html
  - id: managed-signing
    text: ECR managed signing uses AWS Signer to sign images automatically when they are pushed.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/managed-signing.html
  - id: approval-gate
    text: AWS guidance gates every release to production with an approval step before deployment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/production-environment.html
  - id: regional-waves
    text: "The Route 53 team deploys to production in waves that each cover part of the fleet, with a single location in the first wave at the edge, and lets a change bake while it verifies service metrics before the next wave."
    source: https://aws.amazon.com/blogs/architecture/organizing-software-deployments-to-match-failure-conditions/
  - id: expiry
    text: ECR lifecycle policy rules can expire or archive images in a repository.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html
diagrams:
  - id: pipeline-promote-by-digest
    title: Promotion by digest across accounts
    width: 1000
    height: 420
    groups:
      - { label: Tooling account, icon: group-aws-account, x: 14, y: 14, w: 460, h: 390, tone: mgmt }
      - { label: Production account, icon: group-aws-account, x: 620, y: 14, w: 366, h: 390, tone: mgmt }
    nodes:
      - { id: build, label: CodeBuild, sub: builds once, icon: codebuild, x: 50, y: 70, w: 160, h: 86, tone: devtools }
      - { id: repo, label: ECR repository, sub: immutable tags, icon: elastic-container-registry, x: 270, y: 70, w: 170, h: 86, tone: compute, info: "The digest recorded here is what every later step uses." }
      - { id: gate, label: Approval, sub: after tests, icon: codepipeline, x: 270, y: 290, w: 170, h: 86, tone: devtools }
      - { id: role, label: Deploy role, sub: trusts tooling, icon: res-identity-access-management-role, x: 660, y: 290, w: 170, h: 86, tone: security }
      - { id: service, label: ECS service, sub: same digest, icon: elastic-container-service, x: 800, y: 70, w: 170, h: 86, tone: compute }
    edges:
      - { from: build, to: repo, step: 1 }
      - { from: repo, to: gate, step: 2 }
      - { from: gate, to: role, step: 3 }
      - { from: role, to: service, step: 4 }
      - { from: service, to: repo, step: 5, dashed: true }
    steps:
      - The build pushes one image and records its digest.
      - Tests and checks run against that digest before the approval.
      - After approval, the pipeline assumes a deploy role in the production account.
      - The role deploys a task definition that names the same digest.
      - Production pulls the image by digest, which needs cross-account repository access or a replicated copy.
    facts: [reuse-artifacts, tag-or-digest, approval-gate]
cards:
  - id: codepipeline-069
    q: A CodePipeline pipeline rebuilds the application from the same commit for each environment before deploying. What is wrong, and what is the fix?
    a: "Production receives a build that was never tested.\nBuild once, then deploy that same artifact to each environment and change only configuration."
    facts: [reuse-artifacts, separate-config]
  - id: codepipeline-070
    q: A release pipeline must guarantee that production runs the exact ECR image that passed tests. Should it pass the image tag or the digest?
    a: "The **digest**.\nIt identifies the image content. A tag is a name that can be added to images, and can move unless the repository forbids it."
    trap: true
    facts: [tag-or-digest, immutable-repositories, retag]
  - id: codepipeline-071
    q: A pipeline must mark an already tested ECR image as released without pulling it or building it again. How?
    a: "Add a new tag to the existing image by putting its manifest with that tag.\nThe image is not rebuilt, pulled or pushed with Docker."
    facts: [retag]
  - id: codepipeline-072
    q: A library tested in a CodeArtifact development repository must be promoted to the release repository without publishing it again. What fits?
    a: "Copy the package version with `copy-package-versions`.\nBoth repositories must be in the same domain."
    facts: [copy-package]
  - id: codepipeline-073
    q: One artifact moves through several environments in a CodePipeline release, and each environment has its own endpoints and limits. Where do those values go?
    a: "In configuration supplied by the environment, separate from the artifact.\nValues baked into the build would need a different artifact per environment."
    facts: [separate-config, reuse-artifacts]
  - id: codepipeline-074
    q: A team enables ECR cross-Region replication just before a release and finds that older images are missing in the second Region. Why?
    a: "Replication copies only content pushed or restored after it was configured.\nExisting images need a backfill or a new push."
    trap: true
    facts: [replicate-after-setup]
  - id: codepipeline-075
    q: A CodePipeline release must reach several Regions while keeping a faulty change from hitting them all. What rollout fits?
    a: "Deploy in waves, starting small, with a bake time and a check of service metrics between waves.\nA slow problem can surface before the change is promoted further."
    facts: [regional-waves]
  - id: codepipeline-076
    q: A release can no longer be rolled back because the previous ECR image is gone or archived. What should have been designed differently?
    a: "Lifecycle rules must keep the images that a rollback may need.\nExpired images are removed, and an archived one must be restored before it can be pulled."
    facts: [expiry, tag-or-digest]
---
Build once and promote means that one build produces one artifact, and every environment deploys that same artifact. The mental model: the pipeline moves a fixed object forward and only the settings around it change.

### How it works

1. The build produces the artifact and records its identity, such as an ECR image digest.
2. Tests and checks run against that identity.
3. Promotion marks, copies or references the same artifact. It does not rebuild it.
4. Each environment supplies its own configuration.
5. A gate approves the release before production.
6. Rollback deploys the previous identity again, so it must still exist.

| Promotion style | What changes | Fits when |
|---|---|---|
| Retag in ECR | A new tag on the same image | One repository serves the environments |
| Copy package versions | The repository that holds the version | CodeArtifact promotion inside a domain |
| Commit the digest to a GitOps repository | The desired state that the cluster is synced to | Argo CD deploys to EKS from Git |

Across accounts, keep build and storage in one tooling account and let a role in each target account deploy. The role and key setup is the same as for any cross-account pipeline action.

### Exam cues

- If the question says tested and production behave differently after separate builds, think build once, because the rebuilt artifact was never tested.
- If the question says guarantee the same image, think digest, because a tag can point somewhere else.
- If the question says one artifact with different settings, think configuration kept outside the artifact, because it can then change on its own.
- If the question says images are signed without client tools, think ECR managed signing, because it signs on push.

### Remember

- Replication does not copy images that already existed; use backfill.
- Gate production with an approval.
- Keep rollback images out of lifecycle expiry.

> **Trap:** A tag such as `release` does not prove which image runs. Deploy by digest or make tags immutable.

> **Trap:** Rebuilding from the same commit does not give you the artifact that passed testing.
