---
title: "Routing and DNS edge cases"
level: associate
order: 130
facts:
  - id: accelerator-alias
    text: A Route 53 alias can route an application hostname to a Global Accelerator.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-global-accelerator.html#routing-to-global-accelerator
  - id: accelerator-network
    text: A standard Global Accelerator routes through fixed entry-point IP addresses to healthy regional endpoints using location, health and routing settings.
    source: https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html
  - id: dnssec
    text: "Route 53 DNSSEC signing signs every response for a hosted zone with public key cryptography, so DNS resolvers can verify that answers came from Route 53 and weren't tampered with."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec.html#dns-configuring-dnssec
  - id: ptr
    text: "A Route 53 PTR record maps an IP address to a domain name for reverse DNS."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html#PTRFormat
  - id: geo-default
    text: A default geolocation record covers unmapped addresses and locations without a matching record; without it, those queries get no answer.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html#routing-policy-geo
  - id: zero-weight-fallback
    text: "With health checks on weighted records, Route 53 first considers only nonzero-weight records and uses zero-weight records only when all nonzero-weight records are unhealthy."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html
  - id: all-unhealthy
    text: "When no record in a group is healthy, Route 53 treats all of them as healthy and still answers according to the routing policy."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-how-route-53-chooses-records.html
  - id: weighted-healthy
    text: "For active-active weighted routing with health checks, Route 53 can exclude unhealthy records while healthy records remain."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-types.html
cards:
  - id: route53-040
    q: A team needs a custom hostname and fixed network entry IPs for healthy application endpoints across Regions. What AWS combination fits?
    a: A Route 53 alias to a standard Global Accelerator. The accelerator routes traffic through its fixed IP entry points to healthy regional endpoints.
    facts:
      - accelerator-alias
      - accelerator-network
  - id: route53-066
    q: "A bank must protect its public domain against DNS spoofing so resolvers can verify Route 53 answers. Which Route 53 feature fits?"
    a: "**DNSSEC signing** on the public hosted zone."
    facts: [dnssec]
  - id: route53-098
    q: "Which Amazon Route 53 record maps an IP address back to a domain name?"
    a: "A PTR record provides the reverse DNS mapping."
    facts: [ptr]
  - id: route53-017
    q: Why should Route 53 geolocation routing include a default record?
    a: It covers unmapped IP addresses and locations without a specific record. Without a default, those queries receive no answer.
    facts:
      - geo-default
  - id: route53-078
    q: "Amazon Route 53 weighted records have health checks, and a zero-weight record points to a maintenance page. When does Route 53 return the zero-weight record?"
    a: "Only when all nonzero-weight records are unhealthy."
    facts: [zero-weight-fallback]
  - id: route53-079
    q: "Every record in an Amazon Route 53 weighted group fails its health check. Does Route 53 stop answering DNS queries for the name?"
    a: "No. It treats all the records as healthy and answers by the routing policy."
    trap: true
    facts: [all-unhealthy]
  - id: route53-100
    q: "How does Amazon Route 53 handle an unhealthy record in a health-checked active-active weighted group?"
    a: "It can exclude the unhealthy record and answer using healthy records."
    facts: [weighted-healthy]
---
Route 53 can direct DNS answers by location, apply health behavior to weighted records, sign public-zone responses, map IP addresses back to names, and point aliases to Global Accelerator.

### How it works

1. Use geolocation routing to select by user location. A default record covers locations and addresses without a match.
2. With health checks on weighted records, Route 53 considers nonzero-weight records first and uses zero-weight records only when all nonzero-weight records are unhealthy. When no record passes its health check, Route 53 answers as though all were healthy, still following the policy.
3. For active-active weighted routing with health checks, Route 53 can exclude unhealthy records while healthy records remain.
4. A Route 53 alias can point an application hostname to a standard Global Accelerator. The accelerator routes through fixed entry-point IP addresses to healthy regional endpoints using location, health and routing settings.
5. DNSSEC signing uses public key cryptography to sign every response for a public hosted zone, so resolvers can verify the answers came from Route 53 and were not changed.
6. A PTR record maps an IP address to a domain name for reverse DNS.

### Exam cues

- If the question says some locations have no matching geolocation record, think a default record, because without one those queries get no answer.
- If the question says a zero-weight record should be used only after weighted destinations fail health checks, think zero-weight fallback, because Route 53 considers it only when all nonzero-weight records are unhealthy.
- If the question says every record in a weighted group is unhealthy, think Route 53 still answers according to the policy, because it treats all records as healthy in that case.
- If the question says a custom hostname needs fixed network entry IPs and healthy regional endpoints, think a Route 53 alias to standard Global Accelerator.
- If the question says resolvers must verify public DNS answers against spoofing or tampering, think DNSSEC signing.
- If the question says map an IP address back to a domain name, think PTR.

### Remember

- A geolocation default covers unmatched locations and IP addresses.
- Zero-weight records are considered only when all nonzero-weight records are unhealthy.
- If no record in a group is healthy, Route 53 treats all as healthy and still answers.
- Standard Global Accelerator uses fixed entry-point IP addresses.

> **Trap:** A zero-weight record is not used just because it exists; Route 53 considers it only when all nonzero-weight records are unhealthy.
