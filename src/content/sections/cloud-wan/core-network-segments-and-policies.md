---
title: Core networks, segments and policies
level: professional
order: 10
facts:
  - id: parts
    text: A global network is the container for network objects; its core network has an AWS-managed core network edge in each Region of the policy, and the edges peer with each other in a full mesh.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/what-is-cloudwan.html
  - id: policy-doc
    text: The core network policy is one JSON document with the core network configuration and segments, plus optional network function groups, segment actions and attachment policies.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policies-json.html
  - id: versions
    text: A new policy version is never deployed automatically; you can compare versions, apply its change set to make it LIVE, and restore an out-of-date version as a new one.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-create-policy-version.html
  - id: segments
    text: Each attachment belongs to one segment; attachments in the same segment can reach each other by default, and segments do not share routes unless the policy says so.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-how-routing-works.html
  - id: segment-controls
    text: isolate-attachments stops direct traffic inside a segment, share actions exchange routes between segments, and create-route adds static or blackhole routes.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policies-json.html
  - id: attach-policies
    text: Attachment policy rules map an attachment to a segment from its own tags or other metadata, in rule number order, and the tags of the VPC resource are not used.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policies-json.html
  - id: acceptance
    text: The segment setting require-attachment-acceptance defaults to true, so attachment requests wait for approval.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policies-json.html
  - id: dynamic
    text: Core network edges exchange segment routes with external BGP, each edge taking an ASN from the range in the policy.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-how-routing-works.html
  - id: vpc-routes
    text: The core network never changes VPC route tables, so you add VPC routes that point to the core network attachment.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-how-routing-works.html
  - id: attach-types
    text: Attachment types include VPC, Site-to-Site VPN, Connect, Direct Connect gateway and transit gateway route table.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policies-json.html
  - id: ram
    text: The owner shares a core network through AWS RAM from us-east-1; recipient accounts can create attachments such as VPC ones but cannot change the core network.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-share-network.html
  - id: dx-hairpin
    text: A Direct Connect gateway routes independently of segments, so a broad on-premises supernet can let VPCs in isolated segments reach each other through it.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-dxattach-about.html
  - id: multipath
    text: "Multipath resilience in the core network policy copies packets over several AWS global network paths between edges in different supported Regions; no second party has to accept it, and edge sets can limit it to chosen Region pairs."
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/enable-multipath-resilience-cloudwan.html
cards:
  - id: cloud-wan-001
    q: "In AWS Cloud WAN, what is created in each Region that the core network policy lists, and how are those objects connected?"
    a: "A **core network edge**, a Regional connection point managed by AWS.\nThe edges peer with each other in a full mesh, so you do not build that peering."
    facts: [parts]
  - id: cloud-wan-002
    q: "A network team runs VPCs in many Regions and needs identical production and development isolation everywhere, with no static routes between Regions. Peered transit gateways or Cloud WAN?"
    a: "**Cloud WAN**.\nSegments come from one policy, and core network edges exchange routes with BGP."
    facts: [policy-doc, dynamic, segments]
  - id: cloud-wan-003
    q: "Two VPCs sit in different Cloud WAN segments and need to reach each other. Nothing else is configured. What must the policy contain?"
    a: "A **share** segment action between the segments, or another action that installs the routes.\nSegments do not share routes by default."
    facts: [segments, segment-controls]
  - id: cloud-wan-004
    q: "VPCs in one Cloud WAN segment must reach a shared service but never each other directly. Which segment setting applies?"
    a: "`isolate-attachments` set to true, plus a share or route that brings in the shared service."
    facts: [segment-controls]
  - id: cloud-wan-005
    q: "A VPC has the tag env=prod, but its new Cloud WAN attachment does not join the prod segment. The policy maps the tag env. What is the likely cause?"
    a: "The tag is on the VPC, not on the **attachment**.\nAttachment policies read the attachment's tags."
    trap: true
    facts: [attach-policies]
  - id: cloud-wan-006
    q: "A Cloud WAN attachment matches a segment rule but stays pending. The segment keeps default settings. Why?"
    a: "It waits for acceptance.\n`require-attachment-acceptance` defaults to true."
    trap: true
    facts: [acceptance]
  - id: cloud-wan-007
    q: "A VPC attaches to Cloud WAN and the segment shows the routes, yet instances cannot send traffic to other sites. What is still needed?"
    a: "Routes in the VPC route tables that point to the core network attachment.\nCloud WAN does not edit them."
    trap: true
    facts: [vpc-routes]
  - id: cloud-wan-008
    q: "A central network account owns a Cloud WAN core network and application accounts must attach their own VPCs without editing the policy. How?"
    a: "Share the core network with **AWS RAM**.\nRecipients create attachments, and the owner alone changes the core network."
    facts: [ram]
  - id: cloud-wan-010
    q: "A new AWS Cloud WAN policy version was created and passed generation. Has the network changed?"
    a: "No. A version takes effect only when you apply its change set and it becomes LIVE."
    facts: [versions]
  - id: cloud-wan-021
    q: "A Cloud WAN core network needs packet replication over several paths, but only between two of its Regions to limit cost. Where is this set?"
    a: "In the **core network policy**, as multipath resilience with an edge set for that Region pair.\nWithout edge sets it covers every eligible pair."
    facts: [multipath]
diagrams:
  - id: core-network-segments
    title: One policy, edges in two Regions
    width: 800
    height: 240
    nodes:
      - { id: v1, label: Prod VPC, x: 20, y: 80, w: 140, h: 72, tone: network }
      - { id: e1, label: Edge Region A, icon: cloud-wan, x: 210, y: 80, w: 150, h: 72, tone: network }
      - { id: e2, label: Edge Region B, icon: cloud-wan, x: 440, y: 80, w: 150, h: 72, tone: network }
      - { id: v2, label: Prod VPC, x: 640, y: 80, w: 140, h: 72, tone: network }
    edges:
      - { from: v1, to: e1, step: 1 }
      - { from: e1, to: e2, step: 2 }
      - { from: e2, to: v2, step: 3 }
    steps:
      - A VPC route sends remote traffic to the core network attachment.
      - The segment route table of the edge selects the other Region, learned over BGP.
      - The remote edge delivers the traffic to the VPC in the same segment.
    facts: [parts, dynamic, vpc-routes]
---
AWS Cloud WAN builds a global network across Regions and sites from one central policy. Think of a transit gateway per Region that AWS creates, connects and configures from a single document.

### How it works

1. Create a global network and a core network.
2. Write the core network policy: Regions, ASN range, segments, attachment policies and segment actions.
3. Apply a policy version. AWS creates a core network edge in each Region.
4. Attach VPCs, VPNs, Connect appliances, Direct Connect gateways or transit gateway route tables.
5. Attachment rules place each attachment in a segment, a routing domain.
6. Add VPC routes to the core network attachment.

| Term | What it is |
|---|---|
| Global network | Container for network objects |
| Core network | The AWS-managed part of it |
| Core network edge | Regional connection point |
| Segment | Routing domain across Regions |
| Attachment | A connected network resource |

### Exam cues

- If the question says many Regions and the same segmentation everywhere, think Cloud WAN, because one policy defines it.
- If the question says place new VPCs automatically, think tag-based attachment policies, because rules map an attachment to a segment from its tags.
- If the question says segments must exchange some routes, think share actions, because segments share no routes by default.
- If the question says roll back a network change, think policy versions, because an older one can be restored.

### Remember

- One JSON policy; only a LIVE version acts.
- Same segment connects by default; different segments do not.
- Acceptance is required by default.
- VPC route tables stay your job.

> **Trap:** Tag the attachment, not only the VPC.

> **Trap:** Segment isolation does not control what a Direct Connect gateway does with a broad on-premises route.
