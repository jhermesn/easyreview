---
title: "Shared load balancers and Gateway API on EKS"
level: professional
order: 120
facts:
  - id: ig-group
    text: "The AWS Load Balancer Controller merges the rules of Ingress objects with the same group.name annotation, including from different namespaces, onto one ALB."
    source: https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html#_reuse_albs_with_ingress_groups
  - id: ig-order
    text: "In an IngressGroup, group.order sets rule priority from 1 to 1000 and the lowest number is evaluated first."
    source: https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html#_reuse_albs_with_ingress_groups
  - id: ig-trust
    text: "Use an IngressGroup only when everyone with RBAC permission to create or change Ingresses is in one trust boundary, because another user can join the group and override rules."
    source: https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html#_reuse_albs_with_ingress_groups
  - id: ig-class
    text: "In EKS Auto Mode, an IngressClassParams resource can set group.name for all Ingresses that use its IngressClass."
    source: https://docs.aws.amazon.com/eks/latest/userguide/auto-configure-alb.html
  - id: tgb
    text: "A TargetGroupBinding registers a Service's Pods in an existing target group, so the load balancer can be managed outside Kubernetes."
    source: https://aws.amazon.com/blogs/containers/patterns-for-targetgroupbinding-with-aws-load-balancer-controller/
  - id: tgb-multi
    text: "Multi-cluster target group support lets several clusters register targets in one target group; the controller does not weight traffic between the clusters."
    source: https://docs.aws.amazon.com/eks/latest/userguide/auto-multi-cluster-target-groups.html
  - id: gw-roles
    text: "Gateway API separates roles: infrastructure operators own GatewayClass and Gateway, and application developers own routes such as HTTPRoute."
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/streamline-your-amazon-eks-deployments-with-gateway-api-support-for-aws-load-balancer-controller-and-amazon-vpc-lattice/
  - id: gw-lbc
    text: "With Gateway API support, the AWS Load Balancer Controller creates an ALB or an NLB from Gateway resources."
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/streamline-your-amazon-eks-deployments-with-gateway-api-support-for-aws-load-balancer-controller-and-amazon-vpc-lattice/
  - id: gw-lattice
    text: "The separate AWS Gateway API Controller implements Gateway API with VPC Lattice, for connectivity between services across clusters, VPCs and accounts."
    source: https://docs.aws.amazon.com/eks/latest/userguide/integration-vpc-lattice.html
  - id: prestop
    text: "A preStop delay keeps a terminating Pod serving while routing rules and load balancer targets are updated, which avoids request errors during rollouts."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/load-balancing.html#_gracefully_shutdown_applications
  - id: ipv4
    text: "EKS users also pay for the public IPv4 addresses their workloads use."
    source: https://aws.amazon.com/eks/pricing/
  - id: alb-charge
    text: "Each Application Load Balancer is charged for every hour it runs, plus its capacity units."
    source: https://aws.amazon.com/elasticloadbalancing/pricing/
cards:
  - id: eks-087
    q: "Twenty teams each create an Ingress on EKS and the account now has twenty ALBs. All teams are trusted. How do you share one ALB?"
    a: "Give the Ingresses the same `group.name` annotation (an IngressGroup).\nThe controller merges their rules, so you stop paying the hourly charge per ALB."
    facts: [ig-group, alb-charge]
  - id: eks-088
    q: "In an EKS IngressGroup, a catch-all rule from one Ingress takes traffic meant for a specific path in another. What do you set?"
    a: "`group.order` on each Ingress, with a lower number for the specific rule.\nLower numbers are evaluated first."
    facts: [ig-order]
  - id: eks-089
    q: "Mutually untrusting tenants can create Ingresses in one EKS cluster. Is a shared IngressGroup a safe way to save on ALBs?"
    a: "No. Any tenant could join the group and add higher-priority rules.\nNamespaces do not stop an Ingress from joining."
    trap: true
    facts: [ig-trust, ig-group]
  - id: eks-090
    q: "Terraform owns an existing ALB and target group. Pods in EKS must register in it without the controller creating a load balancer. What do you use?"
    a: "A TargetGroupBinding.\nIt ties a Service to the existing target group. An Ingress would create a new ALB."
    facts: [tgb]
  - id: eks-091
    q: "Two EKS clusters register Pods in one shared target group. Can this alone send exactly 10 percent of requests to the new cluster?"
    a: "No. The controller does not weight traffic across clusters in a shared group.\nRequests are spread over all registered targets."
    trap: true
    facts: [tgb-multi]
  - id: eks-092
    q: "A platform team must control listeners and certificates of a shared entry point on EKS while app teams manage only their own routes. Which Kubernetes API fits?"
    a: "Gateway API: the platform owns `GatewayClass` and `Gateway`, teams own `HTTPRoute`.\nIngress has no such split of resources."
    facts: [gw-roles, gw-lbc]
  - id: eks-093
    q: "Services in several EKS clusters and accounts must call each other privately with Kubernetes route objects. AWS Load Balancer Controller or AWS Gateway API Controller?"
    a: "The AWS Gateway API Controller, which uses VPC Lattice.\nThe Load Balancer Controller creates ALBs and NLBs."
    facts: [gw-lattice, gw-lbc]
  - id: eks-094
    q: "Clients of an EKS service behind an ALB get errors only while Pods are being replaced, although new Pods use readiness gates. What else helps?"
    a: "A preStop delay so old Pods keep serving while targets are removed.\nReadiness gates cover new Pods, not the ones shutting down."
    facts: [prestop]
---
Each Ingress or LoadBalancer Service can bring its own load balancer. Sharing one entry point lowers the number of load balancers and public IPv4 addresses to pay for, but then teams share its rules.

### How it works

1. With Ingress, set the same `group.name` on several Ingresses to merge them onto one ALB, and order their rules with `group.order`.
2. With Gateway API, a platform team defines the Gateway and teams attach routes to it.
3. With a TargetGroupBinding, the load balancer and target group exist already and the controller only registers Pods.
4. During rollouts, a readiness gate waits for new targets and a preStop delay protects old ones.

| Need | Choose |
|---|---|
| Fewer ALBs, one trusted organization | IngressGroup |
| Separate platform and application roles | Gateway API |
| Load balancer owned by infrastructure code | TargetGroupBinding |
| Service-to-service across clusters and accounts | AWS Gateway API Controller with VPC Lattice |

Who may join a group is a matter of who may create Ingresses. Restrict it with RBAC. EKS Auto Mode can also set the group in the IngressClass parameters.

For the choice between instance and IP targets, see the section on services and load balancers.

### Exam cues

- If the question says too many ALBs from many Ingresses, think IngressGroup, because it merges their rules onto one ALB.
- If the question says register Pods in a load balancer created elsewhere, think TargetGroupBinding, because it adds a Service's Pods to an existing target group.
- If the question says operators and developers own different objects, think Gateway API, because operators own the Gateway and developers own the routes.
- If the question says cross-cluster calls without peering the networks yourself, think VPC Lattice through the Gateway API Controller, because Lattice connects services across clusters, VPCs and accounts.

### Remember

- `group.order`: 1 to 1000, lowest first.
- Gateway on the Load Balancer Controller gives ALB or NLB; on the Lattice controller it gives VPC Lattice services.

> **Trap:** An IngressGroup is not a security boundary. Anyone allowed to create an Ingress may be able to add rules to the shared ALB.
