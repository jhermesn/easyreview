---
title: Public virtual interfaces and their route scope
level: professional
order: 58
facts:
  - id: global-reach
    text: "Over a public virtual interface AWS advertises the public prefixes of all commercial Regions, so one connection reaches public endpoints in any of them; prefixes of the China Regions are not included."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: own-prefixes
    text: "You must own the public prefixes you advertise on a public virtual interface, and they must be registered in the regional internet registry."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: source-check
    text: "Direct Connect checks that traffic arriving on a public virtual interface comes from a prefix you advertised and goes to an Amazon public prefix."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: no-readvertise
    text: "AWS does not pass prefixes learned on a public virtual interface to other Direct Connect customers, peer networks or transit providers."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: no-export
    text: "AWS tags its routes on a public virtual interface with NO_EXPORT, and you must not advertise them beyond your own network."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: scope-in
    text: "Communities on the prefixes you advertise limit how far they travel inside AWS: 7224:9100 for the local Region, 7224:9200 for the continent and 7224:9300 for all public Regions, which is the default."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: scope-out
    text: "AWS tags the routes it sends you with 7224:8100 when they come from the same Region as the location and 7224:8200 when they come from the same continent, so your router can filter them."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: vpn-tgw
    text: "A Site-to-Site VPN attachment on a transit gateway has public endpoint addresses that are reachable over a public virtual interface, and one interface can carry VPNs to several transit gateways."
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/direct-connect.html
  - id: no-dxgw
    text: "A public virtual interface cannot be attached to a Direct Connect gateway."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/virtualgateways.html
  - id: firewall
    text: "AWS recommends a firewall filter on packet source and destination addresses to control traffic over a public virtual interface."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/WorkingWithVirtualInterfaces.html#advertise-prefixes
cards:
  - id: direct-connect-059
    q: "A Direct Connect location is in Europe and the S3 buckets are in Asia Pacific and the US. How many public virtual interfaces does the company need to reach them?"
    a: "**One**. AWS advertises the public prefixes of all commercial Regions on it."
    facts: [global-reach]
  - id: direct-connect-060
    q: "On a Direct Connect public virtual interface, your prefixes should be known only in the AWS Region of the location. What do you do?"
    a: "Tag them with the BGP community **7224:9100**.\nWithout a tag they reach all public Regions."
    facts: [scope-in]
  - id: direct-connect-061
    q: "Your router should accept only the AWS routes of the local Region from a Direct Connect public virtual interface. What do you filter on?"
    a: "The community **7224:8100**, which AWS puts on routes from the Region of the location.\n7224:9100 is for the prefixes that you advertise."
    trap: true
    facts: [scope-out, scope-in]
  - id: direct-connect-062
    q: "Two companies each have a Direct Connect public virtual interface. Can they exchange traffic with each other through AWS?"
    a: "No. Transit between connections is not supported, and AWS does not pass one customer's prefixes to another."
    trap: true
    facts: [no-readvertise, source-check]
  - id: direct-connect-063
    q: "A company wants to advertise public prefixes that belong to another organization over its Direct Connect public virtual interface. Is that allowed?"
    a: "No. Advertised public prefixes have to be yours and registered in the regional internet registry."
    facts: [own-prefixes]
  - id: direct-connect-064
    q: "A Direct Connect public virtual interface exists in one Region. Can it carry IPsec tunnels to a transit gateway in another Region?"
    a: "Yes. The VPN endpoints of a transit gateway have public addresses, and the interface receives the public prefixes of all commercial Regions."
    facts: [vpn-tgw, global-reach]
  - id: direct-connect-065
    q: "An engineer wants to attach a public virtual interface to a Direct Connect gateway to reach public endpoints in more Regions. Is it needed?"
    a: "No, and it is not possible. A Direct Connect gateway takes private or transit interfaces.\nA public interface already reaches all commercial Regions."
    trap: true
    facts: [no-dxgw, global-reach]
---
A public virtual interface gives your network a path to AWS public addresses, such as Amazon S3 and VPN endpoints, without the internet. It opens every Region at once, so scope and filters are part of the design.

### How it works

1. Advertise public prefixes that you own and that are registered to you.
2. AWS advertises its public prefixes from all commercial Regions to your router.
3. BGP communities on your prefixes set how far they travel inside AWS.
4. Communities on AWS routes tell your router where each route comes from, so you can keep only what you need.
5. Filter traffic with a firewall, because every AWS public address can now use this path.

| Community | Set by | Meaning |
|---|---|---|
| 7224:9100, 9200, 9300 | You | Send my prefix to the Region, the continent, or all Regions |
| 7224:8100, 8200 | AWS | This route is from the same Region or the same continent |

### Exam cues

- If the question says reach S3 in several Regions over one Direct Connect connection, think public virtual interface, because it carries the prefixes of all commercial Regions.
- If the question says keep prefixes inside one Region, think 7224:9100, because untagged prefixes go to all Regions.
- If the question says IPsec to a transit gateway in another Region, think VPN over a public virtual interface, because VPN endpoints are public addresses.

### Remember

- Your prefixes stay inside the Amazon network.
- 9xxx communities are yours, 8xxx communities are from AWS.
- No Direct Connect gateway on a public virtual interface.

> **Trap:** A public virtual interface does not reach only the Region of the Direct Connect location. Without filters your router learns routes for all commercial Regions.
