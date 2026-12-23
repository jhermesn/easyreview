---
title: "Several clusters: blue/green, multi-Region and recovery"
level: professional
order: 140
facts:
  - id: mc-bluegreen
    text: "Besides an in-place upgrade, a cluster can be upgraded by blue/green replacement, which can move several Kubernetes versions at once."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cluster-upgrades.html
  - id: mc-traffic
    text: "For multi-Region failover, Route 53 or Global Accelerator can send users to active Regional endpoints, for active/passive and active/active designs."
    source: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - id: mc-data
    text: "Aurora Global Database and DynamoDB global tables replicate data to other Regions, for single-writer and multi-writer patterns respectively."
    source: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - id: mc-gitops
    text: "The managed Argo CD capability of EKS deploys from Git to multiple clusters and Regions and detects and remediates drift."
    source: https://docs.aws.amazon.com/help-panel/eks/latest/console/hp-cap-argocd.html
  - id: mc-stacksets
    text: "A CloudFormation StackSet creates, updates or deletes stacks across accounts and Regions from one template."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html
  - id: mc-backup
    text: "AWS Backup saves EKS cluster state and supported persistent volumes as one composite recovery point, and restores to an existing or new cluster without overwriting objects."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/restoring-eks.html
  - id: mc-excluded
    text: "EKS backups do not include container images or cluster infrastructure such as VPCs and subnets."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/eks-backups.html
  - id: mc-velero
    text: "Velero is a community-supported open-source tool that can also back up an EKS cluster."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cluster-upgrades.html
  - id: mc-ecr
    text: "Amazon ECR private registries can replicate repositories across Regions and accounts."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication.html
  - id: mc-secrets
    text: "Secrets Manager can replicate a secret to other Regions, and a replica can be promoted to a standalone secret."
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/replicate-secrets.html
  - id: mc-switch-eks
    text: "An ARC Region switch EKS scaling step scales resources to a percentage of the deactivated Region's capacity and needs an access entry for its execution role."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/eks-resource-scaling-block.html
  - id: mc-switch-ecs
    text: "An ARC Region switch ECS scaling step raises the destination service's task count to a set percentage of the source Region's."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/ecs-service-scaling-block.html
cards:
  - id: eks-104
    q: "An EKS cluster is several Kubernetes versions behind and the team wants to test the new version before moving traffic. In-place or blue/green?"
    a: "Blue/green: build a new cluster and shift traffic to it.\nIt can jump several versions at once."
    facts: [mc-bluegreen]
  - id: eks-105
    q: "The same application runs on EKS in two Regions and users must be served by both at once. What routes them?"
    a: "Route 53 routing policies or Global Accelerator in front of both Regional endpoints.\nThe data layer must be replicated separately."
    facts: [mc-traffic, mc-data]
  - id: eks-106
    q: "Manifests drift between EKS clusters in different Regions because each is deployed by hand. What keeps them in line with one Git repository?"
    a: "GitOps, for example the EKS capability for Argo CD.\nIt deploys to many clusters and remediates drift."
    facts: [mc-gitops]
  - id: eks-107
    q: "An EKS cluster must be recoverable with its Kubernetes objects and persistent volumes under central backup policies. What do you use?"
    a: "AWS Backup for Amazon EKS.\nIt creates a composite recovery point of cluster state and volumes."
    facts: [mc-backup]
  - id: eks-108
    q: "A team has AWS Backup copies of an EKS cluster in another Region. Will a restore also rebuild the VPC and bring the container images?"
    a: "No. Create the network with infrastructure code and replicate the images in ECR.\nBackups hold neither."
    trap: true
    facts: [mc-excluded, mc-ecr]
  - id: eks-109
    q: "An AWS Backup restore targets an existing EKS cluster that holds a broken version of some objects. Are they rolled back?"
    a: "No. Restores are non-destructive and skip existing objects."
    trap: true
    facts: [mc-backup]
  - id: eks-110
    q: "A standby EKS cluster in a second Region needs the same database password as the primary, available if the primary Region fails. What do you set up?"
    a: "Secrets Manager replication to the standby Region.\nThe replica can be promoted if needed."
    facts: [mc-secrets]
  - id: eks-111
    q: "A warm standby EKS deployment must grow to the primary's capacity during an ARC Region switch. What step and what permission does it need?"
    a: "The EKS resource scaling execution block, with an access entry for the plan's execution role."
    facts: [mc-switch-eks]
  - id: eks-112
    q: "A standby ECS service in a second Region runs few tasks. How can an ARC Region switch plan size it during failover?"
    a: "With the ECS service scaling block, which raises its task count to a percentage of the source Region's."
    facts: [mc-switch-ecs]
---
One cluster lives in one Region and has one Kubernetes version. More clusters help with Region failure, safer upgrades, isolation of tenants and account quotas, at the price of more to operate.

A simple model: make clusters replaceable, and keep state outside them.

### How it works

1. Build the network and clusters from code, for example StackSets or Terraform.
2. Apply the same applications to every cluster from Git.
3. Keep data in services that replicate across Regions, and copy images and secrets too.
4. To recover, go in order: network, cluster, controllers, secrets, data, workloads, then traffic. Test the order before you need it.

| Pattern | Standby cluster | Traffic |
|---|---|---|
| Active/active | Serving | Both Regions |
| Active/passive | Scaled down, scaled up on failover | Failover to standby |
| Backup and restore | Built at recovery time | Moved after restore |

For the disaster recovery strategies themselves, see the disaster recovery sections.

### Exam cues

- If the question says upgrade with a way back and a full test first, think blue/green clusters, because the old cluster stays available until traffic moves.
- If the question says same applications on many clusters, think GitOps, because Argo CD deploys from Git to several clusters and corrects drift.
- If the question says back up Kubernetes objects and volumes, think AWS Backup for EKS, because it saves both in one recovery point. Velero is the open-source option.
- If the question says scale the standby during failover, think ARC Region switch scaling steps, because they scale the destination to a set percentage of the source Region.

### Remember

- EKS restores do not overwrite existing objects.
- Backups exclude images and VPC infrastructure.

> **Trap:** A cluster backup is not a whole environment. Network, images and data services outside the cluster need their own plan.
