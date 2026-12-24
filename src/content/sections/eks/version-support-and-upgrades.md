---
title: Version support and cluster upgrades
level: associate
order: 15
facts:
  - id: support-periods
    text: "A Kubernetes minor version has standard support in EKS for 14 months, then extended support for 12 more months at an additional cost per cluster hour."
    source: https://docs.aws.amazon.com/eks/latest/userguide/view-upgrade-policy.html
  - id: standard-policy
    text: "With the supportType STANDARD, EKS automatically upgrades the cluster when standard support for its version ends, and no extended support charges apply."
    source: https://docs.aws.amazon.com/eks/latest/userguide/view-upgrade-policy.html
  - id: extended-policy
    text: "EXTENDED is the default supportType: the cluster keeps its version, enters extended support with its charges, and becomes eligible for automatic upgrade when extended support ends."
    source: https://docs.aws.amazon.com/eks/latest/userguide/view-upgrade-policy.html
  - id: locked
    text: "Once a cluster is in extended support, the policy can't be changed until the cluster runs a version in standard support."
    source: https://docs.aws.amazon.com/eks/latest/userguide/view-upgrade-policy.html
  - id: one-minor
    text: "An in-place control plane upgrade moves one minor version at a time."
    source: https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html
  - id: insights
    text: "EKS cluster insights scan a cluster for issues that can affect an upgrade, such as use of deprecated Kubernetes APIs."
    source: https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html
  - id: rollback
    text: "For 7 days after an in-place upgrade, the cluster can go back to its previous minor version; later, a new cluster on the older version is needed."
    source: https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html
  - id: standard-order
    text: "The upgrade order is control plane, then nodes, then the applications and add-ons, such as VPC CNI, CoreDNS and kube-proxy."
    source: https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html
  - id: auto-nodes
    text: "After a control plane upgrade, EKS Auto Mode replaces the nodes with new ones on the new version, within the disruption budgets."
    source: https://docs.aws.amazon.com/eks/latest/userguide/auto-upgrade.html
  - id: auto-components
    text: "With EKS Auto Mode you no longer update components such as the VPC CNI, CoreDNS, kube-proxy, Karpenter and the EBS CSI driver."
    source: https://docs.aws.amazon.com/eks/latest/userguide/auto-upgrade.html
  - id: auto-yours
    text: "With EKS Auto Mode you still update your own workloads, self-managed add-ons and controllers, and EKS add-ons."
    source: https://docs.aws.amazon.com/eks/latest/userguide/auto-upgrade.html
cards:
  - id: eks-136
    q: "An Amazon EKS cluster must never pay for extended support, and automatic version upgrades are fine. Which setting fits?"
    a: "The upgrade policy **supportType STANDARD**.\nEKS upgrades the cluster at the end of standard support."
    facts: [standard-policy]
  - id: eks-137
    q: "Nobody changed the upgrade policy of an Amazon EKS cluster. What happens when its version leaves standard support?"
    a: "It enters **extended support** and costs more per hour, because EXTENDED is the default.\nIt is not upgraded at that point."
    trap: true
    facts: [extended-policy, support-periods]
  - id: eks-138
    q: "An Amazon EKS cluster is already in extended support. Does switching the policy to STANDARD stop the extra charge?"
    a: "No. The policy can't be changed at that stage.\n**Upgrade** the cluster to a version in standard support."
    trap: true
    facts: [locked]
  - id: eks-139
    q: "Which Amazon EKS option upgrades nodes after the control plane without a separate node update by the team?"
    a: "**EKS Auto Mode**. It replaces nodes within the disruption budgets.\nWith other EC2 nodes, updating them is a separate step."
    facts: [auto-nodes, standard-order]
  - id: eks-140
    q: "After moving to Amazon EKS Auto Mode, does a team still have upgrade work?"
    a: "Yes: its **workloads**, self-managed add-ons and controllers, and EKS add-ons.\nCore components such as the VPC CNI and CoreDNS are part of the service."
    trap: true
    facts: [auto-yours, auto-components]
  - id: eks-141
    q: "An Amazon EKS cluster is two minor versions behind. Can one in-place upgrade reach the target?"
    a: "No. Upgrade **one minor version at a time**.\nCheck cluster insights for deprecated APIs before each step."
    facts: [one-minor, insights]
---
Every Kubernetes version in EKS has an end date. The upgrade policy decides what happens on that date, and the compute option decides how much of the upgrade you do yourself.

### How it works

1. A version gets 14 months of standard support, then 12 months of extended support.
2. The policy `supportType` picks the outcome at the end of standard support.
3. Before an upgrade, check cluster insights for deprecated APIs.
4. Upgrade the control plane by one minor version, then the nodes, then add-ons and applications.
5. If something breaks, roll back within 7 days.

| Policy | End of standard support | Extra cost |
|---|---|---|
| STANDARD | Automatic upgrade | None |
| EXTENDED (default) | Version stays | Per cluster hour |

| Part | Standard EKS with EC2 nodes | EKS Auto Mode |
|---|---|---|
| Nodes | You update them | Replaced for you |
| VPC CNI, CoreDNS, kube-proxy | You update them | Part of the service |
| Your workloads and own controllers | You | You |

### Exam cues

- If the question says avoid extended support cost with no manual action, think STANDARD, because EKS then upgrades the cluster.
- If the question says stay on a version for longer, think EXTENDED, because standard support ends after 14 months.
- If the question says least work for nodes and core add-ons, think EKS Auto Mode.

### Remember

- Standard support: 14 months. Extended: 12 more.
- EXTENDED is the default.
- One minor version at a time, and 7 days to roll back.

> **Trap:** A managed control plane does not mean that nodes follow it. Outside Auto Mode, node updates are your step.
