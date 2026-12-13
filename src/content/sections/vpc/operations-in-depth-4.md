---
title: "PLACEHOLDER vpc/operations-in-depth-4"
level: professional
order: 140
facts:
  - id: mirror-mtu-truncation
    text: "Traffic Mirroring truncates a mirrored packet larger than the target MTU when the target is a standalone instance."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-network-limitations.html
  - id: mirror-packet-length
    text: "A Traffic Mirroring session can limit how many bytes of each packet it mirrors."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/create-traffic-mirroring-session.html
  - id: acl-cli-entry
    text: "The AWS CLI can add and replace network ACL entries with create-network-acl-entry and replace-network-acl-entry."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/create-network-acl.html
cards:
  - id: vpc-176
    q: "A VPC Traffic Mirroring session has no packet-length limit configured, but encapsulated packets exceed its standalone instance target MTU. What happens?"
    a: "Traffic Mirroring truncates the mirrored packets to the target MTU."
    facts: [mirror-mtu-truncation]
  - id: vpc-177
    q: "How can an Amazon VPC Traffic Mirroring session copy only part of each packet?"
    a: "Set the optional packet length to the number of bytes to mirror."
    facts: [mirror-packet-length]
  - id: vpc-168
    q: "Which AWS CLI commands add and replace Amazon VPC network ACL rules?"
    a: "Use create-network-acl-entry to add a rule and replace-network-acl-entry to replace one."
    facts: [acl-cli-entry]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
