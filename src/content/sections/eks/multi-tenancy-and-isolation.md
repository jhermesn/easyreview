---
title: "Isolating teams and tenants in EKS"
level: professional
order: 100
facts:
  - id: mt-soft
    text: "Soft multi-tenancy separates tenants logically with namespaces, RBAC, quotas, limit ranges and network policies; none of these stops Pods of different tenants from sharing a node."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/tenant-isolation.html#_soft_multi_tenancy
  - id: mt-quota
    text: "A resource quota limits total CPU, memory or object count in a namespace, and a limit range sets minimum, maximum and default CPU and memory for individual Pods and containers."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/tenant-isolation.html#_quotas
  - id: mt-hard
    text: "A shared control plane makes the cluster the only strong security boundary; a cluster per tenant isolates strongly but costs more, cannot share compute between clusters and needs more management tooling."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/tenant-isolation.html
  - id: mt-dedicated
    text: "To keep a tenant on its own nodes, node affinity attracts its Pods and taints repel other Pods; a taint toleration alone does not attract a Pod."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/tenant-isolation.html#_isolating_tenant_workloads_to_specific_nodes
  - id: mt-fargate
    text: "Each Pod on EKS Fargate has its own compute boundary and does not share a kernel, CPU, memory or network interface with another Pod."
    source: https://docs.aws.amazon.com/eks/latest/userguide/fargate.html
  - id: mt-netpol-open
    text: "All Pods can talk to each other by default; for tenant isolation AWS recommends a default deny rule plus DNS access, then more permissive rules."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/tenant-isolation.html#_network_policies
  - id: mt-netpol-nodes
    text: "Network policies enforced by the Amazon VPC CNI plugin apply to Amazon EC2 Linux nodes only, not to Fargate or Windows nodes."
    source: https://docs.aws.amazon.com/eks/latest/userguide/cni-network-policy.html
  - id: mt-pod-sg
    text: "Security groups for Pods apply Amazon EC2 security group rules to the inbound and outbound traffic of individual Pods."
    source: https://docs.aws.amazon.com/eks/latest/userguide/security-groups-for-pods.html
  - id: mt-pss
    text: "Pod Security Admission can enforce a Pod Security Standards level per namespace; the baseline level blocks host networking, host namespaces and hostPath, and restricted adds current hardening practices."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/pod-security.html#_pod_security_standards_pss_and_pod_security_admission_psa
  - id: mt-access-scope
    text: "An EKS access policy associated with an access entry can be scoped to the whole cluster or to named namespaces."
    source: https://docs.aws.amazon.com/eks/latest/userguide/access-policies.html
  - id: mt-session-tags
    text: "EKS Pod Identity adds session tags such as cluster name, namespace and service account, so one IAM role can grant different access through tag conditions."
    source: https://docs.aws.amazon.com/eks/latest/userguide/pod-id-abac.html
  - id: mt-split-cost
    text: "Split cost allocation data puts Kubernetes Pod costs in the Cost and Usage Report, with tags for cluster, namespace, node and workload."
    source: https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html
cards:
  - id: eks-068
    q: "Two untrusting customers must run workloads on EKS with a strong security boundary. Is a namespace per customer with RBAC enough?"
    a: "No. Give each customer a separate cluster.\nNamespaces share one control plane and can share nodes. The cluster is the strong boundary."
    trap: true
    facts: [mt-hard, mt-soft]
  - id: eks-069
    q: "Internal teams share one EKS cluster. One team must not consume all the CPU and memory, and containers without settings need default values. What do you configure?"
    a: "A ResourceQuota and a LimitRange in each namespace.\nThe quota caps the namespace total. The limit range sets per-container defaults and bounds."
    facts: [mt-quota]
  - id: eks-070
    q: "A team adds a toleration for its node pool taint, yet its EKS Pods still land on other nodes. What is missing?"
    a: "Node affinity (or a node selector) for the dedicated nodes.\nThe taint keeps others out. The toleration does not pull the Pod in."
    trap: true
    facts: [mt-dedicated]
  - id: eks-071
    q: "Pods in one EKS cluster must not share a kernel with other Pods, and the team does not want to manage dedicated nodes. What compute fits?"
    a: "EKS Fargate.\nEach Pod gets its own compute boundary. It still shares the cluster control plane."
    facts: [mt-fargate, mt-hard]
  - id: eks-072
    q: "An EKS team relies on VPC CNI network policies and then moves a sensitive workload to Fargate. Are the policies still enforced on it?"
    a: "No. VPC CNI network policy enforcement covers EC2 Linux nodes only.\nFargate and Windows nodes are excluded."
    trap: true
    facts: [mt-netpol-nodes]
  - id: eks-073
    q: "Tenants in separate EKS namespaces can currently reach each other's Pods. Do namespaces block this by themselves, and what does?"
    a: "No. Apply network policies: deny by default, then allow what is needed, including DNS.\nKubernetes allows all Pod connections until a policy restricts them."
    facts: [mt-netpol-open, mt-soft]
  - id: eks-074
    q: "Developers must not be able to create EKS Pods that use hostPath or host networking in their namespaces. Which built-in control fits?"
    a: "Pod Security Admission enforcing the `baseline` or `restricted` level on those namespaces.\nRBAC controls who creates objects, not these Pod settings."
    facts: [mt-pss]
  - id: eks-075
    q: "A team's IAM role must have edit rights in two namespaces of an EKS cluster and nowhere else, without writing RBAC objects. What do you configure?"
    a: "An access entry with an edit access policy scoped to those two namespaces.\nA cluster scope would grant the rights in every namespace."
    facts: [mt-access-scope]
  - id: eks-076
    q: "Many tenant service accounts share one Pod Identity IAM role on EKS, but each namespace may read only its own tagged S3 objects. How?"
    a: "Policy conditions that match the object tag to `aws:PrincipalTag/kubernetes-namespace`.\nPod Identity adds the namespace as a session tag."
    facts: [mt-session-tags]
---
Teams or customers that share an EKS cluster need limits on what each can reach and consume. The choice is between logical separation inside one cluster and a hard boundary between clusters.

A simple model: a namespace is a room divider, a cluster is a separate building.

### How it works

1. Decide how much the tenants trust each other. Soft tenancy shares a cluster. Hard tenancy gives each tenant its own cluster, at a higher cost.
2. In a shared cluster, give each tenant a namespace. Grant people access with access entries and access policies scoped to that namespace, or with Kubernetes groups and RBAC.
3. Cap consumption with a ResourceQuota and a LimitRange.
4. Deny Pod traffic by default with network policies, then allow what is needed. For access to AWS resources such as a database, security groups for Pods apply EC2 security group rules.
5. Enforce a Pod Security Standards level on each namespace.
6. For more separation, use dedicated nodes (taints plus node affinity) or Fargate.

| Need | Control |
|---|---|
| Who may act on which objects | Access entries, RBAC |
| How much a tenant may consume | ResourceQuota, LimitRange |
| Which Pods may talk | Network policy |
| What a Pod may do on its node | Pod Security Standards |
| Which AWS data a Pod may use | Pod Identity session tags |
| Strong security boundary | Separate cluster |

The API endpoint is a separate choice: private access through the VPC, or public access limited to CIDR ranges.

### Exam cues

- If the question says strict isolation or regulated tenants, think separate clusters, because a shared cluster has one control plane.
- If the question says one team starves the others, think ResourceQuota and LimitRange, because RBAC and network policies do not limit consumption.
- If the question says stop tenants from talking to each other, think network policies, because namespaces do not filter traffic.
- If the question says one kernel per Pod with no nodes to manage, think Fargate, because each Fargate Pod has its own compute boundary.
- If the question says cost per team in a shared cluster, think split cost allocation data by namespace, because it puts Pod costs in the Cost and Usage Report with a namespace tag.

### Remember

- Namespaces alone are soft isolation; the cluster is the strong boundary.
- VPC CNI network policies apply on EC2 Linux nodes, not on Fargate or Windows.
- Access policy scope is either the cluster or named namespaces.

> **Trap:** A toleration only permits a Pod to run on a tainted node. It does not send the Pod there.

> **Trap:** Network policies are not a complete tenant boundary. Pods of different tenants can still share a node.
