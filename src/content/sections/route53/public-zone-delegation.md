---
title: Public zone delegation
level: associate
order: 5
facts:
  - id: hosting
    text: A domain can keep its existing registrar while using Route 53 for DNS hosting.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-new-domain.html#dns-configuring-new-domain-other
  - id: delegate
    text: For a domain registered elsewhere, create a Route 53 public hosted zone and configure the registrar to use the four name servers assigned to that zone.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-new-domain.html#dns-configuring-create-hz-delegate
  - id: automatic
    text: Registering a domain with Route 53 creates its hosted zone, assigns four name servers and updates the domain to use them.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-new-domain.html#dns-configuring-new-domain-r53
  - id: a
    text: An A record provides an IPv4 address.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html#AFormat
  - id: aaaa
    text: An AAAA record provides an IPv6 address.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html#AAAAFormat
  - id: cname
    text: A CNAME maps a name to another domain name and cannot exist at the hosted-zone apex.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html#CNAMEFormat
  - id: ns
    text: NS records identify the authoritative name servers for a hosted zone.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html#NSFormat
  - id: mx
    text: MX records specify mail servers and their preference values.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html#MXFormat
  - id: txt
    text: TXT records hold text values, including values used to establish domain ownership.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html#TXTFormat
  - id: migrate-in-use
    text: "To move an active domain to Route 53 DNS, recreate the records in a hosted zone, lower the TTLs, wait for the old TTL to expire, then point the domain NS records to the Route 53 name servers."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/migrate-dns-domain-in-use.html#migrate-dns-domain-in-use
  - id: ttl-tradeoff
    text: "A shorter DNS TTL makes resolvers notice changes sooner but raises query volume and cost; a longer TTL serves more answers from cache but delays changes. AWS recommends 60 to 172,800 seconds."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
  - id: subdomain-delegation
    text: "To delegate a subdomain to its own Route 53 hosted zone, add the child zone name servers to an NS record in the parent zone."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/CreatingNewSubdomain.html
  - id: recreated-zone
    text: "Deleting a hosted zone cannot be undone. A new zone for the domain needs new name servers in the domain registration, which can take up to 48 hours to take effect."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DeleteHostedZone.html#delete-public-hosted-zone-stop-routing
  - id: zone-price
    text: "Each hosted zone has a monthly charge, and queries to public zones are charged, except alias A or AAAA queries to supported AWS resources. Queries to private zones have no charge in most cases."
    source: https://aws.amazon.com/route53/pricing/
  - id: registrar-only
    text: "A domain registered with Route 53 can use another DNS service: replace the name servers in the domain registration with those of the other service."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/domain-name-servers-glue-records.html#domain-name-servers-glue-records-considerations
  - id: subdomain-record
    text: "To route traffic for a subdomain, you usually create a record with the name of the subdomain in the hosted zone of the parent domain."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-routing-traffic-for-subdomains.html
cards:
  - id: route53-048
    q: A company keeps its domain at an external registrar but wants Route 53 DNS hosting. Must it transfer registration?
    a: No. Create a public hosted zone and set the registrar to use the four Route 53 name servers for that zone.
    facts:
      - hosting
      - delegate
    trap: true
  - id: route53-049
    q: Records in a new Route 53 public zone do not affect public lookups for an externally registered domain. What should be checked?
    a: The registrar name-server configuration. It must delegate to the four name servers assigned to the intended hosted zone.
    facts:
      - delegate
  - id: route53-050
    q: Which Route 53 DNS record types represent IP addresses, another name, name servers, mail servers and text?
    a: "A: IPv4. AAAA: IPv6. CNAME: another name. NS: authoritative name servers. MX: mail servers. TXT: text values."
    facts:
      - a
      - aaaa
      - cname
      - ns
      - mx
      - txt
  - id: route53-072
    q: "How do you move DNS for a live domain to Route 53 with little disruption?"
    a: "Recreate the records in a hosted zone, lower TTLs, wait for the old TTL to expire, then change the NS records at the registrar to the Route 53 name servers."
    facts: [migrate-in-use, ttl-tradeoff]
  - id: route53-099
    q: "How do you delegate a subdomain to a separate Amazon Route 53 public hosted zone?"
    a: "Add an NS record in the parent zone containing the child hosted zone name servers."
    facts: [subdomain-delegation]
  - id: route53-120
    q: "A script deleted a Route 53 public hosted zone and created it again with the same records, and the domain no longer resolves. What is left to do?"
    a: "**Update the name servers of the domain registration to those of the new zone.**\nFor a subdomain zone, update the NS record in the parent zone. The change can take up to 48 hours."
    trap: true
    facts: [recreated-zone, delegate, subdomain-delegation]
  - id: route53-121
    q: "A company registers its domain with Amazon Route 53 but wants another provider to answer DNS queries. Must it move the registration?"
    a: "**No.** Registration and DNS hosting are separate.\nPut the name servers of the other provider in the domain registration.\nDelete the unused hosted zone after the change, to stop its monthly charge."
    facts: [registrar-only, zone-price]
  - id: route53-124
    q: "A company has a Route 53 hosted zone for `example.com` and wants `api.example.com` to reach a server. Does it need a second hosted zone?"
    a: "No. Create a **record named `api.example.com`** in the hosted zone of `example.com`.\nA separate zone is an option when another team must manage the subdomain."
    trap: true
    facts: [subdomain-record]
diagrams:
  - id: route53-public-delegation
    title: Delegate an externally registered domain to Route 53
    width: 840
    height: 180
    nodes:
      - id: zone
        label: Public zone
        icon: route-53
        sub: four name servers
        x: 20
        y: 50
        w: 220
        h: 86
        tone: network
      - id: registrar
        label: Registrar
        icon: res-client
        sub: set zone name servers
        x: 310
        y: 50
        w: 220
        h: 86
        tone: network
      - id: dns
        label: DNS hosting
        icon: route-53
        sub: answer from zone
        x: 600
        y: 50
        w: 220
        h: 86
        tone: network
    edges:
      - from: zone
        to: registrar
        step: 1
      - from: registrar
        to: dns
        step: 2
    steps:
      - Create the zone and obtain its assigned name servers.
      - Configure the registrar to use those servers so the zone supplies DNS answers.
---
A public hosted zone holds DNS records for a domain. You can host DNS with one provider and register the domain with another. A registrar manages the domain registration; delegation tells DNS which name servers answer for it.

### How it works

1. If another registrar holds the domain, set up a public hosted zone for it in Route 53.
2. At the registrar, configure the four name servers assigned to that hosted zone. These are its authoritative servers, meaning they supply its DNS answers.
3. Add the records needed for the application. Creating a zone without updating delegation does not make the registrar use it.
4. When registering through Route 53, Route 53 creates the zone and updates the domain's name servers for you.

| Record | Value it provides |
|---|---|
| A | IPv4 address |
| AAAA | IPv6 address |
| CNAME | Another domain name; not allowed at the zone apex |
| NS | Authoritative name servers |
| MX | Mail servers and preference values |
| TXT | Text, including domain ownership values |

### Exam cues

- If the question says a separate hosted zone must answer for a subdomain, think an NS record in the parent zone, because it delegates queries to the child name servers.
- If the question says keep the current registrar and use Route 53 DNS, think update name-server delegation, because registration transfer is unnecessary.
- If the question says the new zone has correct records but public DNS uses old answers from another provider, think delegation, because the registrar must point to the intended zone's servers.
- If the question says a zone was recreated and the domain stopped resolving, think name servers, because the delegation still points to the deleted zone.
- If the question says send a subdomain to one resource, think a record in the existing hosted zone, because a subdomain needs no zone of its own.

### Remember

- Route 53 assigns four name servers to the hosted zone.
- A uses IPv4; AAAA uses IPv6.
- Every hosted zone has a monthly charge; alias queries to AWS resources are free.

> **Trap:** Creating a public hosted zone for an externally registered domain does not update that registrar's name-server settings.
