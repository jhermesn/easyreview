---
title: Traffic Mirroring packet limits and ACL commands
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
Traffic Mirroring can limit the portion of each packet it copies. The target's maximum transmission unit (MTU) can also truncate a mirrored packet. Network ACL entries can be added or replaced through the AWS CLI.

### How it works

1. Set the optional packet length in a Traffic Mirroring session to limit the number of bytes copied from each packet.
2. When the target is a standalone instance, Traffic Mirroring truncates a mirrored packet that exceeds the target MTU.
3. Use `create-network-acl-entry` to add a network ACL entry and `replace-network-acl-entry` to replace one.

### Exam cues

- If the question says to copy only part of each packet, think session packet length, because it limits the bytes mirrored.
- If the question says mirrored packets exceed a standalone instance target's MTU, think truncation, because Traffic Mirroring cuts them to the target MTU.
- If the question says to add or replace a network ACL entry through the AWS CLI, think `create-network-acl-entry` or `replace-network-acl-entry`, because each command performs the named operation.

### Remember

- Packet length is an optional limit on bytes mirrored per packet.
- A standalone instance target's MTU can truncate an oversized mirrored packet.
- The CLI uses separate commands to add and replace network ACL entries.

> **Trap:** Leaving packet length unset does not prevent truncation. A mirrored packet that exceeds a standalone instance target's MTU is still truncated.
