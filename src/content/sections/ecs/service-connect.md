---
title: ECS Service Connect
level: professional
order: 140
facts:
  - id: sc-namespace
    text: Service Connect uses an AWS Cloud Map namespace as a logical group of ECS services, which can span clusters in one Region and be shared with other accounts through AWS RAM.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html
  - id: sc-roles
    text: A client service joins the namespace, while a client-server service must also configure at least one endpoint.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html
  - id: sc-proxy
    text: The Service Connect proxy in each task performs round-robin load balancing, outlier detection and retries, and its traffic metrics can be monitored in CloudWatch.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect-concepts.html
  - id: sc-outside
    text: Tasks in other namespaces, tasks without Service Connect and applications outside ECS cannot resolve Service Connect names and need another way to connect.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html
  - id: sc-deploy-order
    text: Only tasks started after a new endpoint is deployed can resolve it, so existing client tasks need a redeployment.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect-concepts-deploy.html
  - id: sc-unsupported
    text: Service Connect does not support standalone tasks or Windows containers.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect-concepts-deploy.html
  - id: sc-resources
    text: AWS recommends adding at least 256 CPU units and 64 MiB of task memory for the proxy, and more for high request rates or large namespaces.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect-concepts-deploy.html
  - id: sc-tls
    text: Service Connect can encrypt traffic with TLS certificates from AWS Private CA, which ECS provisions and rotates.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect-tls.html
  - id: sc-discovery
    text: ECS service discovery relies on Cloud Map DNS records, so applications need their own retries and may resolve stale records until the TTL expires.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/interconnecting-services.html
  - id: sc-lattice
    text: Amazon VPC Lattice connects services across compute types, VPCs and accounts.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/interconnecting-services.html
  - id: sc-appmesh-end
    text: AWS App Mesh reached end of support on September 30, 2026, and AWS points ECS users to Service Connect.
    source: https://docs.aws.amazon.com/app-mesh/latest/userguide/what-is-app-mesh.html
cards:
  - id: ecs-122
    q: ECS services must call each other by short names, with retries and traffic metrics, without adding a load balancer. Which ECS feature fits?
    a: |-
      Service Connect.
      Its proxy balances, retries and reports traffic metrics.
    facts: [sc-proxy, sc-namespace]
  - id: ecs-123
    q: A new ECS Service Connect endpoint is deployed, but the client tasks that were already running cannot resolve it. What is needed?
    a: |-
      Redeploy the client service.
      Only tasks started after the endpoint was deployed can resolve it.
    trap: true
    facts: [sc-deploy-order]
  - id: ecs-124
    q: An ECS service only calls others through Service Connect and serves nothing. What must it configure?
    a: |-
      Only that it joins the namespace.
      Endpoints are required for services that others call.
    facts: [sc-roles]
  - id: ecs-125
    q: A standalone ECS task started by RunTask must call a backend by its Service Connect name. Does this work?
    a: |-
      No. Service Connect does not cover standalone tasks.
      Use another route, such as service discovery or a load balancer.
    trap: true
    facts: [sc-unsupported, sc-outside]
  - id: ecs-126
    q: After ECS Service Connect is enabled, tasks run short of CPU and memory. What was likely missed in sizing?
    a: |-
      The proxy's share of the task.
      Add at least 256 CPU units and 64 MiB, more for heavy traffic.
    facts: [sc-resources]
  - id: ecs-127
    q: Traffic between ECS Service Connect services must be encrypted without managing certificates in the application. What fits?
    a: |-
      Service Connect TLS with AWS Private CA.
      ECS provisions and rotates the certificates.
    facts: [sc-tls]
  - id: ecs-128
    q: Services on ECS must be reachable from workloads on other compute types in other accounts. Is Service Connect the best fit?
    a: |-
      VPC Lattice fits better.
      It connects across compute types, VPCs and accounts.
    facts: [sc-lattice, sc-outside]
  - id: ecs-129
    q: ECS clients using Cloud Map DNS service discovery keep hitting replaced tasks. Why, and what avoids it?
    a: |-
      DNS answers are cached until the TTL expires.
      Service Connect routes through its proxy with outlier detection and retries.
    facts: [sc-discovery, sc-proxy]
---
Service Connect gives ECS services a shared set of names and a proxy that handles the calls between them. Names live in a namespace, not in VPC DNS.

### How it works

1. Choose a Cloud Map namespace for the group of services.
2. A service that is called names its port and publishes an endpoint with an alias. A caller only joins the namespace.
3. ECS adds a proxy to each task. Applications connect to the alias, and the proxy picks a task, retries and reports metrics.
4. Deploy servers before clients, or redeploy clients afterwards.
5. Reserve extra CPU and memory for the proxy, and enable TLS if traffic must be encrypted.

| Option | Fits when | Limit |
|---|---|---|
| Service Connect | ECS services call ECS services | Names resolve only inside the namespace |
| Service discovery | Plain DNS lookup is enough | No retries; cached records |
| VPC Lattice | Other compute types, VPCs or accounts | A separate service network to manage |
| Load balancer | Clients outside the namespace | Another resource in the path |

### Exam cues

- If the question says ECS-to-ECS calls need metrics and resilience with no code change, think Service Connect, because the proxy provides them.
- If the question says running clients cannot see a new service, think redeploy, because the endpoint list is set when tasks start.
- If the question says App Mesh in a new ECS design, think Service Connect, because App Mesh is past end of support.

### Remember

- The namespace can span clusters in a Region.
- Standalone tasks and Windows containers are not supported.
- Size the task for the proxy.

> **Trap:** Joining a namespace does not make services reachable from outside it. Those callers need another path.
