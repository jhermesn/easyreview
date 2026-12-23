---
title: Publishing an endpoint service
level: professional
order: 40
facts:
  - id: pub-source
    text: "Traffic that arrives through an interface endpoint has the private IP addresses of the Network Load Balancer nodes as its source, so the application does not see the consumer addresses."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html
  - id: pub-proxy-protocol
    text: "With proxy protocol on the load balancer, the application can read the consumer address and the interface endpoint ID from the header."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html
  - id: pub-nlb-sg
    text: "You choose whether the inbound rules of a Network Load Balancer security group apply to PrivateLink traffic. When they apply, they match the private address of the client and not the one of the endpoint interface."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-security-groups.html
  - id: pub-overlap
    text: "PrivateLink clients can have overlapping IP addresses. In that case you can turn off the inbound rules of the load balancer security group for PrivateLink traffic."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-security-groups.html
  - id: pub-zones
    text: "An endpoint service is available in the Availability Zones enabled for its load balancer, and a consumer sees only the zones that it has in common with the provider. AZ IDs, not zone names, identify the same zone in two accounts."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html
  - id: pub-cross-zone
    text: "With targets in only some of the zones, cross-zone load balancing lets the service answer in every enabled zone, but data transfer charges apply and the service still fails if the zone with the targets fails."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html
  - id: pub-principals
    text: "Endpoint service permissions name AWS principals by ARN: a whole account, one IAM role, one IAM user, or every principal with an asterisk."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html
  - id: pub-everyone
    text: "Permission for everyone together with automatic acceptance of all requests makes the load balancer public, even if it has no public IP address."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html
  - id: pub-private-dns
    text: "A provider can give an endpoint service one private DNS name, for example the name of its public endpoint, so consumers use the same hostname in the application. The provider must first prove domain ownership with a TXT record in public DNS."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/manage-dns-names.html
  - id: pub-dns-limits
    text: "A service behind a Gateway Load Balancer cannot offer a private DNS name to its endpoints."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/manage-dns-names.html
cards:
  - id: privatelink-033
    q: "Targets behind an AWS PrivateLink endpoint service allow the consumer CIDR range in their security group, but connections fail. What should the rule allow?"
    a: "The private addresses of the Network Load Balancer nodes. PrivateLink traffic reaches the targets with those source addresses, not the ones of the consumer.\nCheck the network ACLs of the target subnets for the same reason."
    trap: true
    facts: [pub-source]
  - id: privatelink-034
    q: "A provider wants its Network Load Balancer security group to filter the consumers of an AWS PrivateLink endpoint service by address. Is this possible?"
    a: "Yes. Turn on inbound rules for PrivateLink traffic, and the rules match the private IP address of the client.\nWhen consumers have overlapping ranges, turn the rules off for this traffic and control access with service permissions."
    facts: [pub-nlb-sg, pub-overlap, pub-principals]
  - id: privatelink-035
    q: "A consumer account cannot create an interface endpoint for a partner's AWS PrivateLink service in its zone us-east-1a, although the provider also uses us-east-1a. Why?"
    a: "Zone names can point to different physical zones in each account. Compare AZ IDs.\nThe consumer can use only the zones that both sides have in common."
    trap: true
    facts: [pub-zones]
  - id: privatelink-036
    q: "An AWS PrivateLink provider has targets in one Availability Zone but offers its endpoint service in two. Does cross-zone load balancing make the service highly available?"
    a: "No. It lets both zones answer, but consumers lose the service in both zones if the zone with the targets fails.\nRun targets in at least two zones. Cross-zone traffic also adds data transfer charges."
    trap: true
    facts: [pub-cross-zone]
  - id: privatelink-037
    q: "Clients call a provider's API at its public hostname. How can they move to an AWS PrivateLink endpoint without changing the application?"
    a: "The provider sets that hostname as the private DNS name of the endpoint service, after it proves domain ownership with a TXT record.\nInside the consumer VPC, the name then resolves to the endpoint."
    facts: [pub-private-dns]
  - id: privatelink-038
    q: "A PrivateLink endpoint service allows all principals and accepts every connection request automatically. The load balancer is internal. What is the risk?"
    a: "Any AWS account can connect, so the load balancer is in effect public.\nName the accounts, roles or users that may connect, or accept requests by hand."
    trap: true
    facts: [pub-everyone, pub-principals]
  - id: privatelink-039
    q: "An application behind an AWS PrivateLink endpoint service must record which consumer sent each connection. How can it find out?"
    a: "Turn on proxy protocol on the Network Load Balancer. Its header carries the consumer address and the endpoint ID.\nThe source address alone shows only a load balancer node."
    facts: [pub-proxy-protocol, pub-source]
---
An endpoint service lets a provider publish an application that runs behind a load balancer to consumers in other VPCs and accounts. The provider decides who can connect, in which zones, under which name, and what the application sees.

### How it works

1. Put the application behind a Network Load Balancer with targets in at least two Availability Zones.
2. Create the endpoint service and name the principals that may connect. Choose automatic or manual acceptance.
3. Decide whether the inbound rules of the load balancer security group apply to PrivateLink traffic.
4. Allow the load balancer addresses in the security groups and network ACLs of the targets.
5. Verify a domain and set a private DNS name if consumers must keep a hostname.

| Control | What it checks |
|---|---|
| Service permissions | The AWS account, role or user that creates the endpoint |
| Acceptance | Each connection request |
| Load balancer security group | The private address of the client, if the rules apply to PrivateLink |
| Target security group | The load balancer nodes |

### Exam cues

- If the question says targets reject traffic from a PrivateLink consumer, think the load balancer addresses, because they are the source that the targets see.
- If the question says consumers with overlapping ranges, think PrivateLink without inbound rules on the load balancer security group, because the addresses do not identify a consumer.
- If the question says the same zone name fails between accounts, think AZ IDs, because names map to different zones.
- If the question says keep the public hostname, think a private DNS name with domain verification.

### Remember

- One private DNS name per endpoint service, verified with a TXT record.
- Cross-zone load balancing is not a replacement for targets in two zones.
- Everyone plus automatic acceptance means public.

> **Trap:** The security group of the interface endpoint belongs to the consumer. The provider controls access with service permissions, acceptance and its own load balancer.
