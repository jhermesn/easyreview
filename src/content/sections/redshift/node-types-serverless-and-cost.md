---
title: "Node types, Serverless and cost"
level: associate
order: 950
facts:
  - id: managed
    text: "RA3 and RG scale and bill compute separately from managed storage, which uses local SSDs and S3; choose node count for performance and daily processing needs while respecting storage limits."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html
  - id: rpu
    text: "A Redshift Processing Unit (RPU) supplies 16 GB of memory; configurable Serverless workgroups default to 128 base RPUs, while express configuration uses a fixed base of 64 RPUs (as of December 2026)."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-capacity.html
  - id: base
    text: "A higher Serverless base capacity can help complex resource-intensive queries; changing base capacity can cancel running queries."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-capacity.html
  - id: caps
    text: "Serverless Max capacity bounds scaling in RPUs, while Max RPU-hours bounds consumption; price-performance optimization honors both."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-capacity.html
  - id: pause
    text: "Pausing a provisioned cluster suspends on-demand compute billing; backup storage charges continue."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html
  - id: reserved
    text: "Reserved nodes discount provisioned compute for one-year or three-year commitments, and charges continue whether or not the nodes are used."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html
  - id: resize-reservation
    text: "Changing a cluster node type does not change its existing reservation; the old reservation remains billable and new nodes may receive on-demand rates."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html
  - id: lake
    text: "RG uses an integrated data lake query engine on cluster compute; RA3 uses Redshift Spectrum for data lake queries."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html
  - id: advisor
    text: "Redshift Advisor analyzes performance and usage to recommend changes, including distribution, sorting and compression, and ranks recommendations by impact."
    source: https://docs.aws.amazon.com/redshift/latest/dg/advisor.html
  - id: billing
    text: "Redshift Serverless bills the workloads that run in RPU-hours, per second with a 60-second minimum."
    source: https://aws.amazon.com/redshift/pricing/
  - id: limit-actions
    text: "A Serverless RPU-hour usage limit is daily, weekly or monthly and can log to a system table, send an Amazon SNS alert or turn off user queries."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-workgroup-max-rpu.html
  - id: resize
    text: "Elastic resize typically takes minutes and is the recommended first option; classic resize takes longer and serves node count or type changes outside elastic bounds."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/resizing-cluster.html
  - id: resize-type
    text: "Elastic resize can change the node type as well as the node count; a type change copies data to a new cluster and drops running queries at the end, while a count change may drop some queries."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/resizing-cluster.html
  - id: resize-access
    text: "An elastic resize that only changes the node count makes the cluster unavailable for a few minutes and then allows reads and writes; one that changes the node type leaves data read only during the transfer."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/resizing-cluster.html
  - id: serverless-fit
    text: "AWS suggests Redshift Serverless for development and test environments, ad hoc analysis and workloads with varying, unpredictable or intermittent compute needs."
    source: https://aws.amazon.com/redshift/faqs/
  - id: serverless-managed
    text: "Redshift Serverless has no nodes, no resize, no pause and resume, and no maintenance window; AWS applies updates and manages scaling and resources."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-console-comparison.html
  - id: serverless-queues
    text: "Redshift Serverless query queues have their own monitoring rules that log or abort, but no queue priorities, memory or concurrency settings."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-workgroup-query-queues.html
cards:
  - id: redshift-052
    q: "Amazon Redshift data volume grows but daily processing stays similar. Must RA3 node count grow at the same rate?"
    a: "No. Compute and managed storage scale separately. Size nodes for processing performance while respecting storage limits."
    facts: [managed]
    trap: true
  - id: redshift-053
    q: "What does one Amazon Redshift Serverless RPU represent, and what is the default configurable base?"
    a: "16 GB of memory per RPU and a default base of 128 RPUs for configurable workgroups."
    facts: [rpu]
  - id: redshift-054
    q: "Does every Amazon Redshift Serverless configuration have a configurable 128 RPU base?"
    a: "No. Express configuration uses a fixed service-managed base of 64 RPUs."
    facts: [rpu]
    trap: true
  - id: redshift-055
    q: "An Amazon Redshift Serverless complex query needs more resources. Which base setting can help?"
    a: "Increase base capacity. Account for possible cancellation of running queries during the change."
    facts: [base]
  - id: redshift-056
    q: "How do Amazon Redshift Serverless Max capacity and Max RPU-hours differ?"
    a: "Max capacity limits instantaneous scaling in RPUs; Max RPU-hours limits accumulated consumption."
    facts: [caps]
  - id: redshift-057
    q: "Which Amazon Redshift charges continue when an on-demand provisioned cluster is paused?"
    a: "Backup storage charges continue while on-demand compute billing is suspended."
    facts: [pause]
  - id: redshift-058
    q: "Will pausing an Amazon Redshift cluster eliminate charges for purchased reserved nodes?"
    a: "No. The reservation is billed for its term regardless of usage."
    facts: [reserved]
    trap: true
  - id: redshift-059
    q: "An Amazon Redshift cluster is resized to a different node type. Does its reservation automatically follow?"
    a: "No. The original reservation remains billable; the new node type may be billed on demand."
    facts: [resize-reservation]
    trap: true
  - id: redshift-123
    q: "An Amazon Redshift provisioned cluster needs more nodes soon. Which resize type should be tried first, and when is the other used?"
    a: "Elastic resize, which typically takes minutes.\nUse classic resize when the change falls outside elastic bounds."
    facts: [resize]
  - id: redshift-124
    q: "An Amazon Redshift Serverless workgroup must stop running user queries once a monthly RPU-hour budget is used. What should be set?"
    a: "A monthly usage limit with the turn off user queries action.\nLog and alert actions only inform."
    facts: [limit-actions]
  - id: redshift-185
    q: "An Amazon Redshift cluster moves from RA3 to RG nodes with elastic resize. What happens to writes and to running queries?"
    a: "Data is **read only** while it moves to the new cluster, and running queries are dropped at the end.\nA resize that only changes the node count allows writes again after a few minutes."
    facts: [resize-access, resize-type]
  - id: redshift-186
    q: "Can Amazon Redshift elastic resize change the node type, or is classic resize required?"
    a: "Elastic resize can do it. Use classic only when the change falls outside the elastic limits."
    trap: true
    facts: [resize-type, resize]
  - id: redshift-187
    q: "An Amazon Redshift warehouse is used a few unpredictable hours per week for tests. Provisioned or Serverless?"
    a: "**Serverless**. It suits intermittent work and bills only the workloads that run.\nA provisioned cluster bills until someone pauses it."
    facts: [serverless-fit, billing, pause]
  - id: redshift-188
    q: "A team moves from a provisioned Amazon Redshift cluster to Serverless and wants to keep its WLM queue priorities. Does that work?"
    a: "No. Serverless manages resources itself. Its query queues only separate workloads and apply monitoring rules that log or abort."
    trap: true
    facts: [serverless-queues, serverless-managed]
---
Amazon Redshift capacity choices affect both query performance and billing. Managed storage separates stored bytes from compute, while Serverless capacity controls distinguish resources from accumulated usage.

### How it works

1. Size RA3 or RG compute for the data processed and required performance, checking managed-storage limits.
2. For configurable Serverless workgroups, adjust base capacity for resource needs and set scaling and consumption limits.
3. Resize provisioned clusters with elastic resize first, and classic resize for changes outside its bounds.
4. Pause eligible on-demand provisioned capacity during inactivity. Evaluate reserved nodes for sustained use only after sizing the workload.
5. Review Advisor recommendations and the effect of resizing on existing reservations.

| Choice | Main consideration | Cost boundary |
| --- | --- | --- |
| RA3 or RG | Size compute for performance | Managed storage is separate |
| Serverless workgroup | Base and scaling capacity | RPU and RPU-hour limits differ |
| Reserved nodes | Sustained provisioned usage | Commitment remains when idle |
| Paused on-demand cluster | Inactive period | Backup storage still bills |

### Exam cues

- If the question says storage grows faster than processing needs, think managed storage, because RA3 and RG scale storage independently of compute.
- If the question says predictable continuous usage, think reserved nodes, because discounts require a term commitment.
- If the question says variable, occasional or unpredictable analytics, think Redshift Serverless, because it bills only running workloads and scales by itself.
- If the question says control over node types, WLM priorities or a maintenance window, think a provisioned cluster, because Serverless manages these for you.

### Remember

- One RPU supplies 16 GB of memory.
- Serverless bills running workloads in RPU-hours, with a 60-second minimum.
- Elastic resize takes minutes; classic takes longer.
- Configurable Serverless workgroups default to 128 base RPUs; express uses a fixed 64.
- Reserved terms are one or three years and remain billable while unused.
- A node type change leaves data read only during the transfer.
- Serverless has no maintenance window, no resize and no pause.

> **Trap:** A capacity cap and an RPU-hour cap limit different quantities. Neither makes reserved-node commitments disappear.
