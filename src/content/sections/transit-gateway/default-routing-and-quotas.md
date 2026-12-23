---
title: Default routing, acceptance and quotas
level: associate
order: 15
facts:
  - id: default-table
    text: "A new transit gateway has a default route table, which is both the default association table and the default propagation table."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html#tgw-route-tables-overview
  - id: default-any
    text: "With the defaults, every attachment associates with and propagates to that table, so all attachments can reach each other."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
  - id: default-off
    text: "If both default association and default propagation are turned off, AWS does not create the default route table, and you create the tables you need."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html#tgw-route-tables-overview
  - id: auto-accept
    text: "The owner can turn on automatic acceptance of attachments from other accounts; otherwise each request must be accepted or rejected."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/create-tgw.html
  - id: table-targets
    text: "A transit gateway route table sends traffic from one attachment to another attachment, while the VPC route tables need their own route to the transit gateway."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
  - id: peering-target
    text: "A VPC peering connection is the target of routes in the subnet route tables of both VPCs."
    source: https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-routing.html
  - id: attach-quota
    text: "A transit gateway takes 5,000 attachments and 50 peering attachments by default, and both quotas can be raised."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html
  - id: vpc-quota
    text: "A VPC can be attached to at most 5 transit gateways, and only once to each of them."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html
  - id: table-quota
    text: "A transit gateway has 20 route tables by default and 10,000 routes in total across them."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html
  - id: peer-accept
    text: "A transit gateway peering request stays pending until the owner of the peer gateway accepts it from the Region of that gateway, even when both gateways are in the same account."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-peering-accept-reject.html
cards:
  - id: transit-gateway-030
    q: "A new Transit Gateway is created with default settings and four VPCs are attached. Production and test can reach each other. Why?"
    a: "All attachments associate with and propagate to the **default route table**, which gives any-to-any routing.\nUse separate route tables to split them."
    trap: true
    facts: [default-table, default-any]
  - id: transit-gateway-031
    q: "A network team wants no Transit Gateway attachment to reach anything until it is placed in a route table on purpose. What does it set?"
    a: "Turn off **default association** and **default propagation**.\nThen associate and propagate each attachment by hand."
    facts: [default-off]
  - id: transit-gateway-032
    q: "Accounts of an organization attach VPCs to a shared Transit Gateway every day, and the network team approves each one by hand. How is that avoided?"
    a: "Turn on **auto accept shared attachments** on the transit gateway."
    facts: [auto-accept]
  - id: transit-gateway-033
    q: "In which route table does a VPC peering connection appear as a target, and in which does a Transit Gateway attachment?"
    a: "Peering appears in the **VPC route tables** of both VPCs.\nAn attachment is a target in a **transit gateway route table**, and the VPC route table points to the transit gateway."
    facts: [table-targets, peering-target]
  - id: transit-gateway-034
    q: "A design connects 60 Regional networks by peering them all to one Transit Gateway. Which default quota does it exceed?"
    a: "**50** peering attachments per transit gateway. The quota can be raised.\nThe quota for all attachments is 5,000."
    facts: [attach-quota]
  - id: transit-gateway-035
    q: "A team wants a second attachment from the same VPC to the same Transit Gateway for more bandwidth. Is it possible?"
    a: "No. A transit gateway can have only one attachment to a VPC."
    trap: true
    facts: [vpc-quota]
  - id: transit-gateway-036
    q: "Two Transit Gateways in one AWS account are peered, and the attachment stays in `pendingAcceptance`. Is something broken?"
    a: "No. The peering must be **accepted**, from the Region of the accepter gateway, even inside one account."
    trap: true
    facts: [peer-accept]
---
A new transit gateway starts open: everything you attach can reach everything else. Knowing which defaults cause this helps you decide what to turn off before the first attachment.

### How it works

1. Creating the transit gateway also creates its default route table, unless both default options are off.
2. Each new attachment associates with that table, which decides where its traffic can go.
3. Each new attachment also propagates its routes into the table, which makes it reachable.
4. Attachments from other accounts wait for approval, unless automatic acceptance is on.

| Setting | On | Off |
|---|---|---|
| Default association and propagation | Any-to-any routing | You build the route tables |
| Auto accept shared attachments | Attachments join at once | The owner approves each one |

### Exam cues

- If the question says isolate environments on a new transit gateway, think turn off the defaults or use separate route tables, because the default table connects all attachments.
- If the question says stop approving attachments by hand, think auto accept, because the owner can turn it on for shared gateways.

### Remember

- 5,000 attachments, 50 peering attachments and 20 route tables by default.
- One attachment per VPC to a transit gateway, and at most 5 transit gateways per VPC.

> **Trap:** Automatic acceptance is for attachments of shared gateways. A peering attachment to another transit gateway still needs the peer owner to accept it.
