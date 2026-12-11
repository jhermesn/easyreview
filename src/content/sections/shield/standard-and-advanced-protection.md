---
title: Standard and Advanced protection
level: associate
order: 10
facts:
  - id: ddos
    text: "A DDoS attack floods a target with traffic from multiple compromised systems, potentially denying access to legitimate users."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html
  - id: standard
    text: Shield Standard automatically protects AWS customers from common network and transport layer
      DDoS attacks at no additional charge.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-standard-summary.html
  - id: layers
    text: "AWS Shield distinguishes network volumetric attacks at layer 3, protocol attacks at layer 4, and application attacks at layer 7, where floods of otherwise valid requests deny service to users."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html
  - id: enrollment
    text: Shield Advanced requires a subscription and explicit resource protection, either directly or
      through a Firewall Manager Shield Advanced policy.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-protected-resources.html
  - id: edge-resources
    text: Shield Advanced supports CloudFront distributions, Route 53 hosted zones and Global
      Accelerator standard accelerators.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-protected-resources.html
  - id: regional-resources
    text: Shield Advanced supports Application and Classic Load Balancers, plus Elastic IP addresses and
      the EC2 instances or Network Load Balancers associated with them.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-protected-resources.html
  - id: waf-integration
    text: Shield Advanced uses AWS WAF web ACLs, rules and rule groups for application layer protection.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-capabilities.html
  - id: automatic-mitigation
    text: Shield Advanced automatic application layer mitigation can count or block attack requests and
      manage custom WAF protections.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-capabilities.html
  - id: visibility
    text: Shield Advanced exposes attack metrics and reports through its console, API and CloudWatch.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-capabilities.html
  - id: protection-groups
    text: "Shield Advanced protection groups combine already protected resources for group-level detection and mitigation; membership criteria can automatically include newly protected matching resources, and a resource can belong to multiple groups."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-capabilities.html
  - id: cost-eligibility
    text: Shield Advanced cost protection is a service credit process for eligible attack-related
      charges; resources must have been protected before the attack.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-request-service-credit.html
  - id: cost-web-prerequisite
    text: For applicable CloudFront and ALB resources, cost protection requires a WAF web ACL with a
      rate-based rule in Block mode before the attack.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-request-service-credit.html
  - id: cost-application
    text: Credit requests must be submitted within 15 days after the attack billing month; awarded
      credits apply only to Shield Advanced usage.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-request-service-credit.html
  - id: advanced-billing
    text: "Shield Advanced has a monthly subscription fee billed once per eligible payer-account family when the payer owns the linked accounts and their resources, plus applicable usage charges."
    source: https://aws.amazon.com/shield/pricing/#Pricing_details
  - id: ddos-detected-metric
    text: Shield Advanced reports a DDoSDetected CloudWatch metric for each protected resource. AWS suggests an alarm when it is nonzero, which calls for a closer look but does not prove an attack.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/shield-metrics.html#shield-metrics
  - id: api-cloudfront-headers
    text: "AWS recommends placing a Regional API Gateway endpoint behind a customer-managed CloudFront distribution and forwarding all headers when API responses are dynamic and should not be cached."
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-best-practices-ddos-resiliency/protecting-api-endpoints-bp4.html
  - id: alb-untracked-sg
    text: "Configuring matching inbound and outbound ALB security group rules makes eligible flows untracked so a DDoS flood does not exhaust connection tracking capacity."
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-best-practices-ddos-resiliency/elastic-load-balancing-bp6.html
  - id: dns-reflection
    text: "In a DNS reflection attack, a forged UDP source address directs DNS replies to the victim; replies larger than the requests amplify the traffic arriving at the victim."
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-best-practices-ddos-resiliency/udp-reflection-attacks.html
  - id: syn-flood
    text: "A TCP SYN flood consumes connection resources by leaving many connection attempts half open."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/types-of-ddos-attacks.html
  - id: included-waf-fees
    text: "Shield Advanced includes standard AWS WAF web ACL, rule and request fees for protected resources up to 50 billion requests per month with the default 1,500 WCU allowance; extra WAF features and excess usage are charged separately."
    source: https://aws.amazon.com/shield/pricing/#Pricing_details
  - id: attack-volume-metrics
    text: "Shield Advanced CloudWatch metrics DDoSAttackBitsPerSecond and DDoSAttackPacketsPerSecond apply to layer 3 and 4 events; DDoSAttackRequestsPerSecond is reported for the most significant layer 7 events."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/shield-metrics.html#ddos-metrics-detection
  - id: syn-final-ack
    text: "After replying to a TCP SYN with SYN-ACK, the server waits for the client's final ACK. A SYN flood leaves these handshakes unfinished and consumes connection resources."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/types-of-ddos-attacks.html
cards:
  - id: shield-001
    q: How do AWS Shield Standard and Shield Advanced differ?
    a: Standard provides automatic protection from common network and transport DDoS attacks at no extra
      charge. Advanced requires a subscription and explicit protection of supported resources.
    facts:
      - standard
      - enrollment
  - id: shield-002
    q: Which resources can AWS Shield Advanced protect?
    a: CloudFront distributions, Route 53 hosted zones, standard Global Accelerator accelerators,
      Application and Classic Load Balancers, and Elastic IPs. Protect EC2 instances and Network
      Load Balancers through their Elastic IPs.
    facts:
      - edge-resources
      - regional-resources
  - id: shield-004
    q: A company subscribes to AWS Shield Advanced but never selects its ALB. Does the subscription
      protect that ALB automatically?
    a: No. Explicitly protect the ALB, or use a Firewall Manager Shield Advanced policy.
    trap: true
    facts:
      - enrollment
  - id: shield-005
    q: A protected web application needs AWS Shield Advanced to create WAF protections during a request
      flood. Which feature fits?
    a: Automatic application layer DDoS mitigation. Configure it to count or block attack requests
      through WAF.
    facts:
      - waf-integration
      - automatic-mitigation
  - id: shield-006
    q: "What actions can AWS Shield Advanced automatic application layer mitigation take on attack requests?"
    a: "It can count or block attack requests and manage custom AWS WAF protections."
    facts: [automatic-mitigation]
  - id: shield-008
    q: What do AWS Shield Advanced protection groups do?
    a: Group already protected resources for detection and mitigation. Membership criteria can automatically
      include newly protected matching resources; the group does not enroll unprotected resources.
      A resource can belong to multiple groups.
    facts:
      - protection-groups
  - id: shield-014
    q: "Where can a team examine AWS Shield Advanced attack metrics and reports?"
    a: "Use the Shield Advanced console, API or Amazon CloudWatch."
    facts: [visibility]
  - id: shield-017
    q: "An organization subscribes ten of its AWS accounts to AWS Shield Advanced. Does it pay ten subscription fees?"
    a: "No. One subscription fee covers the subscribed accounts in its consolidated billing family, billed to the payer account. Each account still subscribes."
    trap: true
    facts: [advanced-billing, enrollment]
  - id: shield-018
    q: "Which Amazon CloudWatch metric does AWS Shield Advanced publish to signal a detected DDoS event on a protected resource?"
    a: "`DDoSDetected`.\nCreate a CloudWatch alarm for each protected resource that fires when the metric is nonzero, then check the resource."
    facts: [ddos-detected-metric]
  - id: shield-019
    q: "How should a team protect a dynamic Regional API Gateway endpoint with CloudFront for DDoS resilience without caching API responses?"
    a: "Place the Regional API endpoint behind a customer-managed CloudFront distribution and forward all headers so CloudFront bypasses caching."
    facts: [api-cloudfront-headers]
  - id: shield-020
    q: "How can Application Load Balancer security group rules prevent connection-tracking exhaustion during a DDoS flood?"
    a: "Configure matching inbound and outbound rules so eligible flows are untracked and do not consume connection-tracking table capacity."
    facts: [alb-untracked-sg]
  - id: shield-021
    q: "An application protected by AWS Shield receives large DNS responses even though it sent no DNS requests. Which DDoS mechanism explains this?"
    a: "DNS reflection with amplification. The attacker puts the victim address in UDP requests so DNS servers send larger replies to the victim."
    facts: [dns-reflection]
  - id: shield-022
    q: "An AWS Shield-protected web application is overwhelmed by requests that are individually valid for the application. Which attack layer needs protection?"
    a: "Application layer, layer 7. A flood of valid web queries can deny service; use application-layer controls such as the Shield Advanced WAF integration."
    facts: [layers, waf-integration]
  - id: shield-023
    q: "An AWS Shield-protected service loses connection capacity while many TCP connection attempts remain half open. Which DDoS attack is this?"
    a: "A TCP SYN flood. Incomplete handshakes occupy connection resources."
    facts: [syn-flood]
  - id: shield-024
    q: "Why can blocking a single source fail to stop a DDoS flood against an AWS Shield-protected application?"
    a: "The traffic comes from multiple compromised systems. Blocking one sender can leave other sources sending the flood."
    facts: [ddos]
  - id: shield-025
    q: "A company using AWS Shield Advanced assumes all AWS WAF features are free on its protected resources. Is that correct?"
    a: "No. Standard web ACL, rule and request fees are included within the covered usage allowance. Features such as Bot Control and usage beyond the allowance incur extra charges."
    facts: [included-waf-fees]
  - id: shield-026
    q: "An AWS Shield Advanced team needs CloudWatch visibility into infrastructure attack volume and major web request floods. Which metrics apply?"
    a: "Use `DDoSAttackBitsPerSecond` and `DDoSAttackPacketsPerSecond` for layer 3 and 4 events. `DDoSAttackRequestsPerSecond` covers the most significant layer 7 events."
    facts: [attack-volume-metrics]
  - id: shield-027
    q: "During a TCP SYN flood, a server has sent SYN-ACK. Which missing handshake message leaves the connection half open?"
    a: "The client's final ACK. Incomplete handshakes consume connection resources."
    facts: [syn-final-ack]
diagrams: []
revised:
  - date: 2026-12-10
    note: "Added DDoS mechanisms and attack-volume metrics, automatic protection-group membership, and WAF billing boundaries."
    cards: ["shield-008"]
  - date: 2026-11-23
    note: The card now tests the actions available to automatic application layer mitigation.
    cards: [shield-006]
  - date: 2026-11-23
    note: The card now tests where Shield Advanced attack metrics and reports appear.
    cards: [shield-014]
---
AWS Shield helps keep applications available during a distributed denial of service (DDoS) attack, where many systems flood a target with traffic. Standard protection is automatic. Advanced adds explicitly configured protection for supported resources.

### How it works

1. Shield Standard protects against common network and transport attacks. These target network capacity or connections at layers 3 and 4. Web request floods target the application at layer 7.
2. Subscribe to Advanced and select resources to protect, or apply a Firewall Manager policy. A subscription alone does not enroll resources.
3. For application protection, use a WAF web access control list (web ACL), which is a collection of request filtering rules. Automatic application layer mitigation can count or block attack requests.
4. Use Advanced reports and CloudWatch metrics such as `DDoSDetected` to examine events and trigger alarms. Protection groups let Shield consider several protected resources together. For DDoS-resilient architectures, place Regional API endpoints behind a customer-managed CloudFront distribution forwarding all headers for dynamic content, and use matching ALB security group rules so eligible flows remain untracked.

| Resource | Advanced protection target |
|---|---|
| CloudFront, Route 53, Global Accelerator | Distribution, hosted zone, standard accelerator |
| Application or Classic Load Balancer | Load balancer |
| EC2 instance or Network Load Balancer | Associated Elastic IP, a public IP address allocated to your account |

DNS reflection uses forged UDP source addresses to send amplified replies to a victim. SYN floods hold connection attempts half open. Application floods send valid-looking requests at a rate that denies service. Multiple compromised senders mean blocking one address can leave the flood running.

Protection-group criteria can include newly protected matching resources automatically; resource protection must already be configured. In CloudWatch, `DDoSAttackBitsPerSecond` and `DDoSAttackPacketsPerSecond` describe layer 3 and 4 events. `DDoSAttackRequestsPerSecond` is reported for the most significant layer 7 events.

Shield Advanced includes standard WAF charges on protected resources within the covered allowance of 50 billion requests per month and default 1,500 WCU limits. Additional features and excess usage are billed separately.

### Exam cues

- If the question says automatic WAF changes during a web request flood, think Advanced automatic application layer mitigation, because it manages attack-specific WAF protections.
- If the question says DDoS-related scaling charges, think Advanced cost protection eligibility, because credits depend on protection and required controls being in place before the attack.
- If the question says alarm when Shield Advanced detects an attack, think the `DDoSDetected` CloudWatch metric, because it turns nonzero when Shield detects a possible DDoS event.
- If the question says protect a dynamic Regional API behind CloudFront, think forwarding all headers on a customer-managed CloudFront distribution, because it skips caching while keeping edge DDoS protection.
- If the question says an ALB exhausts connection tracking under a DDoS flood, think untracked security group rules, because matching inbound and outbound rules avoid tracking eligible flows.

### Remember

- Layers 3 and 4 cover network and transport attacks; layer 7 covers application requests.
- Advanced protects selected resources, including EC2 and NLB resources through Elastic IPs.
- For applicable ALB and CloudFront cost protection, configure a WAF rate-based rule in Block mode before an attack.
- Submit eligible credit requests within 15 days after the attack billing month. Credits apply only to Shield Advanced usage.
- Shield Advanced: each account subscribes; one fee covers a consolidated billing family, billed to the payer account.
- `DDoSDetected`: alarm per protected resource when nonzero; nonzero means look closer, not a confirmed attack.

> **Trap:** Subscribing during an attack does not make previously unprotected resources eligible for cost protection.
