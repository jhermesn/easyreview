---
title: "Attack metrics and connection handling"
level: professional
order: 30
facts:
  - id: alb-untracked-sg
    text: "Configuring matching inbound and outbound ALB security group rules makes eligible flows untracked so a DDoS flood does not exhaust connection tracking capacity."
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-best-practices-ddos-resiliency/elastic-load-balancing-bp6.html
  - id: attack-volume-metrics
    text: "Shield Advanced CloudWatch metrics DDoSAttackBitsPerSecond and DDoSAttackPacketsPerSecond apply to layer 3 and 4 events; DDoSAttackRequestsPerSecond is reported for the most significant layer 7 events."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/shield-metrics.html#ddos-metrics-detection
  - id: syn-final-ack
    text: "After replying to a TCP SYN with SYN-ACK, the server waits for the client's final ACK. A SYN flood leaves these handshakes unfinished and consumes connection resources."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/types-of-ddos-attacks.html
cards:
  - id: shield-020
    q: "How can Application Load Balancer security group rules prevent connection-tracking exhaustion during a DDoS flood?"
    a: "Configure matching inbound and outbound rules so eligible flows are untracked and do not consume connection-tracking table capacity."
    facts: [alb-untracked-sg]
  - id: shield-026
    q: "An AWS Shield Advanced team needs CloudWatch visibility into infrastructure attack volume and major web request floods. Which metrics apply?"
    a: "Use `DDoSAttackBitsPerSecond` and `DDoSAttackPacketsPerSecond` for layer 3 and 4 events. `DDoSAttackRequestsPerSecond` covers the most significant layer 7 events."
    facts: [attack-volume-metrics]
  - id: shield-027
    q: "During a TCP SYN flood, a server has sent SYN-ACK. Which missing handshake message leaves the connection half open?"
    a: "The client's final ACK. Incomplete handshakes consume connection resources."
    facts: [syn-final-ack]
---
High-volume DDoS floods can overwhelm stateful connection handling and obscure attack scale unless you track layer-specific metrics and reduce connection-tracking load. AWS Shield Advanced exposes CloudWatch volume metrics by attack layer, while TCP handshake state and Application Load Balancer security group rules determine whether floods exhaust connection capacity.

### How it works

1. During a TCP SYN flood, a server replies to each incoming SYN with a SYN-ACK and waits for the client's final ACK. Leaving those handshakes unfinished keeps connections half open and consumes connection resources.
2. On an Application Load Balancer, configuring matching inbound and outbound security group rules makes eligible flows untracked so a DDoS flood does not exhaust connection tracking capacity.
3. To measure attack volume in CloudWatch, Shield Advanced reports `DDoSAttackBitsPerSecond` and `DDoSAttackPacketsPerSecond` for layer 3 and 4 events, and reports `DDoSAttackRequestsPerSecond` for the most significant layer 7 events.

### Exam cues

- If the question says an Application Load Balancer is exhausting connection tracking capacity during a DDoS flood, think matching inbound and outbound security group rules, because that configuration makes eligible flows untracked.
- If the question says a Shield Advanced team needs CloudWatch metrics for infrastructure attack volume and major web request floods, think `DDoSAttackBitsPerSecond` and `DDoSAttackPacketsPerSecond` for layers 3 and 4, and `DDoSAttackRequestsPerSecond` for layer 7, because Shield Advanced separates network and transport volume from the most significant application-layer events.
- If the question says a server has sent SYN-ACK during a TCP SYN flood and connections stay half open, think the missing final ACK from the client, because unfinished handshakes consume connection resources.

### Remember

- `DDoSAttackBitsPerSecond` and `DDoSAttackPacketsPerSecond` cover layer 3 and 4 events in CloudWatch.
- `DDoSAttackRequestsPerSecond` is reported for the most significant layer 7 events.
- Matching inbound and outbound ALB security group rules make eligible flows untracked.
- In a TCP SYN flood, the server sends SYN-ACK and waits for the client's final ACK, leaving unfinished handshakes consuming connection resources.

> **Trap:** Configuring only an inbound or only an outbound ALB security group rule does not make flows untracked. Both inbound and outbound rules must match so eligible flows bypass connection tracking.
