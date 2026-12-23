---
title: Draining, slow start, and stickiness
level: associate
order: 40
facts:
  - id: drain
    text: "ALB stops new requests to a deregistering target and gives in-flight work time to finish during the deregistration delay; terminating a connection before that delay expires can return a 500-level error to the client."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#deregistration-delay
  - id: drain-time
    text: ALB deregistration delay defaults to 300 seconds and supports 0 to 3600 seconds.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes
  - id: drain-state
    text: A deregistering ALB target enters draining and later unused; a connection closed by the target
      before the delay ends can produce a 500-level client response.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#deregistration-delay
  - id: slow
    text: ALB slow start linearly increases the request share sent to a newly healthy target.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#slow-start-mode
  - id: slow-time
    text: ALB slow start defaults to 0 seconds, meaning disabled; the enabled duration range is 30 to
      900 seconds.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes
  - id: slow-baseline
    text: A newly registered ALB target enters slow start only when another healthy target is outside
      slow start.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#slow-start-mode
  - id: algorithm-limits
    text: ALB slow start cannot use least outstanding requests or weighted random; weighted random also
      cannot use sticky sessions.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#modify-routing-algorithm
  - id: sticky
    text: ALB stickiness binds a client session to a target through cookies, is enabled per target
      group, and is disabled by default.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#sticky-sessions
  - id: cookie
    text: ALB duration-based stickiness uses AWSALB; application-based stickiness requires the
      configured application cookie and a load balancer-generated cookie.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#sticky-sessions
  - id: sticky-failure
    text: If the ALB duration-based cookie refers to an unhealthy or deregistered target, the load
      balancer selects a new target and updates the cookie.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#duration-based-stickiness
  - id: shared-session
    text: A shared session store such as DynamoDB or ElastiCache keeps session data independent of an
      application instance and preserves it when that instance fails.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp06.html#rel05-bp06
  - id: session-state
    text: Session state is user data retained between requests during use of an application.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp06.html#rel05-bp06
  - id: tg-stickiness
    text: "Weighted target groups do not honor sticky sessions by default. With target group stickiness enabled on the rule, an AWSALBTG cookie keeps a client on the target group it first reached for the configured duration."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-action-types.html#forward-actions
  - id: nlb-source-ip-stickiness
    text: "Network Load Balancer sticky sessions follow the client source IP address, so all clients behind one NAT device reach the same target."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/edit-target-group-attributes.html#sticky-sessions
  - id: stickiness-imbalance
    text: Network Load Balancer sticky sessions can distribute connections unevenly across targets.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/edit-target-group-attributes.html#sticky-sessions
  - id: cookie-duration
    text: "The stickiness duration of an ALB target group can be set from 1 second to 7 days and is 1 day by default."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes
cards:
  - id: elastic-load-balancing-006
    q: How can an ALB target finish active requests before it is removed during scale-in?
    a: Use the target group deregistration delay, which defaults to 300 seconds. New requests stop while
      active work drains; closing connections early can cause 500-level errors.
    facts:
      - drain
      - drain-time
      - drain-state
  - id: elastic-load-balancing-007
    q: New ALB targets become overloaded as soon as they pass health checks. Which setting can ramp
      their traffic?
    a: Slow start. It increases their request share linearly over 30 to 900 seconds and requires a
      healthy target outside slow start. It cannot use least outstanding requests or weighted
      random.
    facts:
      - slow
      - slow-time
      - slow-baseline
      - algorithm-limits
  - id: elastic-load-balancing-008
    q: Does ALB stickiness make instance-local application sessions survive target failure?
    a: No. ALB chooses another target when the original becomes unhealthy or is deregistered. Keep
      session state in a shared store such as DynamoDB or ElastiCache so it is independent of the
      failed instance.
    facts:
      - sticky-failure
      - shared-session
    trap: true
  - id: elastic-load-balancing-027
    q: Which ALB target group defaults control draining, warm-up, and session affinity?
    a: Deregistration delay is 300 seconds. Slow start is disabled with value 0. Sticky sessions are
      disabled.
    facts:
      - drain-time
      - slow-time
      - sticky
  - id: elastic-load-balancing-057
    q: "An ALB rule sends 10 percent of requests to a new target group for a short test, and target group stickiness is enabled with a long duration. What happens to clients first routed to the new group?"
    a: "They keep returning to it for the stickiness duration because the AWSALBTG cookie pins them, so the test reaches more traffic over time than the weight suggests."
    facts:
      - tg-stickiness
  - id: elastic-load-balancing-078
    q: "A Network Load Balancer uses sticky sessions, and many users sit behind one corporate NAT device. Why does one target receive most of their traffic?"
    a: "NLB stickiness follows the source IP address, and all those users share the NAT address. ALB stickiness uses cookies instead."
    trap: true
    facts: [nlb-source-ip-stickiness]
  - id: elastic-load-balancing-121
    q: Why can Network Load Balancer sticky sessions lead to uneven target traffic?
    a: Stickiness repeatedly sends connections from a client source IP to the same target.
    facts: [stickiness-imbalance, nlb-source-ip-stickiness]
revised:
  - date: 2026-12-17
    note: "Target removal notes now explicitly connect application shutdown before draining completes with client errors."
    cards: []
---
ALB target group attributes control how targets enter service, leave service, and keep a client's requests together. Draining means finishing active work after new requests stop. Slow start spreads a new target's warm-up over time. Stickiness, also called session affinity, uses cookies to keep a session on one target.

### How it works

1. Enable slow start to raise a newly healthy target's request share linearly over a configured duration. A newly registered target needs another healthy target outside slow start.
2. Select a routing algorithm.

   Slow start cannot be combined with least outstanding requests or weighted random. Weighted random also cannot be combined with sticky sessions.

3. Enable stickiness per target group if a client session needs one target. Duration-based stickiness uses `AWSALB`. Application-based stickiness uses the configured application cookie plus a load balancer cookie. A cookie is a value the client returns with later requests.
4. Deregister a leaving target. It enters `draining`, stops receiving new requests, and allows active work to complete. The default delay is 300 seconds before it becomes `unused`. Keep the application running while active work drains; closing a connection before the delay expires can produce a 500-level client response.
5. If a duration-based cookie points to an unhealthy or deregistered target, ALB chooses a new target and updates the cookie.

Session state is the application data retained between a user's requests. A shared store such as DynamoDB or ElastiCache keeps it independent of an application instance, so it can survive that instance's failure.

### Exam cues

- If the question says sticky Network Load Balancer sessions overload a target, think uneven distribution, because clients sharing a source IP remain bound to one target.
- If the question says active requests fail during removal, think deregistration delay and target shutdown behavior, because closing connections before draining finishes can cause 500-level errors.
- If the question says a new target needs warm-up, think slow start with a compatible algorithm, because it raises the target's share gradually.
- If the question says each request in a session should use one target, think stickiness, because cookies identify the selected target.
- If the question says sessions must survive a failed target, think a shared session store, because routing affinity does not preserve instance-local data.
- If the question says keep a weighted ALB test small, think leave target group stickiness off, because the AWSALBTG cookie keeps clients on the group they first reached.

### Remember

- Deregistration delay: 300 seconds by default, configurable from 0 to 3600 seconds.
- Slow start: disabled by default with value 0; enabled range 30 to 900 seconds.
- Stickiness: disabled by default, enabled per target group.
- Duration-based cookie: `AWSALB`, from 1 second to 7 days, 1 day by default.
- NLB stickiness follows the client source IP; clients behind one NAT reach one target.

> **Trap:** Stickiness does not keep a failed target available. ALB selects another target when the duration-based cookie points to an unhealthy or deregistered target.
