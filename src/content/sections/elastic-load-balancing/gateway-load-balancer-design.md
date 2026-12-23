---
title: Gateway Load Balancer flow, stickiness and failover
level: professional
order: 140
facts:
  - id: transparent
    text: A Gateway Load Balancer is a transparent network gateway at layer 3 that listens for all IP packets on all ports. Traffic goes from the consumer VPC through a Gateway Load Balancer endpoint to the appliance VPC and returns to the consumer VPC.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html#gateway-load-balancer-overview
  - id: geneve
    text: Gateway Load Balancer target groups use the GENEVE protocol on port 6081, and appliances must decapsulate the GENEVE options to process the original packets.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html
  - id: health
    text: Gateway Load Balancer health checks can use TCP (the default), HTTP or HTTPS.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/health-checks.html
  - id: stickiness
    text: Flow stickiness uses the 5-tuple by default and can use a 3-tuple or 2-tuple. The 3-tuple and 2-tuple options are not supported when Transit Gateway appliance mode is on.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/edit-target-group-attributes.html
  - id: failover
    text: By default existing flows stay on a failed or deregistered target and new flows go to healthy ones. The target failover value rebalance rehashes existing flows to healthy targets.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/edit-target-group-attributes.html
  - id: tcp-reset
    text: The load balancer can send a TCP reset when a target fails or is deregistered so clients reconnect. This needs 5-tuple stickiness and target failover not set to rebalance.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/edit-target-group-attributes.html
  - id: cross-zone
    text: Unless you turn it on, a Gateway Load Balancer does not balance across zones, and health check decisions are independent in each zone. When all targets are unhealthy, the load balancer still forwards to a random one and the traffic is dropped.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/health-checks.html
  - id: cross-zone-cost
    text: Enabling cross-zone load balancing on a Gateway Load Balancer adds charges for data transfer between Availability Zones.
    source: https://aws.amazon.com/elasticloadbalancing/faqs/
  - id: idle
    text: The TCP idle timeout defaults to 350 seconds and can be set from 60 to 6000 seconds with 5-tuple stickiness. The UDP idle timeout is fixed at 120 seconds.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html
  - id: ingress
    text: An edge-associated route table on the internet gateway can send traffic for an application subnet to the Gateway Load Balancer endpoint, and the application subnet routes outbound traffic to the same endpoint.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/gwlb-route.html
  - id: vendor
    text: With a Gateway Load Balancer, you choose and qualify the appliance vendor software yourself.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html
  - id: nfw
    text: AWS Network Firewall is a managed, stateful network firewall and intrusion detection and prevention service for VPCs.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/what-is-aws-network-firewall.html
  - id: asg
    text: "An EC2 Auto Scaling group can attach a Gateway Load Balancer target group, so appliance instances are registered with it automatically."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/attach-load-balancer-asg.html
  - id: endpoint-zone
    text: "A Gateway Load Balancer endpoint lives in one subnet of one Availability Zone, and that subnet cannot be changed. AWS recommends an endpoint in each zone that sends traffic, to keep the traffic in its zone."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-load-balancer-endpoints.html
  - id: endpoint-route
    text: "To send traffic for inspection, a VPC route table uses the ID of a Gateway Load Balancer endpoint in that VPC as the target. Such a route cannot have a prefix list as its destination."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/route-table-options.html
cards:
  - id: elastic-load-balancing-131
    q: A third-party firewall fleet behind a Gateway Load Balancer receives packets but cannot read the original traffic. What must the appliance support?
    a: "GENEVE on port 6081, including decapsulating its options.\nThe load balancer wraps the original packet before it reaches the appliance."
    facts: [geneve]
  - id: elastic-load-balancing-132
    q: Which flow stickiness must a Gateway Load Balancer use when AWS Transit Gateway appliance mode is on?
    a: "5-tuple, the default.\n2-tuple and 3-tuple are not supported with appliance mode."
    trap: true
    facts: [stickiness]
  - id: elastic-load-balancing-133
    q: After an appliance behind a Gateway Load Balancer fails, new connections work but existing ones hang. Which target group setting changes this?
    a: "Set target failover to rebalance.\nBy default existing flows stay on the failed target."
    trap: true
    facts: [failover]
  - id: elastic-load-balancing-134
    q: Clients behind a Gateway Load Balancer should reconnect quickly when an appliance fails, without moving existing flows to another appliance. What do you enable?
    a: "TCP reset on target failure.\nClients then open new connections. It needs 5-tuple stickiness and no rebalance."
    facts: [tcp-reset, failover]
  - id: elastic-load-balancing-135
    q: All appliances in one Availability Zone behind a Gateway Load Balancer are unhealthy and that zone's traffic is dropped, although other zones are fine. What setting was likely left at its default?
    a: "Cross-zone load balancing, which is off by default.\nTurning it on lets that zone use appliances elsewhere, with inter-AZ transfer charges."
    facts: [cross-zone, cross-zone-cost]
  - id: elastic-load-balancing-136
    q: Long-lived TCP sessions through a Gateway Load Balancer break after several quiet minutes. What can you change?
    a: "Raise the TCP idle timeout (60 to 6000 seconds, default 350) or send TCP keepalives.\nThe change needs 5-tuple stickiness."
    facts: [idle]
  - id: elastic-load-balancing-137
    q: Inbound internet traffic must pass appliances behind a Gateway Load Balancer before it reaches the application subnet. What routes it to the endpoint?
    a: "A route table edge-associated with the internet gateway.\nThe application subnet must also send outbound traffic to the endpoint."
    facts: [ingress]
  - id: elastic-load-balancing-138
    q: A company must keep its licensed third-party firewall. Should it insert it with a Gateway Load Balancer or use AWS Network Firewall?
    a: "Gateway Load Balancer.\nIt runs your vendor's appliances. Network Firewall is an AWS-managed firewall service."
    facts: [transparent, vendor, nfw]
  - id: elastic-load-balancing-148
    q: "A fleet of firewall appliances behind a Gateway Load Balancer must grow and shrink with traffic. How do new appliances join without a script?"
    a: "Run them in an Auto Scaling group attached to the Gateway Load Balancer target group.\nInstances are registered with the target group automatically."
    facts: [asg]
  - id: elastic-load-balancing-149
    q: "A VPC has application subnets in three Availability Zones and one Gateway Load Balancer endpoint. Why add two more endpoints?"
    a: "Each endpoint is in one zone. With one per zone, traffic stays in its own zone.\nThe route table of each zone then targets its own endpoint."
    facts: [endpoint-zone, endpoint-route]
---
A Gateway Load Balancer puts a fleet of network appliances in the path of traffic without the applications noticing. Mental model: a bump in the wire that picks one healthy appliance per flow. These points decide whether it survives failures.

### How it works

1. A route table sends traffic to a Gateway Load Balancer endpoint in the consumer VPC.
2. The endpoint reaches the load balancer in the appliance VPC.
3. The load balancer wraps each packet in GENEVE and sends it to one appliance.
4. The appliance returns it, and the packet goes back to the consumer VPC.

| Setting | Default | Change it when |
|---|---|---|
| Flow stickiness | 5-tuple | Related flows must share an appliance |
| Target failover | No rebalance | Existing flows must move off a failed target |
| Cross-zone | Off | A zone must use appliances in other zones |
| TCP idle timeout | 350 seconds | Sessions stay quiet for long |

### Exam cues

- If the question says keep the third-party appliance and its licenses, think Gateway Load Balancer, because you choose the appliance software behind it.
- If the question says AWS-managed rules are enough, think AWS Network Firewall, because AWS manages the firewall.
- If the question says existing sessions stay on a dead appliance, think target failover rebalance, because by default existing flows stay on the failed target.
- If the question says inspect traffic in several Availability Zones, think one Gateway Load Balancer endpoint per zone with its own route table, because an endpoint is in a single zone.
- If the question says scale the appliances, think an Auto Scaling group attached to the target group, because it registers instances automatically.
- If the question says inbound traffic skips inspection, think the internet gateway edge route table, because it sends that traffic to the endpoint.

### Remember

- GENEVE, port 6081. Health checks: TCP, HTTP or HTTPS.
- Stickiness: 5-tuple default. Appliance mode requires it.
- Failover: no rebalance by default.
- Cross-zone off by default. Turning it on adds inter-AZ transfer.
- TCP idle 60 to 6000 seconds, default 350. UDP 120 seconds.

> **Trap:** A failed appliance does not release its existing flows unless target failover is set to rebalance or clients are reset.
