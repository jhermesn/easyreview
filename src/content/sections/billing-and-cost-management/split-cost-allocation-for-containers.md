---
title: Split cost allocation for ECS and EKS
level: professional
order: 170
facts:
  - id: what
    text: "Split cost allocation data adds Cost and Usage Report lines for each ECS task and Kubernetes pod, based on its CPU and memory share of the amortized cost of the EC2 instance."
    source: https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html
  - id: parent
    text: "The shared instance's own line item keeps its total usage and cost; the split lines are added to show the allocation."
    source: https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html
  - id: opt-in
    text: "In an organization only the management account can opt in, through Cost Management preferences, for all member accounts; the report or export must also include split cost allocation data."
    source: https://docs.aws.amazon.com/cur/latest/userguide/enabling-split-cost-allocation-data.html
  - id: timing
    text: "After opt-in, container data is prepared for the current month and can take up to 24 hours to appear."
    source: https://docs.aws.amazon.com/cur/latest/userguide/enabling-split-cost-allocation-data.html
  - id: not-ce
    text: "Split cost allocation data is available in legacy CUR and CUR 2.0, not in Cost Explorer."
    source: https://docs.aws.amazon.com/cur/latest/userguide/enabling-split-cost-allocation-data.html
  - id: requests
    text: "With the EKS resource requests option, only pods configured with CPU and memory requests receive split cost data."
    source: https://docs.aws.amazon.com/cur/latest/userguide/enabling-split-cost-allocation-data.html
  - id: prometheus
    text: "With the Amazon Managed Service for Prometheus option, EKS EC2 costs are allocated by the higher of a pod's resource requests and its actual use; it needs all features enabled in Organizations."
    source: https://docs.aws.amazon.com/cur/latest/userguide/enabling-split-cost-allocation-data.html
  - id: unused
    text: "Unused instance CPU and memory cost is shown in its own columns and applied to tasks and pods in proportion to their split usage."
    source: https://docs.aws.amazon.com/cur/latest/userguide/split-line-item-columns.html
  - id: eks-tags
    text: "EKS split data adds aws:eks cost allocation tags for cluster name, namespace, node, deployment, workload name and workload type."
    source: https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html
  - id: eks-labels
    text: "Kubernetes pod labels are imported as user-defined cost allocation tags, up to 50 per pod, and must be activated in the management account."
    source: https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data-kubernetes-labels.html
  - id: ecs-usage
    text: "A Fargate task shows its own cost in the Cost and Usage Report, while a task on EC2 has no direct cost there."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/usage-reports.html
  - id: ecs-tags
    text: "Split records for ECS can carry ECS managed tags or your own tags; managed tags identify the service or cluster of a task."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/usage-reports.html
  - id: volume
    text: "Each task or pod adds two usage records per hour, three for pods on accelerated instances, so many workloads make the report much larger."
    source: https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html
cards:
  - id: billing-and-cost-management-092
    q: "Several teams share one EKS cluster on EC2 nodes, and finance wants cost per team from billing data. Which AWS feature provides it?"
    a: "Split cost allocation data in the Cost and Usage Report.\nIt splits node cost by pod, and pods can be grouped by namespace or label."
    facts: [what, eks-tags, eks-labels]
  - id: billing-and-cost-management-093
    q: "A team opted in to split cost allocation data but sees no pod costs in AWS Cost Explorer. Why?"
    a: "The data is not available in Cost Explorer. Read it from CUR 2.0 or legacy CUR."
    trap: true
    facts: [not-ce]
  - id: billing-and-cost-management-094
    q: "Split cost allocation for EKS uses resource requests. Some pods have no CPU or memory requests. What do they show?"
    a: "No split cost data. Set requests on the pods."
    trap: true
    facts: [requests]
  - id: billing-and-cost-management-095
    q: "Pods often use more CPU than they request, and each team should pay for that. Which EKS split cost allocation option fits?"
    a: "Amazon Managed Service for Prometheus.\nIt charges by the higher of requests and actual use."
    facts: [prometheus]
  - id: billing-and-cost-management-096
    q: "An EKS node is half idle. Does split cost allocation data leave the idle half unassigned?"
    a: "No. Unused cost is shared among pods in proportion to their split usage, and shown in separate columns."
    facts: [unused]
  - id: billing-and-cost-management-097
    q: "Where is split cost allocation data turned on for the member accounts of an AWS organization?"
    a: "In the management account's Cost Management preferences.\nThen include the data in the report or export."
    facts: [opt-in]
  - id: billing-and-cost-management-098
    q: "An ECS service runs on EC2 instances shared with other services. Why can the plain Cost and Usage Report not price each task?"
    a: "Tasks on EC2 have no direct cost; the instances are billed.\nSplit cost allocation data divides instance cost among the tasks."
    facts: [ecs-usage, what]
---
On shared EC2 instances the bill shows the instance, not who used it. Split cost allocation data divides that cost among ECS tasks and Kubernetes pods, so shared clusters can be charged back.

### How it works

1. The management account opts in for ECS, EKS or both.
2. Add split cost allocation data to a CUR 2.0 export or legacy report.
3. AWS reads each task or pod's CPU and memory, then splits the instance cost.
4. Unused capacity is spread in proportion and also shown separately.
5. Group by task tags, service, namespace, workload or label.

| EKS option | Allocation basis | Note |
|---|---|---|
| Resource requests | CPU and memory requests | Pods without requests get no data |
| Managed Prometheus | Higher of requests and use | Needs all features enabled |
| CloudWatch Container Insights | More granular view | Not for accelerated instances |

### Exam cues

- If the question says cost per namespace in a shared EKS cluster, think split cost allocation data, because it adds pod-level lines with Kubernetes tags.
- If the question says charge teams for use above requests, think the Prometheus option, because it takes the higher value.
- If the question says view container split costs in Cost Explorer, eliminate it, because the data is only in CUR.
- If the question says Fargate cost per task, think the plain Cost and Usage Report, because a Fargate task already shows its own cost there.

### Remember

- Opt in from the management account.
- Data covers the current month and may take 24 hours.
- Two records per task or pod each hour, three with accelerators.

> **Trap:** With the resource requests option, a pod without requests is invisible in the split data.
