---
title: "PLACEHOLDER shield/operations-in-depth"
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
