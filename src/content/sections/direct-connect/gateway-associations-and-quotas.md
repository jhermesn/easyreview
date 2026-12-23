---
title: Gateway associations, allowed prefixes and quotas
level: professional
order: 55
facts:
  - id: allowed-tgw
    text: "For a transit gateway association, AWS advertises to on premises exactly the allowed prefixes listed on the Direct Connect gateway, not the VPC CIDRs."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/allowed-to-prefixes.html
  - id: allowed-vgw
    text: "For a virtual private gateway association, the allowed prefixes only filter: the VPC CIDR is advertised if the list holds the same or a wider range."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/allowed-to-prefixes.html
  - id: allowed-overlap
    text: "Transit gateways that share a Direct Connect gateway cannot have overlapping allowed prefixes, so 0.0.0.0/0 is not possible with more than one."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/allowed-to-prefixes.html
  - id: one-kind
    text: "A Direct Connect gateway that has a virtual private gateway or a private virtual interface cannot be attached to a transit gateway."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-transit-gateways.html
  - id: one-kind-vgw
    text: "A Direct Connect gateway that is already associated with a transit gateway cannot take a virtual private gateway."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/virtualgateways.html
  - id: no-overlap
    text: "VPCs reached through one Direct Connect gateway cannot have overlapping CIDR blocks."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/virtualgateways.html
  - id: proposal
    text: "To associate a gateway from another account, the owner of the virtual private gateway or transit gateway sends an association proposal, and the Direct Connect gateway owner accepts it and can change the allowed prefixes."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-gateways-intro.html#dx-gateway-scenarios
  - id: supernet
    text: "VPCs whose virtual private gateways share a Direct Connect gateway and virtual interface can reach each other when on premises advertises a supernet that covers them, for example 10.0.0.0/8."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-gateways-intro.html
  - id: same-region
    text: "A private virtual interface attached directly to a virtual private gateway reaches one VPC in the same Region; attaching it to a Direct Connect gateway opens other Regions and accounts."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html
  - id: vif-quota
    text: "A dedicated connection takes up to 50 private or public virtual interfaces and 4 transit ones by default, with 51 in total."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html
  - id: gateway-quota
    text: "One Direct Connect gateway takes up to 20 virtual private gateways or 6 transit gateways, and one transit gateway can be associated with 20 Direct Connect gateways; none of these quotas can be raised."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html
  - id: tgw-prefixes
    text: "A transit gateway can advertise 200 prefixes in total over a transit virtual interface to on premises by default."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html
  - id: supernet-block
    text: "To keep VPCs on one Direct Connect gateway apart, advertise specific on-premises routes that do not overlap them, block the traffic with security groups, or give each VPC its own Direct Connect gateway."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-gateways-intro.html
  - id: lag-members
    text: "LAG members are dedicated connections of the same speed on the same AWS device, at most four below 100 Gbps or two at 100 or 400 Gbps, and all carry traffic at the same time."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/lags.html
cards:
  - id: direct-connect-051
    q: "A transit gateway is associated with a Direct Connect gateway. A new VPC attaches to the transit gateway, but on premises never learns its CIDR. What is missing?"
    a: "The CIDR, or a range covering it, in the **allowed prefixes** of the association.\nFor a transit gateway AWS advertises only what that list holds."
    facts: [allowed-tgw]
  - id: direct-connect-052
    q: "A VPC of 10.0.0.0/16 reaches a Direct Connect gateway through a virtual private gateway. The allowed prefix is 10.0.0.0/24. What does on premises receive?"
    a: "Nothing. For a virtual private gateway the list is a filter and must be the same as the VPC CIDR or wider."
    trap: true
    facts: [allowed-vgw]
  - id: direct-connect-053
    q: "A Direct Connect gateway already serves VPCs through private virtual interfaces. Can a transit gateway be added to the same Direct Connect gateway?"
    a: "No. Create a second Direct Connect gateway with a transit virtual interface for the transit gateway."
    trap: true
    facts: [one-kind]
  - id: direct-connect-054
    q: "Another account owns a transit gateway that should use your Direct Connect gateway. Who starts the association?"
    a: "The transit gateway owner sends an **association proposal**.\nYou accept it and can change the allowed prefixes."
    facts: [proposal]
  - id: direct-connect-055
    q: "Two isolated VPCs share a Direct Connect gateway and one private virtual interface. After on premises starts to advertise 10.0.0.0/8, they can reach each other. How do you stop it?"
    a: "Advertise specific on-premises routes that do not cover the VPCs, or give each VPC its own Direct Connect gateway.\nSecurity groups can block the traffic too."
    trap: true
    facts: [supernet, supernet-block]
  - id: direct-connect-056
    q: "Ten Regions each have one transit gateway that must reach on premises over Direct Connect. Can one Direct Connect gateway serve them all?"
    a: "No. A Direct Connect gateway takes at most **6** transit gateways, and the quota cannot be raised.\nSplit them over two gateways."
    facts: [gateway-quota]
  - id: direct-connect-057
    q: "Two transit gateways share a Direct Connect gateway. Can both associations use 0.0.0.0/0 as the allowed prefix?"
    a: "No. Allowed prefixes of the associations cannot overlap.\nGive each transit gateway the ranges of its own Region."
    trap: true
    facts: [allowed-overlap]
  - id: direct-connect-058
    q: "A private virtual interface is attached directly to a virtual private gateway. How do you reach a VPC in another Region over the same Direct Connect connection?"
    a: "Use a **Direct Connect gateway** and associate each VPC's virtual private gateway with it.\nThe direct attachment reaches only a VPC in the same Region."
    facts: [same-region]
  - id: direct-connect-066
    q: "Can a Direct Connect link aggregation group (LAG) mix a 1 Gbps and a 10 Gbps connection, or hold six 10 Gbps connections?"
    a: "Neither. All members have the same speed, with at most **four** connections below 100 Gbps."
    facts: [lag-members]
---
A Direct Connect gateway joins your virtual interfaces to gateways in many Regions and accounts. What it advertises, and what it can be combined with, depends on whether the other side is a virtual private gateway or a transit gateway.

### How it works

1. Pick the kind of gateway: private virtual interfaces with virtual private gateways, or transit virtual interfaces with transit gateways. One Direct Connect gateway does not mix them.
2. Associate the gateways. An owner in another account sends a proposal that you accept.
3. Set the allowed prefixes of each association.
4. AWS advertises routes to your router according to the gateway type.

| | Virtual private gateway | Transit gateway |
|---|---|---|
| Virtual interface | Private | Transit |
| Allowed prefixes | Filter for the VPC CIDR | The exact list advertised |
| Per Direct Connect gateway | 20 | 6 |

### Exam cues

- If the question says on premises does not see a VPC behind a transit gateway, think allowed prefixes, because AWS advertises only that list.
- If the question says add a transit gateway to a gateway that has private virtual interfaces, think second Direct Connect gateway, because the two kinds cannot share one.
- If the question says VPCs on one Direct Connect gateway suddenly reach each other, think an on-premises supernet route, because it covers both VPC ranges.

### Remember

- 50 private or public and 4 transit virtual interfaces per dedicated connection, 51 in total.
- 20 virtual private gateways or 6 transit gateways per Direct Connect gateway. 20 Direct Connect gateways per transit gateway.
- 200 prefixes from a transit gateway to on premises.
- LAG: dedicated connections of one speed on one AWS device, at most four below 100 Gbps or two at 100 or 400 Gbps.
- No overlapping VPC CIDRs and no overlapping allowed prefixes.

> **Trap:** Allowed prefixes mean different things. For a virtual private gateway a narrower range advertises nothing; for a transit gateway the listed range is advertised even if no VPC uses it.
