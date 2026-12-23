---
title: EKS platform in two Regions with GitOps
level: professional
order: 210
facts:
  - id: images
    text: Amazon ECR works with AWS Signer to sign images, and Amazon EKS can verify signatures before it allows containers to run.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-signing-verification.html
  - id: replication
    text: Amazon ECR can replicate images across Regions and accounts, but images that were in a repository before replication was configured are not copied without a backfill.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication.html
  - id: argocd
    text: The EKS capability for Argo CD is a managed Argo CD that deploys from sources such as a Git repository to multiple clusters and runs in the AWS control plane.
    source: https://docs.aws.amazon.com/eks/latest/userguide/argocd.html
  - id: routing
    text: Global Accelerator continuously checks its endpoints and directs new connections to another available endpoint when an active one is unhealthy.
    source: https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html
  - id: data
    text: Aurora Global Database suits a single-writer pattern across Regions and DynamoDB global tables a multi-writer pattern.
    source: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - id: secrets
    text: Secrets Manager can replicate a secret to other Regions, and a rotation of the primary secret propagates to the replicas.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/replicate-secrets.html
  - id: mrk
    text: KMS multi-Region keys in different Regions have the same key material and key ID, so they can be used as though they were one key.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html
  - id: access
    text: Through an EKS access entry, an IAM principal such as a role receives permissions inside the cluster.
    source: https://docs.aws.amazon.com/eks/latest/userguide/access-entries.html
  - id: pod-identity
    text: An EKS Pod Identity association maps an IAM role to a service account of one cluster, and identical associations in several clusters need no change to the role's trust policy.
    source: https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html
  - id: zonal
    text: An EKS zonal shift sends traffic only to Pods in healthy Availability Zones without evicting Pods, so the application must have enough replicas and capacity with one zone fewer.
    source: https://docs.aws.amazon.com/eks/latest/userguide/zone-shift.html
  - id: backup
    text: AWS Backup backs up EKS cluster state and persistent volume storage, including EBS volumes and EFS file systems.
    source: https://docs.aws.amazon.com/eks/latest/userguide/integration-backup.html
  - id: switch
    text: ARC Region switch has execution blocks that scale EKS pods, run a switchover or failover of an Aurora global database and set Route 53 health checks to redirect traffic.
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/working-with-rs-execution-blocks.html
diagrams:
  - id: eks-two-regions
    title: One build account, two Regional clusters that pull from Git, and a failover plan
    facts: [images, replication, argocd, routing, data, secrets, mrk, access, pod-identity, zonal, backup, switch]
    width: 1440
    height: 940
    groups:
      - { label: Tooling account, x: 20, y: 10, w: 190, h: 290, tone: mgmt, icon: group-aws-account }
      - { label: Region A, x: 240, y: 140, w: 490, h: 790, tone: neutral, icon: group-region }
      - { label: Region B, x: 950, y: 140, w: 480, h: 790, tone: neutral, icon: group-region }
      - { label: Zone A, x: 250, y: 420, w: 220, h: 130, tone: compute }
      - { label: Zone B, x: 490, y: 420, w: 220, h: 130, tone: compute }
      - { label: Zone A, x: 970, y: 420, w: 220, h: 130, tone: compute }
      - { label: Zone B, x: 1200, y: 420, w: 220, h: 130, tone: compute }
    nodes:
      - { id: ecr, label: Source registry, sub: signed images, x: 30, y: 45, w: 170, h: 86, tone: devtools, icon: elastic-container-registry }
      - { id: build, label: Image build, sub: CodeBuild, x: 40, y: 190, w: 150, h: 86, tone: devtools, icon: codebuild }
      - { id: idc, label: Identity Center, sub: engineers, x: 30, y: 445, w: 170, h: 86, tone: security, icon: iam-identity-center }
      - { id: ga, label: Global Accelerator, sub: static addresses, x: 770, y: 30, w: 180, h: 86, tone: network, icon: global-accelerator }
      - { id: ecra, label: Registry replica, x: 260, y: 170, w: 180, h: 86, tone: devtools, icon: elastic-container-registry }
      - { id: lba, label: Load balancer, x: 520, y: 170, w: 180, h: 86, tone: network, icon: res-elastic-load-balancing-application-load-balancer }
      - { id: ecrb, label: Registry replica, x: 980, y: 170, w: 180, h: 86, tone: devtools, icon: elastic-container-registry }
      - { id: lbb, label: Load balancer, x: 1230, y: 170, w: 180, h: 86, tone: network, icon: res-elastic-load-balancing-application-load-balancer }
      - { id: argoa, label: Argo CD, sub: Region A, x: 260, y: 300, w: 180, h: 86, tone: devtools, icon: elastic-kubernetes-service }
      - { id: git, label: Git repository, sub: desired state, x: 750, y: 300, w: 180, h: 86, tone: devtools, icon: res-git-repository }
      - { id: argob, label: Argo CD, sub: Region B, x: 960, y: 300, w: 180, h: 86, tone: devtools, icon: elastic-kubernetes-service }
      - { id: a1, label: EKS pods, sub: primary cluster, x: 270, y: 445, w: 180, h: 86, tone: compute, icon: elastic-kubernetes-service }
      - { id: a2, label: EKS pods, sub: primary cluster, x: 510, y: 445, w: 180, h: 86, tone: compute, icon: elastic-kubernetes-service }
      - { id: b1, label: EKS pods, sub: second cluster, x: 990, y: 445, w: 180, h: 86, tone: compute, icon: elastic-kubernetes-service }
      - { id: b2, label: EKS pods, sub: second cluster, x: 1220, y: 445, w: 180, h: 86, tone: compute, icon: elastic-kubernetes-service }
      - { id: switch, label: Region switch, sub: failover plan, x: 750, y: 400, w: 180, h: 86, tone: mgmt, icon: application-recovery-controller }
      - { id: bk, label: AWS Backup, sub: cluster and volumes, x: 740, y: 515, w: 170, h: 86, tone: storage, icon: backup }
      - { id: aura, label: Aurora writer, x: 510, y: 610, w: 180, h: 86, tone: database, icon: aurora }
      - { id: aurb, label: Aurora secondary, x: 990, y: 610, w: 180, h: 86, tone: database, icon: aurora }
      - { id: ddba, label: DynamoDB, sub: global table, x: 390, y: 730, w: 180, h: 86, tone: database, icon: dynamodb }
      - { id: ddbb, label: DynamoDB, sub: replica, x: 1220, y: 730, w: 180, h: 86, tone: database, icon: dynamodb }
      - { id: seca, label: Secrets and keys, sub: primary, x: 270, y: 830, w: 180, h: 86, tone: security, icon: secrets-manager }
      - { id: secb, label: Secrets and keys, sub: replicas, x: 1220, y: 830, w: 180, h: 86, tone: security, icon: secrets-manager }
    edges:
      - { from: build, to: ecr, step: 1 }
      - { from: ecr, to: ecra, step: 2 }
      - { from: ecr, to: ecrb, step: 2 }
      - { from: git, to: argoa, step: 3 }
      - { from: git, to: argob, step: 3 }
      - { from: argoa, to: a1, step: 4 }
      - { from: argoa, to: a2, step: 4 }
      - { from: argob, to: b1, step: 4 }
      - { from: idc, to: a1, step: 5 }
      - { from: ga, to: lba, step: 6 }
      - { from: lba, to: a2, step: 6 }
      - { from: lbb, to: b2, step: 6 }
      - { from: a2, to: aura, step: 7 }
      - { from: a1, to: ddba, step: 7 }
      - { from: aura, to: aurb, step: 8 }
      - { from: ddba, to: ddbb, step: 8 }
      - { from: seca, to: secb, step: 9 }
      - { from: a2, to: bk, step: 10 }
      - { from: lba, to: a1, step: 11, dashed: true }
      - { from: ga, to: lbb, step: 12, dashed: true }
      - { from: switch, to: b1, step: 13, dashed: true }
      - { from: switch, to: aurb, step: 13, dashed: true }
      - { from: bk, to: b1, step: 14, dashed: true }
    steps:
      - "The build account builds an image and pushes it to its registry, which signs it."
      - "The registry replicates the image to a repository in each Region."
      - "Both Regions read the desired state from the same Git repository."
      - "Argo CD in each Region deploys to its cluster, which can verify the image signature before running it."
      - "Engineers reach the clusters through IAM roles that access entries map to Kubernetes permissions."
      - "Users connect to the static addresses, and Global Accelerator routes them to a healthy Regional load balancer."
      - "Pods get data access through Pod Identity roles, one association per service account in each cluster."
      - "Aurora replicates from the writer Region, and DynamoDB global tables replicate between Regions."
      - "Secrets are replicated to the second Region and encrypted with keys usable there."
      - "AWS Backup saves cluster state and persistent volumes."
      - "If a zone is impaired, a zonal shift sends traffic only to pods in healthy zones."
      - "If Region A endpoints are unhealthy, new connections go to Region B."
      - "The failover plan scales the pods in Region B and fails over the Aurora database."
      - "If objects or volumes are damaged, a backup is restored into a cluster."
cards:
  - id: reference-architectures-380
    q: "Container images are built in one account and run on Amazon EKS clusters in two Regions. What makes each Region able to pull images without the build Region?"
    a: "**Amazon ECR replication** to a registry in each Region.\n- Images pushed before the rule existed need a backfill."
    facts: [replication]
  - id: reference-architectures-381
    q: "A company must stop unsigned or altered images from running on Amazon EKS. What does the design use?"
    a: "**Sign images** with ECR and AWS Signer, and configure EKS to **verify signatures** before containers run.\n- Replication alone does not check who produced an image."
    facts: [images, replication]
  - id: reference-architectures-382
    q: "Two Amazon EKS clusters in different Regions must receive the same releases from Git, without the team operating Argo CD itself. What fits?"
    a: "The **EKS capability for Argo CD**, pointed at the same repository.\n- It is managed by AWS and runs off the worker nodes."
    facts: [argocd]
  - id: reference-architectures-383
    q: "An application runs on Amazon EKS in two Regions behind static IP addresses. Clients must move away from an unhealthy Region without waiting for DNS caches. What fits?"
    a: "**AWS Global Accelerator** with a load balancer in each Region as endpoints.\n- It checks endpoint health and sends new connections elsewhere.\n- The addresses clients use do not change."
    facts: [routing]
  - id: reference-architectures-384
    q: "An active-active platform on Amazon EKS in two Regions needs writes accepted in both Regions for session and cart items. Aurora Global Database or DynamoDB global tables?"
    a: "**DynamoDB global tables**, which suit multiple writers.\n- Aurora Global Database suits one writer Region."
    trap: true
    facts: [data]
  - id: reference-architectures-385
    q: "The same application is deployed to Amazon EKS clusters in two Regions and its pods need the same AWS permissions. Must the IAM role trust policy be edited per cluster with EKS Pod Identity?"
    a: "No. Create the **same association in each cluster**.\n- It maps the role to the service account of that cluster."
    trap: true
    facts: [pod-identity]
  - id: reference-architectures-386
    q: "An Amazon EKS cluster has one replica of a service in each of two zones, sized with no spare capacity. A zonal shift moves traffic away from one zone. What is the risk?"
    a: "The remaining zone can be **overloaded**, or a service can have no healthy endpoint.\n- A shift does not add replicas by itself.\n- Spread replicas and keep capacity for one zone fewer."
    facts: [zonal]
  - id: reference-architectures-387
    q: "Data encrypted with AWS KMS is copied from the primary Region to a second Region, and the workloads there must decrypt it without calling the primary. What key setup fits?"
    a: "A **multi-Region key** with a replica in the second Region.\n- Both keys share material and key ID."
    facts: [mrk]
  - id: reference-architectures-388
    q: "A warm standby on Amazon EKS needs one plan that scales pods, fails over the Aurora global database and redirects users. What provides it?"
    a: "**ARC Region switch** with EKS scaling, Aurora Global Database and Route 53 health check blocks.\n- Argo CD keeps manifests in place but does not run a failover."
    facts: [switch, argocd]
  - id: reference-architectures-389
    q: "Both Amazon EKS clusters of a two-Region platform pull manifests from Git. Is a backup of the clusters still needed for stateful workloads?"
    a: "Yes. Git holds manifests, not volume data.\n- **AWS Backup** covers cluster state and persistent volumes such as EBS and EFS."
    trap: true
    facts: [backup, argocd]
---
One platform team runs the same application on Kubernetes in two Regions. Images and manifests have a single source, each Region pulls its own copy, and the data layer decides how active the second Region can be.

### How it works

1. A build account signs images and replicates them to each Region.
2. Argo CD in each Region deploys what Git declares.
3. A global entry point sends users to healthy Regional load balancers.
4. Pods reach data with roles bound to their service accounts.
5. A zone problem is handled by zonal shift, a Region problem by a failover plan.

| Design | When it fits |
|---|---|
| Active-active | Data accepts writes in both Regions, lowest recovery time |
| Active-passive | One writer Region, a smaller standby that scales on failover |

| Choice | Option | When it fits |
|---|---|---|
| Entry | Global Accelerator | Static addresses and endpoint health checks |
| Entry | Route 53 | DNS answers are enough |
| Clusters | One per Region | Each Region fails on its own |
| Releases | Argo CD from Git | Same manifests in every cluster |

### Exam cues

- If the question says same releases to clusters in many Regions from Git, think Argo CD.
- If the question says one zone is impaired, think zonal shift, with spare capacity.
- If the question says ordered failover of pods, database and traffic, think ARC Region switch.
- If the question says writes in both Regions, think DynamoDB global tables.

### Remember

- Replication does not copy images pushed before the rule without a backfill.
- A zonal shift does not evict pods or add capacity on its own.
- Git restores manifests, not volume data.

> **Trap:** Two clusters that deploy the same manifests are not yet a recovery design. The data, secrets, keys and the traffic switch each need their own answer.
