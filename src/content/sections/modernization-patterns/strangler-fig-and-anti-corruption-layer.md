---
title: Strangler fig, anti-corruption layer and branch by abstraction
level: professional
order: 10
facts:
  - id: strangler
    text: The strangler fig pattern extracts features from a monolith one at a time, with a proxy that routes each request to the old system or a new service, until the monolith can be decommissioned.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html#strangler-fig-implementation
  - id: proxy-risk
    text: The proxy layer can become a single point of failure or a bottleneck. API Gateway as the proxy mitigates this because it is serverless and Multi-AZ.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html#using-api-gateway-as-the-application-proxy.c98680e3-667c-5b01-919a-455f18c6c836
  - id: limits
    text: The strangler fig pattern does not suit small, simple systems or backends whose requests cannot be intercepted and routed, and each refactored service needs a rollback plan.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/strangler-fig.html#strangler-fig
  - id: path-routing
    text: "A CloudFront cache behavior applies to a URL path pattern and can send matching requests to its own origin."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesCacheBehavior.html
  - id: alb-path
    text: "Application Load Balancer listener rules can route requests by URL path patterns."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html#path-conditions
  - id: weights
    text: A VPC Lattice listener rule can split matching requests across weighted target groups.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/listener-rules.html
  - id: acl
    text: An anti-corruption layer is an adapter or facade that translates one system's domain model into another's, so callers do not change when a function moves to a microservice.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/acl.html#acl-motivation
  - id: acl-place
    text: The layer can be a class inside the monolith or an independent service, and is decommissioned once all dependent services have migrated. It adds latency and can be a single point of failure.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/acl.html#acl-issues
  - id: mapping
    text: API Gateway REST APIs can use mapping templates to transform the integration request and response.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html
  - id: branch
    text: Branch by abstraction suits components deep inside a monolith with upstream dependencies. Clients call an abstraction, which switches to the new implementation, for example by a feature toggle that can be flipped back.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/branch-by-abstraction.html#branch-by-abstraction
  - id: branch-limits
    text: Branch by abstraction can call both old and new code as a verification step with fallback. It requires changing the existing code and is not suited when data consistency is involved.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/branch-by-abstraction.html#branch-by-abstraction
  - id: data-sync
    text: A new microservice should own its data. It can keep the monolith database in step by sending events through a queue, which is eventually consistent and best treated as a temporary measure.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html#handling-data-synchronization.c9f0b3fa-b897-55ab-93ff-2b30f89bf009
  - id: refactor-spaces
    text: AWS Migration Hub Refactor Spaces has been closed to new customers since November 7, 2025, and AWS points to AWS Transform for similar capabilities.
    source: https://docs.aws.amazon.com/migrationhub-refactor-spaces/latest/userguide/what-is-mhub-refactor-spaces.html
  - id: alb-transform
    text: "Application Load Balancer rule transforms rewrite only the host header and the request URL."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-transforms.html
diagrams:
  - id: strangler-routes
    title: A proxy moves routes from the monolith to services
    width: 800
    height: 420
    nodes:
      - { id: client, label: Client, x: 30, y: 164, w: 140, h: 72, tone: user, icon: res-client }
      - { id: proxy, label: API Gateway, sub: proxy, x: 280, y: 157, w: 160, h: 86, tone: network, icon: api-gateway }
      - { id: mono, label: Monolith, sub: routes not yet moved, x: 580, y: 30, w: 190, h: 86, tone: compute, icon: res-ec2-instance }
      - { id: users, label: User service, sub: moved route, x: 580, y: 167, w: 190, h: 86, tone: compute, icon: lambda }
      - { id: cart, label: Cart service, sub: moved route, x: 580, y: 304, w: 190, h: 86, tone: compute, icon: lambda }
    edges:
      - { from: client, to: proxy, step: 1 }
      - { from: proxy, to: mono, step: 2 }
      - { from: proxy, to: users, step: 3 }
      - { from: proxy, to: cart, step: 4 }
    steps:
      - "The client keeps one address, the proxy."
      - "Routes that have not moved go to the monolith."
      - "A moved route goes to its new service."
      - "Each further feature adds one route, until the monolith can be retired."
    facts: [strangler, proxy-risk]
cards:
  - id: modernization-patterns-001
    q: A large application must move to microservices while it keeps serving users and gaining features. Which pattern avoids a single big cutover?
    a: "The **strangler fig** pattern.\nA proxy routes each feature to the monolith or its new service until nothing needs the old system."
    facts: [strangler]
  - id: modernization-patterns-002
    q: A small application with simple logic must become serverless. A team proposes a strangler fig migration with a proxy. Is it the best choice?
    a: "Probably not. The pattern does not suit **small, simple systems**.\nIt also needs requests that can be intercepted and routed."
    trap: true
    facts: [limits]
  - id: modernization-patterns-003
    q: Behind one Amazon CloudFront distribution, only requests under `/orders/*` must go to a new service while the rest stay on the old origin. What configures this?
    a: "A **cache behavior** for that path pattern with its own origin.\nOther paths keep the default origin."
    facts: [path-routing]
  - id: modernization-patterns-004
    q: A service in Amazon VPC Lattice replaces part of an old application, and only a small share of requests should reach the new target group at first. How?
    a: "Use **weighted target groups** in the listener rule.\nRaise the new group's weight as confidence grows."
    facts: [weights]
  - id: modernization-patterns-005
    q: Code in a monolith calls a function now moved to a microservice with a different data model. The callers must not change. What is added?
    a: "An **anti-corruption layer** that translates the calls.\nIt is an adapter in the monolith or a separate service, removed when callers have migrated."
    facts: [acl, acl-place]
  - id: modernization-patterns-006
    q: A new service behind an Amazon API Gateway REST API expects a different request shape from what existing clients send. How can the API adapt it without a function?
    a: "Use a **mapping template** on the integration request and response.\nIt transforms the payload inside API Gateway."
    facts: [mapping]
  - id: modernization-patterns-007
    q: A notification module deep inside a monolith has many internal callers and no external route. Which pattern extracts it safely?
    a: "**Branch by abstraction**.\nCallers use an interface that switches from the old to the new implementation, and can switch back."
    facts: [branch]
  - id: modernization-patterns-008
    q: Why can a strangler fig proxy at the edge not by itself extract a component that is only called from inside a monolith?
    a: "The proxy sees **only requests at the perimeter**.\nInternal calls need an abstraction in the code, as in branch by abstraction."
    facts: [branch, limits]
  - id: modernization-patterns-009
    q: During a strangler fig migration, a new microservice owns user data that the old monolith still reads. How are the two kept in step?
    a: "The service publishes events to a **queue** and an agent updates the monolith database.\nThat data is eventually consistent. Treat it as temporary."
    facts: [data-sync]
  - id: modernization-patterns-010
    q: A new AWS customer wants AWS Migration Hub Refactor Spaces to manage strangler fig routing. What applies?
    a: "It has been **closed to new customers** since November 7, 2025.\nAWS points to AWS Transform. A proxy such as API Gateway can do the routing."
    trap: true
    facts: [refactor-spaces, proxy-risk]
  - id: modernization-patterns-021
    q: "An Application Load Balancer routes `/orders` to a new service that expects other paths and another JSON body. Can the load balancer make both changes?"
    a: "Only the path. ALB rule transforms rewrite the URL and the host header.\nChange the body in an anti-corruption layer or with an API Gateway mapping template."
    trap: true
    facts: [alb-transform, mapping, acl]
---
Replacing a monolith in one step is risky. These patterns replace it in slices while it keeps running. A simple model: the strangler fig redirects requests at the edge, the anti-corruption layer translates between old and new, and branch by abstraction switches code inside.

### How it works

1. Put a proxy in front of the monolith that at first sends everything to it.
2. Build one feature as a new service and give it its own data.
3. Point that route at the new service, with a way to point it back.
4. Where the monolith still calls the moved feature, translate through an anti-corruption layer.
5. For internal components, add an abstraction and switch the implementation behind it.
6. Repeat until the monolith can be retired.

| Pattern | Works on | Use when |
|---|---|---|
| Strangler fig | Requests at the edge | Calls can be intercepted |
| Anti-corruption layer | Calls between old and new | Models differ and callers must not change |
| Branch by abstraction | Code inside the monolith | No external route to the component |

### Exam cues

- If the question says migrate gradually with minimal user impact, think strangler fig, because a proxy moves features one by one.
- If the question says the legacy model must not leak into the new service, think anti-corruption layer, because it translates between them.
- If the question says a component with no external calls, think branch by abstraction, because the switch is in the code.
- If the question says the new service expects another request body, think API Gateway mapping templates or an anti-corruption layer, because an Application Load Balancer rewrites only the URL and host header.
- If the question says Refactor Spaces for a new customer, think another proxy, because it is closed to new customers.

### Remember

- The proxy is a possible single point of failure.
- Plan a rollback for each moved service.
- One service owns its data; sync back is temporary.

> **Trap:** An anti-corruption layer is not the router. The proxy chooses where a request goes; the layer translates what it means.
