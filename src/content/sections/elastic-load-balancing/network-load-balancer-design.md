---
title: "Network Load Balancer routing, targets and cost"
level: professional
order: 150
facts:
  - id: flow-hash
    text: "A Network Load Balancer selects a target for each TCP connection with a flow hash of the protocol, source and destination addresses and ports, and the TCP sequence number."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#routing-algorithm
  - id: flow-life
    text: "A TCP connection through a Network Load Balancer stays on one target for its whole life; other connections from the same client can go to other targets."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#routing-algorithm
  - id: alb-algorithms
    text: "Round robin is the default algorithm of Application Load Balancer target groups, with least outstanding requests and weighted random as the other choices."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html
  - id: nlb-peer-ip
    text: "Instances in a VPC peered with the Network Load Balancer VPC, in the same Region or another, cannot be registered by instance ID and must be registered by IP address."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html
  - id: nlb-onprem
    text: "A Network Load Balancer IP target group can include on-premises servers that it reaches through a VPN connection or Direct Connect."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html
  - id: nlb-drain
    text: "A deregistered Network Load Balancer target gets no new connections and becomes unused after 300 seconds by default. The delay can be changed, except for QUIC traffic."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/edit-target-group-attributes.html#deregistration-delay
  - id: nlb-terminate
    text: "Existing connections can keep sending traffic to a deregistered Network Load Balancer target that stays healthy. The connection termination attribute closes them shortly after the deregistration delay ends."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/edit-target-group-attributes.html#deregistration-delay
  - id: nlb-cost
    text: "A Network Load Balancer is charged for each hour or partial hour it runs and for the capacity units (NLCUs) it uses."
    source: https://aws.amazon.com/elasticloadbalancing/pricing/
  - id: nlb-static
    text: "An internet-facing Network Load Balancer has one static IP address for each enabled Availability Zone, and it can be an Elastic IP address that you own."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#request-routing
  - id: ga-cost
    text: "AWS Global Accelerator charges $0.025 per hour for each accelerator plus a per GB premium on the dominant traffic direction, in addition to normal data transfer charges."
    source: https://aws.amazon.com/global-accelerator/pricing/
  - id: ga-endpoints
    text: "A Global Accelerator standard accelerator provides two static IPv4 addresses and sends traffic to endpoints such as Network Load Balancers, Application Load Balancers and EC2 instances in one or more Regions."
    source: https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html
cards:
  - id: elastic-load-balancing-139
    q: "Requests to a TCP service behind a Network Load Balancer vary a lot in cost, and some targets are overloaded. Can the team select the least outstanding requests algorithm?"
    a: "No. A Network Load Balancer picks a target per connection with a flow hash.\nLeast outstanding requests is an Application Load Balancer algorithm for HTTP traffic."
    trap: true
    facts: [flow-hash, alb-algorithms]
  - id: elastic-load-balancing-140
    q: "A client keeps one TCP connection open for hours through a Network Load Balancer. New targets are added. Does the connection move to them?"
    a: "No. A connection stays on its target for its whole life.\nNew connections can reach the new targets."
    trap: true
    facts: [flow-life]
  - id: elastic-load-balancing-141
    q: "A UDP game service runs in two Regions behind Network Load Balancers. Players must connect to one fixed pair of IPv4 addresses that covers both Regions. Is a Network Load Balancer enough?"
    a: "No. Each load balancer has its own addresses in its own Region.\nPut AWS Global Accelerator in front. It gives two static IPv4 addresses and routes to endpoints in several Regions."
    trap: true
    facts: [ga-endpoints, nlb-static]
  - id: elastic-load-balancing-142
    q: "During a hybrid migration, one Network Load Balancer must serve EC2 instances and servers in a data center. What does it need?"
    a: "An IP target group with both sets of private addresses, and a VPN or Direct Connect link to the data center."
    facts: [nlb-onprem]
  - id: elastic-load-balancing-143
    q: "After a deployment, clients of a Network Load Balancer still use a deregistered target well past the deregistration delay. How can the load balancer end those connections?"
    a: "Turn on connection termination for the target group.\nThe delay alone changes the target state and does not close healthy connections."
    trap: true
    facts: [nlb-drain, nlb-terminate]
  - id: elastic-load-balancing-144
    q: "A UDP service in one Region needs fixed IP addresses at the lowest cost, and long-distance performance is not a concern. Network Load Balancer alone, or AWS Global Accelerator in front of it?"
    a: "The Network Load Balancer alone.\nGlobal Accelerator would add its hourly fee and a per GB premium to the load balancer charges."
    facts: [nlb-cost, ga-cost, ga-endpoints]
---
A Network Load Balancer (NLB) forwards connections, not requests. That one difference explains how it picks targets, how it drains them and which features it lacks. Mental model: a hash decides once, and the connection stays there.

### How it works

1. A TCP connection arrives. The NLB hashes its protocol, addresses, ports and TCP sequence number to choose a target.
2. All data on that connection goes to the same target until it closes.
3. Register targets by instance ID inside the VPC of the load balancer, and by IP address for peered VPCs and on-premises servers.
4. When a target is deregistered, new connections stop. Existing ones can continue, unless connection termination is turned on.

| Need | Choice |
|---|---|
| Send each HTTP request to the least busy target | Application Load Balancer, least outstanding requests |
| One static address per zone for TCP or UDP in one Region | NLB |
| Two static addresses in front of several Regions | Global Accelerator, with load balancers as endpoints |

Global Accelerator does not replace the load balancer charge. The accelerator has its own hourly fee and a per GB premium, on top of normal data transfer.

### Exam cues

- If the question says a few long connections overload one NLB target, think flow hash, because the NLB does not look at requests or target load.
- If the question says choose targets by outstanding requests, think Application Load Balancer, because an NLB has no such algorithm.
- If the question says instances in a peered VPC, think IP targets, because instance ID registration works only in the VPC of the load balancer.
- If the question says old NLB connections survive a deployment, think connection termination on deregistration, because the delay alone does not close them.
- If the question says cheapest fixed addresses in one Region, compare the NLB alone with Global Accelerator plus a load balancer, because the accelerator adds its fees.

### Remember

- NLB deregistration delay: 300 seconds by default, and always 300 for QUIC.
- IP targets on premises: Direct Connect or Site-to-Site VPN.
- Global Accelerator: $0.025 per hour for each accelerator, plus a data transfer premium.
- NLB: charged per hour and per capacity unit (NLCU).

> **Trap:** More targets do not rebalance connections that already exist. The hash applies to new connections only.
