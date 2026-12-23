---
title: BGP path selection and fast Direct Connect failover
level: professional
order: 50
facts:
  - id: order
    text: For traffic from AWS over private and transit virtual interfaces, Direct Connect compares longest prefix first, then local preference, then AS_PATH length, then MED, which AWS does not recommend using.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: communities
    text: The communities 7224:7100, 7224:7200 and 7224:7300 set low, medium and high local preference for the path of returning traffic and are evaluated before AS_PATH.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: ecmp
    text: AWS uses ECMP across private or transit virtual interfaces whose prefixes have the same AS_PATH length and BGP attributes, and the ASNs in the AS_PATH do not need to match.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: home-region
    text: Without local preference communities, AWS Regions prefer Direct Connect locations in the same associated AWS Region by default.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: public-prepend
    text: On a public virtual interface with a private ASN, AWS replaces that ASN, so AS_PATH prepending does not influence routing outside AWS.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
  - id: tgw-static
    text: For the same CIDR, a transit gateway prefers static routes, including static Site-to-Site VPN routes, over routes propagated from a Direct Connect gateway, and those over VPN propagated routes.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
  - id: bfd
    text: Asynchronous BFD is enabled on the AWS side of every virtual interface but works only once you configure it on your router, with a 300 ms minimum interval and a multiplier of 3.
    source: https://aws.amazon.com/directconnect/faqs/
  - id: timers
    text: Direct Connect BGP uses a 90-second hold timer and a 30-second keepalive by default, and AWS recommends not configuring graceful restart together with BFD.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/bgp-specific-settings.html
  - id: failover-test
    text: The Resiliency Toolkit failover test puts a virtual interface's BGP peering session down for a chosen time, 180 minutes by default and at most 4,320, and restores it afterwards.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/start_failover_test.html
  - id: test-owner
    text: Only the account that owns the virtual interface can run the failover test, and traffic is not routed if there is no suitable redundant connection.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_failover.html
  - id: vgw-order
    text: "Among propagated routes with the same destination, a VPC route table prefers Direct Connect BGP routes, then static VPN routes, then BGP VPN routes; a static route in the table wins over all of them."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html
cards:
  - id: direct-connect-027
    q: "Two private virtual interfaces advertise the same prefix to AWS. You want AWS to send traffic over the primary one and keep the other as standby. What do you tag?"
    a: "Tag the primary with `7224:7300` and the standby with `7224:7100`.\nLocal preference communities rank the paths for traffic coming back to you."
    facts: [communities]
  - id: direct-connect-028
    q: "On Direct Connect, you prepend the AS_PATH on the path you want as backup, but it carries community 7224:7300 and the primary has 7224:7100. Where does AWS send traffic?"
    a: "Over the **prepended** path.\nLocal preference is compared before AS_PATH length."
    trap: true
    facts: [communities, order]
  - id: direct-connect-029
    q: "Over Direct Connect, one private virtual interface advertises 10.0.0.0/16 with high preference and another advertises 10.0.1.0/24 with low preference. Which carries traffic to 10.0.1.5?"
    a: "The one advertising the **/24**.\nLongest prefix is evaluated before local preference."
    trap: true
    facts: [order]
  - id: direct-connect-030
    q: "How do you make two Direct Connect private virtual interfaces active/active for traffic from AWS?"
    a: "Advertise the same prefixes with equal AS_PATH length and attributes, such as the same preference community. AWS then uses ECMP."
    facts: [ecmp, communities]
  - id: direct-connect-031
    q: "Two Direct Connect locations advertise the same prefix, and the one associated with another Region has a shorter AS_PATH. No communities are set. Why might AWS still use the other?"
    a: "An AWS Region prefers Direct Connect locations in its **associated Region** by default.\nSet preference communities to control the choice."
    trap: true
    facts: [home-region]
  - id: direct-connect-032
    q: "You prepend a private ASN on a Direct Connect public virtual interface to steer traffic from networks outside AWS. Why does nothing change?"
    a: "AWS replaces the private ASN when advertising your prefixes onward, so the prepending is lost."
    trap: true
    facts: [public-prepend]
  - id: direct-connect-033
    q: "A Direct Connect failure takes about 90 seconds to move traffic to the second virtual interface. What gives sub-second detection?"
    a: "Configure **BFD** on your router.\nAWS already enables it. At 300 ms and multiplier 3 it replaces waiting for the 90-second BGP hold timer."
    facts: [bfd, timers]
  - id: direct-connect-034
    q: "A team must prove that traffic moves to the redundant Direct Connect virtual interface, without unplugging anything. What fits?"
    a: "The Resiliency Toolkit **failover test**.\nIt puts the BGP session down for a set time, run by the virtual interface owner."
    facts: [failover-test, test-owner]
  - id: direct-connect-035
    q: "A transit gateway has a Direct Connect gateway attachment with BGP and a backup VPN with a static route for the same CIDR. Traffic uses the VPN. Why?"
    a: "A transit gateway prefers **static** routes over Direct Connect propagated routes.\nRun the backup VPN with BGP so that Direct Connect wins."
    trap: true
    facts: [tgw-static]
  - id: direct-connect-069
    q: "A VPC route table receives the same prefix from Direct Connect, a static VPN route and a BGP VPN route, all propagated by a virtual private gateway. What is the order?"
    a: "Direct Connect first, then the **static** VPN route, then the **BGP** VPN route.\nA static route in the table would win over all three."
    facts: [vgw-order]
---
Direct Connect failover depends on which path BGP picks and how quickly a dead path is noticed. AWS controls the choice toward your network using what you advertise; your router chooses the direction toward AWS.

### How it works

1. Advertise your prefixes on each virtual interface. AWS picks the longest prefix first.
2. For equal prefixes, set local preference communities: high on the active path, low on the standby.
3. For active/active, advertise equal attributes so AWS uses equal-cost multipath (ECMP).
4. Configure Bidirectional Forwarding Detection (BFD) on your router to detect failure fast.
5. Set your router's own policy for traffic toward AWS.
6. Run the failover test to check that the standby carries traffic.

| Goal | Tool |
|---|---|
| Force one path for part of a range | More specific prefix |
| Active and passive, same prefix | Local preference communities |
| Weaker preference hint | Longer AS_PATH |
| Fast failure detection | BFD on your router |

### Exam cues

- If the question says prefer one private interface, think local preference communities, because they outrank AS_PATH.
- If the question says failover is too slow, think BFD, because the BGP hold timer is long.
- If the question says test the design safely, think failover test, because it stops one BGP session for a set time and restores it.
- If the question says a VPN backup takes traffic while Direct Connect is up, think static routes or a more specific prefix, because both win over the routes learned from Direct Connect.
- If the question says the same prefix reaches a VPC route table from Direct Connect and VPN, think Direct Connect first, because propagated routes have a fixed order.

### Remember

- Order: longest prefix, local preference, AS_PATH, MED.
- Same prefix propagated to a VPC route table: Direct Connect BGP, static VPN, BGP VPN. A static route in the table wins over all of them.
- 7224:7100 low, 7224:7200 medium, 7224:7300 high.
- BFD: 300 ms, multiplier 3. BGP hold timer: 90 seconds.
- Failover test: 180 minutes by default.

> **Trap:** BFD enabled on the AWS side does nothing until your router runs it.

> **Trap:** A more specific prefix beats any community or AS_PATH setting.
