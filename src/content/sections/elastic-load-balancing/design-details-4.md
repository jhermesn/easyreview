---
title: Load Balancer Integration Patterns
level: associate
order: 130
facts:
  - id: nlb-alb-target
    text: An NLB can forward to one ALB per target group for static IP or PrivateLink with HTTP routing; both load balancers must share an account and VPC, and the TCP target group port must match an ALB listener.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/application-load-balancer-target.html
  - id: gwlb-endpoint
    text: A Gateway Load Balancer endpoint connects consumer and appliance VPCs; consumer route tables direct traffic to the endpoint, which must be in a different subnet from application servers.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html#gateway-load-balancer-overview
  - id: nlb-primary-ip
    text: "When NLB targets are registered by instance ID, traffic goes to the primary private IP address of the instance primary network interface."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html#request-routing-ip-addresses
  - id: ip-targets-onprem
    text: "A target group of type ip can register on-premises servers reached through Direct Connect or Site-to-Site VPN, so one ALB can front AWS and on-premises targets."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-type
  - id: clb-no-sni
    text: "Classic Load Balancers do not support Server Name Indication (SNI); to serve several HTTPS sites, use one certificate with a Subject Alternative Name for each site."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-https-load-balancers.html
cards:
  - id: elastic-load-balancing-046
    q: A service needs AWS PrivateLink and static IP addresses plus HTTP path routing. How can NLB and ALB be combined?
    a: Register the ALB in an NLB target group of type `alb`. Both must share an account and VPC; use TCP and match the ALB listener port.
    facts: [nlb-alb-target]
  - id: elastic-load-balancing-052
    q: How can a Gateway Load Balancer inspect traffic from an application VPC using appliances in another VPC?
    a: Create a Gateway Load Balancer endpoint in a separate subnet from the application servers and route the application traffic to that endpoint.
    facts: [gwlb-endpoint]
  - id: elastic-load-balancing-065
    q: "An NLB target group registers EC2 instances by instance ID. Which IP address receives the traffic?"
    a: "The primary private IP address of each instance primary network interface, not a public or Elastic IP."
    facts: [nlb-primary-ip]
  - id: elastic-load-balancing-069
    q: "A hybrid app must send part of its traffic through an ALB to servers in a data center connected by Direct Connect. Which target type allows it?"
    a: "The ip target type, which accepts private IP addresses of on-premises servers reachable over Direct Connect or Site-to-Site VPN."
    facts: [ip-targets-onprem]
  - id: elastic-load-balancing-071
    q: "A Classic Load Balancer must serve HTTPS for app.example.com and shop.example.org. Can it pick a certificate per hostname with SNI?"
    a: "No. **Classic Load Balancers do not support SNI.** Use one certificate with a Subject Alternative Name per site, or move to an ALB or NLB, which support SNI."
    trap: true
    facts: [clb-no-sni]
---
Load balancer designs can combine load balancers, target registration methods, and network paths to meet different routing and connectivity needs.

### How it works

1. To combine static IP addresses or AWS PrivateLink with HTTP routing, place an Application Load Balancer (ALB) in a Network Load Balancer (NLB) target group of type `alb`. The load balancers must share an account and VPC, and the target group's TCP port must match an ALB listener.
2. To connect consumer and appliance VPCs for traffic inspection, use a Gateway Load Balancer endpoint. Route tables in the consumer VPC direct traffic to the endpoint, which must be in a different subnet from application servers.
3. When an NLB target is registered by instance ID, the NLB sends traffic to the instance's primary private IP address on its primary network interface.
4. An ALB target group of type `ip` can include on-premises servers reachable through Direct Connect or Site-to-Site VPN, alongside AWS targets.
5. Classic Load Balancers do not support Server Name Indication (SNI). To serve multiple HTTPS sites, use one certificate with a Subject Alternative Name (SAN) for each site.

### Exam cues

- If a design needs static IP addresses or AWS PrivateLink together with HTTP routing, think NLB forwarding to an ALB, because the NLB target group can use an ALB target.
- If traffic from a consumer VPC must reach appliances in another VPC, think Gateway Load Balancer endpoint and consumer route tables, because the routes direct traffic to that endpoint.
- If an NLB target is registered by instance ID, think the primary private IP on the primary network interface, because that is where the NLB sends traffic.
- If an ALB must reach on-premises servers over Direct Connect or Site-to-Site VPN, think the `ip` target type, because it can register those servers.
- If a Classic Load Balancer must serve multiple HTTPS sites, think one certificate with a SAN for each site, because SNI is unavailable on that load balancer type.

### Remember

- An NLB and ALB target must share an account and VPC; the NLB target group's TCP port must match the ALB listener.
- A Gateway Load Balancer endpoint must be in a different subnet from application servers.
- NLB instance-ID targets receive traffic at the primary private IP on the primary network interface.
- ALB `ip` targets can include on-premises servers reachable over Direct Connect or Site-to-Site VPN.
- Classic Load Balancers do not support SNI.

> **Trap:** Do not expect a Classic Load Balancer to select a certificate by hostname using SNI. Use one certificate with a SAN for each HTTPS site.
