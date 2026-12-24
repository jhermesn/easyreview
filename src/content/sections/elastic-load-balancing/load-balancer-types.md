---
title: Load balancer types
level: associate
order: 10
facts:
  - id: entry
    text: A load balancer receives client requests through listeners and uses listener rules to route
      them to registered targets in target groups.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html
  - id: alb
    text: Application Load Balancers route HTTP and HTTPS requests using request content.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#request-routing
  - id: nlb
    text: Network Load Balancers support TCP, TLS, UDP, TCP_UDP, QUIC, and TCP_QUIC listeners.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html#listener-configuration
  - id: gwlb
    text: Gateway Load Balancers distribute IP traffic to virtual appliances and exchange traffic with
      them using GENEVE on port 6081.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html#gateway-load-balancer-overview
  - id: scheme-public
    text: An internet-facing load balancer accepts internet traffic through its public addresses.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#load-balancer-scheme
  - id: scheme-private
    text: "An internal load balancer resolves to private addresses and serves clients with VPC access. In a multi-tier design, an internet-facing load balancer can serve the web tier while an internal load balancer serves the application tier."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#load-balancer-scheme
  - id: target-private
    text: Both internal and internet-facing load balancers reach targets using private addresses, so
      targets do not need public addresses.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#load-balancer-scheme
  - id: subnet-zones
    text: An Application Load Balancer deployed in Availability Zones requires subnets in at least two
      different Availability Zones.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#subnets-load-balancer
  - id: subnet-headroom
    text: Each Availability Zone subnet for an Application Load Balancer needs a /27 or larger address
      block and at least eight free IP addresses for scaling.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#subnets-load-balancer
  - id: priority
    text: ALB listener rules run from lowest numbered priority to highest, followed by the default rule
      if no other rule matches.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-rules.html
  - id: conditions
    text: "ALB listener conditions explicitly match host-header, path-pattern, http-header, http-request-method, source-ip or query-string; host conditions can route different subdomains to different target groups."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html
  - id: actions
    text: "An ALB rule ends with exactly one routing action: forward, redirect, or fixed-response."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-action-types.html#rule-action-types
  - id: redirect
    text: An ALB redirect action sends a client to a different URL and can change HTTP to HTTPS.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-action-types.html#redirect-actions
  - id: fixed
    text: An ALB fixed-response action returns a configured HTTP response without forwarding the request
      to a target.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-action-types.html#fixed-response-actions
  - id: weights
    text: An ALB forward action can distribute requests among target groups using relative weights from
      0 to 999.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-action-types.html#forward-actions
  - id: nlb-weights
    text: "A Network Load Balancer listener can also forward to several target groups by relative weight, for example to migrate traffic step by step."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html
  - id: weighted-failure
    text: Weighted ALB target groups do not automatically fail over to another group when one group is
      empty or has only unhealthy targets.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-action-types.html#forward-actions
  - id: tls-offload
    text: An NLB TLS listener terminates client TLS and requires a server certificate.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html#listener-configuration
  - id: tls-pass
    text: An NLB TCP listener on port 443 can pass encrypted TLS traffic through to targets for
      decryption.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html#listener-configuration
  - id: dualstack
    text: "ALB supports IPv4, dualstack, and dualstack without public IPv4. Standard dualstack accepts IPv4 and IPv6 clients; dualstack without public IPv4 provides public IPv6 and private IPv4/IPv6 connectivity and requires an internet-facing scheme. Target address types are configured separately."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#ip-address-types
  - id: vpc
    text: A VPC is a logically isolated virtual network for AWS resources.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html
  - id: subnet
    text: A subnet is an address range inside a VPC and resides in a single Availability Zone.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html
  - id: security-path
    text: ALB security group rules must permit listener and health check traffic in both directions.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#load-balancer-security-groups
  - id: fargate
    text: The ECS service guide lists ALB, NLB, and GWLB as supported load balancer types for Fargate
      services.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-load-balancing.html
  - id: security-group
    text: A security group acts as a firewall controlling traffic allowed to and from an ALB.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#load-balancer-security-groups
  - id: quic-date
    text: NLB added QUIC and TCP_QUIC listener support in November 2025.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/doc-history.html
  - id: quic
    text: QUIC is a transport protocol carried over UDP; NLB QUIC listeners pass this traffic to targets.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/introducing-quic-protocol-support-for-network-load-balancer-accelerating-mobile-first-applications/
  - id: lambda-limits
    text: An ALB Lambda target and its target group must share an account and Region; request bodies
      and Lambda response JSON are each limited to 1 MB.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/lambda-functions.html#lambda-functions
  - id: target-tls
    text: ALB does not validate certificates on HTTPS targets, so self-signed or expired certificates
      can be used for target connections.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-routing-configuration
  - id: transforms-date
    text: ALB added host header and URL transforms in October 2025.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/doc-history.html#doc-history
  - id: transforms
    text: ALB rule transforms rewrite the host header or URL before forwarding without changing the
      routing decision; the default rule cannot have a transform.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-transforms.html#rule-transforms
  - id: nlb-security-group-creation
    text: An NLB created without security groups cannot have them added later; NLB health checks are subject to outbound security group rules.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-security-groups.html#security-group-considerations
  - id: nlb-zonal-routing
    text: NLB cross-zone load balancing is off by default; without a healthy target in a zone, its address can be removed from DNS.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html#network-load-balancer-overview
  - id: nlb-fail-open
    text: If all targets fail health checks across enabled zones, an NLB fails open and routes to targets regardless of health.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/target-group-health-checks.html
  - id: lambda-one-function
    text: "An ALB target group of type lambda holds one Lambda function; to replace the function, AWS recommends a new target group and an updated listener rule."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/lambda-functions.html#register-lambda-function
  - id: host-wildcard
    text: "In an ALB host condition, *.example.com matches test.example.com but not example.com; host matching is not case-sensitive, while path patterns are case-sensitive."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html#host-conditions
  - id: grpc
    text: "An ALB target group can use protocol version HTTP/1.1 (default), HTTP/2 or gRPC; gRPC requires targets that support it."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-protocol-version
  - id: alb-subnets
    text: "An Application Load Balancer needs subnets in at least two Availability Zones, each with at least a /27 CIDR and eight free IP addresses so the load balancer can scale."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html
  - id: nlb-one-az
    text: "A Network Load Balancer can use a single Availability Zone; each enabled zone needs a selected subnet and a healthy target to handle requests."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-network-load-balancer.html
  - id: clb-previous-generation
    text: "Classic Load Balancers are the previous generation of Elastic Load Balancing; AWS recommends migrating to a current-generation load balancer."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/introduction.html
  - id: enabled-zone-node
    text: "Enabling an Availability Zone causes Elastic Load Balancing to create a load balancer node in that zone."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#availability-zones
  - id: alb-https-targets
    text: "An Application Load Balancer target group's protocol sets the connection to targets: HTTP leaves it unencrypted, while HTTPS opens a separate TLS connection to each target."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-routing-configuration
  - id: nlb-high-throughput
    text: "A Network Load Balancer operates at transport Layer 4 and can handle millions of requests per second."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html#network-load-balancer-overview
  - id: nlb-low-latency
    text: A Network Load Balancer can serve high request volumes with low latency.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/networking-services.html
  - id: alb-fail-open
    text: An ALB target group with only unhealthy registered targets fails open and routes to those targets.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
  - id: path-routing
    text: "A path-pattern condition routes by URL path, so one ALB can send /orders/* and /products/* to different target groups."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html#path-conditions
  - id: nlb-target-tls
    text: "A Network Load Balancer TLS listener can forward to a TLS target group, creating a separate TLS connection using certificates installed on the targets."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html#target-group-routing-configuration
  - id: nlb-client-ip-defaults
    text: "Network Load Balancer preserves client IP addresses by default for instance target groups, but disables preservation by default for TCP and TLS IP target groups; with preservation disabled, targets see the NLB private address."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/edit-target-group-attributes.html#client-ip-preservation
  - id: target-multiple-groups
    text: An ALB target can be registered with more than one target group.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html
  - id: default-rule-conditions
    text: An ALB listener default rule has an action and cannot have conditions.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-rules.html
  - id: mutual-tls-passthrough
    text: ALB mutual TLS passthrough sends the client certificate chain in an HTTP header for the target to validate.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/mutual-authentication.html#mtls-http-headers-passthrough
  - id: alb-ip-target-public
    text: Application Load Balancer IP target groups cannot register publicly routable IP addresses.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-type
  - id: alb-instance-target-ip
    text: An Application Load Balancer instance target receives traffic at the primary private IP on its primary network interface.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-type
  - id: alb-ip-target-interface
    text: An Application Load Balancer IP target can use a private IP on an instance network interface.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-type
  - id: alb-query-config
    text: An ALB query-string condition uses QueryStringConfig values with a value and an optional key.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html#query-string-conditions
  - id: alb-redirect-config
    text: An ALB redirect action uses RedirectConfig to configure the redirect.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-action-types.html#redirect-actions
  - id: elb-dns-updates
    text: "Resolving an Elastic Load Balancing DNS name returns one or more load balancer node addresses; the client chooses which address to contact. Elastic Load Balancing updates DNS as it scales, with a 60-second TTL."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#request-routing
  - id: client-address-families
    text: "Application, Network and Gateway Load Balancers support IPv4-only and dualstack client addressing. Classic Load Balancers support IPv4 only; dualstack without public IPv4 is available only for an internet-facing Application Load Balancer."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#ip-address-types
  - id: classic-listener-protocols
    text: "Classic Load Balancer listeners support HTTP, HTTPS, TCP and SSL. HTTP/HTTPS listeners parse request headers, while TCP listeners forward traffic without modifying the headers."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html#elb-listener-protocols
cards:
  - id: elastic-load-balancing-105
    q: How does an Application Load Balancer default listener rule handle conditions?
    a: The default rule has an action but cannot have conditions. It runs when other rules do not match.
    facts: [default-rule-conditions, priority]
  - id: elastic-load-balancing-106
    q: "An Application Load Balancer receives HTTPS requests, but connections from the load balancer to its targets are unencrypted. Which setting should the operator change?"
    a: "Set the target group protocol to HTTPS. ALB then opens a separate TLS connection to each target; HTTP target groups leave that connection unencrypted."
    facts: ["alb-https-targets"]
  - id: elastic-load-balancing-009
    q: An ALB must route requests by HTTP method and query string. Which feature handles this?
    a: Listener rule conditions. ALB can match http-request-method and query-string alongside host,
      path, header, and source IP conditions.
    facts:
      - conditions
  - id: elastic-load-balancing-010
    q: Two ALB listener rules match a request. Which rule runs, and when is the default used?
    a: The matching rule with the lowest numbered priority runs. The default runs last if no other rule
      matches.
    facts:
      - priority
  - id: elastic-load-balancing-011
    q: A team wants to move a small share of ALB requests to a new release without DNS changes. What
      should it configure?
    a: A forward action with weighted target groups. Relative weights control the share sent to each
      group.
    facts:
      - weights
  - id: elastic-load-balancing-012
    q: An ALB forwards to weighted target groups, and one group becomes unhealthy. Does ALB send that
      group's share to the healthy group?
    a: No. Weighted forwarding does not automatically fail over between target groups.
    facts:
      - weighted-failure
    trap: true
  - id: elastic-load-balancing-013
    q: An NLB must leave TLS decryption to the application. Which listener should it use?
    a: A TCP listener on port 443. A TLS listener terminates client TLS at the NLB.
    facts:
      - tls-pass
      - tls-offload
    trap: true
  - id: elastic-load-balancing-014
    q: An ALB must redirect HTTP clients to HTTPS and return a maintenance message for another route.
      Which actions fit?
    a: Use redirect for HTTP to HTTPS and fixed-response for the maintenance response.
    facts:
      - redirect
      - fixed
  - id: elastic-load-balancing-015
    q: An ALB in Availability Zones cannot scale because subnet addresses are exhausted. What subnet
      headroom does AWS require?
    a: A /27 or larger address block and at least eight free IP addresses per ALB subnet, across at
      least two different Availability Zones.
    facts:
      - subnet-headroom
      - subnet-zones
  - id: elastic-load-balancing-016
    q: Must EC2 targets behind an internet-facing Application Load Balancer have public IP addresses?
    a: No. Both internet-facing and internal load balancers reach targets through private addresses.
    facts:
      - target-private
    trap: true
  - id: elastic-load-balancing-017
    q: An ALB must accept IPv6 clients while retaining IPv4 targets. Which address settings fit?
    a: Use a dualstack ALB with an IPv4 target group. Client and target address types are configured
      independently.
    facts:
      - dualstack
  - id: elastic-load-balancing-018
    q: An application tier behind an ALB should accept traffic only from clients with VPC access. Which
      load balancer scheme fits?
    a: Internal. Its DNS name resolves to private load balancer addresses.
    facts:
      - scheme-private
  - id: elastic-load-balancing-033
    q: An ALB listener works, but health checks fail after a port change. Which network rules should the
      team inspect?
    a: Security group rules for the listener and health check ports. ALB requires the traffic to be
      allowed in both directions.
    facts:
      - security-path
  - id: elastic-load-balancing-034
    q: Which load balancer types does the ECS service guide list for services on Fargate?
    a: Application, Network, and Gateway Load Balancers. Choose according to the application protocol or
      appliance inspection requirement.
    facts:
      - fargate
      - alb
      - nlb
      - gwlb
  - id: elastic-load-balancing-042
    q: Can an Application Load Balancer forward a 2 MB request body to a Lambda target in another account?
    a: No. The Lambda function and target group must share an account and Region, and the request body limit is 1 MB.
    trap: true
    facts:
      - lambda-limits
  - id: elastic-load-balancing-043
    q: Does an Application Load Balancer validate the certificate of an HTTPS target?
    a: No. ALB accepts target certificates even when self-signed or expired.
    trap: true
    facts:
      - target-tls
  - id: elastic-load-balancing-044
    q: An Application Load Balancer must change a request path for a backend without changing the client URL or routing decision. What feature fits?
    a: Use a URL rewrite transform on a nondefault listener rule. ALB added transforms in October 2025.
    facts:
      - transforms
      - transforms-date
  - id: elastic-load-balancing-047
    q: A team created an NLB without security groups and later needs to filter its traffic with one. Can it add a security group?
    a: No. An NLB created without security groups cannot have them added later.
    trap: true
    facts: [nlb-security-group-creation]
  - id: elastic-load-balancing-049
    q: An NLB has cross-zone routing disabled and a zone loses all healthy targets. What happens to that zone's DNS address?
    a: It can be removed from DNS. Cross-zone load balancing is off by default.
    facts: [nlb-zonal-routing]
  - id: elastic-load-balancing-050
    q: Every registered target in an ALB target group is unhealthy. Does the ALB stop sending requests to them?
    a: No. It fails open and routes to the unhealthy registered targets.
    trap: true
    facts: [alb-fail-open]
  - id: elastic-load-balancing-051
    q: Every NLB target fails health checks across enabled zones. What does the NLB do?
    a: It fails open and routes to targets regardless of health.
    trap: true
    facts: [nlb-fail-open]
  - id: elastic-load-balancing-054
    q: An NLB target becomes unhealthy after its NLB security group outbound rules change. What should the team check?
    a: Allow the health check traffic in the NLB security group's outbound rules.
    facts: [nlb-security-group-creation]
  - id: elastic-load-balancing-056
    q: "An ALB serves five API paths from EC2 instances and must send a small share of each path to its own Lambda function. How many Lambda target groups are needed, and where are the weights set?"
    a: "Five Lambda target groups, one per function. Each path gets its own listener rule whose forward action weights that Lambda group against the instance target group."
    facts:
      - lambda-one-function
      - weights
  - id: elastic-load-balancing-063
    q: "Which hostnames does the ALB host condition *.example.com match: example.com, test.example.com, or example.test.com?"
    a: "Only test.example.com. The wildcard needs a label in front of example.com, so the bare domain does not match. Host matching ignores case."
    trap: true
    facts: [host-wildcard]
  - id: elastic-load-balancing-067
    q: "Microservices talk to each other with gRPC behind a load balancer. Which load balancer and setting fit?"
    a: "An Application Load Balancer with a target group whose protocol version is gRPC."
    facts: [grpc]
  - id: elastic-load-balancing-072
    q: "What subnet requirements does an Application Load Balancer have?"
    a: "Subnets in **at least two AZs**, each with at least a **/27** CIDR and **eight free IP addresses** for scaling. An NLB can use a single AZ."
    facts: [alb-subnets, nlb-one-az]
  - id: elastic-load-balancing-074
    q: "How does Elastic Load Balancing provide an entry point in each enabled Availability Zone?"
    a: "Each enabled Availability Zone gets a load balancer node."
    facts: [enabled-zone-node]
  - id: elastic-load-balancing-076
    q: "An Elastic Load Balancing design has public web servers and application servers that should accept only private traffic from the web tier. Which load balancer schemes fit?"
    a: "Use an internet-facing load balancer for the web tier and an internal load balancer for the application tier."
    facts: [scheme-private]
  - id: elastic-load-balancing-079
    q: "Compliance requires encryption between an Application Load Balancer and its EC2 targets, not only from clients. How?"
    a: "Use an HTTPS target group, so the ALB opens TLS connections to the targets."
    facts: [alb-https-targets]
  - id: elastic-load-balancing-085
    q: Which Elastic Load Balancing type handles millions of requests per second at the transport layer?
    a: A Network Load Balancer, which handles high request volumes with low latency.
    facts: [nlb-high-throughput, nlb-low-latency]
  - id: elastic-load-balancing-094
    q: "An Application Load Balancer terminates client HTTPS but forwards to an HTTP target group. Is the connection to the targets encrypted?"
    a: "No. With an HTTP target group the connection from the load balancer to targets is unencrypted. Use an HTTPS target group when target traffic must be encrypted."
    facts: [alb-https-targets]
  - id: elastic-load-balancing-095
    q: "A Network Load Balancer must terminate client TLS and encrypt traffic to its targets. Which listener and target group protocols should be configured?"
    a: "Use a TLS listener and a TLS target group. Install certificates on the targets for the separate backend TLS connection."
    facts: [nlb-target-tls]
  - id: elastic-load-balancing-097
    q: "A Network Load Balancer forwards TCP traffic to targets registered by IP address. Why do those targets see the load balancer address rather than the client address by default?"
    a: "Client IP preservation defaults to disabled for TCP and TLS IP targets. Enable preservation when supported and required; instance target groups default to enabled."
    facts: [nlb-client-ip-defaults]
  - id: elastic-load-balancing-114
    q: Can an Application Load Balancer IP target group register a publicly routable address?
    a: No. IP targets must use supported private addresses.
    facts: [alb-ip-target-public]
  - id: elastic-load-balancing-115
    q: How does Application Load Balancer target registration select an instance network address?
    a: Instance IDs select the primary private IP on the primary interface. IP targets can select a private IP on an instance interface.
    facts: [alb-instance-target-ip, alb-ip-target-interface]
  - id: elastic-load-balancing-116
    q: Which Application Load Balancer listener rule configuration matches a query string rather than redirecting a request?
    a: Use QueryStringConfig for a query-string condition. RedirectConfig configures a redirect action.
    facts: [alb-query-config, alb-redirect-config]
  - id: elastic-load-balancing-122
    q: Why should clients of a Classic Load Balancer refresh their DNS resolution?
    a: Load balancer node addresses can change as Elastic Load Balancing scales and updates DNS.
    facts: [elb-dns-updates]
  - id: elastic-load-balancing-124
    q: "An application must accept IPv6 clients through Elastic Load Balancing. Which load balancer families offer dualstack client addressing?"
    a: "Application, Network and Gateway Load Balancers. Classic Load Balancers offer IPv4 only."
    facts: [client-address-families]
  - id: elastic-load-balancing-126
    q: "An application needs hostname-based routing through Elastic Load Balancing. Which load balancer supports listener rules for different subdomains?"
    a: "An Application Load Balancer. Configure host-header conditions that forward to the appropriate target groups."
    facts: [conditions, alb]
  - id: elastic-load-balancing-127
    q: "How should an application choose between an Application Load Balancer for HTTP routing and a Network Load Balancer for high-volume transport connections?"
    a: "Choose ALB for request-content routing and NLB for Layer 4 connections at high request volumes. These capabilities do not establish a universal speed ranking."
    facts: [alb, nlb-high-throughput]
  - id: elastic-load-balancing-129
    q: "An application behind a Classic Load Balancer needs an HTTP header parsed by the load balancer. Which listener protocol family supports this?"
    a: "HTTP or HTTPS. TCP listeners forward traffic without modifying its headers; use an ALB when HTTP content must select a target group."
    facts: [classic-listener-protocols, alb]
diagrams:
  - id: alb-weighted-request-flow
    title: ALB rules select a weighted target group
    width: 800
    height: 330
    nodes:
      - id: client
        label: Client
        icon: res-client
        x: 20
        y: 125
        w: 140
        h: 72
        tone: user
      - id: alb
        label: ALB listener
        icon: res-elastic-load-balancing-application-load-balancer
        x: 270
        y: 125
        w: 190
        h: 72
        tone: network
      - id: old
        label: Existing targets
        icon: res-ec2-instance
        x: 600
        y: 30
        w: 180
        h: 72
        tone: compute
      - id: new
        label: New targets
        icon: res-ec2-instance
        x: 600
        y: 225
        w: 180
        h: 72
        tone: compute
    edges:
      - from: client
        to: alb
        step: 1
      - from: alb
        to: old
        step: 2
      - from: alb
        to: new
        step: 2
    steps:
      - Evaluate listener rules in priority order.
      - A forward action selects a target group using its configured weight.
revised:
  - date: 2026-12-17
    note: "Load balancer notes now explain client-chosen DNS addresses, address-family support and Classic listener behavior alongside ALB routing and NLB transport processing."
    cards: []
  - date: 2026-11-23
    note: The card now compares case sensitivity for host and path conditions.
    cards: []
---
An Elastic Load Balancing listener is the entry point that accepts connections on a configured protocol and port. A target group is a set of destinations, such as EC2 instances, to which listener rules can send traffic.

Resolve the load balancer DNS name to reach its node addresses. The client chooses an address; DNS does not guarantee equal request counts per node. Elastic Load Balancing updates the record as it scales, with a 60-second TTL.

### How it works

1. ALB listener conditions can match headers, methods, source IP addresses and query strings as well as host names and paths.

2. Choose the scheme. Internet-facing load balancers accept internet clients through public addresses. Internal load balancers use private addresses and require access to the virtual private cloud (VPC), an isolated virtual network. Both reach targets through private addresses.
3. For a regional ALB using Availability Zones, select subnets, address ranges within a VPC, in at least two different zones. Allow a /27 or larger address block and at least eight free IP addresses in each subnet so nodes can scale.
4. Register targets and configure a listener. ALB rules run in increasing numeric priority; the default runs last when no other rule matches.
5. End the matching ALB rule with a routing action.

   | Action | Result |
   |---|---|
   | `forward` | Send to a target group, or divide requests among groups using relative weights |
   | `redirect` | Tell the client to use a different URL, such as HTTPS |
   | `fixed-response` | Return a configured HTTP response without a target |

6. Allow listener and health check traffic through security group rules in both directions. A security group is a firewall that controls allowed network traffic.
7. Elastic Load Balancing creates a node in each enabled Availability Zone.

   Choose encryption and addresses separately. TLS, the protocol that encrypts a connection, can terminate at an NLB TLS listener or pass through an NLB TCP listener on port 443. A dualstack ALB accepts both IPv4 and IPv6 clients while its target group controls the target address type. For internet clients that need only IPv6, dualstack without public IPv4 avoids public IPv4 addresses; this option requires an internet-facing ALB.
8. For Lambda targets, the function and target group must share an account and Region.
9. Choose the target protocol separately from the listener. An ALB HTTPS listener with an HTTP target group sends unencrypted traffic to targets. An HTTPS target group encrypts that connection, but ALB does not validate the target certificate. An NLB TLS listener can use a TLS target group to create a separate encrypted target connection using certificates installed on the targets.
10. Since October 2025, a nondefault ALB rule can rewrite the host header or URL after matching, without changing its routing decision.

For ECS services on Fargate, the ECS guide lists ALB, NLB, and GWLB as supported types. Choose by protocol or the need to inspect traffic with appliances.

NLB added QUIC and TCP_QUIC listeners in November 2025. QUIC is a transport protocol carried over UDP; an NLB QUIC listener passes that traffic to targets.

An NLB created without security groups cannot add them later. NLB health checks must be allowed by outbound security group rules.

NLB client IP preservation determines the source address that targets see. Instance targets default to enabled; TCP and TLS IP targets default to disabled and see the NLB private address.

An internet-facing load balancer can front the web tier while an internal load balancer serves the private application tier.

Client-facing IP support is separate from the enabled Availability Zones and backend addressing.

| Load balancer family | Client address types |
|---|---|
| Application | IPv4, dualstack, or internet-facing dualstack without public IPv4 |
| Network | IPv4 or dualstack |
| Gateway | IPv4 or dualstack |
| Classic | IPv4 |

Classic listeners support HTTP, HTTPS, TCP and SSL. HTTP/HTTPS listeners parse request headers; use ALB listener conditions when request content must select a target group.

### Exam cues

- If the question says clients keep using old Classic Load Balancer node addresses, think DNS resolution and TTL, because Elastic Load Balancing updates the DNS record as it scales.
- If the question says register an instance interface address with an Application Load Balancer, think IP target, because instance IDs use the primary private IP on the primary interface.
- If the question says match a query string in an Application Load Balancer rule, think QueryStringConfig, because RedirectConfig configures an action instead.
- If the question says an ALB target must validate the client certificate, think mutual TLS passthrough, because ALB forwards the chain in a header.
- If the question says reuse an ALB target in multiple groups, think target registration, because a target can belong to more than one group.
- If the question says encrypt both connections through an NLB while terminating client TLS, think a TLS listener and TLS target group, because each connection needs its own TLS configuration.
- If the question says TCP IP targets see the NLB address, think client IP preservation, because it defaults to disabled for that target type and protocol.
- If the question says millions of requests per second at the transport layer, think Network Load Balancer, because it supports that scale with low latency.
- If the question says route by method or query string, think ALB conditions, because they inspect HTTP request fields.
- If the question says gradually expose a release, think weighted forward actions, because group weights divide matching requests.
- If the question says the application must decrypt TLS, think an NLB TCP listener on port 443, because it passes encrypted traffic through.
- If the question says keep backend instances private, think either load balancer scheme with private targets, because internet access terminates at the internet-facing load balancer.
- If the backend needs a different path but clients should keep their URL, think a URL rewrite transform, not a redirect.
- If a zone loses healthy NLB targets, check cross-zone routing and DNS: cross-zone is off by default and the zone's address can be removed.
- If the question says route part of several ALB paths to different Lambda functions, think one Lambda target group per function and a weighted rule per path, because a Lambda target group holds a single function.

### Remember

- Weighted target groups work on Application Load Balancers and on Network Load Balancers.
- ALB Availability Zone subnets: at least two zones, /27 or larger, eight free addresses per subnet.
- NLB: static address per enabled zone, with optional Elastic IP association at creation.
- ALB target group weights: 0 to 999; they are relative weights.
- The default ALB listener rule runs last.
- Dualstack describes the client-facing address choice; the target group controls backend addressing.
- ALB Lambda request body and response JSON limits are 1 MB each.
- When all registered targets are unhealthy, NLB can fail open and send traffic to unhealthy targets.
- ALB target protocol is independent of listener encryption: HTTP is unencrypted; HTTPS encrypts target traffic.
- NLB client IP preservation defaults to enabled for instance targets and disabled for TCP and TLS IP targets.

> **Trap:** An unhealthy weighted ALB target group does not cause automatic failover to the other weighted group. Plan how the group weights will change.
