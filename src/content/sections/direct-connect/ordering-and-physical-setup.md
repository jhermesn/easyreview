---
title: Ordering a connection and what your router needs
level: associate
order: 25
facts:
  - id: loa
    text: "After AWS provisions a dedicated port you download the LOA-CFA, the letter that authorizes the cross connect, and your colocation provider or network provider uses it to cable your equipment to the AWS port."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/dedicated_connection.html
  - id: loa-expiry
    text: "The authority given by an LOA-CFA ends 90 days after it is given if the cross connect is still missing, and an expired one can be downloaded again."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/Colocation.html
  - id: port-billing
    text: "Dedicated port billing starts when the port becomes active or 90 days after the LOA is issued, whichever comes first."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/dedicated_connection.html
  - id: fiber
    text: "A dedicated connection uses single-mode fiber with the matching transceiver: 1000BASE-LX for 1 Gbps, 10GBASE-LR for 10 Gbps, 100GBASE-LR4 for 100 Gbps and 400GBASE-LR4 for 400 Gbps."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/connection_options.html
  - id: router
    text: "Your device must support BGP with MD5 authentication, and 802.1Q VLAN encapsulation must work across the whole connection, including the devices in between."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/connection_options.html
  - id: layer2-or-3
    text: "A partner can extend the link at layer 2, so your own router runs the BGP session with AWS, or at layer 3, where the partner router at the location runs it and peers with you separately."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/Colocation.html
  - id: port-time
    text: "AWS can take up to 72 business hours to review a dedicated connection request and provision the port."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/dedicated_connection.html
  - id: lead-time
    text: "When new circuits have to be built to reach the location, setting up Direct Connect can take weeks or months."
    source: https://aws.amazon.com/blogs/publicsector/resilient-public-safety-connectivity-models-in-aws/
  - id: vpn-first
    text: "A VPN connection can be configured in minutes and suits an immediate need with modest bandwidth and tolerance for variable internet performance."
    source: https://aws.amazon.com/directconnect/faqs/
  - id: speed-fixed
    text: "The port speed of a dedicated connection cannot be changed after the request; another speed needs a new connection."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/dedicated_connection.html
  - id: vif-mtu
    text: "A private virtual interface supports an MTU of 1500 or 9001 and a transit one 1500 or 8500; raising it can interrupt every virtual interface on the connection for up to 30 seconds."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/WorkingWithVirtualInterfaces.html#set-jumbo-frames-vif
  - id: macsec-layer2
    text: "MACsec needs your device to be the direct layer 2 neighbor of the AWS device, so a circuit from a provider must pass layer 2 traffic unchanged."
    source: https://aws.amazon.com/directconnect/faqs/
cards:
  - id: direct-connect-044
    q: "AWS has provisioned your dedicated Direct Connect port. What do you need before the facility can cable it to your router?"
    a: "The **LOA-CFA**, downloaded from the Direct Connect console.\nGive it to the colocation or network provider, who runs the cross connect."
    facts: [loa]
  - id: direct-connect-045
    q: "A site has no circuit to a Direct Connect location and must reach its VPC this week. Is ordering Direct Connect enough?"
    a: "No. New circuits can take weeks or months.\nStart with a Site-to-Site VPN, which is configured in minutes, and move to Direct Connect when it is ready."
    trap: true
    facts: [lead-time, vpn-first]
  - id: direct-connect-046
    q: "Which routing and VLAN features must an on-premises router support for a Direct Connect dedicated connection?"
    a: "**BGP** with **MD5** authentication, and **802.1Q** VLAN tagging.\nVLAN tagging must also work on every device along the connection."
    facts: [router]
  - id: direct-connect-047
    q: "A data center has only copper Ethernet ports on its edge router. Can it plug into a Direct Connect dedicated port?"
    a: "No. Dedicated ports use **single-mode fiber** with a matching transceiver, such as 10GBASE-LR for 10 Gbps."
    facts: [fiber]
  - id: direct-connect-048
    q: "A dedicated Direct Connect port was ordered, but the cross connect is still missing after 90 days. What happens to the LOA-CFA and to billing?"
    a: "The authorization expires and must be downloaded again.\nPort billing starts 90 days after the letter was issued, even if the port never came up."
    trap: true
    facts: [loa-expiry, port-billing]
  - id: direct-connect-049
    q: "A company wants its own router to hold the BGP session with AWS, but the router is outside the Direct Connect location. Which partner extension fits?"
    a: "A **layer 2** extension.\nWith a layer 3 extension the partner router holds the session with AWS."
    facts: [layer2-or-3]
  - id: direct-connect-050
    q: "A 1 Gbps Direct Connect dedicated connection is full. Can you raise its port speed to 10 Gbps?"
    a: "No. The port speed is fixed after the request. Order a new 10 Gbps connection and move to it."
    trap: true
    facts: [speed-fixed]
  - id: direct-connect-070
    q: "A company raises the MTU of a Direct Connect private virtual interface to 9001 during business hours. What can happen?"
    a: "Every virtual interface on that connection can lose connectivity for up to 30 seconds, if the physical connection was not ready for jumbo frames."
    trap: true
    facts: [vif-mtu]
  - id: direct-connect-076
    q: "A provider extends a dedicated Direct Connect connection to your office through its own routed service. Why does MACsec from your office router fail?"
    a: "MACsec needs a direct **layer 2** neighbor. A routed hop in between breaks it.\nUse a circuit that passes layer 2 traffic unchanged."
    trap: true
    facts: [macsec-layer2]
---
A dedicated connection is a cable between your router and an AWS router in a Direct Connect location. Someone has to authorize it, run it and connect equipment that speaks the right protocols, so it takes planning.

### How it works

1. Request the connection. AWS reviews the request and provisions a port, which can take up to 72 business hours.
2. Download the letter of authorization and connecting facility assignment (LOA-CFA) and give it to the colocation or network provider.
3. The provider runs the cross connect inside the facility. If your equipment is elsewhere, a partner extends the link to your site.
4. Create a virtual interface and bring up the BGP session from your router.

| Partner extension | Who runs BGP with AWS |
|---|---|
| Layer 2 circuit | Your router |
| Layer 3 service | The partner router, which then peers with you |

### Exam cues

- If the question says connectivity is needed within days, think Site-to-Site VPN, because new circuits can take weeks or months.
- If the question says authorize the cross connect, think LOA-CFA, because the facility needs it to cable the AWS port.
- If the question says the router lacks BGP or VLAN tagging, think replace the router, because both are requirements.
- If the question says MACsec fails over a provider circuit, think a routed hop in between, because your device must be the direct layer 2 neighbor of the AWS device.
- If the question says turn on jumbo frames, think a maintenance window, because raising the MTU can interrupt every virtual interface on the connection.

### Remember

- Single-mode fiber, 802.1Q VLANs, BGP with MD5.
- Port review: up to 72 business hours. The LOA-CFA lapses after 90 days without a cross connect.
- Billing starts at activation or 90 days after the letter, whichever comes first.
- The port speed of a dedicated connection is fixed.
- MTU: 1500 or 9001 on a private virtual interface, 1500 or 8500 on a transit one. Raising it can interrupt traffic for up to 30 seconds.

> **Trap:** A provisioned AWS port is not a working link. The cross connect and the circuit to your site come after it.
