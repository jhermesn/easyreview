---
title: Rule group capacity and HOME_NET
level: professional
order: 30
revised:
  - date: 2026-12-10
    note: Stateful rule evaluation order is covered in Stateful, domain, and Suricata rules.
facts:
  - id: capacity-fixed
    text: Rule-group capacity is fixed at creation and cannot be changed or exceeded by later rule updates.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/nwfw-rule-group-capacity.html
  - id: capacity-policy
    text: A firewall policy reserves the entire configured capacity of a referenced rule group.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/nwfw-rule-group-capacity.html
  - id: home-net
    text: By default domain inspection HOME_NET is the deployment VPC address range; centralized inspection of other VPC ranges requires including those ranges in HOME_NET.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html
cards:
  - id: network-firewall-008
    q: An AWS Network Firewall rule group needs more capacity after creation. Can the team raise its capacity in place?
    a: No. Capacity is fixed at creation. Create a replacement rule group with sufficient capacity and update the policy reference.
    trap: true
    facts:
      - capacity-fixed
      - capacity-policy
  - id: network-firewall-009
    q: A central AWS Network Firewall inspects other VPCs, but their traffic misses domain-list filtering. Which variable should the team review?
    a: HOME_NET. Include the other VPC address ranges; its default covers only the deployment VPC.
    facts:
      - home-net
---
AWS Network Firewall rule groups reserve processing capacity when they are created. For centralized domain inspection, HOME_NET identifies the network ranges whose traffic the rules inspect.

### How it works

1. Size each rule group at creation. Its capacity is fixed; later rule updates cannot exceed it, and a firewall policy reserves the whole configured capacity of every group it references.
2. To grow past that capacity, create a replacement group and point the policy at it.
3. For domain list rules in a central inspection VPC, set `HOME_NET` to include the other VPC address ranges. By default it covers only the VPC where the firewall is deployed.

### Exam cues

- If the question says a rule group has run out of capacity, think a replacement group, because capacity cannot be raised in place.
- If the question says domain filtering misses traffic from spoke VPCs, think `HOME_NET`, because its default is the firewall's own VPC range.

### Remember

- Rule group capacity: fixed at creation, fully reserved by each referencing policy.
- `HOME_NET` default: the deployment VPC range.

> **Trap:** Editing rules cannot push a rule group past the capacity chosen at creation. Plan headroom or replace the group.
